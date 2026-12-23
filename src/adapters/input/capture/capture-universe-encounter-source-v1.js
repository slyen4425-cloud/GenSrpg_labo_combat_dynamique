import {normalizeUniverseVocabularyV1} from '../../../contracts/universe-vocabulary-v1.js';
import {normalizeNonRecruitableIdsV1,normalizeAiAllyIdsV1} from '../../../contracts/character-roles-v1.js';
import {normalizeHeroAppearancesV1} from '../../../contracts/hero-appearance-v1.js';
import {normalizeSideViewSeparateCreatureIdsV1} from '../../../contracts/side-view-profiles-v1.js';
import {normalizeHeroCreatureIdsV1} from '../../../contracts/hero-combatants-v1.js';
import {combatActiveSlotsForUniverseV1} from '../../../contracts/combat-style-v1.js';
import {universeCombatOverrideV1} from '../../../contracts/universe-combat-rules-v1.js';
import {normalizeTeamMaxMembersV1} from '../../../contracts/team-max-v1.js';
import {createCaptureUniverseDatabaseStoreV1} from '../../../contracts/capture-universe-database-store-v1.js';
import {normalizeCaptureCreatureTransferV1,CAPTURE_CREATURE_TRANSFER_V1_SCHEMA} from '../../../contracts/capture-creature-transfer-v1.js';
import {normalizeCaptureSkillTransferV1,CAPTURE_SKILL_TRANSFER_V1_SCHEMA} from '../../../contracts/capture-skill-transfer-v1.js';

// The currently selected project's database owns both its species and its rules.
// Each consumer receives exactly the transfer shapes used by native encounters.
export function readCaptureUniverseEncounterSourceV1({storage,universeId}={}){
  const project=createCaptureUniverseDatabaseStoreV1({storage}).load(universeId);
  if(!project)throw new Error('Catalogue de cet univers absent du Labo Combat');
  const {creatures,skills,statRegistry,progressionRules}=project.database;
  const creatureTransfers=creatures.map(record=>normalizeCaptureCreatureTransferV1({
    schema:CAPTURE_CREATURE_TRANSFER_V1_SCHEMA,version:1,...record
  },statRegistry));
  const skillTransfers=skills.map(draft=>normalizeCaptureSkillTransferV1({
    schema:CAPTURE_SKILL_TRANSFER_V1_SCHEMA,version:1,draft
  }));
  return Object.freeze({statRegistry,progressionRules,
    ...(project.database.metadata?.combatHudLayoutV1===undefined?{}:{hudLayout:project.database.metadata.combatHudLayoutV1}),
    ...(project.database.metadata?.initiativeV1?{initiativeConfig:project.database.metadata.initiativeV1}:{}),
    ...(project.database.metadata?.combatStyleV1===undefined?{}:{combatStyle:project.database.metadata.combatStyleV1}),
    ...(project.database.metadata?.combatResourceV1===undefined?{}:{combatResource:project.database.metadata.combatResourceV1}),
    // Fighters on screen per side in Adventure (1 = historical 1 against 1).
    ...((slots=>slots>1?{combatActiveSlots:slots}:{})(combatActiveSlotsForUniverseV1({
      style:project.database.metadata?.combatStyleV1,activeSlots:project.database.metadata?.combatActiveSlotsV1}))),
    // Fighter positions authored per arena (absent = automatic).
    ...(project.database.metadata?.combatPlacementsV1===undefined?{}:{combatPlacements:project.database.metadata.combatPlacementsV1}),
    // Largest team of this universe, hero included (absent = historical rule).
    ...((max=>max===null?{}:{teamMaxMembers:max})(normalizeTeamMaxMembersV1(project.database.metadata?.teamMaxMembersV1))),
    // Energy, pace, recall and dodge authored for this universe.
    ...((override=>override===null?{}:{combatOverride:override})(universeCombatOverrideV1(project.database.metadata?.combatRulesV1))),
    // Composition and words of this universe (« Créature » by default).
    universeVocabulary:normalizeUniverseVocabularyV1(project.database.metadata?.universeVocabularyV1),
    sideViewSeparateCreatureIds:normalizeSideViewSeparateCreatureIdsV1(project.database.metadata?.sideViewSeparateCreatureIdsV1),
    heroCreatureIds:normalizeHeroCreatureIdsV1(project.database.metadata?.heroCreatureIdsV1),
    // Sheets that can never join the team (no start pick, no fragment).
    aiAllyCreatureIds:normalizeAiAllyIdsV1(project.database.metadata?.aiAllyCreatureIdsV1),
    nonRecruitableCreatureIds:normalizeNonRecruitableIdsV1(project.database.metadata?.nonRecruitableCreatureIdsV1),
    heroAppearances:normalizeHeroAppearancesV1(project.database.metadata?.heroAppearancesV1),
    creatureTransfers:Object.freeze(creatureTransfers),skillTransfers:Object.freeze(skillTransfers)});
}
