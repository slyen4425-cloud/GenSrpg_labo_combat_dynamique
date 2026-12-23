import {
  withFighterEnergy
} from "./combat-state.js";
import {
  computeCombatDamageV1
} from "./combat-damage-v1.js";
import {
  applyCombatDamageV1,
  applyCombatHealV1,
  healerAmountV1
} from "./combat-damage-application-v1.js";
import {
  resolveTacticalEffectTargetIdsV1
} from "./tactical-effect-targeting-v1.js";
import {
  activeStatusEffectsV1,
  applyStatusEffectV1,
  removeStatusEffectsV1,
  consumeCaptureMarkerStacksV1,
  validateStatusEffectForTargetV1
} from "./status-effect-runtime-v1.js";
import {
  combatProtectionForIncomingV1
} from "./combat-protection-v1.js";
import {
  scheduleSkillEffectV1
} from "./scheduled-effect-runtime-v1.js";
import { markerStatusDefinitionV1 } from "../../contracts/capture-marker-v1.js";
import {createCombatBarrierV1} from "./combat-entity-v1.js";

const SUPPORTED_KINDS = new Set([
  "damage",
  "heal",
  "energy_restore",
  "energy_drain",
  "life_steal",
  "knockout",
  "apply_status",
  "apply_marker",
  "consume_marker",
  "cleanse",
  "dispel",
  "persistent_zone",
  "scheduled_effect",
  "summon_entity"
]);

const MULTI_TARGET_SCOPES = new Set([
  "all_enemies",
  "all_allies",
  "all_except_self"
]);

function fighterOf(state, fighterId) {
  const fighter = state.fighters[fighterId];
  if (!fighter) {
    throw new RangeError(
      "Unknown fighter: " + fighterId
    );
  }
  return fighter;
}

function targetIdsForEffect({
  state,
  actorId,
  targetId,
  effect,
  battleFormat,
  allowKnockedOutTarget = false
}) {
  return resolveTacticalEffectTargetIdsV1({
    format: battleFormat,
    state,
    actorId,
    targetId,
    targetScope: effect.targetScope,
    allowKnockedOutTarget
  });
}

export function unsupportedImmediateTacticalEffectV1(
  skill,
  {
    battleFormat = null,
    state = null,
    actorId = null,
    targetId = null
  } = {}
) {
  const effects = Array.isArray(skill?.effects)
    ? skill.effects
    : [];

  for (const effect of effects) {
    if (!SUPPORTED_KINDS.has(effect.kind)) {
      return Object.freeze({
        kind: effect.kind,
        targetScope: effect.targetScope,
        reason: "unsupported_kind"
      });
    }

    if (
      MULTI_TARGET_SCOPES.has(
        effect.targetScope
      ) &&
      (
        !battleFormat ||
        typeof battleFormat.teamOf !== "function"
      )
    ) {
      return Object.freeze({
        kind: effect.kind,
        targetScope: effect.targetScope,
        reason: "missing_battle_format"
      });
    }

    if (
      effect.kind === "apply_status" &&
      effect.status.kind === "stat_modifier" &&
      state !== null
    ) {
      const affectedIds =
        targetIdsForEffect({
          state,
          actorId,
          targetId,
          effect,
          battleFormat
        });

      for (const affectedId of affectedIds) {
        const validation =
          validateStatusEffectForTargetV1({
            state,
            targetActorId: affectedId,
            status: effect.status
          });

        if (!validation.ok) {
          return Object.freeze({
            kind: effect.kind,
            targetScope:
              effect.targetScope,
            reason:
              "unsupported_status_stat",
            statId: validation.statId
          });
        }
      }
    }
  }

  return null;
}

function applyDamageEffect({
  state,
  actorId,
  affectedId,
  skill,
  effect,
  atMs,
  combatAtMs,
  contactedEntityId = undefined
}) {
  const damage = computeCombatDamageV1({
    state,
    attackerId: actorId,
    targetId: affectedId,
    baseDamage: effect.amount,
    channel:
      effect.channel ??
      skill.element ??
      "physical",
    ignoreResistancePct:
      effect.ignoreResistancePct ?? 0,
    ignoreDamageReductionPct:
      effect.ignoreDamageReductionPct ?? 0,
    atMs: combatAtMs
  });

  const applied = applyCombatDamageV1({
    state,
    sourceActorId: actorId,
    targetActorId: affectedId,
    damage: damage.damage,
    atMs: combatAtMs,
    hitsIntangible: skill.hitsIntangible === true,
    incomingKind: skill.form ?? "scheduled",
    contactedEntityId
  });

  return Object.freeze({
    state: applied.state,
    event: Object.freeze({
      type: "hit",
      atMs,
      actorId: affectedId,
      sourceActorId: actorId,
      skillId: skill.id,
      tacticalEffect: true,
      baseDamage: damage.baseDamage,
      damageChannel:
        damage.damageChannel,
      damageBonusPct:
        damage.damageBonusPct,
      resistancePct:
        damage.resistancePct,
      damage: damage.damage,
      absorbedByShield:
        applied.absorbedByShield,
      appliedDamage:
        applied.appliedDamage,
      intangibleProtection: applied.intangibleProtection === true,
      hpBefore: applied.hpBefore,
      hpAfter: applied.hpAfter
    })
  });
}

function targetMeetsEffectConditionV1({state,targetActorId,condition,atMs}){
  if(!condition)return true;
  if(!state.fighters[targetActorId])return false;
  const present=activeStatusEffectsV1(state,targetActorId,atMs).some(entry=>{
    const definition=entry.definition;
    const matches=condition.type==="source_status_id" ? definition.id===condition.value
      : condition.type==="sleep"
      ? definition.kind==="stun" && definition.durationModel==="until_damage"
      : condition.type==="status_kind" ? definition.kind===condition.value
      : condition.type==="status_kind_any" ? condition.values.includes(definition.kind)
      : definition.kind==="stack_counter" &&
        definition.id==="marker:"+condition.value &&
        definition.tags.includes("gensrpg:marker:v1");
    return matches && entry.stacks>=condition.minimum;
  });
  return condition.invert===true?!present:present;
}

export function applyImmediateTacticalEffectsV1({
  state,
  actorId,
  targetId,
  skill,
  atMs,
  conditionState = state,
  combatAtMs = atMs,
  battleFormat = null,
  thresholdDepth = 0,
  directDamageApplied = 0,
  contactedEntityId = undefined,
  blockedByBarrierTargetId = null,
  allowLifeSteal = true,
  allowRevivalHeal = false
}) {
  const unsupported =
    unsupportedImmediateTacticalEffectV1(
      skill,
      {
        battleFormat,
        state,
        actorId,
        targetId
      }
    );
  if (unsupported !== null) {
    throw new RangeError(
      "Unsupported tactical effect: " +
        unsupported.kind +
        " / " +
        unsupported.targetScope +
        " / " +
        unsupported.reason
    );
  }

  let nextState = state;
  const events = [];
  // Multi-target attack impacts have one target-specific evasion decision
  // per victim, not one global outcome for the entire skill. This is made
  // from the status snapshot at true impact, not mutable intermediate effects.
  const perVictimAutoDodge = new Map();
  const hasHostileMultiTargetEffect = skill.category === "offensive" &&
    skill.dodgeable !== false &&
    skill.form !== "self" &&
    (skill.effects ?? []).some(item =>
      ["all_enemies", "all_except_self"].includes(item.targetScope) &&
      ["damage", "knockout", "apply_status", "apply_marker", "energy_drain", "dispel"].includes(item.kind)
    );
  const isHostileEffect = effect =>
    effect.kind === "damage" ||
    effect.kind === "knockout" ||
    effect.kind === "energy_drain" ||
    effect.kind === "dispel" ||
    (effect.kind === "apply_status" &&
      effect.status.polarity === "detrimental") ||
    (effect.kind === "apply_marker" &&
      effect.marker.polarity === "detrimental");
  // The originating ActionResolver has already applied this skill's direct hit.
  // Only real HP lost counts, not damage requested, shields or later reflected HP.
  let lifeStealDamage = actorId !== targetId
    ? Math.max(0, Number(directDamageApplied) || 0) : 0;

  // Legacy editor field effect.heal uses the SAME canonical tactical HP
  // application and event path as modern effects[].heal. The Skill Contract
  // rejects a positive legacy heal combined with an effects[] heal.
  const legacyHeal = Math.max(0, Number(skill.effect?.heal) || 0);
  const effects = legacyHeal > 0
    ? [{ kind: "heal", targetScope: "target", amount: legacyHeal }, ...(skill.effects ?? [])]
    : skill.effects ?? [];

  for (const effect of effects) {
    if (effect.kind === "persistent_zone") {
      continue;
    }

    if (effect.kind === "life_steal") {
      // Collected once at the end, so effect order in the editor is irrelevant.
      continue;
    }

    if (effect.kind === "scheduled_effect") {
      // A target-bound payload cannot be scheduled through a wall that
      // physically intercepted this same attack at its actual impact.
      if (blockedByBarrierTargetId === targetId && actorId !== targetId &&
          effect.targetScope !== "self") continue;
      const scheduled =
        scheduleSkillEffectV1({
          state: nextState,
          sourceActorId: actorId,
          targetActorId: targetId,
          sourceSkillId: skill.id,
          skillElement:
            skill.element ?? null,
          hitsIntangible: skill.hitsIntangible === true,
          effect,
          atMs: combatAtMs
        });
      nextState = scheduled.state;
      events.push(Object.freeze({
        type: "scheduled-effect-created",
        atMs,
        actorId,
        targetId,
        skillId: skill.id,
        scheduledEffectId:
          scheduled.record.id,
        ...(scheduled.record.visualCue?{visualCue:scheduled.record.visualCue}:{}),
        dueAtMs:
          scheduled.record.dueAtMs
      }));
      continue;
    }

    const affectedIds = effect.targetScope === "all_active"
      ? Object.keys(nextState.fighters)
      : targetIdsForEffect({
        state: nextState,
        actorId,
        targetId,
        effect,
        battleFormat,
        allowKnockedOutTarget: allowRevivalHeal === true && effect.kind === "heal" && effect.targetScope === "target"
      });

    for (const affectedId of affectedIds) {
      const interceptedTarget = blockedByBarrierTargetId === affectedId && actorId !== affectedId;
      if (interceptedTarget) {
        if (effect.kind === "damage") {
          // Tactical-only damage still hits the physical wall, but NEVER
          // continues to the fighter if an earlier component destroyed it.
          if (!(nextState.combatEntities ?? []).some(entry =>
            entry.id === contactedEntityId && entry.hp > 0)) continue;
        } else if (isHostileEffect(effect) || effect.kind === "consume_marker") {
          continue;
        }
      }
      // The impact snapshot is immutable: an earlier hit in the same skill
      // cannot suppress its explicitly authored bonus against a sleeper.
      if(!targetMeetsEffectConditionV1({state:conditionState,targetActorId:effect.condition?.type==="source_status_id"?actorId:affectedId,
        condition:effect.condition,atMs:combatAtMs}))continue;
      if (hasHostileMultiTargetEffect && isHostileEffect(effect) &&
          actorId !== affectedId) {
        if (!perVictimAutoDodge.has(affectedId)) {
          const activeDodge = activeStatusEffectsV1(state, affectedId, combatAtMs)
            .find(entry => entry.definition.kind === "auto_dodge");
          perVictimAutoDodge.set(affectedId, activeDodge ?? null);
        }
        const protection = perVictimAutoDodge.get(affectedId);
        if (protection) {
          if (!events.some(entry => entry.type === "skill-target-evaded" &&
            entry.actorId === affectedId)) {
            events.push(Object.freeze({
              type: "skill-target-evaded",
              atMs,
              actorId: affectedId,
              targetId: affectedId,
              sourceActorId: actorId,
              skillId: skill.id,
              evasionReason: "auto_dodge",
              evasionSourceSkillId: protection.sourceSkillId ?? null
            }));
          }
          continue;
        }
      }
      if (effect.kind === "summon_entity" && effect.entityKind === "creature") {
        // The roster owner places the fighter once the action has succeeded.
        continue;
      }
      if (effect.kind === "summon_entity") {
        const summoned=createCombatBarrierV1({state:nextState,sourceActorId:actorId,
          protectedActorId:affectedId,sourceSkillId:skill.id,effect,atMs:combatAtMs});
        nextState=summoned.state;
        events.push(Object.freeze({type:summoned.record?"combat-entity-created":"combat-entity-rejected",
          atMs,actorId:affectedId,sourceActorId:actorId,skillId:skill.id,
          entityId:summoned.record?.id??null,
          maxHp:summoned.record?.maxHp??0,
          reason:summoned.record?null:summoned.outcome}));
        continue;
      }
      if (effect.kind === "knockout") {
        const victim=fighterOf(nextState,affectedId);
        const activeShields=victim.statusEffects.filter(entry=>
          entry.definition.kind==="shield" &&
          entry.appliedAtMs<=combatAtMs &&
          (entry.expiresAtMs==null || entry.expiresAtMs>combatAtMs));
        const shieldTotal=activeShields.reduce((sum,entry)=>
          sum+Math.max(0,Number(entry.shieldRemaining)||0),0);
        const applied=applyCombatDamageV1({
          state:nextState,sourceActorId:actorId,targetActorId:affectedId,
          damage:Math.max(0,victim.hp)+shieldTotal,
          atMs:combatAtMs,hitsIntangible:skill.hitsIntangible===true,
          incomingKind:skill.form??"other"
        });
        nextState=applied.state;
        events.push(Object.freeze({
          type:"hit",atMs,actorId:affectedId,
          sourceActorId:actorId,skillId:skill.id,tacticalEffect:true,
          markerKnockout:true,
          damage:applied.requestedDamage,appliedDamage:applied.appliedDamage,
          absorbedByShield:applied.absorbedByShield,
          hpBefore:applied.hpBefore,hpAfter:applied.hpAfter,
          protectingStatusIds:applied.protectingStatusIds??[],
           intangibleProtection:applied.intangibleProtection===true
        }));
        continue;
      }

      if (effect.kind === "damage") {
        const applied = applyDamageEffect({
          state: nextState,
          actorId,
          affectedId,
          skill,
          effect,
          atMs,
          combatAtMs,
          contactedEntityId
        });
        nextState = applied.state;
        // Only damage dealt by this immediate skill to its designated enemy
        // targets enters the drain pool. Zones/DoT/retaliation remain separate.
        if (affectedId !== actorId &&
            ["target", "all_enemies"].includes(effect.targetScope)) {
          lifeStealDamage += applied.event.appliedDamage;
        }
        events.push(interceptedTarget
          ? Object.freeze({...applied.event,type:"combat-entity-hit",entityId:contactedEntityId})
          : applied.event);
        continue;
      }

      if (effect.kind === "heal") {
        const healed=applyCombatHealV1({state:nextState,targetActorId:affectedId,amount:healerAmountV1(nextState,actorId,effect.amount),atMs:combatAtMs});
        nextState=healed.state;
        const before=healed.hpBefore;
        const after=healed.hpAfter;
        if(healed.convertedRequested>0) events.push(Object.freeze({
          type:"heal-converted",atMs,actorId:affectedId,
          sourceActorId:healed.curseSourceActorId,healerActorId:actorId,
          skillId:skill.id,requested:healed.convertedRequested,
          appliedDamage:healed.convertedDamage,absorbedByShield:healed.absorbedByShield,
          immuneDamage:healed.immuneDamage
        }));
        if(healed.applied>0||healed.convertedRequested===0) events.push(Object.freeze({
          type: "heal",
          atMs,
          actorId: affectedId,
          sourceActorId: actorId,
          skillId: skill.id,
          requested: effect.amount,
          applied: healed.applied,
          hpBefore: before,
          hpAfter: after
        }));
        continue;
      }

      if (
        effect.kind === "energy_restore" ||
        effect.kind === "energy_drain"
      ) {
        const before = fighterOf(
          nextState,
          affectedId
        ).energy;
        nextState = withFighterEnergy(
          nextState,
          affectedId,
          effect.kind === "energy_restore"
            ? before + effect.amount
            : before - effect.amount
        );
        const after = fighterOf(
          nextState,
          affectedId
        ).energy;

        events.push(Object.freeze({
          type:
            effect.kind === "energy_restore"
              ? "energy-restored"
              : "energy-drained",
          atMs,
          actorId: affectedId,
          sourceActorId: actorId,
          skillId: skill.id,
          requested: effect.amount,
          applied:
            effect.kind === "energy_restore"
              ? after - before
              : before - after,
          energyBefore: before,
          energyAfter: after
        }));
        continue;
      }

      if (effect.kind === "apply_marker") {
        const definition = markerStatusDefinitionV1(effect.marker);
        const protection = definition.polarity === "detrimental"
          ? combatProtectionForIncomingV1({
              state: nextState, targetActorId: affectedId,
              domain: "negative_status", atMs: combatAtMs,
              hitsIntangible: skill.hitsIntangible === true
            })
          : {protected: false, protectingStatusIds: []};
        if (protection.protected) {
          events.push(Object.freeze({
            type: "status-immune", atMs, actorId: affectedId,
            sourceActorId: actorId, skillId: skill.id,
            statusId: definition.id, statusKind: definition.kind,
            protectingStatusIds: protection.protectingStatusIds
          }));
          continue;
        }
        for (let index = 0; index < effect.charges; index += 1) {
          const thresholdEvents = [];
          nextState = applyStatusEffectV1({
            state: nextState,
            targetActorId: affectedId,
            sourceActorId: actorId,
            sourceSkillId: skill.id,
            status: definition,
            atMs: combatAtMs,
            hitsIntangible: skill.hitsIntangible === true,
            thresholdDepth,
            eventAtMs: atMs,
            onThresholdEvents: more => thresholdEvents.push(...more)
          });
          events.push(...thresholdEvents);
        }
        events.push(Object.freeze({
          type: "marker-applied", atMs, actorId: affectedId,
          sourceActorId: actorId, skillId: skill.id,
          markerId: effect.marker.id, charges: effect.charges
        }));
        continue;
      }

      if (effect.kind === "consume_marker") {
        const consumed = consumeCaptureMarkerStacksV1({
          state: nextState, targetActorId: affectedId,
          markerId: effect.markerId, count: effect.count,
          minimum: effect.minimum, atMs: combatAtMs
        });
        if (consumed.consumed === 0) continue;
        nextState = consumed.state;
        events.push(Object.freeze({
          type: "markers-consumed", atMs, actorId: affectedId,
          sourceActorId: actorId, skillId: skill.id,
          markerId: effect.markerId, charges: consumed.consumed,
          removed: consumed.removed
        }));
        if (effect.effects.length > 0) {
          // Multiply numeric child amounts once from the actual native stack count.
          // One downstream damage event keeps shields, immunity and resistance native.
          // Missing perCharge preserves every historical flat child amount.
          const childEffects = effect.perCharge === true
            ? effect.effects.map(child => (
                ["damage", "heal", "energy_restore", "energy_drain"].includes(child.kind)
                  ? {...child, amount: child.amount * consumed.consumed}
                  : child
              ))
            : effect.effects;
          const triggered = applyImmediateTacticalEffectsV1({
            state: nextState,
            // A self-marker consumer spends stacks on its caster, but child
            // effects addressed to "target" must retain the original enemy.
            // Preserve all historical target-scoped consumers unchanged.
            actorId, targetId: effect.targetScope === "self" ? targetId : affectedId,
            skill: {...skill, effects: childEffects},
            atMs, combatAtMs, battleFormat,
            thresholdDepth: thresholdDepth + 1,
            allowLifeSteal: false
          });
          nextState = triggered.state;
          events.push(...triggered.events);
        }
        continue;
      }

      if (effect.kind === "apply_status") {
        const protection =
          effect.status.polarity ===
            "detrimental"
            ? combatProtectionForIncomingV1({
                state: nextState,
                targetActorId: affectedId,
                domain: "negative_status",
                atMs: combatAtMs,
                hitsIntangible: skill.hitsIntangible === true
              })
            : Object.freeze({
                protected: false,
                protectingStatusIds:
                  Object.freeze([])
              });

        if (protection.protected) {
          events.push(Object.freeze({
            type: "status-immune",
            atMs,
            actorId: affectedId,
            sourceActorId: actorId,
            skillId: skill.id,
            statusId: effect.status.id,
            statusKind: effect.status.kind,
            protectingStatusIds:
              protection.protectingStatusIds
          }));
          continue;
        }

        const triggeredEvents = [];
        nextState = applyStatusEffectV1({
          state: nextState,
          targetActorId: affectedId,
          sourceActorId: actorId,
          sourceSkillId: skill.id,
          status: effect.status,
          atMs: combatAtMs,
          hitsIntangible: skill.hitsIntangible === true,
          thresholdDepth,
          eventAtMs: atMs,
          onThresholdEvents: more => triggeredEvents.push(...more)
        });
        events.push(Object.freeze({
          type: "status-applied",
          atMs,
          actorId: affectedId,
          sourceActorId: actorId,
          skillId: skill.id,
          statusId: effect.status.id,
          statusKind: effect.status.kind
        }));
        events.push(...triggeredEvents);

        if (effect.status.kind === "stun") {
          events.push(Object.freeze({
            type: "charge-interrupt",
            atMs,
            actorId: affectedId,
            sourceActorId: actorId,
            skillId: skill.id,
            reason: "stun",
            stunMs:
              effect.status.durationMs
          }));
        }
        continue;
      }

      if (
        effect.kind === "cleanse" ||
        effect.kind === "dispel"
      ) {
        const beforeIds =
          fighterOf(
            nextState,
            affectedId
          ).statusEffects.map(
            (entry) => entry.definition.id
          );
        nextState = removeStatusEffectsV1({
          state: nextState,
          targetActorId: affectedId,
          polarity:
            effect.kind === "cleanse"
              ? "detrimental"
              : "beneficial",
          statusTags: effect.statusTags,
          slowOnly: effect.kind === "cleanse" && effect.slowOnly === true
        });
        const afterIds = new Set(
          fighterOf(
            nextState,
            affectedId
          ).statusEffects.map(
            (entry) => entry.definition.id
          )
        );
        events.push(Object.freeze({
          type:
            effect.kind === "cleanse"
              ? "status-cleansed"
              : "status-dispelled",
          atMs,
          actorId: affectedId,
          sourceActorId: actorId,
          skillId: skill.id,
          removedStatusIds:
            Object.freeze(
              beforeIds.filter(
                (id) => !afterIds.has(id)
              )
            )
        }));
      }
    }
  }

  // HP returns through the exact same native fighter HP primitive and heal
  // event as regular healing. A dead caster cannot be resurrected by leeching.
  if (allowLifeSteal && lifeStealDamage > 0 &&
      Number(fighterOf(nextState, actorId).hp) > 0) {
    for (const effect of effects) {
      if (effect.kind !== "life_steal") continue;
      if(!targetMeetsEffectConditionV1({state:conditionState,targetActorId:actorId,condition:effect.condition,atMs:combatAtMs})) continue;
      const requested = Math.min(
        effect.maxHeal ?? Infinity,
        Math.round(lifeStealDamage * effect.percent) / 100
      );
      if (requested <= 0) continue;
      const healed=applyCombatHealV1({state:nextState,targetActorId:actorId,amount:requested,atMs:combatAtMs});
      nextState=healed.state;
      const before=healed.hpBefore;
      const after=healed.hpAfter;
      if(healed.convertedRequested>0) events.push(Object.freeze({
        type:"heal-converted",lifeSteal:true,atMs,actorId,
        sourceActorId:healed.curseSourceActorId,healerActorId:actorId,
        skillId:skill.id,requested:healed.convertedRequested,
        appliedDamage:healed.convertedDamage,absorbedByShield:healed.absorbedByShield,
        immuneDamage:healed.immuneDamage
      }));
      if(healed.applied>0||healed.convertedRequested===0) events.push(Object.freeze({
        type: "heal", lifeSteal: true, atMs, actorId,
        sourceActorId: actorId, skillId: skill.id,
        damageBasis: lifeStealDamage, requested,
        applied: healed.applied, hpBefore: before, hpAfter: after
      }));
    }
  }

  return Object.freeze({
    state: nextState,
    events: Object.freeze(events)
  });
}
