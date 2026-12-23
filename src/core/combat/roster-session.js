import { resumeStatusEffectsV1, hasActiveStatusKindV1 } from "./status-effect-runtime-v1.js";
import { normalizeRosterVoluntarySwitchCooldownMsV1 } from "../../contracts/roster-switch-policy-v1.js";
import {
  createCombatState
} from "./combat-state.js";
import {
  resolveSkillStart
} from "./action-resolver.js";
import {
  applyImmediateTacticalEffectsV1,
  unsupportedImmediateTacticalEffectV1
} from "./immediate-tactical-effects-v1.js";
import {
  normalizeCombatTargetRefV1
} from "../../contracts/combat-target-ref-v1.js";
import { normalizeSkillEffectV1 } from "../../contracts/skill-effect-v1.js";

function requiredString(value, field) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new TypeError(`${field} must be a non-empty string`);
  }
  return value.trim();
}

function cloneFighterForSlot(config, slotId, snapshot = null, atMs = 0) {
  const source = snapshot ?? config;
  return {
    ...config,
    id: slotId,
    initialHp: source.hp ?? source.initialHp ?? config.initialHp ?? config.maxHp,
    initialEnergy:
      source.energy ?? source.initialEnergy ?? config.initialEnergy ?? 0,
    energyChargeProgressMs: source.energyChargeProgressMs ?? 0,
    chargeTimeEffects: source.chargeTimeEffects ?? [],
    skillCooldowns: source.skillCooldowns ?? {},
    skillUseCounts: source.skillUseCounts ?? {},
    statusEffects: resumeStatusEffectsV1(source.statusEffects ?? [], atMs),
    damageDealtTotal: source.damageDealtTotal ?? 0,
    damageTakenTotal: source.damageTakenTotal ?? 0,
    knockoutsTotal: source.knockoutsTotal ?? 0
  };
}

function snapshotFighter(fighter) {
  return Object.freeze({
    hp: fighter.hp,
    maxHp: fighter.maxHp,
    energy: fighter.energy,
    maxEnergy: fighter.maxEnergy,
    energyChargeAmount: fighter.energyChargeAmount,
    energyChargeIntervalMs: fighter.energyChargeIntervalMs,
    energyChargeProgressMs: fighter.energyChargeProgressMs,
    movementEnergyPerStep: fighter.movementEnergyPerStep,
    chargeTimeModifierPct: fighter.chargeTimeModifierPct,
    approachTimeModifierPct:
      fighter.approachTimeModifierPct,
    skillCooldownModifierPct:
      fighter.skillCooldownModifierPct,
    chargeTimeEffects: fighter.chargeTimeEffects,
    skillCooldowns: fighter.skillCooldowns,
    skillUseCounts: fighter.skillUseCounts,
    statusEffects: fighter.statusEffects,
    damageDealtTotal: fighter.damageDealtTotal,
    damageTakenTotal: fighter.damageTakenTotal,
    knockoutsTotal: fighter.knockoutsTotal
  });
}

export function createRosterSession({
  combatSession,
  roster,
  fighterConfigs,
  battleFormat = null,
  recallCooldownMs,
  encourage = null,
  encourageRandom = Math.random,
  cancelActiveActionForForcedSwitch = () => {}
}) {
  const voluntaryCooldownMs = normalizeRosterVoluntarySwitchCooldownMsV1(recallCooldownMs);
  if (!combatSession || typeof combatSession.snapshot !== "function") {
    throw new TypeError("combatSession is required");
  }
  if (!roster?.teams || typeof roster.teams !== "object") {
    throw new TypeError("roster.teams is required");
  }
  if (!fighterConfigs || typeof fighterConfigs !== "object") {
    throw new TypeError("fighterConfigs are required");
  }

  if (encourage !== null &&
      (typeof encourage.teamId !== "string" ||
       !Object.hasOwn(roster.teams, encourage.teamId) ||
       !Number.isInteger(encourage.reviveHpPercent) ||
       encourage.reviveHpPercent < 1 || encourage.reviveHpPercent > 100)) {
    throw new RangeError("Invalid Encourager roster policy");
  }
  const encourageTeamId = encourage?.teamId ?? null;
  const reviveHpPercent = encourage?.reviveHpPercent ?? 0;
  // Legacy standalone harnesses with no risk policy retain their old zero-risk behavior.
  const immediateRisk = encourage !== null && Object.hasOwn(encourage, "lossRiskPerUsePercent");
  const lossRiskPerUsePercent = encourage?.lossRiskPerUsePercent ?? 0;
  if (!Number.isInteger(lossRiskPerUsePercent) || lossRiskPerUsePercent < 0 ||
      lossRiskPerUsePercent > 100 || typeof encourageRandom !== "function") {
    throw new RangeError("Invalid Encourager mortality policy");
  }
  const riskForNextUse = member => Math.min(100, (member.encourageUses + 1) * lossRiskPerUsePercent);
  const teams = new Map();
  // Runtime resolutions are consumable once; roster effects never execute twice.
  const consumedTimedReserveResolutions = new WeakSet();

  for (const [teamId, rawTeam] of Object.entries(roster.teams)) {
    const slotId = requiredString(rawTeam.slotId, `${teamId}.slotId`);
    const members = new Map();

    for (const rawMember of rawTeam.members ?? []) {
      const id = requiredString(rawMember.id, `${teamId}.member.id`);
      const fighterConfigId = requiredString(
        rawMember.fighterConfigId,
        `${id}.fighterConfigId`
      );
      const fighterConfig = fighterConfigs[fighterConfigId];
      if (!fighterConfig) {
        throw new RangeError(`Unknown fighter config: ${fighterConfigId}`);
      }

      members.set(id, {
        id,
        creatureId: requiredString(rawMember.creatureId, `${id}.creatureId`),
        displayName: requiredString(rawMember.displayName, `${id}.displayName`),
        fighterConfigId,
        fighterConfig,
        savedFighter: null,
        encourageUses: 0,
        permanentLoss: null
      });
    }

    const activeMemberId = rawTeam.activeMemberId ?? null;
    if (activeMemberId && !members.has(activeMemberId)) {
      throw new RangeError(`Unknown active roster member: ${activeMemberId}`);
    }

    const firstReserve = [...members.keys()].find((id) => id !== activeMemberId) ?? null;

    teams.set(teamId, {
      id: teamId,
      slotId,
      members,
      activeMemberId,
      selectedReserveMemberId: firstReserve,
      nextVoluntarySwitchAtMs: 0,
      // « summon » : place vide au départ, ses membres sont des modèles.
      support: rawTeam.support ?? null,
      expiresAtMs: null
    });
  }

  function teamOf(teamId) {
    const team = teams.get(teamId);
    if (!team) {
      throw new RangeError(`Unknown roster team: ${teamId}`);
    }
    return team;
  }

  function rosterTeamForActor(actorId) {
    return (
      [...teams.values()].find(
        (team) => team.slotId === actorId
      ) ?? null
    );
  }

  function relationToReserveTeam(
    actorId,
    targetTeam
  ) {
    if (
      battleFormat &&
      typeof battleFormat.teamOf === "function"
    ) {
      const actorBattleTeam =
        battleFormat.teamOf(actorId);
      const targetBattleTeam =
        battleFormat.teamOf(targetTeam.slotId);
      if (
        actorBattleTeam !== null &&
        actorBattleTeam !== undefined &&
        targetBattleTeam !== null &&
        targetBattleTeam !== undefined
      ) {
        return actorBattleTeam === targetBattleTeam
          ? "ally"
          : "enemy";
      }
    }

    const actorRosterTeam =
      rosterTeamForActor(actorId);
    return actorRosterTeam?.id === targetTeam.id
      ? "ally"
      : "enemy";
  }

  function reserveActorId(team, member) {
    return (
      "__reserve__:" +
      team.id +
      ":" +
      member.id
    );
  }

  function materializeReserveFighter(
    team,
    member,
    atMs = combatSession.snapshot().elapsedMs
  ) {
    const anchorFighter =
      combatSession.snapshot().fighters[
        team.slotId
      ];
    if (!anchorFighter) {
      throw new RangeError(
        "Missing combat slot: " +
          team.slotId
      );
    }

    const detachedId =
      reserveActorId(team, member);
    const raw = cloneFighterForSlot(
      member.fighterConfig,
      detachedId,
      member.savedFighter,
      atMs
    );
    return createCombatState({
      distance:
        combatSession.snapshot().distance,
      fighters: [
        anchorFighter,
        raw
      ],
      elapsedMs: atMs
    }).fighters[detachedId];
  }

  function reserveEffectsForSkill(skill) {
    const relay = skill.effects?.find(effect => effect.kind === "ally_reserve_relay");
    const effects = relay ? [
      normalizeSkillEffectV1({kind: "heal", targetScope: "target", amount: relay.healAmount}),
      normalizeSkillEffectV1({kind: "apply_status", targetScope: "target", status: {
        id: skill.id + ":relay-power",
        kind: "outgoing_damage_modifier", polarity: "beneficial",
        durationModel: "time_ms", durationMs: relay.durationMs,
        stacking: "refresh", maxStacks: 1, tags: ["ally-relay"],
        modifierPct: relay.outgoingDamagePct
      }})
    ] : [
      ...(skill.effects ?? []).filter(effect => effect.kind !== "force_reserve_switch")
    ];

    if (
      Number(skill.effect?.damage) > 0
    ) {
      effects.unshift(
        Object.freeze({
          kind: "damage",
          targetScope: "target",
          amount:
            Number(skill.effect.damage),
          channel:
            skill.element ?? null
        })
      );
    }

    if (
      Number(skill.effect?.heal) > 0
    ) {
      effects.unshift(
        Object.freeze({
          kind: "heal",
          targetScope: "target",
          amount:
            Number(skill.effect.heal)
        })
      );
    }

    for (const effect of effects) {
      if (
        effect.kind === "persistent_zone" ||
        effect.kind === "scheduled_effect"
      ) {
        return Object.freeze({
          ok: false,
          outcome:
            "unsupported_reserve_effect",
          kind: effect.kind
        });
      }
      if (effect.targetScope !== "target") {
        return Object.freeze({
          ok: false,
          outcome:
            "unsupported_reserve_effect",
          kind: effect.kind,
          targetScope: effect.targetScope
        });
      }
    }

    return Object.freeze({
      ok: true,
      effects: Object.freeze(effects)
    });
  }

  function zeroEffectSkill(skill) {
    return Object.freeze({
      ...skill,
      effect: Object.freeze({
        damage: 0,
        heal: 0,
        interruptsPreparation: false,
        stunMs: 0,
        tags: Object.freeze([])
      }),
      effects: Object.freeze([])
    });
  }

  function syncActiveSnapshot(team) {
    if (!team.activeMemberId) {
      return;
    }
    const fighter = combatSession.snapshot().fighters[team.slotId];
    if (!fighter) {
      throw new RangeError(`Missing combat slot: ${team.slotId}`);
    }
    team.members.get(team.activeMemberId).savedFighter = snapshotFighter(fighter);
  }

  function memberView(member, activeMemberId, selectedReserveMemberId, teamId) {
    const saved = member.savedFighter;
    const config = member.fighterConfig;
    return Object.freeze({
      id: member.id,
      creatureId: member.creatureId,
      displayName: member.displayName,
      active: member.id === activeMemberId,
      selected: member.id === selectedReserveMemberId,
      hp: saved?.hp ?? config.initialHp ?? config.maxHp,
      maxHp: saved?.maxHp ?? config.maxHp,
      energy: saved?.energy ?? config.initialEnergy ?? 0,
      maxEnergy: saved?.maxEnergy ?? config.maxEnergy,
      ...(member.encourageUses > 0 ? { encourageUses: member.encourageUses } : {}),
      ...(immediateRisk && teamId === encourageTeamId ? {
        encourageRiskResolved: true,
        nextEncourageRiskPercent: riskForNextUse(member),
        ...(member.permanentLoss ? { permanentLoss: member.permanentLoss } : {})
      } : {})
    });
  }

  function snapshot() {
    const result = {};
    for (const [teamId, team] of teams) {
      if (team.activeMemberId) {
        syncActiveSnapshot(team);
      }
      result[teamId] = Object.freeze({
        id: teamId,
        slotId: team.slotId,
        activeMemberId: team.activeMemberId,
        selectedReserveMemberId: team.selectedReserveMemberId,
        voluntarySwitchCooldownRemainingMs: remainingVoluntaryCooldownMs(team),
        members: Object.freeze(
          [...team.members.values()].map((member) =>
            memberView(
              member,
              team.activeMemberId,
              team.selectedReserveMemberId,
              teamId
            )
          )
        )
      });
    }
    return Object.freeze(result);
  }

  // The combat session clock is authoritative. No UI clock or independent timer.
  function remainingVoluntaryCooldownMs(team) {
    return Math.max(0, team.nextVoluntarySwitchAtMs - combatSession.snapshot().elapsedMs);
  }

  function voluntaryCooldownPreview(team) {
    const remainingMs = remainingVoluntaryCooldownMs(team);
    return remainingMs > 0
      ? Object.freeze({ ok: false, outcome: "recall_cooldown", remainingMs })
      : null;
  }

  function commitVoluntaryCooldown(team) {
    team.nextVoluntarySwitchAtMs = combatSession.snapshot().elapsedMs + voluntaryCooldownMs;
  }

  function rosterLocked(team) {
    return Boolean(team.activeMemberId && hasActiveStatusKindV1(
      combatSession.snapshot(),team.slotId,"roster_lock"));
  }

  function previewRecall(teamId) {
    const team = teamOf(teamId);
    if (!team.activeMemberId) return Object.freeze({ ok: false, outcome: "no_active_member" });
    if (combatSession.snapshot().fighters[team.slotId]?.hp <= 0) return Object.freeze({ ok: false, outcome: "active_member_ko" });
    if (rosterLocked(team)) return Object.freeze({ok:false,outcome:"roster_locked"});
    return voluntaryCooldownPreview(team) ?? Object.freeze({ ok: true, outcome: "ready" });
  }

  function selectReserve(teamId, memberId) {
    const team = teamOf(teamId);
    if (!team.members.has(memberId)) {
      throw new RangeError(`Unknown roster member: ${memberId}`);
    }
    if (memberId === team.activeMemberId) {
      return Object.freeze({ ok: false, outcome: "member_already_active" });
    }
    team.selectedReserveMemberId = memberId;
    return Object.freeze({ ok: true, outcome: "selected", memberId });
  }

  function recall(teamId) {
    const preview = previewRecall(teamId);
    if (!preview.ok) return preview;
    const team = teamOf(teamId);

    syncActiveSnapshot(team);
    const recalledMemberId = team.activeMemberId;
    combatSession.departFighter(team.slotId, {departingMemberId: recalledMemberId});
    team.activeMemberId = null;
    commitVoluntaryCooldown(team);

    if (
      !team.selectedReserveMemberId ||
      team.selectedReserveMemberId === recalledMemberId
    ) {
      team.selectedReserveMemberId =
        [...team.members.keys()].find((id) => id !== recalledMemberId) ??
        recalledMemberId;
    }

    return Object.freeze({
      ok: true,
      outcome: "recalled",
      teamId,
      slotId: team.slotId,
      memberId: recalledMemberId
    });
  }

  function summon(teamId, memberId = null) {
    const team = teamOf(teamId);
    if (team.activeMemberId) {
      return Object.freeze({ ok: false, outcome: "active_member_present" });
    }

    const targetId = memberId ?? team.selectedReserveMemberId;
    const member = team.members.get(targetId);
    if (!member) {
      return Object.freeze({ ok: false, outcome: "no_reserve_selected" });
    }
    if ((member.savedFighter?.hp ?? member.fighterConfig.initialHp ?? member.fighterConfig.maxHp) <= 0) {
      return Object.freeze({ ok: false, outcome: "reserve_ko" });
    }

    const fighter = cloneFighterForSlot(
      member.fighterConfig,
      team.slotId,
      member.savedFighter,
      combatSession.snapshot().elapsedMs
    );
    combatSession.replaceFighter(team.slotId, fighter, { clearSourceZones: true });

    team.activeMemberId = member.id;
    team.selectedReserveMemberId =
      [...team.members.keys()].find((id) => id !== member.id) ?? null;

    return Object.freeze({
      ok: true,
      outcome: "summoned",
      teamId,
      slotId: team.slotId,
      memberId: member.id,
      creatureId: member.creatureId,
      displayName: member.displayName
    });
  }

  function previewSwitch(teamId, memberId = null) {
    const team = teamOf(teamId);
    if (!team.activeMemberId) return Object.freeze({ ok: false, outcome: "no_active_member" });
    if (combatSession.snapshot().fighters[team.slotId]?.hp <= 0) return Object.freeze({ ok: false, outcome: "active_member_ko" });
    if (rosterLocked(team)) return Object.freeze({ok:false,outcome:"roster_locked"});
    const cooldown = voluntaryCooldownPreview(team);
    if (cooldown) return cooldown;
    const targetId = memberId ?? team.selectedReserveMemberId;
    if (targetId === team.activeMemberId) return Object.freeze({ ok: false, outcome: "member_already_active" });
    const member = team.members.get(targetId);
    if (!member) return Object.freeze({ ok: false, outcome: "no_reserve_selected" });
    if ((member.savedFighter?.hp ?? member.fighterConfig.initialHp ?? member.fighterConfig.maxHp) <= 0) return Object.freeze({ ok: false, outcome: "reserve_ko" });
    return Object.freeze({ ok: true, outcome: "ready", memberId: member.id });
  }

  function switchMember(teamId, memberId = null) {
    const preview = previewSwitch(teamId, memberId);
    if (!preview.ok) return preview;
    const team = teamOf(teamId);
    const member = team.members.get(preview.memberId);
    syncActiveSnapshot(team);
    const recalledMemberId = team.activeMemberId;
    const fighter = cloneFighterForSlot(member.fighterConfig, team.slotId, member.savedFighter, combatSession.snapshot().elapsedMs);
    // No absent slot: the outgoing member stays targetable until this atomic replacement.
    combatSession.replaceFighter(team.slotId, fighter, {
      clearSourceZones: true,
      departingMemberId: recalledMemberId
    });
    team.activeMemberId = member.id;
    team.selectedReserveMemberId = recalledMemberId;
    commitVoluntaryCooldown(team);
    return Object.freeze({ ok: true, outcome: "switched", teamId, slotId: team.slotId,
      recalledMemberId, memberId: member.id, creatureId: member.creatureId, displayName: member.displayName });
  }

  // No new roster authority: this is the existing atomic slot replacement,
  // but unlike a voluntary recall it does not start/reset recall cooldown.
  function forceSwitchMemberBySkill(team, member) {
    const recalledMemberId = team.activeMemberId;
    cancelActiveActionForForcedSwitch(team.slotId);
    syncActiveSnapshot(team);
    const fighter = cloneFighterForSlot(
      member.fighterConfig, team.slotId, member.savedFighter,
      combatSession.snapshot().elapsedMs
    );
    combatSession.replaceFighter(team.slotId, fighter, {
      clearSourceZones: true,
      departingMemberId: recalledMemberId
    });
    team.activeMemberId = member.id;
    team.selectedReserveMemberId = recalledMemberId;
    return Object.freeze({
      ok:true,outcome:"forced_switched",teamId:team.id,slotId:team.slotId,
      recalledMemberId,memberId:member.id,creatureId:member.creatureId,
      displayName:member.displayName
    });
  }

  function encourageKnockedOut(teamId, memberId) {
    if (encourageTeamId === null || teamId !== encourageTeamId) {
      return Object.freeze({ ok: false, outcome: "encourage_disabled" });
    }
    const team = teamOf(teamId);
    if (!memberId || team.activeMemberId !== memberId) {
      return Object.freeze({ ok: false, outcome: "member_no_longer_active" });
    }
    const fighter = combatSession.snapshot().fighters[team.slotId];
    if (!fighter || fighter.hp > 0) {
      return Object.freeze({ ok: false, outcome: "active_member_not_ko" });
    }

    const member = team.members.get(memberId);
    if (member.permanentLoss) return Object.freeze({ok:false,outcome:"member_permanently_lost"});
    const riskPercent = riskForNextUse(member);
    let failed = riskPercent === 100;
    if (riskPercent > 0 && riskPercent < 100) {
      const draw = encourageRandom();
      if (!Number.isFinite(draw) || draw < 0 || draw >= 1)
        throw new RangeError("Invalid Encourager random draw");
      failed = draw * 100 < riskPercent;
    }
    member.encourageUses++;
    if (failed) {
      member.permanentLoss = Object.freeze({riskPercent});
      syncActiveSnapshot(team);
      return Object.freeze({ok:true,outcome:"permanent_loss",teamId,slotId:team.slotId,
        memberId,creatureId:member.creatureId,displayName:member.displayName,hp:0,
        encourageUses:member.encourageUses,permanentLoss:member.permanentLoss});
    }
    const hp = Math.min(fighter.maxHp, Math.max(1, Math.floor(fighter.maxHp * reviveHpPercent / 100)));
    const revived = cloneFighterForSlot(member.fighterConfig, team.slotId,
      { ...snapshotFighter(fighter), hp }, combatSession.snapshot().elapsedMs);
    combatSession.replaceFighter(team.slotId, revived, {
      clearSourceZones: true,
      departingMemberId: memberId
    });
    syncActiveSnapshot(team);
    return Object.freeze({
      ok: true, outcome: "encouraged", teamId, slotId: team.slotId, memberId,
      creatureId: member.creatureId, displayName: member.displayName, hp, encourageUses: member.encourageUses
    });
  }

  // Réserve commune (initiative individuelle) : un membre en réserve, vivant, passe
  // du banc d'une place à celui d'une autre place du MÊME camp. Aucune copie :
  // le même membre (PV, recharges, statuts sauvegardés) change seulement de banc.
  function transferReserveMember(fromTeamId, toTeamId, memberId) {
    const from = teamOf(fromTeamId), to = teamOf(toTeamId);
    if (from === to) return Object.freeze({ ok: false, outcome: "same_team" });
    if (relationToReserveTeam(to.slotId, from) !== "ally")
      return Object.freeze({ ok: false, outcome: "not_allied" });
    const member = from.members.get(memberId);
    if (!member) return Object.freeze({ ok: false, outcome: "no_reserve_selected" });
    if (member.id === from.activeMemberId) return Object.freeze({ ok: false, outcome: "member_already_active" });
    if ((member.savedFighter?.hp ?? member.fighterConfig.initialHp ?? member.fighterConfig.maxHp) <= 0)
      return Object.freeze({ ok: false, outcome: "reserve_ko" });
    from.members.delete(member.id);
    to.members.set(member.id, member);
    if (from.selectedReserveMemberId === member.id)
      from.selectedReserveMemberId = [...from.members.keys()].find(id => id !== from.activeMemberId) ?? null;
    return Object.freeze({ ok: true, outcome: "transferred", fromTeamId, toTeamId, memberId: member.id });
  }

  // Summoned creatures: each place of the caster's side holds one template per
  // summonable species. A summon always brings a fresh creature.
  function summonPlaces(actorId, creatureId) {
    return [...teams.values()].filter(team => team.support === "summon" &&
      relationToReserveTeam(actorId, team) === "ally" &&
      [...team.members.values()].some(member => member.creatureId === creatureId));
  }
  function canSummon({ actorId, effect }) {
    return summonPlaces(actorId, effect.creatureId).some(team => !team.activeMemberId);
  }
  function summonSupport({ actorId, effect }) {
    const arrivals = [];
    const free = summonPlaces(actorId, effect.creatureId).filter(team => !team.activeMemberId);
    for (const team of free.slice(0, effect.count ?? 1)) {
      const member = [...team.members.values()].find(entry => entry.creatureId === effect.creatureId);
      const now = combatSession.snapshot().elapsedMs;
      combatSession.replaceFighter(team.slotId,
        cloneFighterForSlot(member.fighterConfig, team.slotId,
          { hp: member.fighterConfig.maxHp }, now), { clearSourceZones: true });
      member.savedFighter = null;
      team.activeMemberId = member.id;
      team.expiresAtMs = effect.durationMs ? now + effect.durationMs : null;
      arrivals.push(Object.freeze({ ok: true, outcome: "summoned", teamId: team.id, slotId: team.slotId,
        memberId: member.id, creatureId: member.creatureId, displayName: member.displayName }));
    }
    return Object.freeze({ ok: arrivals.length > 0, outcome: arrivals.length ? "summoned" : "no_free_place",
      arrivals: Object.freeze(arrivals) });
  }
  // KO or end of duration: the place becomes empty (and targetable by nobody).
  function dismissSupport(teamId) {
    const team = teamOf(teamId);
    if (team.support !== "summon" || !team.activeMemberId)
      return Object.freeze({ ok: false, outcome: "no_summon_present" });
    const memberId = team.activeMemberId;
    const fighter = combatSession.snapshot().fighters[team.slotId];
    combatSession.departFighter(team.slotId, { departingMemberId: memberId });
    if (fighter.hp > 0) combatSession.replaceFighter(team.slotId,
      cloneFighterForSlot(team.members.get(memberId).fighterConfig, team.slotId,
        { hp: 0 }, combatSession.snapshot().elapsedMs), { clearSourceZones: true, departingMemberId: memberId });
    team.members.get(memberId).savedFighter = null;
    team.activeMemberId = null;
    team.expiresAtMs = null;
    return Object.freeze({ ok: true, outcome: "dismissed", teamId, slotId: team.slotId, memberId });
  }
  function expiredSupports() {
    const now = combatSession.snapshot().elapsedMs;
    return [...teams.values()].filter(team => team.activeMemberId && team.expiresAtMs !== null &&
      team.expiresAtMs <= now).map(team => team.id);
  }

  function replaceKnockedOut(teamId, { borrowFromTeamIds = [] } = {}) {
    const team = teamOf(teamId);
    if (team.support === "summon") return dismissSupport(teamId);
    if (!team.activeMemberId) {
      return Object.freeze({ ok: false, outcome: "no_active_member" });
    }

    const fighter = combatSession.snapshot().fighters[team.slotId];
    if (!fighter || fighter.hp > 0) {
      return Object.freeze({ ok: false, outcome: "active_member_not_ko" });
    }

    syncActiveSnapshot(team);
    const defeatedMemberId = team.activeMemberId;
    combatSession.departFighter(team.slotId, {departingMemberId: defeatedMemberId});
    team.activeMemberId = null;

    const living = (members, activeId) => [...members.values()].find((member) => {
      if (member.id === defeatedMemberId || member.id === activeId) {
        return false;
      }
      const hp =
        member.savedFighter?.hp ??
        member.fighterConfig.initialHp ??
        member.fighterConfig.maxHp;
      return hp > 0;
    });
    let replacement = living(team.members, null);
    // Réserve commune : la place vidée puise dans le banc d'une place alliée.
    for (const otherId of replacement ? [] : borrowFromTeamIds) {
      if (otherId === teamId || !teams.has(otherId) || teams.get(otherId).support === "summon") continue;
      const other = teamOf(otherId);
      const candidate = living(other.members, other.activeMemberId);
      if (candidate && transferReserveMember(otherId, teamId, candidate.id).ok) {
        replacement = candidate;
        break;
      }
    }

    if (!replacement) {
      team.selectedReserveMemberId = null;
      return Object.freeze({
        ok: true,
        outcome: "team_defeated",
        teamId,
        slotId: team.slotId,
        defeatedMemberId
      });
    }

    team.selectedReserveMemberId = replacement.id;
    const summoned = summon(teamId, replacement.id);

    return Object.freeze({
      ...summoned,
      outcome: "ko_replaced",
      defeatedMemberId,
      replacementMemberId: replacement.id
    });
  }

  function reserveMemberSnapshot(
    teamId,
    memberId
  ) {
    const team = teamOf(teamId);
    const member = team.members.get(memberId);
    if (!member) {
      throw new RangeError(
        "Unknown roster member: " +
          memberId
      );
    }
    if (member.id === team.activeMemberId) {
      throw new RangeError(
        "Roster member is active, not reserve: " +
          memberId
      );
    }
    return snapshotFighter(
      materializeReserveFighter(
        team,
        member
      )
    );
  }

  // Roster alone owns bench members. A completed active action can distribute
  // extra damage/healing to eligible reserve snapshots without another cast,
  // cooldown, energy payment, combat clock or persistent CombatState fighter.
  function resolveReserveSkillEffectsV2({ actorId, skill }) {
    const effects = (skill.effects ?? []).filter(effect =>
      effect.targetScope === "all_enemy_reserves" ||
      effect.targetScope === "all_ally_reserves"
    );
    const now = combatSession.snapshot().elapsedMs;
    let sourceFighter = combatSession.snapshot().fighters[actorId];
    if (!sourceFighter) return Object.freeze({ok:false,outcome:"unknown_source"});
    const results = [];

    for (const effect of effects) {
      const relation = effect.targetScope === "all_enemy_reserves" ? "enemy" : "ally";
      for (const team of teams.values()) {
        if (team.support === "summon" || relationToReserveTeam(actorId, team) !== relation) continue;
        for (const member of team.members.values()) {
          if (member.id === team.activeMemberId) continue;
          const reserveFighter = materializeReserveFighter(team, member, now);
          if (reserveFighter.hp <= 0) continue;
          const detachedId = reserveActorId(team, member);
          const scopedSkill = Object.freeze({
            ...zeroEffectSkill(skill),
            effects: Object.freeze([Object.freeze({...effect,targetScope:"target"})])
          });
          const evaluationState = createCombatState({
            distance: combatSession.snapshot().distance,
            fighters: [sourceFighter, {...reserveFighter,id:detachedId}],
            elapsedMs: now
          });
          const tactical = applyImmediateTacticalEffectsV1({
            state: evaluationState,
            actorId,
            targetId: detachedId,
            skill: scopedSkill,
            atMs: 0,
            combatAtMs: now,
            battleFormat: null
          });
          sourceFighter = tactical.state.fighters[actorId];
          member.savedFighter = snapshotFighter(tactical.state.fighters[detachedId]);
          results.push(Object.freeze({
            targetRef: Object.freeze({scope:"reserve",teamId:team.id,memberId:member.id}),
            events: tactical.events
          }));
        }
      }
    }
    if (results.length > 0) combatSession.replaceFighter(actorId,sourceFighter,{preserveSkillEchoHistory:true});
    return Object.freeze({ok:true,outcome:"resolved",results:Object.freeze(results)});
  }

  function useSkillOnTarget({
    actorId,
    targetRef: targetRefInput,
    skill,
    preview = false,
    completedResolution = null,
    expectedActiveMemberId = null
  }) {
    const targetRef =
      normalizeCombatTargetRefV1(
        targetRefInput
      );
    const locations =
      skill.targetLocations ?? ["active"];

    if (!locations.includes(targetRef.scope)) {
      return Object.freeze({
        ok: false,
        outcome: "target_location",
        targetRef
      });
    }

    if (targetRef.scope === "active") {
      if (skill.effects?.some(effect => effect.kind === "force_reserve_switch")) {
        return Object.freeze({ok:false,outcome:"reserve_target_required"});
      }
      return (preview ? combatSession.previewSkill : combatSession.useSkill)({
        actorId,
        targetId: targetRef.actorId,
        skill
      });
    }

    const team = teamOf(targetRef.teamId);
    const member =
      team.members.get(targetRef.memberId);
    if (!member) {
      throw new RangeError(
        "Unknown roster member: " +
          targetRef.memberId
      );
    }
    if (member.permanentLoss) {
      return Object.freeze({ok:false,outcome:"member_permanently_lost",targetRef});
    }
    if (member.id === team.activeMemberId) {
      return Object.freeze({
        ok: false,
        outcome: "target_not_reserve",
        targetRef
      });
    }

    const relation =
      relationToReserveTeam(
        actorId,
        team
      );
    if (
      !skill.targetRelations.includes("any") &&
      !skill.targetRelations.includes(
        relation
      )
    ) {
      return Object.freeze({
        ok: false,
        outcome: "target_relation",
        relation,
        targetRef
      });
    }

    // Timed reserve casts are paid and resolved by CombatRuntime against the
    // active opponent. RosterSession alone settles the bench effects on hit.
    // A missed, dodged, blocked, reflected or interrupted cast does nothing.
    if (completedResolution !== null) {
      if (preview || typeof completedResolution !== "object" ||
          !completedResolution.ok || completedResolution.outcome !== "hit" ||
          completedResolution.actionType !== "skill" ||
          completedResolution.actorId !== actorId ||
          completedResolution.targetId !== team.slotId ||
          completedResolution.skillId !== skill.id ||
          consumedTimedReserveResolutions.has(completedResolution)) {
        return Object.freeze({ok:false,outcome:"unconfirmed_reserve_hit",targetRef});
      }
      if (expectedActiveMemberId !== null && team.activeMemberId !== expectedActiveMemberId)
        return Object.freeze({ok:false,outcome:"reserve_target_changed",targetRef});
    }

    const forced = skill.effects?.some(effect => effect.kind === "force_reserve_switch") === true;
    const relay = skill.effects?.some(effect => effect.kind === "ally_reserve_relay") === true;
    // A relay is strictly an exchange of the caster with its OWN selected
    // reserve. Even in 2v2, allied teammates' benches are never interchangeable.
    if (relay && (relation !== "ally" || rosterTeamForActor(actorId)?.id !== team.id ||
        team.slotId !== actorId || !team.activeMemberId))
      return Object.freeze({ok:false,outcome:"relay_own_reserve_required",targetRef});
    if (relay && (!combatSession.snapshot().fighters[actorId] ||
        combatSession.snapshot().fighters[actorId].hp <= 0))
      return Object.freeze({ok:false,outcome:"relay_caster_ko",targetRef});
    if (relay && rosterLocked(team))
      return Object.freeze({ok:false,outcome:"roster_locked",targetRef});
    if (relay) {
      const voluntary = voluntaryCooldownPreview(team);
      if (voluntary) return voluntary;
    }
    if (forced && relation !== "enemy") {
      return Object.freeze({ok:false,outcome:"force_switch_enemy_only",targetRef});
    }
    if (forced && (!team.activeMemberId ||
        Number(combatSession.snapshot().fighters[team.slotId]?.hp) <= 0)) {
      return Object.freeze({ok:false,outcome:"force_switch_active_required",targetRef});
    }

    if (forced && rosterLocked(team)) return Object.freeze({ok:false,outcome:"roster_locked",targetRef});

    const reserveEffects =
      reserveEffectsForSkill(skill);
    if (!reserveEffects.ok) {
      return reserveEffects;
    }

    const now =
      combatSession.snapshot().elapsedMs;
    const reserveFighter =
      materializeReserveFighter(
        team,
        member,
        now
      );
    if (reserveFighter.hp <= 0 && !relay) {
      return Object.freeze({
        ok: false,
        outcome: "reserve_ko",
        targetRef
      });
    }

    const currentState =
      combatSession.snapshot();
    // The chosen reserve member was already relation-checked above. When
    // targeting one's own bench, team.slotId is only the caster's active
    // placeholder (self), while the real reserve relation is ally.
    // Expand permission on this ephemeral zero-effect action only.
    // Never mutate the authored skill or the true reserve target check.
    const stagedSkill = zeroEffectSkill(skill);
    const anchorSkill = team.slotId === actorId && relation === "ally"
      ? Object.freeze({
          ...stagedSkill,
          targetRelations: Object.freeze([...new Set([...skill.targetRelations, "self"])])
        })
      : stagedSkill;
    const started = completedResolution === null ? resolveSkillStart({
      state: currentState,
      actorId,
      targetId: team.slotId,
      skill: anchorSkill,
      skillSpeedMultiplier:
        combatSession.skillSpeedMultiplier,
      battleFormat
    }) : Object.freeze({ok:true,action:completedResolution,events:Object.freeze([]),state:currentState});
    if (!started.ok) {
      return started;
    }

    if (
      started.action.targetId !==
      team.slotId
    ) {
      return Object.freeze({
        ok: false,
        outcome:
          "taunted_target_locked",
        forcedTargetId:
          started.action.targetId,
        targetRef
      });
    }

    const detachedId =
      reserveActorId(team, member);
    const evaluationState =
      createCombatState({
        distance: currentState.distance,
        fighters: [
          started.state.fighters[
            actorId
          ],
          {
            ...reserveFighter,
            id: detachedId
          }
        ],
        elapsedMs: now
      });

    const evaluationSkill =
      Object.freeze({
        ...skill,
        effect: Object.freeze({
          damage: 0,
          heal: 0,
          interruptsPreparation: false,
          stunMs: 0,
          tags: Object.freeze([])
        }),
        effects:
          reserveEffects.effects
      });

    const unsupported =
      unsupportedImmediateTacticalEffectV1(
        evaluationSkill,
        {
          state: evaluationState,
          actorId,
          targetId: detachedId
        }
      );
    if (unsupported !== null) {
      return Object.freeze({
        ok: false,
        outcome:
          "unsupported_reserve_effect",
        tacticalEffect: unsupported,
        targetRef
      });
    }

    if (preview) {
      return Object.freeze({ok:true,outcome:"ready",targetRef,relation,action:started.action});
    }

    const tactical =
      applyImmediateTacticalEffectsV1({
        state: evaluationState,
        actorId,
        targetId: detachedId,
        skill: evaluationSkill,
        atMs: 0,
        combatAtMs: now,
        battleFormat: null,
        allowRevivalHeal: relay
      });

    // A knocked-out reserve only becomes eligible for the atomic exchange
    // after the native healer actually restored positive HP. If healing was
    // inverted, this cast fails closed without deploying a zero-HP fighter.
    if (relay && tactical.state.fighters[detachedId].hp <= 0)
      return Object.freeze({ok:false,outcome:"relay_heal_failed",targetRef});
    combatSession.replaceFighter(
      actorId,
      tactical.state.fighters[
        actorId
      ],
      {preserveSkillEchoHistory:true}
    );
    member.savedFighter =
      snapshotFighter(
        tactical.state.fighters[
          detachedId
        ]
      );

    const forcedResult = (forced || relay) ? forceSwitchMemberBySkill(team, member) : null;
    // Synchronous reserve casts use Roster's native start rather than
    // session.startSkill; record only truly committed non-preview actions.
    // An allied relay may replace the *caster*. Its old spell must not
    // become the NEW creature's last usable spell after the switch.
    if(!(relay && forcedResult))combatSession.recordRosterSkillCommit?.(actorId,skill);
    if (relay && forcedResult) commitVoluntaryCooldown(team);
    if (completedResolution !== null) consumedTimedReserveResolutions.add(completedResolution);
    return Object.freeze({
      ok: true,
      ...(forcedResult ?? {}),
      outcome: relay && forcedResult ? "allied_relay" : forcedResult ? "forced_switched" : "resolved",
      actorId,
      targetRef,
      relation,
      action: started.action,
      state: combatSession.snapshot(),
      events: Object.freeze([
        ...started.events,
        ...tactical.events,
        ...(forcedResult ? [Object.freeze({
          type:relay ? "roster-allied-relay" : "roster-forced-switch",atMs:now,actorId:team.slotId,
          sourceActorId:actorId,teamId:team.id,
          recalledMemberId:forcedResult.recalledMemberId,memberId:member.id
        })] : [])
      ])
    });
  }

  function previewSkillOnTarget(options) {
    return useSkillOnTarget({...options,preview:true});
  }

  // The reserve selection is validated by RosterSession, but the cast against
  // the currently visible defender uses the existing Combat Runtime clock,
  // native reaction/dodge/counter and standard beam FX pipeline.
  function prepareSkillOnTarget({actorId,targetRef,skill}) {
    const preview = previewSkillOnTarget({actorId,targetRef,skill});
    if (!preview.ok) return preview;
    const team = teamOf(targetRef.teamId);
    const staged = Object.freeze({...zeroEffectSkill(skill),
      rosterOriginalSkillForEcho:skill});
    const relation = relationToReserveTeam(actorId,team);
    return Object.freeze({
      ok:true,outcome:"ready",targetId:team.slotId,
      expectedActiveMemberId:team.activeMemberId,
      skill:team.slotId === actorId && relation === "ally"
        ? Object.freeze({...staged,targetRelations:Object.freeze([...new Set([...skill.targetRelations,"self"])])})
        : staged
    });
  }

  function applyCommandResolution(teamId, resolution) {
    if (!resolution?.ok || resolution.outcome !== "completed") {
      return Object.freeze({ ok: false, outcome: "command_not_completed" });
    }

    if (resolution.commandKind === "recall") {
      return recall(teamId);
    }
    if (resolution.commandKind === "summon") {
      return summon(teamId);
    }
    if (resolution.commandKind === "switch") {
      const memberId = resolution.events?.find(event => event.type === "command-complete")?.rosterMemberId;
      if (!memberId) return Object.freeze({ ok: false, outcome: "no_reserve_selected" });
      return switchMember(teamId, memberId);
    }

    return Object.freeze({ ok: true, outcome: "no_roster_change" });
  }

  // Count KO *creatures*, not only active BattleFormat slots. When a
  // defeated ally is replaced its archived 0 HP remains with that one roster
  // member, so the native allies_defeated gate stays unlocked correctly.
  // Other allied active slots are included; the caster's current living
  // creature is excluded. Read CombatSession for active HP, and the existing
  // savedFighter for each reserve; never create an independent KO list.
  function rosterDefeatCount(actorId, relation) {
    if (relation !== "ally" && relation !== "enemy")
      throw new RangeError("Unknown roster defeat relation");
    const live = combatSession.snapshot().fighters;
    let total = 0;
    for (const team of teams.values()) {
      if (team.support === "summon" || relationToReserveTeam(actorId, team) !== relation) continue;
      for (const member of team.members.values()) {
        if (team.slotId === actorId && member.id === team.activeMemberId) continue;
        const hp = member.id === team.activeMemberId
          ? live[team.slotId]?.hp
          : member.savedFighter?.hp;
        const resolved = hp ?? member.fighterConfig.initialHp ?? member.fighterConfig.maxHp;
        if (Number(resolved) <= 0) total++;
      }
    }
    return total;
  }
  combatSession.registerReserveSkillResolver(resolveReserveSkillEffectsV2);
  combatSession.registerRosterDefeatCount?.(rosterDefeatCount);

  return Object.freeze({
    snapshot,
    reserveMemberSnapshot,
    useSkillOnTarget,
    previewSkillOnTarget,
    prepareSkillOnTarget,
    selectReserve,
    recall,
    summon,
    previewRecall,
    previewSwitch,
    switchMember,
    replaceKnockedOut,
    canSummon,
    summonSupport,
    dismissSupport,
    expiredSupports,
    transferReserveMember,
    encourageKnockedOut,
    applyCommandResolution
  });
}
