import { adaptCaptureCombatExportStackV1 } from "../adapters/input/capture/capture-export-adapter-stack-v1.js";
import { normalizeBattleFormatDefinition } from "../contracts/battle-format-definition.js";
import { buildCaptureEditorCombatTestV1, CAPTURE_ADVENTURE_MAX_LOCAL_TEAM_SIZE_V1 } from "./capture-editor-combat-test-v1.js";
import {projectCaptureEncounterOwnedStatsV1} from "../adapters/input/capture/capture-encounter-owned-stats-v1.js";
import {allocateCaptureWildLevelStatsV1} from "../adapters/input/capture/capture-wild-level-stats-v1.js";
import {projectCapturePlannedLoadoutsToCombatV1} from "../adapters/input/capture/capture-planned-loadout-to-combat-v1.js";
import {normalizeCaptureNpcOpponentInstanceV1,applyCaptureNpcOpponentSkillSelectionV1} from "../adapters/input/capture/capture-npc-opponent-instance-v1.js";

import {attachCaptureSupportCombatantsV1} from "./capture-support-combatants-v1.js";

function requireParticipant(participant, side) {
  if (typeof participant?.speciesId !== "string" || !participant.speciesId.trim()) {
    throw new TypeError(side + " speciesId is required");
  }
  if (!Number.isSafeInteger(participant.level) || participant.level < 1) {
    throw new RangeError(side + " level must be a positive safe integer");
  }
}

// Read-only labels for the ACTUAL saved encounter participants. Neither the
// fighter stats nor the RosterSession has a second level authority.
export function attachCaptureEncounterDisplayLevelsV1(source,{local,opponent,localReserve=[],opponentReserve=[]}={}){
  requireParticipant(local,"Local");requireParticipant(opponent,"Opponent");
  const localId=source?.battleFormat?.localActorId;
  const localIds=source?.battleFormat?.teams?.["local-team"]??[localId];
  const enemyIds=source?.battleFormat?.teams?.["enemy-team"]??[];
  if(!localId||!enemyIds.length||enemyIds.includes(localId))
    throw new RangeError("Official battle roster cannot be correlated with encounter levels");
  // Members are numbered across the whole side (« local-member-3 »), whatever
  // slot holds them when several fighters are on screen.
  function levelsBySlot(actorIds, participants) {
    const levels={};let count=0;
    const total=actorIds.reduce((sum,actorId)=>{
      const roster=source?.roster?.teams?.[actorId]?.members;
      return sum+(Array.isArray(roster)?roster.length:NaN);
    },0);
    if(total!==participants.length)
      throw new RangeError("Official battle roster cannot be correlated with encounter levels");
    for(const actorId of actorIds){
      const roster=source?.roster?.teams?.[actorId]?.members;
      if(!Array.isArray(roster))
        throw new RangeError("Official battle roster cannot be correlated with encounter levels");
      levels[actorId]=Object.freeze(Object.fromEntries(roster.map((member,position)=>{
        const index=actorIds.length===1?position:Number(String(member.id).split("-member-")[1])-1;
        const participant=participants[index];
        requireParticipant(participant,"Encounter member "+index);
        if(member.creatureId!==participant.speciesId)
          throw new RangeError("Encounter member order/species differs from Combat roster");
        count+=1;
        return [member.id,participant.level];
      })));
    }
    if(count!==participants.length)
      throw new RangeError("Official battle roster cannot be correlated with encounter levels");
    return levels;
  }
  const rivals=[opponent,...opponentReserve];
  const levels={
    ...levelsBySlot(localIds,[local,...localReserve]),
    ...levelsBySlot(enemyIds,rivals)
  };
  // Read-only names by official roster member ID: recall and KO do not mix names.
  const names={};
  for(const actorId of enemyIds){
    const roster=source.roster.teams[actorId].members;
    const entries=roster.map((member,position)=>[member.id,
      rivals[enemyIds.length===1?position:Number(String(member.id).split("-member-")[1])-1]?.npcInstance?.displayName
    ]).filter(([,name])=>typeof name==='string'&&name.trim());
    if(entries.length)names[actorId]=Object.freeze(Object.fromEntries(entries));
  }
  return Object.freeze({...source,displayLevelsByRosterMember:Object.freeze(levels),
    ...(Object.keys(names).length?{displayNamesByRosterMember:Object.freeze(names)}:{})});
}

// The official Combat builder owns the sole encounter-only HP projection.
// Authored creature definitions, saved participant HP, skills, levels and
// the historical level-20 Tester remain entirely outside this projection.
// Public read-only scalar: the same official Combat rule is consumed by
// actual fighters AND the GenSRPG game sheet. No duplicated HP arithmetic.
export function projectCaptureEncounterMaxHpV1(authoredMaxHp,multiplier=1){
 if(typeof authoredMaxHp!=='number'||!Number.isFinite(authoredMaxHp)||authoredMaxHp<0)
  throw new RangeError('Authored Combat maxHp must be nonnegative finite');
 if(!Number.isFinite(multiplier)||multiplier<=0||multiplier>1)
  throw new RangeError('Adventure HP multiplier must be in (0, 1]');
 // 100% means the original Combat fighter bytes are unchanged, including fractions.
 if(multiplier===1)return authoredMaxHp;
 return authoredMaxHp===0?0:Math.max(1,Math.ceil(authoredMaxHp*multiplier));
}
const ADVENTURE_HP_PROJECTED_V1 = Symbol("capture-adventure-hp-projected");
export function applyCaptureEncounterHpMultiplierV1(source, multiplier = 1) {
  if (!Number.isFinite(multiplier) || multiplier <= 0 || multiplier > 1)
    throw new RangeError("Adventure HP multiplier must be in (0, 1]");
  if (source?.[ADVENTURE_HP_PROJECTED_V1])
    throw new RangeError("Adventure HP already scaled on this Combat source");
  if (multiplier === 1) return source;
  const scale = amount => projectCaptureEncounterMaxHpV1(amount,multiplier);
  const change = fighter => Object.freeze({
    ...fighter,
    maxHp: scale(fighter.maxHp),
    ...(Object.hasOwn(fighter, "initialHp") ? {initialHp: scale(fighter.initialHp)} : {})
  });
  const fighterConfigs = Object.freeze(Object.fromEntries(
    Object.entries(source.fighterConfigs).map(([id, config]) => [id, change(config)])
  ));
  const fighters = Object.freeze(source.fighters.map(change));
  return Object.freeze({
    ...source, fighterConfigs, fighters,
    [ADVENTURE_HP_PROJECTED_V1]: true
  });
}

// Combat alone turns a WorldArea NPC profile into actual fighter stat effects.
// Only equipped and already-unlocked ability elements influence specialization.
// The authored species, local instance wallet and saved game are never mutated.
function projectCaptureWildOpponentStatsV1({
 opponent,configuredCreatures,configuredSkills,statRegistry,profile,progressionRules
}){
 const record=configuredCreatures.get(opponent.speciesId);
 if(!record)throw new RangeError('Wild opponent absent from official Combat creature registry');
 // Reuse the SAME official progression-aware exporter that decides which
 // loadout slots actually exist at the opponent's encounter level. A locked
 // (though authored) attack must never steal points from usable stat channels.
 const activeLoadout=progressionRules==null?record.loadout:
  projectCapturePlannedLoadoutsToCombatV1({
   progressionRules,
   creatureDrafts:[{...record.draft,level:opponent.level}],
   skillDrafts:[...configuredSkills.values()],
   loadouts:[record.loadout]
  })[0];
 const attackChannels=[...new Set((activeLoadout?.slots??[])
  .map(slot=>configuredSkills.get(slot.skillId))
  .filter(skill=>skill&&skill.requiredLevel<=opponent.level)
  .map(skill=>skill.definition?.element)
  .filter(channel=>typeof channel==='string'&&channel.trim()))];
 const bonus=allocateCaptureWildLevelStatsV1({
  level:opponent.level,statRegistry,
  baseStatValues:record.statValues?.values??{},attackChannels,profile
 });
 if(!Object.keys(bonus).length)return configuredCreatures;
 return projectCaptureEncounterOwnedStatsV1({
  configuredCreatures,statRegistry,speciesId:opponent.speciesId,statAllocations:bonus
 });
}

// A wild or trainer encounter keeps one visible fighter on each side. Combat
// owns both reserves. GenSRPG keeps the local team's durable identities and HP.
function buildCaptureEncounterRosterSourceV1({local,opponent,localReserve,opponentReserve,hpMultiplier,options}) {
 const players=[local,...localReserve], rivals=[opponent,...opponentReserve];
 // The local team may hold a playable hero plus six allies (7); rivals keep 6.
 if(players.length>7||rivals.length>6)
  throw new RangeError('Adventure Combat roster must have 1 to 7 members (hero + 6) and 1 to 6 rivals');
 const identities=new Set();
 for(const [index,member] of players.entries()){
  requireParticipant(member,'Adventure member '+index);
  const id=member.instanceId;
  if(typeof id!=='string'||!/^[A-Za-z0-9][A-Za-z0-9_:.-]{0,129}$/.test(id))
   throw new RangeError('Adventure roster member instanceId required');
  if(identities.has(id))throw new RangeError('Duplicate Adventure roster instanceId');
  identities.add(id);
  if(member.hp!==undefined&&member.hp!==null&&
   (typeof member.hp!=='number'||!Number.isFinite(member.hp)||member.hp<0))
   throw new RangeError('Invalid saved Adventure member HP');
 }
 for(const [index,member] of rivals.entries()){
  requireParticipant(member,'Opponent member '+index);
  if(member.statAllocations!==undefined)
   throw new RangeError('Opponent statAllocations require an official NPC instance contract');
  normalizeCaptureNpcOpponentInstanceV1(member.npcInstance);
 }
 if(!options.configuredCreatures||!options.configuredSkills)
  throw new TypeError('Official configured Capture creatures and skills required');

 // The species-keyed export registers every unlocked skill, then the single
 // encounter builder gives each roster member its exact level and loadout.
 const maxLevels=new Map();
 for(const {speciesId,level} of [...players,...rivals])
  maxLevels.set(speciesId,Math.max(level,maxLevels.get(speciesId)??1));
 // Fighters on screen per side (universe setting, 1 by default). Each side
 // never fields more than it has; the rest waits in each slot's reserve.
 const activeSlots=options.activeSlots??1;
 if(!Number.isInteger(activeSlots)||activeSlots<1||activeSlots>7)
  throw new RangeError('Adventure active slots must be 1 to 7');
 const localActive=Math.min(activeSlots,players.length);
 const opponentActive=Math.min(activeSlots,rivals.length);
 const {activeSlots:_activeSlots,...builderOptions}=options;
 const fullExport=buildCaptureEditorCombatTestV1({
  ...builderOptions,maxLocalTeamSize:CAPTURE_ADVENTURE_MAX_LOCAL_TEAM_SIZE_V1,
  localCreatureIds:players.map(member=>member.speciesId),
  opponentCreatureIds:rivals.map(member=>member.speciesId),
  activePerTeam:localActive===opponentActive?localActive:{local:localActive,opponent:opponentActive},
  creatureLevelsById:Object.fromEntries(maxLevels)
 });
 const full=adaptCaptureCombatExportStackV1(fullExport);
 const localId=full.battleFormat.localActorId;
 const localIds=full.battleFormat.teams['local-team'];
 const enemyIds=full.battleFormat.teams['enemy-team'];
 if(!localIds?.includes(localId)||!enemyIds?.length)
  throw new RangeError('Official Combat teams do not match the encounter');
 const fighterConfigs={...full.fighterConfigs};
 const skills={...full.skills};
 const skillPresentations={...full.skillPresentations};
 const primary=buildEncounterBaseV1({...builderOptions,local,opponent,hpMultiplier:1});
 const memberIndex=member=>Number(String(member.id).split('-member-')[1])-1;

 // Each member is projected by the single (1 against 1) builder, whose
 // fighter is « local-1 » or « opponent-1 », then bound to its real slot.
 function projectSide(actorIds, singleActorId, participants, buildMember) {
  const teams={},activeFighters={},memberSkills={};
  let count=0;
  for(const actorId of actorIds){
   const team=full.roster.teams[actorId];
   if(!team)throw new RangeError('Official Combat roster does not match the encounter party');
   const skillsOfSlot={};
   let activeFighter;
   const members=team.members.map(member=>{
    const index=memberIndex(member);
    const participant=participants[index];
    if(!participant||member.creatureId!==participant.speciesId)
     throw new RangeError('Official Combat member order differs from the encounter party');
    const single=index===0?primary:buildMember(participant);
    const fighter=single.fighters.find(entry=>entry.id===singleActorId);
    if(!fighter)throw new RangeError('Official Combat participant projection missing');
    const configId='roster/'+actorId+'/'+member.id;
    fighterConfigs[configId]=Object.freeze({...fighter,id:participant.speciesId});
    skillsOfSlot[member.id]=single.skillIdsByActor[singleActorId];
    Object.assign(skills,single.skills);
    Object.assign(skillPresentations,single.skillPresentations);
    if(member.id===team.activeMemberId)activeFighter=Object.freeze({...fighter,id:actorId});
    count+=1;
    return Object.freeze({...member,fighterConfigId:configId});
   });
   teams[actorId]=Object.freeze({...team,members:Object.freeze(members)});
   activeFighters[actorId]=activeFighter;
   memberSkills[actorId]=Object.freeze(skillsOfSlot);
  }
  if(count!==participants.length)
   throw new RangeError('Official Combat roster does not match the encounter party');
  return {teams,activeFighters,memberSkills};
 }
 const own=projectSide(localIds,'local-1',players,member=>buildEncounterBaseV1({
  ...builderOptions,local:member,opponent,hpMultiplier:1
 }));
 const enemy=projectSide(enemyIds,'opponent-1',rivals,member=>buildEncounterBaseV1({
  ...builderOptions,local,opponent:member,hpMultiplier:1
 }));
 const teams={...own.teams,...enemy.teams};
 const activeFighters={...own.activeFighters,...enemy.activeFighters};
 const memberSkills={...own.memberSkills,...enemy.memberSkills};
 const activeConfigId=actorId=>teams[actorId].members.find(member=>member.id===teams[actorId].activeMemberId).fighterConfigId;
 const localMembers=localIds.flatMap(actorId=>teams[actorId].members);
 const output=Object.freeze({
  ...full,exported:fullExport,
  battleFormat:normalizeBattleFormatDefinition({
   ...full.battleFormat,
   actors:full.battleFormat.actors.map(actor=>({...actor,fighterConfigId:activeConfigId(actor.actorId)}))
  }),
  fighters:Object.freeze(full.fighters.map(fighter=>activeFighters[fighter.id])),
  fighterConfigs:Object.freeze(fighterConfigs),
  roster:Object.freeze({teams:Object.freeze(teams)}),
  skills:Object.freeze(skills),skillPresentations:Object.freeze(skillPresentations),
  skillIdsByActor:Object.freeze(Object.fromEntries(Object.keys(teams).map(actorId=>
   [actorId,memberSkills[actorId][teams[actorId].activeMemberId]]))),
  skillIdsByRosterMember:Object.freeze(memberSkills),
  localInstanceIdsByMemberId:Object.freeze(Object.fromEntries(localMembers.map(
   member=>[member.id,players[memberIndex(member)].instanceId]
  )))
 });
 const scaled=applyCaptureEncounterHpMultiplierV1(output,hpMultiplier);
 // A saved reserve KO stays KO. Clamp old saved HP to the native scaled max.
 const configs={...scaled.fighterConfigs};
 for(const member of localMembers){
  const config=configs[member.fighterConfigId],saved=players[memberIndex(member)].hp;
  configs[member.fighterConfigId]=Object.freeze({
   ...config,initialHp:saved==null?config.maxHp:Math.min(saved,config.maxHp)
  });
 }
 const nativeFighters=scaled.fighters.map(fighter=>localIds.includes(fighter.id)
  ?Object.freeze({...fighter,initialHp:configs[activeConfigId(fighter.id)].initialHp})
  :fighter);
 return attachCaptureEncounterDisplayLevelsV1(Object.freeze({...scaled,
  fighterConfigs:Object.freeze(configs),
  fighters:Object.freeze(nativeFighters)}),{local,opponent,localReserve,opponentReserve});
}

// Energy the host saved at the end of the previous combat, by instance. Only a
// universe whose resource is « conservée » reads it (applyCombatResourceStartV1).
function attachCarriedEnergyV1(source,participants){
  const saved=new Map();
  for(const member of participants){
    const energy=member?.energy;
    if(energy===undefined||energy===null)continue;
    if(typeof energy!=='number'||!Number.isFinite(energy)||energy<0)
      throw new RangeError('Invalid saved Adventure member energy');
    saved.set(member.instanceId,energy);
  }
  if(!saved.size||!source.localInstanceIdsByMemberId)return source;
  const configs={...source.fighterConfigs},active=new Map();
  for(const actorId of source.battleFormat.teams['local-team']){
    const team=source.roster?.teams?.[actorId];
    for(const member of team?.members??[]){
      const instanceId=source.localInstanceIdsByMemberId[member.id];
      if(!saved.has(instanceId))continue;
      const carriedEnergy=saved.get(instanceId);
      configs[member.fighterConfigId]=Object.freeze({...configs[member.fighterConfigId],carriedEnergy});
      if(member.id===team.activeMemberId)active.set(actorId,carriedEnergy);
    }
  }
  return Object.freeze({...source,fighterConfigs:Object.freeze(configs),
    fighters:Object.freeze(source.fighters.map(fighter=>active.has(fighter.id)
      ?Object.freeze({...fighter,carriedEnergy:active.get(fighter.id)}):fighter))});
}

// Guests (PNJ, e.g. an escorted one) and creatures summoned by a skill join the
// finished encounter. They never enter the saved party or its persistence.
export function buildCaptureEncounterCombatSourceV1({guests,...input}={}){
  const source=attachCarriedEnergyV1(buildEncounterBaseV1(input),
    [input.local,...(input.localReserve??[])]);
  const {local,opponent,localReserve,opponentReserve,hpMultiplier=1,wildStatProfile,
    activeSlots,...options}=input;
  const scaleFighter=fighter=>hpMultiplier===1?fighter:Object.freeze({...fighter,
    maxHp:projectCaptureEncounterMaxHpV1(fighter.maxHp,hpMultiplier),
    ...(Object.hasOwn(fighter,'initialHp')
      ?{initialHp:projectCaptureEncounterMaxHpV1(fighter.initialHp,hpMultiplier)}:{})});
  const level=Math.max(local?.level??1,opponent?.level??1);
  return attachCaptureSupportCombatantsV1(source,{...options,guests,scaleFighter,previewLevel:level});
}

function buildEncounterBaseV1({
 local,opponent,localReserve=[],opponentReserve=[],hpMultiplier=1,...options
}={}){
  if(!Array.isArray(localReserve)||!Array.isArray(opponentReserve))
    throw new TypeError('Adventure reserves must be arrays');
  if(localReserve.length||opponentReserve.length)return buildCaptureEncounterRosterSourceV1({
    local,opponent,localReserve,opponentReserve,hpMultiplier,options
  });
  requireParticipant(local, "Local");
  requireParticipant(opponent, "Opponent");
  // Only Combat projects stat allocations. GenSRPG owns the saved wallet,
  // and Exploration transports the optional, scoped instance-only values.
  // Explicit enemy allocations need a separate certified NPC contract.
  if (opponent.statAllocations !== undefined)
    throw new RangeError('Opponent statAllocations require an official NPC instance contract');
  const npcInstance=normalizeCaptureNpcOpponentInstanceV1(opponent.npcInstance);
  const authoredCreatures=options.configuredCreatures;
  const nativeNpcCreatures=options.wildStatProfile===undefined?authoredCreatures:
   projectCaptureWildOpponentStatsV1({opponent,configuredCreatures:authoredCreatures,
    configuredSkills:options.configuredSkills,statRegistry:options.statRegistry,
    profile:options.wildStatProfile,progressionRules:options.progressionRules});
  // Apply only the instance-specific bonus by reusing Combat's sole stat
  // registry projection. A second PNJ of this species keeps its own values.
  const npcCreatures=npcInstance?.statAllocations
   ?projectCaptureEncounterOwnedStatsV1({configuredCreatures:nativeNpcCreatures,
     statRegistry:options.statRegistry,speciesId:opponent.speciesId,
     statAllocations:npcInstance.statAllocations})
   :nativeNpcCreatures;
  const hasNpcOverride=npcCreatures!==authoredCreatures;
  const ownedCreatures=projectCaptureEncounterOwnedStatsV1({
    configuredCreatures:authoredCreatures,statRegistry:options.statRegistry,
    speciesId:local.speciesId,statAllocations:local.statAllocations
  });
  const hasOwnedStatOverride=ownedCreatures!==authoredCreatures;
  const mirror = local.speciesId === opponent.speciesId;
  const combinedCreatures=(!mirror&&hasNpcOverride)
   ?new Map([...ownedCreatures,[opponent.speciesId,npcCreatures.get(opponent.speciesId)]])
   :ownedCreatures;
  const build = (creatureLevelsById, configuredCreatures=ownedCreatures) => buildCaptureEditorCombatTestV1({
    ...options,configuredCreatures,
    localCreatureIds: [local.speciesId],
    opponentCreatureIds: [opponent.speciesId],
    activePerTeam: 1,
    creatureLevelsById
  });
  const exported = build(mirror
    ? { [local.speciesId]: local.level }
    : { [local.speciesId]: local.level, [opponent.speciesId]: opponent.level },combinedCreatures);
  const native = adaptCaptureCombatExportStackV1(exported);
  const localMemberId = native.roster.teams[native.battleFormat.localActorId].activeMemberId;
  const source = typeof local.instanceId === "string" && local.instanceId
    ? { ...native, localInstanceIdsByMemberId: Object.freeze({ [localMemberId]: local.instanceId }) }
    : native;
  if (!mirror || (local.level === opponent.level && !hasOwnedStatOverride && !hasNpcOverride)) {
    return applyCaptureNpcOpponentSkillSelectionV1(attachCaptureEncounterDisplayLevelsV1(
      applyCaptureEncounterHpMultiplierV1(Object.freeze({ ...source, exported }), hpMultiplier),
      {local,opponent}),opponent);
  }

  // The author export is keyed by species. Project the opponent separately
  // through the same exporter, then bind its config to the existing roster slot.
  const rival = adaptCaptureCombatExportStackV1(build({ [opponent.speciesId]: opponent.level }, npcCreatures));
  const actorId = source.battleFormat.teams["enemy-team"][0];
  const team = source.roster.teams[actorId];
  const memberId = team.activeMemberId;
  const configId = "roster/" + actorId + "/" + memberId;
  const rivalFighter = rival.fighters.find(fighter => fighter.id === actorId);
  const rivalSkills = rival.skillIdsByActor[actorId];
  return applyCaptureNpcOpponentSkillSelectionV1(attachCaptureEncounterDisplayLevelsV1(applyCaptureEncounterHpMultiplierV1(Object.freeze({
    ...source,
    exported,
    battleFormat: normalizeBattleFormatDefinition({
      ...source.battleFormat,
      actors: source.battleFormat.actors.map(actor =>
        actor.actorId === actorId ? { ...actor, fighterConfigId: configId } : actor)
    }),
    fighters: Object.freeze(source.fighters.map(fighter =>
      fighter.id === actorId ? rivalFighter : fighter)),
    fighterConfigs: Object.freeze({
      ...source.fighterConfigs, [configId]: rival.fighterConfigs[opponent.speciesId]
    }),
    roster: Object.freeze({
      teams: Object.freeze({
        ...source.roster.teams,
        [actorId]: Object.freeze({
          ...team,
          members: Object.freeze(team.members.map(member => Object.freeze({
            ...member, fighterConfigId: configId
          })))
        })
      })
    }),
    skillIdsByActor: Object.freeze({ ...source.skillIdsByActor, [actorId]: rivalSkills }),
    skillIdsByRosterMember: Object.freeze({
      [actorId]: Object.freeze({ [memberId]: rivalSkills })
    }),
    skills: Object.freeze({ ...source.skills, ...rival.skills }),
    skillPresentations: Object.freeze({ ...source.skillPresentations, ...rival.skillPresentations })
  }), hpMultiplier),{local,opponent}),opponent);
}
