// Fighters that are not part of a saved team: guests (PNJ present from the
// start) and summoned creatures (empty places filled by a skill). This module
// only PROJECTS them onto an official native source; Combat Session and Roster
// Session keep every rule. A source without guest nor summon is returned as is.
import {normalizeBattleFormatDefinition} from "../contracts/battle-format-definition.js";
import {adaptCaptureCombatExportStackV1} from "../adapters/input/capture/capture-export-adapter-stack-v1.js";
import {buildCaptureEditorCombatTestV1} from "./capture-editor-combat-test-v1.js";

export const CAPTURE_SUPPORT_MAX_PER_SIDE_V1 = 3;
const SIDE_MAX = 7;
const SIDES = Object.freeze([
  Object.freeze({side: "local", teamId: "local-team", prefix: "local"}),
  Object.freeze({side: "opponent", teamId: "enemy-team", prefix: "opponent"})
]);

const summonsOf = skill => (skill?.effects ?? []).filter(effect =>
  effect.kind === "summon_entity" && effect.entityKind === "creature");

function mergeExported(base, extra) {
  const byId = (a = [], b = []) => [...a, ...b.filter(entry => !a.some(other => other.id === entry.id))];
  const merge = (a, b) => Array.isArray(a) || Array.isArray(b) ? byId(a, b) : {...b, ...a};
  const presentation = {...base.presentation};
  for (const key of ["creatures", "skills"])
    if (base.presentation?.[key] || extra.presentation?.[key])
      presentation[key] = merge(base.presentation?.[key], extra.presentation?.[key]);
  return {...base, creatures: byId(base.creatures, extra.creatures),
    skills: byId(base.skills, extra.skills), presentation};
}

export function attachCaptureSupportCombatantsV1(source, {guests = {}, scaleFighter = fighter => fighter, ...options} = {}) {
  const configured = options.configuredCreatures;
  const {local: localGuests = [], opponent: opponentGuests = []} = guests ?? {};
  const requested = {local: localGuests, opponent: opponentGuests};
  for (const list of Object.values(requested)) {
    if (!Array.isArray(list) || list.length > CAPTURE_SUPPORT_MAX_PER_SIDE_V1)
      throw new RangeError("Au plus " + CAPTURE_SUPPORT_MAX_PER_SIDE_V1 + " PNJ invités par camp");
  }
  const canSummon = Object.values(source.skills ?? {}).some(skill => summonsOf(skill).length);
  if (!canSummon && !localGuests.length && !opponentGuests.length) return source;
  if (!source.roster?.teams) throw new TypeError("Official roster required for guests and summons");

  const projected = new Map();
  let exported = source.exported;
  const skills = {...source.skills};
  const skillPresentations = {...source.skillPresentations};
  // One single creature through the same official exporter as every fighter.
  function project(creatureId, level) {
    const key = creatureId + "@" + level;
    if (!projected.has(key)) {
      const single = buildCaptureEditorCombatTestV1({
        ...options, localCreatureIds: [creatureId], opponentCreatureIds: [creatureId],
        activePerTeam: 1, creatureLevelsById: {[creatureId]: level}
      });
      const native = adaptCaptureCombatExportStackV1(single);
      const fighter = scaleFighter(native.fighters.find(entry => entry.id === "local-1"));
      const skillIds = native.skillIdsByActor["local-1"];
      for (const [id, skill] of Object.entries(native.skills)) skills[id] ??= skill;
      for (const [id, binding] of Object.entries(native.skillPresentations)) skillPresentations[id] ??= binding;
      exported = mergeExported(exported, single);
      projected.set(key, {fighter, skillIds,
        displayName: configured.get(creatureId).draft.displayName});
    }
    return projected.get(key);
  }

  const teams = {...source.battleFormat.teams};
  const actors = [...source.battleFormat.actors];
  const fighters = [...source.fighters];
  const fighterConfigs = {...source.fighterConfigs};
  const rosterTeams = {...source.roster.teams};
  const skillIdsByActor = {...source.skillIdsByActor};
  const byMember = {...source.skillIdsByRosterMember};
  const levels = {...source.displayLevelsByRosterMember};
  const names = {...source.displayNamesByRosterMember};

  const levelOf = (actorId, memberId, creatureId) =>
    source.displayLevelsByRosterMember?.[actorId]?.[memberId] ??
    options.creatureLevelsById?.[creatureId] ?? options.previewLevel ?? 20;

  for (const {side, teamId, prefix} of SIDES) {
    const members = (teams[teamId] ?? []).flatMap(actorId =>
      (source.roster.teams[actorId]?.members ?? []).map(member => ({
        actorId, member, level: levelOf(actorId, member.id, member.creatureId),
        skillIds: source.skillIdsByRosterMember?.[actorId]?.[member.id] ??
          (member.id === source.roster.teams[actorId].activeMemberId ? source.skillIdsByActor[actorId] : null) ??
          source.skillIdsByCreature?.[member.creatureId] ?? []
      })));
    const sideLevel = Math.max(1, ...members.map(entry => entry.level));
    let index = teams[teamId].length;
    const nextActorId = () => prefix + "-" + (++index);

    function addPlace({kind, entries, displayName, activeIndex}) {
      const actorId = nextActorId();
      const rosterMembers = [], memberSkills = {}, memberLevels = {}, memberNames = {};
      for (const {creatureId, level, name} of entries) {
        const single = project(creatureId, level);
        const memberId = actorId + "-" + kind + "-" + (rosterMembers.length + 1);
        const configId = "support/" + actorId + "/" + memberId;
        fighterConfigs[configId] = Object.freeze({...single.fighter, id: creatureId});
        rosterMembers.push(Object.freeze({id: memberId, creatureId,
          displayName: name ?? single.displayName, fighterConfigId: configId}));
        memberSkills[memberId] = single.skillIds;
        memberLevels[memberId] = level;
        if (name) memberNames[memberId] = name;
      }
      const shown = rosterMembers[0];
      const single = project(shown.creatureId, entries[0].level);
      const activeMemberId = activeIndex === null ? null : rosterMembers[activeIndex].id;
      teams[teamId] = [...teams[teamId], actorId];
      actors.push({actorId, teamId, creatureId: shown.creatureId,
        displayName: displayName ?? shown.displayName, fighterConfigId: shown.fighterConfigId,
        controllerId: side === "local" ? "ai-ally" : "ai-enemy", support: kind});
      fighters.push(Object.freeze({...single.fighter, id: actorId,
        ...(activeMemberId === null ? {initialHp: 0} : {})}));
      rosterTeams[actorId] = Object.freeze({slotId: actorId, activeMemberId,
        support: kind, members: Object.freeze(rosterMembers)});
      skillIdsByActor[actorId] = memberSkills[shown.id];
      byMember[actorId] = Object.freeze(memberSkills);
      levels[actorId] = Object.freeze(memberLevels);
      if (Object.keys(memberNames).length) names[actorId] = Object.freeze(memberNames);
      return {actorId, skillIds: memberSkills[shown.id], level: entries[0].level};
    }

    const casters = [...members];
    for (const guest of requested[side]) {
      if (teams[teamId].length >= SIDE_MAX) break;
      if (!configured.has(guest?.speciesId))
        throw new RangeError("Créature du PNJ introuvable : " + guest?.speciesId);
      const level = guest.level ?? sideLevel;
      if (!Number.isSafeInteger(level) || level < 1) throw new RangeError("Niveau du PNJ invalide");
      casters.push(addPlace({kind: "guest", activeIndex: 0,
        entries: [{creatureId: guest.speciesId, level, name: guest.displayName}]}));
    }

    // Reserve as many empty places as this side can ever fill (3 at most).
    const wanted = new Map();
    let places = 0;
    for (const caster of casters) {
      let largest = 0;
      for (const skillId of caster.skillIds) for (const effect of summonsOf(skills[skillId])) {
        // A deleted creature simply cannot be summoned.
        if (!configured.has(effect.creatureId)) continue;
        wanted.set(effect.creatureId, Math.max(caster.level, wanted.get(effect.creatureId) ?? 1));
        largest = Math.max(largest, effect.count);
      }
      places += largest;
    }
    places = Math.min(places, CAPTURE_SUPPORT_MAX_PER_SIDE_V1, SIDE_MAX - teams[teamId].length);
    const entries = [...wanted].map(([creatureId, level]) => ({creatureId, level}));
    for (let place = 0; place < places; place++)
      addPlace({kind: "summon", entries, activeIndex: null, displayName: "Invocation"});
  }

  return Object.freeze({
    ...source,
    exported,
    battleFormat: normalizeBattleFormatDefinition({...source.battleFormat, teams, actors}),
    fighters: Object.freeze(fighters),
    fighterConfigs: Object.freeze(fighterConfigs),
    roster: Object.freeze({teams: Object.freeze(rosterTeams)}),
    skills: Object.freeze(skills),
    skillPresentations: Object.freeze(skillPresentations),
    skillIdsByActor: Object.freeze(skillIdsByActor),
    skillIdsByRosterMember: Object.freeze(byMember),
    ...(source.displayLevelsByRosterMember ? {displayLevelsByRosterMember: Object.freeze(levels)} : {}),
    ...(Object.keys(names).length ? {displayNamesByRosterMember: Object.freeze(names)} : {})
  });
}
