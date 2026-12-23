import { movementEnergyCost, isSkillInRange } from "./distance.js";
import { isReserveEffectTargetScopeV2 } from "../../contracts/skill-effect-v1.js";
import { isSkillTargetAllowed } from "./targeting.js";
import {
  skillCooldownRemainingMs,
  skillUseCount,
  withDistance,
  withFighterEnergy,
  withSkillCooldown,
  withSkillUseRecorded
} from "./combat-state.js";
import {
  effectivePreparationMs,
  effectiveSkillTimingMs,
  effectiveApproachTimingMs
} from "./combat-timing.js";
import {
  evaluateSkillActivationRequirementsV1
} from "./skill-activation-requirements-v1.js";
import {
  applyImmediateTacticalEffectsV1,
  unsupportedImmediateTacticalEffectV1
} from "./immediate-tactical-effects-v1.js";
import {
  computeCombatDamageV1
} from "./combat-damage-v1.js";
import {
  applyCombatDamageV1,
  applyCombatContactRetaliationV1
} from "./combat-damage-application-v1.js";
import { combatProtectionForIncomingV1 } from "./combat-protection-v1.js";
import { previewCombatBarrierStatsV1 } from "./combat-entity-v1.js";
import {
  projectStatusStatEffectsV1
} from "./status-effect-projection-v1.js";
import {
  applyPersistentZoneEffectsV1,
  snapshotPersistentZoneReinforcementsV1
} from "./persistent-zone-runtime-v1.js";
import {
  activeTauntSourceActorIdV1,
  activeStatusEffectsV1,
  hasActiveStatusKindV1,
  consumeCaptureMarkerStacksV1
} from "./status-effect-runtime-v1.js";
import {
  skillPresenceReachV1
} from "./combat-presence-v1.js";
import { applyEventTriggeredBuffsV2 } from "./triggered-buff-events-v1.js";
import {evasionSiphonDamageV1,applyEvasionSiphonV1} from "./evasion-siphon-v1.js";
import {activeDecoyForV1,resolveDecoyHitV1,dismissDecoysOnTrueHitV1,reselectPrelockedDecoyV1} from "./decoy-hit-v1.js";

function fighterOf(state, fighterId) {
  const fighter = state.fighters[fighterId];
  if (!fighter) {
    throw new RangeError(`Unknown fighter: ${fighterId}`);
  }
  return fighter;
}

function paidMarkerCostV1(state, actorId, targetId, skill) {
  if (skill.markerCost == null) return {state, consumed:0};
  const cost = skill.markerCost;
  return consumeCaptureMarkerStacksV1({
    state,
    targetActorId:cost.source === "target" ? targetId : actorId,
    markerId:cost.markerId,
    count:cost.count,
    minimum:cost.count,
    atMs:state.elapsedMs
  });
}

function spendEnergy(state, fighterId, amount) {
  const fighter = fighterOf(state, fighterId);
  return withFighterEnergy(state, fighterId, fighter.energy - amount);
}

function damageChannelFor(skill) {
  return skill.element ?? "physical";
}

function statAdjustedDamageFor(
  state,
  attackerId,
  targetId,
  skill
) {
  return computeCombatDamageV1({
    state,
    attackerId,
    targetId,
    baseDamage: evasionSiphonDamageV1({state,targetId,skill}),
    channel: damageChannelFor(skill)
  });
}

function isPurePersistentZoneSkill(skill) {
  const effects =
    Array.isArray(skill?.effects)
      ? skill.effects
      : [];

  return (
    effects.length > 0 &&
    effects.every(
      (effect) =>
        effect?.kind === "persistent_zone"
    ) &&
    Number(skill?.effect?.damage ?? 0) === 0 &&
    Number(skill?.effect?.heal ?? 0) === 0 &&
    skill?.effect?.interruptsPreparation !== true &&
    Number(skill?.effect?.stunMs ?? 0) === 0
  );
}

function event(type, atMs, data = {}) {
  return Object.freeze({ type, atMs, ...data });
}

// Active Speed statuses (stat_modifier) shorten the cooldown that starts now.
function activeCooldownModifierPctV1(state, fighterId) {
  return -projectStatusStatEffectsV1({
    fighter: fighterOf(state, fighterId),
    atMs: state.elapsedMs
  }).cooldownReductionPct;
}

function preparationFor(
  state,
  fighterId,
  skill,
  skillSpeedMultiplier = 1
) {
  const fighter = fighterOf(state, fighterId);
  const statusStats =
    projectStatusStatEffectsV1({
      fighter,
      atMs: state.elapsedMs
    });
  const modified = effectivePreparationMs({
    baseMs: skill.preparationMs,
    permanentPct:
      fighter.chargeTimeModifierPct -
      statusStats.chargeTimeReductionPct,
    effects: fighter.chargeTimeEffects,
    atMs: state.elapsedMs
  });
  return effectiveSkillTimingMs({
    baseMs: modified,
    speedMultiplier: skillSpeedMultiplier
  });
}

function presenceEvasionFor(
  incomingSkill,
  targetActionContext
) {
  const reach =
    skillPresenceReachV1({
      skill: incomingSkill,
      targetActionContext
    });

  if (reach.reachable) {
    return Object.freeze({
      reach,
      evasion: null
    });
  }

  return Object.freeze({
    reach,
    evasion: Object.freeze({
      outcome: "evaded",
      reason: "presence",
      presence: reach.presence,
      sourceSkillId:
        targetActionContext?.action?.actionId ??
        null,
      sourceApproachMode:
        targetActionContext?.action?.skill
          ?.approachMode ?? "none"
    })
  });
}

function mobilityEvasionFor(
  incomingSkill,
  targetActionContext
) {
  const targetAction = targetActionContext?.action;
  if (
    !targetAction ||
    targetAction.actionType !== "skill"
  ) {
    return null;
  }

  const elapsedMs = Number(targetActionContext.elapsedMs);
  if (!Number.isFinite(elapsedMs) || elapsedMs < 0) {
    return null;
  }

  const evasion = targetAction.skill?.evasion;
  const explicitMobilityEvasion =
    evasion?.window === "travel" &&
    evasion.incomingForms.includes(incomingSkill.form);
  // Only fixed-point projectiles (e.g. skyfall) lock the target location at
  // release; direct projectiles do not grant a passive dodge while moving.
  // A teleport has no target model on the direct projectile lane between
  // its release (disappearance) and impact (reappearance). This is distinct
  // from ground/aerial movement, which a direct projectile still tracks.
  const vanishedFromDirectProjectile =
    incomingSkill.category === "offensive" &&
    incomingSkill.form === "projectile" &&
    incomingSkill.projectileTargeting === "direct" &&
    targetAction.skill?.approachMode === "teleport" &&
    elapsedMs >= targetAction.releaseAtMs &&
    elapsedMs < targetAction.impactAtMs;

  const movingOutOfProjectilePath =
    incomingSkill.form === "projectile" &&
    incomingSkill.projectileTargeting === "fixed_point" &&
    incomingSkill.category === "offensive" &&
    ["ground", "aerial", "teleport", "burrow"].includes(
      targetAction.skill?.approachMode ?? "none"
    ) &&
    elapsedMs >= targetAction.releaseAtMs &&
    elapsedMs < targetAction.impactAtMs;

  if (!explicitMobilityEvasion && !movingOutOfProjectilePath &&
      !vanishedFromDirectProjectile) {
    return null;
  }

  if (
    elapsedMs < targetAction.releaseAtMs ||
    elapsedMs > targetAction.impactAtMs
  ) {
    return null;
  }

  return Object.freeze({
    outcome: "evaded",
    reason:
      vanishedFromDirectProjectile
        ? "teleport_vanish"
        : movingOutOfProjectilePath
          ? "moving_target"
          : "mobility",
    sourceSkillId: targetAction.actionId,
    sourceApproachMode:
      targetAction.skill?.approachMode ?? "none",
    elapsedMs
  });
}

function autoDodgeEvasionFor({state, actorId, targetId, skill, atMs}) {
  // This is an evasion of an incoming, targeted *attack*, not damage
  // immunity. Persistent-zone ticks and other sources of ambient damage
  // remain owned by their existing resolvers.
  if (
    actorId === targetId ||
    skill.category !== "offensive" ||
    skill.dodgeable === false ||
    skill.form === "self" ||
    // A single target must not evade damage intended for its teammates.
    (skill.effects ?? []).some(effect =>
      ["all_enemies", "all_allies", "all_except_self", "all_enemy_reserves",
        "all_ally_reserves"].includes(effect.targetScope)
    ) ||
    !hasActiveStatusKindV1(state, targetId, "auto_dodge", atMs)
  ) {
    return null;
  }

  const instance = state.fighters[targetId].statusEffects.find(entry =>
    entry.definition.kind === "auto_dodge" &&
    entry.appliedAtMs <= atMs &&
    (entry.expiresAtMs == null || atMs < entry.expiresAtMs)
  );
  return Object.freeze({
    outcome: "evaded",
    reason: "auto_dodge",
    sourceSkillId: instance?.sourceSkillId ?? null
  });
}

function reactionEvasionMatches(
  skill,
  reactionSkill
) {
  return (
    reactionSkill.reaction.evadeForms.includes(
      skill.form
    ) ||
    reactionSkill.reaction.evadeApproaches.includes(
      skill.approachMode
    )
  );
}

function reactionOutcome(skill, reactionSkill) {
  if (
    skill.dodgeable !== false &&
    reactionEvasionMatches(
      skill,
      reactionSkill
    )
  ) {
    return "evaded";
  }
  if (
    skill.element &&
    reactionSkill.reaction.immuneElements.includes(skill.element)
  ) {
    return "immune";
  }
  if (reactionSkill.reaction.reflectForms.includes(skill.form)) {
    return "reflected";
  }
  if (reactionSkill.reaction.counterForms.includes(skill.form)) {
    return "countered";
  }
  if (reactionSkill.reaction.blockForms.includes(skill.form)) {
    return "blocked";
  }
  return null;
}

export function resolveMovement({ state, actorId, toDistance }) {
  const actor = fighterOf(state, actorId);

  for (const [kind, outcome] of [
    ["stun", "stunned"],
    ["immobilize", "immobilized"]
  ]) {
    if (
      hasActiveStatusKindV1(
        state,
        actorId,
        kind
      )
    ) {
      return Object.freeze({
        ok: false,
        outcome,
        cost: 0,
        state,
        events: Object.freeze([
          event("movement-rejected", 0, {
            actorId,
            reason: outcome
          })
        ])
      });
    }
  }

  const cost = movementEnergyCost({
    from: state.distance,
    to: toDistance,
    energyPerStep: actor.movementEnergyPerStep
  });

  if (actor.energy < cost) {
    return Object.freeze({
      ok: false,
      outcome: "insufficient_energy",
      cost,
      state,
      events: Object.freeze([
        event("movement-rejected", 0, { actorId, reason: "insufficient_energy" })
      ])
    });
  }

  const spent = spendEnergy(state, actorId, cost);
  const next = withDistance(spent, toDistance);
  // A zero-distance confirmation is not a new movement event.
  const triggered = state.distance !== toDistance
    ? applyEventTriggeredBuffsV2({
        state: next, statusState: state, eventType: "movement",
        ownerId: actorId, otherId: actorId, combatAtMs: state.elapsedMs
      })
    : {state:next,events:[]};
  return Object.freeze({
    ok: true,
    outcome: "moved",
    cost,
    state: triggered.state,
    events: Object.freeze([
      event("distance-changed", 0, {
        actorId,
        from: state.distance,
        to: toDistance,
        cost
      }),
      ...triggered.events
    ])
  });
}

export function resolveSkillStart({
  state,
  actorId,
  targetId,
  skill,
  decoyId = null,
  skillSpeedMultiplier = 1,
  battleFormat = null
}) {
  const actor = fighterOf(state, actorId);
  fighterOf(state, targetId);

  for (const [kind, outcome] of [
    ["stun", "stunned"],
    ["silence", "silenced"],
    ["immobilize", "immobilized"]
  ]) {
    // Silence prevents only distance/beam/area abilities. Contact, self
    // and aura abilities stay available unless another status blocks them.
    // Immobilize prevents movement-based approaches, not stationary attacks.
    if (kind === "silence" && !activeStatusEffectsV1(state, actorId).some(({definition}) =>
      definition.kind === "silence" && (definition.silenceScope === "offensive"
        ? skill.category === "offensive"
        : ["projectile", "beam", "area"].includes(skill.form)))) continue;
    if (kind === "immobilize" &&
        (skill.approachMode ?? "none") === "none") continue;
    if (
      hasActiveStatusKindV1(
        state,
        actorId,
        kind
      )
    ) {
      return Object.freeze({
        ok: false,
        outcome,
        state,
        events: Object.freeze([
          event("skill-rejected", 0, {
            actorId,
            skillId: skill.id,
            reason: outcome
          })
        ])
      });
    }
  }

  const tauntSource =
    skill.category === "offensive" &&
    (
      skill.targetRelations.includes("enemy") ||
      skill.targetRelations.includes("any")
    )
      ? activeTauntSourceActorIdV1(
          state,
          actorId
        )
      : null;
  const effectiveTargetId =
    tauntSource ?? targetId;
  fighterOf(state, effectiveTargetId);
  if (decoyId !== null && (
    !skill.targetRelations?.includes("enemy") ||
    !["contact","projectile","beam"].includes(skill.form) ||
    !activeDecoyForV1(state,effectiveTargetId,decoyId)
  )) return Object.freeze({ok:false,outcome:"invalid_decoy_target",state,
    events:Object.freeze([event("skill-rejected",0,{
      actorId,targetId:effectiveTargetId,skillId:skill.id,reason:"invalid_decoy_target"
    })])});

  // One canonical target permission for both the 1v1/2v2 picker and
  // direct Runtime / AI calls. Keep pre-format legacy sessions intact.
  if (battleFormat !== null && !isSkillTargetAllowed({
    format: battleFormat, actorId, targetId: effectiveTargetId, skill
  }).ok) {
    return Object.freeze({
      ok: false,
      outcome: "invalid_target_relation",
      state,
      events: Object.freeze([event("skill-rejected", 0, {
        actorId,
        targetId: effectiveTargetId,
        skillId: skill.id,
        reason: "invalid_target_relation"
      })])
    });
  }

  if (!isSkillInRange(skill, state.distance)) {
    return Object.freeze({
      ok: false,
      outcome: "out_of_range",
      state,
      events: Object.freeze([
        event("skill-rejected", 0, {
          actorId,
          skillId: skill.id,
          reason: "out_of_range"
        })
      ])
    });
  }

  const activationRequirements =
    evaluateSkillActivationRequirementsV1({
      state,
      actorId,
      skill,
      battleFormat
    });

  if (!activationRequirements.satisfied) {
    return Object.freeze({
      ok: false,
      outcome: "activation_requirements",
      skillId: skill.id,
      activationRequirements,
      state,
      events: Object.freeze([
        event("skill-rejected", 0, {
          actorId,
          skillId: skill.id,
          reason: "activation_requirements",
          activationRequirements
        })
      ])
    });
  }

  const unsupportedTacticalEffect =
    unsupportedImmediateTacticalEffectV1(
      skill,
      {
        battleFormat,
        state,
        actorId,
        targetId: effectiveTargetId
      }
    );
  if (unsupportedTacticalEffect !== null) {
    const unsupportedOutcome =
      unsupportedTacticalEffect.reason ===
        "unsupported_status_stat"
        ? "unsupported_status_stat"
        : "unsupported_tactical_effect";
    return Object.freeze({
      ok: false,
      outcome: unsupportedOutcome,
      skillId: skill.id,
      tacticalEffect: unsupportedTacticalEffect,
      state,
      events: Object.freeze([
        event("skill-rejected", 0, {
          actorId,
          skillId: skill.id,
          reason: unsupportedOutcome,
          tacticalEffect:
            unsupportedTacticalEffect
        })
      ])
    });
  }

  // Reject zero-HP summons before spending the skill's energy or registering
  // cooldown/use. The barrier's own native stat budget is the only authority.
  for (const effect of skill.effects ?? []) {
    if (effect.kind !== "summon_entity" || effect.entityKind !== "barrier") continue;
    const budget = previewCombatBarrierStatsV1({state,sourceActorId:actorId,effect});
    if (budget.canCreate) continue;
    return Object.freeze({
      ok:false,outcome:"no_stat_points",statId:effect.statId,skillId:skill.id,
      state,events:Object.freeze([event("skill-rejected",0,{
        actorId,skillId:skill.id,reason:"no_stat_points",statId:effect.statId
      })])
    });
  }

  const remainingCooldownMs = skillCooldownRemainingMs(
    state,
    actorId,
    skill.id
  );
  if (remainingCooldownMs > 0) {
    return Object.freeze({
      ok: false,
      outcome: "cooldown",
      skillId: skill.id,
      remainingCooldownMs,
      state,
      events: Object.freeze([
        event("skill-rejected", 0, {
          actorId,
          skillId: skill.id,
          reason: "cooldown",
          remainingCooldownMs
        })
      ])
    });
  }

  const usedCount = skillUseCount(
    state,
    actorId,
    skill.id
  );
  if (
    skill.maxUsesPerCombat !== null &&
    usedCount >= skill.maxUsesPerCombat
  ) {
    return Object.freeze({
      ok: false,
      outcome: "usage_limit",
      skillId: skill.id,
      maxUsesPerCombat: skill.maxUsesPerCombat,
      usedCount,
      state,
      events: Object.freeze([
        event("skill-rejected", 0, {
          actorId,
          skillId: skill.id,
          reason: "usage_limit",
          maxUsesPerCombat:
            skill.maxUsesPerCombat,
          usedCount
        })
      ])
    });
  }

  if (actor.energy < skill.energyCost) {
    return Object.freeze({
      ok: false,
      outcome: "insufficient_energy",
      state,
      events: Object.freeze([
        event("skill-rejected", 0, {
          actorId,
          skillId: skill.id,
          reason: "insufficient_energy"
        })
      ])
    });
  }

  const markerPayment = paidMarkerCostV1(state, actorId, effectiveTargetId, skill);
  if (skill.markerCost && markerPayment.consumed !== skill.markerCost.count) {
    return Object.freeze({
      ok:false, outcome:"insufficient_markers", state,
      skillId:skill.id, markerCost:skill.markerCost,
      availableMarkers:markerPayment.available,
      events:Object.freeze([event("skill-rejected", 0, {
        actorId, skillId:skill.id, reason:"insufficient_markers",
        markerCost:skill.markerCost, availableMarkers:markerPayment.available
      })])
    });
  }

  const preparationMs = preparationFor(
    state,
    actorId,
    skill,
    skillSpeedMultiplier
  );
  const travelMs = effectiveApproachTimingMs({
    baseMs: skill.travelMs,
    approachMode: skill.approachMode,
    form: skill.form,
    permanentPct:
      actor.approachTimeModifierPct,
    statusEffects: actor.statusEffects,
    atMs: state.elapsedMs,
    speedMultiplier: skillSpeedMultiplier
  });
  const recoveryMs = effectiveSkillTimingMs({
    baseMs: skill.recoveryMs,
    speedMultiplier: skillSpeedMultiplier
  });
  const action = Object.freeze({
    actionType: "skill",
    actionId: skill.id,
    actorId,
    targetId: effectiveTargetId,
    skill,
    ...(decoyId === null ? {} : {decoyId}),
    // Capture what was visible at lock time. A later Dédale activation
    // invalidates guaranteed aim against the original, even mid-projectile.
    targetDecoyIdsAtStart: Object.freeze(activeStatusEffectsV1(state,effectiveTargetId,state.elapsedMs)
      .filter(x=>x.definition.kind==="decoy").map(x=>x.definition.id)),
    targetingSequence: skillUseCount(state,actorId,skill.id),
    persistentZoneReinforcementsAtStart: snapshotPersistentZoneReinforcementsV1({
      state, actorId, skill
    }),
    preparationMs,
    travelMs,
    recoveryMs,
    releaseAtMs: preparationMs,
    impactAtMs: preparationMs + travelMs,
    interruptibleDuringPreparation: skill.interruptibleDuringPreparation
  });

  const spent = spendEnergy(
    markerPayment.state,
    actorId,
    skill.energyCost
  );
  const cooldownCommitted = withSkillCooldown(
    spent,
    actorId,
    skill.id,
    skill.cooldownMs,
    activeCooldownModifierPctV1(spent, actorId)
  );
  const committed = withSkillUseRecorded(
    cooldownCommitted,
    actorId,
    skill.id
  );
  // Native event: an offensive activation can detonate a cursed fighter's
  // one-shot mark. It is evaluated only AFTER a legal paid skill start.
  const triggered = skill.category === "offensive"
    ? applyEventTriggeredBuffsV2({
        state:committed,statusState:committed,
        eventType:"offensive_skill_start",ownerId:actorId,
        otherId:effectiveTargetId,skill,atMs:0,
        combatAtMs:committed.elapsedMs,battleFormat
      })
    : {state:committed,events:[]};

  return Object.freeze({
    ok: true,
    outcome: "started",
    state: triggered.state,
    action,
    events: Object.freeze([
      ...triggered.events,
      ...(
        effectiveTargetId !== targetId
          ? [
              event("target-forced", 0, {
                actorId,
                fromTargetId: targetId,
                targetId:
                  effectiveTargetId,
                reason: "taunt"
              })
            ]
          : []
      ),
      ...(skill.markerCost ? [event("marker-cost-paid", 0, {
        actorId, targetId:skill.markerCost.source === "self" ? actorId : effectiveTargetId,
        skillId:skill.id, markerId:skill.markerCost.markerId,
        consumed:markerPayment.consumed
      })] : []),
      event("skill-start", 0, {
        actorId,
        targetId: effectiveTargetId,
        skillId: skill.id,
        preparationMs
      })
    ])
  });
}

export function resolveReaction({
  state,
  action,
  reactionSkill,
  elapsedMs,
  skillSpeedMultiplier = 1,
  battleFormat = null
}) {
  const elapsed = Number(elapsedMs);
  if (!Number.isFinite(elapsed) || elapsed < 0) {
    throw new RangeError("elapsedMs must be a non-negative finite number");
  }

  const target = fighterOf(state, action.targetId);
  const outcome = reactionOutcome(action.skill, reactionSkill);

  if (!outcome) {
    const attemptedForbiddenDodge =
      action.skill.dodgeable === false &&
      reactionEvasionMatches(
        action.skill,
        reactionSkill
      );

    return Object.freeze({
      ok: false,
      outcome:
        attemptedForbiddenDodge
          ? "not_dodgeable"
          : "no_effect",
      state,
      reaction: null
    });
  }

  const activationRequirements =
    evaluateSkillActivationRequirementsV1({
      state,
      actorId: action.targetId,
      skill: reactionSkill,
      battleFormat
    });

  if (!activationRequirements.satisfied) {
    return Object.freeze({
      ok: false,
      outcome: "activation_requirements",
      skillId: reactionSkill.id,
      activationRequirements,
      state,
      reaction: null
    });
  }

  if (target.energy < reactionSkill.energyCost) {
    return Object.freeze({
      ok: false,
      outcome: "insufficient_energy",
      state,
      reaction: null
    });
  }

  if (!isSkillInRange(reactionSkill, state.distance)) {
    return Object.freeze({
      ok: false,
      outcome: "out_of_range",
      state,
      reaction: null
    });
  }

  const remainingCooldownMs = skillCooldownRemainingMs(
    state,
    action.targetId,
    reactionSkill.id
  );
  if (remainingCooldownMs > 0) {
    return Object.freeze({
      ok: false,
      outcome: "cooldown",
      skillId: reactionSkill.id,
      remainingCooldownMs,
      state,
      reaction: null
    });
  }

  const usedCount = skillUseCount(
    state,
    action.targetId,
    reactionSkill.id
  );
  if (
    reactionSkill.maxUsesPerCombat !== null &&
    usedCount >= reactionSkill.maxUsesPerCombat
  ) {
    return Object.freeze({
      ok: false,
      outcome: "usage_limit",
      skillId: reactionSkill.id,
      maxUsesPerCombat:
        reactionSkill.maxUsesPerCombat,
      usedCount,
      state,
      reaction: null
    });
  }

  const preparationMs = preparationFor(
    state,
    action.targetId,
    reactionSkill,
    skillSpeedMultiplier
  );
  const readyAtMs = elapsed + preparationMs;

  if (elapsed > action.impactAtMs || readyAtMs > action.impactAtMs) {
    return Object.freeze({
      ok: false,
      outcome: "too_late",
      state,
      reaction: null,
      readyAtMs
    });
  }

  const reaction = Object.freeze({
    skill: reactionSkill,
    skillId: reactionSkill.id,
    outcome,
    startedAtMs: elapsed,
    preparationMs,
    readyAtMs
  });

  const spent = spendEnergy(
    state,
    action.targetId,
    reactionSkill.energyCost
  );
  const cooldownCommitted = withSkillCooldown(
    spent,
    action.targetId,
    reactionSkill.id,
    reactionSkill.cooldownMs,
    activeCooldownModifierPctV1(spent, action.targetId)
  );
  const committed = withSkillUseRecorded(
    cooldownCommitted,
    action.targetId,
    reactionSkill.id
  );

  return Object.freeze({
    ok: true,
    outcome,
    state: committed,
    reaction
  });
}

// Map only canonical original HP-loss records to the one shared event
// dispatcher. No triggered event can itself become another trigger.
function dispatchConfirmedDamageEventsV2({
  state, statusState, events, skill, atMs, combatAtMs, battleFormat
}) {
  let nextState = state;
  const generated = [];
  const originals = events.filter(entry =>
    entry.type === "hit" &&
    entry.actorId !== entry.sourceActorId &&
    entry.reflected !== true &&
    entry.contactRetaliation !== true &&
    Number(entry.appliedDamage) > 0
  );
  for (const hit of originals) {
    for (const [eventType, ownerId, otherId] of [
      ["damage_dealt", hit.sourceActorId, hit.actorId],
      ["damage_taken", hit.actorId, hit.sourceActorId]
    ]) {
      const result = applyEventTriggeredBuffsV2({
        state: nextState, statusState, eventType, ownerId, otherId,
        skill, atMs, combatAtMs, battleFormat
      });
      nextState = result.state;
      generated.push(...result.events);
    }
  }
  return { state:nextState, events:generated };
}

export function resolveSkillCompletion({
  state,
  action,
  reaction = null,
  targetActionContext = null,
  battleFormat = null,
  resolutionAtMs = null,
  forcedOutcome = null,
  confirmedVisibleBodyContact = false
}) {
  const {
    actorId,
    targetId,
    skill,
    preparationMs,
    travelMs,
    recoveryMs,
    releaseAtMs,
    impactAtMs
  } = action;

  const presenceAtImpact = presenceEvasionFor(skill,targetActionContext);
  // Physical overlapping bodies are stronger evidence than a broad airborne
  // phase flag, but only for confirmed ground melee contact (not projectiles).
  const observedBodyContact = confirmedVisibleBodyContact === true &&
    skill.form === "contact" && skill.approachMode === "ground" &&
    // Actual ground contact may beat a broad airborne movement cue, but
    // cannot make a subterranean creature physically present on the surface.
    presenceAtImpact.reach.presence !== "underground";
  const presence = observedBodyContact
    ? Object.freeze({...presenceAtImpact,evasion:null})
    : presenceAtImpact;
  const mobilityEvasion =
    !observedBodyContact && reaction == null &&
    !(
      presence.reach.configured &&
      presence.reach.transientPresence
    )
      ? mobilityEvasionFor(
          skill,
          targetActionContext
        )
      : null;
  const reactionReadyAt = reaction?.readyAtMs ?? null;
  const hasAbsoluteResolutionAtMs =
    resolutionAtMs !== null &&
    resolutionAtMs !== undefined &&
    Number.isFinite(Number(resolutionAtMs));
  const combatImpactAtMs =
    hasAbsoluteResolutionAtMs
      ? Number(resolutionAtMs)
      : state.elapsedMs;
  const autoDodge = forcedOutcome == null && reaction == null
    ? autoDodgeEvasionFor({state, actorId, targetId, skill, atMs:combatImpactAtMs})
    : null;
  const rerolled=reselectPrelockedDecoyV1({state,action,atMs:combatImpactAtMs});
  const impactDecoyId=rerolled.reselected?rerolled.decoyId:action.decoyId;
  const attemptedDecoy=typeof impactDecoyId==="string";
  const decoyAtImpact=attemptedDecoy
    ? activeDecoyForV1(state,targetId,impactDecoyId,combatImpactAtMs):null;
  const outcome =
    forcedOutcome ??
    (attemptedDecoy ? (decoyAtImpact ? "decoy" : "decoy_expired") : null) ??
    reaction?.outcome ??
    autoDodge?.outcome ??
    presence.evasion?.outcome ??
    mobilityEvasion?.outcome ??
    "hit";
  let nextState = state;
  let barrierIntercepted = false;
  const events = [
    event("skill-start", 0, {
      actorId,
      targetId,
      skillId: skill.id,
      preparationMs
    })
  ];

  if (reaction) {
    events.push(event("reaction-start", reaction.startedAtMs, {
      actorId: targetId,
      targetId: actorId,
      skillId: reaction.skillId,
      preparationMs: reaction.preparationMs
    }));
    events.push(event("reaction-ready", reactionReadyAt, {
      actorId: targetId,
      targetId: actorId,
      skillId: reaction.skillId
    }));
  }

  if (!(outcome === "countered" && reactionReadyAt < releaseAtMs)) {
    events.push(event("skill-release", releaseAtMs, {
      actorId,
      targetId,
      skillId: skill.id,
      form: skill.form,
      element: skill.element,
      approachMode: skill.approachMode
    }));
  }

  if (outcome === "countered") {
    events.push(event("skill-countered", reactionReadyAt, {
      actorId,
      targetId,
      skillId: skill.id,
      reactionSkillId: reaction.skillId
    }));
    events.push(event("skill-cancelled", reactionReadyAt, {
      actorId,
      targetId,
      skillId: skill.id,
      reason: "countered"
    }));
  } else {
    events.push(event("skill-arrive", impactAtMs, {
      actorId,
      targetId,
      skillId: skill.id,
      outcome,
      form: skill.form,
      approachMode: skill.approachMode
    }));

    if (outcome === "decoy") {
      const interception=resolveDecoyHitV1({state:nextState,actorId,targetId,
        decoyId:impactDecoyId,skillId:skill.id,atMs:combatImpactAtMs,impactAtMs});
      nextState=interception.state;
      events.push(...interception.events);
    } else if (outcome === "hit") {
      const damage =
        statAdjustedDamageFor(
          nextState,
          action.mirrorReturn?.originalActorId ?? actorId,
          targetId,
          skill
        );
      const applied =
        applyCombatDamageV1({
          state: nextState,
          sourceActorId: actorId,
          targetActorId: targetId,
          damage: damage.damage,
          atMs: combatImpactAtMs,
          hitsIntangible: skill.hitsIntangible === true,
          incomingKind: skill.form,
          contactedEntityId: action.barrierContactId
        });
      nextState = applied.state;
      barrierIntercepted = applied.entityId !== null;
      // Only a confirmed body hit of the true enemy removes ALL illusions.
      // Decoy interception happens earlier and never applies status/debuff
      // effects to the fighter. A shielded direct hit still reveals the real
      // body; intangible protection and barrier hits do not.
      if(!barrierIntercepted && !applied.intangibleProtection &&
          actorId!==targetId && skill.targetRelations?.includes("enemy")){
        const revealed=dismissDecoysOnTrueHitV1(nextState,targetId);
        nextState=revealed.state;
        if(revealed.removedIds.length)events.push(event("decoys-revealed",impactAtMs,{
          actorId:targetId,sourceActorId:actorId,skillId:skill.id,
          removedDecoyIds:revealed.removedIds
        }));
      }
      if (!barrierIntercepted && skill.evasionSiphon) {
        const theft=applyEvasionSiphonV1({state:nextState,actorId,targetId,skill,atMs:combatImpactAtMs});
        nextState=theft.state;
        events.push(event("evasion-charge-stolen",impactAtMs,{
          actorId,targetId,skillId:skill.id,stolen:theft.stolen,restored:theft.restored
        }));
      }

      if (barrierIntercepted) {
        events.push(event("combat-entity-hit", impactAtMs, {
          actorId: targetId, sourceActorId: actorId, skillId: skill.id,
          entityId: applied.entityId, absorbedByEntity: applied.absorbedByEntity,
          destroyedEntityId: applied.destroyedEntityId
        }));
      } else {
      events.push(event("hit", impactAtMs, {
        actorId: targetId,
        sourceActorId: actorId,
        skillId: skill.id,
        baseDamage: damage.baseDamage,
        damageChannel: damage.damageChannel,
        damageBonusPct: damage.damageBonusPct,
        resistancePct: damage.resistancePct,
        damage: damage.damage,
        absorbedByShield:
          applied.absorbedByShield,
        appliedDamage:
          applied.appliedDamage,
        // The UI may distinguish a true immaterial block from a normal miss.
        intangibleProtection: applied.intangibleProtection === true,
        hpBefore: applied.hpBefore,
        hpAfter: applied.hpAfter
      }));
      }

      // A confirmed melee hit can trigger spikes even when its HP damage
      // was zero or shielded. Evades and mirror interceptions do not hit.
      if (skill.form === "contact" && !barrierIntercepted) {
        const thorns = applyCombatContactRetaliationV1({
          state: nextState, attackerId: actorId, defenderId: targetId,
          atMs: combatImpactAtMs
        });
        nextState = thorns.state;
        if (thorns.requestedDamage > 0) {
          events.push(event("hit", impactAtMs, {
            actorId, sourceActorId: targetId, skillId: skill.id,
            contactRetaliation: true, damage: thorns.requestedDamage,
            appliedDamage: thorns.appliedDamage,
            absorbedByShield: thorns.absorbedByShield,
            hpBefore: thorns.hpBefore, hpAfter: thorns.hpAfter
          }));
        }
      }

      if (!barrierIntercepted && skill.effect.interruptsPreparation && !combatProtectionForIncomingV1({
        state: nextState, targetActorId: targetId,
        domain: "negative_status", atMs: combatImpactAtMs,
        hitsIntangible: skill.hitsIntangible === true
      }).protected) {
        events.push(event("charge-interrupt", impactAtMs, {
          actorId: targetId,
          sourceActorId: actorId,
          skillId: skill.id,
          reason: "stun",
          stunMs: skill.effect.stunMs
        }));
      }

      const tactical =
        applyImmediateTacticalEffectsV1({
          state: nextState,
          conditionState: state,
          actorId,
          targetId,
          skill: skill.effects?.some(effect => isReserveEffectTargetScopeV2(effect.targetScope))
            ? { ...skill, effects: skill.effects.filter(effect => !isReserveEffectTargetScopeV2(effect.targetScope)) }
            : skill,
          atMs: impactAtMs,
          combatAtMs: combatImpactAtMs,
          battleFormat,
          // No lifesteal from the return leg of a mirrored projectile.
          directDamageApplied: action.mirrorReturn ? 0 : applied.appliedDamage,
          contactedEntityId: action.barrierContactId,
          blockedByBarrierTargetId: barrierIntercepted ? targetId : null,
          allowLifeSteal: !action.mirrorReturn
        });
      nextState = tactical.state;
      events.push(...tactical.events);

      const originalHitEvents = [...events];
      const triggered = dispatchConfirmedDamageEventsV2({
        state: nextState,
        statusState: state,
        skill,
        events: originalHitEvents,
        atMs: impactAtMs,
        combatAtMs: combatImpactAtMs,
        battleFormat
      });
      nextState = triggered.state;
      events.push(...triggered.events);

      // A multi-target attack can be evaded by one victim while still
      // hitting another. Preserve the existing per-defender reactive buff
      // trigger, using only the native evasion events of the original hit.
      // Generated proc hits are never fed back into the trigger dispatcher.
      for (const avoided of tactical.events.filter(entry =>
        entry.type === "skill-target-evaded"
      )) {
        const reaction = applyEventTriggeredBuffsV2({
          state: nextState,
          statusState: state,
          eventType: "evaded",
          ownerId: avoided.actorId,
          otherId: actorId,
          skill,
          atMs: impactAtMs,
          combatAtMs: combatImpactAtMs,
          battleFormat
        });
        nextState = reaction.state;
        events.push(...reaction.events);
      }

      nextState =
        applyPersistentZoneEffectsV1({
          state: nextState,
          actorId,
          targetId,
          skill,
          atMs:
            hasAbsoluteResolutionAtMs
              ? combatImpactAtMs
              : nextState.elapsedMs +
                impactAtMs,
          reinforcementsAtStart: action.persistentZoneReinforcementsAtStart ?? []
        });
    } else if (outcome === "reflected") {
      const damage =
        statAdjustedDamageFor(
          nextState,
          actorId,
          actorId,
          skill
        );
      const applied =
        applyCombatDamageV1({
          state: nextState,
          sourceActorId: targetId,
          targetActorId: actorId,
          damage: damage.damage,
          atMs: combatImpactAtMs,
          hitsIntangible: skill.hitsIntangible === true,
          incomingKind: skill.form
        });
      nextState = applied.state;

      events.push(event("hit", impactAtMs, {
        actorId,
        sourceActorId: targetId,
        skillId: skill.id,
        reflected: true,
        baseDamage: damage.baseDamage,
        damageChannel: damage.damageChannel,
        damageBonusPct: damage.damageBonusPct,
        resistancePct: damage.resistancePct,
        damage: damage.damage,
        absorbedByShield:
          applied.absorbedByShield,
        appliedDamage:
          applied.appliedDamage,
        hpBefore: applied.hpBefore,
        hpAfter: applied.hpAfter
      }));
    } else {
      events.push(event(`skill-${outcome}`, impactAtMs, {
        actorId,
        targetId,
        skillId: skill.id,
        reactionSkillId: reaction?.skillId ?? null,
        evasionSourceSkillId:
          autoDodge?.sourceSkillId ??
          presence.evasion?.sourceSkillId ??
          mobilityEvasion?.sourceSkillId ??
          null,
        evasionSourceApproachMode:
          presence.evasion?.sourceApproachMode ??
          mobilityEvasion?.sourceApproachMode ??
          null,
        evasionReason:
          autoDodge?.reason ??
          presence.evasion?.reason ??
          (
            mobilityEvasion
              ? "mobility"
              : reaction
                ? "reaction"
                : null
          ),
        targetPresence:
          presence.reach.presence
      }));
    }
  }

  if (outcome === "evaded") {
    // The *defender* owns evasion, after the native resolver confirms it.
    const evasion = applyEventTriggeredBuffsV2({
      state: nextState,
      statusState: state,
      eventType: "evaded",
      ownerId: targetId,
      otherId: actorId,
      skill,
      atMs: impactAtMs,
      combatAtMs: combatImpactAtMs,
      battleFormat
    });
    nextState = evasion.state;
    events.push(...evasion.events);
  }

  // Native skill approaches are movement too. They are recorded once when
  // the actual action reaches its impact/completion, never per animation
  // frame and never for a stationary projectile or a countered preparation.
  if (outcome !== "countered" &&
      skill.approachMode !== "none" &&
      Number(travelMs) > 0) {
    const movement = applyEventTriggeredBuffsV2({
      state: nextState,
      statusState: state,
      eventType: "movement",
      ownerId: actorId,
      otherId: targetId,
      skill,
      atMs: impactAtMs,
      combatAtMs: combatImpactAtMs,
      battleFormat
    });
    nextState = movement.state;
    events.push(...movement.events);
  }

  const resolutionAt =
    outcome === "countered" ? reactionReadyAt : impactAtMs;

  events.push(event("skill-recovery-complete", resolutionAt + recoveryMs, {
    actorId,
    skillId: skill.id
  }));

  return Object.freeze({
    ok: true,
    actionType: "skill",
    actorId,
    targetId,
    skillId: skill.id,
    ...(skill.echoSourceSkillId?{echoCopied:true,echoSourceSkillId:skill.echoSourceSkillId}:{}),
    outcome,
    persistentZoneOnly:
      isPurePersistentZoneSkill(skill),
    barrierIntercepted,
    state: nextState,
    reactionApplied: reaction?.skillId ?? null,
    evasionApplied:
      autoDodge?.sourceSkillId ??
      presence.evasion?.sourceSkillId ??
      mobilityEvasion?.sourceSkillId ??
      null,
    evasionReason:
      autoDodge?.reason ??
      presence.evasion?.reason ??
      (
        mobilityEvasion
          ? mobilityEvasion.reason ?? "mobility"
          : reaction
            ? "reaction"
            : null
      ),
    targetPresence:
      presence.reach.presence,
    timelineMs: Object.freeze({
      basePreparation: skill.preparationMs,
      preparation: preparationMs,
      travel: travelMs,
      recovery: recoveryMs,
      reactionReady: reactionReadyAt
    }),
    events: Object.freeze(events.sort((a, b) => a.atMs - b.atMs))
  });
}

export function resolveSkill({
  state,
  actorId,
  targetId,
  skill,
  reactionSkill = null,
  decoyId = null,
  skillSpeedMultiplier = 1,
  battleFormat = null
}) {
  const started = resolveSkillStart({
    state,
    actorId,
    targetId,
    skill,
    decoyId,
    skillSpeedMultiplier,
    battleFormat
  });
  if (!started.ok) {
    return started;
  }

  let nextState = started.state;
  let reaction = null;

  if (reactionSkill) {
    const reactionResult = resolveReaction({
      state: nextState,
      action: started.action,
      reactionSkill,
      elapsedMs: 0,
      skillSpeedMultiplier,
      battleFormat
    });
    if (reactionResult.ok) {
      nextState = reactionResult.state;
      reaction = reactionResult.reaction;
    }
  }

  return resolveSkillCompletion({
    state: nextState,
    action: started.action,
    reaction,
    battleFormat
  });
}
