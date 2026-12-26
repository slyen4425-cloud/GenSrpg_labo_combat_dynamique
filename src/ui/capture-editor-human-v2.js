import {normalizeInitiativeV1} from '../contracts/initiative-v1.js';
import {releaseFX} from "../../data/release-fx-v1.js";
import {installReleaseFX} from "./capture-fx-library-preview-v1.js";
import {isCreatureKoAssetV1,resolveCreatureKoAssetV1} from "../assets/creature-ko-visual-v1.js";
import {creatureIdleAssetIdForViewV1,isNativeCreatureIdlePreviewV1,playCreatureIdleStripV1} from "../assets/creature-idle-preview-v1.js";
import {appendCaptureEffectConditionFieldsV1,readCaptureEffectConditionV1} from "./capture-effect-condition-fields-v1.js";
import {captureDecoySettingsFromDefinitionV1,captureDecoyEffectsFromEditorV1,
  stampedeTravelMsV1,stampedeDirectDamageFromEffectsV1} from "./capture-editor-illusion-herd-v1.js";
import {mountCaptureContextualHelpV1} from "./capture-editor-contextual-help-v1.js?v=self-periodic-prose-20261102-sylvorne-fx-size-20261111-atb-turns-20261219";
import { createCaptureReferenceElementFiltersV1 } from "./capture-reference-element-filter-v1.js?v=visual-elements-20261105-sylvorne-fx-size-20261111-ko-auto-20261217";
import {
  mountCaptureCreatureBalancePanelV1,
  normalizeCaptureBalanceSettingsV1
} from "./capture-creature-balance-panel-v1.js?v=balance-20261220";
import { mountCaptureMarkerLibraryV1, captureMarkerOptionsV1, captureMarkerDefinitionV1, captureMarkerRefreshReferenceChoicesV1 } from "./capture-marker-library-v1.js?v=marker-life-drain-20261028-reference-elements-skill-id-20261104";
import { normalizeCaptureMarkerLibraryV1 } from "../contracts/capture-marker-v1.js";
import { captureMarkerEffectFieldsV1, readCaptureMarkerEffectFieldsV1, captureMarkerZoneSelectV1 } from "./capture-marker-effect-fields-v1.js?v=marker-life-drain-20261028-reference-elements-skill-id-20261104-sylvorne-fx-size-20261111";
import { captureEditorElementChannelChoicesV1, captureEditorGeneratedStatIdV1 } from "./capture-editor-element-channel-select-v1.js";
import {
  mountCaptureBeamStageLayoutV1,
  syncCaptureBeamStageLayoutV1
} from "./capture-editor-beam-stage-layout-v1.js?v=liane-audio-r2-20261030-snowball-v46-20261031-stage-energy-boule-20261031-ice-author-r2-20261031-charged-effects-20261031-ice-ground-spike-fog-20261031-barrier-20261031-hud-20261031-wall-spatial-20261031-wall-state-20261031-wall-geometry-20261031-persistent-ice-walls-20261101-wall-live-r2-20261101-wall-placement-ux-20261101-wall-layer-scale-xy-20261101-sylvorne-fx-size-20261111";
import {
  captureBeamVisualPackV1,
  applyCaptureBeamVisualPackV1,
  snapshotCaptureBeamPresetControlsV1,
  restoreCaptureBeamPresetControlsV1
} from "./capture-editor-beam-visual-pack-v1.js";
import { normalizeSideViewSeparateCreatureIdsV1 } from "../contracts/side-view-profiles-v1.js";
import { attachCaptureSupportCombatantsV1 } from "./capture-support-combatants-v1.js";
import { buildCaptureEditorCombatTestV1, prepareCaptureEditorCombatEditsV1, mountCaptureEditorCombatTeamControlsV1, shouldTestSavedCreatureWhenEvolutionIncompleteV1 } from "./capture-editor-combat-test-v1.js";
import {
  skillSpriteControlsFromFieldsV1,
  skillSpriteControlFieldsFromVisualsV1,
  skillSpriteOpacityPercentToUnitV1,
  skillSpriteRecolorFromFieldsV1,
  readSkillSpriteControlsV1,
  writeSkillSpriteControlsV1,
  mountSkillSpriteRecolorSlidersV1,
  appendStatusSpriteControlsV1,
  readStatusSpriteControlsV1
} from "./capture-editor-sprite-controls-v1.js?v=recolor-20261113-recolor-sliders-20261113";
import {
  normalizeCaptureCreatureEditorDraftV2
} from "../contracts/capture-creature-editor-draft-v2.js";
import {readCreatureAnimationZipV1,buildCreatureAnimationStripV1} from "../assets/creator-creature-animation-import-v1.js";
import {
  normalizeCaptureCreatureEditorDraftV3
} from "../contracts/capture-creature-editor-draft-v3.js";
import {burrowEditorFieldsFromVisualV1,readBurrowStageFieldsV1,writeBurrowStageFieldsV1,burrowBindingFromFieldsV1,updateBurrowStageVisibilityV1,populateBurrowStageAssetChoicesV1} from "./capture-burrow-stage-fields-v1.js";
import {
  normalizeCaptureSkillEditorDraftV1
} from "../contracts/capture-skill-editor-draft-v1.js";
import {
  normalizeSkillDefinition,
  SKILL_ACTIVATION_REQUIREMENT_MODES,
  SKILL_ACTIVATION_REQUIREMENT_TYPES
} from "../contracts/skill-definition.js";
import {
  normalizeSkillEffectV1,
  SKILL_EFFECT_V1_KINDS,
  SKILL_EFFECT_V1_TARGET_SCOPES
} from "../contracts/skill-effect-v1.js";
import {
  STATUS_EFFECT_V1_KINDS,
  STATUS_EFFECT_V1_POLARITIES,
  STATUS_EFFECT_V1_STACKING,
  TRIGGERED_BUFF_EVENT_TYPES_V2,
  DAMAGE_REFLECTION_INCOMING_KINDS_V1
} from "../contracts/status-effect-v1.js";
import {
  CAPTURE_ULTIMATE_SKILL_SLOT_ID,
  normalizeCaptureActiveSkillLoadoutV1
} from "../contracts/capture-active-skill-loadout-v1.js";
import {
  normalizeCaptureBattleSetupEditorDraftV1,
  CAPTURE_COMBAT_REFERENCE_SPEED_V1,
  captureCombatPaceToSkillSpeedV1
} from "../contracts/capture-battle-setup-editor-draft-v1.js";
import {
  CAPTURE_GAME_OPTIONS_V1_DEFAULT,
  normalizeCaptureGameOptionsV1
} from "../contracts/capture-game-options-v1.js";
import {
  exportCaptureEditorDraftsToCombatExportV2
} from "../adapters/input/capture/capture-editor-exporter-v2.js";
import {
  exportCaptureEditorDraftsToCombatExportV3
} from "../adapters/input/capture/capture-editor-exporter-v3.js";
import {captureStatIconV1} from "../assets/capture-ui-stat-icon-bindings-v1.js";
import {
  GLOBAL_VISUAL_LIBRARY,
  globalVisualAssetUrl
} from "../assets/global-visual-library.js?v=liane-audio-r2-20261030-snowball-v46-20261031-stage-energy-boule-20261031-ice-author-r2-20261031-charged-effects-20261031-ice-ground-spike-fog-20261031-barrier-20261031-hud-20261031-wall-spatial-20261031-wall-state-20261031-wall-geometry-20261031-persistent-ice-walls-20261101-wall-live-r2-20261101-wall-placement-ux-20261101-wall-layer-scale-xy-20261101-wall-impact-20261101-wall-bestiary-hp-20261102-channel-ground-mine-filter-20261102-ice-channel-spikes-20261102-unified-effects-20261102-pique-glace-editor-20261102-ground-filter-20261102-attack-pose-hold-20261102-gorice-pique-furie-20261102-self-periodic-prose-20261102-author-three-wall-side-hp-20261103-wall-channel-loop-audio-20261103-phone-pc-author-offset-20261103-global-fx-phone-pc-20261103-wall-trajectory-phone-pc-20261103-wall-opponent-channel-safe-20261103-lumilo-attack-role-20261104-reference-elements-skill-id-20261104-dual-status-sprite-20261104-armure-pointe-import-20261105-visual-elements-20261105-ground-approach-steps-20261105-ai-charge-hold-20261105-barrier-dual-view-20261105-barrier-side-layout-20261105-burrow-visual-fields-20261107-sylvorne-showcase-media-20261111-sylvorne-editor-media-20261111-sylvorne-combat-visuals-20261111-ko-editor-20261217-sylvorne-fx-size-20261111-recolor-20261113-recolor-sliders-20261113-carglasse-20261206-feralune-20261213-idle-exclusive-20261215-manteor-20261218-balance-clash-20261219-personal-visuals-20261219-atb-side-20261219-balance-20261220-combat-resource-20261220-stat-effects-20261220-initiative-20261220-start-full-stat-icons-20261221-combat-test-20261222-side-profiles-20261222-team-max-20261222-published-list-adventure-mirror-20261222-reglages-univers-20261222-roles-20261222-hero-look-20261222-published-retry-20261222-regles-univers-20261223-univers-mots-20261223-side-placement-20261223-stat-save-20261223-personnages-20261223-placements-20261223-summon-20261223-team-left-20261223-turns-20261223-rest-size-20261223-sons-20261223-sons2-20261223-golems-20261223-visuels-20261223-speciale-20261223-reglages-20261223-ephemus-20261224-canalisation-20261225";
import { captureReactionIconAssetIdV1 } from "../assets/capture-reaction-icon-presets-v1.js";
import {
  capturePortableNativeSkillDraftsV1
} from "../catalogs/capture-portable-native-skill-catalog-v1.js";
import {
  captureComplexNativeSkillDraftsV1
} from "../catalogs/capture-complex-native-skill-catalog-v1.js";
import {
  canonicalCaptureCreatureRecordsV1
} from "../catalogs/capture-canonical-creature-catalog-v1.js";
import {
  buildPrivateAudioRoleGroupsV1
} from "./private-audio-role-groups-v1.js";
import {
  resolveCaptureSkillSaveModeV1,
  nextCaptureSkillDraftIdV1,
  suggestCaptureSkillDraftIdFromNameV1
} from "./capture-editor-skill-save-mode-v1.js?v=reference-elements-skill-id-20261104-sylvorne-fx-size-20261111";
import {
  resolveCaptureCreatureSaveModeV1,
  renameCaptureCreatureInLibraryV1,
  nextCaptureCreatureDraftIdV1
} from "./capture-editor-creature-save-mode-v1.js";
import {
  importMonsterCaptureCreatureRecordV1
} from "../adapters/input/capture/monster-capture-creature-import-v1.js";
import {
  normalizeCaptureCombatRulesEditorDraftV1
} from "../contracts/capture-combat-rules-editor-draft-v1.js";
import {normalizeCombatResourceV1,serializeCombatResourceV1,DEFAULT_COMBAT_RESOURCE_V1} from "../contracts/combat-resource-v1.js";
import {normalizeUniverseVocabularyV1,storedUniverseVocabularyV1,defaultUniverseWordsV1} from "../contracts/universe-vocabulary-v1.js";
import {
  CAPTURE_CREATURE_VISUAL_BINDINGS_V1,
  captureCreatureVisualBindingForIdV1
} from "../catalogs/capture-creature-visual-bindings-v1.js";
import {
  applyCaptureCreatureVisualBindingV1
} from "../adapters/input/capture/capture-creature-visual-binding-v1.js";
import {
  buildCaptureCreatureHistoricalLoadoutV1
} from "../catalogs/capture-creature-historical-loadout-v1.js";
import {
  applyCaptureShowcaseAudioV1
} from "../catalogs/capture-showcase-audio-v1.js?v=sons2-20261223-golems-20261223-visuels-20261223-speciale-20261223-reglages-20261223-ephemus-20261224-canalisation-20261225";
import {
  CAPTURE_SHOWCASE_CREATURE_PRESET_FILES_V1
} from "../catalogs/capture-showcase-creature-presets-v1.js?v=liane-audio-r2-20261030-snowball-v46-20261031-stage-energy-boule-20261031-ice-author-r2-20261031-charged-effects-20261031-ice-ground-spike-fog-20261031-barrier-20261031-hud-20261031-wall-spatial-20261031-wall-state-20261031-wall-geometry-20261031-persistent-ice-walls-20261101-wall-live-r2-20261101-wall-placement-ux-20261101-wall-layer-scale-xy-20261101-wall-impact-20261101-wall-bestiary-hp-20261102-channel-ground-mine-filter-20261102-ice-channel-spikes-20261102-unified-effects-20261102-pique-glace-editor-20261102-ground-filter-20261102-attack-pose-hold-20261102-gorice-pique-furie-20261102-self-periodic-prose-20261102-author-three-wall-side-hp-20261103-wall-channel-loop-audio-20261103-phone-pc-author-offset-20261103-global-fx-phone-pc-20261103-wall-trajectory-phone-pc-20261103-wall-opponent-channel-safe-20261103-lumilo-attack-role-20261104-reference-elements-skill-id-20261104-dual-status-sprite-20261104-armure-pointe-import-20261105-visual-elements-20261105-ground-approach-steps-20261105-ai-charge-hold-20261105-barrier-dual-view-20261105-barrier-side-layout-20261105-burrow-visual-fields-20261107-sylvorne-showcase-media-20261111-sylvorne-editor-media-20261111-sylvorne-combat-visuals-20261111-ko-editor-20261217-sylvorne-fx-size-20261111-recolor-20261113-recolor-sliders-20261113-carglasse-20261206-feralune-20261213-idle-exclusive-20261215-manteor-20261218-balance-clash-20261219-personal-visuals-20261219-atb-side-20261219-balance-20261220-combat-resource-20261220-stat-effects-20261220-initiative-20261220-start-full-stat-icons-20261221-combat-test-20261222-side-profiles-20261222-team-max-20261222-published-list-adventure-mirror-20261222-reglages-univers-20261222-roles-20261222-hero-look-20261222-published-retry-20261222-regles-univers-20261223-univers-mots-20261223-side-placement-20261223-stat-save-20261223-personnages-20261223-placements-20261223-summon-20261223-team-left-20261223-turns-20261223-rest-size-20261223-sons-20261223-sons2-20261223-golems-20261223-visuels-20261223-speciale-20261223-reglages-20261223-ephemus-20261224-canalisation-20261225";
import {
  CAPTURE_SHOWCASE_SKILL_PRESET_FILES_V1,
  CAPTURE_SHOWCASE_RETIRED_NATIVE_SKILL_IDS_V1
} from "../catalogs/capture-showcase-skill-presets-v1.js?v=liane-audio-r2-20261030-snowball-v46-20261031-stage-energy-boule-20261031-ice-author-r2-20261031-charged-effects-20261031-ice-ground-spike-fog-20261031-barrier-20261031-hud-20261031-wall-spatial-20261031-wall-state-20261031-wall-geometry-20261031-persistent-ice-walls-20261101-wall-live-r2-20261101-wall-placement-ux-20261101-wall-layer-scale-xy-20261101-wall-impact-20261101-wall-bestiary-hp-20261102-channel-ground-mine-filter-20261102-ice-channel-spikes-20261102-unified-effects-20261102-pique-glace-editor-20261102-ground-filter-20261102-attack-pose-hold-20261102-gorice-pique-furie-20261102-self-periodic-prose-20261102-author-three-wall-side-hp-20261103-wall-channel-loop-audio-20261103-phone-pc-author-offset-20261103-global-fx-phone-pc-20261103-wall-trajectory-phone-pc-20261103-wall-opponent-channel-safe-20261103-lumilo-attack-role-20261104-reference-elements-skill-id-20261104-dual-status-sprite-20261104-armure-pointe-import-20261105-visual-elements-20261105-ground-approach-steps-20261105-ai-charge-hold-20261105-barrier-dual-view-20261105-barrier-side-layout-20261105-burrow-visual-fields-20261107-sylvorne-showcase-media-20261111-sylvorne-editor-media-20261111-sylvorne-combat-visuals-20261111-ko-editor-20261217-sylvorne-fx-size-20261111-recolor-20261113-recolor-sliders-20261113-carglasse-20261206-feralune-20261213-idle-exclusive-20261215-manteor-20261218-balance-clash-20261219-personal-visuals-20261219-atb-side-20261219-balance-20261220-combat-resource-20261220-stat-effects-20261220-initiative-20261220-start-full-stat-icons-20261221-combat-test-20261222-side-profiles-20261222-team-max-20261222-published-list-adventure-mirror-20261222-reglages-univers-20261222-roles-20261222-hero-look-20261222-published-retry-20261222-regles-univers-20261223-univers-mots-20261223-side-placement-20261223-stat-save-20261223-personnages-20261223-placements-20261223-summon-20261223-team-left-20261223-turns-20261223-rest-size-20261223-sons-20261223-sons2-20261223-golems-20261223-visuels-20261223-speciale-20261223-reglages-20261223-ephemus-20261224-canalisation-20261225";
import {
  CAPTURE_FX_STARTER_PROFILES_V1,
  captureFxStarterProfileByIdV1,
  applyCaptureFxStarterProfileV1
} from "../catalogs/capture-fx-starter-profile-catalog-v1.js";
import {
  CAPTURE_FX_GLOW_PRESETS_V1,
  captureFxGlowPresetByIdV1,
  applyCaptureFxGlowPresetV1,
  captureFxGlowPresetIdForValuesV1
} from "../catalogs/capture-fx-glow-presets-v1.js";
import {
  captureFxParticlePresetByIdV1,
  applyCaptureFxParticlePresetV1,
  captureFxParticlePresetIdForValuesV1
} from "../catalogs/capture-fx-particle-presets-v1.js";
import {
  CAPTURE_FX_QUICK_PROFILES_V1,
  captureFxQuickProfileByIdV1,
  applyCaptureFxQuickProfileV1,
  captureFxQuickProfileIdForValuesV1,
  captureFxQuickWarningsV1,
  captureFxQuickTrajectoryHintV1
} from "./capture-fx-quick-mode-v1.js";

import {
  normalizeCaptureStatRegistryV1
} from "../contracts/capture-stat-registry-v1.js";
import {
  normalizeCaptureCreatureStatValuesV1
} from "../contracts/capture-creature-stat-values-v1.js";
import {
  projectCaptureStatEffectsV1
} from "../core/combat/capture-stat-effects-v1.js";
import {evaluateCaptureNewCreatureStatBudgetV1} from "../contracts/capture-creature-stat-budget-v1.js";
import {captureStatEffectSummaryV1 as humanStatEffectSummaryV1} from "./capture-stat-effect-summary-v1.js";
export {humanStatEffectSummaryV1};
import {
  normalizeCaptureProgressionRulesV1,
  captureActiveSkillSlotsForLevelV1
} from "../contracts/capture-progression-rules-v1.js";
import {
  importMonsterCaptureStatValuesV1
} from "../adapters/input/capture/monster-capture-stat-values-v1.js";
import {
  exportCaptureCreatureTransferJsonV1,
  exportCaptureSkillTransferJsonV1,
  importCaptureTransferJsonV1,
  planCaptureTransferImportV1
} from "../adapters/input/capture/capture-entity-transfer-v1.js";
import {
  exportCaptureDatabaseJsonV1
} from "../adapters/input/capture/capture-database-transfer-v1.js";
import {normalizeCaptureDatabaseV1} from '../contracts/capture-database-v1.js';
import {normalizeCaptureHudLayoutV1} from '../contracts/capture-hud-layout-v1.js';
import {normalizeCombatStyleV1,combatTurnMsForStyleV1,normalizeCombatActiveSlotsV1,combatActiveSlotsForUniverseV1} from '../contracts/combat-style-v1.js';
import {normalizeTeamMaxMembersV1} from '../contracts/team-max-v1.js';
import {normalizeUniverseCombatRulesV1} from "../contracts/universe-combat-rules-v1.js";
import {mountUniverseCombatRulesPanelV1} from "./universe-combat-rules-panel-v1.js";
import {mountCaptureArenaPlacementEditorV1} from "./capture-arena-placement-editor-v1.js";
import {normalizeCombatPlacementsV1} from "../contracts/combat-placements-v1.js";
import {normalizeNonRecruitableIdsV1,normalizeAiAllyIdsV1} from '../contracts/character-roles-v1.js';
import {listUniverseAppearancesV1} from '../adapters/input/capture/exploration-appearance-library-v1.js';
import {normalizeHeroAppearancesV1} from '../contracts/hero-appearance-v1.js';
import {normalizeHeroCreatureIdsV1} from '../contracts/hero-combatants-v1.js';
import {
  buildCaptureEditorDatabaseV1,
  applyCaptureTransferPlanToEditorStateV1,
  applyCaptureTransferBatchToEditorStateV1
} from "./capture-editor-file-transfer-v1.js";
import {
  validateCaptureLoadoutSkillSlotsV1
} from "../adapters/input/capture/capture-loadout-skill-slot-v1.js";
import {
  settleCaptureEditorStartupDependenciesV1
} from "./capture-editor-startup-v1.js";
import {createCapturePublishedFetchV1} from "./capture-published-fetch-v1.js?v=published-retry-20261222-side-placement-20261223";

const fetchPublishedCaptureFileV1 = createCapturePublishedFetchV1();

const PRIVATE_AUDIO_CATALOG_URL = new URL(
  "../../data/presentation/audio/private-audio-catalog.v1.json",
  import.meta.url
);

const NATIVE_SKILL_CATALOG_URL = new URL(
  "../../data/combat/skills/catalog.v1.json",
  import.meta.url
);

const MONSTER_CAPTURE_CREATURE_CATALOG_URL = new URL(
  "../../data/capture/monster-capture-creatures.v1.json",
  import.meta.url
);

const MONSTER_CAPTURE_STAT_REGISTRY_URL = new URL(
  "../../data/capture/monster-capture-stat-registry.v1.json",
  import.meta.url
);

const CAPTURE_BALANCE_CONFIG_URL = new URL(
  "../../data/capture/capture-balance-config.v1.json",
  import.meta.url
);

async function hydrateCaptureBalanceConfigV1() {
  const response = await fetch(CAPTURE_BALANCE_CONFIG_URL, { cache: "no-store" });
  if (!response.ok)
    throw new Error("Réglages d'équilibrage indisponibles (" + response.status + ")");
  return response.json();
}

const MONSTER_CAPTURE_PROGRESSION_RULES_URL = new URL(
  "../../data/capture/monster-capture-progression-rules.v1.json",
  import.meta.url
);

const EDITOR_VISUAL_ASSETS_BY_ROOT =
  new WeakMap();

function clamp01(value) {
  return Math.min(1, Math.max(0, value));
}

function requiredText(value, field) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new TypeError(field + " est obligatoire");
  }
  return value.trim();
}

function optionalText(value) {
  if (value == null) {
    return null;
  }
  const text = String(value).trim();
  return text === "" ? null : text;
}


const HUMAN_MOBILITY_TEMPO_PRESETS_V1 =
  Object.freeze({
    "very-fast": -40,
    fast: -20,
    normal: 0,
    slow: 25,
    "very-slow": 50
  });

export function humanMobilityTempoPresetValueV1(
  presetId
) {
  const id = String(presetId ?? "").trim();
  if (
    !Object.prototype.hasOwnProperty.call(
      HUMAN_MOBILITY_TEMPO_PRESETS_V1,
      id
    )
  ) {
    throw new RangeError(
      "Preset de mobilité inconnu : " + id
    );
  }
  return HUMAN_MOBILITY_TEMPO_PRESETS_V1[id];
}

export function humanMobilityTempoPresetIdV1(
  modifierPct
) {
  const value = finiteNumber(
    modifierPct,
    "Tempo de mobilité"
  );
  for (
    const [id, presetValue] of
    Object.entries(
      HUMAN_MOBILITY_TEMPO_PRESETS_V1
    )
  ) {
    if (presetValue === value) {
      return id;
    }
  }
  return "custom";
}


export function humanTacticalSecondsToMsV1(value) {
  const number = finiteNumber(
    value,
    "Durée tactique"
  );
  if (number < 0) {
    throw new RangeError(
      "Durée tactique doit être positive ou nulle"
    );
  }
  return Math.round(number * 1000);
}

export function humanTacticalMsToSecondsV1(value) {
  const number = finiteNumber(
    value,
    "Durée tactique"
  );
  if (number < 0) {
    throw new RangeError(
      "Durée tactique doit être positive ou nulle"
    );
  }
  return number / 1000;
}

export function humanTacticalStatusStatIdsV1(
  registry
) {
  return normalizeCaptureStatRegistryV1(
    registry
  ).stats.map((entry) => entry.id);
}

function humanTacticalStatusToContractV1(
  status,
  {
    defaultDamageChannel = null
  } = {}
) {
  if (
    !status ||
    typeof status !== "object" ||
    Array.isArray(status)
  ) {
    throw new TypeError(
      "Statut tactique invalide"
    );
  }

  const output = {
    id: requiredText(
      status.id,
      "ID du statut"
    ),
    kind: requiredText(
      status.kind,
      "Type du statut"
    ),
    polarity: requiredText(
      status.polarity,
      "Polarité du statut"
    ),
    ...(status.kind === "stun" && status.durationModel === "until_damage"
      ? {durationModel: "until_damage"}
      : {durationMs:
          status.durationMs != null
            ? finiteNumber(status.durationMs, "Durée du statut")
            : humanTacticalSecondsToMsV1(status.durationSeconds)}),
    stacking:
      status.stacking ?? "refresh",
    tags: stableIds(status.tags)
  };

  if (
    output.stacking === "stack"
  ) {
    output.maxStacks = positiveInteger(
      status.maxStacks ?? 1,
      "Stacks max"
    );
  }

  if (status.onStackThreshold != null && output.stacking === "stack") {
    output.onStackThreshold = {
      count: positiveInteger(status.onStackThreshold.count, "Seuil de stacks"),
      consume: status.onStackThreshold.consume ?? "reset",
      effects: buildHumanTacticalSkillEffectsV1(status.onStackThreshold.effects ?? [],
        {defaultDamageChannel})
    };
  }

  if(output.kind==="outgoing_damage_modifier"){
    output.modifierPct=finiteNumber(status.modifierPct,"Variation dégâts infligés (%)");
  }
  if(output.kind==="incoming_effect_modifier"){
    output.modifierPct=finiteNumber(status.modifierPct,"Variation effets reçus (%)");
    output.affectedPolarity=requiredText(status.affectedPolarity,"Nature des effets reçus");
  }
  if(output.kind==="heal_inversion"){
    output.percent=finiteNumber(status.percent,"Soin inversé (%)");
  }
  if (output.kind === "stat_modifier") {
    if (status.activationCondition === "moving") output.activationCondition = "moving";
    output.statId = requiredText(
      status.statId,
      "Statistique du statut"
    );
    output.deltaPoints = finiteNumber(
      status.deltaPoints,
      "Variation de statistique"
    );
  }

  if (output.kind === "approach_time_modifier" || output.kind === "energy_regen_modifier" || output.kind === "skill_cooldown_rate_modifier") {
    output.modifierPct = finiteNumber(status.modifierPct, "Variation du statut (%)");
  }
  if (output.kind === "approach_time_modifier" && status.appliesTo != null && status.appliesTo !== "approach") {
    output.appliesTo = requiredText(status.appliesTo, "Trajets concernés");
  }

  if (
    output.kind === "damage_over_time" ||
    output.kind === "heal_over_time"
  ) {
    output.amount = finiteNumber(
      status.amount,
      "Valeur périodique"
    );
    output.tickIntervalMs =
      status.tickIntervalMs != null
        ? finiteNumber(
            status.tickIntervalMs,
            "Intervalle du statut"
          )
        : humanTacticalSecondsToMsV1(
            status.tickSeconds
          );
  }

  if (output.kind === "silence" && status.silenceScope === "offensive") output.silenceScope = "offensive";
  if (output.kind === "damage_over_time") {
    if (status.activationCondition === "moving") output.activationCondition = "moving";
    const damageChannel =
      optionalText(status.channel) ??
      optionalText(defaultDamageChannel);

    output.channel = requiredText(
      damageChannel,
      "Élément des dégâts périodiques"
    );
  }

  if (output.kind === "shield") {
    output.amount = finiteNumber(
      status.amount,
      "Valeur du bouclier"
    );
  }

  if (output.kind === "damage_reflection") {
    output.percent = finiteNumber(status.percent, "Renvoi des dégâts reçus (%)");
    if (status.incomingKinds !== undefined) output.incomingKinds = stableIds(status.incomingKinds);
    if (status.contactDamage !== undefined) {
      output.contactDamage = finiteNumber(status.contactDamage, "Riposte de contact");
    }
    if (status.consumeOnContact === true) output.consumeOnContact = true;
  }

  if (output.kind === "triggered_buff") {
    const effects = buildHumanTacticalSkillEffectsV1(
      status.onEvent?.effects ?? status.onDamageDealt?.effects ?? [],
      {defaultDamageChannel}
    );
    if (status.onEvent != null) {
      output.onEvent = {event:requiredText(status.onEvent.event,"Déclencheur du buff"),effects};
    } else {
      output.onDamageDealt = {effects};
    }
  }

  if (output.kind === "immunity") {
    output.domains = stableIds(
      status.domains
    );
    if (status.intangible === true) output.intangible = true;
  }

  return output;
}

export function buildHumanTacticalSkillEffectsV1(
  effects,
  {
    defaultDamageChannel = null
  } = {}
) {
  if (!Array.isArray(effects)) {
    throw new TypeError(
      "Les effets tactiques doivent être une liste"
    );
  }

  const builtEffects = effects.map((effect) => {
    if (
      !effect ||
      typeof effect !== "object" ||
      Array.isArray(effect)
    ) {
      throw new TypeError(
        "Effet tactique invalide"
      );
    }

    const kind = requiredText(
      effect.kind,
      "Type d’effet tactique"
    );
    const targetScope = requiredText(
      effect.targetScope,
      "Cible d’effet tactique"
    );

    if (kind === "apply_marker" || kind === "consume_marker" || kind === "knockout" || kind === "force_reserve_switch" || kind === "ally_reserve_relay" || kind === "summon_entity") {
      return normalizeSkillEffectV1(effect);
    }

    if (kind === "scheduled_effect") {
      const delayMs =
        effect.trigger?.delayMs != null
          ? finiteNumber(
              effect.trigger.delayMs,
              "Délai de l’effet programmé"
            )
          : humanTacticalSecondsToMsV1(
              effect.delaySeconds
            );

      return normalizeSkillEffectV1({
        kind,
        targetScope,
        ...(effect.visualCue==="ground_mine"?{visualCue:"ground_mine"}:{}),
        trigger: {
          type: "after_ms",
          delayMs
        },
        effects:
          buildHumanTacticalSkillEffectsV1(
            effect.effects ?? [],
            {
              defaultDamageChannel
            }
          )
      });
    }

    if (kind === "persistent_zone") {
      const tickEffect =
        effect.tickEffect ?? {};

      const radiusGrowthSteps =
        finiteNumber(
          effect.radiusGrowthSteps ?? 0,
          "Croissance du rayon"
        );
      if (
        !Number.isInteger(radiusGrowthSteps) ||
        radiusGrowthSteps < 0
      ) {
        throw new RangeError(
          "Croissance du rayon doit être un entier positif ou nul"
        );
      }

      return normalizeSkillEffectV1({
        kind,
        targetScope,
        zoneId: requiredText(
          effect.zoneId,
          "ID de zone"
        ),
        radius: requiredText(
          effect.radius ?? "short",
          "Rayon initial"
        ),
        durationMs:
          effect.durationMs != null
            ? finiteNumber(
                effect.durationMs,
                "Durée de zone"
              )
            : humanTacticalSecondsToMsV1(
                effect.durationSeconds
              ),
        tickIntervalMs:
          effect.tickIntervalMs != null
            ? finiteNumber(
                effect.tickIntervalMs,
                "Intervalle de zone"
              )
            : humanTacticalSecondsToMsV1(
                effect.tickSeconds
              ),
        reactivation: requiredText(
          effect.reactivation ?? "refresh",
          "Réactivation de zone"
        ),
        maxActivations: positiveInteger(
          effect.maxActivations ?? 1,
          "Activations max de zone"
        ),
        radiusGrowthSteps,
        ...(effect.trailIndex != null || effect.trailCount != null ? {
          trailIndex:positiveInteger(effect.trailIndex,"Position de la zone sur le trajet"),
          trailCount:positiveInteger(effect.trailCount,"Nombre total de zones sur le trajet")
        } : {}),
        ...(effect.damageTrigger !== undefined ? {damageTrigger:effect.damageTrigger} : {}),
        ...(effect.persistAfterRecall === true ? {persistAfterRecall:true} : {}),
        ...(tickEffect.kind === "apply_status"
          ? {statusBehavior:effect.statusBehavior ?? "while_inside"} : {}),
        tickEffect: tickEffect.kind === "apply_status"
          ? {kind:"apply_status",targetScope,
              status:humanTacticalStatusToContractV1(tickEffect.status,
                {defaultDamageChannel})}
          : tickEffect.kind === "apply_marker"
            ? normalizeSkillEffectV1({...tickEffect,targetScope})
            : {kind:"damage",targetScope:tickEffect.targetScope ?? targetScope,
                amount:finiteNumber(tickEffect.amount ?? effect.tickDamage ?? 0,
                  "Dégâts par tick de zone"),
                channel:optionalText(tickEffect.channel ?? effect.channel)}
      });
    }

    if (kind === "apply_status") {
      return normalizeSkillEffectV1({
        kind,
        targetScope,
        status:
          humanTacticalStatusToContractV1(
            effect.status,
            {
              defaultDamageChannel
            }
          )
      });
    }

    if (
      kind === "cleanse" ||
      kind === "dispel"
    ) {
      return normalizeSkillEffectV1({
        kind,
        targetScope,
        statusTags: stableIds(effect.statusTags),
        ...(kind === "cleanse" ? {slowOnly:effect.slowOnly===true}: {})
      });
    }

    if (kind === "life_steal") {
      return normalizeSkillEffectV1({
        kind, targetScope,
        percent: finiteNumber(effect.percent, "Drain de vie (%)"),
        ...(effect.maxHeal === undefined || effect.maxHeal === "" || effect.maxHeal === null
          ? {} : {maxHeal: finiteNumber(effect.maxHeal, "Plafond du drain")})
      });
    }

    if (kind === "damage") {
      return normalizeSkillEffectV1({
        kind,
        targetScope,
        amount: finiteNumber(
          effect.amount,
          "Dégâts tactiques"
        ),
        channel:
          optionalText(effect.channel),
        ...(effect.ignoreResistancePct === undefined ? {} : {
          ignoreResistancePct: finiteNumber(
            effect.ignoreResistancePct,
            "Résistance ignorée (%)"
          )
        }),
        ...(effect.ignoreDamageReductionPct === undefined ? {} : {
          ignoreDamageReductionPct: finiteNumber(
            effect.ignoreDamageReductionPct,
            "Défense ignorée (%)"
          )
        })
      });
    }

    return normalizeSkillEffectV1({
      kind,
      targetScope,
      amount: finiteNumber(
        effect.amount,
        "Valeur d’effet tactique"
      )
    });
  });
  // Preserve one optional canonical condition on every immediate effect.
  const conditionedEffects = builtEffects.map((built,index)=>
    effects[index].condition
      ? normalizeSkillEffectV1({...built,condition:effects[index].condition})
      : built);
  // The combat status runtime owns active statuses by ID.
  // Never silently replace another effect of the same authored skill.
  const statusIds = new Set();
  for (const effect of conditionedEffects) {
    if (effect.kind !== "apply_status") continue;
    const id = effect.status.id;
    if (statusIds.has(id)) {
      throw new RangeError(
        "Deux effets de statut utilisent le même identifiant « " +
          id +
          " ». Choisis un ID différent pour chaque effet."
      );
    }
    statusIds.add(id);
  }
  return conditionedEffects;
}


const CAPTURE_EDITOR_COMPAT_DISTANCES_V1 =
  Object.freeze([
    "short",
    "medium",
    "long"
  ]);

const TARGET_RELATION_ORDER_V1 =
  Object.freeze([
    "enemy",
    "ally",
    "self"
  ]);

function addTargetRelationsV1(target, relations) {
  for (const relation of relations) {
    target.add(relation);
  }
}

function targetRelationsForTargetScopedEffectV1(effect) {
  switch (effect.kind) {
    case "damage":
    case "energy_drain":
    case "dispel":
      return ["enemy"];

    case "heal":
    case "energy_restore":
    case "cleanse":
      return ["ally", "self"];

    // Consuming markers does not decide whether the target is hostile.
    // A companion heal or damage effect owns that relation. When marker
    // consumption is the only targeted effect, the existing form fallback
    // in humanSkillTargetRelationsFromTacticalEffectsV1 still applies.
    case "consume_marker":
      return [];

    case "force_reserve_switch":
      return ["enemy"];
    case "ally_reserve_relay":
      return ["ally"];

    case "apply_status": {
      const polarity =
        effect.status?.polarity ?? "neutral";
      if (polarity === "detrimental") {
        return ["enemy"];
      }
      if (polarity === "beneficial") {
        return ["ally", "self"];
      }
      return ["enemy", "ally", "self"];
    }

    default:
      return ["enemy"];
  }
}

export function humanSkillTargetRelationsFromTacticalEffectsV1(
  effects,
  {
    form = null
  } = {}
) {
  if (!Array.isArray(effects)) {
    throw new TypeError(
      "Les effets tactiques doivent être une liste"
    );
  }

  const relations = new Set();

  for (const effect of effects) {
    switch (effect.targetScope) {
      case "self":
        relations.add("self");
        break;

      case "all_enemy_reserves":
      case "all_enemies":
        relations.add("enemy");
        break;

      case "all_ally_reserves":
      case "all_allies":
        addTargetRelationsV1(
          relations,
          ["ally", "self"]
        );
        break;

      case "all_except_self":
        addTargetRelationsV1(
          relations,
          ["enemy", "ally"]
        );
        break;

      case "target":
        addTargetRelationsV1(
          relations,
          targetRelationsForTargetScopedEffectV1(
            effect
          )
        );
        break;

      default:
        throw new RangeError(
          "Cible d’effet tactique inconnue : " +
            effect.targetScope
        );
    }
  }

  if (relations.size === 0) {
    relations.add(
      form === "self"
        ? "self"
        : "enemy"
    );
  }

  return TARGET_RELATION_ORDER_V1.filter(
    (relation) => relations.has(relation)
  );
}

function finiteNumber(value, field) {
  const number = Number(value);
  if (!Number.isFinite(number)) {
    throw new TypeError(field + " doit être un nombre");
  }
  return number;
}

function positiveInteger(value, field) {
  const number = finiteNumber(value, field);
  if (!Number.isInteger(number) || number < 1) {
    throw new RangeError(field + " doit être un entier supérieur ou égal à 1");
  }
  return number;
}

function stableIds(values) {
  if (!Array.isArray(values)) {
    return [];
  }
  return values
    .map((value) => optionalText(value))
    .filter((value) => value !== null);
}


function activationRequirementTypeMetaV1(type) {
  switch (type) {
    case "combat_elapsed_ms":
      return Object.freeze({
        label: "Temps de combat écoulé",
        unit: "secondes",
        step: 0.1,
        max: null
      });
    case "damage_dealt":
      return Object.freeze({
        label: "Dégâts infligés",
        unit: "dégâts",
        step: 1,
        max: null
      });
    case "damage_taken":
      return Object.freeze({
        label: "Dégâts subis",
        unit: "dégâts",
        step: 1,
        max: null
      });
    case "hp_at_or_below_pct":
      return Object.freeze({
        label: "PV ≤",
        unit: "% PV max",
        step: 1,
        max: 100
      });
    case "allies_defeated":
      return Object.freeze({
        label: "Alliés KO",
        unit: "allié(s)",
        step: 1,
        max: null
      });
    case "enemies_defeated":
      return Object.freeze({
        label: "Ennemis KO",
        unit: "ennemi(s)",
        step: 1,
        max: null
      });
    case "kills_by_self":
      return Object.freeze({
        label: "KO réalisés par le lanceur",
        unit: "KO",
        step: 1,
        max: null
      });
    default:
      throw new RangeError(
        "Type de condition d’activation inconnu : " +
          type
      );
  }
}

export function humanSkillActivationThresholdToContractV1(
  type,
  value
) {
  if (
    !SKILL_ACTIVATION_REQUIREMENT_TYPES.includes(type)
  ) {
    throw new RangeError(
      "Type de condition d’activation inconnu : " +
        type
    );
  }

  const number = finiteNumber(
    value,
    "Seuil d’activation"
  );
  if (number < 0) {
    throw new RangeError(
      "Seuil d’activation doit être positif ou nul"
    );
  }

  if (
    type === "hp_at_or_below_pct" &&
    number > 100
  ) {
    throw new RangeError(
      "Le seuil de PV doit être compris entre 0 et 100 %"
    );
  }

  return type === "combat_elapsed_ms"
    ? number * 1000
    : number;
}

export function humanSkillActivationThresholdFromContractV1(
  type,
  threshold
) {
  if (
    !SKILL_ACTIVATION_REQUIREMENT_TYPES.includes(type)
  ) {
    throw new RangeError(
      "Type de condition d’activation inconnu : " +
        type
    );
  }

  const number = finiteNumber(
    threshold,
    "Seuil d’activation"
  );

  return type === "combat_elapsed_ms"
    ? number / 1000
    : number;
}

export function buildHumanSkillActivationRequirementsV1({
  enabled,
  mode = "all",
  conditions = []
}) {
  if (enabled !== true) {
    return {
      mode: "all",
      conditions: []
    };
  }

  if (
    !SKILL_ACTIVATION_REQUIREMENT_MODES.includes(mode)
  ) {
    throw new RangeError(
      "Mode de conditions d’activation inconnu"
    );
  }

  if (
    !Array.isArray(conditions) ||
    conditions.length === 0
  ) {
    throw new RangeError(
      "Ajoute au moins une condition d’activation"
    );
  }

  return {
    mode,
    conditions: conditions.map(
      (condition) => ({
        type: requiredText(
          condition.type,
          "Type de condition"
        ),
        threshold:
          humanSkillActivationThresholdToContractV1(
            condition.type,
            condition.value
          )
      })
    )
  };
}

export function buildHumanCreatureStatValuesV1({
  creatureId,
  values,
  registry
}) {
  return normalizeCaptureCreatureStatValuesV1(
    {
      schema: "capture-creature-stat-values-v1",
      creatureId: requiredText(
        creatureId,
        "ID créature"
      ),
      values: values ?? {}
    },
    registry
  );
}

export function buildHumanStatRegistryV1({
  definitions
}) {
  return normalizeCaptureStatRegistryV1({
    schema: "capture-stat-registry-v1",
    stats: Array.isArray(definitions)
      ? definitions
      : []
  });
}

export function addHumanCustomStatDefinitionV1({
  registry,
  definition
}) {
  const current =
    normalizeCaptureStatRegistryV1(registry);

  return buildHumanStatRegistryV1({
    definitions: [
      ...current.stats,
      definition
    ]
  });
}

export function buildHumanEvolutionV1({
  enabled,
  targetId,
  level
}) {
  if (enabled !== true) {
    return null;
  }

  return Object.freeze({
    condition: "level",
    level: positiveInteger(
      level,
      "Niveau d’évolution"
    ),
    targetId: requiredText(
      targetId,
      "Créature cible de l’évolution"
    )
  });
}

export function buildHumanProgressionRulesV1({
  maxActiveSkills,
  slotUnlockSchedule
}) {
  const rules =
    normalizeCaptureProgressionRulesV1({
      schema: "capture-progression-rules-v1",
      maxActiveSkills: positiveInteger(
        maxActiveSkills,
        "Maximum de capacités actives"
      ),
      slotUnlockSchedule:
        Array.isArray(slotUnlockSchedule)
          ? slotUnlockSchedule
          : []
    });

  if (rules.maxActiveSkills > 5) {
    throw new RangeError(
      "Le loadout Capture accepte au maximum 4 capacités standards et 1 ultime"
    );
  }

  return rules;
}

export function humanLoadoutAvailabilityV1({
  progressionRules,
  creatureLevel
}) {
  const rules =
    normalizeCaptureProgressionRulesV1(
      progressionRules
    );
  const unlocked =
    captureActiveSkillSlotsForLevelV1(
      rules,
      positiveInteger(
        creatureLevel,
        "Niveau créature"
      )
    );

  return Object.freeze(
    [0, 1, 2, 3].map(
      (index) =>
        index < Math.min(4, unlocked)
    )
  );
}

export function validateHumanLoadoutProgressionV1({
  loadout,
  progressionRules,
  creatureLevel,
  skillDrafts = []
}) {
  if (
    !loadout ||
    !Array.isArray(loadout.slots)
  ) {
    throw new TypeError(
      "Loadout Capture invalide"
    );
  }

  humanLoadoutAvailabilityV1({
    progressionRules,
    creatureLevel: positiveInteger(
      creatureLevel,
      "Niveau créature"
    )
  });

  validateCaptureLoadoutSkillSlotsV1({
    loadout,
    skillDrafts
  });

  return loadout;
}

function legacySourceStatsV1(previousDraft) {
  const source =
    previousDraft?.sourceStats;

  if (
    source &&
    typeof source === "object"
  ) {
    return {
      force: Number(source.force) || 0,
      agility: Number(source.agility) || 0,
      intelligence:
        Number(source.intelligence) || 0,
      spirit: Number(source.spirit) || 0,
      endurance: Number(source.endurance) || 0,
      initiative:
        Number(source.initiative) || 0
    };
  }

  return {
    force: 0,
    agility: 0,
    intelligence: 0,
    spirit: 0,
    endurance: 0,
    initiative: 0
  };
}

function resistanceEntries(raw) {
  if (Array.isArray(raw)) {
    return raw;
  }
  if (!raw || typeof raw !== "object") {
    return [];
  }

  return Object.entries(raw)
    .filter(([, value]) => value !== "" && value != null)
    .map(([element, value]) => ({
      kind: element.includes(":") ? element : "element:" + element,
      value: finiteNumber(value, "Résistance " + element)
    }));
}

function audioSlots(raw) {
  if (!raw || typeof raw !== "object") {
    return {};
  }

  const output = {};
  for (const role of ["attack", "hit", "ko", "movement", "dodge", "defense"]) {
    const entry = raw[role];
    if (entry == null || entry === "") {
      continue;
    }

    if (typeof entry === "string") {
      output[role] = {
        assetId: requiredText(entry, "Son " + role)
      };
      continue;
    }

    output[role] = {
      assetId: requiredText(
        entry.assetId,
        "Son " + role
      ),
      ...(entry.volume == null
        ? {}
        : { volume: finiteNumber(entry.volume, "Volume " + role) }),
      ...(role==="movement"&&entry.mode!=null?{mode:requiredText(entry.mode,"Mode déplacement")}:{}),
      ...(role==="movement"&&entry.repeatIntervalMs!=null
        ? {repeatIntervalMs:finiteNumber(entry.repeatIntervalMs,"Intervalle déplacement")}
        : {})
    };
  }

  return output;
}

function visualSlot(assetId, {
  attachment,
  trigger,
  anchor = null,
  layerByView = null,
  displayScale = 1,
  displayScaleX = 1,
  displayScaleY = 1,
  offsetX = 0,
  offsetY = 0,
  offsetMode = null,
  opponentOffsetX = null,
  opponentOffsetY = null,
  durationMs = null,
  playbackMode = "once",
  opacity = 1,
  recolor = null
}) {
  const id = optionalText(assetId);
  if (id === null) {
    return null;
  }

  const normalizedScale = finiteNumber(
    displayScale,
    "Scale FX"
  );
  if (
    normalizedScale < 0.25 ||
    normalizedScale > 8
  ) {
    throw new RangeError(
      "Scale FX doit être compris entre 0.25 et 8"
    );
  }

  const normalizedScaleX = finiteNumber(
    displayScaleX,
    "Scale horizontal FX"
  );
  const normalizedScaleY = finiteNumber(
    displayScaleY,
    "Scale vertical FX"
  );
  for (const [label, value] of [
    ["horizontal", normalizedScaleX],
    ["vertical", normalizedScaleY]
  ]) {
    if (value < 0.25 || value > 8) {
      throw new RangeError(
        `Scale ${label} FX doit être compris entre 0.25 et 8`
      );
    }
  }

  const normalizedOffsetX =
    finiteNumber(
      offsetX,
      "Décalage horizontal FX"
    );
  const normalizedOffsetY =
    finiteNumber(
      offsetY,
      "Décalage vertical FX"
    );

  let sideOffset = {};
  if (offsetMode != null && offsetMode !== "") {
    if (
      !["same", "mirror_x", "custom"].includes(
        offsetMode
      )
    ) {
      throw new RangeError(
        "Mode de décalage visuel invalide: " +
          offsetMode
      );
    }
    sideOffset = {
      offsetMode
    };
    if (offsetMode === "custom") {
      sideOffset.opponentOffsetX =
        finiteNumber(
          opponentOffsetX,
          "Décalage horizontal adversaire"
        );
      sideOffset.opponentOffsetY =
        finiteNumber(
          opponentOffsetY,
          "Décalage vertical adversaire"
        );
    }
  }

  return {
    assetId: id,
    attachment,
    trigger,
    anchor,
    displayScale: normalizedScale,
    displayScaleX: normalizedScaleX,
    displayScaleY: normalizedScaleY,
    layerByView: {
      player:
        layerByView?.player ?? "front",
      opponent:
        layerByView?.opponent ?? "front"
    },
    playbackMode,
    ...(durationMs == null ? {} : { durationMs }),
    offsetX: normalizedOffsetX,
    offsetY: normalizedOffsetY,
    ...sideOffset,
    rotationDeg: 0,
    ...(recolor == null ? {} : {recolor}),
    opacity: (() => {
      const amount = finiteNumber(opacity, "Opacité FX");
      if (amount < 0 || amount > 1) {
        throw new RangeError("Opacité FX doit être entre 0 et 1");
      }
      return amount;
    })()
  };
}

function audioSkillSlot(
  assetId,
  { loop = false } = {}
) {
  const id = optionalText(assetId);
  return id === null
    ? null
    : {
        assetId: id,
        volume: 1,
        loop: loop === true
      };
}

function presentationFeedbackFromFieldsV1(
  presentation
) {
  const shakeSequence = Array.isArray(presentation.impactShakeSequence)
    ? presentation.impactShakeSequence
    : [];
  const glowStrength = Math.max(
    0,
    Math.min(
      1,
      Number(
        presentation.fxGlowStrength
      ) || 0
    )
  );
  const flashOpacity = Math.max(
    0,
    Math.min(
      1,
      Number(
        presentation.impactFlashOpacity
      ) || 0
    )
  );
  const shakeAmplitude = Math.max(
    0,
    Number(
      presentation.impactShakeAmplitudePx
    ) || 0
  );

  function boundedParticleCount(
    value,
    maximum,
    field
  ) {
    const number = Number(value) || 0;
    if (
      !Number.isInteger(number) ||
      number < 0 ||
      number > maximum
    ) {
      throw new RangeError(
        field +
          " doit être un entier entre 0 et " +
          maximum
      );
    }
    return number;
  }

  const trailCount =
    boundedParticleCount(
      presentation.projectileTrailCount,
      10,
      "Particules de traînée"
    );
  const burstCount =
    boundedParticleCount(
      presentation.impactBurstCount,
      18,
      "Particules d’impact"
    );
  const castBurstCount =
    boundedParticleCount(
      presentation.castBurstCount,
      12,
      "Particules de Cast"
    );
  const smokeCount =
    boundedParticleCount(
      presentation.aftermathSmokeCount,
      8,
      "Volutes de fumée"
    );

  if (
    glowStrength <= 0 &&
    flashOpacity <= 0 &&
    shakeAmplitude <= 0 &&
    shakeSequence.length === 0 &&
    castBurstCount <= 0 &&
    trailCount <= 0 &&
    burstCount <= 0 &&
    smokeCount <= 0
  ) {
    return null;
  }

  const feedback = {};

  if (glowStrength > 0) {
    feedback.glow = {
      color:
        String(
          presentation.fxGlowColor ??
            "#ffffff"
        ),
      strength: glowStrength,
      radiusPx: Math.max(
        1,
        finiteNumber(
          presentation.fxGlowRadiusPx ?? 16,
          "Rayon glow FX"
        )
      )
    };
  }

  if (flashOpacity > 0) {
    feedback.impactFlash = {
      color:
        String(
          presentation.impactFlashColor ??
            "#ffffff"
        ),
      opacity: flashOpacity,
      durationMs: Math.max(
        1,
        finiteNumber(
          presentation.impactFlashDurationMs ??
            120,
          "Durée flash impact"
        )
      ),
      scale: Math.max(
        0.1,
        finiteNumber(
          presentation.impactFlashScale ??
            1.5,
          "Scale flash impact"
        )
      )
    };
  }

  if (shakeAmplitude > 0 || shakeSequence.length > 0) {
    feedback.cameraShake = {
      // An authored sequence supersedes the old simple shake while
      // retaining the original scalar fields for old exports.
      amplitudePx: shakeSequence.length ? Number(shakeSequence[0].amplitudePx) : shakeAmplitude,
      durationMs: shakeSequence.length
        ? Number(shakeSequence[0].durationMs)
        : Math.max(
            1,
            finiteNumber(
              presentation.impactShakeDurationMs ?? 140,
              "Durée shake impact"
            )
          ),
      ...(shakeSequence.length ? { sequence: shakeSequence.map((pulse) => ({
        pauseMs: Number(pulse.pauseMs),
        amplitudePx: Number(pulse.amplitudePx),
        durationMs: Number(pulse.durationMs)
      })) } : {}),
      ...(["during","after"].includes(presentation.impactVisualTiming)
        ? { impactVisualTiming: presentation.impactVisualTiming } : {})
    };
  }

  if (castBurstCount > 0) {
    feedback.castBurst = {
      color:
        String(
          presentation.castBurstColor ??
            presentation.fxGlowColor ??
            "#ffffff"
        ),
      count: castBurstCount,
      spreadPx: Math.max(
        1,
        finiteNumber(
          presentation.castBurstSpreadPx,
          "Dispersion particules Cast"
        )
      ),
      sizePx: Math.max(
        1,
        finiteNumber(
          presentation.castBurstSizePx,
          "Taille particule Cast"
        )
      ),
      risePx: Math.max(
        1,
        finiteNumber(
          presentation.castBurstRisePx,
          "Montée particules Cast"
        )
      ),
      durationMs: Math.max(
        1,
        finiteNumber(
          presentation.castBurstDurationMs,
          "Durée particules Cast"
        )
      ),
      opacity: Math.max(
        0,
        Math.min(
          1,
          finiteNumber(
            presentation.castBurstOpacity,
            "Opacité particules Cast"
          )
        )
      )
    };
  }

  if (trailCount > 0) {
    feedback.projectileTrail = {
      color:
        String(
          presentation.projectileTrailColor ??
            presentation.fxGlowColor ??
            "#ffffff"
        ),
      count: trailCount,
      lengthPx: Math.max(
        1,
        finiteNumber(
          presentation.projectileTrailLengthPx,
          "Longueur traînée"
        )
      ),
      sizePx: Math.max(
        1,
        finiteNumber(
          presentation.projectileTrailSizePx,
          "Taille particule traînée"
        )
      ),
      opacity: Math.max(
        0,
        Math.min(
          1,
          finiteNumber(
            presentation.projectileTrailOpacity,
            "Opacité traînée"
          )
        )
      ),
      anchorX: Math.max(
        0,
        Math.min(
          1,
          finiteNumber(
            presentation.projectileTrailAnchorX ?? 0.5,
            "Ancrage horizontal traînée"
          )
        )
      ),
      anchorY: Math.max(
        0,
        Math.min(
          1,
          finiteNumber(
            presentation.projectileTrailAnchorY ?? 0.5,
            "Ancrage vertical traînée"
          )
        )
      )
    };
  }

  if (burstCount > 0) {
    feedback.impactBurst = {
      color:
        String(
          presentation.impactBurstColor ??
            presentation.impactFlashColor ??
            presentation.fxGlowColor ??
            "#ffffff"
        ),
      count: burstCount,
      spreadPx: Math.max(
        1,
        finiteNumber(
          presentation.impactBurstSpreadPx,
          "Dispersion particules impact"
        )
      ),
      sizePx: Math.max(
        1,
        finiteNumber(
          presentation.impactBurstSizePx,
          "Taille particule impact"
        )
      ),
      durationMs: Math.max(
        1,
        finiteNumber(
          presentation.impactBurstDurationMs,
          "Durée particules impact"
        )
      ),
      opacity: Math.max(
        0,
        Math.min(
          1,
          finiteNumber(
            presentation.impactBurstOpacity,
            "Opacité particules impact"
          )
        )
      )
    };
  }

  if (smokeCount > 0) {
    feedback.aftermathSmoke = {
      color:
        String(
          presentation.aftermathSmokeColor ??
            "#594943"
        ),
      count: smokeCount,
      spreadPx: Math.max(
        1,
        finiteNumber(
          presentation.aftermathSmokeSpreadPx,
          "Dispersion fumée"
        )
      ),
      sizePx: Math.max(
        1,
        finiteNumber(
          presentation.aftermathSmokeSizePx,
          "Taille fumée"
        )
      ),
      risePx: Math.max(
        1,
        finiteNumber(
          presentation.aftermathSmokeRisePx,
          "Montée fumée"
        )
      ),
      durationMs: Math.max(
        1,
        finiteNumber(
          presentation.aftermathSmokeDurationMs,
          "Durée fumée"
        )
      ),
      opacity: Math.max(
        0,
        Math.min(
          1,
          finiteNumber(
            presentation.aftermathSmokeOpacity,
            "Opacité fumée"
          )
        )
      )
    };
  }

  return feedback;
}

function presentationForSkill(fields) {
  const presentation = fields.presentation ?? {};
  const iconAssetId = optionalText(
    presentation.iconAssetId
  );
  const socketId = optionalText(
    presentation.socketId
  );
  const statusVisuals =
    presentation.statusVisuals &&
    typeof presentation.statusVisuals === "object"
      ? presentation.statusVisuals
      : {};
  const hasStatusVisuals =
    Object.keys(statusVisuals).length > 0;
  const feedback =
    presentationFeedbackFromFieldsV1(
      presentation
    );
  const hasFeedback =
    feedback !== null;

  const cast = visualSlot(
    presentation.castAssetId,
    {
      attachment: "source",
      trigger: "preparation-start",
      anchor: socketId,
      displayScale:
        presentation.castDisplayScale ?? 1,
      layerByView: {
        player:
          presentation.castLayerPlayer ??
          "front",
        opponent:
          presentation.castLayerOpponent ??
          "front"
      },
      ...skillSpriteControlsFromFieldsV1(presentation, "cast")
    }
  );
  const beamStart = visualSlot(
    presentation.beamStartAssetId,
    {
      attachment: "source",
      trigger: "travel-start",
      anchor: socketId,
      displayScale: presentation.beamStartDisplayScale ?? 1,
      playbackMode: "loop",
      layerByView: {
        player: "front",
        opponent: "front"
      }
    }
  );
  const travel = visualSlot(
    presentation.travelAssetId,
    {
      attachment: "trajectory",
      trigger: "travel-start",
      anchor: socketId,
      displayScale:
        presentation.travelDisplayScale ?? 1,
      opacity: skillSpriteOpacityPercentToUnitV1(presentation.travelOpacityPct ?? 100),
      playbackMode:
        presentation.travelPlaybackMode ?? "stretch",
      layerByView: {
        player:
          presentation.travelLayerPlayer ??
          "front",
        opponent:
          presentation.travelLayerOpponent ??
          "front"
      }
    }
  );
  if (travel !== null) {
    const recolor = skillSpriteRecolorFromFieldsV1(
      presentation.travelHueDeg ?? 0, presentation.travelSaturationPct ?? 100
    );
    if (recolor !== null) travel.recolor = recolor;
    const speed = finiteNumber(presentation.travelFrameSpeedMultiplier ?? 1, "Vitesse de boucle du projectile");
    const depth = finiteNumber(presentation.travelPerspectiveAmount ?? 0, "Perspective du projectile");
    if (speed < 0.25 || speed > 4) throw new RangeError("Vitesse de boucle : de 0.25 à 4");
    if (depth < 0 || depth > 0.5) throw new RangeError("Perspective : de 0 à 0.5");
    if (speed !== 1) travel.frameSpeedMultiplier = speed;
    if (depth !== 0) travel.perspectiveAmount = depth;
    const far = finiteNumber(presentation.travelFarScaleRatio ?? 1, "Taille distante du projectile");
    if (far < 0.15 || far > 1) throw new RangeError("Taille distante : de 0.15 à 1");
    if (far !== 1) travel.farScaleRatio = far;
    const arrival = presentation.travelArrivalLayer ?? "same";
    if (!["same","front","behind"].includes(arrival)) {
      throw new RangeError("Calque d’arrivée du projectile invalide");
    }
    if (arrival !== "same") travel.arrivalLayer = arrival;
  }
  if (travel !== null && presentation.travelTrajectoryMode === "under_target") {
    travel.trajectoryMode="under_target";
    travel.groundMotion=presentation.groundMotion??"fixed";
    travel.groundOffsetXPx=finiteNumber(presentation.groundOffsetXPx??0,"Décalage sol X");
    travel.groundOffsetYPx=finiteNumber(presentation.groundOffsetYPx??0,"Décalage sol Y");
    travel.groundRisePx=finiteNumber(presentation.groundRisePx??80,"Montée visuelle");
  }
  if (travel !== null && presentation.travelTrajectoryMode === "skyfall") {
    travel.trajectoryMode = "skyfall";
    travel.fallHeightPx = finiteNumber(
      presentation.fallHeightPx ?? 400, "Hauteur de chute du projectile"
    );
    travel.fallOffsetXPx = finiteNumber(
      presentation.fallOffsetXPx ?? 0, "Décalage du projectile tombant"
    );
  }
  const impact = visualSlot(
    presentation.impactAssetId,
    {
      attachment: "fixed-target",
      trigger: "impact",
      anchor: null,
      displayScale:
        presentation.impactDisplayScale ?? 1,
      durationMs: presentation.impactDurationMs == null || presentation.impactDurationMs === 0
        ? null : finiteNumber(presentation.impactDurationMs, "Durée visuelle de l’impact"),
      playbackMode: presentation.impactDurationMs > 0 ? "stretch" : "once",
      offsetX: presentation.impactOffsetX ?? 0,
      offsetY: presentation.impactOffsetY ?? 0,
      ...skillSpriteControlsFromFieldsV1(presentation, "impact")
    }
  );
  const persistentZone = visualSlot(
    presentation.zoneAssetId,
    {
      attachment: presentation.zoneAttachment ?? "source",
      trigger: "impact",
      anchor: null,
      displayScale:
        presentation.zoneDisplayScale ?? 1,
      displayScaleX:
        presentation.zoneDisplayScaleX ?? 1,
      displayScaleY:
        presentation.zoneDisplayScaleY ?? 1,
      offsetX:
        presentation.zoneOffsetX ?? 0,
      offsetY:
        presentation.zoneOffsetY ?? 0,
      layerByView: {
        player: "behind",
        opponent: "behind"
      },
      ...skillSpriteControlsFromFieldsV1(presentation, "zone")
    }
  );

  const castAudio = audioSkillSlot(
    presentation.castAudioAssetId
  );
  const travelAudio = audioSkillSlot(
    presentation.travelAudioAssetId,
    { loop: true }
  );
  const impactAudio = audioSkillSlot(
    presentation.impactAudioAssetId
  );
  const auraAudio = audioSkillSlot(
    presentation.zoneAudioAssetId,
    { loop: true }
  );

  const burrowTerrain = fields.approachMode === "burrow"
    ? burrowBindingFromFieldsV1(presentation)
    : null;
  const hasVisual =
    iconAssetId !== null ||
    cast !== null ||
    beamStart !== null ||
    travel !== null ||
    impact !== null ||
    persistentZone !== null ||
    burrowTerrain !== null;
  const hasAudio =
    castAudio !== null ||
    travelAudio !== null ||
    impactAudio !== null ||
    auraAudio !== null;

  if (
    !hasVisual &&
    !hasAudio &&
    !hasStatusVisuals &&
    !hasFeedback
  ) {
    return null;
  }

  const visual = {};
  if (iconAssetId !== null) {
    visual.icon = { assetId: iconAssetId };
  }
  if (cast !== null) {
    visual.cast = cast;
  }
  if (beamStart !== null) {
    visual.beamStart = beamStart;
  }
  if (travel !== null) {
    visual.travel = travel;
  }
  if (impact !== null) {
    visual.impact = impact;
  }
  if (persistentZone !== null) {
    visual.aura = persistentZone;
  }
  if (burrowTerrain !== null) {
    visual.burrowTerrain = burrowTerrain;
  }

  const audio = {};
  if (castAudio !== null) {
    audio.cast = castAudio;
  }
  if (travelAudio !== null) {
    audio.travel = travelAudio;
  }
  if (impactAudio !== null) {
    audio.impact = impactAudio;
  }
  if (auraAudio !== null) {
    audio.aura = auraAudio;
  }

  const baseVersion =
    (travel?.farScaleRatio != null || travel?.arrivalLayer != null)
        ? 12
        : (travel?.frameSpeedMultiplier != null || travel?.perspectiveAmount != null)
          ? 11
        : ["skyfall","under_target"].includes(travel?.trajectoryMode)
          ? 10
        : (
        [cast, impact, persistentZone].some(
          (slot) =>
            slot?.offsetMode != null
        ) ||
        Object.values(statusVisuals).some(
          (status) =>
            status?.sprite?.offsetMode != null
        )
      )
        ? 9
        : feedback?.projectileTrail
          ? 8
          : feedback?.castBurst
            ? 7
            : feedback?.aftermathSmoke
              ? 6
              : feedback?.impactBurst
                ? 5
                : hasFeedback
                  ? 4
                  : hasStatusVisuals
                    ? 3
                    : 2;

  const underlyingVersion = travel?.groundMotion != null
    ? 14 : burrowTerrain !== null ? 13 : baseVersion;
  const recolored = [cast,travel,impact,persistentZone].some(
    (sprite) => sprite?.recolor != null
  );
  return {
    id:
      "skill:" +
      requiredText(
        fields.id,
        "ID capacité"
      ),
    version: recolored ? 15 : underlyingVersion,
    ...(recolored ? {recolorBaseVersion:underlyingVersion} : {}),
    ...(burrowTerrain !== null ? {baseVersion} : {}),
    ...(travel?.groundMotion != null ? {sourceVersion:burrowTerrain!==null?13:baseVersion} : {}),
    subjectType: "skill",
    subjectId: requiredText(
      fields.id,
      "ID capacité"
    ),
    visual,
    audio,
    ...(hasFeedback
      ? {
          statusVisuals,
          feedback
        }
      : hasStatusVisuals
        ? { statusVisuals }
        : {})
  };
}

export function normalizedSocketPointV2({
  clientX,
  clientY,
  rect
}) {
  if (
    !rect ||
    !Number.isFinite(rect.left) ||
    !Number.isFinite(rect.top) ||
    !Number.isFinite(rect.width) ||
    !Number.isFinite(rect.height) ||
    rect.width <= 0 ||
    rect.height <= 0
  ) {
    throw new TypeError("rect doit décrire une surface valide");
  }

  return Object.freeze({
    x: clamp01((clientX - rect.left) / rect.width),
    y: clamp01((clientY - rect.top) / rect.height)
  });
}

export function buildHumanCreatureDraftV2(fields) {
  if (!fields || typeof fields !== "object") {
    throw new TypeError("Données créature invalides");
  }

  const id = requiredText(fields.id, "ID créature");
  const visual = fields.visual ?? {};
  const frontAssetId = optionalText(
    visual.frontAssetId
  );
  const backAssetId = optionalText(
    visual.backAssetId
  );
  const iconAssetId = optionalText(
    visual.iconAssetId
  );
  const sockets = Array.isArray(fields.sockets)
    ? fields.sockets
    : [];

  let presentation = null;

  if (frontAssetId !== null) {
    const presentationVisual = {
      front: { assetId: frontAssetId }
    };

    if (backAssetId !== null) {
      presentationVisual.back = {
        assetId: backAssetId
      };
    }

    if (iconAssetId !== null) {
      presentationVisual.icon = {
        assetId: iconAssetId
      };
    }

    presentation = {
      id: "creature:" + id,
      version: 1,
      subjectType: "creature",
      subjectId: id,
      profileId: requiredText(
        fields.profileId,
        "Style de position"
      ),
      visual: presentationVisual,
      sockets,
      audio: audioSlots(fields.audio)
    };
  }

  return normalizeCaptureCreatureEditorDraftV2({
    schema: "capture-creature-editor-draft-v2",
    id,
    displayName: requiredText(
      fields.displayName,
      "Nom créature"
    ),
    description: optionalText(fields.description),
    level: positiveInteger(fields.level, "Niveau"),
    sourceStats: {
      force: finiteNumber(fields.sourceStats?.force, "Force"),
      agility: finiteNumber(fields.sourceStats?.agility, "Agilité"),
      intelligence: finiteNumber(
        fields.sourceStats?.intelligence,
        "Intelligence"
      ),
      spirit: finiteNumber(fields.sourceStats?.spirit, "Esprit"),
      endurance: finiteNumber(
        fields.sourceStats?.endurance,
        "Endurance"
      ),
      initiative: finiteNumber(
        fields.sourceStats?.initiative,
        "Initiative"
      )
    },
    elements: stableIds(fields.elements),
    resistances: resistanceEntries(fields.resistances),
    capture: {
      capturable: fields.capture?.capturable === true,
      captureRate: finiteNumber(
        fields.capture?.captureRate,
        "Taux de capture"
      ),
      spawnChance: finiteNumber(fields.capture?.spawnChance??100,"Ancien taux d'apparition"),
      rarity: fields.capture?.rarity??"rare",
      spawnTags: stableIds(fields.capture?.spawnTags),
      evolution: fields.capture?.evolution ?? null
    },
    combat: {
      maxHp: finiteNumber(fields.combat?.maxHp, "PV max"),
      maxEnergy: finiteNumber(
        fields.combat?.maxEnergy,
        "Énergie max"
      ),
      initialEnergy: finiteNumber(
        fields.combat?.initialEnergy,
        "Énergie initiale"
      ),
      energyChargeAmount: finiteNumber(
        fields.combat?.energyChargeAmount,
        "Énergie récupérée"
      ),
      energyChargeIntervalMs: finiteNumber(
        fields.combat?.energyChargeIntervalMs,
        "Intervalle de récupération"
      ),
      movementEnergyPerStep: finiteNumber(
        fields.combat?.movementEnergyPerStep,
        "Coût de déplacement"
      ),
      chargeTimeModifierPct: finiteNumber(
        fields.combat?.chargeTimeModifierPct,
        "Modificateur de charge"
      ),
      approachTimeModifierPct: finiteNumber(
        fields.combat?.approachTimeModifierPct ?? 0,
        "Tempo de mobilité"
      )
    },
    skillIds: stableIds(fields.linkedSkillIds),
    presentation
  });
}


export function syncHumanCreatureReactionControlsV1(root) {
  const type = root.querySelector("[data-creature-reaction-type]")?.value ?? "legacy";
  const editable = type !== "none" && type !== "legacy";
  for (const selector of [
    "[data-creature-reaction-charges]",
    "[data-creature-reaction-recharge]",
    "[data-creature-reaction-window]",
    "[data-creature-reaction-reduction]"
  ]) {
    const element = root.querySelector(selector);
    if (element) element.disabled = !editable || (selector.includes("reduction") && type !== "defense");
  }
  const reductionField = root.querySelector("[data-creature-reaction-defense-field]");
  if (reductionField) reductionField.hidden = type !== "defense";
  const iconSelect = root.querySelector("[data-creature-reaction-icon]");
  if (iconSelect) iconSelect.disabled = !editable;
  const previewImage = root.querySelector("[data-preview-reaction-icon]");
  if (previewImage) {
    const assetId = captureReactionIconAssetIdV1({
      type: type === "legacy" ? "dodge" : type,
      iconAssetId: iconSelect?.value || undefined
    });
    const asset = (EDITOR_VISUAL_ASSETS_BY_ROOT.get(root) ?? [])
      .find(entry => entry.id === assetId);
    const url = asset?.resource?.runtimeUrl ||
      (asset?.resource?.file ? globalVisualAssetUrl(asset.resource.file) : null);
    if (url) {
      previewImage.src = url;
      previewImage.dataset.empty = "false";
      previewImage.alt = asset.label || "Réaction défensive";
    } else {
      previewImage.removeAttribute("src");
      previewImage.dataset.empty = "true";
    }
  }
}

export function buildHumanCreatureDraftV3(fields) {
  const base = buildHumanCreatureDraftV2(fields);
  const displayScale = finiteNumber(
    fields?.displayScale ?? 1,
    "Taille en combat"
  );
  const dodgeAssetId = optionalText(
    fields?.visual?.dodgeAssetId
  );
  const rangedAttackAssetId = optionalText(fields?.visual?.rangedAttackAssetId);
  const rangedAttackBackAssetId = optionalText(fields?.visual?.rangedAttackBackAssetId);
  const rangedAttackSettings = {
    mode: fields?.visual?.rangedAttackMode ?? "sprite",
    displayScale: finiteNumber(fields?.visual?.rangedAttackDisplayScale ?? 1, "Taille de l'animation distance"),
    rotationTurns: finiteNumber(fields?.visual?.rangedAttackRotationTurns ?? 0, "Tours de l'animation distance"),
    frameCount: finiteNumber(fields?.visual?.rangedAttackFrameCount ?? 1, "Frames de l'animation distance"),
    transitionMs: finiteNumber(fields?.visual?.rangedAttackTransitionMs ?? 80, "Transition de l'animation distance")
  };
  // Same settings, independent stable asset IDs per camera view.
  const rangedAttackVisual = rangedAttackAssetId === null
    ? null : { assetId: rangedAttackAssetId, ...rangedAttackSettings };
  const rangedAttackBackVisual = rangedAttackBackAssetId === null
    ? null : { assetId: rangedAttackBackAssetId, ...rangedAttackSettings };
  const attackPlacement = {
    front: {
      x: finiteNumber(fields?.visual?.rangedAttackFrontOffsetX ?? 0, "Décalage X de l'attaque face"),
      y: finiteNumber(fields?.visual?.rangedAttackFrontOffsetY ?? 0, "Décalage Y de l'attaque face")
    },
    back: {
      x: finiteNumber(fields?.visual?.rangedAttackBackOffsetX ?? 0, "Décalage X de l'attaque dos"),
      y: finiteNumber(fields?.visual?.rangedAttackBackOffsetY ?? 0, "Décalage Y de l'attaque dos")
    }
  };
  const hasAttackPlacement = (rangedAttackVisual !== null || rangedAttackBackVisual !== null) &&
    Object.values(attackPlacement).some(point => point.x !== 0 || point.y !== 0);
  // Special attack (ultimate): its own two views; a 0 size or offset follows
  // the attack appearance.
  const specialSprite = (assetId) => assetId === null ? null : {
    assetId, mode: "sprite", displayScale: 1, rotationTurns: 0, frameCount: 1, transitionMs: 80
  };
  const specialAttackVisual = specialSprite(optionalText(fields?.visual?.specialAttackAssetId));
  const specialAttackBackVisual = specialSprite(optionalText(fields?.visual?.specialAttackBackAssetId));
  const hasSpecialAttack = specialAttackVisual !== null || specialAttackBackVisual !== null;
  const specialAttackPlacement = {
    front: {
      x: finiteNumber(fields?.visual?.specialAttackFrontOffsetX ?? 0, "Décalage X de l'attaque spéciale face"),
      y: finiteNumber(fields?.visual?.specialAttackFrontOffsetY ?? 0, "Décalage Y de l'attaque spéciale face")
    },
    back: {
      x: finiteNumber(fields?.visual?.specialAttackBackOffsetX ?? 0, "Décalage X de l'attaque spéciale dos"),
      y: finiteNumber(fields?.visual?.specialAttackBackOffsetY ?? 0, "Décalage Y de l'attaque spéciale dos")
    }
  };
  const hasSpecialPlacement = Object.values(specialAttackPlacement).some(point => point.x !== 0 || point.y !== 0);
  const specialAttackScaleByView = {};
  for (const [view, key] of [["player", "specialAttackPlayerScale"], ["opponent", "specialAttackOpponentScale"]]) {
    const size = finiteNumber(fields?.visual?.[key] ?? 0, "Taille attaque spéciale");
    if (size !== 0) specialAttackScaleByView[view] = size;
  }
  // Channel: loop while channeling, then one release; 0 follows the attack.
  const channelSprite = (key) => specialSprite(optionalText(fields?.visual?.[key]));
  const channelSprites = Object.entries({
    channel: channelSprite("channelAssetId"), channelBack: channelSprite("channelBackAssetId"),
    channelEnd: channelSprite("channelEndAssetId"), channelEndBack: channelSprite("channelEndBackAssetId")
  }).filter(([, sprite]) => sprite !== null);
  const hasChannel = channelSprites.some(([key]) => key === "channel" || key === "channelBack");
  if (!hasChannel && channelSprites.length) {
    throw new RangeError("La fin de canalisation demande une animation de canalisation");
  }
  const channelPlacement = {
    front: {
      x: finiteNumber(fields?.visual?.channelFrontOffsetX ?? 0, "Décalage X de la canalisation face"),
      y: finiteNumber(fields?.visual?.channelFrontOffsetY ?? 0, "Décalage Y de la canalisation face")
    },
    back: {
      x: finiteNumber(fields?.visual?.channelBackOffsetX ?? 0, "Décalage X de la canalisation dos"),
      y: finiteNumber(fields?.visual?.channelBackOffsetY ?? 0, "Décalage Y de la canalisation dos")
    }
  };
  const hasChannelPlacement = Object.values(channelPlacement).some(point => point.x !== 0 || point.y !== 0);
  const channelScaleByView = {};
  for (const [view, key] of [["player", "channelPlayerScale"], ["opponent", "channelOpponentScale"]]) {
    const size = finiteNumber(fields?.visual?.[key] ?? 0, "Taille canalisation");
    if (size !== 0) channelScaleByView[view] = size;
  }
  const movementAssetId = optionalText(fields?.visual?.movementAssetId);
  const movementBackAssetId = optionalText(fields?.visual?.movementBackAssetId);
  const movementVisual = movementAssetId === null ? null : {
    assetId: movementAssetId,
    mode: fields?.visual?.movementMode ?? "roll",
    displayScale: finiteNumber(fields?.visual?.movementDisplayScale ?? 1, "Taille mouvement"),
    rotationTurns: finiteNumber(fields?.visual?.movementRotationTurns ?? 3, "Tours du roulement"),
    frameCount: finiteNumber(fields?.visual?.movementFrameCount ?? 1, "Frames mouvement"),
    transitionMs: finiteNumber(fields?.visual?.movementTransitionMs ?? 80, "Transition mouvement")
  };
  // Both movement views use the same validated frame and playback
  // settings; separate asset IDs never introduce a second animation engine.
  const movementBackVisual = movementBackAssetId === null ? null : {
    ...(movementVisual ?? {
      mode: fields?.visual?.movementMode ?? "roll",
      displayScale: finiteNumber(fields?.visual?.movementDisplayScale ?? 1, "Taille mouvement"),
      rotationTurns: finiteNumber(fields?.visual?.movementRotationTurns ?? 3, "Tours du roulement"),
      frameCount: finiteNumber(fields?.visual?.movementFrameCount ?? 1, "Frames mouvement"),
      transitionMs: finiteNumber(fields?.visual?.movementTransitionMs ?? 80, "Transition mouvement")
    }),
    assetId: movementBackAssetId
  };
  const commonMovement = movementVisual ?? movementBackVisual;
  const movementScaleByView = commonMovement === null ? null : {
    player: finiteNumber(fields?.visual?.movementPlayerScale ?? commonMovement.displayScale, "Taille déplacement joueur"),
    opponent: finiteNumber(fields?.visual?.movementOpponentScale ?? commonMovement.displayScale, "Taille déplacement adversaire")
  };
  const attackScaleByView = (rangedAttackVisual === null && rangedAttackBackVisual === null) ? null : {
    player: finiteNumber(fields?.visual?.rangedAttackPlayerScale ?? rangedAttackBackVisual?.displayScale ?? rangedAttackVisual?.displayScale ?? 1, "Taille attaque joueur"),
    opponent: finiteNumber(fields?.visual?.rangedAttackOpponentScale ?? rangedAttackVisual?.displayScale ?? rangedAttackBackVisual?.displayScale ?? 1, "Taille attaque adversaire")
  };
  const movementFrameMs = finiteNumber(fields?.visual?.movementFrameMs ?? 0, "Durée frame déplacement");
  const movementPlaybackMode = fields?.visual?.movementPlaybackMode ?? "loop";
  const movementPlayback = commonMovement === null ? null : { frameMs: movementFrameMs, mode: movementPlaybackMode };
  const hasAppearanceV9 = movementBackVisual !== null;
  const shadowOffset = {
    x: finiteNumber(fields?.shadowOffset?.x ?? 0, "Décalage X de l’ombre"),
    y: finiteNumber(fields?.shadowOffset?.y ?? 0, "Décalage Y de l’ombre")
  };
  const hasShadowOffset = shadowOffset.x !== 0 || shadowOffset.y !== 0;
  const idleMode = fields?.visual?.idleMode ?? "engine";
  const idleFrontAssetId = optionalText(fields?.visual?.idleFrontAssetId);
  const idleBackAssetId = optionalText(fields?.visual?.idleBackAssetId);
  const idleView=(key,label)=>{
    const input=fields?.visual?.[key] ?? null;
    if(input==null) return null;
    const numeric=(value,fallback,name,min,max)=>{
      const raw=finiteNumber(value??fallback,"Idle "+label+" "+name);
      if(raw<min || raw>max) throw new RangeError("Idle "+label+" "+name+" : "+min+" à "+max);
      return raw;
    };
    return {
      displayScale:numeric(input.displayScale,1,"taille",0.25,8),
      offsetX:numeric(input.offsetX,0,"X",-400,400),
      offsetY:numeric(input.offsetY,0,"Y",-400,400),
      frameSpeedMultiplier:numeric(input.frameSpeedMultiplier,1,"vitesse",0.25,4)
    };
  };
  const idleFrontView=idleView("idleFront","FACE"),idleBackView=idleView("idleBack","DOS");
  const hasCustomIdleView=[idleFrontView,idleBackView].some(v=>
    v && (v.displayScale!==1 || v.offsetX!==0 || v.offsetY!==0 || v.frameSpeedMultiplier!==1));
  const koVisual=fields?.visual?.ko;
  const hasKo=koVisual!=null && Object.keys(koVisual).length>0;
  const hasIdleSettings = hasKo || idleMode !== "engine" || idleFrontAssetId !== null ||
    idleBackAssetId !== null || hasCustomIdleView;
  const idleVisual = hasIdleSettings ? {
    mode:idleMode,frontAssetId:idleFrontAssetId,backAssetId:idleBackAssetId,
    ...(idleFrontView ? {front:idleFrontView}:{}),
    ...(idleBackView ? {back:idleBackView}:{})
  } : null;
  const hasAppearanceV8 = (
    (movementScaleByView !== null && (
      movementScaleByView.player !== commonMovement.displayScale ||
      movementScaleByView.opponent !== commonMovement.displayScale)) ||
    (attackScaleByView !== null && (
      attackScaleByView.player !== (rangedAttackBackVisual?.displayScale ?? rangedAttackVisual?.displayScale) ||
      attackScaleByView.opponent !== (rangedAttackVisual?.displayScale ?? rangedAttackBackVisual?.displayScale))) ||
    (movementPlayback !== null && (movementFrameMs !== 0 || movementPlaybackMode !== "loop"))
  );
  const dodgeVisual =
    dodgeAssetId === null
      ? null
      : {
          assetId: dodgeAssetId,
          displayScale: finiteNumber(
            fields?.visual?.dodgeDisplayScale ?? 1,
            "Taille de l’effet d’esquive"
          ),
          durationMs: finiteNumber(
            fields?.visual?.dodgeDurationMs ?? 700,
            "Durée visuelle de l’esquive"
          ),
          offsetX: finiteNumber(
            fields?.visual?.dodgeOffsetX ?? 0,
            "Décalage X de l’effet d’esquive"
          ),
          offsetY: finiteNumber(
            fields?.visual?.dodgeOffsetY ?? 0,
            "Décalage Y de l’effet d’esquive"
          )
        };

  return normalizeCaptureCreatureEditorDraftV3({
    ...base,
    schema: "capture-creature-editor-draft-v3",
    combat: {
      ...base.combat,
      ...(fields?.combat?.reaction === undefined ? {} : {
        reaction: fields.combat.reaction
      })
    },
    presentation:
      base.presentation === null
        ? null
        : {
            ...base.presentation,
            version:
              hasChannel ? 13 : hasSpecialAttack ? 12 : hasIdleSettings ? 11 : (hasShadowOffset ? 10 : (hasAppearanceV9 ? 9 : (hasAppearanceV8 ? 8 : (hasAttackPlacement ? 7 : (rangedAttackBackVisual !== null ? 6 : (rangedAttackVisual !== null ? 5 : (movementVisual !== null ? 4 : (dodgeVisual === null ? 2 : 3)))))))),
            displayScale,
            ...(hasShadowOffset ? { shadowOffset } : {}),
            ...(fields?.viewOverrides == null ? {} : { viewOverrides: fields.viewOverrides }),
            position:
              fields?.position ?? {
                x: 0,
                y: 0
              },
            transformOrigin:
              fields?.transformOrigin ?? {
                x: "50%",
                y: "50%"
              },
            ...((idleVisual === null && dodgeVisual === null && movementVisual === null && movementBackVisual === null && rangedAttackVisual === null && rangedAttackBackVisual === null && !hasSpecialAttack && !hasChannel) ? {} : {
              visual: {
                ...base.presentation.visual,
                ...(idleVisual === null ? {} : { idle: idleVisual }),
                ...(hasKo ? {ko:koVisual}:{}),
                ...(dodgeVisual === null ? {} : { dodge: dodgeVisual }),
                ...(movementVisual === null ? {} : { movement: movementVisual }),
                ...(movementBackVisual === null ? {} : { movementBack: movementBackVisual }),
                ...(rangedAttackVisual === null ? {} : { rangedAttack: rangedAttackVisual }),
                ...(rangedAttackBackVisual === null ? {} : { rangedAttackBack: rangedAttackBackVisual }),
                ...(hasAttackPlacement ? { rangedAttackPlacement: attackPlacement } : {}),
                ...(specialAttackVisual === null ? {} : { specialAttack: specialAttackVisual }),
                ...(specialAttackBackVisual === null ? {} : { specialAttackBack: specialAttackBackVisual }),
                ...(hasSpecialAttack && hasSpecialPlacement ? { specialAttackPlacement } : {}),
                ...(hasSpecialAttack && Object.keys(specialAttackScaleByView).length
                  ? { specialAttackScaleByView } : {}),
                ...Object.fromEntries(channelSprites),
                ...(hasChannel && hasChannelPlacement ? { channelPlacement } : {}),
                ...(hasChannel && Object.keys(channelScaleByView).length ? { channelScaleByView } : {}),
                ...((hasAppearanceV8 || hasAppearanceV9) && movementScaleByView !== null ? { movementScaleByView } : {}),
                ...(hasAppearanceV8 && attackScaleByView !== null ? { rangedAttackScaleByView: attackScaleByView } : {}),
                ...((hasAppearanceV8 || hasAppearanceV9) && movementPlayback !== null ? { movementPlayback } : {})
              }
            })
          }
  });
}

export function hydrateInitialSkillEffectsFromNativeV1(
  fields,
  nativeDraft
) {
  if (!fields || typeof fields !== "object") {
    throw new TypeError("Données capacité initiale invalides");
  }

  const existingEffects = Array.isArray(fields.effects)
    ? fields.effects
    : [];

  if (existingEffects.length > 0) {
    return fields;
  }

  const nativeDefinition = nativeDraft?.definition;
  if (
    !nativeDefinition ||
    nativeDefinition.id !== fields.id
  ) {
    return fields;
  }

  const hydratedEffects = [];
  const legacyDamage =
    Number(nativeDefinition.effect?.damage ?? 0);

  if (legacyDamage > 0) {
    hydratedEffects.push({
      kind: "damage",
      targetScope: "target",
      amount: legacyDamage,
      channel: nativeDefinition.element ?? null
    });
  }

  if (hydratedEffects.length === 0) {
    return fields;
  }

  return {
    ...fields,
    effects: hydratedEffects
  };
}


const HUMAN_SKILL_ELEMENT_GROUP_META_V1 = Object.freeze([
  Object.freeze({ element: "fire", label: "Feu" }),
  Object.freeze({ element: "water", label: "Eau" }),
  Object.freeze({ element: "earth", label: "Terre" }),
  Object.freeze({ element: "air", label: "Air" }),
  Object.freeze({ element: "electric", label: "Électricité" }),
  Object.freeze({ element: "light", label: "Lumière" }),
  Object.freeze({ element: "shadow", label: "Ombre" }),
  Object.freeze({ element: "nature", label: "Nature" }),
  Object.freeze({ element: "ice", label: "Glace" }),
  Object.freeze({ element: "poison", label: "Poison" }),
  Object.freeze({ element: "steel", label: "Acier" }),
  Object.freeze({ element: "psy", label: "Psy" }),
  Object.freeze({ element: "spirit", label: "Esprit" })
]);

const HUMAN_SKILL_ELEMENT_META_BY_ID_V1 = new Map(
  HUMAN_SKILL_ELEMENT_GROUP_META_V1.map(
    (entry, index) => [
      entry.element,
      Object.freeze({
        ...entry,
        order: index
      })
    ]
  )
);

function humanSkillSelectorElementMetaV1(element) {
  const normalized =
    typeof element === "string" &&
    element.trim() !== ""
      ? element.trim()
      : null;

  if (normalized === null) {
    return Object.freeze({
      element: null,
      label: "Neutre",
      order:
        HUMAN_SKILL_ELEMENT_GROUP_META_V1.length +
        1000
    });
  }

  const known =
    HUMAN_SKILL_ELEMENT_META_BY_ID_V1.get(
      normalized
    );
  if (known) {
    return known;
  }

  return Object.freeze({
    element: normalized,
    label:
      normalized.slice(0, 1).toLocaleUpperCase("fr") +
      normalized.slice(1),
    order:
      HUMAN_SKILL_ELEMENT_GROUP_META_V1.length +
      100
  });
}

export function humanSkillSelectorGroupsV1(entries) {
  if (!Array.isArray(entries)) {
    throw new TypeError(
      "skill selector entries must be an array"
    );
  }

  const groupsByElement = new Map();

  for (const entry of entries) {
    if (
      !entry ||
      typeof entry !== "object" ||
      Array.isArray(entry)
    ) {
      throw new TypeError(
        "skill selector entry must be an object"
      );
    }

    const meta =
      humanSkillSelectorElementMetaV1(
        entry.element
      );
    const key = meta.element ?? "__neutral__";

    if (!groupsByElement.has(key)) {
      groupsByElement.set(key, {
        element: meta.element,
        label: meta.label,
        order: meta.order,
        entries: []
      });
    }

    groupsByElement.get(key).entries.push(entry);
  }

  const groups = [...groupsByElement.values()];

  groups.sort((left, right) => {
    const order =
      left.order - right.order;
    if (order !== 0) {
      return order;
    }
    return left.label.localeCompare(
      right.label,
      "fr",
      { sensitivity: "base" }
    );
  });

  for (const group of groups) {
    group.entries.sort((left, right) => {
      const leftLevel = Number(
        left.requiredLevel
      );
      const rightLevel = Number(
        right.requiredLevel
      );
      const level =
        (Number.isFinite(leftLevel)
          ? leftLevel
          : Number.POSITIVE_INFINITY) -
        (Number.isFinite(rightLevel)
          ? rightLevel
          : Number.POSITIVE_INFINITY);

      if (level !== 0) {
        return level;
      }

      const name = String(
        left.name ?? ""
      ).localeCompare(
        String(right.name ?? ""),
        "fr",
        { sensitivity: "base" }
      );
      if (name !== 0) {
        return name;
      }

      return String(
        left.id ?? ""
      ).localeCompare(
        String(right.id ?? ""),
        "fr",
        { sensitivity: "base" }
      );
    });
  }

  return Object.freeze(
    groups.map((group) =>
      Object.freeze({
        element: group.element,
        label: group.label,
        entries: Object.freeze(
          [...group.entries]
        )
      })
    )
  );
}



/**
 * Display-only groups. Never consolidate records by display name:
 * the creator's stable ID and authored draft remain authoritative.
 */
export function humanCreatureSelectorGroupsV1(records) {
  if (!Array.isArray(records)) {
    throw new TypeError("creature selector records must be an array");
  }
  return humanSkillSelectorGroupsV1(
    records.map((record) => {
      const draft = record?.draft ?? record;
      const elements = Array.isArray(draft?.elements)
        ? [...draft.elements]
        : [];
      return Object.freeze({
        id: draft.id,
        name: draft.displayName,
        element: elements[0] ?? null,
        elements: Object.freeze(elements),
        requiredLevel: 0
      });
    })
  );
}

/**
 * Same French display name is a navigation ambiguity, not permission
 * to delete either skill: both IDs and their gameplay remain intact.
 */
export function humanSkillDuplicateNameIdsV1(entries) {
  const counts = new Map();
  for (const entry of entries) {
    const name = String(entry.name ?? "")
      .trim()
      .toLocaleLowerCase("fr");
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return new Set(
    entries
      .filter((entry) =>
        counts.get(
          String(entry.name ?? "").trim().toLocaleLowerCase("fr")
        ) > 1
      )
      .map((entry) => entry.id)
  );
}

export function humanConfiguredSkillLibraryEntriesV1(
  configuredSkills
) {
  if (!(configuredSkills instanceof Map)) {
    throw new TypeError(
      "configuredSkills must be a Map"
    );
  }

  return Object.freeze(
    [...configuredSkills.values()].map(
      (draft) =>
        Object.freeze({
          id: draft.id,
          name: draft.definition.name,
          element:
            draft.definition.element ?? null,
          requiredLevel: draft.requiredLevel,
          loadoutSlot:
            draft.definition.loadoutSlot ??
            "standard"
        })
    )
  );
}

export function humanSkillEditorFieldsFromDraftV1(
  input
) {
  const draft =
    normalizeCaptureSkillEditorDraftV1(input);
  const definition = draft.definition;
  const presentation =
    draft.presentation ?? {};
  const visual = presentation.visual ?? {};
  const audio = presentation.audio ?? {};
  const cast = visual.cast ?? null;
  const beamStart = visual.beamStart ?? null;
  const travel = visual.travel ?? null;
  const impact = visual.impact ?? null;
  const zone = visual.aura ?? null;

  const fields = {
    id: draft.id,
    name: definition.name,
    description: draft.description ?? "",
    requiredLevel: draft.requiredLevel,
    usageScopes: [...draft.usageScopes],
    loadoutSlot:
      definition.loadoutSlot ?? "standard",
    category: definition.category,
    form: definition.form,
    element: definition.element,
    approachMode:
      definition.approachMode ?? "none",
    contactHold: definition.contactHold ?? null,
    channeling: definition.channeling ?? null,
    hitPresenceStates:
      definition.hitPresenceStates == null
        ? null
        : [...definition.hitPresenceStates],
    dodgeable:
      definition.dodgeable !== false,
    hitsIntangible: definition.hitsIntangible === true,
    targetLocations:
      [...(definition.targetLocations ?? ["active"])],
    energyCost: definition.energyCost,
    preparationMs: definition.preparationMs,
    chargedAttack: definition.chargedAttack ?? null,
    chargedEffects: definition.chargedEffects ?? null,
    decoy: captureDecoySettingsFromDefinitionV1(definition),
    stampede: definition.stampede ?? null,
    salvo: definition.salvo ?? null,
    echoCopy: definition.echoCopy == null ? null : {...definition.echoCopy,enabled:true},
    echoCopyable: definition.echoCopyable !== false,
    travelMs: definition.travelMs,
    recoveryMs: definition.recoveryMs,
    cooldownMs: definition.cooldownMs ?? 0,
    maxUsesPerCombat:
      definition.maxUsesPerCombat ?? null,
    activationRequirements:
      definition.activationRequirements,
    markerCost:definition.markerCost ?? null,
    // Stampede exposes its ONE native direct-damage owner as an editable
    // tactical damage row; saving maps it back to effect.damage, never a
    // second tactical effect or an invisible legacy setting.
    effects: definition.stampede ? [{kind:"damage",targetScope:"target",
      amount:definition.effect.damage,channel:definition.element??"shadow"}]
      : [...(definition.effects ?? [])],
    reaction: definition.reaction,
    evasion: definition.evasion,
    projectileClash:
      definition.projectileClash,
    effectTags:
      [...(definition.effect?.tags ?? [])],
    presentation: {
      bindingVersion:
        presentation.version ?? null,
      ...skillSpriteControlFieldsFromVisualsV1(visual),
      ...burrowEditorFieldsFromVisualV1(visual),
      statusVisuals:
        presentation.statusVisuals ?? {},
      iconAssetId:
        visual.icon?.assetId ?? "",
      castAssetId:
        cast?.assetId ?? "",
      beamStartAssetId:
        beamStart?.assetId ?? "",
      beamStartDisplayScale:
        beamStart?.displayScale ?? 1,
      castDisplayScale:
        cast?.displayScale ?? 1,
      travelAssetId:
        travel?.assetId ?? "",
      travelDisplayScale:
        travel?.displayScale ?? 1,
      travelOpacityPct: (travel?.opacity ?? 1) * 100,
      travelHueDeg: travel?.recolor?.hueRotateDeg ?? 0,
      travelSaturationPct: travel?.recolor?.saturationPct ?? 100,
      travelPlaybackMode:
        travel?.playbackMode ?? "stretch",
      travelFrameSpeedMultiplier: travel?.frameSpeedMultiplier ?? 1,
      travelPerspectiveAmount: travel?.perspectiveAmount ?? 0,
      travelFarScaleRatio: travel?.farScaleRatio ?? 1,
      travelArrivalLayer: travel?.arrivalLayer ?? "same",
      travelTrajectoryMode: definition.projectileTargeting === "expanding_wave"
        ? "expanding_wave" : definition.projectileTargeting === "stampede"
        ? "stampede" : definition.projectileTargeting === "salvo"
        ? "salvo" : travel?.trajectoryMode ?? "linear",
      groundMotion: travel?.groundMotion ?? (travel?.trajectoryMode==="under_target"?"rise":"fixed"),
      groundOffsetXPx: travel?.groundOffsetXPx ?? 0,
      groundOffsetYPx: travel?.groundOffsetYPx ?? 0,
      groundRisePx: travel?.groundRisePx ?? 80,
      waveStartRadiusPct: definition.expandingWave?.startRadiusPct ?? 3,
      waveEndRadiusPct: definition.expandingWave?.endRadiusPct ?? 65,
      waveThicknessPct: definition.expandingWave?.thicknessPct ?? 6,
      fallHeightPx: travel?.fallHeightPx ?? 400,
      fallOffsetXPx: travel?.fallOffsetXPx ?? 0,
      castLayerPlayer:
        cast?.layerByView?.player ??
        "front",
      castLayerOpponent:
        cast?.layerByView?.opponent ??
        "front",
      travelLayerPlayer:
        travel?.layerByView?.player ??
        "front",
      travelLayerOpponent:
        travel?.layerByView?.opponent ??
        "front",
      impactAssetId:
        impact?.assetId ?? "",
      impactDisplayScale:
        impact?.displayScale ?? 1,
      impactDurationMs: impact?.durationMs ?? 0,
      impactOffsetX: impact?.offsetX ?? 0,
      impactOffsetY: impact?.offsetY ?? 0,
      zoneAssetId:
        zone?.assetId ?? "",
      zoneAttachment:
        zone?.attachment ?? "source",
      zoneDisplayScale:
        zone?.displayScale ?? 1,
      zoneDisplayScaleX:
        zone?.displayScaleX ?? 1,
      zoneDisplayScaleY:
        zone?.displayScaleY ?? 1,
      zoneOffsetX:
        zone?.offsetX ?? 0,
      zoneOffsetY:
        zone?.offsetY ?? 0,
      socketId:
        cast?.anchor ??
        travel?.anchor ??
        null,
      castAudioAssetId:
        audio.cast?.assetId ?? "",
      travelAudioAssetId:
        audio.travel?.assetId ?? "",
      impactAudioAssetId:
        audio.impact?.assetId ?? "",
      zoneAudioAssetId:
        audio.aura?.assetId ?? "",
      fxGlowColor:
        presentation.feedback?.glow?.color ??
        "#ffffff",
      fxGlowStrength:
        presentation.feedback?.glow?.strength ??
        0,
      fxGlowRadiusPx:
        presentation.feedback?.glow?.radiusPx ??
        16,
      impactFlashColor:
        presentation.feedback?.impactFlash
          ?.color ?? "#ffffff",
      impactFlashOpacity:
        presentation.feedback?.impactFlash
          ?.opacity ?? 0,
      impactFlashDurationMs:
        presentation.feedback?.impactFlash
          ?.durationMs ?? 120,
      impactFlashScale:
        presentation.feedback?.impactFlash
          ?.scale ?? 1.5,
      impactShakeAmplitudePx:
        presentation.feedback?.cameraShake
          ?.amplitudePx ?? 0,
      impactShakeDurationMs:
        presentation.feedback?.cameraShake
          ?.durationMs ?? 140,
      impactShakeSequence:
        presentation.feedback?.cameraShake?.sequence?.map((pulse) => ({...pulse})) ?? [],
      impactVisualTiming:
        presentation.feedback?.cameraShake?.impactVisualTiming ?? "immediate",
      castBurstColor:
        presentation.feedback?.castBurst
          ?.color ?? "#ffffff",
      castBurstCount:
        presentation.feedback?.castBurst
          ?.count ?? 0,
      castBurstSpreadPx:
        presentation.feedback?.castBurst
          ?.spreadPx ?? 0,
      castBurstSizePx:
        presentation.feedback?.castBurst
          ?.sizePx ?? 0,
      castBurstRisePx:
        presentation.feedback?.castBurst
          ?.risePx ?? 0,
      castBurstDurationMs:
        presentation.feedback?.castBurst
          ?.durationMs ?? 0,
      castBurstOpacity:
        presentation.feedback?.castBurst
          ?.opacity ?? 0,
      projectileTrailColor:
        presentation.feedback?.projectileTrail
          ?.color ?? "#ffffff",
      projectileTrailCount:
        presentation.feedback?.projectileTrail
          ?.count ?? 0,
      projectileTrailLengthPx:
        presentation.feedback?.projectileTrail
          ?.lengthPx ?? 0,
      projectileTrailSizePx:
        presentation.feedback?.projectileTrail
          ?.sizePx ?? 0,
      projectileTrailOpacity:
        presentation.feedback?.projectileTrail
          ?.opacity ?? 0,
      projectileTrailAnchorX:
        presentation.feedback?.projectileTrail
          ?.anchorX ?? 0.5,
      projectileTrailAnchorY:
        presentation.feedback?.projectileTrail
          ?.anchorY ?? 0.5,
      impactBurstColor:
        presentation.feedback?.impactBurst
          ?.color ?? "#ffffff",
      impactBurstCount:
        presentation.feedback?.impactBurst
          ?.count ?? 0,
      impactBurstSpreadPx:
        presentation.feedback?.impactBurst
          ?.spreadPx ?? 0,
      impactBurstSizePx:
        presentation.feedback?.impactBurst
          ?.sizePx ?? 0,
      impactBurstDurationMs:
        presentation.feedback?.impactBurst
          ?.durationMs ?? 0,
      impactBurstOpacity:
        presentation.feedback?.impactBurst
          ?.opacity ?? 0,
      aftermathSmokeColor:
        presentation.feedback?.aftermathSmoke
          ?.color ?? "#594943",
      aftermathSmokeCount:
        presentation.feedback?.aftermathSmoke
          ?.count ?? 0,
      aftermathSmokeSpreadPx:
        presentation.feedback?.aftermathSmoke
          ?.spreadPx ?? 0,
      aftermathSmokeSizePx:
        presentation.feedback?.aftermathSmoke
          ?.sizePx ?? 0,
      aftermathSmokeRisePx:
        presentation.feedback?.aftermathSmoke
          ?.risePx ?? 0,
      aftermathSmokeDurationMs:
        presentation.feedback?.aftermathSmoke
          ?.durationMs ?? 0,
      aftermathSmokeOpacity:
        presentation.feedback?.aftermathSmoke
          ?.opacity ?? 0
    }
  };

  return hydrateInitialSkillEffectsFromNativeV1(
    fields,
    draft
  );
}

// Presentation-only diagnostic: healing still belongs exclusively to Combat Rules.
// A creator may export an unfinished draft, but must not be told an empty heal is ready.
function hasPositiveHealingSkillEffectV1(effect) {
  if (effect?.kind === "heal") {
    return Number(effect.amount) > 0;
  }
  if (effect?.kind === "apply_status") {
    return effect.status?.kind === "heal_over_time" &&
      Number(effect.status.amount) > 0;
  }
  if (effect?.kind === "scheduled_effect") {
    return Array.isArray(effect.effects) &&
      effect.effects.some(hasPositiveHealingSkillEffectV1);
  }
  return false;
}

export function humanSkillHealExportWarningV1(draft) {
  const definition = draft?.definition;
  if (definition?.category !== "heal") {
    return null;
  }
  if (Number(definition.effect?.heal) > 0 ||
      definition.effects?.some(hasPositiveHealingSkillEffectV1)) {
    return null;
  }
  return "Attention : la capacité est classée Soin mais aucun effet de récupération de PV n'est configuré. Vérifie les Effets tactiques et le Soin périodique : le fichier exporté ne restaurera aucun PV.";
}

export function buildHumanSkillDraftV1(fields) {
  if (!fields || typeof fields !== "object") {
    throw new TypeError("Données capacité invalides");
  }

  const id = requiredText(fields.id, "ID capacité");
  const reaction = fields.reaction ?? {};
  const projectileClash = fields.projectileClash ?? {};
  const isStampede=fields.form==="projectile" &&
    fields.presentation?.travelTrajectoryMode==="stampede";
  const isSalvo=fields.form==="projectile" &&
    fields.presentation?.travelTrajectoryMode==="salvo";
  const hasEffects=Object.prototype.hasOwnProperty.call(fields,"effects");
  // Decoys have their own canonical status contract (retaliation and clock).
  // Do not pass these through the legacy generic status-row serializer:
  // it discards retaliationDamage. The dedicated editor projection below
  // keeps the original IDs and untouched native metadata.
  const authoredDecoys=(fields.effects??[]).filter(effect=>
    effect.kind==="apply_status"&&effect.status?.kind==="decoy");
  const ordinaryEffects=(fields.effects??[]).filter(effect=>
    !(effect.kind==="apply_status"&&effect.status?.kind==="decoy"));
  const readTacticalEffects=hasEffects
    ? buildHumanTacticalSkillEffectsV1(ordinaryEffects,
      {defaultDamageChannel:fields.element??null}) : [];
  const decoySettings=fields.decoy===undefined && authoredDecoys.length
    ? captureDecoySettingsFromDefinitionV1({effects:authoredDecoys})
    : fields.decoy;
  const decoyTacticalEffects=decoySettings===undefined
    ? readTacticalEffects
    : captureDecoyEffectsFromEditorV1(readTacticalEffects,decoySettings,id,fields.element);
  // Cavalcade has exactly ONE legacy damage authority, even though the
  // human editor exposes that value through the existing damage effect row.
  const stampedeDamage=isStampede
    ? stampedeDirectDamageFromEffectsV1(readTacticalEffects) : null;
  const usesTacticalEffects=hasEffects&&!isStampede;
  const tacticalEffects=isStampede?[]:decoyTacticalEffects;

  return normalizeCaptureSkillEditorDraftV1({
    schema: "capture-skill-editor-draft-v1",
    id,
    description: optionalText(fields.description),
    requiredLevel: positiveInteger(
      fields.requiredLevel,
      "Niveau requis"
    ),
    usageScopes: stableIds(fields.usageScopes),
    definition: {
      id,
      name: requiredText(fields.name, "Nom capacité"),
      category: requiredText(
        fields.category,
        "Type de capacité"
      ),
      form: requiredText(fields.form, "Style de capacité"),
      // The authored trajectory owns projectile targeting in the Capture editor.
      // Skyfall targets fixed terrain; under-target rises from the live
      // target's feet using the normal direct collision authority.
      // other projectiles remain direct. Combat Rules reads only this definition.
      projectileTargeting:
        fields.form !== "projectile" ? "direct"
          : isSalvo ? "salvo"
          : fields.presentation?.travelTrajectoryMode === "stampede"
            ? "stampede"
          : fields.presentation?.travelTrajectoryMode === "expanding_wave"
            ? "expanding_wave"
            : fields.presentation?.travelTrajectoryMode === "skyfall"
              ? "fixed_point"
              : "direct",
      ...(fields.form === "projectile" &&
        fields.presentation?.travelTrajectoryMode === "expanding_wave"
          ? {expandingWave:{
              startRadiusPct: finiteNumber(fields.presentation.waveStartRadiusPct ?? 3,"Rayon de départ de l’onde"),
              endRadiusPct: finiteNumber(fields.presentation.waveEndRadiusPct ?? 65,"Rayon final de l’onde"),
              thicknessPct: finiteNumber(fields.presentation.waveThicknessPct ?? 6,"Épaisseur de l’onde")
            }}
          : {}),
      // One native echo projection, configured beside the other tactical mechanisms.
      ...(fields.echoCopy?.enabled===true ? {echoCopy:{
        powerPct:finiteNumber(fields.echoCopy.powerPct??100,"Puissance de copie")
      }} : {}),
      echoCopyable:fields.echoCopyable!==false,
      ...(isStampede ? {stampede:{
        passes:Number(fields.stampede?.passes),
        passDurationMs:Number(fields.stampede?.passDurationMs),
        gapMs:Number(fields.stampede?.gapMs),
        cloneCount:Number(fields.stampede?.cloneCount)
      }} : {}),
      ...(isSalvo ? {salvo:{
        shots:positiveInteger(fields.salvo?.shots,"Nombre de tirs de salve"),
        shotDurationMs:finiteNumber(fields.salvo?.shotDurationMs,"Durée d'un tir"),
        gapMs:finiteNumber(fields.salvo?.gapMs,"Pause entre tirs")
      }} : {}),
      ...(fields.decoy?.enabled===true ? {decoyFormation:{
        reshuffleMs:Number(fields.decoy.reshuffleMs),
        spacingPct:Number(fields.decoy.spacingPct),
        scale:Number(fields.decoy.scale??1)
      }} : {}),
      loadoutSlot:
        fields.loadoutSlot === "ultimate"
          ? "ultimate"
          : "standard",
      element: optionalText(fields.element),
      approachMode: requiredText(
        fields.approachMode ?? "none",
        "Déplacement"
      ),
      ...(fields.channeling ? {channeling:{
        tickIntervalMs:finiteNumber(fields.channeling.tickIntervalMs,"Intervalle canalisation"),
        maxDurationMs:finiteNumber(fields.channeling.maxDurationMs ?? 0,"Durée canalisation"),
        maxTicks:fields.channeling.maxTicks == null || Number(fields.channeling.maxTicks)===0
          ? null : positiveInteger(fields.channeling.maxTicks,"Maximum ticks"),
        energyCostPerTick:finiteNumber(fields.channeling.energyCostPerTick,"Énergie par tick"),
        stopOnDamage:fields.channeling.stopOnDamage !== false,
        stopOnStun:fields.channeling.stopOnStun !== false,
        stopOnSilence:fields.channeling.stopOnSilence !== false,
        effects:buildHumanTacticalSkillEffectsV1(fields.channeling.effects ?? [],
          {defaultDamageChannel:fields.element??null})
      }} : {}),
      ...(fields.contactHold ? {
        contactHold: {
          tickIntervalMs: finiteNumber(fields.contactHold.tickIntervalMs, "Intervalle maintien au contact"),
          maxDurationMs: finiteNumber(fields.contactHold.maxDurationMs ?? 0, "Durée maximale au contact"),
          ...(fields.contactHold.stopOnDamageFromTarget === true ? {stopOnDamageFromTarget:true} : {}),
          effects: buildHumanTacticalSkillEffectsV1(fields.contactHold.effects ?? [], {
            defaultDamageChannel: fields.element ?? null
          })
        }
      } : {}),
      hitPresenceStates:
        fields.hitPresenceStates == null
          ? null
          : stableIds(
              fields.hitPresenceStates
            ),
      dodgeable:
        fields.dodgeable !== false,
      hitsIntangible: fields.hitsIntangible === true,
      targetLocations:
        stableIds(
          fields.targetLocations ?? ["active"]
        ),
      energyCost: finiteNumber(
        fields.energyCost,
        "Coût énergie"
      ),
      preparationMs: finiteNumber(
        fields.preparationMs,
        "Temps de préparation"
      ),
      ...(fields.chargedAttack == null ? {} : {chargedAttack:{
        baseDamage:finiteNumber(fields.chargedAttack.baseDamage,"Puissance de base chargée"),
        bonusDamagePerCharge:finiteNumber(fields.chargedAttack.bonusDamagePerCharge,"Bonus de charge"),
        maxCharges:finiteNumber(fields.chargedAttack.maxCharges,"Activations maximum"),
        reactivationWindowMs:finiteNumber(fields.chargedAttack.reactivationWindowMs,"Fenêtre de réactivation"),
        sizeIncreasePct:finiteNumber(fields.chargedAttack.sizeIncreasePct,"Taille par charge")
      }}),
      ...(fields.chargedEffects == null ? {} : {chargedEffects:{
        maxCharges:finiteNumber(fields.chargedEffects.maxCharges,"Maximum charges des effets"),
        reactivationWindowMs:finiteNumber(fields.chargedEffects.reactivationWindowMs,"Fenêtre de charge des effets"),
        potencyIncreasePct:finiteNumber(fields.chargedEffects.potencyIncreasePct,"Puissance des effets par charge"),
        sizeIncreasePct:finiteNumber(fields.chargedEffects.sizeIncreasePct,"Taille du cast par charge")
      }}),
      travelMs: isStampede ? stampedeTravelMsV1(fields.stampede)
        : isSalvo ? Number(fields.salvo?.shots)*Number(fields.salvo?.shotDurationMs)+
            (Number(fields.salvo?.shots)-1)*Number(fields.salvo?.gapMs)
        : finiteNumber(fields.travelMs,"Temps pour atteindre la cible"),
      recoveryMs: finiteNumber(
        fields.recoveryMs,
        "Temps de récupération"
      ),
      cooldownMs: finiteNumber(
        fields.cooldownMs,
        "Temps de recharge"
      ),
      maxUsesPerCombat:
        fields.maxUsesPerCombat == null ||
        Number(fields.maxUsesPerCombat) === 0
          ? null
          : positiveInteger(
              fields.maxUsesPerCombat,
              "Utilisations max par combat"
            ),
      allowedDistances:
        (fields.echoCopy?.enabled===true || isStampede || usesTacticalEffects)
          ? [...CAPTURE_EDITOR_COMPAT_DISTANCES_V1]
          : stableIds(
              fields.allowedDistances
            ),
      targetRelations:
        fields.echoCopy?.enabled===true ? ["enemy"] :
        isStampede ? ["enemy"] :
        usesTacticalEffects
          ? humanSkillTargetRelationsFromTacticalEffectsV1(
              fields.channeling
                ? buildHumanTacticalSkillEffectsV1(fields.channeling.effects??[],
                    {defaultDamageChannel:fields.element??null})
                : tacticalEffects,
              { form: fields.form }
            )
          : stableIds(
              fields.targetRelations
            ),
      activationRequirements:
        fields.activationRequirements ?? {
          mode: "all",
          conditions: []
        },
      ...(fields.markerCost == null ? {} : {markerCost:fields.markerCost}),
      reaction: {
        blockForms: stableIds(reaction.blockForms),
        reflectForms: stableIds(reaction.reflectForms),
        immuneElements: stableIds(
          reaction.immuneElements
        ),
        counterForms: stableIds(
          reaction.counterForms
        ),
        evadeForms: stableIds(reaction.evadeForms),
        evadeApproaches: stableIds(
          reaction.evadeApproaches
        )
      },
      evasion:
        fields.evasion ?? {
          window: null,
          incomingForms: []
        },
      projectileClash: {
        power: finiteNumber(
          projectileClash.power ?? 0,
          "Puissance du projectile"
        )
      },
      effect: {
        damage: isStampede ? stampedeDamage :
          usesTacticalEffects ? 0 : finiteNumber(
            fields.damage ?? 0,"Dégâts"
          ),
        heal:
          usesTacticalEffects
            ? 0
            : finiteNumber(
                fields.heal ?? 0,
                "Soin"
              ),
        stunMs:
          usesTacticalEffects
            ? 0
            : finiteNumber(
                fields.stunMs ?? 0,
                "Stun"
              ),
        interruptsPreparation:
          usesTacticalEffects
            ? false
            : fields.interruptsPreparation === true,
        tags: stableIds(fields.effectTags)
      },
      effects: tacticalEffects
    },
    presentation: presentationForSkill(fields)
  });
}

export function captureSkillDraftHasUnsavedChangesV1({
  currentDraft,
  configuredSkills
}) {
  if (
    !currentDraft ||
    typeof currentDraft !== "object" ||
    Array.isArray(currentDraft)
  ) {
    throw new TypeError(
      "currentDraft must be a skill draft"
    );
  }
  if (!(configuredSkills instanceof Map)) {
    throw new TypeError(
      "configuredSkills must be a Map"
    );
  }

  const id = requiredText(
    currentDraft.id,
    "ID capacité"
  );
  const savedDraft =
    configuredSkills.get(id) ?? null;

  if (savedDraft === null) {
    return true;
  }

  // A legacy offensive skill can be hydrated automatically by the editor:
  // effect.damage:N -> effects:[{kind:"damage",amount:N,...}].
  // This is only a SERIALIZATION change, not a user edit. Compare it against
  // the same canonical form used by the editor, while retaining the strict
  // check for all other skills and truly modified controls.
  if (JSON.stringify(currentDraft) === JSON.stringify(savedDraft)) {
    return false;
  }
  const legacyEffect = savedDraft.definition?.effect ?? null;
  const legacyEffects = savedDraft.definition?.effects ?? [];
  const canHydrateLegacyDamageOnly =
    Number(legacyEffect?.damage ?? 0) > 0 &&
    (!Array.isArray(legacyEffects) || legacyEffects.length === 0) &&
    Number(legacyEffect?.heal ?? 0) === 0 &&
    Number(legacyEffect?.stunMs ?? 0) === 0 &&
    legacyEffect?.interruptsPreparation !== true &&
    (!Array.isArray(legacyEffect?.tags) || legacyEffect.tags.length === 0);
  if (!canHydrateLegacyDamageOnly) {
    return true;
  }

  try {
    const editorCanonicalDraft = buildHumanSkillDraftV1(
      humanSkillEditorFieldsFromDraftV1(savedDraft)
    );
    return JSON.stringify(currentDraft) !== JSON.stringify(editorCanonicalDraft);
  } catch {
    // Never silently dismiss a real unsaved edit on an invalid legacy draft.
    return true;
  }
}

export function buildHumanLoadoutV1({
  creatureId,
  skillIds,
  ultimateSkillId = null
}) {
  const ids = Array.isArray(skillIds)
    ? [...skillIds]
    : [];

  if (ids.length > 4) {
    throw new RangeError(
      "Le loadout standard ne peut pas dépasser 4 capacités"
    );
  }

  while (ids.length < 4) {
    ids.push(null);
  }

  return normalizeCaptureActiveSkillLoadoutV1({
    schema: "capture-active-skill-loadout-v1",
    creatureId: requiredText(
      creatureId,
      "Créature du loadout"
    ),
    slots: [
      ...ids.map((skillId, index) => ({
        id: "slot-" + (index + 1),
        skillId: optionalText(skillId)
      })),
      {
        id: CAPTURE_ULTIMATE_SKILL_SLOT_ID,
        skillId:
          optionalText(ultimateSkillId)
      }
    ]
  });
}

export function buildHumanBattleSetupV1({
  battleId,
  localCreatureId,
  localDisplayName,
  opponentCreatureId,
  opponentDisplayName,
  arenaId,
  activePerTeam,
  skillSpeedMultiplier = CAPTURE_COMBAT_REFERENCE_SPEED_V1,
  gameOptions
}) {
  const count = positiveInteger(
    activePerTeam,
    "Nombre de créatures actives"
  );

  if (count > 2) {
    throw new RangeError(
      "Le combat Capture accepte uniquement 1v1 ou 2v2"
    );
  }

  const localSlots = [];
  const enemySlots = [];

  for (let index = 0; index < count; index += 1) {
    const number = index + 1;

    localSlots.push({
      actorId: "local-" + number,
      creatureId: requiredText(
        localCreatureId,
        "Créature locale"
      ),
      displayName: requiredText(
        localDisplayName,
        "Nom créature locale"
      ),
      controllerId:
        index === 0
          ? "human-local"
          : "ai-ally",
      roster: null
    });

    enemySlots.push({
      actorId: "opponent-" + number,
      creatureId: requiredText(
        opponentCreatureId,
        "Créature adverse"
      ),
      displayName: requiredText(
        opponentDisplayName,
        "Nom créature adverse"
      ),
      controllerId: "ai-enemy",
      roster: null
    });
  }

  return normalizeCaptureBattleSetupEditorDraftV1({
    schema: "capture-battle-setup-editor-draft-v1",
    id: requiredText(battleId, "ID combat"),
    localActorId: "local-1",
    arenaId: requiredText(
      arenaId,
      "Arène du combat"
    ),
    skillSpeedMultiplier,
    ...(gameOptions === undefined ? {} : { gameOptions }),
    teams: [
      {
        id: "local-team",
        slots: localSlots
      },
      {
        id: "enemy-team",
        slots: enemySlots
      }
    ]
  });
}

// Two preview actors may reference the same configured definition.
// Only identical rows are shared; conflicting IDs still reach the exporter guard.
function uniqueHumanPreviewRecords(records) {
  const seen = new Set();
  return records.filter((record) => {
    const serialized = JSON.stringify(record);
    if (seen.has(serialized)) return false;
    seen.add(serialized);
    return true;
  });
}

export function buildHumanEditorExportV2({
  creatureDraft,
  skillDrafts,
  loadout,
  battleSetup,
  opponentCreatureDraft,
  opponentSkillDrafts,
  opponentLoadout
}) {
  return exportCaptureEditorDraftsToCombatExportV2({
    battleSetup,
    creatureDrafts: uniqueHumanPreviewRecords([
      creatureDraft,
      opponentCreatureDraft
    ]),
    skillDrafts: [
      ...skillDrafts,
      ...opponentSkillDrafts
    ],
    loadouts: uniqueHumanPreviewRecords([
      loadout,
      opponentLoadout
    ]),
    metadata: {
      editor: "capture-human-v2"
    }
  });
}


export function buildHumanEditorExportV3({
  creatureDraft,
  skillDrafts,
  loadout,
  battleSetup,
  opponentCreatureDraft,
  opponentSkillDrafts,
  opponentLoadout,
  statRegistry = null,
  statValues = [],
  progressionRules = null
}) {
  const statsInput =
    statRegistry === null
      ? {}
      : {
          statRegistry,
          statValues: uniqueHumanPreviewRecords(statValues)
        };
  const progressionInput =
    progressionRules === null
      ? {}
      : {
          progressionRules
        };

  return exportCaptureEditorDraftsToCombatExportV3({
    battleSetup,
    creatureDrafts: uniqueHumanPreviewRecords([
      creatureDraft,
      opponentCreatureDraft
    ]),
    skillDrafts: [
      ...skillDrafts,
      ...opponentSkillDrafts
    ],
    loadouts: uniqueHumanPreviewRecords([
      loadout,
      opponentLoadout
    ]),
    ...statsInput,
    ...progressionInput,
    metadata: {
      editor: "capture-human-v2"
    }
  });
}

function one(root, selector) {
  const element = root.querySelector(selector);
  if (!element) {
    throw new Error(
      "Élément éditeur introuvable : " + selector
    );
  }
  return element;
}

function checkedValues(root, selector) {
  return [...root.querySelectorAll(selector)]
    .filter((element) => element.checked)
    .map((element) => element.value);
}

function selectedValue(root, selector) {
  return one(root, selector).value;
}

function numericValue(root, selector) {
  return Number(selectedValue(root, selector));
}

export function readHumanGameOptionsV1(root) {
  const activeWindowInput =
    root.querySelector(
      "[data-game-dodge-active-seconds]"
    );

  const recallCooldownInput = root.querySelector("[data-game-recall-cooldown-seconds]");
  return normalizeCaptureGameOptionsV1({
    recallCooldownMs: recallCooldownInput === null
      ? CAPTURE_GAME_OPTIONS_V1_DEFAULT.recallCooldownMs
      : Number(recallCooldownInput.value) * 1000,
    dodge: {
      enabled:
        one(
          root,
          "[data-game-dodge-enabled]"
        ).checked,
      maxCharges: positiveInteger(
        numericValue(
          root,
          "[data-game-dodge-charges]"
        ),
        "Charges d’esquive"
      ),
      rechargeMs:
        numericValue(
          root,
          "[data-game-dodge-recharge-seconds]"
        ) * 1000,
      activeWindowMs:
        activeWindowInput === null
          ? CAPTURE_GAME_OPTIONS_V1_DEFAULT
              .dodge.activeWindowMs
          : Number(
              activeWindowInput.value
            ) * 1000
    }
  });
}

export function readHumanCombatRulesV1(root) {
  return normalizeCaptureCombatRulesEditorDraftV1({
    schema: "capture-combat-rules-editor-draft-v1",
    maxEnergy: numericValue(
      root,
      "[data-max-energy]"
    ),
    initialEnergy: numericValue(
      root,
      "[data-initial-energy]"
    ),
    energyChargeAmount: numericValue(
      root,
      "[data-energy-charge-amount]"
    ),
    energyChargeIntervalMs: numericValue(
      root,
      "[data-energy-charge-interval]"
    ),
    movementEnergyPerStep: numericValue(
      root,
      "[data-movement-energy]"
    ),
    chargeTimeModifierPct: numericValue(
      root,
      "[data-charge-time-modifier]"
    )
  });
}

function renderHumanProjectilePowerV1(
  root,
  projectileClash
) {
  one(
    root,
    "[data-skill-projectile-power]"
  ).value = String(
    projectileClash?.power ?? 0
  );
}

export function readHumanProjectilePowerV1(
  root,
  form
) {
  return {
    power:
      (form === "projectile" || form === "beam")
        ? numericValue(
            root,
            "[data-skill-projectile-power]"
          )
        : 0
  };
}

// Adds an optional author panel to the existing channeling editor, without a
// second effects registry or changing legacy skill forms.
function ensureHumanChannelFinisherHostV1(root) {
  let host=root.querySelector?.("[data-skill-channeling-final-effects-host]");
  if(host)return host;
  const pulses=root.querySelector?.("[data-skill-channeling-effects-host]");
  const doc=pulses?.ownerDocument;
  if(!doc||!pulses.parentElement)return null;
  const wrapper=doc.createElement("details");
  wrapper.dataset.skillChannelFinisherSection="true";
  const summary=doc.createElement("summary");
  summary.textContent="Effets du dernier tic (nécessite nombre max de tics)";
  host=doc.createElement("div");
  host.dataset.skillChannelingFinalEffectsHost="true";
  const add=doc.createElement("button");add.type="button";
  add.className="small-action";add.textContent="Ajouter un effet du dernier tic";
  add.addEventListener("click",()=>appendHumanSkillEffectV1(root,null,null,null,
    "[data-skill-channeling-final-effects-host]"));
  host.addEventListener("change",event=>{
    if(event.target?.matches?.("[data-skill-effect-kind], [data-skill-status-kind]")){
      const row=event.target.closest?.("[data-skill-effect-row]");
      if(row)syncHumanSkillEffectRowV1(row);
    }
  });
  host.addEventListener("click",event=>{
    const remove=event.target?.closest?.("[data-skill-effect-remove]");
    if(remove)remove.closest("[data-skill-effect-row]")?.remove();
  });
  wrapper.append(summary,host,add);
  pulses.parentElement.append(wrapper);
  return host;
}

function writeHumanChannelingFieldsV1(root, channel, statRegistry = null, statusVisuals = {}) {
  const active=channel != null;
  one(root,"[data-skill-channeling-enabled]").checked=active;
  one(root,"[data-skill-channeling-config]").hidden=!active;
  for(const [selector,value] of [
    ["[data-skill-channeling-interval]",channel?.tickIntervalMs??1000],
    ["[data-skill-channeling-duration]",channel?.maxDurationMs??5000],
    ["[data-skill-channeling-max-ticks]",channel?.maxTicks??0],
    ["[data-skill-channeling-energy]",channel?.energyCostPerTick??2]
  ]) one(root,selector).value=String(value);
  for(const [key,checked] of [
    ["damage",channel?.stopOnDamage!==false],
    ["stun",channel?.stopOnStun!==false],
    ["silence",channel?.stopOnSilence!==false]
  ]) one(root,"[data-skill-channeling-stop-"+key+"]").checked=checked;
  renderHumanSkillEffectsV1(root,channel?.effects??[],statRegistry,statusVisuals,
    "[data-skill-channeling-effects-host]");
  if(ensureHumanChannelFinisherHostV1(root))
    renderHumanSkillEffectsV1(root,channel?.finalTickEffects??[],statRegistry,statusVisuals,
      "[data-skill-channeling-final-effects-host]");
}
function readHumanChannelingFieldsV1(root) {
  if(!one(root,"[data-skill-channeling-enabled]").checked)return null;
  return {
    tickIntervalMs:numericValue(root,"[data-skill-channeling-interval]"),
    maxDurationMs:numericValue(root,"[data-skill-channeling-duration]"),
    maxTicks:numericValue(root,"[data-skill-channeling-max-ticks]")||null,
    energyCostPerTick:numericValue(root,"[data-skill-channeling-energy]"),
    stopOnDamage:one(root,"[data-skill-channeling-stop-damage]").checked,
    stopOnStun:one(root,"[data-skill-channeling-stop-stun]").checked,
    stopOnSilence:one(root,"[data-skill-channeling-stop-silence]").checked,
    effects:readHumanSkillEffectsV1(root,"[data-skill-channeling-effects-host]"),
    ...(root.querySelector?.("[data-skill-channeling-final-effects-host]")
      ? {finalTickEffects:readHumanSkillEffectsV1(root,"[data-skill-channeling-final-effects-host]")}
      : {})
  };
}
function writeHumanContactHoldFieldsV1(root, hold, statRegistry = null, statusVisuals = {}) {
  one(root, "[data-skill-contact-hold-enabled]").checked = hold !== null && hold !== undefined;
  one(root, "[data-skill-contact-hold-settings]").hidden = hold === null || hold === undefined;
  one(root, "[data-skill-contact-hold-interval]").value = String(hold?.tickIntervalMs ?? 1000);
  one(root, "[data-skill-contact-hold-duration]").value = String(hold?.maxDurationMs ?? 0);
  one(root, "[data-skill-contact-hold-stop-target]").checked =
    hold?.stopOnDamageFromTarget === true;
  renderHumanSkillEffectsV1(root, hold?.effects ?? [], statRegistry, statusVisuals,
    "[data-skill-contact-hold-effects-host]");
}

function writeSkillTemplateFields(
  root,
  fields,
  statRegistry = null
) {
  const mapping = [
    ["[data-skill-id]", fields.id],
    ["[data-skill-name]", fields.name],
    ["[data-skill-description]", fields.description],
    ["[data-skill-category]", fields.category],
    ["[data-skill-element]", fields.element ?? ""],
    ["[data-skill-required-level]", fields.requiredLevel],
    [
      "[data-skill-max-uses-per-combat]",
      fields.maxUsesPerCombat ?? 0
    ]
  ];

  one(
    root,
    "[data-skill-ultimate]"
  ).checked =
    fields.loadoutSlot === "ultimate";

  for (const [selector, value] of mapping) {
    one(root, selector).value = String(value ?? "");
  }

  if (
    Object.prototype.hasOwnProperty.call(
      fields,
      "activationRequirements"
    )
  ) {
    renderHumanSkillActivationRequirementsV1(
      root,
      fields.activationRequirements
    );
  }
  if(Object.prototype.hasOwnProperty.call(fields,"markerCost"))
    renderHumanSkillMarkerCostV1(root, fields.markerCost);
  // A legacy template must reset mechanics not owned by that template.
  writeHumanChannelingFieldsV1(root,fields.channeling??null,statRegistry);

  renderHumanSkillEffectsV1(
    root,
    fields.effects ?? [],
    statRegistry
  );

  if (
    Object.prototype.hasOwnProperty.call(
      fields,
      "projectileClash"
    )
  ) {
    renderHumanProjectilePowerV1(
      root,
      fields.projectileClash
    );
  }
}

function syncHumanGuidedSkillEffectPanelsV1(root, selected = null) {
  const settings = [
    ["decoy","[data-skill-decoy-panel]",null],
    ["stampede","[data-skill-stampede-panel]",null],
    ["echo","[data-skill-echo-panel]",null],
    ["charged","[data-skill-charged-panel]","[data-skill-charged-enabled]"],
    ["charged-effects","[data-skill-charged-effects-panel]","[data-skill-charged-effects-enabled]"],
    ["channeling","[data-skill-channeling-section]","[data-skill-channeling-enabled]"],
    ["contact-hold","[data-skill-contact-hold]","[data-skill-contact-hold-enabled]"]
  ];
  // The selected view is NOT a gameplay field. Loading a skill chooses the
  // existing active owner; changing the view never disables or migrates it.
  const existingDecoy=root.querySelector("[data-skill-decoy-enabled]")?.checked===true;
  const existingStampede=root.querySelector("[data-skill-form]")?.value==="projectile" &&
    root.querySelector("[data-skill-trajectory-mode]")?.value==="stampede";
  const existingEcho=root.querySelector("[data-skill-echo-enabled]")?.checked===true;
  const mode=selected ?? (existingEcho ? "echo" : existingDecoy ? "decoy" : existingStampede ? "stampede" :
    settings.find(([, ,checkbox])=>checkbox && root.querySelector(checkbox)?.checked)?.[0])
    ?? "standard";
  for(const [kind,selector] of settings) {
    const panel=root.querySelector(selector);
    if(!panel)continue;
    panel.hidden=mode!==kind;
    panel.open=mode===kind;
  }
  const immediate=mode==="standard" || mode==="stampede";
  const host=root.querySelector("[data-skill-effects-host]");
  const add=root.querySelector("[data-skill-effect-add]");
  if(host)host.hidden=!immediate;
  if(add)add.hidden=mode!=="standard";
  const choice=root.querySelector("[data-skill-effect-add-kind]");
  if(choice && [...choice.options].some(option=>option.value===mode))
    choice.value=mode;
  return mode;
}

function syncSkillIllusionHerdControlsV1(root){
  const decoyEnabled=root.querySelector("[data-skill-decoy-enabled]")?.checked===true;
  const decoy=root.querySelector("[data-skill-decoy-fields]");
  if(decoy)decoy.hidden=!decoyEnabled;
  const stampede=root.querySelector("[data-skill-form]")?.value==="projectile" &&
    root.querySelector("[data-skill-trajectory-mode]")?.value==="stampede";
  const panel=root.querySelector("[data-skill-stampede-panel]");
  const selected=root.querySelector("[data-skill-effect-add-kind]")?.value==="stampede";
  if(panel)panel.hidden=!(stampede && selected);
  const salvo=root.querySelector("[data-skill-form]")?.value==="projectile" &&
    root.querySelector("[data-skill-trajectory-mode]")?.value==="salvo";
  const salvoPanel=root.querySelector("[data-skill-salvo-panel]");
  if(salvoPanel)salvoPanel.hidden=!salvo;
  const travel=root.querySelector("[data-skill-travel-time]");
  if(travel){
    travel.readOnly=stampede||salvo;
    if(stampede){
      const count=Number(root.querySelector("[data-skill-stampede-passes]")?.value),
        duration=Number(root.querySelector("[data-skill-stampede-pass-ms]")?.value),
        gap=Number(root.querySelector("[data-skill-stampede-gap-ms]")?.value);
      if(Number.isInteger(count)&&count>=2&&Number.isFinite(duration)&&duration>0&&
          Number.isFinite(gap)&&gap>0)travel.value=String(count*duration+(count-1)*gap);
    }
    if(salvo){
      const count=Number(root.querySelector("[data-skill-salvo-shots]")?.value),
        duration=Number(root.querySelector("[data-skill-salvo-shot-ms]")?.value),
        gap=Number(root.querySelector("[data-skill-salvo-gap-ms]")?.value);
      if(Number.isInteger(count)&&count>=2&&Number.isFinite(duration)&&duration>=200&&
          Number.isFinite(gap)&&gap>=50)travel.value=String(count*duration+(count-1)*gap);
    }
  }
}
function syncSkillGroundVisualControlsV14(root) {
  const group=root.querySelector("[data-skill-ground-settings]");
  if(group)group.hidden=root.querySelector("[data-skill-trajectory-mode]")?.value!=="under_target";
  const rise=root.querySelector("[data-skill-ground-rise-px]")?.closest("label");
  if(rise)rise.hidden=root.querySelector("[data-skill-ground-motion]")?.value!=="rise";
}
function writeSkillDraftFields(
  root,
  draft,
  statRegistry = null
) {
  const fields =
    humanSkillEditorFieldsFromDraftV1(
      draft
    );

  writeSkillSpriteControlsV1(root, fields.presentation);
  writeSkillFeedbackControlsV1(
    root,
    fields.presentation
  );
  ensureSkillSocketReferenceOptionV1(
    root,
    fields.presentation.socketId
  );
  const values = [
    ["[data-skill-id]", fields.id],
    ["[data-skill-name]", fields.name],
    [
      "[data-skill-description]",
      fields.description
    ],
    [
      "[data-skill-category]",
      fields.category
    ],
    ["[data-skill-form]", fields.form],
    [
      "[data-skill-element]",
      fields.element ?? ""
    ],
    [
      "[data-skill-energy-cost]",
      fields.energyCost
    ],
    [
      "[data-skill-required-level]",
      fields.requiredLevel
    ],
    [
      "[data-skill-approach]",
      fields.approachMode
    ],
    [
      "[data-skill-preparation]",
      fields.preparationMs
    ],
    ["[data-skill-charged-base-damage]", fields.chargedAttack?.baseDamage ?? 5],
    ["[data-skill-charged-bonus-damage]", fields.chargedAttack?.bonusDamagePerCharge ?? 5],
    ["[data-skill-charged-max-charges]", fields.chargedAttack?.maxCharges ?? 3],
    ["[data-skill-charged-window]", fields.chargedAttack?.reactivationWindowMs ?? 450],
    ["[data-skill-charged-size-pct]", fields.chargedAttack?.sizeIncreasePct ?? 10],
    ["[data-skill-charged-effects-max-charges]", fields.chargedEffects?.maxCharges ?? 3],
    ["[data-skill-charged-effects-window]", fields.chargedEffects?.reactivationWindowMs ?? 450],
    ["[data-skill-charged-effects-potency]", fields.chargedEffects?.potencyIncreasePct ?? 50],
    ["[data-skill-charged-effects-size-pct]", fields.chargedEffects?.sizeIncreasePct ?? 10],
    [
      "[data-skill-travel-time]",
      fields.travelMs
    ],
    [
      "[data-skill-recovery]",
      fields.recoveryMs
    ],
    [
      "[data-skill-cooldown]",
      fields.cooldownMs
    ],
    [
      "[data-skill-max-uses-per-combat]",
      fields.maxUsesPerCombat ?? 0
    ],
    [
      "[data-skill-icon]",
      fields.presentation.iconAssetId
    ],
    [
      "[data-skill-socket]",
      fields.presentation.socketId ?? ""
    ],
    [
      "[data-skill-cast-fx]",
      fields.presentation.castAssetId
    ],
    [
      "[data-skill-cast-scale]",
      fields.presentation.castDisplayScale
    ],
    ["[data-skill-beam-start-fx]", fields.presentation.beamStartAssetId],
    ["[data-skill-beam-start-scale]", fields.presentation.beamStartDisplayScale],
    [
      "[data-skill-travel-fx]",
      fields.presentation.travelAssetId
    ],
    [
      "[data-skill-travel-scale]",
      fields.presentation.travelDisplayScale
    ],
    ["[data-skill-travel-opacity-pct]", fields.presentation.travelOpacityPct],
    ["[data-skill-travel-hue-deg]", fields.presentation.travelHueDeg],
    ["[data-skill-travel-saturation-pct]", fields.presentation.travelSaturationPct],
    [
      "[data-skill-travel-playback]",
      fields.presentation.travelPlaybackMode
    ],
    ["[data-skill-travel-frame-speed]", fields.presentation.travelFrameSpeedMultiplier],
    ["[data-skill-travel-perspective]", fields.presentation.travelPerspectiveAmount],
    ["[data-skill-travel-far-scale]", fields.presentation.travelFarScaleRatio],
    ["[data-skill-travel-arrival-layer]", fields.presentation.travelArrivalLayer],
    ["[data-skill-trajectory-mode]", fields.presentation.travelTrajectoryMode],
    ["[data-skill-stampede-clones]",fields.stampede?.cloneCount??5],
    ["[data-skill-stampede-passes]",fields.stampede?.passes??3],
    ["[data-skill-stampede-pass-ms]",fields.stampede?.passDurationMs??1800],
    ["[data-skill-stampede-gap-ms]",fields.stampede?.gapMs??600],
    ["[data-skill-salvo-shots]",fields.salvo?.shots??3],
    ["[data-skill-salvo-shot-ms]",fields.salvo?.shotDurationMs??550],
    ["[data-skill-salvo-gap-ms]",fields.salvo?.gapMs??150],
    ["[data-skill-decoy-count]",fields.decoy.count],
    ["[data-skill-decoy-duration]",fields.decoy.durationMs/1000],
    ["[data-skill-decoy-retaliation]",fields.decoy.retaliationDamage],
    ["[data-skill-decoy-shuffle]",fields.decoy.reshuffleMs/1000],
    ["[data-skill-decoy-spacing]",fields.decoy.spacingPct],
    ["[data-skill-decoy-scale]",Math.round((fields.decoy.scale??1)*100)],
    ["[data-skill-wave-start-radius]", fields.presentation.waveStartRadiusPct],
    ["[data-skill-wave-end-radius]", fields.presentation.waveEndRadiusPct],
    ["[data-skill-wave-thickness]", fields.presentation.waveThicknessPct],
    ["[data-skill-fall-height]", fields.presentation.fallHeightPx],
    ["[data-skill-fall-offset-x]", fields.presentation.fallOffsetXPx],
    ["[data-skill-ground-motion]", fields.presentation.groundMotion],
    ["[data-skill-ground-offset-x]", fields.presentation.groundOffsetXPx],
    ["[data-skill-ground-offset-y]", fields.presentation.groundOffsetYPx],
    ["[data-skill-ground-rise-px]", fields.presentation.groundRisePx],
    [
      "[data-skill-cast-layer-player]",
      fields.presentation.castLayerPlayer
    ],
    [
      "[data-skill-cast-layer-opponent]",
      fields.presentation.castLayerOpponent
    ],
    [
      "[data-skill-travel-layer-player]",
      fields.presentation.travelLayerPlayer
    ],
    [
      "[data-skill-travel-layer-opponent]",
      fields.presentation.travelLayerOpponent
    ],
    [
      "[data-skill-impact-fx]",
      fields.presentation.impactAssetId
    ],
    [
      "[data-skill-impact-scale]",
      fields.presentation.impactDisplayScale
    ],
    ["[data-skill-impact-duration]", fields.presentation.impactDurationMs],
    ["[data-skill-impact-offset-x]", fields.presentation.impactOffsetX],
    ["[data-skill-impact-offset-y]", fields.presentation.impactOffsetY],
    [
      "[data-skill-zone-fx]",
      fields.presentation.zoneAssetId
    ],
    [
      "[data-skill-zone-attachment]",
      fields.presentation.zoneAttachment
    ],
    [
      "[data-skill-zone-scale]",
      fields.presentation.zoneDisplayScale
    ],
    [
      "[data-skill-zone-scale-x]",
      fields.presentation.zoneDisplayScaleX
    ],
    [
      "[data-skill-zone-scale-y]",
      fields.presentation.zoneDisplayScaleY
    ],
    [
      "[data-skill-zone-offset-x]",
      fields.presentation.zoneOffsetX
    ],
    [
      "[data-skill-zone-offset-y]",
      fields.presentation.zoneOffsetY
    ],
    [
      "[data-skill-cast-audio]",
      fields.presentation.castAudioAssetId
    ],
    [
      "[data-skill-travel-audio]",
      fields.presentation.travelAudioAssetId
    ],
    [
      "[data-skill-impact-audio]",
      fields.presentation.impactAudioAssetId
    ],
    [
      "[data-skill-zone-audio]",
      fields.presentation.zoneAudioAssetId
    ]
  ];

  for (const [selector, value] of values) {
    one(root, selector).value =
      String(value ?? "");
  }
  // The approach selector is now hydrated. This same field writer owns the
  // burrow stage controls AND their visibility, avoiding an early "none"
  // value that used to leave imported underground skills silently hidden.
  writeBurrowStageFieldsV1(root, fields.presentation);
  // Cards are collapsed by default. Reveal the actual movement editor when
  // an underground skill is loaded, through the existing disclosure owner.
  const movementCard = root.querySelector("[data-burrow-stage-fields]")?.closest(".card");
  if (fields.approachMode === "burrow" && movementCard?.dataset.collapsed === "true") {
    movementCard.querySelector("[data-editor-card-toggle]")?.click();
  }
  syncCaptureBeamStageLayoutV1(root);
  one(root,"[data-skill-charged-enabled]").checked = fields.chargedAttack !== null;
  one(root,"[data-skill-charged-config]").hidden = fields.chargedAttack === null;
  one(root,"[data-skill-charged-effects-enabled]").checked = fields.chargedEffects !== null;
  one(root,"[data-skill-charged-effects-config]").hidden = fields.chargedEffects === null;

  one(
    root,
    "[data-skill-ultimate]"
  ).checked =
    fields.loadoutSlot === "ultimate";

  const reachEnabled =
    fields.hitPresenceStates !== null;
  one(
    root,
    "[data-skill-hit-presence-enabled]"
  ).checked = reachEnabled;
  for (
    const input of root.querySelectorAll(
      "[data-skill-hit-presence]"
    )
  ) {
    input.checked =
      reachEnabled
        ? fields.hitPresenceStates.includes(
            input.value
          )
        : input.value === "surface";
    input.disabled = !reachEnabled;
  }

  one(
    root,
    "[data-skill-dodgeable]"
  ).checked =
    fields.dodgeable !== false;
  one(root, "[data-skill-hits-intangible]").checked = fields.hitsIntangible === true;

  for (
    const input of root.querySelectorAll(
      "[data-skill-location-scope]"
    )
  ) {
    input.checked =
      fields.targetLocations.includes(
        input.value
      );
  }

  renderHumanSkillActivationRequirementsV1(
    root,
    fields.activationRequirements
  );
  renderHumanSkillMarkerCostV1(root,fields.markerCost);
  one(root,"[data-skill-echo-enabled]").checked=fields.echoCopy!==null;
  one(root,"[data-skill-echo-fields]").hidden=fields.echoCopy===null;
  one(root,"[data-skill-echo-power]").value=String(fields.echoCopy?.powerPct??100);
  one(root,"[data-skill-echo-copyable]").checked=fields.echoCopyable!==false;
  one(root,"[data-skill-decoy-enabled]").checked=fields.decoy.enabled;
  one(root,"[data-skill-decoy-source]").value=JSON.stringify(fields.decoy.templates??[]);
  renderHumanSkillEffectsV1(
    root,
    fields.effects.filter(effect=>!(effect.kind==="apply_status"&&effect.status?.kind==="decoy")),
    statRegistry,
    fields.presentation.statusVisuals
  );
  writeHumanContactHoldFieldsV1(root, fields.contactHold, statRegistry,
    fields.presentation.statusVisuals);
  writeHumanChannelingFieldsV1(root,fields.channeling,statRegistry,
    fields.presentation.statusVisuals);
  renderHumanProjectilePowerV1(
    root,
    fields.projectileClash
  );
  syncHumanGuidedSkillEffectPanelsV1(root);
  syncSkillGroundVisualControlsV14(root);
  syncSkillIllusionHerdControlsV1(root);

  return fields;
}

function prepareNewSkillDraftFields(
  root,
  id,
  statRegistry = null
) {
  writeSkillSpriteControlsV1(root);
  const values = [
    ["[data-skill-id]", id],
    ["[data-skill-name]", "Nouvelle capacité"],
    ["[data-skill-description]", ""],
    ["[data-skill-category]", "offensive"],
    ["[data-skill-form]", "contact"],
    ["[data-skill-element]", ""],
    ["[data-skill-energy-cost]", 0],
    ["[data-skill-required-level]", 1],
    ["[data-skill-approach]", "none"],
    ["[data-skill-preparation]", 0],
    ["[data-skill-charged-base-damage]", 5],
    ["[data-skill-charged-bonus-damage]", 5],
    ["[data-skill-charged-max-charges]", 3],
    ["[data-skill-charged-window]", 450],
    ["[data-skill-charged-size-pct]", 10],
    ["[data-skill-travel-time]", 0],
    ["[data-skill-recovery]", 0],
    ["[data-skill-cooldown]", 0],
    ["[data-skill-max-uses-per-combat]", 0],
    ["[data-skill-projectile-power]", 0],
    ["[data-skill-icon]", ""],
    ["[data-skill-socket]", ""],
    ["[data-skill-cast-fx]", ""],
    ["[data-skill-cast-scale]", 1],
    ["[data-skill-beam-start-fx]", ""],
    ["[data-skill-beam-start-scale]", 1],
    ["[data-skill-travel-fx]", ""],
    ["[data-skill-travel-scale]", 1],
    ["[data-skill-travel-opacity-pct]", 100],
    ["[data-skill-travel-hue-deg]", 0],
    ["[data-skill-travel-saturation-pct]", 100],
    ["[data-skill-travel-playback]", "stretch"],
    ["[data-skill-travel-frame-speed]", 1],
    ["[data-skill-travel-perspective]", 0],
    ["[data-skill-travel-far-scale]", 1],
    ["[data-skill-travel-arrival-layer]", "same"],
    ["[data-skill-trajectory-mode]", "linear"],
    ["[data-skill-stampede-clones]",5],
    ["[data-skill-stampede-passes]",3],
    ["[data-skill-stampede-pass-ms]",1800],
    ["[data-skill-stampede-gap-ms]",600],
    ["[data-skill-salvo-shots]",3],
    ["[data-skill-salvo-shot-ms]",550],
    ["[data-skill-salvo-gap-ms]",150],
    ["[data-skill-decoy-count]",2],
    ["[data-skill-decoy-duration]",20],
    ["[data-skill-decoy-retaliation]",10],
    ["[data-skill-decoy-shuffle]",0],
    ["[data-skill-decoy-spacing]",56],
    ["[data-skill-decoy-scale]",100],
    ["[data-skill-wave-start-radius]", 3],
    ["[data-skill-wave-end-radius]", 65],
    ["[data-skill-wave-thickness]", 6],
    ["[data-skill-fall-height]", 400],
    ["[data-skill-fall-offset-x]", 0],
    ["[data-skill-cast-layer-player]", "front"],
    ["[data-skill-cast-layer-opponent]", "front"],
    ["[data-skill-travel-layer-player]", "front"],
    ["[data-skill-travel-layer-opponent]", "front"],
    ["[data-skill-impact-fx]", ""],
    ["[data-skill-impact-scale]", 1],
    ["[data-skill-impact-duration]", 0],
    ["[data-skill-impact-offset-x]", 0],
    ["[data-skill-impact-offset-y]", 0],
    ["[data-skill-zone-fx]", ""],
    ["[data-skill-zone-attachment]", "source"],
    ["[data-skill-zone-scale]", 1],
    ["[data-skill-zone-scale-x]", 1],
    ["[data-skill-zone-scale-y]", 1],
    ["[data-skill-zone-offset-x]", 0],
    ["[data-skill-zone-offset-y]", 0],
    ["[data-skill-cast-audio]", ""],
    ["[data-skill-travel-audio]", ""],
    ["[data-skill-impact-audio]", ""],
    ["[data-skill-zone-audio]", ""]
  ];

  for (const [selector, value] of values) {
    one(root, selector).value = String(value);
  }
  // A new skill must not inherit invisible burrow stage controls from the
  // previously selected skill; reset the editor-only projection to defaults.
  writeBurrowStageFieldsV1(root);
  syncCaptureBeamStageLayoutV1(root);
  one(root,"[data-skill-charged-enabled]").checked = false;
  one(root,"[data-skill-charged-config]").hidden = true;
  one(root,"[data-skill-charged-effects-enabled]").checked = false;
  one(root,"[data-skill-charged-effects-config]").hidden = true;

  one(
    root,
    "[data-skill-ultimate]"
  ).checked = false;

  one(
    root,
    "[data-skill-hit-presence-enabled]"
  ).checked = false;
  for (
    const input of root.querySelectorAll(
      "[data-skill-hit-presence]"
    )
  ) {
    input.checked =
      input.value === "surface";
    input.disabled = true;
  }
  one(
    root,
    "[data-skill-dodgeable]"
  ).checked = true;
  one(root, "[data-skill-hits-intangible]").checked = false;
  for (
    const input of root.querySelectorAll(
      "[data-skill-location-scope]"
    )
  ) {
    input.checked =
      input.value === "active";
  }

  renderHumanProjectilePowerV1(
    root,
    {
      power: 0
    }
  );
  renderHumanSkillActivationRequirementsV1(
    root,
    {
      mode: "all",
      conditions: []
    }
  );
  renderHumanSkillMarkerCostV1(root,null);
  renderHumanSkillEffectsV1(
    root,
    [],
    statRegistry
  );
  writeHumanContactHoldFieldsV1(root, null, statRegistry);
  // New ability means an empty channel contract too. Otherwise the previous
  // draft's invisible pulse effects survive and silently override presets.
  writeHumanChannelingFieldsV1(root, null, statRegistry);
  writeSkillFeedbackControlsV1(
    root,
    {}
  );
  syncHumanGuidedSkillEffectPanelsV1(root,"standard");
  one(root,"[data-skill-echo-enabled]").checked=false;
  one(root,"[data-skill-echo-fields]").hidden=true;
  one(root,"[data-skill-echo-power]").value="100";
  one(root,"[data-skill-echo-copyable]").checked=true;
  one(root,"[data-skill-decoy-enabled]").checked=false;
  one(root,"[data-skill-decoy-source]").value="[]";
  syncSkillIllusionHerdControlsV1(root);

}

function creatureAudioAssetId(entry) {
  return entry?.assetId ?? "";
}

function creatureResistanceValue(draft, element) {
  const kind = "element:" + element;
  return (
    draft.resistances.find(
      (entry) => entry.kind === kind
    )?.value ?? 0
  );
}

function setFieldValue(root, selector, value) {
  const field = one(root, selector);
  const publishedValue = String(value ?? "");
  // The authored creature presentation remains authoritative even if the
  // canonical asset catalog arrives after a user opens this creature.
  // A missing <option> must never silently erase FACE/DOS/ICON on save.
  // populateSelect() later replaces this temporary choice with the real
  // canonical catalog label; there is no parallel asset mapping here.
  if (publishedValue && field.matches?.("select[data-asset-role]") &&
      ![...field.options].some(option => option.value === publishedValue)) {
    createOption(field, publishedValue,
      publishedValue + " — média enregistré (catalogue en attente)");
  }
  field.value = publishedValue;
}

function dispatchFieldEvent(element, type) {
  element.dispatchEvent(new Event(type, {
    bubbles: true
  }));
}

function replaceCreatureSockets(
  root,
  sockets,
  presentation
) {
  sockets.clear();

  for (
    const marker of root.querySelectorAll(
      ".socket-marker"
    )
  ) {
    marker.remove();
  }

  for (const socket of presentation?.sockets ?? []) {
    sockets.set(socket.id, {
      id: socket.id,
      label: socket.label,
      front: socket.front
        ? { ...socket.front }
        : null,
      back: socket.back
        ? { ...socket.back }
        : null
    });
  }

  syncSkillSocketSelect(root, sockets);
  syncCreatureSocketMarkers(root, sockets);
}

// Shared editor controls describe the existing primary appearance: FACE if
// present, otherwise DOS. Never synthesize "roll" for a back-only sprite.
export function captureCreatureEditorVisualSlotForSettingsV1(visual, role) {
  if (role === "movement") return visual?.movement ?? visual?.movementBack ?? null;
  if (role === "attack") return visual?.rangedAttack ?? visual?.rangedAttackBack ?? null;
  throw new RangeError("Unknown creature animation appearance role: " + role);
}

// Editor-only projection: the runtime contract still stores relative scales.
// Existing authored records keep their exact visual sizes and no migration
// of their saved definitions or the combat geometry is required.
export function captureCreatureSpriteScaleForEditorV1(relative, base, hasSprite=true) {
  return hasSprite ? Number((relative*base).toPrecision(14)) : relative;
}
export function captureCreatureSpriteScaleFromEditorV1(absolute, base, hasSprite=true) {
  if(!hasSprite)return absolute;
  if(!Number.isFinite(base)||base<=0)throw new RangeError("Taille de base invalide");
  return Number((absolute/base).toPrecision(14));
}
function captureCreatureEditorBaseScaleV1(root,view) {
  return numericValue(root,one(root,"[data-creature-custom-views]").checked
    ? "[data-creature-"+view+"-scale]" : "[data-creature-display-scale]");
}
function captureCreatureEditorHasSpriteV1(root,role) {
  const selectors=role==="idle"?["idle-front-visual","idle-back-visual"]:
    role==="movement"?["movement-visual","movement-back-visual"]:
      ["ranged-attack-visual","ranged-attack-back-visual"];
  return selectors.some(key=>Boolean(selectedValue(root,"[data-creature-"+key+"]")));
}
const creatureKoViewsV1=[["front","opponent"],["back","player"]];
function writeCreatureKoFieldsV1(root,presentation) {
  for(const [side,view] of creatureKoViewsV1){
    const select=root.querySelector(`[data-creature-ko-${side}-visual]`);
    if(!select)continue;
    const slot=presentation?.visual?.ko?.[side];
    const base=presentation?.viewOverrides?.[view]?.displayScale??presentation?.displayScale??1;
    setFieldValue(root,`[data-creature-ko-${side}-visual]`,slot?.mode==="engine"?"__engine__":slot?.assetId??"");
    setFieldValue(root,`[data-creature-ko-${side}-scale]`,slot?.displayScale==null?0:captureCreatureSpriteScaleForEditorV1(slot.displayScale,base));
    setFieldValue(root,`[data-creature-ko-${side}-speed]`,slot?.frameSpeedMultiplier??1);
  }
}
function readCreatureKoFieldsV1(root) {
  const ko={};
  for(const [side,view] of creatureKoViewsV1){
    const select=root.querySelector(`[data-creature-ko-${side}-visual]`);
    if(!select)continue;
    const id=select.value;
    const size=numericValue(root,`[data-creature-ko-${side}-scale]`);
    const speed=numericValue(root,`[data-creature-ko-${side}-speed]`);
    if(!id && size===0 && speed===1)continue;
    ko[side]={mode:id==="__engine__"?"engine":id?"sprite":"auto",
      ...(id && id!=="__engine__"?{assetId:id}:{}),
      ...(size===0?{}:{displayScale:captureCreatureSpriteScaleFromEditorV1(size,captureCreatureEditorBaseScaleV1(root,view))}),
      ...(speed===1?{}:{frameSpeedMultiplier:speed})};
  }
  return Object.keys(ko).length?ko:undefined;
}
function mountCreatureKoEditorV1(root,assets,previewUrl,listen) {
  for(const [side,view] of creatureKoViewsV1){
    const get=key=>root.querySelector(`[data-creature-ko-${side}-${key}]`);
    const select=get("visual");
    if(!select)continue;
    const canvas=get("preview"),button=get("play"),status=get("status"),scale=get("scale"),speed=get("speed");
    const model=one(root,`[data-creature-${side}-select]`);
    let player=null,generation=0,asset=null;
    const cancel=()=>{generation++;player?.cancel();player=null;canvas.hidden=true;};
    function sync(){
      cancel();
      const id=select.value;
      const slot=id==="__engine__"?{mode:"engine"}:id?{mode:"sprite",assetId:id}:undefined;
      const binding={visual:{[side]:{assetId:model.value},ko:{[side]:slot}}};
      const automatic=resolveCreatureKoAssetV1({visual:{[side]:{assetId:model.value}}},view,assets);
      if(select.options[0]?.value==="")select.options[0].textContent=automatic?"Automatique — "+automatic.label:"Automatique (moteur si absent)";
      asset=resolveCreatureKoAssetV1(binding,view,assets);
      button.disabled=!asset;
      scale.disabled=speed.disabled=!asset;
      const base=captureCreatureEditorBaseScaleV1(root,view);
      scale.max=String(8*base);
      if(!asset){status.textContent=id && id!=="__engine__"?"Animation indisponible — moteur":"Animation moteur";return;}
      const frameMs=Math.min(30000/asset.resource.frameCount,asset.resource.frameMs/(Number(speed.value)||1));
      status.textContent=asset.label+" · "+asset.resource.frameCount+" images · "+Math.round(frameMs*asset.resource.frameCount)+" ms";
    }
    function play(){
      if(!asset)return;
      cancel();
      const selected=asset,token=generation,source=new canvas.ownerDocument.defaultView.Image();
      source.onload=()=>{
        if(token!==generation || !canvas.isConnected)return;
        try{
          const base=captureCreatureEditorBaseScaleV1(root,view);
          const idleActive=["gif","both"].includes(selectedValue(root,"[data-creature-idle-mode]")) && captureCreatureEditorHasSpriteV1(root,"idle");
          const autoScale=idleActive?numericValue(root,`[data-creature-idle-${side}-scale]`):base;
          canvas.style.transform=`scale(${Number(scale.value)||autoScale})`;
          canvas.hidden=false;
          const frameMs=Math.min(30000/selected.resource.frameCount,selected.resource.frameMs/(Number(speed.value)||1));
          player=playCreatureIdleStripV1(canvas,source,{...selected.resource,frameMs,holdLast:true});
        }catch{canvas.hidden=true;status.textContent="Aperçu KO indisponible";}
      };
      source.onerror=()=>{if(token===generation)status.textContent="Aperçu KO indisponible";};
      source.src=previewUrl(selected);
    }
    for(const element of [select,model])listen(element,"change",sync);
    for(const element of [scale,speed])listen(element,"input",sync);
    listen(root,"capture-visual-assets-changed",sync);
    listen(button,"click",play);
    sync();
  }
}
function writeCreatureRecordFields(
  root,
  record,
  sockets,
  statRegistry = null
) {
  const draft = record.draft;
  const loadout = record.loadout;
  const presentation = draft.presentation;
  const movementEditorSlot = captureCreatureEditorVisualSlotForSettingsV1(presentation?.visual, "movement");
  const attackEditorSlot = captureCreatureEditorVisualSlotForSettingsV1(presentation?.visual, "attack");
  const v=presentation?.visual;
  const spriteSize=(relative,view,hasSprite)=>captureCreatureSpriteScaleForEditorV1(
    relative,presentation?.viewOverrides?.[view]?.displayScale??presentation?.displayScale??1,hasSprite);
  const hasIdle=Boolean(v?.idle?.frontAssetId||v?.idle?.backAssetId);
  const hasMovement=Boolean(movementEditorSlot);
  const hasAttack=Boolean(attackEditorSlot);
  one(root, "[data-creature-custom-views]").checked = Boolean(
    presentation?.viewOverrides && Object.keys(presentation.viewOverrides).length
  );

  const fields = [
    ["[data-creature-id]", draft.id],
    ["[data-creature-name]", draft.displayName],
    ["[data-creature-description]", draft.description],
    ["[data-creature-level]", draft.level],
    [
      "[data-creature-profile]",
      presentation?.profileId ?? "biped"
    ],
    ["[data-creature-shadow-offset-x]", presentation?.shadowOffset?.x ?? 0],
    ["[data-creature-shadow-offset-y]", presentation?.shadowOffset?.y ?? 0],
    [
      "[data-creature-display-scale]",
      presentation?.displayScale ?? 1
    ],
    [
      "[data-creature-approach-time-modifier]",
      draft.combat?.approachTimeModifierPct ?? 0
    ],
    ["[data-creature-player-scale]", presentation?.viewOverrides?.player?.displayScale ?? presentation?.displayScale ?? 1],
    ["[data-creature-opponent-scale]", presentation?.viewOverrides?.opponent?.displayScale ?? presentation?.displayScale ?? 1],
    ["[data-creature-player-x]", presentation?.viewOverrides?.player?.position?.x ?? presentation?.position?.x ?? 0],
    ["[data-creature-player-y]", presentation?.viewOverrides?.player?.position?.y ?? presentation?.position?.y ?? 0],
    ["[data-creature-opponent-x]", presentation?.viewOverrides?.opponent?.position?.x ?? presentation?.position?.x ?? 0],
    ["[data-creature-opponent-y]", presentation?.viewOverrides?.opponent?.position?.y ?? presentation?.position?.y ?? 0],
    [
      "[data-capture-rate]",
      draft.capture.captureRate
    ],
    ["[data-creature-rarity]",draft.capture.rarity??"rare"],
    [
      "[data-creature-front-select]",
      presentation?.visual?.front?.assetId ?? ""
    ],
    [
      "[data-creature-back-select]",
      presentation?.visual?.back?.assetId ?? ""
    ],
    [
      "[data-creature-icon-select]",
      presentation?.visual?.icon?.assetId ?? ""
    ],
    ["[data-creature-reaction-type]", draft.combat?.reaction?.type ?? "legacy"],
    ["[data-creature-reaction-charges]", draft.combat?.reaction?.maxCharges ?? 2],
    ["[data-creature-reaction-recharge]", (draft.combat?.reaction?.rechargeMs ?? 30000) / 1000],
    ["[data-creature-reaction-window]", (draft.combat?.reaction?.activeWindowMs ?? 250) / 1000],
    ["[data-creature-reaction-reduction]", draft.combat?.reaction?.damageReductionPct ?? 50],
    ["[data-creature-reaction-icon]", draft.combat?.reaction?.iconAssetId ?? ""],
    [
      "[data-creature-dodge-fx]",
      presentation?.visual?.dodge?.assetId ?? ""
    ],
    [
      "[data-creature-dodge-scale]",
      presentation?.visual?.dodge?.displayScale ?? 1
    ],
    [
      "[data-creature-dodge-duration]",
      presentation?.visual?.dodge?.durationMs ?? 700
    ],
    [
      "[data-creature-dodge-offset-x]",
      presentation?.visual?.dodge?.offsetX ?? 0
    ],
    [
      "[data-creature-dodge-offset-y]",
      presentation?.visual?.dodge?.offsetY ?? 0
    ],
    ["[data-creature-idle-mode]", presentation?.visual?.idle?.mode ?? "engine"],
    ["[data-creature-idle-front-visual]", presentation?.visual?.idle?.frontAssetId ?? ""],
    ["[data-creature-idle-back-visual]", presentation?.visual?.idle?.backAssetId ?? ""],
    ["[data-creature-idle-front-scale]", spriteSize(v?.idle?.front?.displayScale??1,"opponent",hasIdle)],
    ["[data-creature-idle-front-offset-x]", presentation?.visual?.idle?.front?.offsetX ?? 0],
    ["[data-creature-idle-front-offset-y]", presentation?.visual?.idle?.front?.offsetY ?? 0],
    ["[data-creature-idle-front-speed]", presentation?.visual?.idle?.front?.frameSpeedMultiplier ?? 1],
    ["[data-creature-idle-back-scale]", spriteSize(v?.idle?.back?.displayScale??1,"player",hasIdle)],
    ["[data-creature-idle-back-offset-x]", presentation?.visual?.idle?.back?.offsetX ?? 0],
    ["[data-creature-idle-back-offset-y]", presentation?.visual?.idle?.back?.offsetY ?? 0],
    ["[data-creature-idle-back-speed]", presentation?.visual?.idle?.back?.frameSpeedMultiplier ?? 1],
    ["[data-creature-movement-visual]", presentation?.visual?.movement?.assetId ?? ""],
    ["[data-creature-movement-back-visual]", presentation?.visual?.movementBack?.assetId ?? ""],
    ["[data-creature-movement-mode]", movementEditorSlot?.mode ?? "roll"],
    ["[data-creature-movement-scale]", movementEditorSlot?.displayScale ?? 1],
    ["[data-creature-movement-player-scale]", spriteSize(v?.movementScaleByView?.player??movementEditorSlot?.displayScale??1,"player",hasMovement)],
    ["[data-creature-movement-opponent-scale]", spriteSize(v?.movementScaleByView?.opponent??movementEditorSlot?.displayScale??1,"opponent",hasMovement)],
    ["[data-creature-movement-frame-ms]", presentation?.visual?.movementPlayback?.frameMs ?? 0],
    ["[data-creature-movement-playback]", presentation?.visual?.movementPlayback?.mode ?? "loop"],
    ["[data-creature-movement-turns]", movementEditorSlot?.rotationTurns ?? 3],
    ["[data-creature-movement-frames]", movementEditorSlot?.frameCount ?? 1],
    ["[data-creature-movement-transition]", movementEditorSlot?.transitionMs ?? 80],
    ["[data-creature-ranged-attack-visual]", presentation?.visual?.rangedAttack?.assetId ?? ""],
    ["[data-creature-ranged-attack-back-visual]", presentation?.visual?.rangedAttackBack?.assetId ?? ""],
    ["[data-creature-ranged-front-offset-x]", presentation?.visual?.rangedAttackPlacement?.front?.x ?? 0],
    ["[data-creature-ranged-front-offset-y]", presentation?.visual?.rangedAttackPlacement?.front?.y ?? 0],
    ["[data-creature-ranged-back-offset-x]", presentation?.visual?.rangedAttackPlacement?.back?.x ?? 0],
    ["[data-creature-ranged-back-offset-y]", presentation?.visual?.rangedAttackPlacement?.back?.y ?? 0],
    ["[data-creature-ranged-attack-mode]", attackEditorSlot?.mode ?? "sprite"],
    ["[data-creature-ranged-attack-scale]", attackEditorSlot?.displayScale ?? 1],
    ["[data-creature-ranged-attack-player-scale]", spriteSize(v?.rangedAttackScaleByView?.player??attackEditorSlot?.displayScale??1,"player",hasAttack)],
    ["[data-creature-ranged-attack-opponent-scale]", spriteSize(v?.rangedAttackScaleByView?.opponent??attackEditorSlot?.displayScale??1,"opponent",hasAttack)],
    ["[data-creature-ranged-attack-turns]", attackEditorSlot?.rotationTurns ?? 0],
    ["[data-creature-ranged-attack-frames]", attackEditorSlot?.frameCount ?? 1],
    ["[data-creature-ranged-attack-transition]", attackEditorSlot?.transitionMs ?? 80],
    ["[data-creature-special-attack-visual]", v?.specialAttack?.assetId ?? ""],
    ["[data-creature-special-attack-back-visual]", v?.specialAttackBack?.assetId ?? ""],
    ["[data-creature-special-front-offset-x]", v?.specialAttackPlacement?.front?.x ?? 0],
    ["[data-creature-special-front-offset-y]", v?.specialAttackPlacement?.front?.y ?? 0],
    ["[data-creature-special-back-offset-x]", v?.specialAttackPlacement?.back?.x ?? 0],
    ["[data-creature-special-back-offset-y]", v?.specialAttackPlacement?.back?.y ?? 0],
    ["[data-creature-special-attack-player-scale]", v?.specialAttackScaleByView?.player == null ? 0
      : spriteSize(v.specialAttackScaleByView.player, "player", true)],
    ["[data-creature-special-attack-opponent-scale]", v?.specialAttackScaleByView?.opponent == null ? 0
      : spriteSize(v.specialAttackScaleByView.opponent, "opponent", true)],
    ["[data-creature-channel-visual]", v?.channel?.assetId ?? ""],
    ["[data-creature-channel-back-visual]", v?.channelBack?.assetId ?? ""],
    ["[data-creature-channel-end-visual]", v?.channelEnd?.assetId ?? ""],
    ["[data-creature-channel-end-back-visual]", v?.channelEndBack?.assetId ?? ""],
    ["[data-creature-channel-front-offset-x]", v?.channelPlacement?.front?.x ?? 0],
    ["[data-creature-channel-front-offset-y]", v?.channelPlacement?.front?.y ?? 0],
    ["[data-creature-channel-back-offset-x]", v?.channelPlacement?.back?.x ?? 0],
    ["[data-creature-channel-back-offset-y]", v?.channelPlacement?.back?.y ?? 0],
    ["[data-creature-channel-player-scale]", v?.channelScaleByView?.player == null ? 0
      : spriteSize(v.channelScaleByView.player, "player", true)],
    ["[data-creature-channel-opponent-scale]", v?.channelScaleByView?.opponent == null ? 0
      : spriteSize(v.channelScaleByView.opponent, "opponent", true)],
    [
      "[data-creature-audio-attack]",
      creatureAudioAssetId(
        presentation?.audio?.attack
      )
    ],
    [
      "[data-creature-audio-movement]",
      creatureAudioAssetId(
        presentation?.audio?.movement
      )
    ],
    ["[data-creature-audio-movement-mode]",presentation?.audio?.movement?.mode??"once"],
    ["[data-creature-audio-movement-interval]",presentation?.audio?.movement?.repeatIntervalMs??400],
    [
      "[data-creature-audio-hit]",
      creatureAudioAssetId(
        presentation?.audio?.hit
      )
    ],
    [
      "[data-creature-audio-ko]",
      creatureAudioAssetId(
        presentation?.audio?.ko
      )
    ],
    ["[data-creature-audio-dodge]",creatureAudioAssetId(presentation?.audio?.dodge)],
    ["[data-creature-audio-defense]",creatureAudioAssetId(presentation?.audio?.defense)]
  ];

  for (const [selector, value] of fields) {
    setFieldValue(root, selector, value);
  }
  writeCreatureKoFieldsV1(root,presentation);
  syncHumanCreatureReactionControlsV1(root);

  one(
    root,
    "[data-creature-mobility-preset]"
  ).value =
    humanMobilityTempoPresetIdV1(
      draft.combat?.approachTimeModifierPct ?? 0
    );

  one(root, "[data-capturable]").checked =
    draft.capture.capturable;

  const evolution =
    draft.capture.evolution;
  const evolutionEnabled = one(
    root,
    "[data-evolution-enabled]"
  );
  const evolutionTarget = one(
    root,
    "[data-evolution-target]"
  );
  const evolutionLevel = one(
    root,
    "[data-evolution-level]"
  );

  evolutionEnabled.checked =
    evolution !== null;

  if (
    evolution?.targetId &&
    ![
      ...evolutionTarget.options
    ].some(
      (option) =>
        option.value ===
        evolution.targetId
    )
  ) {
    createOption(
      evolutionTarget,
      evolution.targetId,
      evolution.targetId
    );
  }

  evolutionTarget.value =
    evolution?.targetId ?? "";
  evolutionLevel.value = String(
    evolution?.level ??
      Math.max(2, draft.level + 1)
  );
  syncEvolutionControlsV1(root);

  if (statRegistry !== null) {
    renderHumanStatValuesV1(
      root,
      statRegistry,
      record.statValues ?? null
    );
  }

  for (
    const input of root.querySelectorAll(
      "[data-element]"
    )
  ) {
    input.checked =
      draft.elements.includes(input.value);
  }

  for (
    const input of root.querySelectorAll(
      "[data-resistance]"
    )
  ) {
    input.value = String(
      creatureResistanceValue(
        draft,
        input.dataset.resistance
      )
    );
  }

  const standardSlots = [
    ...root.querySelectorAll(
      '[data-loadout-slot-type="standard"]'
    )
  ];
  for (
    let index = 0;
    index < standardSlots.length;
    index += 1
  ) {
    standardSlots[index].value =
      loadout.slots[index]?.skillId ?? "";
  }

  one(
    root,
    '[data-loadout-slot-type="ultimate"]'
  ).value =
    loadout.slots.find(
      (slot) =>
        slot.id ===
        CAPTURE_ULTIMATE_SKILL_SLOT_ID
    )?.skillId ?? "";

  replaceCreatureSockets(
    root,
    sockets,
    presentation
  );

  for (const selector of [
    "[data-creature-front-select]",
    "[data-creature-back-select]",
    "[data-creature-icon-select]"
  ]) {
    dispatchFieldEvent(
      one(root, selector),
      "change"
    );
  }

  dispatchFieldEvent(
    one(root, "[data-creature-display-scale]"),
    "input"
  );
}

function prepareNewCreatureDraftFields(
  root,
  id,
  sockets,
  statRegistry = null
) {
  one(root, "[data-creature-custom-views]").checked = false;
  const defaults = [
    ["[data-creature-id]", id],
    ["[data-creature-name]", "Nouvelle créature"],
    ["[data-creature-description]", ""],
    ["[data-creature-level]", 1],
    ["[data-creature-profile]", "biped"],
    ["[data-creature-mobility-preset]", "normal"],
    ["[data-creature-approach-time-modifier]", 0],
    ["[data-creature-display-scale]", 1],
    ["[data-creature-shadow-offset-x]", 0],
    ["[data-creature-shadow-offset-y]", 0],
    ["[data-creature-player-scale]", 1],
    ["[data-creature-opponent-scale]", 1],
    ["[data-creature-player-x]", 0],
    ["[data-creature-player-y]", 0],
    ["[data-creature-opponent-x]", 0],
    ["[data-creature-opponent-y]", 0],
    ["[data-creature-front-select]", ""],
    ["[data-creature-back-select]", ""],
    ["[data-creature-icon-select]", ""],
    ["[data-creature-reaction-type]", "dodge"],
    ["[data-creature-reaction-charges]", 2],
    ["[data-creature-reaction-recharge]", 30],
    ["[data-creature-reaction-window]", 0.25],
    ["[data-creature-reaction-reduction]", 50],
    ["[data-creature-reaction-icon]", ""],
    ["[data-creature-dodge-fx]", ""],
    ["[data-creature-dodge-scale]", 1],
    ["[data-creature-dodge-duration]", 700],
    ["[data-creature-dodge-offset-x]", 0],
    ["[data-creature-dodge-offset-y]", 0],
    ["[data-creature-idle-mode]", "engine"],
    ["[data-creature-idle-front-visual]", ""],
    ["[data-creature-idle-back-visual]", ""],
    ["[data-creature-idle-front-scale]", 1],
    ["[data-creature-idle-front-offset-x]", 0],
    ["[data-creature-idle-front-offset-y]", 0],
    ["[data-creature-idle-front-speed]", 1],
    ["[data-creature-idle-back-scale]", 1],
    ["[data-creature-idle-back-offset-x]", 0],
    ["[data-creature-idle-back-offset-y]", 0],
    ["[data-creature-idle-back-speed]", 1],
    ["[data-creature-movement-visual]", ""],
    ["[data-creature-movement-back-visual]", ""],
    ["[data-creature-movement-mode]", "roll"],
    ["[data-creature-movement-scale]", 1],
    ["[data-creature-movement-player-scale]", 1],
    ["[data-creature-movement-opponent-scale]", 1],
    ["[data-creature-movement-frame-ms]", 0],
    ["[data-creature-movement-playback]", "loop"],
    ["[data-creature-movement-turns]", 3],
    ["[data-creature-movement-frames]", 1],
    ["[data-creature-movement-transition]", 80],
    ["[data-creature-ranged-attack-visual]", ""],
    ["[data-creature-ranged-attack-back-visual]", ""],
    ["[data-creature-ranged-front-offset-x]", 0],
    ["[data-creature-ranged-front-offset-y]", 0],
    ["[data-creature-ranged-back-offset-x]", 0],
    ["[data-creature-ranged-back-offset-y]", 0],
    ["[data-creature-ranged-attack-mode]", "sprite"],
    ["[data-creature-ranged-attack-scale]", 1],
    ["[data-creature-ranged-attack-player-scale]", 1],
    ["[data-creature-ranged-attack-opponent-scale]", 1],
    ["[data-creature-ranged-attack-turns]", 0],
    ["[data-creature-ranged-attack-frames]", 1],
    ["[data-creature-ranged-attack-transition]", 80],
    ["[data-creature-special-attack-visual]", ""],
    ["[data-creature-special-attack-back-visual]", ""],
    ["[data-creature-special-front-offset-x]", 0],
    ["[data-creature-special-front-offset-y]", 0],
    ["[data-creature-special-back-offset-x]", 0],
    ["[data-creature-special-back-offset-y]", 0],
    ["[data-creature-special-attack-player-scale]", 0],
    ["[data-creature-special-attack-opponent-scale]", 0],
    ["[data-creature-channel-visual]", ""],
    ["[data-creature-channel-back-visual]", ""],
    ["[data-creature-channel-end-visual]", ""],
    ["[data-creature-channel-end-back-visual]", ""],
    ["[data-creature-channel-front-offset-x]", 0],
    ["[data-creature-channel-front-offset-y]", 0],
    ["[data-creature-channel-back-offset-x]", 0],
    ["[data-creature-channel-back-offset-y]", 0],
    ["[data-creature-channel-player-scale]", 0],
    ["[data-creature-channel-opponent-scale]", 0],
    ["[data-creature-audio-attack]", ""],
    ["[data-creature-audio-movement]", ""],
    ["[data-creature-audio-movement-mode]", "once"],
    ["[data-creature-audio-movement-interval]", 400],
    ["[data-creature-audio-hit]", ""],
    ["[data-creature-audio-ko]", ""],
    ["[data-creature-audio-dodge]", ""],
    ["[data-creature-audio-defense]", ""],
    ["[data-capture-rate]", 30],
  ];

  for (const [selector, value] of defaults) {
    setFieldValue(root, selector, value);
  }
  writeCreatureKoFieldsV1(root,null);

  syncHumanCreatureReactionControlsV1(root);
  one(root, "[data-capturable]").checked = true;
  const aiAllyBox = root.querySelector("[data-creature-ai-ally]");
  if (aiAllyBox) aiAllyBox.checked = false;
  const aiAllyNote = root.querySelector("[data-creature-ai-note]");
  if (aiAllyNote) aiAllyNote.hidden = true;
  const recruitableBox = root.querySelector("[data-creature-recruitable]");
  if (recruitableBox) recruitableBox.checked = true;
  const appearanceBox = root.querySelector("[data-creature-hero-appearance]");
  if (appearanceBox) {
    appearanceBox.value = "";
    const row = appearanceBox.closest("label");
    if (row) row.hidden = true;
  }
  const heroBox = root.querySelector("[data-creature-hero]");
  if (heroBox) heroBox.checked = false;
  const sideMirrorBox = root.querySelector("[data-creature-side-mirror]");
  if (sideMirrorBox) sideMirrorBox.checked = true;
  one(
    root,
    "[data-evolution-enabled]"
  ).checked = false;
  one(
    root,
    "[data-evolution-target]"
  ).value = "";
  one(
    root,
    "[data-evolution-level]"
  ).value = "10";
  syncEvolutionControlsV1(root);

  if (statRegistry !== null) {
    renderHumanStatValuesV1(
      root,
      statRegistry,
      null
    );
  }

  for (
    const input of root.querySelectorAll(
      "[data-element]"
    )
  ) {
    input.checked = false;
  }
  for (
    const input of root.querySelectorAll(
      "[data-resistance]"
    )
  ) {
    input.value = "0";
  }
  for (
    const select of root.querySelectorAll(
      "[data-loadout-slot]"
    )
  ) {
    select.value = "";
  }

  replaceCreatureSockets(root, sockets, null);

  for (const selector of [
    "[data-creature-front-select]",
    "[data-creature-back-select]",
    "[data-creature-icon-select]"
  ]) {
    dispatchFieldEvent(
      one(root, selector),
      "change"
    );
  }

  dispatchFieldEvent(
    one(root, "[data-creature-display-scale]"),
    "input"
  );
}

function setStatus(root, message, tone = "info") {
  const status = one(root, "[data-editor-status]");
  status.textContent = message;
  status.dataset.tone = tone;
}

function setTab(root, tabId) {
  for (const button of root.querySelectorAll("[data-editor-tab]")) {
    button.dataset.active =
      button.dataset.editorTab === tabId
        ? "true"
        : "false";
  }

  for (const panel of root.querySelectorAll("[data-editor-panel]")) {
    panel.hidden =
      panel.dataset.editorPanel !== tabId;
  }
}

function createOption(select, value, label) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = label;
  select.append(option);
  return option;
}


function syncHumanSkillActivationConditionRowV1(
  row
) {
  const type = row.querySelector(
    "[data-skill-activation-condition-type]"
  ).value;
  const input = row.querySelector(
    "[data-skill-activation-condition-threshold]"
  );
  const unit = row.querySelector(
    "[data-skill-activation-condition-unit]"
  );
  const meta = activationRequirementTypeMetaV1(
    type
  );

  input.step = String(meta.step);
  input.min = "0";
  if (meta.max === null) {
    input.removeAttribute("max");
  } else {
    input.max = String(meta.max);
  }
  unit.textContent = meta.unit;
}

function appendHumanSkillActivationConditionV1(
  root,
  condition = {
    type: "combat_elapsed_ms",
    threshold: 10000
  }
) {
  const host = one(
    root,
    "[data-skill-activation-conditions-host]"
  );
  const row = document.createElement("div");
  row.className = "skill-activation-condition";
  row.dataset.skillActivationCondition = "true";

  const typeLabel = document.createElement("label");
  typeLabel.textContent = "Condition";
  const type = document.createElement("select");
  type.dataset.skillActivationConditionType =
    "true";

  for (
    const conditionType of
    SKILL_ACTIVATION_REQUIREMENT_TYPES
  ) {
    const meta =
      activationRequirementTypeMetaV1(
        conditionType
      );
    createOption(
      type,
      conditionType,
      meta.label
    );
  }
  type.value = condition.type;

  const thresholdLabel =
    document.createElement("label");
  thresholdLabel.textContent = "Seuil";
  const threshold =
    document.createElement("input");
  threshold.type = "number";
  threshold.dataset.skillActivationConditionThreshold =
    "true";
  threshold.value = String(
    humanSkillActivationThresholdFromContractV1(
      condition.type,
      condition.threshold
    )
  );

  const unit = document.createElement("span");
  unit.className =
    "skill-activation-condition__unit";
  unit.dataset.skillActivationConditionUnit =
    "true";

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "small-action";
  remove.textContent = "Retirer";
  remove.dataset.skillActivationRemove = "true";

  typeLabel.append(type);
  thresholdLabel.append(threshold);
  row.append(
    typeLabel,
    thresholdLabel,
    unit,
    remove
  );
  host.append(row);
  syncHumanSkillActivationConditionRowV1(
    row
  );

  return row;
}

function renderHumanSkillMarkerCostV1(root, markerCost) {
  const toggle=one(root,"[data-skill-marker-cost-enabled]");
  const config=one(root,"[data-skill-marker-cost-fields]");
  const select=one(root,"[data-skill-marker-cost-id]");
  toggle.checked=markerCost!=null;
  config.hidden=!toggle.checked;
  select.textContent="";
  createOption(select,"","Choisir un marqueur");
  const markers=captureMarkerOptionsV1(root).sort((a,b)=>a.name.localeCompare(b.name,"fr"));
  for(const marker of markers)createOption(select,marker.id,marker.name);
  if(markerCost && !markers.some(marker=>marker.id===markerCost.markerId))
    createOption(select,markerCost.markerId,"Marqueur manquant : "+markerCost.markerId);
  select.value=markerCost?.markerId??"";
  one(root,"[data-skill-marker-cost-source]").value=markerCost?.source??"self";
  one(root,"[data-skill-marker-cost-count]").value=String(markerCost?.count??3);
}

function readHumanSkillMarkerCostV1(root) {
  if(!one(root,"[data-skill-marker-cost-enabled]").checked)return null;
  const markerId=selectedValue(root,"[data-skill-marker-cost-id]");
  if(!markerId)throw new RangeError("Choisis un marqueur pour le coût d'activation.");
  return {markerId,
    source:selectedValue(root,"[data-skill-marker-cost-source]"),
    count:numericValue(root,"[data-skill-marker-cost-count]")};
}

function renderHumanSkillActivationRequirementsV1(
  root,
  requirements
) {
  const value =
    requirements ?? {
      mode: "all",
      conditions: []
    };
  const conditions =
    Array.isArray(value.conditions)
      ? value.conditions
      : [];
  const enabled = conditions.length > 0;
  const toggle = one(
    root,
    "[data-skill-activation-enabled]"
  );
  const config = one(
    root,
    "[data-skill-activation-config]"
  );
  const mode = one(
    root,
    "[data-skill-activation-mode]"
  );
  const host = one(
    root,
    "[data-skill-activation-conditions-host]"
  );

  toggle.checked = enabled;
  config.hidden = !enabled;
  mode.value =
    SKILL_ACTIVATION_REQUIREMENT_MODES.includes(
      value.mode
    )
      ? value.mode
      : "all";
  host.textContent = "";

  for (const condition of conditions) {
    appendHumanSkillActivationConditionV1(
      root,
      condition
    );
  }
}

function readHumanSkillActivationRequirementsV1(
  root
) {
  const enabled = one(
    root,
    "[data-skill-activation-enabled]"
  ).checked;
  const mode = selectedValue(
    root,
    "[data-skill-activation-mode]"
  );

  const conditions = [
    ...root.querySelectorAll(
      "[data-skill-activation-condition]"
    )
  ].map((row) => ({
    type: row.querySelector(
      "[data-skill-activation-condition-type]"
    ).value,
    value: Number(
      row.querySelector(
        "[data-skill-activation-condition-threshold]"
      ).value
    )
  }));

  return buildHumanSkillActivationRequirementsV1({
    enabled,
    mode,
    conditions
  });
}

function tacticalEffectKindLabelV1(kind) {
  return {
    damage: "Dégâts / Dégâts de zone",
    heal: "Soin",
    energy_restore: "Gain d’énergie",
    energy_drain: "Drain d’énergie",
    life_steal: "Drain de vie — % des PV retirés",
    knockout: "K.O. (immunités respectées)",
    apply_status: "Buff / Debuff / Statut",
    apply_marker: "Poser des marqueurs",
    force_reserve_switch: "Faire entrer la réserve ennemie choisie",
    ally_reserve_relay: "Relève céleste — soigner/réanimer, renforcer et échanger une réserve alliée",
    consume_marker: "Consommer des marqueurs → effets",
    cleanse: "Nettoyage",
    dispel: "Dissipation",
    persistent_zone: "Zone persistante",
    scheduled_effect: "Effet différé",
    summon_entity: "Invoquer (mur ou créature)"
  }[kind] ?? kind;
}

function tacticalTargetScopeLabelV1(scope) {
  return {
    target: "Cible",
    self: "Soi-même",
    all_enemies: "Tous les ennemis",
    all_allies: "Tous les alliés",
    all_except_self: "Tous sauf soi",
    all_enemy_reserves: "Tous les ennemis en réserve",
    all_ally_reserves: "Toutes les réserves alliées",
    all_active: "Toutes les créatures en jeu (actives)"
  }[scope] ?? scope;
}

function tacticalStatusKindLabelV1(kind) {
  return {
    stat_modifier: "Modification de stat",
    outgoing_damage_modifier:"Dégâts infligés (tous types, %)",
    incoming_effect_modifier:"Effets reçus (dégâts et soins, %)",
    heal_inversion:"Soin inversé — convertir les soins en dégâts",
    stack_counter: "Compteur de charges (sans effet avant le seuil)",
    approach_time_modifier: "Temps de trajet de la créature",
    energy_regen_modifier: "Régénération d’énergie (%)",
    skill_cooldown_rate_modifier: "Recharge des compétences (%)",
    damage_over_time: "Dégâts périodiques",
    heal_over_time: "Soin périodique",
    shield: "Bouclier",
    damage_reflection: "Renvoi de dégâts",
    projectile_mirror: "Miroir — renvoi réel de projectile",
    auto_dodge: "Esquive automatique (durée X)",
    triggered_buff: "Buff à déclenchement — événement → effets",
    immunity: "Immunité",
    immobilize: "Immobilisation",
    silence: "Silence",
    stun: "Stun",
    taunt: "Provocation"
  }[kind] ?? kind;
}

function tacticalPolarityLabelV1(polarity) {
  return {
    beneficial: "Bénéfique",
    detrimental: "Négatif",
    neutral: "Neutre"
  }[polarity] ?? polarity;
}

function tacticalStackingLabelV1(stacking) {
  return {
    replace: "Remplacer",
    refresh: "Rafraîchir la durée",
    stack: "Empiler"
  }[stacking] ?? stacking;
}

function tacticalFieldV1(
  caption,
  input,
  className = ""
) {
  const label = document.createElement("label");
  if (className) {
    label.className = className;
  }
  label.textContent = caption;
  label.append(input);
  return label;
}

function tacticalNumberInputV1(
  datasetKey,
  value,
  {
    min = null,
    max = null,
    step = "1"
  } = {}
) {
  const input = document.createElement("input");
  input.type = "number";
  input.step = String(step);
  if (min !== null) {
    input.min = String(min);
  }
  if (max !== null) {
    input.max = String(max);
  }
  input.value = String(value ?? 0);
  input.dataset[datasetKey] = "true";
  return input;
}

function tacticalTextInputV1(
  datasetKey,
  value
) {
  const input = document.createElement("input");
  input.value = String(value ?? "");
  input.dataset[datasetKey] = "true";
  return input;
}

// Options come from the existing Capture element selector and live stat registry.
function humanNativeElementChoicesV1(root) {
  const select = root.querySelector("[data-skill-element]");
  if (select) return [...select.options].filter(o=>o.value).map(o=>({id:o.value,label:o.textContent}));
  return [...root.querySelectorAll("[data-element]")].map(input=>({
    id:input.value,label:input.closest("label")?.textContent?.trim()||input.value
  }));
}
function populateHumanElementChannelSelectV1(root,select,statRegistry,selectedId="") {
  const sameSkill=select.dataset.elementChannelSameSkill==="true";
  const customStat=select.dataset.elementChannelCustomBuilder==="true" ? {
    id:root.querySelector("[data-stat-custom-id]")?.value??"",
    label:root.querySelector("[data-stat-custom-label]")?.value??""
  } : null;
  const options=captureEditorElementChannelChoicesV1({
    nativeElements:humanNativeElementChoicesV1(root),statRegistry,
    selectedId,customStat
  });
  select.textContent="";
  createOption(select,"",sameSkill?"Même élément que la capacité":"Aucun canal");
  for(const {id,label} of options)createOption(select,id,label);
  select.value=selectedId??"";
}
function humanElementChannelSelectV1(root,statRegistry,datasetKey,selectedId,{sameSkill=false,customBuilder=false}={}) {
  const select=document.createElement("select");
  select.dataset[datasetKey]="true";
  select.dataset.elementChannelChoice="true";
  select.dataset.elementChannelSameSkill=String(sameSkill);
  select.dataset.elementChannelCustomBuilder=String(customBuilder);
  populateHumanElementChannelSelectV1(root,select,statRegistry,selectedId??"");
  return select;
}
function refreshHumanElementChannelSelectsV1(root,statRegistry) {
  for(const select of root.querySelectorAll("[data-element-channel-choice]")) {
    populateHumanElementChannelSelectV1(root,select,statRegistry,select.value);
  }
}
function tacticalDamageElementSelectV1(root,statRegistry,datasetKey,value) {
  return humanElementChannelSelectV1(root,statRegistry,datasetKey,value,{sameSkill:true});
}

function fillStatusStatSelectV1(
  select,
  statRegistry,
  selectedId = ""
) {
  select.textContent = "";
  const stats =
    statRegistry?.stats ?? [];

  if (stats.length === 0) {
    createOption(
      select,
      "",
      "Aucune statistique disponible"
    );
  } else {
    for (const stat of stats) {
      createOption(
        select,
        stat.id,
        (stat.icon ? stat.icon + " " : "") + stat.label
      );
    }
  }

  if (
    selectedId &&
    !stats.some(
      (stat) => stat.id === selectedId
    )
  ) {
    createOption(
      select,
      selectedId,
      selectedId + " — hors registre actuel"
    );
  }

  select.value = selectedId || "";
}

function defaultHumanStatusTintColorV1(
  status
) {
  const fingerprint = [
    status?.id,
    status?.channel,
    ...(status?.tags ?? [])
  ]
    .filter(Boolean)
    .join(" ")
    .toLocaleLowerCase("fr");

  if (
    fingerprint.includes("poison") ||
    fingerprint.includes("toxic")
  ) {
    return "#39b54a";
  }
  if (
    fingerprint.includes("burn") ||
    fingerprint.includes("brul") ||
    fingerprint.includes("fire")
  ) {
    return "#e84b32";
  }
  if (
    fingerprint.includes("ice") ||
    fingerprint.includes("freeze") ||
    fingerprint.includes("frost")
  ) {
    return "#5bc8ff";
  }
  if (
    fingerprint.includes("electric") ||
    fingerprint.includes("shock")
  ) {
    return "#f5d742";
  }

  return "#9b59d0";
}

function populateHumanStatusVisualAssetV1(
  root,
  select,
  selectedId = ""
) {
  const assets =
    EDITOR_VISUAL_ASSETS_BY_ROOT.get(
      root
    ) ?? [];

  select.dataset.assetRole = "status";
  select.textContent = "";
  createOption(select, "", "Aucun");

  for (const asset of assets) {
    if (
      captureEditorAssetMatchesRoleV1(
        asset,
        "status"
      )
    ) {
      createOption(
        select,
        asset.id,
        asset.label || asset.id
      );
    }
  }

  if (
    selectedId &&
    ![...select.options].some(
      (option) =>
        option.value === selectedId
    )
  ) {
    createOption(
      select,
      selectedId,
      selectedId + " — hors catalogue"
    );
  }

  select.value = selectedId || "";
}

function syncHumanStatusVisualFieldsV1(
  row
) {
  const mode =
    row.querySelector(
      "[data-skill-status-visual-mode]"
    )?.value ?? "none";

  const tintFields =
    row.querySelector(
      "[data-skill-status-visual-tint-fields]"
    );
  if (tintFields) {
    tintFields.hidden =
      !["tint", "both"].includes(mode);
  }

  const spriteFields =
    row.querySelector(
      "[data-skill-status-visual-sprite-fields]"
    );
  if (spriteFields) {
    spriteFields.hidden =
      !["sprite", "both"].includes(mode);
  }
}


// Author fields only: both the regular status and a zone-applied status
// use the same native damage_reflection contract. No UI-side hit decision.
function appendReflectionAuthorControlsV1(host, status, group) {
  const section = document.createElement("div");
  section.className = "skill-status-config__specific";
  section.dataset.reflectionControls = group;
  const all = document.createElement("input");
  all.type = "checkbox";
  all.dataset.reflectionAll = "true";
  all.checked = status.incomingKinds === undefined;
  const label = document.createElement("label");
  label.className = "check";
  label.append(all, document.createTextNode("Toutes les attaques (ancien comportement)"));
  section.append(label);
  const kinds = document.createElement("div");
  kinds.className = "skill-status-config__grid";
  const captions = {
    contact:"Corps à corps", projectile:"Projectile direct",
    beam:"Rayon", area:"Attaque de zone", zone:"Zone persistante",
    dot:"Dégâts périodiques", scheduled:"Effet différé", other:"Autre dégât"
  };
  for (const kind of DAMAGE_REFLECTION_INCOMING_KINDS_V1) {
    const field = document.createElement("label");
    field.className = "check";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = kind;
    checkbox.dataset.reflectionKind = "true";
    checkbox.checked = status.incomingKinds?.includes(kind) ?? false;
    field.append(checkbox, document.createTextNode(captions[kind] ?? kind));
    kinds.append(field);
  }
  section.append(kinds);
  // dataset keys must be valid JS identifiers: authored group labels can include hyphens.
  const fixed = tacticalNumberInputV1("reflectionContactDamage" + group.replace(/[^a-zA-Z0-9]/g, ""),
    status.contactDamage ?? 0, {min:0,step:"0.1"});
  fixed.dataset.reflectionContactDamage = "true";
  section.append(tacticalFieldV1(
    "Armure de pointes : dégâts fixes sur coup de contact touchant (même avec bouclier)",
    fixed
  ));
  const once = document.createElement("input");
  once.type = "checkbox";
  once.dataset.reflectionConsumeOnContact = "true";
  once.checked = status.consumeOnContact === true;
  const onceLabel = document.createElement("label");
  onceLabel.className = "check";
  onceLabel.append(once, document.createTextNode(
    "Riposte unique : consommer ce statut au premier contact admissible"
  ));
  section.append(onceLabel);
  const hint = document.createElement("small");
  hint.className = "note";
  hint.textContent = "Le pourcentage dépend des PV réellement perdus ; la riposte fixe exige un coup de corps à corps effectivement touchant. Une zone au déclenchement « entrée uniquement » se configure séparément dans Effet de zone.";
  section.append(hint);
  const sync = () => { kinds.hidden = all.checked; };
  all.addEventListener("change", sync);
  sync();
  host.append(section);
  return section;
}
function readReflectionAuthorControlsV1(section, status) {
  if (!section) return;
  const all = section.querySelector("[data-reflection-all]")?.checked === true;
  if (!all) {
    const incomingKinds = [...section.querySelectorAll("[data-reflection-kind]")]
      .filter(x => x.checked).map(x => x.value);
    if (incomingKinds.length === 0) {
      throw new RangeError("Sélectionne au moins une catégorie d'attaque pour le renvoi de dégâts");
    }
    status.incomingKinds = incomingKinds;
  }
  const fixed = Number(section.querySelector("[data-reflection-contact-damage]")?.value ?? 0);
  if (fixed > 0) status.contactDamage = fixed;
  if(section.querySelector("[data-reflection-consume-on-contact]")?.checked === true)
    status.consumeOnContact = true;
}

const STACK_THRESHOLD_EFFECT_KINDS_V1 = Object.freeze([
  "damage", "heal", "energy_restore", "energy_drain",
  "apply_status", "cleanse", "dispel"
]);

// Editor only: the existing tactical-effect contract and combat runtime
// remain the sole validators and executors of threshold effects.
function appendStackThresholdEffectRowV1(host, effect = {}, { damageBuff = false, root = null } = {}) {
  const row = document.createElement("div");
  row.className = "skill-effect-row";
  row.dataset.stackThresholdEffectRow = "true";
  const addField = (parent, label, key, value, {number = false, min = null, step = "1"} = {}) => {
    const input = number
      ? tacticalNumberInputV1(key, value, {min, step})
      : tacticalTextInputV1(key, value);
    parent.append(tacticalFieldV1(label, input));
    return input;
  };
  const select = (parent, label, key, values, selected) => {
    const node = document.createElement("select");
    node.dataset[key] = "true";
    for (const [value, caption] of values) createOption(node, value, caption);
    node.value = selected;
    parent.append(tacticalFieldV1(label, node));
    return node;
  };
  const header = document.createElement("div");
  header.className = "skill-effect-row__header";
  const kind = select(header, damageBuff ? "Effet après dégâts" : "Effet au seuil", "stackThresholdEffectKind",
    (damageBuff ? [...STACK_THRESHOLD_EFFECT_KINDS_V1, "apply_marker"] : STACK_THRESHOLD_EFFECT_KINDS_V1).map(x=>[x,tacticalEffectKindLabelV1(x)]),
    effect.kind ?? "damage");
  select(header, "Cible", "stackThresholdEffectScope",
    damageBuff
      ? [["target","Autre acteur (ou soi pour déplacement)"],["self","Porteur du statut"]]
      : [["target","Créature portant les stacks"],["self","Source des stacks"]],
    effect.targetScope ?? "target");
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "small-action";
  remove.textContent = "Retirer cet effet";
  remove.dataset.stackThresholdRemove = "true";
  header.append(remove);
  const config = document.createElement("div");
  config.className = "skill-status-config__grid";
  const amountBox = document.createElement("div");
  const damageChannelBox = document.createElement("div");
  const tagsBox = document.createElement("div");
  const markerBox = document.createElement("div");
  const markerOptions = root ? captureMarkerOptionsV1(root) : [];
  if(effect.marker && !markerOptions.some(m=>m.id===effect.marker.id)) markerOptions.push(effect.marker);
  const markerPick = select(markerBox,"Marqueur","triggerMarkerPick",[["","Choisir un marqueur"],...markerOptions.map(m=>[m.id,m.name])],effect.marker?.id??"");
  if(effect.marker) markerPick.dataset.originalMarker=JSON.stringify(effect.marker);
  addField(markerBox,"Charges","triggerMarkerCharges",effect.charges??1,{number:true,min:1});
  const statusBox = document.createElement("div");
  statusBox.className = "skill-status-config";
  addField(amountBox, "Quantité (dégâts / PV / énergie)", "stackThresholdAmount", effect.amount ?? 10,
    {number:true,min:0,step:"0.1"});
  addField(damageChannelBox, "Canal des dégâts (vide = élément de la compétence)",
    "stackThresholdChannel", effect.channel ?? "");
  addField(tagsBox, "Tags des statuts à retirer (séparés par des virgules)",
    "stackThresholdTags", (effect.statusTags ?? []).join(", "));
  const st = effect.status ?? {};
  const stKind = select(statusBox, "Type de buff / malus", "stackThresholdStatusKind",
    STATUS_EFFECT_V1_KINDS.filter(x=>x !== "triggered_buff").map(x=>[x,tacticalStatusKindLabelV1(x)]), st.kind ?? "stun");
  addField(statusBox, "ID du statut appliqué", "stackThresholdStatusId", st.id ?? "stack-result");
  const pol = select(statusBox, "Polarité", "stackThresholdStatusPolarity",
    STATUS_EFFECT_V1_POLARITIES.map(x=>[x,tacticalPolarityLabelV1(x)]),
    st.polarity ?? "detrimental");
  addField(statusBox, "Durée du statut (secondes)", "stackThresholdStatusDuration",
    st.durationMs == null ? 3 : humanTacticalMsToSecondsV1(st.durationMs),
    {number:true,min:0.1,step:"0.1"});
  const stAmount = addField(statusBox, "Valeur (PV, bouclier, points ou soin inversé %)",
    "stackThresholdStatusAmount", st.amount ?? st.deltaPoints ?? st.percent ?? st.modifierPct ?? 10,
    {number:true,step:"0.1"});
  const stTick = addField(statusBox, "Intervalle DoT / HoT (secondes)",
    "stackThresholdStatusTick", st.tickIntervalMs == null ? 1 : humanTacticalMsToSecondsV1(st.tickIntervalMs),
    {number:true,min:0.1,step:"0.1"});
  const stChannel = addField(statusBox, "Canal DoT", "stackThresholdStatusChannel", st.channel ?? "physical");
  const stStat = addField(statusBox, "ID statistique", "stackThresholdStatusStatId", st.statId ?? "force");
  const immunity = document.createElement("label");
  immunity.className = "check";
  const intangible = document.createElement("input");
  intangible.type = "checkbox";
  intangible.dataset.stackThresholdStatusIntangible = "true";
  intangible.checked = st.intangible === true;
  immunity.append(intangible, document.createTextNode("Immatériel (immunité dégâts et malus)"));
  statusBox.append(immunity);
  const reflectionSubform = appendReflectionAuthorControlsV1(statusBox, st, "stack-result");
  const note = document.createElement("small");
  note.className = "note";
  note.textContent = "Le buff/malus se crée dans le moteur de statuts existant. Les autres types d'effets utilisent les mêmes règles de combat.";
  statusBox.append(note);
  config.append(amountBox, damageChannelBox, tagsBox, markerBox, statusBox);
  row.append(header, config);
  host.append(row);
  function sync() {
    const k = kind.value;
    amountBox.hidden = !["damage","heal","energy_restore","energy_drain"].includes(k);
    damageChannelBox.hidden = k !== "damage";
    tagsBox.hidden = !["cleanse","dispel"].includes(k);
    markerBox.hidden = k !== "apply_marker";
    statusBox.hidden = k !== "apply_status";
    const sk = stKind.value;
    stAmount.parentElement.hidden = ![
      "stat_modifier","approach_time_modifier","energy_regen_modifier",
      "skill_cooldown_rate_modifier","damage_over_time","heal_over_time",
      "shield","damage_reflection","heal_inversion"
    ].includes(sk);
    stTick.parentElement.hidden = !["damage_over_time","heal_over_time"].includes(sk);
    stChannel.parentElement.hidden = sk !== "damage_over_time";
    stStat.parentElement.hidden = sk !== "stat_modifier";
    immunity.hidden = sk !== "immunity";
    reflectionSubform.hidden = sk !== "damage_reflection";
    if (sk === "heal_inversion") pol.value = "detrimental";
    if (sk === "projectile_mirror" || (sk === "immunity" && intangible.checked)) {
      pol.value = "beneficial";
    }
    if (sk === "immunity" && intangible.checked) {
      // The native immunity contract requires both domains.
    }
  }
  kind.addEventListener("change",sync);
  stKind.addEventListener("change",()=>{
    pol.value = ["heal_inversion","damage_over_time","stun","immobilize","silence","taunt"]
      .includes(stKind.value) ? "detrimental" : "beneficial";
    sync();
  });
  intangible.addEventListener("change",sync);
  remove.addEventListener("click",()=>row.remove());
  sync();
  return row;
}

function readStackThresholdEffectRowsV1(host, root = null) {
  return [...host.querySelectorAll("[data-stack-threshold-effect-row]")].map(row => {
    const field = name => row.querySelector("[data-" + name + "]")?.value;
    const kind = field("stack-threshold-effect-kind");
    const targetScope = field("stack-threshold-effect-scope");
    if(kind === "apply_marker") {
      const pick=row.querySelector("[data-trigger-marker-pick]");
      const original=pick?.dataset.originalMarker ? JSON.parse(pick.dataset.originalMarker) : null;
      const marker=(root && captureMarkerOptionsV1(root).find(m=>m.id===pick?.value)) ?? (original?.id===pick?.value ? original : null);
      if(!marker) throw new RangeError("Choisir un marqueur pour le déclencheur");
      return {kind,targetScope,marker,charges:Number(field("trigger-marker-charges"))};
    }
    if (kind === "cleanse" || kind === "dispel") {
      return {kind,targetScope,statusTags:commaValuesV1(field("stack-threshold-tags"))};
    }
    if (kind === "apply_status") {
      const sk = field("stack-threshold-status-kind");
      const amount = Number(field("stack-threshold-status-amount"));
      const st = {
        id: field("stack-threshold-status-id"), kind:sk,
        polarity:field("stack-threshold-status-polarity"),
        durationSeconds:Number(field("stack-threshold-status-duration")),
        stacking:"replace"
      };
      if (sk === "stat_modifier") {
        st.statId = field("stack-threshold-status-stat-id");
        st.deltaPoints = amount;
      } else if (["approach_time_modifier","energy_regen_modifier","skill_cooldown_rate_modifier"].includes(sk)) {
        st.modifierPct = amount;
      } else if (["damage_over_time","heal_over_time"].includes(sk)) {
        st.amount = amount;
        st.tickSeconds = Number(field("stack-threshold-status-tick"));
        if (sk === "damage_over_time") st.channel = field("stack-threshold-status-channel");
      } else if (sk === "shield") {
        st.amount = amount;
      } else if (sk === "heal_inversion") {
        st.percent = amount;
      } else if (sk === "damage_reflection") {
        st.percent = amount;
        readReflectionAuthorControlsV1(row.querySelector('[data-reflection-controls="stack-result"]'), st);
      } else if (sk === "immunity") {
        st.domains = ["damage","negative_status"];
        if (row.querySelector("[data-stack-threshold-status-intangible]")?.checked) st.intangible = true;
      }
      return {kind,targetScope,status:st};
    }
    return {kind,targetScope,amount:Number(field("stack-threshold-amount")),
      ...(kind === "damage" ? {channel:field("stack-threshold-channel") || null} : {})};
  });
}

function syncHumanSkillEffectRowV1(
  row
) {
  const kind = row.querySelector(
    "[data-skill-effect-kind]"
  ).value;

  const scope = row.querySelector(
    "[data-skill-effect-scope]"
  );
  if (scope) {
    const allActive=Array.from(scope.options).find(option=>option.value==="all_active");
    if(allActive)allActive.hidden=!["apply_marker","consume_marker"].includes(kind);
    if(scope.value==="all_active"&&allActive?.hidden)scope.value="target";
    if (kind === "scheduled_effect" || kind === "life_steal" || kind === "force_reserve_switch" || kind === "ally_reserve_relay") {
      scope.value = kind === "life_steal" ? "self" : "target";
      scope.disabled = true;
    } else {
      scope.disabled = false;
    }
  }

  for (const node of row.querySelectorAll(
    "[data-skill-effect-config-kind]"
  )) {
    const kinds = node.dataset
      .skillEffectConfigKind
      .split(",")
      .map((value) => value.trim());
    node.hidden = !kinds.includes(kind);
  }

  const statusKind =
    row.querySelector(
      "[data-skill-status-kind]"
    )?.value ?? "";

  const statusPolarity = row.querySelector("[data-skill-status-polarity]");
  const sleepToggle=row.querySelector("[data-skill-status-sleep-until-damage]");
  const sleeping=statusKind==="stun" && sleepToggle?.checked===true;
  const sleepField=sleepToggle?.parentElement;
  if(sleepField)sleepField.hidden=statusKind!=="stun";
  const secondsField=row.querySelector("[data-skill-status-duration-seconds]")?.parentElement;
  if(secondsField)secondsField.hidden=sleeping;
  const intangibleToggle = row.querySelector("[data-skill-status-intangible]");
  const intangibleSelected = statusKind === "immunity" && intangibleToggle?.checked === true;
  for (const domain of row.querySelectorAll("[data-skill-status-immunity-domain]")) {
    if (intangibleSelected) domain.checked = true;
    domain.disabled = intangibleSelected;
  }
  if (statusPolarity && (sleeping || statusKind === "heal_inversion" || statusKind === "projectile_mirror" || statusKind === "auto_dodge" || intangibleSelected)) {
    statusPolarity.value = sleeping || statusKind === "heal_inversion" ? "detrimental" : "beneficial";
    statusPolarity.disabled = true;
  } else if (statusPolarity) {
    statusPolarity.disabled = false;
  }

  for (const node of row.querySelectorAll(
    "[data-skill-status-config-kind]"
  )) {
    const kinds = node.dataset
      .skillStatusConfigKind
      .split(",")
      .map((value) => value.trim());
    node.hidden = !kinds.includes(statusKind);
  }

  const triggerHost = row.querySelector("[data-triggered-buff-effects-host]");
  if (statusKind === "triggered_buff" && triggerHost && triggerHost.children.length === 0) {
    row.querySelector('[data-skill-status-config-kind="triggered_buff"] button')?.click();
  }
  const zoneEffectKind=row.querySelector("[data-skill-zone-effect-kind]")?.value ?? "damage";
  for(const node of row.querySelectorAll("[data-skill-zone-effect-config-kind]")){
    node.hidden = !node.dataset.skillZoneEffectConfigKind.split(",").includes(zoneEffectKind);
  }
  const zoneStatusKind=row.querySelector("[data-skill-zone-status-kind]")?.value ?? "stat_modifier";
  const zonePolarity=row.querySelector("[data-skill-zone-status-polarity]");
  if(zonePolarity){
    if(zoneStatusKind==="heal_inversion")zonePolarity.value="detrimental";
    zonePolarity.disabled=zoneStatusKind==="heal_inversion";
  }
  for(const node of row.querySelectorAll("[data-skill-zone-status-config-kind]")){
    node.hidden = !node.dataset.skillZoneStatusConfigKind.split(",").includes(zoneStatusKind);
  }
  const zoneBehavior=row.querySelector("[data-skill-zone-status-behavior]");
  if (zoneBehavior) zoneBehavior.disabled = zoneEffectKind !== "apply_status";
  // A bound status lives exactly as long as its zone occupancy. Preserve the
  // authored duration field for on_enter without making it look authoritative.
  const zoneBound = kind === "persistent_zone" &&
    zoneEffectKind === "apply_status" &&
    zoneBehavior?.value === "while_inside";
  const zoneDurationField=row.querySelector("[data-skill-zone-status-duration-field]");
  const zoneDurationNote=row.querySelector("[data-skill-zone-status-duration-note]");
  if (zoneDurationField) zoneDurationField.hidden = zoneBound;
  if (zoneDurationNote) zoneDurationNote.hidden = !zoneBound;
  const zonePersist=row.querySelector("[data-skill-zone-persist-after-recall]");
  if (zonePersist) zonePersist.disabled = zoneEffectKind !== "apply_status";
  const zoneStacks=row.querySelector("[data-skill-zone-status-max-stacks-field]");
  const zoneStacking=row.querySelector("[data-skill-zone-status-stacking]")?.value;
  if (zoneStacks) zoneStacks.hidden = zoneStacking !== "stack";

  const stackingSelect = row.querySelector("[data-skill-status-stacking]");
  if (stackingSelect) {
    // Triggered buffs have one lifetime, never independent stacks. A
    // switch from a stack-counter must not silently create invalid data.
    const stackOption = [...stackingSelect.options].find(option => option.value === "stack");
    if (stackOption) stackOption.disabled = statusKind === "triggered_buff";
    if (statusKind === "triggered_buff" && stackingSelect.value === "stack") {
      stackingSelect.value = "refresh";
    }
  }
  const stacking = stackingSelect?.value ?? "refresh";
  const maxStacks = row.querySelector(
    "[data-skill-status-max-stacks-field]"
  );
  if (maxStacks) {
    maxStacks.hidden = stacking !== "stack";
  }
  const thresholdEnabled = row.querySelector("[data-stack-threshold-enabled]");
  const thresholdSettings = row.querySelector("[data-stack-threshold-settings]");
  if (thresholdEnabled) thresholdEnabled.disabled = stacking !== "stack";
  if (thresholdSettings) thresholdSettings.hidden = stacking !== "stack" || thresholdEnabled?.checked !== true;

  syncHumanStatusVisualFieldsV1(
    row
  );
}

export function nextHumanTacticalStatusIdV1(existingIds = []) {
  const taken = new Set(
    [...existingIds].map((x) => String(x ?? "").trim())
  );
  let next = 1;
  while (taken.has("status-" + next)) next += 1;
  return "status-" + next;
}

export function nextHumanTacticalZoneIdV1(existingIds = []) {
  const taken = new Set(existingIds.map(id => String(id ?? "").trim()));
  let next = 1;
  while (taken.has("zone-" + next)) next += 1;
  return "zone-" + next;
}

// Creatures of the active universe, offered by « Invoquer une créature ».
let summonCreatureChoicesV1 = () => [];
function fillSummonCreatureSelectV1(select, selected = select.value) {
  const choices = summonCreatureChoicesV1();
  if (selected && !choices.some(choice => choice.id === selected))
    choices.push({id:selected,name:selected+" (introuvable)"});
  select.textContent = "";
  for (const choice of choices) createOption(select, choice.id, choice.name);
  if (selected) select.value = selected;
}

function summonCreatureFieldsV1(effect) {
  const box = document.createElement("div");
  box.className = "skill-status-config__grid";
  box.dataset.skillSummonCreatureBox = "true";
  const creature = document.createElement("select");
  creature.dataset.skillSummonCreature = "true";
  fillSummonCreatureSelectV1(creature, effect?.creatureId ?? "");
  creature.addEventListener("focus", () => fillSummonCreatureSelectV1(creature));
  const count = document.createElement("select");
  count.dataset.skillSummonCount = "true";
  for (const value of [1,2,3]) createOption(count, String(value), String(value));
  count.value = String(effect?.count ?? 1);
  const note = document.createElement("p");
  note.className = "note";
  note.textContent = "La créature rejoint ton camp au niveau du lanceur, dirigée par l'IA (3 renforts au plus par camp). Elle n'est pas capturable et ne compte pas pour la victoire.";
  box.append(
    tacticalFieldV1("Créature invoquée", creature),
    tacticalFieldV1("Combien", count),
    tacticalFieldV1("Durée en secondes (0 = jusqu'au K.O.)",
      tacticalNumberInputV1("skillSummonDurationSeconds",
        effect?.durationMs && effect?.entityKind === "creature" ? effect.durationMs/1000 : 0,{min:0,step:1})),
    note
  );
  return box;
}

function appendHumanSkillEffectV1(
  root,
  effect = null,
  statRegistry = null,
  statusPresentation = null,
  hostSelector = "[data-skill-effects-host]"
) {
  const host = one(root, hostSelector);
  const row = document.createElement("div");
  row.className = "skill-effect-row";
  row.dataset.skillEffectRow = "true";

  const header = document.createElement("div");
  header.className = "skill-effect-row__header";

  const kind = document.createElement("select");
  kind.dataset.skillEffectKind = "true";
  for (const value of SKILL_EFFECT_V1_KINDS) {
    createOption(
      kind,
      value,
      tacticalEffectKindLabelV1(value)
    );
  }
  if (hostSelector === "[data-skill-contact-hold-effects-host]" ||
      hostSelector === "[data-skill-channeling-effects-host]" ||
      hostSelector === "[data-skill-channeling-final-effects-host]") {
    for (const option of kind.options) {
      const allowed=hostSelector === "[data-skill-channeling-effects-host]" ||
         hostSelector === "[data-skill-channeling-final-effects-host]"
        ? ["damage","heal","apply_status","apply_marker"]
        : SKILL_EFFECT_V1_KINDS.filter(k=>!["persistent_zone","scheduled_effect",
            "force_reserve_switch","ally_reserve_relay","summon_entity"].includes(k));
      option.disabled=!allowed.includes(option.value);
    }
  }

  const scope = document.createElement("select");
  scope.dataset.skillEffectScope = "true";
  for (
    const value of
    SKILL_EFFECT_V1_TARGET_SCOPES
  ) {
    createOption(
      scope,
      value,
      tacticalTargetScopeLabelV1(value)
    );
  }

  if(hostSelector==="[data-skill-channeling-effects-host]" ||
      hostSelector==="[data-skill-channeling-final-effects-host]"){
    for(const opt of scope.options)opt.disabled=!["target","self"].includes(opt.value);
  }

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "small-action";
  remove.textContent = "Retirer";
  remove.dataset.skillEffectRemove = "true";

  header.append(
    tacticalFieldV1("Effet", kind),
    tacticalFieldV1("Portée", scope),
    remove
  );

  const config = document.createElement("div");
  config.className = "skill-effect-row__config";
  const forcedNote = document.createElement("p");
  forcedNote.className = "note";
  forcedNote.dataset.skillEffectConfigKind = "force_reserve_switch";
  forcedNote.textContent = "Choisis une créature dans Réserves adverses. Elle remplace l’ennemi actif, puis reçoit les autres effets de cette capacité (ajoute un effet « Poser des marqueurs »). Le rappel volontaire de l’ennemi reste indépendant.";
  config.append(forcedNote);
  const relayBox=document.createElement("div");
  relayBox.className="skill-status-config__grid";
  relayBox.dataset.skillEffectConfigKind="ally_reserve_relay";
  const relayInfo=document.createElement("p");relayInfo.className="note";
  relayInfo.textContent="Choisir sa propre réserve, même KO : +PV (plafond max), +% dégâts universels, puis échange atomique. Respecte le verrou de rappel et le cooldown normal.";
  relayBox.append(
    tacticalFieldV1("PV restaurés / réanimation",tacticalNumberInputV1("skillEffectRelayHeal",effect?.healAmount??100,{min:1,step:1})),
    tacticalFieldV1("Tous dégâts infligés (%)",tacticalNumberInputV1("skillEffectRelayDamagePct",effect?.outgoingDamagePct??20,{min:0,max:100,step:1})),
    tacticalFieldV1("Durée du bonus (secondes)",tacticalNumberInputV1("skillEffectRelayDurationSeconds",Math.round((effect?.durationMs??30000)/1000),{min:0.1,max:120,step:0.1})),
    relayInfo
  );
  const markerFields = captureMarkerEffectFieldsV1(root,effect);

  const amount = tacticalNumberInputV1(
    "skillEffectAmount",
    effect?.amount ?? 0,
    { min: 0, step: "0.1" }
  );
  const amountField = tacticalFieldV1(
    "Valeur",
    amount
  );
  amountField.dataset.skillEffectConfigKind =
    "damage,heal,energy_restore,energy_drain";

  const lifePercent = tacticalNumberInputV1(
    "skillEffectLifeStealPercent", effect?.percent ?? 50,
    {min:0,max:100,step:"1"}
  );
  const lifeMaximum = tacticalNumberInputV1(
    "skillEffectLifeStealMaxHeal", effect?.maxHeal ?? "",
    {min:0,step:"0.1"}
  );
  const lifePercentField = tacticalFieldV1(
    "Drain de vie : pourcentage des PV réellement perdus par les ennemis", lifePercent
  );
  lifePercentField.dataset.skillEffectConfigKind = "life_steal";
  const lifeMaximumField = tacticalFieldV1(
    "Plafond de soin par utilisation (vide = sans plafond)", lifeMaximum
  );
  lifeMaximumField.dataset.skillEffectConfigKind = "life_steal";
  const lifeNote = document.createElement("small");
  lifeNote.className = "note";
  lifeNote.dataset.skillEffectConfigKind = "life_steal";
  lifeNote.textContent = "Un coup esquivé, immunisé ou entièrement absorbé ne soigne pas. Le soin dépend des vrais PV retirés par l'attaque et ses dégâts immédiats, pas des zones et DoT.";

  const channel = humanElementChannelSelectV1(
    root,statRegistry,"skillEffectChannel",effect?.channel??"",{sameSkill:true}
  );
  const channelField = tacticalFieldV1(
    "Canal / élément",
    channel
  );
  channelField.dataset.skillEffectConfigKind =
    "damage";

  const ignoreResistance = tacticalNumberInputV1(
    "skillEffectIgnoreResistancePct",
    effect?.ignoreResistancePct ?? 0,
    { min: 0, max: 100, step: "5" }
  );
  const ignoreResistanceField = tacticalFieldV1(
    "Ignorer la résistance du canal (Feu, Physique, Eau… %) ",
    ignoreResistance
  );
  ignoreResistanceField.dataset.skillEffectConfigKind = "damage";

  const ignoreDefense = tacticalNumberInputV1(
    "skillEffectIgnoreDamageReductionPct",
    effect?.ignoreDamageReductionPct ?? 0,
    { min: 0, max: 100, step: "5" }
  );
  const ignoreDefenseField = tacticalFieldV1(
    "Ignorer la défense globale (%)",
    ignoreDefense
  );
  ignoreDefenseField.dataset.skillEffectConfigKind = "damage";

  // Presentation-only convenience: write the existing two authoritative
  // SkillEffect fields together. There is deliberately no third saved value.
  const ignoreAll = tacticalNumberInputV1(
    "skillEffectIgnoreAllMitigationPct",
    Number(ignoreResistance.value) === Number(ignoreDefense.value)
      ? ignoreResistance.value
      : "",
    { min: 0, max: 100, step: "5" }
  );
  const ignoreAllField = tacticalFieldV1(
    "Ignorer toutes les résistances (%)",
    ignoreAll
  );
  ignoreAllField.dataset.skillEffectConfigKind = "damage";

  const advancedPenetration = document.createElement("details");
  advancedPenetration.dataset.skillEffectConfigKind = "damage";
  const advancedTitle = document.createElement("summary");
  advancedTitle.textContent =
    "Réglages avancés : résistance du canal et défense globale";
  advancedPenetration.append(
    advancedTitle,
    ignoreResistanceField,
    ignoreDefenseField
  );
  if (Number(ignoreResistance.value) !== Number(ignoreDefense.value)) {
    advancedPenetration.open = true;
    ignoreAll.placeholder = "Personnalisé";
  }
  ignoreAll.addEventListener("input", () => {
    if (ignoreAll.value === "") return;
    const pct = Number(ignoreAll.value);
    if (!Number.isFinite(pct) || pct < 0 || pct > 100) return;
    ignoreResistance.value = ignoreAll.value;
    ignoreDefense.value = ignoreAll.value;
  });
  const syncMaster = () => {
    ignoreAll.value =
      Number(ignoreResistance.value) === Number(ignoreDefense.value)
        ? ignoreResistance.value : "";
  };
  ignoreResistance.addEventListener("input", syncMaster);
  ignoreDefense.addEventListener("input", syncMaster);

  const penetrationNote = document.createElement("small");
  penetrationNote.dataset.skillEffectConfigKind = "damage";
  penetrationNote.className = "note";
  penetrationNote.textContent =
    "0 % : défenses normales ; 100 % : ignore la résistance physique/élémentaire du coup et la défense globale. Les boucliers et immunités restent actifs.";

  const filterTags = tacticalTextInputV1(
    "skillEffectStatusTags",
    (effect?.statusTags ?? []).join(", ")
  );
  const filterTagsField = tacticalFieldV1(
    "Tags à cibler (séparés par des virgules)",
    filterTags
  );
  filterTagsField.dataset.skillEffectConfigKind =
    "cleanse,dispel";
  const slowOnly=document.createElement("input");slowOnly.type="checkbox";
  slowOnly.dataset.skillEffectCleanseSlowOnly="true";
  slowOnly.checked=effect?.slowOnly===true;
  const slowOnlyField=tacticalFieldV1("Retirer uniquement les ralentissements",slowOnly);
  slowOnlyField.dataset.skillEffectConfigKind="cleanse";

  const statusBox =
    document.createElement("div");
  statusBox.className = "skill-status-config";
  statusBox.dataset.skillEffectConfigKind =
    "apply_status";

  const status = effect?.status ?? {};

  const statusId = tacticalTextInputV1(
    "skillStatusId",
    status.id ?? nextHumanTacticalStatusIdV1(
      [...host.querySelectorAll("[data-skill-status-id]")]
        .map((input) => input.value)
    )
  );
  // Existing author IDs remain stable, but are not an editing requirement.
  statusId.type = "hidden";
  const statusKind =
    document.createElement("select");
  statusKind.dataset.skillStatusKind = "true";
  for (const value of STATUS_EFFECT_V1_KINDS) {
    createOption(
      statusKind,
      value,
      tacticalStatusKindLabelV1(value)
    );
  }

  const polarity =
    document.createElement("select");
  polarity.dataset.skillStatusPolarity =
    "true";
  for (
    const value of
    STATUS_EFFECT_V1_POLARITIES
  ) {
    createOption(
      polarity,
      value,
      tacticalPolarityLabelV1(value)
    );
  }

  const duration =
    tacticalNumberInputV1(
      "skillStatusDurationSeconds",
      status.durationMs == null
        ? 3
        : humanTacticalMsToSecondsV1(
            status.durationMs
          ),
      { min: 0.1, step: "0.1" }
    );

  const sleepMode=document.createElement("input");
  sleepMode.type="checkbox";
  sleepMode.dataset.skillStatusSleepUntilDamage="true";
  sleepMode.checked=status.kind==="stun" && status.durationModel==="until_damage";
  const stacking =
    document.createElement("select");
  stacking.dataset.skillStatusStacking =
    "true";
  for (
    const value of
    STATUS_EFFECT_V1_STACKING
  ) {
    createOption(
      stacking,
      value,
      tacticalStackingLabelV1(value)
    );
  }

  const maxStacks =
    tacticalNumberInputV1(
      "skillStatusMaxStacks",
      status.maxStacks ?? 2,
      { min: 1, step: "1" }
    );
  const maxStacksField = tacticalFieldV1(
    "Stacks max",
    maxStacks
  );
  maxStacksField.dataset
    .skillStatusMaxStacksField = "true";

  row.dataset.skillStatusStoredTags =
    JSON.stringify(
      Array.isArray(status.tags)
        ? status.tags
        : []
    );

  const common = document.createElement("div");
  common.className = "skill-status-config__grid";
  common.append(
    statusId,
    tacticalFieldV1("Type de statut", statusKind),
    tacticalFieldV1("Polarité", polarity),
    tacticalFieldV1("Durée (secondes)", duration),
    tacticalFieldV1("Sommeil — se réveille après perte de PV (sans minuterie)", sleepMode),
    tacticalFieldV1("Stacking", stacking),
    maxStacksField
  );

  const statId = document.createElement("select");
  statId.dataset.skillStatusStatId = "true";
  fillStatusStatSelectV1(
    statId,
    statRegistry,
    status.statId ?? ""
  );
  const deltaPoints =
    tacticalNumberInputV1(
      "skillStatusDeltaPoints",
      status.deltaPoints ?? 0,
      { step: "0.1" }
    );
  const movingCondition = document.createElement("select");
  movingCondition.dataset.skillStatusActivationCondition = "true";
  createOption(movingCondition, "always", "Toujours pendant le buff");
  createOption(movingCondition, "moving", "Uniquement pendant le déplacement réel");
  movingCondition.value = status.activationCondition ?? "always";
  const statConfig = document.createElement("div");
  statConfig.className =
    "skill-status-config__specific";
  statConfig.dataset.skillStatusConfigKind =
    "stat_modifier";
  statConfig.append(
    tacticalFieldV1("Statistique", statId),
    tacticalFieldV1("Variation en points", deltaPoints),
    tacticalFieldV1("Activation du bonus", movingCondition),
    (() => { const note = document.createElement("small"); note.className = "note";
      note.textContent = "Armure de roulement : Statistique = Défense, variation = +50 (10 % de réduction en plus), activation = déplacement. Le buff doit être actif : bonus pendant le trajet, jamais à l'arrêt.";
      return note; })()
  );

  const outgoingDamagePctInput=tacticalNumberInputV1(
    "skillStatusOutgoingDamageModifierPct",status.modifierPct??-30,{step:"1"}
  );
  const outgoingDamageConfig=document.createElement("div");
  outgoingDamageConfig.className="skill-status-config__specific";
  outgoingDamageConfig.dataset.skillStatusConfigKind="outgoing_damage_modifier";
  outgoingDamageConfig.append(tacticalFieldV1("Dégâts infligés, tous éléments (%) — négatif = malus",outgoingDamagePctInput));
  const incomingEffectPct=tacticalNumberInputV1("skillStatusIncomingEffectModifierPct",status.modifierPct??30,{step:"1"});
  const incomingEffectScope=document.createElement("select");
  incomingEffectScope.dataset.skillStatusIncomingEffectPolarity="true";
  for(const [id,label] of [["detrimental","Négatifs — dégâts reçus"],["beneficial","Positifs — soins reçus"],["both","Les deux — dégâts et soins reçus"]]) createOption(incomingEffectScope,id,label);
  incomingEffectScope.value=status.affectedPolarity??"detrimental";
  const inversionPct=tacticalNumberInputV1("skillStatusHealInversionPercent",status.percent??100,
    {min:0,max:100,step:"1"});
  const inversionConfig=document.createElement("div");
  inversionConfig.className="skill-status-config__specific";
  inversionConfig.dataset.skillStatusConfigKind="heal_inversion";
  inversionConfig.append(tacticalFieldV1("Part des soins convertie en dégâts (%)",inversionPct));
  const inversionNote=document.createElement("small");inversionNote.className="note";
  inversionNote.textContent="Soin direct, périodique ou vol de vie : la partie convertie devient des dégâts, le reste soigne. Boucliers et immunités restent actifs. Purification possible.";
  inversionConfig.append(inversionNote);
  const incomingEffectConfig=document.createElement("div");
  incomingEffectConfig.className="skill-status-config__specific";
  incomingEffectConfig.dataset.skillStatusConfigKind="incoming_effect_modifier";
  incomingEffectConfig.append(tacticalFieldV1("Variation de puissance reçue (%) — positif = amplification",incomingEffectPct),
    tacticalFieldV1("Effets concernés",incomingEffectScope));
  const incomingNote=document.createElement("small");incomingNote.className="note";
  incomingNote.textContent="Affecte les dégâts et/ou les soins PV reçus (directs, périodiques, zones et drain), indépendamment des défenses. N'amplifie pas la durée des autres statuts.";
  incomingEffectConfig.append(incomingNote);
  const approachPct = tacticalNumberInputV1(
    "skillStatusApproachModifierPct", status.modifierPct ?? 50, { step: "1" }
  );
  const approachConfig = document.createElement("div");
  approachConfig.className = "skill-status-config__specific";
  approachConfig.dataset.skillStatusConfigKind = "approach_time_modifier";
  const approachNote = document.createElement("p");
  approachNote.textContent = "Positif : trajet plus lent ; négatif : plus rapide. +50 % transforme 1,3 s en 1,95 s. Agit sur les approches au sol et aériennes et/ou sur le vol des projectiles de la créature, indépendamment de la préparation et du cooldown.";
  const approachTarget = document.createElement("select");
  approachTarget.dataset.skillStatusApproachAppliesTo = "true";
  for (const [id,label] of [["approach","Approches au sol / aériennes de la créature"],
    ["projectile","Projectiles lancés par la créature"],["all","Les deux"]]) createOption(approachTarget,id,label);
  approachTarget.value = status.appliesTo ?? "approach";
  approachConfig.append(tacticalFieldV1("Variation du temps de trajet (%)", approachPct),
    tacticalFieldV1("Trajets concernés", approachTarget), approachNote);

  const energyRegenPct = tacticalNumberInputV1(
    "skillStatusEnergyRegenModifierPct", status.modifierPct ?? 100, {step:"5"}
  );
  const energyRegenConfig = document.createElement("div");
  energyRegenConfig.className = "skill-status-config__specific";
  energyRegenConfig.dataset.skillStatusConfigKind = "energy_regen_modifier";
  energyRegenConfig.append(
    tacticalFieldV1("Bonus de régénération d'énergie (%)", energyRegenPct),
    (() => { const note = document.createElement("p"); note.className = "note";
      note.textContent = "+100 % : double l’énergie à chaque récupération, -50 % : moitié ; 0 % : aucun changement. Le temps entre ticks ne change pas. Fin du buff : retour au réglage de base.";
      return note; })()
  );

  const skillCooldownPct = tacticalNumberInputV1(
    "skillStatusCooldownRateModifierPct", status.modifierPct ?? 100, {step:"5"}
  );
  const skillCooldownConfig = document.createElement("div");
  skillCooldownConfig.className = "skill-status-config__specific";
  skillCooldownConfig.dataset.skillStatusConfigKind = "skill_cooldown_rate_modifier";
  const skillCooldownHelp = document.createElement("p");
  skillCooldownHelp.className = "note";
  skillCooldownHelp.textContent = "+100 % : recharge 2× plus rapide, -50 % : moitié de la vitesse, -100 % : pause. Les compétences déjà en recharge accélèrent aussi. Le progrès acquis est conservé à la fin du statut.";
  skillCooldownConfig.append(
    tacticalFieldV1("Vitesse de recharge des compétences (%)", skillCooldownPct),
    skillCooldownHelp
  );

  const statusAmount =
    tacticalNumberInputV1(
      "skillStatusAmount",
      status.amount ?? 1,
      { min: 0, step: "0.1" }
    );
  const tickSeconds =
    tacticalNumberInputV1(
      "skillStatusTickSeconds",
      status.tickIntervalMs == null
        ? 1
        : humanTacticalMsToSecondsV1(
            status.tickIntervalMs
          ),
      { min: 0.1, step: "0.1" }
    );
  const statusChannel =
    tacticalDamageElementSelectV1(
      root,statRegistry,"skillStatusChannel",status.channel??""
    );

  const dotMovement = document.createElement("select");
  dotMovement.dataset.skillStatusDotActivation = "true";
  createOption(dotMovement,"always","Pendant toute la durée");
  createOption(dotMovement,"moving","Uniquement pendant le déplacement réel");
  dotMovement.value = status.activationCondition ?? "always";
  const silenceScope = document.createElement("select");
  silenceScope.dataset.skillStatusSilenceScope = "true";
  createOption(silenceScope,"ranged","Compétences à distance (historique)");
  createOption(silenceScope,"offensive","Toutes les compétences offensives");
  silenceScope.value = status.silenceScope ?? "ranged";
  const silenceConfig = document.createElement("div");
  silenceConfig.className = "skill-status-config__specific";
  silenceConfig.dataset.skillStatusConfigKind = "silence";
  silenceConfig.append(tacticalFieldV1("Compétences bloquées",silenceScope));
  const dotConfig = document.createElement("div");
  dotConfig.className =
    "skill-status-config__specific";
  dotConfig.dataset.skillStatusConfigKind =
    "damage_over_time";
  dotConfig.append(
    tacticalFieldV1(
      "Dégâts à chaque intervalle",
      statusAmount
    ),
    tacticalFieldV1(
      "Intervalle (secondes)",
      tickSeconds
    ),
    tacticalFieldV1(
      "Élément des dégâts",
      statusChannel
    ),
    tacticalFieldV1("Activation des dégâts",dotMovement)
  );

  const hotAmount =
    tacticalNumberInputV1(
      "skillStatusHotAmount",
      status.amount ?? 1,
      { min: 0, step: "0.1" }
    );
  const hotTick =
    tacticalNumberInputV1(
      "skillStatusHotTickSeconds",
      status.tickIntervalMs == null
        ? 1
        : humanTacticalMsToSecondsV1(
            status.tickIntervalMs
          ),
      { min: 0.1, step: "0.1" }
    );
  const hotConfig = document.createElement("div");
  hotConfig.className =
    "skill-status-config__specific";
  hotConfig.dataset.skillStatusConfigKind =
    "heal_over_time";
  hotConfig.append(
    tacticalFieldV1("Soin par tick", hotAmount),
    tacticalFieldV1(
      "Intervalle (secondes)",
      hotTick
    )
  );

  const shieldAmount =
    tacticalNumberInputV1(
      "skillStatusShieldAmount",
      status.amount ?? 1,
      { min: 0, step: "0.1" }
    );
  const shieldConfig =
    document.createElement("div");
  shieldConfig.className =
    "skill-status-config__specific";
  shieldConfig.dataset.skillStatusConfigKind =
    "shield";
  shieldConfig.append(
    tacticalFieldV1(
      "Points de bouclier",
      shieldAmount
    )
  );

  const reflectionPercent = tacticalNumberInputV1(
    "skillStatusReflectionPercent",
    status.percent ?? 25,
    { min: 0, max: 100, step: "1" }
  );
  const reflectionConfig = document.createElement("div");
  reflectionConfig.className = "skill-status-config__specific";
  reflectionConfig.dataset.skillStatusConfigKind = "damage_reflection";
  reflectionConfig.append(
    tacticalFieldV1("Dégâts réellement reçus renvoyés (%)", reflectionPercent)
  );
  appendReflectionAuthorControlsV1(reflectionConfig, status, "main");

  const mirrorHelp = document.createElement("small");
  mirrorHelp.className = "note";
  mirrorHelp.dataset.skillStatusConfigKind = "projectile_mirror";
  mirrorHelp.textContent = "Renvoie les projectiles directs après leur collision réelle avec le miroir. Le projectile doit ensuite rencontrer son lanceur pour lui infliger des dégâts. Sans effet sur le renvoi de dégâts en %. Il est possible de choisir un visuel persistant du statut ci-dessous.";

  const immunityConfig =
    document.createElement("div");
  immunityConfig.className =
    "skill-status-config__specific";
  immunityConfig.dataset.skillStatusConfigKind =
    "immunity";

  for (const [value, label] of [
    ["damage", "Immunité aux dégâts"],
    [
      "negative_status",
      "Immunité aux états négatifs"
    ]
  ]) {
    const field =
      document.createElement("label");
    field.className = "check";
    const input =
      document.createElement("input");
    input.type = "checkbox";
    input.value = value;
    input.dataset
      .skillStatusImmunityDomain =
        "true";
    input.checked =
      (status.domains ?? [
        "damage",
        "negative_status"
      ]).includes(value);
    field.append(
      input,
      document.createTextNode(label)
    );
    immunityConfig.append(field);
  }
  const intangibleLabel = document.createElement("label");
  intangibleLabel.className = "check";
  const intangibleInput = document.createElement("input");
  intangibleInput.type = "checkbox";
  intangibleInput.dataset.skillStatusIntangible = "true";
  intangibleInput.checked = status.intangible === true;
  intangibleLabel.append(intangibleInput, document.createTextNode(
    "Immatériel : traverse les dégâts et malus ordinaires (sauf attaque explicitement compatible)"
  ));
  immunityConfig.append(intangibleLabel);

  const statusVisualBox =
    document.createElement("div");
  statusVisualBox.className =
    "skill-status-visual-config";

  const statusVisualMode =
    document.createElement("select");
  statusVisualMode.dataset.skillStatusVisualMode =
    "true";
  for (const [value, label] of [
    ["none", "Aucun"],
    ["tint", "Coloration du modèle"],
    ["sprite", "Sprite autour du modèle"],
    ["both", "Sprite + coloration"]
  ]) {
    createOption(
      statusVisualMode,
      value,
      label
    );
  }

  const statusTintColor =
    document.createElement("input");
  statusTintColor.type = "color";
  statusTintColor.dataset.skillStatusTintColor =
    "true";
  statusTintColor.value =
    statusPresentation?.tintColor ??
    defaultHumanStatusTintColorV1(
      status
    );

  // Palette de démarrage et choix hexadécimal libre partagent le même
  // champ couleur canonique du modèle, sans deuxième registre.
  const statusTintColorPreset = document.createElement("select");
  statusTintColorPreset.dataset.skillStatusTintColorPreset = "true";
  const tintPalette = [
    ["#000000", "Noir"], ["#ffffff", "Blanc"],
    ["#ef4444", "Rouge"], ["#22c55e", "Vert"],
    ["#3b82f6", "Bleu"], ["#facc15", "Jaune"],
    ["#f97316", "Orange"], ["#a855f7", "Violet"],
    ["#ec4899", "Rose"], ["#06b6d4", "Cyan"],
    ["#6b7280", "Gris"], ["#92400e", "Brun"]
  ];
  createOption(statusTintColorPreset, "custom", "Personnalisée");
  for (const [hex, label] of tintPalette) {
    createOption(statusTintColorPreset, hex, label);
  }
  statusTintColorPreset.value = tintPalette.some(([hex]) => hex === statusTintColor.value.toLowerCase())
    ? statusTintColor.value.toLowerCase() : "custom";
  statusTintColorPreset.addEventListener("change", () => {
    if (statusTintColorPreset.value !== "custom") {
      statusTintColor.value = statusTintColorPreset.value;
    }
  });
  statusTintColor.addEventListener("input", () => {
    statusTintColorPreset.value = tintPalette.some(([hex]) => hex === statusTintColor.value.toLowerCase())
      ? statusTintColor.value.toLowerCase() : "custom";
  });

  const statusTintOpacity =
    tacticalNumberInputV1(
      "skillStatusTintOpacity",
      statusPresentation?.tintOpacity ??
        0.35,
      {
        min: 0,
        max: 1,
        step: "0.05"
      }
    );

  const statusTintBlinkEnabled = document.createElement("input");
  statusTintBlinkEnabled.type = "checkbox";
  statusTintBlinkEnabled.dataset.skillStatusTintBlinkEnabled = "true";
  statusTintBlinkEnabled.checked = statusPresentation?.tintBlinkEnabled === true;

  const statusTintBlinkPeriodMs = tacticalNumberInputV1(
    "skillStatusTintBlinkPeriodMs",
    statusPresentation?.tintBlinkPeriodMs ?? 600,
    { min: 120, max: 5000, step: "20" }
  );

  const statusVisualAsset =
    document.createElement("select");
  statusVisualAsset.dataset.skillStatusVisualAsset =
    "true";
  populateHumanStatusVisualAssetV1(
    root,
    statusVisualAsset,
    statusPresentation?.sprite?.assetId ??
      ""
  );

  // Most status masks are shared between player and opponent. Enable the
  // second catalog selection only for asymmetric artwork (e.g. spines face/dos).
  const statusOpponentVisualEnabled = document.createElement("input");
  statusOpponentVisualEnabled.type = "checkbox";
  statusOpponentVisualEnabled.setAttribute(
    "data-skill-status-opponent-visual-enabled", "true"
  );
  statusOpponentVisualEnabled.checked =
    Boolean(statusPresentation?.sprite?.opponentAssetId);

  const statusOpponentVisualAsset = document.createElement("select");
  statusOpponentVisualAsset.setAttribute(
    "data-skill-status-opponent-visual-asset", "true"
  );
  populateHumanStatusVisualAssetV1(
    root,
    statusOpponentVisualAsset,
    statusPresentation?.sprite?.opponentAssetId ?? ""
  );

  const statusOpponentVisualLabel = document.createElement("label");
  statusOpponentVisualLabel.className = "check";
  statusOpponentVisualLabel.append(
    statusOpponentVisualEnabled,
    document.createTextNode(
      "Utiliser un sprite différent côté adversaire (facultatif)"
    )
  );
  const statusOpponentVisualField = tacticalFieldV1(
    "Sprite côté adversaire (vue de face / profil droit)",
    statusOpponentVisualAsset
  );
  const syncStatusOpponentVisualField = () => {
    statusOpponentVisualField.hidden = !statusOpponentVisualEnabled.checked;
  };
  statusOpponentVisualEnabled.addEventListener(
    "change", syncStatusOpponentVisualField
  );
  syncStatusOpponentVisualField();

  const statusVisualScale =
    tacticalNumberInputV1(
      "skillStatusVisualScale",
      statusPresentation?.sprite
        ?.displayScale ?? 1,
      {
        min: 0.25,
        max: 8,
        step: "0.05"
      }
    );

  const statusVisualOpacity =
    tacticalNumberInputV1(
      "skillStatusVisualOpacity",
      (statusPresentation?.sprite?.opacity ?? 0.85) * 100,
      {
        min: 0,
        max: 100,
        step: 1
      }
    );

  const tintFields =
    document.createElement("div");
  tintFields.className =
    "skill-status-config__specific";
  tintFields.dataset.skillStatusVisualTintFields =
    "true";
  tintFields.append(
    tacticalFieldV1(
      "Palette de couleurs (noir, blanc, rouge, vert…)",
      statusTintColorPreset
    ),
    tacticalFieldV1(
      "Couleur libre du modèle",
      statusTintColor
    ),
    tacticalFieldV1(
      "Intensité coloration (0 à 1)",
      statusTintOpacity
    ),
    tacticalFieldV1(
      "Faire clignoter la coloration",
      statusTintBlinkEnabled
    ),
    tacticalFieldV1(
      "Vitesse du clignotement — cycle complet (ms)",
      statusTintBlinkPeriodMs
    )
  );

  const spriteFields =
    document.createElement("div");
  spriteFields.className =
    "skill-status-config__specific";
  spriteFields.dataset.skillStatusVisualSpriteFields =
    "true";
  spriteFields.append(
    tacticalFieldV1(
      "Sprite du statut (joueur et adversaire par défaut)",
      statusVisualAsset
    ),
    statusOpponentVisualLabel,
    statusOpponentVisualField,
    tacticalFieldV1(
      "Échelle du sprite",
      statusVisualScale
    ),
    tacticalFieldV1(
      "Opacité du sprite (%)",
      statusVisualOpacity
    )
  );

  appendStatusSpriteControlsV1(spriteFields, statusPresentation?.sprite ?? {});

  const statusModelOpacity = tacticalNumberInputV1(
    "skillStatusModelOpacity",
    (statusPresentation?.modelOpacity ?? 1) * 100,
    { min: 0, max: 100, step: 1 }
  );

  const statusVisualNote =
    document.createElement("small");
  statusVisualNote.className = "note";
  statusVisualNote.textContent =
    "Ce visuel appartient uniquement à la présentation. Mode « dernière image » : le sprite joue une seule fois à sa vitesse normale, garde la dernière image tant que le statut existe, puis disparaît à son expiration ou lorsqu'il est retiré.";

  statusVisualBox.append(
    tacticalFieldV1(
      "Visuel persistant du statut",
      statusVisualMode
    ),
    tintFields,
    spriteFields,
    tacticalFieldV1("Opacité du modèle (%) — 100 = normal, 15 = quasi transparent, 0 = invisible", statusModelOpacity),
    statusVisualNote
  );

  // This is an authoring-only view of the canonical temporary status trigger.
  // Reuse the existing nested tactical-effect editor and its serializer.
  const triggeredBuffBox = document.createElement("div");
  triggeredBuffBox.className = "skill-status-config__specific";
  triggeredBuffBox.dataset.skillStatusConfigKind = "triggered_buff";
  const triggeredBuffTitle = document.createElement("strong");
  triggeredBuffTitle.textContent = "Quand cet événement se produit → déclencher les effets";
  const triggeredBuffEvent = document.createElement("select");
  triggeredBuffEvent.dataset.triggeredBuffEvent = "true";
  const triggerCaptions = {
    damage_dealt:"La créature inflige des dégâts (perte de PV)",
    damage_taken:"La créature subit des dégâts (perte de PV)",
    movement:"La créature se déplace (changement de distance réussi)",
    evaded:"La créature esquive réellement une attaque"
  };
  for (const name of TRIGGERED_BUFF_EVENT_TYPES_V2) {
    createOption(triggeredBuffEvent,name,triggerCaptions[name]);
  }
  triggeredBuffEvent.value = status.onEvent?.event ?? "damage_dealt";
  // Existing author's onDamageDealt export retains its original format
  // unless a different event is actively selected.
  triggeredBuffEvent.dataset.legacy = String(status.onDamageDealt != null && status.onEvent == null);
  const triggeredBuffHost = document.createElement("div");
  triggeredBuffHost.dataset.triggeredBuffEffectsHost = "true";
  for (const triggered of status.onEvent?.effects ?? status.onDamageDealt?.effects ?? []) {
    appendStackThresholdEffectRowV1(triggeredBuffHost, triggered, {damageBuff:true,root});
  }
  const addTriggeredBuffEffect = document.createElement("button");
  addTriggeredBuffEffect.type = "button";
  addTriggeredBuffEffect.className = "small-action";
  addTriggeredBuffEffect.textContent = "Ajouter un effet déclenché";
  addTriggeredBuffEffect.addEventListener("click", () =>
    appendStackThresholdEffectRowV1(triggeredBuffHost, {
      kind:"apply_status", targetScope:"target",
      status:{id:"buff-trigger-burn",kind:"damage_over_time",polarity:"detrimental",
        durationMs:3000,stacking:"refresh",amount:2,tickIntervalMs:1000,channel:"fire"}
    }, {damageBuff:true,root}));
  const triggeredBuffNote = document.createElement("small");
  triggeredBuffNote.className = "note";
  triggeredBuffNote.textContent =
    "Soi = porteur du statut. Cible = l'autre combattant de l'événement (ennemi blessé, agresseur si esquive/dégâts reçus). Pour un déplacement, la cible est le porteur. Les effets ne s'auto-déclenchent jamais.";
  triggeredBuffEvent.addEventListener("change",()=>{
    triggeredBuffEvent.dataset.legacy = "false";
  });
  triggeredBuffBox.append(triggeredBuffTitle,
    tacticalFieldV1("Événement déclencheur",triggeredBuffEvent),
    triggeredBuffHost,addTriggeredBuffEffect,triggeredBuffNote);
  if (status.kind === "triggered_buff" && triggeredBuffHost.children.length === 0) {
    addTriggeredBuffEffect.click();
  }

  const thresholdBox = document.createElement("div");
  thresholdBox.className = "skill-status-config";
  thresholdBox.dataset.stackThresholdBox = "true";
  const thresholdLabel = document.createElement("label");
  thresholdLabel.className = "check";
  const thresholdEnable = document.createElement("input");
  thresholdEnable.type = "checkbox";
  thresholdEnable.dataset.stackThresholdEnabled = "true";
  thresholdEnable.checked = status.onStackThreshold != null;
  thresholdLabel.append(thresholdEnable,document.createTextNode("Déclencher des effets à un seuil de stacks"));
  const thresholdSettings = document.createElement("div");
  thresholdSettings.dataset.stackThresholdSettings = "true";
  const thresholdGrid = document.createElement("div");
  thresholdGrid.className = "skill-status-config__grid";
  const thresholdCount = tacticalNumberInputV1("stackThresholdCount",status.onStackThreshold?.count ?? 2,{min:1,step:"1"});
  const thresholdConsume = document.createElement("select");
  thresholdConsume.dataset.stackThresholdConsume = "true";
  for(const [value,label] of [["reset","Consommer toutes les charges, recommencer"],["keep","Conserver les charges, déclencher une seule fois"]])createOption(thresholdConsume,value,label);
  thresholdConsume.value = status.onStackThreshold?.consume ?? "reset";
  thresholdGrid.append(tacticalFieldV1("Nombre de stacks nécessaire",thresholdCount),
    tacticalFieldV1("Après activation",thresholdConsume));
  const thresholdEffectsHost = document.createElement("div");
  thresholdEffectsHost.dataset.stackThresholdEffectsHost = "true";
  for(const triggered of status.onStackThreshold?.effects ?? []) {
    appendStackThresholdEffectRowV1(thresholdEffectsHost,triggered);
  }
  const addTrigger = document.createElement("button");
  addTrigger.type = "button";
  addTrigger.className = "small-action";
  addTrigger.textContent = "Ajouter un effet déclenché";
  addTrigger.dataset.stackThresholdAdd = "true";
  addTrigger.addEventListener("click",()=>appendStackThresholdEffectRowV1(thresholdEffectsHost));
  if (thresholdEnable.checked && thresholdEffectsHost.children.length === 0) {
    appendStackThresholdEffectRowV1(thresholdEffectsHost);
  }
  thresholdEnable.addEventListener("change",()=>{
    if(thresholdEnable.checked && thresholdEffectsHost.children.length === 0)appendStackThresholdEffectRowV1(thresholdEffectsHost);
    syncHumanSkillEffectRowV1(row);
  });
  const thresholdNote = document.createElement("small");
  thresholdNote.className = "note";
  thresholdNote.textContent = "Un seul déclenchement au franchissement du seuil. Les effets respectent les immunités, PV, boucliers et énergie existants. Cible = porteur des stacks ; Source = créature qui applique le statut.";
  thresholdSettings.append(thresholdGrid,thresholdEffectsHost,addTrigger,thresholdNote);
  thresholdBox.append(thresholdLabel,thresholdSettings);

  statusBox.append(
    common,
    thresholdBox,
    triggeredBuffBox,
    statConfig,
    outgoingDamageConfig,
    incomingEffectConfig,
    inversionConfig,
    approachConfig,
    energyRegenConfig,
    skillCooldownConfig,
    dotConfig,
    silenceConfig,
    hotConfig,
    shieldConfig,
    reflectionConfig,
    mirrorHelp,
    immunityConfig,
    statusVisualBox
  );


  // One authored wall, presented in small coherent groups. This is only
  // authoring markup: CombatEntityOverlay remains the single visual owner.
  const barrierBox=document.createElement("div");
  barrierBox.className="skill-status-config skill-barrier-config";
  barrierBox.dataset.skillEffectConfigKind="summon_entity";
  const barrierStatId=document.createElement("select");
  barrierStatId.dataset.skillBarrierStatId="true";
  fillStatusStatSelectV1(barrierStatId,statRegistry,effect?.statId??"glace");
  const barrierHpRatio=tacticalNumberInputV1("skillBarrierHpRatio",effect?.hpPerStatPoint??1,
    {min:0.01,step:"0.1"});
  const barrierSprite=document.createElement("select");
  barrierSprite.dataset.skillBarrierSpriteAssetId="true";
  barrierSprite.dataset.assetRole="zone";
  populateSelect(barrierSprite,EDITOR_VISUAL_ASSETS_BY_ROOT.get(root)??[],"zone");
  if(effect?.spriteAssetId && ![...barrierSprite.options].some(o=>o.value===effect.spriteAssetId))
    createOption(barrierSprite,effect.spriteAssetId,effect.spriteAssetId);
  barrierSprite.value=effect?.spriteAssetId??"";
  const barrierOpponentSprite=document.createElement("select");
  barrierOpponentSprite.dataset.skillBarrierOpponentSpriteAssetId="true";
  barrierOpponentSprite.dataset.assetRole="zone";
  populateSelect(barrierOpponentSprite,EDITOR_VISUAL_ASSETS_BY_ROOT.get(root)??[],"zone");
  if(effect?.opponentSpriteAssetId && ![...barrierOpponentSprite.options].some(o=>o.value===effect.opponentSpriteAssetId))
    createOption(barrierOpponentSprite,effect.opponentSpriteAssetId,effect.opponentSpriteAssetId);
  barrierOpponentSprite.value=effect?.opponentSpriteAssetId??"";

  const wallScale=tacticalNumberInputV1("skillBarrierVisualScale",effect?.visualScale??1,{min:0.25,max:12,step:0.05});
  const wallScaleX=tacticalNumberInputV1("skillBarrierVisualScaleX",effect?.visualScaleX??1,{min:0.25,max:8,step:0.05});
  const wallScaleY=tacticalNumberInputV1("skillBarrierVisualScaleY",effect?.visualScaleY??1,{min:0.25,max:8,step:0.05});
  const wallForward=tacticalNumberInputV1("skillBarrierOffsetForward",effect?.offsetForwardPx??0,{min:-150,max:150,step:1});
  const wallUp=tacticalNumberInputV1("skillBarrierOffsetUp",effect?.offsetUpPx??0,{min:-150,max:150,step:1});
  const wallPlacement=document.createElement("select");
  wallPlacement.dataset.skillBarrierPlacementMode="true";
  createOption(wallPlacement,"protected","Devant la créature protégée");
  createOption(wallPlacement,"behind","Derrière la créature protégée");
  createOption(wallPlacement,"arena","Libre dans l'arène (X / Y)");
  wallPlacement.value=effect?.placementMode??"protected";
  const wallArenaX=tacticalNumberInputV1("skillBarrierArenaX",effect?.arenaXPct??50,{min:0,max:100,step:1});
  const wallArenaY=tacticalNumberInputV1("skillBarrierArenaY",effect?.arenaYPct??50,{min:0,max:100,step:1});
  const wallXField=tacticalFieldV1("X (%)",wallArenaX);
  const wallYField=tacticalFieldV1("Y (%)",wallArenaY);
  const wallForwardField=tacticalFieldV1("Distance avant/arrière (px)",wallForward);
  const wallUpField=tacticalFieldV1("Décalage hauteur (px)",wallUp);
  const wallArenaHelp=document.createElement("small");
  wallArenaHelp.className="note skill-barrier-help";
  wallArenaHelp.dataset.skillBarrierArenaHelp="true";
  wallArenaHelp.textContent="Position libre : X = 0 bord gauche, 50 centre, 100 bord droit ; Y = 0 en haut, 50 centre, 100 en bas.";

  // Optional overrides: empty inputs mean 'same as player'. Older skills
  // therefore keep their historical opposite-side projection unchanged.
  const opponentWallScale=tacticalNumberInputV1("skillBarrierOpponentVisualScale",effect?.opponentVisualScale??"",
    {min:0.25,max:12,step:0.05});
  const opponentWallScaleX=tacticalNumberInputV1("skillBarrierOpponentVisualScaleX",effect?.opponentVisualScaleX??"",
    {min:0.25,max:8,step:0.05});
  const opponentWallScaleY=tacticalNumberInputV1("skillBarrierOpponentVisualScaleY",effect?.opponentVisualScaleY??"",
    {min:0.25,max:8,step:0.05});
  const opponentPlacement=document.createElement("select");
  opponentPlacement.dataset.skillBarrierOpponentPlacementMode="true";
  createOption(opponentPlacement,"","Même placement que le joueur");
  createOption(opponentPlacement,"protected","Devant la créature adverse");
  createOption(opponentPlacement,"behind","Derrière la créature adverse");
  createOption(opponentPlacement,"arena","Libre dans l'arène (X / Y)");
  opponentPlacement.value=effect?.opponentPlacementMode??"";
  const opponentArenaX=tacticalNumberInputV1("skillBarrierOpponentArenaX",effect?.opponentArenaXPct??"",
    {min:0,max:100,step:1});
  const opponentArenaY=tacticalNumberInputV1("skillBarrierOpponentArenaY",effect?.opponentArenaYPct??"",
    {min:0,max:100,step:1});
  const opponentForward=tacticalNumberInputV1("skillBarrierOpponentOffsetForward",effect?.opponentOffsetForwardPx??"",
    {min:-150,max:150,step:1});
  const opponentUp=tacticalNumberInputV1("skillBarrierOpponentOffsetUp",effect?.opponentOffsetUpPx??"",
    {min:-150,max:150,step:1});
  for(const input of [opponentWallScale,opponentWallScaleX,opponentWallScaleY,
    opponentArenaX,opponentArenaY,opponentForward,opponentUp])
    input.placeholder="Hérité";
  const opponentXField=tacticalFieldV1("X adverse (%) — vide = auto",opponentArenaX);
  const opponentYField=tacticalFieldV1("Y adverse (%) — vide = joueur",opponentArenaY);
  const opponentForwardField=tacticalFieldV1("Distance adverse (px)",opponentForward);
  const opponentUpField=tacticalFieldV1("Hauteur adverse (px)",opponentUp);
  const opponentArenaHelp=document.createElement("small");
  opponentArenaHelp.className="note skill-barrier-help";
  opponentArenaHelp.textContent="Avec X adverse renseigné, la position est exacte ; si X reste vide, l'ancien placement automatique près de l'adversaire est conservé.";
  function syncWallPlacementFields(){
    const arenaPlacement=wallPlacement.value==="arena";
    wallXField.hidden=!arenaPlacement;wallYField.hidden=!arenaPlacement;
    wallArenaHelp.hidden=!arenaPlacement;
    wallForwardField.hidden=arenaPlacement;wallUpField.hidden=arenaPlacement;
    const enemyArena=(opponentPlacement.value||wallPlacement.value)==="arena";
    opponentXField.hidden=!enemyArena;opponentYField.hidden=!enemyArena;
    opponentArenaHelp.hidden=!enemyArena;
    opponentForwardField.hidden=enemyArena;opponentUpField.hidden=enemyArena;
  }
  wallPlacement.addEventListener("change",syncWallPlacementFields);
  opponentPlacement.addEventListener("change",syncWallPlacementFields);
  syncWallPlacementFields();

  function barrierSection(title,extraClass,fields){
    const section=document.createElement("section");
    section.className="skill-barrier-section "+extraClass;
    const heading=document.createElement("h4");
    heading.textContent=title;
    const grid=document.createElement("div");
    grid.className="skill-barrier-fields";
    grid.append(...fields);
    section.append(heading,grid);
    return section;
  }
  const barrierVitals=barrierSection("Résistance du mur","skill-barrier-vitals",[
    tacticalFieldV1("Statistique utilisée",barrierStatId),
    tacticalFieldV1("PV par point de statistique",barrierHpRatio)
  ]);
  const playerArt=barrierSection("Apparence — joueur","skill-barrier-player-art",[
    tacticalFieldV1("Sprite du mur",barrierSprite),
    tacticalFieldV1("Échelle générale (× 0,25 à 12)",wallScale),
    tacticalFieldV1("Largeur X (× 0,25 à 8)",wallScaleX),
    tacticalFieldV1("Hauteur Y (× 0,25 à 8)",wallScaleY)
  ]);
  const playerPosition=barrierSection("Position — joueur","skill-barrier-player-position",[
    tacticalFieldV1("Placement",wallPlacement),
    wallXField,wallYField,wallForwardField,wallUpField
  ]);
  playerPosition.append(wallArenaHelp);
  const opponentDetails=document.createElement("details");
  opponentDetails.className="skill-barrier-opponent";
  opponentDetails.dataset.skillBarrierOpponentSettings="true";
  const existingOpponentOverrides=[
    "opponentSpriteAssetId","opponentVisualScale","opponentVisualScaleX","opponentVisualScaleY",
    "opponentPlacementMode","opponentArenaXPct","opponentArenaYPct",
    "opponentOffsetForwardPx","opponentOffsetUpPx"
  ].some(key=>effect?.[key]!=null);
  opponentDetails.open=existingOpponentOverrides;
  const opponentSummary=document.createElement("summary");
  opponentSummary.textContent="Réglages côté adversaire (facultatifs)";
  const opponentHint=document.createElement("p");
  opponentHint.className="note skill-barrier-help";
  opponentHint.textContent="Laisse un champ vide pour reprendre le réglage du joueur ; le mur adverse conserve alors son placement automatique historique.";
  const opponentArt=barrierSection("Apparence — adversaire","skill-barrier-opponent-art",[
    tacticalFieldV1("Sprite adverse (vide = joueur)",barrierOpponentSprite),
    tacticalFieldV1("Échelle adverse (vide = joueur)",opponentWallScale),
    tacticalFieldV1("Largeur X adverse",opponentWallScaleX),
    tacticalFieldV1("Hauteur Y adverse",opponentWallScaleY)
  ]);
  const opponentPosition=barrierSection("Position — adversaire","skill-barrier-opponent-position",[
    tacticalFieldV1("Placement adverse",opponentPlacement),
    opponentXField,opponentYField,opponentForwardField,opponentUpField
  ]);
  opponentPosition.append(opponentArenaHelp);
  opponentDetails.append(opponentSummary,opponentHint,opponentArt,opponentPosition);

  const barrierKinds=document.createElement("fieldset");
  barrierKinds.className="editor-choice-group skill-barrier-intercepts";
  const barrierLegend=document.createElement("legend");
  barrierLegend.textContent="Types d'attaques interceptés";
  barrierKinds.append(barrierLegend);
  for(const [value,label] of [["projectile","Projectiles"],["beam","Rayons"],["contact","Corps à corps"]]){
    const wrap=document.createElement("label"),check=document.createElement("input");
    wrap.className="skill-barrier-choice";
    check.type="checkbox";check.value=value;check.dataset.skillBarrierInterceptKind="true";
    check.checked=(effect?.interceptKinds??["projectile","beam","contact"]).includes(value);
    wrap.append(check,document.createTextNode(label));barrierKinds.append(wrap);
  }
  const barrierHelp=document.createElement("small");
  barrierHelp.className="note skill-barrier-help";
  barrierHelp.textContent="PV = statistique × coefficient. Une attaque interceptée s'arrête sur le mur, même détruit ; les zones et effets périodiques ne sont pas interceptés. Réinvoquer remplace le mur précédent.";
  barrierBox.append(barrierVitals,playerArt,playerPosition,opponentDetails,barrierKinds,barrierHelp);

  // « Invoquer » : a destructible wall, or 1 to 3 creatures fighting along.
  const summonBox=document.createElement("div");
  summonBox.dataset.skillEffectConfigKind="summon_entity";
  const summonType=document.createElement("select");
  summonType.dataset.skillSummonType="true";
  createOption(summonType,"barrier","Un mur destructible");
  createOption(summonType,"creature","Des créatures qui combattent");
  summonType.value=effect?.entityKind==="creature"?"creature":"barrier";
  const creatureBox=summonCreatureFieldsV1(effect);
  const syncSummonType=()=>{
    barrierBox.style.display=summonType.value==="barrier"?"":"none";
    creatureBox.style.display=summonType.value==="creature"?"":"none";
  };
  summonType.addEventListener("change",syncSummonType);
  syncSummonType();
  summonBox.append(tacticalFieldV1("Que faut-il invoquer ?",summonType),creatureBox);

  const scheduledBox =
    document.createElement("div");
  scheduledBox.className =
    "skill-status-config";
  scheduledBox.dataset.skillEffectConfigKind =
    "scheduled_effect";
  const mineCue=document.createElement("label");
  mineCue.className="switch-line";
  const mineCheck=document.createElement("input");
  mineCheck.type="checkbox";mineCheck.dataset.skillScheduledMine="true";
  mineCheck.checked=effect?.visualCue==="ground_mine";
  mineCue.append(mineCheck,document.createTextNode(" Mine : petit cercle au sol avant explosion"));
  scheduledBox.append(mineCue);

  const scheduledDelay =
    tacticalNumberInputV1(
      "skillScheduledDelaySeconds",
      effect?.trigger?.delayMs == null
        ? 1
        : humanTacticalMsToSecondsV1(
            effect.trigger.delayMs
          ),
      { min: 0, step: "0.1" }
    );

  const nestedEffect =
    effect?.effects?.[0] ?? {
      kind: "damage",
      targetScope: "target",
      amount: 1,
      channel: ""
    };

  const scheduledKind =
    document.createElement("select");
  scheduledKind.dataset
    .skillScheduledEffectKind = "true";
  for (const value of [
    "damage",
    "heal",
    "energy_restore",
    "energy_drain"
  ]) {
    createOption(
      scheduledKind,
      value,
      tacticalEffectKindLabelV1(value)
    );
  }
  scheduledKind.value =
    nestedEffect.kind ?? "damage";

  const scheduledAmount =
    tacticalNumberInputV1(
      "skillScheduledEffectAmount",
      nestedEffect.amount ?? 1,
      { min: 0, step: "0.1" }
    );

  const scheduledChannel =
    humanElementChannelSelectV1(
      root,statRegistry,"skillScheduledEffectChannel",
      nestedEffect.channel??"",{sameSkill:true}
    );

  scheduledBox.append(
    tacticalFieldV1(
      "Délai avant déclenchement (secondes)",
      scheduledDelay
    ),
    tacticalFieldV1(
      "Effet déclenché",
      scheduledKind
    ),
    tacticalFieldV1(
      "Valeur",
      scheduledAmount
    ),
    tacticalFieldV1(
      "Canal / élément (si dégâts)",
      scheduledChannel
    )
  );

  const scheduledNote =
    document.createElement("small");
  scheduledNote.className = "note";
  scheduledNote.textContent =
    "Le délai utilise l’horloge combat existante. Aucun timer navigateur n’est créé par la capacité.";
  scheduledBox.append(scheduledNote);

  const zoneBox =
    document.createElement("div");
  zoneBox.className =
    "skill-status-config";
  zoneBox.dataset.skillEffectConfigKind =
    "persistent_zone";

  const zoneId = tacticalTextInputV1(
    "skillZoneId",
    effect?.zoneId ?? nextHumanTacticalZoneIdV1(
      [...host.querySelectorAll("[data-skill-zone-id]")]
        .map(input => input.value)
    )
  );
  zoneId.type = "hidden";

  const zoneRadius =
    document.createElement("select");
  zoneRadius.dataset.skillZoneRadius =
    "true";
  for (const [value, label] of [
    ["short", "Proche"],
    ["medium", "Moyen"],
    ["long", "Loin"]
  ]) {
    createOption(
      zoneRadius,
      value,
      label
    );
  }

  // Optional generic trail placement: any skill may place several separate
  // zones on its own movement path; never infer a fixed count from a creature.
  const zoneTrailEnabled=document.createElement("input");
  zoneTrailEnabled.type="checkbox";
  zoneTrailEnabled.dataset.skillZoneTrailEnabled="true";
  zoneTrailEnabled.checked=effect?.trailIndex!=null || effect?.trailCount!=null;
  const zoneTrailIndex=tacticalNumberInputV1("skillZoneTrailIndex",
    effect?.trailIndex??1,{min:1,max:5,step:"1"});
  const zoneTrailCount=tacticalNumberInputV1("skillZoneTrailCount",
    effect?.trailCount??1,{min:1,max:5,step:"1"});
  const zoneTrailFields=document.createElement("div");
  zoneTrailFields.className="skill-status-config__grid";
  zoneTrailFields.dataset.skillZoneTrailFields="true";
  zoneTrailFields.append(
    tacticalFieldV1("Position de cette zone sur le trajet",zoneTrailIndex),
    tacticalFieldV1("Nombre de zones réparties sur le trajet",zoneTrailCount)
  );
  zoneTrailFields.hidden=!zoneTrailEnabled.checked;
  zoneTrailEnabled.addEventListener("change",()=>{
    zoneTrailFields.hidden=!zoneTrailEnabled.checked;
  });

  const zoneDuration =
    tacticalNumberInputV1(
      "skillZoneDurationSeconds",
      effect?.durationMs == null
        ? 10
        : humanTacticalMsToSecondsV1(
            effect.durationMs
          ),
      { min: 0.1, step: "0.1" }
    );

  const zoneTick =
    tacticalNumberInputV1(
      "skillZoneTickSeconds",
      effect?.tickIntervalMs == null
        ? 1
        : humanTacticalMsToSecondsV1(
            effect.tickIntervalMs
          ),
      { min: 0.1, step: "0.1" }
    );

  const zoneReactivation =
    document.createElement("select");
  zoneReactivation.dataset
    .skillZoneReactivation = "true";
  createOption(
    zoneReactivation,
    "refresh",
    "Garder la même taille"
  );
  createOption(
    zoneReactivation,
    "reinforce",
    "Agrandir la zone"
  );

  const zoneMaxActivations =
    tacticalNumberInputV1(
      "skillZoneMaxActivations",
      effect?.maxActivations ?? 1,
      { min: 1, step: "1" }
    );

  const zoneRadiusGrowth =
    tacticalNumberInputV1(
      "skillZoneRadiusGrowthSteps",
      effect?.radiusGrowthSteps ?? 0,
      { min: 0, max: 2, step: "1" }
    );

  const zonePersistAfterRecall = document.createElement("input");
  zonePersistAfterRecall.type = "checkbox";
  zonePersistAfterRecall.dataset.skillZonePersistAfterRecall = "true";
  zonePersistAfterRecall.checked = effect?.persistAfterRecall === true;

  const zoneEffectKind = document.createElement("select");
  zoneEffectKind.dataset.skillZoneEffectKind = "true";
  createOption(zoneEffectKind, "damage", "Dégâts périodiques");
  createOption(zoneEffectKind, "apply_status", "Bonus / Malus / Statut");
  createOption(zoneEffectKind, "apply_marker", "Ajouter des marqueurs à l’entrée");

  const zoneMarkerPick=captureMarkerZoneSelectV1(root,effect?.tickEffect?.marker??null);
  const zoneMarkerCharges=tacticalNumberInputV1("skillZoneMarkerCharges",
    effect?.tickEffect?.charges??2,{min:1,max:99,step:"1"});
  const zoneMarkerBox=document.createElement("div");
  zoneMarkerBox.className="skill-status-config__grid";
  zoneMarkerBox.dataset.skillZoneEffectConfigKind="apply_marker";
  zoneMarkerBox.append(
    tacticalFieldV1("Marqueur à poser à chaque entrée",zoneMarkerPick),
    tacticalFieldV1("Nombre de marqueurs par entrée",zoneMarkerCharges)
  );
  const zoneMarkerNote=document.createElement("small");
  zoneMarkerNote.className="note";
  zoneMarkerNote.textContent="Le marqueur conserve sa durée propre après sortie de la zone. Une nouvelle entrée en ajoute autant. Configure Poison dans la bibliothèque des marqueurs.";
  zoneMarkerBox.append(zoneMarkerNote);
  const zoneStatusBehavior = document.createElement("select");
  zoneStatusBehavior.dataset.skillZoneStatusBehavior = "true";
  createOption(zoneStatusBehavior, "while_inside", "Actif uniquement dans la zone");
  createOption(zoneStatusBehavior, "on_enter", "À l’entrée : conserve sa durée après sortie");

  const zoneDamageTrigger = document.createElement("select");
  zoneDamageTrigger.dataset.skillZoneDamageTrigger = "true";
  createOption(zoneDamageTrigger, "entry_and_tick", "À l'entrée et périodiquement (historique)");
  createOption(zoneDamageTrigger, "entry_only", "Uniquement à chaque entrée réelle");

  const zoneTickDamage =
    tacticalNumberInputV1(
      "skillZoneTickDamage",
      effect?.tickEffect?.amount ?? 1,
      { min: 0, step: "0.1" }
    );

  const zoneChannel =
    tacticalDamageElementSelectV1(
      root,statRegistry,"skillZoneChannel",effect?.tickEffect?.channel??""
    );

  const zs = effect?.tickEffect?.status ?? {};
  const zoneStatusKind = document.createElement("select");
  zoneStatusKind.dataset.skillZoneStatusKind = "true";
  for (const kind of STATUS_EFFECT_V1_KINDS) {
    createOption(zoneStatusKind,kind,tacticalStatusKindLabelV1(kind));
  }
  const zoneStatusPolarity = document.createElement("select");
  zoneStatusPolarity.dataset.skillZoneStatusPolarity = "true";
  for (const kind of STATUS_EFFECT_V1_POLARITIES) {
    createOption(zoneStatusPolarity,kind,tacticalPolarityLabelV1(kind));
  }
  const zoneStatusStacking = document.createElement("select");
  zoneStatusStacking.dataset.skillZoneStatusStacking = "true";
  for (const kind of STATUS_EFFECT_V1_STACKING) {
    createOption(zoneStatusStacking,kind,tacticalStackingLabelV1(kind));
  }
  const zoneStatusConfig = document.createElement("div");
  zoneStatusConfig.className = "skill-status-config__grid";
  zoneStatusConfig.dataset.skillZoneEffectConfigKind = "apply_status";
  const zoneStatusNumber = (label,key,value,options={},kinds="") => {
    const field = tacticalFieldV1(label,tacticalNumberInputV1(key,value,options));
    if (kinds) field.dataset.skillZoneStatusConfigKind = kinds;
    return field;
  };
  const zoneStatusText = (label,key,value,kinds="") => {
    const field = tacticalFieldV1(label,tacticalTextInputV1(key,value));
    if (kinds) field.dataset.skillZoneStatusConfigKind = kinds;
    return field;
  };
  const zoneStatId = document.createElement("select");
  zoneStatId.dataset.skillZoneStatusStatId = "true";
  fillStatusStatSelectV1(zoneStatId,statRegistry,zs.statId ?? "");
  const zoneStatField = tacticalFieldV1("Statistique",zoneStatId);
  zoneStatField.dataset.skillZoneStatusConfigKind = "stat_modifier";
  const zoneImmunity=document.createElement("div");
  zoneImmunity.dataset.skillZoneStatusConfigKind="immunity";
  for(const [value,label] of [["damage","Immunité aux dégâts"],["negative_status","Immunité aux statuts négatifs"]]){
    const field=document.createElement("label");
    field.className="check";
    const checkbox=document.createElement("input");
    checkbox.type="checkbox";
    checkbox.value=value;
    checkbox.dataset.skillZoneStatusImmunityDomain="true";
    checkbox.checked=(zs.domains??["damage"]).includes(value);
    field.append(checkbox,document.createTextNode(label));
    zoneImmunity.append(field);
  }
  const zoneMaxStacksField = zoneStatusNumber(
    "Stacks max", "skillZoneStatusMaxStacks", zs.maxStacks ?? 1,
    {min:1,step:"1"}
  );
  zoneMaxStacksField.dataset.skillZoneStatusMaxStacksField = "true";
  const zoneStatusDurationField = zoneStatusNumber(
    "Durée du statut (secondes)", "skillZoneStatusDurationSeconds",
    zs.durationMs == null ? 3 : humanTacticalMsToSecondsV1(zs.durationMs),
    {min:0.1,step:"0.1"}
  );
  zoneStatusDurationField.dataset.skillZoneStatusDurationField = "true";
  const zoneStatusDurationNote = document.createElement("small");
  zoneStatusDurationNote.dataset.skillZoneStatusDurationNote = "true";
  zoneStatusDurationNote.className = "note";
  zoneStatusDurationNote.textContent =
    "Tant que la créature reste dans la zone : le bonus est actif jusqu’à la sortie ou à la fin de la zone. " +
    "La durée du statut enregistrée est conservée pour le mode « À l’entrée ».";
  zoneStatusConfig.append(
    tacticalFieldV1("Quand appliquer le statut ?", zoneStatusBehavior),
    tacticalFieldV1("Conserver la zone après rappel / changement", zonePersistAfterRecall),
    zoneStatusDurationNote,
    zoneStatusText("ID du statut","skillZoneStatusId",zs.id ?? "aura"),
    tacticalFieldV1("Type",zoneStatusKind),
    tacticalFieldV1("Polarité",zoneStatusPolarity),
    zoneStatusDurationField,
    tacticalFieldV1("Empilement",zoneStatusStacking),
    zoneMaxStacksField,
    zoneStatusText("Tags (virgules)","skillZoneStatusTags",(zs.tags??[]).join(", ")),
    zoneStatField,
    zoneStatusNumber("Variation de stat (points)","skillZoneStatusDeltaPoints",
      zs.deltaPoints ?? 25,{step:"0.1"},"stat_modifier"),
    zoneStatusNumber("Dégâts renvoyés (%)","skillZoneStatusReflectionPercent",
      zs.percent ?? 25,{min:0,max:100,step:"1"},"damage_reflection"),
    (() => {
      const container = document.createElement("div");
      container.dataset.skillZoneStatusConfigKind = "damage_reflection";
      appendReflectionAuthorControlsV1(container, zs, "zone-status");
      return container;
    })(),
    zoneStatusNumber("Dégâts infligés, tous types (%) — positif = bonus","skillZoneStatusOutgoingDamageModifierPct",
      zs.modifierPct ?? 0,{step:"1"},"outgoing_damage_modifier"),
    zoneStatusNumber("Soins convertis en dégâts (%)","skillZoneStatusHealInversionPercent",
      zs.percent??100,{min:0,max:100,step:"1"},"heal_inversion"),
    zoneStatusNumber("Variation dégâts / soins reçus (%)","skillZoneStatusIncomingEffectModifierPct",
      zs.modifierPct ?? 30,{step:"1"},"incoming_effect_modifier"),
    (() => {const s=document.createElement("select");s.dataset.skillZoneStatusIncomingEffectPolarity="true";
      for(const [v,label] of [["detrimental","Négatifs — dégâts"],["beneficial","Positifs — soins"],["both","Les deux"]])createOption(s,v,label);
      s.value=zs.affectedPolarity??"detrimental";const f=tacticalFieldV1("Effets reçus concernés",s);
      f.dataset.skillZoneStatusConfigKind="incoming_effect_modifier";return f;})(),
    zoneStatusNumber("Temps de trajet (%)","skillZoneStatusApproachModifierPct",
      zs.modifierPct ?? 50,{step:"1"},"approach_time_modifier"),
    zoneStatusNumber("Régénération d'énergie (%)","skillZoneStatusEnergyRegenModifierPct",
      zs.modifierPct ?? 100,{step:"5"},"energy_regen_modifier"),
    zoneStatusNumber("Recharge des compétences (%)","skillZoneStatusCooldownRateModifierPct",
      zs.modifierPct ?? 100,{step:"5"},"skill_cooldown_rate_modifier"),
    zoneStatusNumber("Dégâts / soins / bouclier","skillZoneStatusAmount",
      zs.amount ?? 5,{min:0.1,step:"0.1"},"damage_over_time,heal_over_time,shield"),
    zoneStatusNumber("Intervalle (secondes)","skillZoneStatusTickSeconds",
      zs.tickIntervalMs == null ? 1 : humanTacticalMsToSecondsV1(zs.tickIntervalMs),
      {min:0.1,step:"0.1"},"damage_over_time,heal_over_time"),
    (()=>{ const field=tacticalFieldV1(
      "Élément DoT",tacticalDamageElementSelectV1(root,statRegistry,"skillZoneStatusChannel",zs.channel??"poison")
    );field.dataset.skillZoneStatusConfigKind="damage_over_time";return field;})(),
    zoneImmunity
  );

  const zoneGrid =
    document.createElement("div");
  zoneGrid.className =
    "skill-status-config__grid";
  zoneGrid.append(
    zoneId,
    tacticalFieldV1("Placer cette zone le long d'un trajet",zoneTrailEnabled),
    tacticalFieldV1(
      "Rayon initial",
      zoneRadius
    ),
    tacticalFieldV1(
      "Durée (secondes)",
      zoneDuration
    ),
    tacticalFieldV1("Réactivation",zoneReactivation),
    tacticalFieldV1(
      "Activations max",
      zoneMaxActivations
    ),
    tacticalFieldV1("Croissance du rayon par activation",zoneRadiusGrowth),
    tacticalFieldV1("Effet appliqué par cette zone",zoneEffectKind)
  );
  const zoneDamageBox=document.createElement("div");
  zoneDamageBox.className="skill-status-config__grid";
  zoneDamageBox.dataset.skillZoneEffectConfigKind="damage";
  zoneDamageBox.append(
    tacticalFieldV1("Déclencher les dégâts", zoneDamageTrigger),
    tacticalFieldV1("Intervalle entre les dégâts (secondes)",zoneTick),
    tacticalFieldV1("Dégâts à chaque intervalle",zoneTickDamage),
    tacticalFieldV1("Élément des dégâts",zoneChannel)
  );

  const zoneNote =
    document.createElement("small");
  zoneNote.className = "note";
  zoneNote.textContent =
    "Toute réactivation renouvelle la durée et peut éventuellement agrandir le rayon. La zone contient directement son effet : inutile d’ajouter un buff indépendant. Les champs des dégâts ou du statut apparaissent selon « Effet appliqué ». Le mode « Dans la zone » retire le statut à la sortie ; « À l’entrée » laisse sa durée normale après sortie. La persistance après rappel n’est disponible que pour les zones à statut. La zone suit sa créature : pour une zone fixe en taille, choisir « Garder la même taille » et croissance 0. Le mode « Marqueurs » pose des charges uniquement à l’entrée réelle et conserve la durée propre des marqueurs après la sortie.";

  zoneBox.append(zoneGrid,zoneTrailFields,zoneDamageBox,zoneStatusConfig,zoneMarkerBox,zoneNote);

  config.append(
    relayBox,
    amountField,
    lifePercentField,
    lifeMaximumField,
    lifeNote,
    channelField,
    ignoreAllField,
    advancedPenetration,
    penetrationNote,
    filterTagsField,
    slowOnlyField,
    statusBox,
    scheduledBox,
    summonBox,barrierBox,
    zoneBox,
    markerFields.applyBox,
    markerFields.consumeBox
  );
  row.append(header, config);
  appendCaptureEffectConditionFieldsV1({root,row,effect,
    statusKinds:STATUS_EFFECT_V1_KINDS,statusLabel:tacticalStatusKindLabelV1,
    markerOptions:captureMarkerOptionsV1});
  host.append(row);

  kind.value = effect?.kind ?? "damage";
  scope.value =
    effect?.targetScope ?? "target";
  statusKind.value =
    status.kind ?? "stat_modifier";
  polarity.value =
    status.polarity ?? "beneficial";
  stacking.value =
    status.stacking ?? "refresh";
  sleepMode.addEventListener("change",()=>syncHumanSkillEffectRowV1(row));
  statusVisualMode.value =
    statusPresentation?.mode ?? "none";
  zoneRadius.value =
    effect?.radius ?? "short";
  zoneReactivation.value = effect?.reactivation ?? "refresh";
  zoneEffectKind.value = effect?.tickEffect?.kind ?? "damage";
  zoneDamageTrigger.value = effect?.damageTrigger ?? "entry_and_tick";
  zoneStatusBehavior.value = effect?.statusBehavior ?? "while_inside";
  zoneStatusKind.value = zs.kind ?? "stat_modifier";
  zoneStatusPolarity.value = zs.polarity ?? "beneficial";
  zoneStatusStacking.value = zs.stacking ?? "refresh";
  zoneStatusKind.addEventListener("change",()=> {
    zoneStatusPolarity.value = ["heal_inversion","damage_over_time","stun","immobilize","silence","taunt"]
      .includes(zoneStatusKind.value) ? "detrimental" : "beneficial";
  });
  syncHumanSkillEffectRowV1(row);
  return row;
}

function renderHumanSkillEffectsV1(
  root,
  effects,
  statRegistry = null,
  statusVisuals = {},
  hostSelector = "[data-skill-effects-host]"
) {
  const host = one(root, hostSelector);
  host.textContent = "";

  for (const effect of effects ?? []) {
    const statusId =
      effect?.kind === "apply_status"
        ? effect?.status?.id ?? null
        : null;

    appendHumanSkillEffectV1(
      root,
      effect,
      statRegistry,
      statusId
        ? statusVisuals?.[statusId] ?? null
        : null,
      hostSelector
    );
  }
}

function refreshHumanSkillEffectStatOptionsV1(
  root,
  statRegistry
) {
  refreshHumanElementChannelSelectsV1(root,statRegistry);
  for (
    const select of root.querySelectorAll(
      "[data-skill-status-stat-id], [data-skill-barrier-stat-id]"
    )
  ) {
    fillStatusStatSelectV1(
      select,
      statRegistry,
      select.value
    );
  }
}

function commaValuesV1(value) {
  return String(value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function readHumanSkillEffectsV1(root, hostSelector = "[data-skill-effects-host]") {
  const rows = [
    ...one(root, hostSelector).querySelectorAll(
      "[data-skill-effect-row]"
    )
  ];

  const effects = rows.map((row) => {
    const kind = row.querySelector(
      "[data-skill-effect-kind]"
    ).value;
    const targetScope = row.querySelector(
      "[data-skill-effect-scope]"
    ).value;

    if (kind === "apply_marker" || kind === "consume_marker") {
      return readCaptureMarkerEffectFieldsV1(root,row,kind,targetScope);
    }
    if (kind === "knockout" || kind === "force_reserve_switch") return {kind,targetScope};
    if (kind === "ally_reserve_relay") return {kind,targetScope,
      healAmount:Number(row.querySelector("[data-skill-effect-relay-heal]").value),
      outgoingDamagePct:Number(row.querySelector("[data-skill-effect-relay-damage-pct]").value),
      durationMs:Math.round(Number(row.querySelector("[data-skill-effect-relay-duration-seconds]").value)*1000)};
    if (kind === "summon_entity" && row.querySelector("[data-skill-summon-type]").value === "creature") {
      const seconds=Number(row.querySelector("[data-skill-summon-duration-seconds]").value);
      const creature=row.querySelector("[data-skill-summon-creature]");
      return {kind,targetScope:"self",entityKind:"creature",
        creatureId:creature.value,
        count:Number(row.querySelector("[data-skill-summon-count]").value),
        label:creature.options[creature.selectedIndex]?.textContent,
        ...(seconds>0?{durationMs:Math.round(seconds*1000)}:{})};
    }
    if (kind === "summon_entity") return {
      kind,targetScope,entityKind:"barrier",
      statId:row.querySelector("[data-skill-barrier-stat-id]").value,
      hpPerStatPoint:Number(row.querySelector("[data-skill-barrier-hp-ratio]").value),
      visualScale:Number(row.querySelector("[data-skill-barrier-visual-scale]").value),
       ...(Number(row.querySelector("[data-skill-barrier-visual-scale-x]").value)!==1?
         {visualScaleX:Number(row.querySelector("[data-skill-barrier-visual-scale-x]").value)}:{}),
       ...(Number(row.querySelector("[data-skill-barrier-visual-scale-y]").value)!==1?
         {visualScaleY:Number(row.querySelector("[data-skill-barrier-visual-scale-y]").value)}:{}),
      offsetForwardPx:Number(row.querySelector("[data-skill-barrier-offset-forward]").value),
      offsetUpPx:Number(row.querySelector("[data-skill-barrier-offset-up]").value),
      ...(row.querySelector("[data-skill-barrier-placement-mode]").value==="arena"?{
        placementMode:"arena",
        arenaXPct:Number(row.querySelector("[data-skill-barrier-arena-x]").value),
        arenaYPct:Number(row.querySelector("[data-skill-barrier-arena-y]").value)
      }:row.querySelector("[data-skill-barrier-placement-mode]").value==="behind"?
        {placementMode:"behind"}:{}),
      ...(row.querySelector("[data-skill-barrier-sprite-asset-id]")?.value
        ? {spriteAssetId:row.querySelector("[data-skill-barrier-sprite-asset-id]").value}:{}),
      ...(row.querySelector("[data-skill-barrier-opponent-sprite-asset-id]")?.value
        ? {opponentSpriteAssetId:row.querySelector("[data-skill-barrier-opponent-sprite-asset-id]").value}:{}),
      // Empty enemy fields retain the original shared author values.
      ...(["opponentVisualScale","opponentVisualScaleX","opponentVisualScaleY",
        "opponentArenaXPct","opponentArenaYPct","opponentOffsetForwardPx","opponentOffsetUpPx"]
        .reduce((values,key,index)=>{
          const selectors=[
            "[data-skill-barrier-opponent-visual-scale]",
            "[data-skill-barrier-opponent-visual-scale-x]",
            "[data-skill-barrier-opponent-visual-scale-y]",
            "[data-skill-barrier-opponent-arena-x]",
            "[data-skill-barrier-opponent-arena-y]",
            "[data-skill-barrier-opponent-offset-forward]",
            "[data-skill-barrier-opponent-offset-up]"
          ];
          const raw=row.querySelector(selectors[index])?.value.trim()??"";
          if(raw!=="")values[key]=Number(raw);
          return values;
        },{})),
      ...(row.querySelector("[data-skill-barrier-opponent-placement-mode]")?.value
        ?{opponentPlacementMode:row.querySelector("[data-skill-barrier-opponent-placement-mode]").value}:{}),
      interceptKinds:[...row.querySelectorAll("[data-skill-barrier-intercept-kind]")]
        .filter(input=>input.checked).map(input=>input.value)
    };

    if (kind === "scheduled_effect") {
      const nestedKind = row.querySelector(
        "[data-skill-scheduled-effect-kind]"
      ).value;
      const nested = {
        kind: nestedKind,
        targetScope: "target",
        amount: Number(
          row.querySelector(
            "[data-skill-scheduled-effect-amount]"
          ).value
        )
      };
      if (nestedKind === "damage") {
        nested.channel =
          row.querySelector(
            "[data-skill-scheduled-effect-channel]"
          ).value || null;
      }

      return {
        kind,
        targetScope: "target",
        ...(row.querySelector("[data-skill-scheduled-mine]")?.checked?{visualCue:"ground_mine"}:{}),
        delaySeconds: Number(
          row.querySelector(
            "[data-skill-scheduled-delay-seconds]"
          ).value
        ),
        effects: [nested]
      };
    }


    if (kind === "persistent_zone") {
      const zoneEffectKind=row.querySelector("[data-skill-zone-effect-kind]").value;
      const zsKind=row.querySelector("[data-skill-zone-status-kind]").value;
      const zs={
        id:row.querySelector("[data-skill-zone-status-id]").value,
        kind:zsKind,
        polarity:row.querySelector("[data-skill-zone-status-polarity]").value,
        durationSeconds:Number(row.querySelector("[data-skill-zone-status-duration-seconds]").value),
        stacking:row.querySelector("[data-skill-zone-status-stacking]").value,
        maxStacks:Number(row.querySelector("[data-skill-zone-status-max-stacks]").value),
        tags:commaValuesV1(row.querySelector("[data-skill-zone-status-tags]").value)
      };
      if(zsKind==="outgoing_damage_modifier"){
        zs.modifierPct=Number(row.querySelector("[data-skill-zone-status-outgoing-damage-modifier-pct]").value);
      } else if(zsKind==="heal_inversion"){
        zs.percent=Number(row.querySelector("[data-skill-zone-status-heal-inversion-percent]").value);
      } else if(zsKind==="incoming_effect_modifier"){
        zs.modifierPct=Number(row.querySelector("[data-skill-zone-status-incoming-effect-modifier-pct]").value);
        zs.affectedPolarity=row.querySelector("[data-skill-zone-status-incoming-effect-polarity]").value;
      } else if(zsKind==="stat_modifier"){
        zs.statId=row.querySelector("[data-skill-zone-status-stat-id]").value;
        zs.deltaPoints=Number(row.querySelector("[data-skill-zone-status-delta-points]").value);
      } else if(zsKind==="damage_reflection"){
        zs.percent=Number(row.querySelector("[data-skill-zone-status-reflection-percent]").value);
        readReflectionAuthorControlsV1(row.querySelector('[data-reflection-controls="zone-status"]'), zs);
      } else if(zsKind==="approach_time_modifier"){
        zs.modifierPct=Number(row.querySelector("[data-skill-zone-status-approach-modifier-pct]").value);
      } else if(zsKind==="energy_regen_modifier"){
        zs.modifierPct=Number(row.querySelector("[data-skill-zone-status-energy-regen-modifier-pct]").value);
      } else if(zsKind==="skill_cooldown_rate_modifier"){
        zs.modifierPct=Number(row.querySelector("[data-skill-zone-status-cooldown-rate-modifier-pct]").value);
      } else if(["damage_over_time","heal_over_time","shield"].includes(zsKind)){
        zs.amount=Number(row.querySelector("[data-skill-zone-status-amount]").value);
        if(zsKind!=="shield")
          zs.tickSeconds=Number(row.querySelector("[data-skill-zone-status-tick-seconds]").value);
        if(zsKind==="damage_over_time")
          zs.channel=row.querySelector("[data-skill-zone-status-channel]").value;
      } else if(zsKind==="immunity"){
        zs.domains=[...row.querySelectorAll("[data-skill-zone-status-immunity-domain]")]
          .filter(x=>x.checked).map(x=>x.value);
      }
      return {
        kind,
        targetScope,
        ...(zoneEffectKind==="apply_status" &&
            row.querySelector("[data-skill-zone-persist-after-recall]").checked
          ? {persistAfterRecall:true} : {}),
        ...(zoneEffectKind==="apply_status"?{
          statusBehavior:row.querySelector("[data-skill-zone-status-behavior]").value,
          tickEffect:{kind:"apply_status",targetScope,status:zs}
        }:{}),
        ...(zoneEffectKind==="apply_marker"?{
          tickEffect:{kind:"apply_marker",targetScope,
            marker:captureMarkerDefinitionV1(root,row.querySelector("[data-skill-zone-marker-pick]").value),
            charges:Number(row.querySelector("[data-skill-zone-marker-charges]").value)}
        }:{}),
        ...(row.querySelector("[data-skill-zone-trail-enabled]")?.checked ? {
          trailIndex:Number(row.querySelector("[data-skill-zone-trail-index]").value),
          trailCount:Number(row.querySelector("[data-skill-zone-trail-count]").value)
        } : {}),
        zoneId: row.querySelector(
          "[data-skill-zone-id]"
        ).value,
        radius: row.querySelector(
          "[data-skill-zone-radius]"
        ).value,
        durationSeconds: Number(
          row.querySelector(
            "[data-skill-zone-duration-seconds]"
          ).value
        ),
        tickSeconds: Number(
          row.querySelector(
            "[data-skill-zone-tick-seconds]"
          ).value
        ),
        reactivation: row.querySelector(
          "[data-skill-zone-reactivation]"
        ).value,
        maxActivations: Number(
          row.querySelector(
            "[data-skill-zone-max-activations]"
          ).value
        ),
        radiusGrowthSteps: Number(
          row.querySelector(
            "[data-skill-zone-radius-growth-steps]"
          ).value
        ),
        ...(zoneEffectKind==="damage"?{
          ...(row.querySelector("[data-skill-zone-damage-trigger]").value === "entry_only"
            ? {damageTrigger:"entry_only"} : {}),
          tickDamage:Number(row.querySelector("[data-skill-zone-tick-damage]").value),
          channel:row.querySelector("[data-skill-zone-channel]").value || null
        }:{})
      };
    }

    if (kind === "apply_status") {
      const statusKind = row.querySelector(
        "[data-skill-status-kind]"
      ).value;
      const status = {
        id: row.querySelector(
          "[data-skill-status-id]"
        ).value,
        kind: statusKind,
        polarity: row.querySelector(
          "[data-skill-status-polarity]"
        ).value,
        durationSeconds: Number(
          row.querySelector(
            "[data-skill-status-duration-seconds]"
          ).value
        ),
        stacking: row.querySelector(
          "[data-skill-status-stacking]"
        ).value,
        maxStacks: Number(
          row.querySelector(
            "[data-skill-status-max-stacks]"
          ).value
        ),
        tags: (() => {
          try {
            const stored = JSON.parse(
              row.dataset
                .skillStatusStoredTags ??
                "[]"
            );
            return Array.isArray(stored)
              ? stored
              : [];
          } catch {
            return [];
          }
        })()
      };

      if (statusKind === "stun" &&
          row.querySelector("[data-skill-status-sleep-until-damage]")?.checked===true) {
        status.durationModel="until_damage";
      }
      if (statusKind === "stat_modifier") {
        const activation = row.querySelector("[data-skill-status-activation-condition]")?.value ?? "always";
        if (activation === "moving") status.activationCondition = "moving";
        status.statId = row.querySelector(
          "[data-skill-status-stat-id]"
        ).value;
        status.deltaPoints = Number(
          row.querySelector(
            "[data-skill-status-delta-points]"
          ).value
        );
      } else if(statusKind==="outgoing_damage_modifier"){
        status.modifierPct=Number(row.querySelector("[data-skill-status-outgoing-damage-modifier-pct]").value);
      } else if(statusKind==="heal_inversion"){
        status.percent=Number(row.querySelector("[data-skill-status-heal-inversion-percent]").value);
      } else if(statusKind==="incoming_effect_modifier"){
        status.modifierPct=Number(row.querySelector("[data-skill-status-incoming-effect-modifier-pct]").value);
        status.affectedPolarity=row.querySelector("[data-skill-status-incoming-effect-polarity]").value;
      } else if (statusKind === "approach_time_modifier") {
        status.modifierPct = Number(row.querySelector("[data-skill-status-approach-modifier-pct]").value);
        const appliesTo = row.querySelector("[data-skill-status-approach-applies-to]")?.value ?? "approach";
        if (appliesTo !== "approach") status.appliesTo = appliesTo;
      } else if (statusKind === "energy_regen_modifier") {
        status.modifierPct = Number(row.querySelector("[data-skill-status-energy-regen-modifier-pct]").value);
      } else if (statusKind === "skill_cooldown_rate_modifier") {
        status.modifierPct = Number(row.querySelector("[data-skill-status-cooldown-rate-modifier-pct]").value);
      } else if (
        statusKind === "damage_over_time"
      ) {
        if (row.querySelector("[data-skill-status-dot-activation]")?.value === "moving") status.activationCondition = "moving";
        status.amount = Number(
          row.querySelector(
            "[data-skill-status-amount]"
          ).value
        );
        status.tickSeconds = Number(
          row.querySelector(
            "[data-skill-status-tick-seconds]"
          ).value
        );
        status.channel = row.querySelector(
          "[data-skill-status-channel]"
        ).value;
      } else if (statusKind === "silence") {
        if (row.querySelector("[data-skill-status-silence-scope]")?.value === "offensive") status.silenceScope = "offensive";
      } else if (
        statusKind === "heal_over_time"
      ) {
        status.amount = Number(
          row.querySelector(
            "[data-skill-status-hot-amount]"
          ).value
        );
        status.tickSeconds = Number(
          row.querySelector(
            "[data-skill-status-hot-tick-seconds]"
          ).value
        );
      } else if (statusKind === "shield") {
        status.amount = Number(
          row.querySelector(
            "[data-skill-status-shield-amount]"
          ).value
        );
      } else if (statusKind === "damage_reflection") {
        status.percent = Number(row.querySelector("[data-skill-status-reflection-percent]").value);
        readReflectionAuthorControlsV1(row.querySelector('[data-reflection-controls="main"]'), status);
      } else if (statusKind === "triggered_buff") {
        const triggerNode = row.querySelector("[data-triggered-buff-event]");
        const effects = readStackThresholdEffectRowsV1(
          row.querySelector("[data-triggered-buff-effects-host]"),root
        );
        if (triggerNode?.dataset.legacy === "true" && triggerNode.value === "damage_dealt") {
          status.onDamageDealt = {effects};
        } else {
          status.onEvent = {event:triggerNode?.value ?? "damage_dealt",effects};
        }
      } else if (statusKind === "immunity") {
        status.domains = [
          ...row.querySelectorAll(
            "[data-skill-status-immunity-domain]"
          )
        ]
          .filter((input) => input.checked)
          .map((input) => input.value);
        if (row.querySelector("[data-skill-status-intangible]")?.checked === true) {
          status.intangible = true;
        }
      }
      if (status.stacking === "stack" && row.querySelector("[data-stack-threshold-enabled]")?.checked) {
        status.onStackThreshold = {
          count:Number(row.querySelector("[data-stack-threshold-count]").value),
          consume:row.querySelector("[data-stack-threshold-consume]").value,
          effects:readStackThresholdEffectRowsV1(row.querySelector("[data-stack-threshold-effects-host]"))
        };
      }

      return {
        kind,
        targetScope,
        status
      };
    }

    if (
      kind === "cleanse" ||
      kind === "dispel"
    ) {
      return {
        kind,
        targetScope,
        statusTags: commaValuesV1(
          row.querySelector(
            "[data-skill-effect-status-tags]"
          ).value
        ),
        ...(kind === "cleanse" ? {slowOnly:row.querySelector("[data-skill-effect-cleanse-slow-only]")?.checked===true}: {})
      };
    }

    if (kind === "life_steal") {
      const max = row.querySelector("[data-skill-effect-life-steal-max-heal]").value;
      return {
        kind, targetScope:"self",
        percent:Number(row.querySelector("[data-skill-effect-life-steal-percent]").value),
        ...(max.trim() === "" ? {} : {maxHeal:Number(max)})
      };
    }

    const output = {
      kind,
      targetScope,
      amount: Number(
        row.querySelector(
          "[data-skill-effect-amount]"
        ).value
      )
    };

    if (kind === "damage") {
      output.channel =
        row.querySelector(
          "[data-skill-effect-channel]"
        ).value || null;
      output.ignoreResistancePct = Number(
        row.querySelector(
          "[data-skill-effect-ignore-resistance-pct]"
        ).value
      );
      output.ignoreDamageReductionPct = Number(
        row.querySelector(
          "[data-skill-effect-ignore-damage-reduction-pct]"
        ).value
      );
    }

    return output;
  });

  return buildHumanTacticalSkillEffectsV1(effects.map((effect,index)=>{
    const condition=readCaptureEffectConditionV1(rows[index]);
    return condition===null?effect:{...effect,condition};
  }));
}

function readHumanStatusVisualsV1(root) {
  const output = {};

  for (
    const row of root.querySelectorAll(
      "[data-skill-effect-row]"
    )
  ) {
    if (
      row.querySelector(
        "[data-skill-effect-kind]"
      )?.value !== "apply_status"
    ) {
      continue;
    }

    const statusId = String(
      row.querySelector(
        "[data-skill-status-id]"
      )?.value ?? ""
    ).trim();
    const mode =
      row.querySelector(
        "[data-skill-status-visual-mode]"
      )?.value ?? "none";

    const modelOpacityPct = Number(
      row.querySelector("[data-skill-status-model-opacity]")?.value ?? 100
    );
    if (!Number.isFinite(modelOpacityPct) || modelOpacityPct < 0 || modelOpacityPct > 100)
      throw new RangeError("Opacité du modèle : valeur entre 0 et 100 % requise");
    if (!statusId || (mode === "none" && modelOpacityPct === 100)) {
      continue;
    }

    const presentation = {
      mode,
      tintColor:
        row.querySelector(
          "[data-skill-status-tint-color]"
        )?.value ?? "#9b59d0",
      tintOpacity: Number(
        row.querySelector(
          "[data-skill-status-tint-opacity]"
        )?.value ?? 0.35
      ),
      tintBlinkEnabled:
        row.querySelector(
          "[data-skill-status-tint-blink-enabled]"
        )?.checked === true,
      tintBlinkPeriodMs: Number(
        row.querySelector(
          "[data-skill-status-tint-blink-period-ms]"
        )?.value ?? 600
      )
    };

    if (modelOpacityPct !== 100) presentation.modelOpacity = modelOpacityPct / 100;

    if (
      mode === "sprite" ||
      mode === "both"
    ) {
      const assetId = String(
        row.querySelector(
          "[data-skill-status-visual-asset]"
        )?.value ?? ""
      ).trim();

      if (!assetId) {
        throw new Error(
          "Choisis un sprite pour le visuel du statut « " +
            statusId +
            " »."
        );
      }

      const separateOpponentSprite =
        row.querySelector(
          "[data-skill-status-opponent-visual-enabled]"
        )?.checked === true;
      const opponentAssetId = String(
        row.querySelector(
          "[data-skill-status-opponent-visual-asset]"
        )?.value ?? ""
      ).trim();
      if (separateOpponentSprite && !opponentAssetId) {
        throw new Error(
          "Choisis le sprite côté adversaire pour le statut « " +
            statusId + " », ou désactive le visuel différent."
        );
      }

      presentation.sprite = {
        ...readStatusSpriteControlsV1(row),
        assetId,
        ...(separateOpponentSprite ? { opponentAssetId } : {}),
        displayScale: Number(
          row.querySelector(
            "[data-skill-status-visual-scale]"
          )?.value ?? 1
        ),
        opacity: skillSpriteOpacityPercentToUnitV1(
          row.querySelector(
            "[data-skill-status-visual-opacity]"
          )?.value ?? 85
        )
      };
    }

    const existing =
      output[statusId] ?? null;
    if (
      existing !== null &&
      JSON.stringify(existing) !==
        JSON.stringify(presentation)
    ) {
      throw new Error(
        "Le statut « " +
          statusId +
          " » possède deux présentations différentes dans la même capacité."
      );
    }

    output[statusId] = presentation;
  }

  return output;
}

function statDefinitionField(caption, input) {
  const field = document.createElement("label");
  field.className = "stat-definition-field";

  const title = document.createElement("small");
  title.textContent = caption;

  field.append(title, input);
  return field;
}

// One icon node for a stat (catalog image or emoji), shared by the stat
// value cards and the stat editor rows. Null when the stat has no icon.
function humanStatIconNodeV1(media,className){
  if(!media)return null;
  if(media.emoji){
    const span=document.createElement("span");
    span.className=className+" "+className+"--emoji";
    span.dataset.statIconEmoji=media.emoji;
    span.textContent=media.emoji;
    span.setAttribute("aria-hidden","true");
    return span;
  }
  const img=document.createElement("img");
  img.className=className;
  img.dataset.assetId=media.assetId;
  img.src=media.url??globalVisualAssetUrl(media.file);
  img.width=25;img.height=25;img.alt="";
  return img;
}
function humanStatIconKeyV1(media){
  return media?(media.emoji?"emoji:"+media.emoji:"asset:"+media.assetId):"";
}
function humanStatDefinitionFromDatasetV1(input,id){
  return {id,
    ...(input.dataset.statIcon?{icon:input.dataset.statIcon}:{}),
    ...(input.dataset.statIconAsset?{iconAssetId:input.dataset.statIconAsset}:{})};
}

// Update only icon nodes; never reset unsaved stat input values on hydration.
function refreshHumanStatValueIconsV1(root){
  const assets=EDITOR_VISUAL_ASSETS_BY_ROOT.get(root)??[];
  for(const input of root.querySelectorAll("[data-stat-value]")){
    const title=input.closest(".stat-value-card")?.querySelector(".stat-value-card__title");
    if(!title)continue;
    const current=title.querySelector(".stat-value-card__icon");
    const media=captureStatIconV1(assets,humanStatDefinitionFromDatasetV1(input,input.dataset.statValue));
    if(!media){current?.remove();continue;}
    if(current?.dataset.iconKey===humanStatIconKeyV1(media))continue;
    current?.remove();
    const node=humanStatIconNodeV1(media,"stat-value-card__icon");
    node.dataset.iconKey=humanStatIconKeyV1(media);
    title.prepend(node);
  }
  // Live preview next to each stat in the stat editor.
  for(const row of root.querySelectorAll("[data-stat-definition]")){
    const holder=row.querySelector("[data-stat-definition-icon-preview]");
    if(!holder)continue;
    const media=captureStatIconV1(assets,{id:row.dataset.statDefinition,
      icon:row.querySelector("[data-stat-definition-icon]")?.value??"",
      iconAssetId:row.querySelector("[data-stat-definition-icon-asset]")?.value??""});
    if(holder.dataset.iconKey===humanStatIconKeyV1(media))continue;
    holder.dataset.iconKey=humanStatIconKeyV1(media);
    holder.replaceChildren(...[humanStatIconNodeV1(media,"stat-value-card__icon")].filter(Boolean));
  }
}

function refreshSpeciesStatBudget(root, registry) {
  const output = root.querySelector("[data-creature-stat-budget]");
  if (!output || !registry) return;
  try {
    const statValues = readHumanCreatureStatValuesV1(root, selectedValue(root, "[data-creature-id]"), registry);
    const {spent, budget, remaining} = evaluateCaptureNewCreatureStatBudgetV1({statValues, statRegistry: registry});
    output.textContent = spent + " points répartis · budget de création standard " + budget +
      " · écart au budget " + remaining + ".";
  } catch (error) {
    output.textContent = error.message;
  }
}

function renderHumanStatValuesV1(
  root,
  registry,
  statValues = null
) {
  const host = one(
    root,
    "[data-stat-values-host]"
  );
  const normalized =
    normalizeCaptureStatRegistryV1(registry);
  const values =
    statValues?.values ?? {};

  host.textContent = "";

  for (const definition of normalized.stats) {
    const label =
      document.createElement("label");
    label.className = "stat-value-card";

    const title =
      document.createElement("span");
    title.className = "stat-value-card__title";
    title.textContent = definition.label;

    const input =
      document.createElement("input");
    input.type = "number";
    input.min = "0";
    input.step = "1";
    input.value = String(
      values[definition.id] ?? 0
    );
    if(definition.maxValue!==undefined){
      input.max=String(definition.maxValue);
      title.textContent=definition.label+" (max "+definition.maxValue+")";
    }
    input.dataset.statValue =
      definition.id;
    if(definition.icon)input.dataset.statIcon=definition.icon;
    if(definition.iconAssetId)input.dataset.statIconAsset=definition.iconAssetId;

    const meta =
      document.createElement("small");
    meta.textContent =
      humanStatEffectSummaryV1({
        definition,
        value: values[definition.id] ?? 0
      });

    label.append(title, input, meta);
    host.append(label);
  }
  refreshHumanStatValueIconsV1(root);
  refreshSpeciesStatBudget(root, registry);
}

function renderHumanStatRegistryV1(
  root,
  registry
) {
  const host = one(
    root,
    "[data-stat-registry-host]"
  );
  const normalized =
    normalizeCaptureStatRegistryV1(registry);

  host.textContent = "";

  for (const definition of normalized.stats) {
    const row =
      document.createElement("div");
    row.className = "stat-definition-row";
    row.dataset.statDefinition =
      definition.id;

    const id =
      document.createElement("strong");
    const iconPreview=document.createElement("span");
    iconPreview.className="stat-definition-icon-preview";
    iconPreview.dataset.statDefinitionIconPreview="true";
    id.append(iconPreview,document.createTextNode(definition.id));

    // Icon of the stat (21 December 2026): an emoji typed here, or an icon
    // picked in the shared catalog (never an identifier to type).
    const iconText=document.createElement("input");
    iconText.maxLength=8;
    iconText.placeholder="ex. 🔮";
    iconText.value=definition.icon??"";
    iconText.dataset.statDefinitionIcon="true";
    iconText.setAttribute("aria-label","Icône (emoji) "+definition.id);
    const iconAsset=document.createElement("select");
    iconAsset.dataset.statDefinitionIconAsset="true";
    iconAsset.dataset.assetRole="icon";
    iconAsset.dataset.emptyLabel="Aucune (emoji ou icône par défaut)";
    iconAsset.setAttribute("aria-label","Icône du catalogue "+definition.id);
    if(definition.iconAssetId)createOption(iconAsset,definition.iconAssetId,definition.iconAssetId);
    iconAsset.value=definition.iconAssetId??"";
    populateSelect(iconAsset,EDITOR_VISUAL_ASSETS_BY_ROOT.get(root)??[],"icon");
    const refreshIcon=()=>refreshHumanStatValueIconsV1(root);
    iconText.addEventListener("input",refreshIcon);
    iconAsset.addEventListener("change",refreshIcon);

    const label =
      document.createElement("input");
    label.value = definition.label;
    label.dataset.statDefinitionLabel =
      "true";
    label.setAttribute(
      "aria-label",
      "Libellé " + definition.id
    );

    const damageChannel=humanElementChannelSelectV1(
      root,normalized,"statDefinitionDamageChannel",definition.damageChannel??""
    );

    const damageRate =
      document.createElement("input");
    damageRate.type = "number";
    damageRate.min = "0";
    damageRate.step = "0.05";
    damageRate.value = String(
      definition.damagePctPerPoint
    );
    damageRate.dataset.statDefinitionDamageRate =
      "true";

    const resistanceChannel=humanElementChannelSelectV1(
      root,normalized,"statDefinitionResistanceChannel",definition.resistanceChannel??""
    );

    const resistanceRate =
      document.createElement("input");
    resistanceRate.type = "number";
    resistanceRate.min = "0";
    resistanceRate.step = "0.05";
    resistanceRate.value = String(
      definition.resistancePctPerPoint
    );
    resistanceRate.dataset.statDefinitionResistanceRate =
      "true";

    const chargeRate =
      document.createElement("input");
    chargeRate.type = "number";
    chargeRate.min = "0";
    chargeRate.step = "0.05";
    chargeRate.value = String(
      definition
        .chargeTimeReductionPctPerPoint
    );
    chargeRate.dataset.statDefinitionChargeRate =
      "true";

    // Skill cooldown reduction (%) per point (Speed rule 20 December 2026).
    const cooldownRate =
      document.createElement("input");
    cooldownRate.type = "number";
    cooldownRate.min = "0";
    cooldownRate.step = "0.05";
    cooldownRate.value = String(
      definition.cooldownReductionPctPerPoint ?? 0
    );
    cooldownRate.dataset.statDefinitionCooldownRate =
      "true";

    const maxHpRate =
      document.createElement("input");
    maxHpRate.type = "number";
    maxHpRate.min = "0";
    maxHpRate.step = "0.1";
    maxHpRate.value = String(
      definition.maxHpPerPoint
    );
    maxHpRate.dataset.statDefinitionMaxHpRate =
      "true";

    const outgoingRate=document.createElement("input");
    outgoingRate.type="number";
    outgoingRate.min="0";
    outgoingRate.step="0.05";
    outgoingRate.value=String(definition.outgoingDamagePctPerPoint??0);
    outgoingRate.dataset.statDefinitionOutgoingDamageRate="true";
    const damageReductionRate =
      document.createElement("input");
    damageReductionRate.type = "number";
    damageReductionRate.min = "0";
    damageReductionRate.step = "0.05";
    damageReductionRate.value = String(
      definition.damageReductionPctPerPoint
    );
    damageReductionRate.dataset
      .statDefinitionDamageReductionRate =
        "true";

    const maxValue=document.createElement("input");
    maxValue.type="number";
    maxValue.min="1";
    maxValue.step="1";
    maxValue.placeholder="Aucune";
    maxValue.value=definition.maxValue===undefined?"":String(definition.maxValue);
    maxValue.dataset.statDefinitionMaxValue="true";

    const remove =
      document.createElement("button");
    remove.type = "button";
    remove.className = "small-action";
    remove.textContent = "Retirer";
    remove.dataset.statDefinitionRemove =
      definition.id;

    row.append(
      id,
      statDefinitionField("Nom", label),
      statDefinitionField("Icône (emoji)", iconText),
      statDefinitionField("Ou icône du catalogue", iconAsset),
      statDefinitionField(
        "Canal dégâts",
        damageChannel
      ),
      statDefinitionField(
        "Dégâts % / point",
        damageRate
      ),
      statDefinitionField(
        "Canal résistance",
        resistanceChannel
      ),
      statDefinitionField(
        "Résistance % / point",
        resistanceRate
      ),
      statDefinitionField(
        "Réduction charge % / point",
        chargeRate
      ),
      statDefinitionField(
        "Réduction recharge % / point",
        cooldownRate
      ),
      statDefinitionField("Tous dégâts infligés % / point",outgoingRate),
      statDefinitionField(
        "Réduction dégâts reçus % / point",
        damageReductionRate
      ),
      statDefinitionField(
        "PV max / point",
        maxHpRate
      ),
      ...HUMAN_STAT_EXTRA_EFFECTS_V1.map(effect=>{
        const input=document.createElement("input");
        input.type="number";input.min="0";input.step=effect.step;
        input.value=String(definition[effect.key]??0);
        input.setAttribute("data-stat-definition-"+effect.attr+"-rate","true");
        return statDefinitionField(effect.label,input);
      }),
      statDefinitionField("Valeur maximum (vide = aucune)",maxValue),
      remove
    );
    host.append(row);
  }
  refreshHumanElementChannelSelectsV1(root,normalized);
  captureMarkerRefreshReferenceChoicesV1(root);
  refreshHumanStatValueIconsV1(root);
}

// Icon fields of a stat (row or custom-stat form), written only when set.
function readHumanStatIconFieldsV1(scope,attrPrefix){
  const icon=scope.querySelector("["+attrPrefix+"icon]")?.value?.trim()??"";
  const iconAssetId=scope.querySelector("["+attrPrefix+"icon-asset]")?.value?.trim()??"";
  return {...(icon?{icon}:{}),...(iconAssetId?{iconAssetId}:{})};
}

// Optional per-point effects (20 December 2026), editable on every stat row
// and in the custom-stat form. Written only when non-zero.
const HUMAN_STAT_EXTRA_EFFECTS_V1 = Object.freeze([
  Object.freeze({key:"energyRegenPerPoint",attr:"energy-regen",label:"Énergie (mana) par tour / point",step:"0.01"}),
  Object.freeze({key:"maxEnergyPerPoint",attr:"max-energy",label:"Énergie (mana) max / point",step:"0.05"}),
  Object.freeze({key:"healPctPerPoint",attr:"heal",label:"Soins prodigués % / point",step:"0.05"}),
  Object.freeze({key:"movementSpeedPctPerPoint",attr:"movement-speed",label:"Vitesse de déplacement % / point",step:"0.05"})
]);

// Stat rows name their inputs « data-stat-definition-<effect>-rate », the
// custom-stat form « data-stat-custom-<effect> »: the suffix is explicit so
// a row edit is never silently ignored (bug of 22 December 2026).
function readHumanStatExtraEffectsV1(scope, attrPrefix, attrSuffix = ""){
  const out={};
  for(const effect of HUMAN_STAT_EXTRA_EFFECTS_V1){
    const input=scope.querySelector("["+attrPrefix+effect.attr+attrSuffix+"]");
    if(!input)continue;
    const value=finiteNumber(input.value===""?0:input.value,effect.label);
    if(value<0)throw new RangeError(effect.label+" : valeur positive attendue");
    if(value!==0)out[effect.key]=value;
  }
  return out;
}

function readHumanStatRegistryV1(root) {
  const definitions = [
    ...root.querySelectorAll(
      "[data-stat-definition]"
    )
  ].map((row) => {
    const damageChannel = optionalText(
      row.querySelector(
        "[data-stat-definition-damage-channel]"
      ).value
    );
    const resistanceChannel =
      optionalText(
        row.querySelector(
          "[data-stat-definition-resistance-channel]"
        ).value
      );

    return {
      id: row.dataset.statDefinition,
      label: row.querySelector(
        "[data-stat-definition-label]"
      ).value,
      ...readHumanStatIconFieldsV1(row,"data-stat-definition-"),
      damageChannel,
      resistanceChannel,
      damagePctPerPoint:
        damageChannel === null
          ? 0
          : finiteNumber(
              row.querySelector(
                "[data-stat-definition-damage-rate]"
              ).value,
              "Dégâts % par point"
            ),
      resistancePctPerPoint:
        resistanceChannel === null
          ? 0
          : finiteNumber(
              row.querySelector(
                "[data-stat-definition-resistance-rate]"
              ).value,
              "Résistance % par point"
            ),
      chargeTimeReductionPctPerPoint:
        finiteNumber(
          row.querySelector(
            "[data-stat-definition-charge-rate]"
          ).value,
          "Réduction charge % par point"
        ),
      // Kept for Speed even at 0, so an author's explicit choice is never
      // replaced by the saved-universe Speed upgrade on the next load.
      ...(()=>{
        const input=row.querySelector("[data-stat-definition-cooldown-rate]");
        if(!input)return {};
        const value=finiteNumber(input.value,"Réduction recharge % par point");
        const statId=row.dataset.statDefinition;
        return value!==0||statId==="speed"?{cooldownReductionPctPerPoint:value}:{};
      })(),
      ...readHumanStatExtraEffectsV1(row,"data-stat-definition-","-rate"),
      outgoingDamagePctPerPoint:finiteNumber(
        row.querySelector("[data-stat-definition-outgoing-damage-rate]").value,
        "Tous dégâts infligés % par point"
      ),
      damageReductionPctPerPoint:
        finiteNumber(
          row.querySelector(
            "[data-stat-definition-damage-reduction-rate]"
          ).value,
          "Réduction dégâts reçus % par point"
        ),
      maxHpPerPoint:
        finiteNumber(
          row.querySelector(
            "[data-stat-definition-max-hp-rate]"
          ).value,
          "PV max par point"
        ),
      ...(()=>{
        const text=row.querySelector("[data-stat-definition-max-value]")?.value?.trim()??"";
        return text===""?{}:{maxValue:finiteNumber(text,"Valeur maximum")};
      })()
    };
  });

  return buildHumanStatRegistryV1({
    definitions
  });
}

function readHumanCreatureStatValuesV1(
  root,
  creatureId,
  registry
) {
  const values = {};
  for (
    const input of root.querySelectorAll(
      "[data-stat-value]"
    )
  ) {
    values[input.dataset.statValue] =
      finiteNumber(
        input.value,
        "Stat " + input.dataset.statValue
      );
  }

  return buildHumanCreatureStatValuesV1({
    creatureId,
    values,
    registry
  });
}

function renderHumanProgressionRulesV1(
  root,
  progressionRules
) {
  const rules =
    normalizeCaptureProgressionRulesV1(
      progressionRules
    );
  one(
    root,
    "[data-progression-max-active]"
  ).value = String(rules.maxActiveSkills);

  const host = one(
    root,
    "[data-progression-schedule-host]"
  );
  host.textContent = "";

  rules.slotUnlockSchedule.forEach(
    (step, index) => {
      const row =
        document.createElement("div");
      row.className = "progression-row";
      row.dataset.progressionStep =
        String(index);

      const levelLabel =
        document.createElement("label");
      levelLabel.textContent = "Niveau";
      const levelInput =
        document.createElement("input");
      levelInput.type = "number";
      levelInput.min = "1";
      levelInput.value = String(step.level);
      levelInput.dataset.progressionLevel =
        "true";
      levelLabel.append(levelInput);

      const slotsLabel =
        document.createElement("label");
      slotsLabel.textContent =
        "Slots actifs";
      const slotsInput =
        document.createElement("input");
      slotsInput.type = "number";
      slotsInput.min = "1";
      slotsInput.max = "5";
      slotsInput.value = String(step.slots);
      slotsInput.dataset.progressionSlots =
        "true";
      slotsLabel.append(slotsInput);

      const remove =
        document.createElement("button");
      remove.type = "button";
      remove.className = "small-action";
      remove.textContent = "Retirer";
      remove.dataset.progressionRemove =
        String(index);
      remove.disabled =
        rules.slotUnlockSchedule.length <= 1;

      row.append(
        levelLabel,
        slotsLabel,
        remove
      );
      host.append(row);
    }
  );
}

function readHumanProgressionRulesV1(root) {
  const steps = [
    ...root.querySelectorAll(
      "[data-progression-step]"
    )
  ].map((row) => ({
    level: positiveInteger(
      Number(
        row.querySelector(
          "[data-progression-level]"
        ).value
      ),
      "Niveau du palier"
    ),
    slots: positiveInteger(
      Number(
        row.querySelector(
          "[data-progression-slots]"
        ).value
      ),
      "Slots du palier"
    )
  }));

  return buildHumanProgressionRulesV1({
    maxActiveSkills: positiveInteger(
      Number(
        one(
          root,
          "[data-progression-max-active]"
        ).value
      ),
      "Maximum de capacités actives"
    ),
    slotUnlockSchedule: steps
  });
}

function syncEvolutionControlsV1(root) {
  const enabled = one(
    root,
    "[data-evolution-enabled]"
  ).checked;
  one(
    root,
    "[data-evolution-target]"
  ).disabled = !enabled;
  one(
    root,
    "[data-evolution-level]"
  ).disabled = !enabled;
}

// Deterministic navigation metadata from the ONE asset catalog (never a parallel list).
// Skill cast/travel/impact FX do not belong in a creature animation chooser.
export function captureEditorCreatureVisualKindV1(asset) {
  const tags = Array.isArray(asset?.tags) ? asset.tags : [];
  if (asset?.mediaType !== "image") return null;
  const creatureOwned = asset.category === "creature" ||
    asset.category === "movement" ||
    asset.assetType === "portrait" && tags.includes("creature") ||
    tags.includes("creature") && (tags.includes("attack") || tags.includes("movement"));
  if (!creatureOwned) return null;
  if (tags.includes("idle")) return "idle";
  if (asset.category === "movement" || tags.includes("movement") || tags.includes("roll")) return "movement";
  if (asset.category === "attack" || tags.includes("attack")) return "attack";
  return "model";
}

export function captureEditorAssetMatchesRoleV1(asset, role) {
  // Certified KO strips are runtime references (currently combat/capture-only).
  // The KO-specific controls may edit these references, not other editor roles.
  if(role==="ko")return isCreatureKoAssetV1(asset);
  if (!asset?.compatibility?.uses?.includes("editor")) {
    return false;
  }

  if (role === "creature") {
    return (
      asset.category === "creature" ||
      (
        asset.assetType === "portrait" &&
        asset.tags?.includes("creature")
      )
    );
  }

  if (role === "icon" || role === "creature-icon") {
    return asset.assetType === "icon" ||
      (role === "creature-icon" &&
        asset.assetType === "portrait" &&
        asset.tags?.includes("creature"));
  }
  if (role === "idle") {
    return captureEditorCreatureVisualKindV1(asset) === "idle" &&
      asset.assetType === "sprite" &&
      (asset.resource?.mime === "image/gif" ||
       Number(asset.resource?.frameCount) > 1 ||
       asset.resource?.mime === "image/webp");
  }
  if (role === "movement" || role === "attack") {
    // Genuine animated movement GIFs share the existing sprite appearance path.
    // Legacy static choices are preserved by populateSelect's fallback,
    // never offered as NEW movement or attack animation options.
    return captureEditorCreatureVisualKindV1(asset) === role &&
      asset.assetType === "sprite" &&
      ((Number.isInteger(asset.resource?.frameCount) && asset.resource.frameCount > 1) ||
       (role === "movement" && asset.resource?.format === "animated-image" &&
        ["image/gif","image/webp"].includes(asset.resource?.mime) && asset.compatibility?.uses?.includes("combat")));
  }

  if (
    role === "cast" ||
    role === "travel" ||
    role === "impact" ||
    role === "zone" ||
    role === "status" ||
    role === "dodge"
  ) {
    const tags = Array.isArray(asset.tags)
      ? asset.tags
      : [];
    const creatureOwned =
      asset.category === "creature" ||
      asset.assetType === "portrait" ||
      tags.includes("creature");

    return (
      !creatureOwned &&
      (role !== "travel" || asset.category === "travel" ||
        (asset.category === "skill" && tags.includes("expanding")) ||
        asset.compatibility?.editorRoles?.includes("travel") === true) &&
      asset.mediaType === "image" &&
      (
        asset.assetType === "sprite" ||
        asset.assetType === "fx"
      )
    );
  }

  if (role === "audio") {
    return asset.mediaType === "audio";
  }

  return false;
}

export function captureEditorAssetLibraryGroupV1(asset) {
  return asset?.source?.scope === "user"
    ? "user"
    : "gensrpg";
}


/**
 * Asset elements come from the existing catalog tags and creator-given
 * names/filenames. Synonyms are navigation vocabulary, never gameplay
 * metadata or a replacement for the authored asset definition.
 */
const HUMAN_ASSET_ELEMENT_WORDS_V1 = Object.freeze({
  fire: ["fire", "feu", "fireball", "flame", "flamme", "flammes", "lava", "lave", "volcan", "volcanique"],
  water: ["water", "eau", "aqua", "aquatique", "aquafin", "maree", "hydro"],
  earth: ["earth", "terre", "rock", "roche", "pierre", "stone", "moss"],
  air: ["air", "vent", "wind", "tornade"],
  electric: ["electric", "electricity", "electrique", "electricite", "foudre", "lightning", "eclair", "electro"],
  light: ["light", "lumiere", "luminous", "lumineux"],
  shadow: ["shadow", "ombre", "tenebres", "dark"],
  nature: ["nature", "plante", "plant", "thorn", "ronce"],
  ice: ["ice", "glace", "givre", "frost"],
  poison: ["poison", "toxique", "toxic"],
  steel: ["steel", "acier", "metal"],
  psy: ["psy", "psychique", "psychic"],
  spirit: ["spirit", "esprit", "spectre"]
});

function humanAssetWordsV1(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

function humanAssetElementFromWordsV1(words) {
  for (const known of HUMAN_SKILL_ELEMENT_GROUP_META_V1) {
    const aliases = HUMAN_ASSET_ELEMENT_WORDS_V1[known.element] ?? [known.element];
    if (words.some((word) => aliases.includes(word))) {
      return known.element;
    }
  }
  return null;
}

export function humanVisualAssetElementV1(asset) {
  const tags = Array.isArray(asset?.tags)
    ? asset.tags.flatMap(humanAssetWordsV1)
    : [];
  const tagged = humanAssetElementFromWordsV1(tags);
  if (tagged !== null) return tagged;

  const named = [
    asset?.label,
    asset?.resource?.originalName,
    asset?.resource?.file,
    asset?.id
  ].flatMap(humanAssetWordsV1);
  return humanAssetElementFromWordsV1(named);
}

export function humanVisualAssetGroupsV1(assets) {
  if (!Array.isArray(assets)) {
    throw new TypeError("visual assets must be an array");
  }
  const byId = new Map();
  for (const asset of assets) {
    if (typeof asset?.id === "string" && !byId.has(asset.id)) {
      byId.set(asset.id, asset);
    }
  }
  const entries = [...byId.values()].map((asset) => ({
    id: asset.id,
    name: asset.label || asset.id,
    element: humanVisualAssetElementV1(asset),
    requiredLevel: 0,
    asset
  }));
  return Object.freeze(
    humanSkillSelectorGroupsV1(entries).map((group) =>
      Object.freeze({
        element: group.element,
        label: group.element === null ? "Autres / non classés" : group.label,
        entries: Object.freeze(group.entries.map((entry) => entry.asset))
      })
    )
  );
}

function populateSelect(select, assets, role) {
  const previous = select.value;
  const allowEmpty =
    select.dataset.requiredAsset !== "true";

  select.textContent = "";

  const reactionIcons =
    select.matches?.("[data-creature-reaction-icon]") === true;
  if (allowEmpty) {
    createOption(select, "", select.dataset.emptyLabel ? select.dataset.emptyLabel : role==="ko" ? "Automatique (modèle officiel)" : reactionIcons
      ? "Icône par défaut (Esquive / Défense)" : "Aucun");
    if(role==="ko")createOption(select,"__engine__","Moteur uniquement");
  }

  const matchingAssets = assets.filter(
    (asset) =>
      captureEditorAssetMatchesRoleV1(
        asset,
        role
      ) && (role!=="ko" || isCreatureKoAssetV1(asset,select.dataset.koView))
  );
  // Mobile native menus: no optgroup nesting for this specific chooser.
  // Include EVERY compatible icon from the one shared GenSrpG catalog,
  // including personal session imports. Keep other selectors unchanged.
  if (reactionIcons) {
    const unique = [...new Map(
      matchingAssets.map(asset => [asset.id, asset])
    ).values()].sort((a, b) =>
      String(a.label || a.id).localeCompare(
        String(b.label || b.id), "fr", { sensitivity: "base" }
      )
    );
    for (const asset of unique) {
      const library = captureEditorAssetLibraryGroupV1(asset) === "user"
        ? "Mes assets" : "GenSrpG";
      createOption(select, asset.id, library + " · " + (asset.label || asset.id));
    }
    select.dataset.availableIcons = String(unique.length);
  }
  const libraryGroups = reactionIcons ? [] : [
    {
      id: "gensrpg",
      label: "Bibliothèque GenSrpG"
    },
    {
      id: "user",
      label: "Mes assets"
    }
  ];

  const creatureAnimationSelector = role === "movement" || role === "attack" || role === "idle";
  for (const libraryGroup of libraryGroups) {
    const groupAssets =
      matchingAssets.filter(
        (asset) =>
          captureEditorAssetLibraryGroupV1(
            asset
          ) === libraryGroup.id
      );

    if (groupAssets.length === 0) {
      continue;
    }

    if (creatureAnimationSelector) {
      // Native mobile combobox groups, no nested optgroups. Element + source
      // are derived from the ONE catalog; a static illustration never joins
      // this list, even when tagged "creature" or "movement".
      const compatible = groupAssets.filter(asset =>
        captureEditorCreatureVisualKindV1(asset) === role
      );
      for (const elementGroup of humanVisualAssetGroupsV1(compatible)) {
        const group = document.createElement("optgroup");
        group.label = libraryGroup.label + " · " + elementGroup.label;
        group.dataset.assetOrigin = libraryGroup.id;
        group.dataset.assetElement = elementGroup.element ?? "none";
        group.dataset.assetKind = role;
        for (const asset of [...elementGroup.entries].sort((a,b) =>
          String(a.label || a.id).localeCompare(
            String(b.label || b.id), "fr", {sensitivity:"base"}
          )
        )) {
          createOption(group, asset.id, asset.label || asset.id);
        }
        select.append(group);
      }
      continue;
    }

    for (const elementGroup of humanVisualAssetGroupsV1(groupAssets)) {
      const group = document.createElement("optgroup");
      group.label = libraryGroup.label + " · " + elementGroup.label;
      group.dataset.assetOrigin = libraryGroup.id;
      group.dataset.assetElement = elementGroup.element ?? "none";

      for (const asset of elementGroup.entries) {
        createOption(
          group,
          asset.id,
          asset.label || asset.id
        );
      }
      select.append(group);
    }
  }

  if (previous) {
    if (
      ![...select.options].some(
        (option) =>
          option.value === previous
      )
    ) {
      createOption(
        select,
        previous,
        previous + (creatureAnimationSelector
          ? " — ancien choix (conservé, hors animations)"
          : " — hors catalogue")
      );
    }
    select.value = previous;
  }
}


function populatePrivateAudioSelect(select, entries) {
  const previous = select.value;
  const preferredRoles = String(
    select.dataset.audioRoles ?? ""
  )
    .split(",")
    .map((role) => role.trim())
    .filter(Boolean);

  select.textContent = "";
  createOption(select, "", "Aucun");

  const groups =
    buildPrivateAudioRoleGroupsV1(
      entries,
      preferredRoles
    );

  for (const audioGroup of groups) {
    const group = document.createElement("optgroup");
    group.label = audioGroup.label;
    group.dataset.audioRole = audioGroup.role;

    for (const entry of audioGroup.entries) {
      const option = document.createElement("option");
      option.value = entry.assetId;
      option.textContent = entry.displayLabel;
      option.dataset.audioRole = audioGroup.role;
      option.dataset.audioCategory = entry.category;
      group.append(option);
    }

    select.append(group);
  }

  if (
    previous &&
    [...select.options].some(
      (option) => option.value === previous
    )
  ) {
    select.value = previous;
  }
}

async function hydratePrivateAudioCatalog(
  root,
  listen,
  creatorAudioAssets = null
) {
  const response = await fetch(
    PRIVATE_AUDIO_CATALOG_URL,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error(
      "Catalogue audio indisponible (" +
        response.status +
        ")"
    );
  }

  const catalog = await response.json();
  const entries = Array.isArray(catalog.entries)
    ? [...catalog.entries]
    : [];
  catalog.entries = entries;

  function refreshAudioSelects() {
    for (
      const select of root.querySelectorAll(
        "[data-private-audio]"
      )
    ) {
      populatePrivateAudioSelect(
        select,
        entries
      );
    }
  }

  function mountCreatorAudioImporter(importer) {
    const importButton = importer.querySelector(
      "[data-creator-audio-import]"
    );
    const fileInput = importer.querySelector(
      "[data-creator-audio-file]"
    );
    const roleInput = importer.querySelector(
      "[data-creator-audio-role]"
    );
    const labelInput = importer.querySelector(
      "[data-creator-audio-label]"
    );
    const state = importer.querySelector(
      "[data-creator-audio-state]"
    );

    if (
      !importButton ||
      !fileInput ||
      !roleInput
    ) {
      return;
    }

    if (
      !creatorAudioAssets ||
      typeof creatorAudioAssets.importAudio !==
        "function"
    ) {
      importButton.disabled = true;
      if (state) {
        state.textContent =
          "Import audio personnel indisponible dans ce contexte.";
        state.dataset.tone = "warning";
      }
      return;
    }

    listen(
      importButton,
      "click",
      () => {
        try {
          const file =
            fileInput.files?.[0] ?? null;
          if (!file) {
            throw new Error(
              "Choisis un son MP3, WAV ou OGG."
            );
          }

          const role =
            String(
              roleInput.value ?? ""
            ).trim();
          const label =
            String(
              labelInput?.value ??
                file.name ??
                "Son personnel"
            ).trim();

          const asset =
            creatorAudioAssets.importAudio({
              file,
              label,
              role
            });

          entries.push(asset);
          refreshAudioSelects();

          const card =
            importer.closest?.(".card") ??
            importer.parentElement;
          const compatibleSelect =
            [
              ...(
                card?.querySelectorAll?.(
                  "select[data-private-audio]"
                ) ?? []
              )
            ].find((select) =>
              String(
                select.dataset.audioRoles ?? ""
              )
                .split(",")
                .map(value => value.trim())
                .filter(Boolean)
                .includes(role)
            ) ?? null;

          if (compatibleSelect) {
            compatibleSelect.value =
              asset.assetId;
            compatibleSelect.dispatchEvent(
              new Event("change", {
                bubbles: true
              })
            );
          }

          if (state) {
            state.textContent =
              "Importé : " +
              asset.label +
              " (" +
              asset.assetId +
              ")";
            state.dataset.tone = "ok";
          }

          fileInput.value = "";
          if (labelInput) {
            labelInput.value = "";
          }
        } catch (error) {
          if (state) {
            state.textContent =
              error.message;
            state.dataset.tone = "error";
          }
        }
      }
    );
  }

  refreshAudioSelects();

  for (
    const importer of root.querySelectorAll(
      "[data-creator-audio-importer]"
    )
  ) {
    mountCreatorAudioImporter(importer);
  }

  return catalog;
}

async function hydrateCaptureStatRegistryV1() {
  const response = await fetch(
    MONSTER_CAPTURE_STAT_REGISTRY_URL,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error(
      "Registre stats Monster Capture indisponible (" +
        response.status +
        ")"
    );
  }

  return normalizeCaptureStatRegistryV1(
    await response.json()
  );
}

async function hydrateCaptureProgressionRulesV1() {
  const response = await fetch(
    MONSTER_CAPTURE_PROGRESSION_RULES_URL,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error(
      "Règles de progression Monster Capture indisponibles (" +
        response.status +
        ")"
    );
  }

  return buildHumanProgressionRulesV1(
    await response.json()
  );
}

async function hydrateMonsterCaptureCreatureCatalog(
  statRegistry
) {
  const response = await fetch(
    MONSTER_CAPTURE_CREATURE_CATALOG_URL,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error(
      "Catalogue créatures Monster Capture indisponible (" +
        response.status +
        ")"
    );
  }

  const catalog = await response.json();
  const entries = Array.isArray(catalog.entries)
    ? catalog.entries
    : [];

  const expectedCount = Number(
    catalog.provenance?.sourceCount
  );

  if (
    !Number.isInteger(expectedCount) ||
    expectedCount < 1
  ) {
    throw new RangeError(
      "Le catalogue Monster Capture doit déclarer un sourceCount valide."
    );
  }

  if (entries.length !== expectedCount) {
    throw new RangeError(
      "Le catalogue Monster Capture contient " +
        entries.length +
        " créatures au lieu des " +
        expectedCount +
        " entrées historiques attendues."
    );
  }

  const uniqueIdCount = new Set(
    entries.map((entry) => entry.id)
  ).size;

  if (uniqueIdCount !== entries.length) {
    throw new RangeError(
      "Le catalogue Monster Capture contient des identifiants de créatures dupliqués."
    );
  }

  const canonicalEntries =
    canonicalCaptureCreatureRecordsV1(
      entries
    );

  return Object.freeze(
    canonicalEntries.map((entry) => {
      const record =
        importMonsterCaptureCreatureRecordV1(
          entry
        );
      return Object.freeze({
        ...record,
        statValues:
          importMonsterCaptureStatValuesV1(
            entry,
            statRegistry
          )
      });
    })
  );
}

async function hydrateCaptureShowcaseMarkersV1(){
  const filename="data/capture/showcase/markers.capture-markers-v1.json";
  const response=await fetchPublishedCaptureFileV1(new URL("../../"+filename,import.meta.url));
  if(!response.ok)throw new Error("Marqueurs vitrine indisponibles : "+response.status);
  const payload=await response.json();
  if(payload.schema!=="capture-markers-v1")throw new RangeError("Format de bibliothèque de marqueurs invalide");
  return normalizeCaptureMarkerLibraryV1(payload.markers);
}

async function hydrateCaptureShowcaseSkillPresetsV1() {
  const transfers = await Promise.all(
    CAPTURE_SHOWCASE_SKILL_PRESET_FILES_V1.map(
      async (presetFile) => {
        const response = await fetchPublishedCaptureFileV1(
          new URL(
            "../../" + presetFile,
            import.meta.url
          )
        );

        if (!response.ok) {
          throw new Error(
            "Preset capacité vitrine Capture indisponible : " +
              presetFile +
              " (" +
              response.status +
              ")"
          );
        }

        const transfer =
          importCaptureTransferJsonV1(
            await response.text()
          );

        if (transfer.kind !== "skill") {
          throw new RangeError(
            "Un preset de capacité vitrine Capture doit être une capacité : " +
              presetFile
          );
        }

        return applyCaptureShowcaseAudioV1(transfer);
      }
    )
  );

  const ids = transfers.map(
    (transfer) => transfer.value.draft.id
  );

  if (new Set(ids).size !== ids.length) {
    throw new RangeError(
      "Les presets de capacités vitrine Capture contiennent un identifiant dupliqué."
    );
  }

  return Object.freeze(transfers);
}

async function hydrateCaptureShowcaseCreaturePresetsV1(
  statRegistry
) {
  const transfers = await Promise.all(
    CAPTURE_SHOWCASE_CREATURE_PRESET_FILES_V1.map(
      async (presetFile) => {
        const response = await fetchPublishedCaptureFileV1(
          new URL(
            "../../" + presetFile,
            import.meta.url
          )
        );

        if (!response.ok) {
          throw new Error(
            "Preset vitrine Capture indisponible : " +
              presetFile +
              " (" +
              response.status +
              ")"
          );
        }

        const transfer =
          importCaptureTransferJsonV1(
            await response.text(),
            { statRegistry }
          );

        if (transfer.kind !== "creature") {
          throw new RangeError(
            "Un preset vitrine Capture doit être une créature : " +
              presetFile
          );
        }

        // Resolve the official sounds into the SAME creature presentation,
        // preserving exact archived transfer files.
        return applyCaptureShowcaseAudioV1(
          transfer,
          statRegistry
        );
      }
    )
  );

  const ids = transfers.map(
    (transfer) => transfer.value.draft.id
  );

  if (new Set(ids).size !== ids.length) {
    throw new RangeError(
      "Les presets vitrine Capture contiennent un identifiant de créature dupliqué."
    );
  }

  return Object.freeze(transfers);
}

async function hydrateCaptureCreatureVisualMetadataV1() {
  const uniqueBindings = [
    ...new Map(
      CAPTURE_CREATURE_VISUAL_BINDINGS_V1.map(
        (binding) => [
          binding.metaId,
          binding
        ]
      )
    ).values()
  ];

  const entries = await Promise.all(
    uniqueBindings.map(async (binding) => {
      const response = await fetch(
        globalVisualAssetUrl(
          binding.metaFile
        ),
        { cache: "no-store" }
      );

      if (!response.ok) {
        throw new Error(
          "Metadata visuelle créature indisponible : " +
            binding.metaId +
            " (" +
            response.status +
            ")"
        );
      }

      return [
        binding.metaId,
        await response.json()
      ];
    })
  );

  return Object.freeze(
    Object.fromEntries(entries)
  );
}

async function hydrateNativeSkillCatalog() {
  const response = await fetch(
    NATIVE_SKILL_CATALOG_URL,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error(
      "Bibliothèque native indisponible (" +
      response.status +
      ")"
    );
  }

  const catalog = await response.json();
  const entries = Array.isArray(catalog.entries)
    ? catalog.entries
    : [];

  return new Map(
    entries.map((entry) => {
      const definition =
        normalizeSkillDefinition(entry.definition);

      const draft =
        normalizeCaptureSkillEditorDraftV1({
          schema: "capture-skill-editor-draft-v1",
          id: definition.id,
          description:
            "Capacité native du laboratoire.",
          requiredLevel: 1,
          usageScopes: ["capture", "combat"],
          definition,
          presentation: null
        });

      return [draft.id, draft];
    })
  );
}

async function hydrateAssetCatalog(root, listen, creatorVisualAssets = null) {
  // Read the device library in parallel with the catalog download: the
  // editor must not become ready later than before for every author.
  const personalVisualRestore =
    creatorVisualAssets &&
    typeof creatorVisualAssets.restore === "function"
      ? Promise.resolve()
          .then(() => creatorVisualAssets.restore())
          .then(
            (restored) => ({ restored, error: null }),
            (error) => ({ restored: [], error })
          )
      : null;
  const response = await fetch(
    GLOBAL_VISUAL_LIBRARY.catalogUrl,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error(
      "Catalogue assets indisponible (" +
      response.status +
      ")"
    );
  }

  const catalog = await response.json();
  const assets = Array.isArray(catalog.assets)
    ? [...catalog.assets]
    : [];
  assets.push(...releaseFX.filter(f=>!assets.some(a=>a.id===f.id)));
  catalog.assets = assets;

  // Personal images saved on this device come back with their stable IDs,
  // before any select is filled, so saved creatures find them again.
  let personalVisualRestoreError = null;
  if (personalVisualRestore) {
    const { restored, error } = await personalVisualRestore;
    assets.push(...restored);
    personalVisualRestoreError = error;
  }

  const byId = new Map(
    assets.map((asset) => [asset.id, asset])
  );
  EDITOR_VISUAL_ASSETS_BY_ROOT.set(
    root,
    Object.freeze([...assets])
  );
  refreshHumanStatValueIconsV1(root);
  populateBurrowStageAssetChoicesV1(root, assets);

  for (const select of root.querySelectorAll("[data-asset-role]")) {
    populateSelect(
      select,
      assets,
      select.dataset.assetRole
    );
  }
  syncHumanCreatureReactionControlsV1(root);
  captureMarkerRefreshReferenceChoicesV1(root);
  root.dispatchEvent(new Event("capture-visual-assets-changed"));

  function previewUrl(asset) {
    const runtimeUrl =
      asset?.resource?.runtimeUrl;
    const file = asset?.resource?.file;
    const url =
      typeof runtimeUrl === "string" &&
      runtimeUrl.trim() !== ""
        ? runtimeUrl
        : typeof file === "string" &&
            file.trim() !== ""
          ? globalVisualAssetUrl(file)
          : null;

    return url;
  }
  function previewAsset(assetId, image) {
    const asset=byId.get(assetId);
    const url=previewUrl(asset);
    if (!url) {
      image.removeAttribute("src");
      image.dataset.empty = "true";
      return;
    }

    if (image.getAttribute("src") !== url) image.src = url;
    image.alt = asset.label || asset.id;
    image.dataset.empty = "false";
  }
  function preview(select, image) { previewAsset(select.value,image); }

  const frontSelect = one(
    root,
    "[data-creature-front-select]"
  );
  const backSelect = one(
    root,
    "[data-creature-back-select]"
  );
  const iconSelect = one(
    root,
    "[data-creature-icon-select]"
  );

  const frontImage = one(root, "[data-preview-front]");
  const backImage = one(root, "[data-preview-back]");
  const iconImage = one(root, "[data-preview-icon]");
  const socketFrontImage = one(
    root,
    "[data-socket-front-preview]"
  );
  const socketBackImage = one(
    root,
    "[data-socket-back-preview]"
  );

  function syncPreviews(select, images) {
    for (const image of images) {
      preview(select, image);
    }
  }

  // The main thumbnail uses exactly one source. Keep the static reference
  // separately for socket authoring and for a failed/missing idle only.
  const idleSelects = {
    mode: one(root,"[data-creature-idle-mode]"),
    frontAssetId: one(root,"[data-creature-idle-front-visual]"),
    backAssetId: one(root,"[data-creature-idle-back-visual]")
  };
  const failedIdleByImage = new WeakMap();
  const stripPreviews = new WeakMap();
  function stopStripPreview(image) {
    const record=stripPreviews.get(image);
    if (!record) return;
    stripPreviews.delete(image);
    record.player?.cancel();
    record.canvas.remove();
    image.style.display=record.display;
  }
  function showStripPreview(image, asset, speed) {
    const existing=stripPreviews.get(image);
    const url=previewUrl(asset);
    if(existing?.url===url && existing.speed===speed) return;
    stopStripPreview(image);
    const canvas=image.ownerDocument.createElement("canvas");
    const style=image.ownerDocument.defaultView.getComputedStyle(image);
    Object.assign(canvas.style,{
      width:parseFloat(style.width)>0?style.width:"100%",height:parseFloat(style.height)>0?style.height:"auto",objectFit:"contain",
      maxWidth:"100%",transform:image.style.transform,transformOrigin:style.transformOrigin
    });
    canvas.setAttribute("role","img");
    canvas.setAttribute("aria-label",asset.label||asset.id);
    const record={canvas,url,speed,display:image.style.display};
    stripPreviews.set(image,record);
    image.removeAttribute("src");
    image.style.display="none";
    image.dataset.empty="false";
    image.after(canvas);
    const source=image.ownerDocument.createElement("img");
    function fail() {
      if(stripPreviews.get(image)!==record) return;
      failedIdleByImage.set(image,asset.id);
      syncCreatureViewPreviews();
    }
    source.onload=()=>{
      if(stripPreviews.get(image)!==record || !canvas.isConnected) return;
      try { record.player=playCreatureIdleStripV1(canvas,source,{...asset.resource,frameSpeedMultiplier:speed}); }
      catch { fail(); }
    };
    source.onerror=fail;
    if(url)source.src=url;else fail();
  }
  function syncCreatureViewPreviews() {
    const idle = Object.fromEntries(Object.entries(idleSelects).map(([k,select])=>[k,select.value]));
    for (const [view, fixed, image] of [
      ["opponent",frontSelect,frontImage],["player",backSelect,backImage]
    ]) {
      const idleId=creatureIdleAssetIdForViewV1(idle,view);
      const asset=byId.get(idleId);
      const active=Boolean(asset);
      if(failedIdleByImage.get(image)!==idleId)failedIdleByImage.delete(image);
      const failed=active && failedIdleByImage.get(image)===idleId;
      fixed.disabled=active;
      fixed.title=active ? "Image fixe de secours : désactiver l’idle pour la modifier." : "";
      const label=image.parentElement?.querySelector("span");
      const side=view==="player"?"Dos / profil gauche":"Face / profil droit";
      image.dataset.idlePreview=active&&!failed?"true":"false";
      if(active&&!failed&&!isNativeCreatureIdlePreviewV1(asset) && Number(asset.resource?.frameCount)>1) {
        const speed=numericValue(root,`[data-creature-idle-${view==="player"?"back":"front"}-speed]`)||1;
        if(label)label.textContent=side+" — idle";
        showStripPreview(image,asset,speed);
        continue;
      }
      stopStripPreview(image);
      previewAsset(active&&!failed?idleId:fixed.value,image);
      if(label)label.textContent=side+(active&&!failed?" — idle":failed?" — secours":"");
    }
    syncMirrorPreview();
  }
  // Side view with the automatic mirror: the back card shows the left profile
  // the team will really use (the front art, flipped).
  function syncMirrorPreview() {
    const mirror=root.querySelector("[data-preview-mirror]");
    if(!mirror)return;
    const active=root.querySelector("[data-creature-side-mirror]")?.checked===true &&
      root.querySelector("[data-combat-style]")?.value==="atb-side";
    mirror.hidden=!active;
    mirror.parentElement.dataset.mirrored=active?"true":"false";
    if(!active)return;
    const source=frontImage.getAttribute("src");
    if(source){mirror.src=source;mirror.dataset.empty="false";}
    else previewAsset(frontSelect.value,mirror);
    const label=mirror.parentElement.querySelector("span");
    if(label)label.textContent="Profil gauche (miroir automatique)";
  }
  for(const selector of ["[data-creature-side-mirror]","[data-combat-style]"]){
    const control=root.querySelector(selector);
    if(control)listen(control,"change",syncCreatureViewPreviews);
  }
  for(const [select,socket] of [[frontSelect,socketFrontImage],[backSelect,socketBackImage]]) {
    listen(select,"change",()=>{preview(select,socket);syncCreatureViewPreviews();});
    preview(select,socket);
  }
  for(const select of Object.values(idleSelects))listen(select,"change",syncCreatureViewPreviews);
  for(const side of ["front","back"])listen(one(root,`[data-creature-idle-${side}-speed]`),"input",syncCreatureViewPreviews);
  for(const [image,view] of [[frontImage,"opponent"],[backImage,"player"]]){
    listen(image,"error",()=>{
      if(image.dataset.idlePreview!=="true")return;
      const idle=Object.fromEntries(Object.entries(idleSelects).map(([k,select])=>[k,select.value]));
      const idleId=creatureIdleAssetIdForViewV1(idle,view);
      if(idleId)failedIdleByImage.set(image,idleId);
      syncCreatureViewPreviews();
    });
  }
  listen(root,"capture-visual-assets-changed",syncCreatureViewPreviews);
  mountCreatureKoEditorV1(root,assets,previewUrl,listen);
  listen(iconSelect,"change",()=>syncPreviews(iconSelect,[iconImage]));
  syncPreviews(iconSelect,[iconImage]);
  syncCreatureViewPreviews();

  function refreshCreatorAssetLists() {
    EDITOR_VISUAL_ASSETS_BY_ROOT.set(
      root,
      Object.freeze([...assets])
    );
    refreshHumanStatValueIconsV1(root);
    populateBurrowStageAssetChoicesV1(root, assets);
    for (
      const select of root.querySelectorAll(
        "[data-asset-role]"
      )
    ) {
      populateSelect(
        select,
        assets,
        select.dataset.assetRole
      );
    }
    syncHumanCreatureReactionControlsV1(root);
    captureMarkerRefreshReferenceChoicesV1(root);
    root.dispatchEvent(new Event("capture-visual-assets-changed"));
  }

  installReleaseFX(root, assets, previewUrl);

  function mountCreatorVisualImporter(
    importer
  ) {
    const creatorImportButton =
      importer.querySelector(
        "[data-creator-visual-import]"
      );
    const creatorImportFile =
      importer.querySelector(
        "[data-creator-visual-file]"
      );
    const creatorImportRole =
      importer.querySelector(
        "[data-creator-visual-role]"
      );
    const creatorImportLabel =
      importer.querySelector(
        "[data-creator-visual-label]"
      );
    const creatorImportState =
      importer.querySelector(
        "[data-creator-visual-state]"
      );

    if (
      !creatorImportButton ||
      !creatorImportFile ||
      !creatorImportRole
    ) {
      return;
    }

    if (
      !creatorVisualAssets ||
      typeof creatorVisualAssets.importImage !==
        "function"
    ) {
      creatorImportButton.disabled = true;
      if (creatorImportState) {
        creatorImportState.textContent =
          "Import personnel indisponible dans ce contexte.";
        creatorImportState.dataset.tone =
          "warning";
      }
      return;
    }

    listen(
      creatorImportButton,
      "click",
      async () => {
        creatorImportButton.disabled = true;
        try {
          const file =
            creatorImportFile.files?.[0];
          if (!file) {
            throw new Error(
              "Choisis une image PNG, WebP, JPEG ou GIF pour l’idle."
            );
          }

          const role =
            String(
              creatorImportRole.value ?? ""
            ).trim();
          const label =
            String(
              creatorImportLabel?.value ??
                file.name ??
                "Asset personnel"
            ).trim();

          const persistent =
            typeof creatorVisualAssets.importImagePersistent ===
              "function" &&
            creatorVisualAssets.persistent === true;
          const asset = persistent
            ? await creatorVisualAssets.importImagePersistent({
                file,
                label,
                role
              })
            : creatorVisualAssets.importImage({
                file,
                label,
                role
              });

          if (!byId.has(asset.id)) {
            assets.push(asset);
          }

          byId.set(asset.id, asset);
          refreshCreatorAssetLists();

          const preferredSelect =
            role === "creature"
              ? frontSelect
              : root.querySelector(
                  '[data-asset-role="' +
                    role +
                    '"]'
                );

          if (preferredSelect) {
            preferredSelect.value =
              asset.id;
            preferredSelect.dispatchEvent(
              new Event("change", {
                bubbles: true
              })
            );
          }

          for (
            const state of root.querySelectorAll(
              "[data-creator-visual-state]"
            )
          ) {
            state.textContent =
              (persistent
                ? "Importé et enregistré sur cet appareil : "
                : "Importé pour cette session : ") +
              asset.label;
            state.dataset.tone = "ok";
          }

          creatorImportFile.value = "";
          if (creatorImportLabel) {
            creatorImportLabel.value = "";
          }
        } catch (error) {
          if (creatorImportState) {
            creatorImportState.textContent =
              error.message;
            creatorImportState.dataset.tone =
              "error";
          }
        } finally {
          creatorImportButton.disabled = false;
        }
      }
    );
    if (personalVisualRestoreError && creatorImportState) {
      creatorImportState.textContent =
        "Images personnelles non rechargées : " +
        (personalVisualRestoreError.message ?? String(personalVisualRestoreError));
      creatorImportState.dataset.tone = "warning";
    }
  }

  for (
    const importer of root.querySelectorAll(
      "[data-creator-visual-importer]"
    )
  ) {
    mountCreatorVisualImporter(importer);
  }

  // The two existing creature animation chapters own their own compact import
  // controls. The resulting horizontal strip enters the SAME asset session,
  // selector and CreaturePresentation as manually imported movement/attack.
  // No second sprite player, animation schema or persistent asset store.
  const importedCreatureFrameCounts=new Map();
  for (const importer of root.querySelectorAll("[data-creature-animation-importer]")) {
    const kind=importer.getAttribute("data-creature-animation-importer");
    if(kind!=="movement"&&kind!=="attack")continue;
    const disclosure=importer.querySelector("[data-creature-animation-toggle]");
    const body=importer.querySelector("[data-creature-animation-body]");
    if(disclosure&&body){
      listen(disclosure,"click",()=>{
        body.hidden=!body.hidden;
        disclosure.setAttribute("aria-expanded",String(!body.hidden));
      });
    }
    const input=importer.querySelector("[data-creature-animation-files]");
    const zip=importer.querySelector("[data-creature-animation-zip]");
    const name=importer.querySelector("[data-creature-animation-name]");
    const side=importer.querySelector("[data-creature-animation-target]");
    const button=importer.querySelector("[data-creature-animation-import]");
    const status=importer.querySelector("[data-creature-animation-status]");
    const selectors=kind==="movement"?
      ["[data-creature-movement-visual]","[data-creature-movement-back-visual]"]:
      ["[data-creature-ranged-attack-visual]","[data-creature-ranged-attack-back-visual]"];
    const frameSelector=kind==="movement"?
      "[data-creature-movement-frames]":"[data-creature-ranged-attack-frames]";
    const modeSelector=kind==="movement"?
      "[data-creature-movement-mode]":"[data-creature-ranged-attack-mode]";
    if(!creatorVisualAssets?.importImage){
      button.disabled=true;status.textContent="Import personnel indisponible";continue;
    }
    listen(input,"change",()=>{if(input.files.length)zip.value="";});
    listen(zip,"change",()=>{if(zip.files.length)input.value="";});
    listen(button,"click",async()=>{
      button.disabled=true;status.dataset.tone="info";
      status.textContent="Vérification des frames et assemblage de la planche…";
      try{
        const archive=zip.files?.[0];
        const files=[...(input.files??[])];
        if(!!archive===!!files.length)
          throw Error("Choisis soit des images séparées, soit un ZIP");
        const source=archive?await readCreatureAnimationZipV1(archive):files;
        const strip=await buildCreatureAnimationStripV1(source);
        const sideIndex=side.value==="back"?1:0;
        const other=root.querySelector(selectors[1-sideIndex]);
        const oldCount=importedCreatureFrameCounts.get(other?.value);
        if(oldCount!=null&&oldCount!==strip.frames)
          throw Error("FACE et DOS doivent avoir le même nombre de frames ("+
            oldCount+" contre "+strip.frames+"). Réimporte une séquence correspondante.");
        const label=name.value.trim()||(
          (kind==="movement"?"Mouvement":"Attaque")+" "+
          (sideIndex===0?"FACE":"DOS")+" · "+strip.frames+" frames"
        );
        const asset=creatorVisualAssets.importImage({
          file:strip.file,label,role:kind
        });
        assets.push(asset);byId.set(asset.id,asset);
        importedCreatureFrameCounts.set(asset.id,strip.frames);
        refreshCreatorAssetLists();
        const target=root.querySelector(selectors[sideIndex]);
        target.value=asset.id;
        target.dispatchEvent(new Event("change",{bubbles:true}));
        const frames=root.querySelector(frameSelector);
        frames.value=String(strip.frames);
        frames.dispatchEvent(new Event("change",{bubbles:true}));
        const mode=root.querySelector(modeSelector);
        mode.value="sprite";
        mode.dispatchEvent(new Event("change",{bubbles:true}));
        status.textContent="Importé : "+strip.frames+" frames · "+
          strip.frameWidth+"×"+strip.frameHeight+" · "+
          (sideIndex?"DOS joueur":"FACE adversaire")+
          ". Planche prête dans la bibliothèque de cette session.";
        status.dataset.tone="ok";
        input.value="";zip.value="";
      }catch(error){
        status.textContent="Import refusé : "+(error?.message??String(error));
        status.dataset.tone="error";
      }finally{button.disabled=false;}
    });
  }

  const scaleInput = one(
    root,
    "[data-creature-display-scale]"
  );
  const scaleOutput = one(
    root,
    "[data-creature-scale-value]"
  );

  function syncScalePreview() {
    const scale = Number(scaleInput.value) || 1;
    scaleOutput.textContent =
      scale.toFixed(2) + "×";

    const custom = one(root, "[data-creature-custom-views]").checked;
    const idleActive=["gif","both"].includes(selectedValue(root,"[data-creature-idle-mode]")) &&
      captureCreatureEditorHasSpriteV1(root,"idle");
    scaleInput.disabled=custom||idleActive;
    one(root, "[data-creature-view-settings]").hidden = !custom;
    for (const [view, images] of [
      ["opponent", [frontImage]],
      ["player", [backImage]]
    ]) {
      const viewScale = one(root, "[data-creature-" + view + "-scale]");
      if (!custom) viewScale.value = String(scale);
      for (const axis of ["scale", "x", "y"]) {
        one(root, "[data-creature-" + view + "-" + axis + "]").disabled = !custom||(axis==="scale"&&idleActive);
      }
      const resolvedScale = custom ? Number(viewScale.value) || scale : scale;
      const x = custom ? numericValue(root, "[data-creature-" + view + "-x]") : 0;
      const y = custom ? numericValue(root, "[data-creature-" + view + "-y]") : 0;
      for (const image of images) {
        const side=view === "player" ? "back" : "front";
        const idlePreview=image.dataset.idlePreview === "true";
        const sx=idlePreview ? x+numericValue(root,`[data-creature-idle-${side}-offset-x]`) : x;
        const sy=idlePreview ? y+numericValue(root,`[data-creature-idle-${side}-offset-y]`) : y;
        const size=idlePreview ? (numericValue(root,`[data-creature-idle-${side}-scale]`)||resolvedScale) : resolvedScale;
        image.style.transform = `translate(${sx}px, ${sy}px) scale(${size})`;
        const strip=stripPreviews.get(image);
        if(strip)strip.canvas.style.transform=image.style.transform;
      }
    }
    // The fields show effective size; preserve the relative contract bounds.
    for(const [role,key,view,min] of [
      ["idle","idle-front-scale","opponent",0.25],["idle","idle-back-scale","player",0.25],
      ["movement","movement-player-scale","player",0.1],["movement","movement-opponent-scale","opponent",0.1],
      ["attack","ranged-attack-player-scale","player",0.1],["attack","ranged-attack-opponent-scale","opponent",0.1]
    ]){
      const input=one(root,"[data-creature-"+key+"]");
      const factor=captureCreatureEditorHasSpriteV1(root,role)?captureCreatureEditorBaseScaleV1(root,view):1;
      input.min=String(Number((min*factor).toPrecision(14)));
      input.max=String(Number((8*factor).toPrecision(14)));
      input.step="any";
    }
    // Keep the existing socket-editing reference frame separate from combat placement.
    for (const image of [socketFrontImage, socketBackImage]) {
      image.style.transform = `scale(${scale})`;
    }
  }

  listen(one(root, "[data-creature-custom-views]"), "change", syncScalePreview);
  for(const side of ["front","back"])
    for(const key of ["scale","offset-x","offset-y"])
      listen(one(root,`[data-creature-idle-${side}-${key}]`),"input",syncScalePreview);
  for(const key of ["idle-mode","idle-front-visual","idle-back-visual","movement-visual","movement-back-visual","ranged-attack-visual","ranged-attack-back-visual"])
    listen(one(root,"[data-creature-"+key+"]"),"change",syncScalePreview);
  for (const view of ["player", "opponent"]) {
    for (const axis of ["scale", "x", "y"]) {
      listen(one(root, "[data-creature-" + view + "-" + axis + "]"), "input", syncScalePreview);
    }
  }

  listen(
    scaleInput,
    "input",
    syncScalePreview
  );
  syncScalePreview();

  return catalog;
}

function initialSocketStore() {
  return new Map();
}

function socketList(store) {
  const sockets = [];

  for (const [id, value] of store.entries()) {
    if (!value.front) {
      continue;
    }

    sockets.push({
      id,
      label: value.label || id,
      front: value.front,
      back: value.back ?? null
    });
  }

  return sockets;
}

export function syncCaptureSkillSocketOptionsV1({
  existingValue = "",
  existingOptions = [],
  sockets = []
}) {
  const centerLabel =
    existingOptions.find(
      (option) => option.value === ""
    )?.label || "Centre par défaut";

  const options = [
    Object.freeze({
      value: "",
      label: centerLabel
    })
  ];

  const seen = new Set([""]);

  for (const socket of sockets) {
    if (
      !socket ||
      typeof socket.id !== "string" ||
      socket.id.trim() === "" ||
      !socket.front
    ) {
      continue;
    }

    const id = socket.id.trim();
    if (seen.has(id)) {
      continue;
    }
    seen.add(id);

    options.push(
      Object.freeze({
        value: id,
        label:
          typeof socket.label === "string" &&
          socket.label.trim() !== ""
            ? socket.label.trim()
            : id
      })
    );
  }

  const requestedValue =
    typeof existingValue === "string"
      ? existingValue.trim()
      : "";

  if (
    requestedValue !== "" &&
    !seen.has(requestedValue)
  ) {
    const previous =
      existingOptions.find(
        (option) =>
          option?.value === requestedValue
      ) ?? null;
    const previousLabel =
      typeof previous?.label === "string"
        ? previous.label.trim()
        : "";

    seen.add(requestedValue);
    options.push(
      Object.freeze({
        value: requestedValue,
        label:
          previousLabel !== ""
            ? previousLabel
            : requestedValue +
              " · référence sauvegardée"
      })
    );
  }

  return Object.freeze({
    options: Object.freeze(options),
    value: seen.has(requestedValue)
      ? requestedValue
      : ""
  });
}

function ensureSkillSocketReferenceOptionV1(
  root,
  socketId
) {
  const value =
    typeof socketId === "string"
      ? socketId.trim()
      : "";

  if (value === "") {
    return;
  }

  const select = one(
    root,
    "[data-skill-socket]"
  );
  if (
    [...select.options].some(
      (option) => option.value === value
    )
  ) {
    return;
  }

  createOption(
    select,
    value,
    value + " · référence sauvegardée"
  );
}

function syncSkillSocketSelect(root, sockets) {
  const select = one(
    root,
    "[data-skill-socket]"
  );
  const current = select.value;

  const result =
    syncCaptureSkillSocketOptionsV1({
      existingValue: current,
      existingOptions: [
        ...select.options
      ].map((option) => ({
        value: option.value,
        label: option.textContent
      })),
      sockets: socketList(sockets)
    });

  select.textContent = "";
  for (const option of result.options) {
    createOption(
      select,
      option.value,
      option.label
    );
  }
  select.value = result.value;
}

export function captureSelectedSocketPointV1({
  sockets,
  socketId,
  view
}) {
  if (!(sockets instanceof Map)) {
    throw new TypeError("sockets must be a Map");
  }
  if (view !== "front" && view !== "back") {
    throw new RangeError(
      "socket view must be front or back"
    );
  }

  const socket = sockets.get(socketId);
  const point = socket?.[view] ?? null;

  if (point === null) {
    return null;
  }

  return {
    x: Number(point.x),
    y: Number(point.y)
  };
}

function clearSocketMarker(surface) {
  surface.querySelector(
    "[data-socket-marker]"
  )?.remove();
}

function syncCreatureSocketMarkers(
  root,
  sockets
) {
  const socketId = selectedValue(
    root,
    "[data-socket-kind]"
  );

  for (
    const surface of root.querySelectorAll(
      "[data-socket-surface]"
    )
  ) {
    const point =
      captureSelectedSocketPointV1({
        sockets,
        socketId,
        view: surface.dataset.socketView
      });

    if (point === null) {
      clearSocketMarker(surface);
      continue;
    }

    updateSocketMarker(
      surface,
      point,
      socketId
    );
  }
}

function updateSocketMarker(
  surface,
  point,
  socketId = ""
) {
  let marker = surface.querySelector("[data-socket-marker]");
  if (!marker) {
    marker = document.createElement("span");
    marker.dataset.socketMarker = "true";
    marker.className = "socket-marker";
    surface.append(marker);
  }

  marker.dataset.socketId = socketId;
  marker.style.left = (point.x * 100) + "%";
  marker.style.top = (point.y * 100) + "%";
}

function readCreatureFields(
  root,
  sockets,
  previousDraft = null
) {
  const elements = checkedValues(
    root,
    "[data-element]:checked"
  );
  const spriteScale=(selector,view,role)=>captureCreatureSpriteScaleFromEditorV1(
    numericValue(root,selector),captureCreatureEditorBaseScaleV1(root,view),
    captureCreatureEditorHasSpriteV1(root,role));

  const resistances = {};
  for (const input of root.querySelectorAll("[data-resistance]")) {
    resistances[input.dataset.resistance] = input.value;
  }

  return {
    id: selectedValue(root, "[data-creature-id]"),
    displayName: selectedValue(
      root,
      "[data-creature-name]"
    ),
    description: selectedValue(
      root,
      "[data-creature-description]"
    ),
    level: numericValue(root, "[data-creature-level]"),
    sourceStats:
      legacySourceStatsV1(
        previousDraft
      ),
    elements,
    resistances,
    capture: {
      capturable: one(
        root,
        "[data-capturable]"
      ).checked,
      captureRate: numericValue(
        root,
        "[data-capture-rate]"
      ),
      spawnChance: previousDraft?.capture?.spawnChance??100,
      rarity: selectedValue(root,"[data-creature-rarity]")||"rare",
      spawnTags: elements,
      evolution: buildHumanEvolutionV1({
        enabled: one(
          root,
          "[data-evolution-enabled]"
        ).checked,
        targetId: selectedValue(
          root,
          "[data-evolution-target]"
        ),
        level: numericValue(
          root,
          "[data-evolution-level]"
        )
      })
    },
    combat: {
      approachTimeModifierPct:
        numericValue(
          root,
          "[data-creature-approach-time-modifier]"
        ),
      ...(selectedValue(root, "[data-creature-reaction-type]") === "legacy" ? {} : {
        reaction: {
          type: selectedValue(root, "[data-creature-reaction-type]"),
          maxCharges: numericValue(root, "[data-creature-reaction-charges]"),
          rechargeMs: numericValue(root, "[data-creature-reaction-recharge]") * 1000,
          activeWindowMs: numericValue(root, "[data-creature-reaction-window]") * 1000,
          damageReductionPct: numericValue(root, "[data-creature-reaction-reduction]"),
          ...(selectedValue(root, "[data-creature-reaction-icon]") ? {
            iconAssetId: selectedValue(root, "[data-creature-reaction-icon]")
          } : {})
        }
      })
    },
    linkedSkillIds: [
      selectedValue(root, "[data-skill-id]")
    ],
    profileId: selectedValue(
      root,
      "[data-creature-profile]"
    ),
    displayScale: numericValue(
      root,
      "[data-creature-display-scale]"
    ),
    shadowOffset: {
      x: numericValue(root, "[data-creature-shadow-offset-x]"),
      y: numericValue(root, "[data-creature-shadow-offset-y]")
    },
    ...(one(root, "[data-creature-custom-views]").checked ? {
      viewOverrides: Object.fromEntries(["player", "opponent"].map(view => [view, {
        displayScale: numericValue(root, "[data-creature-" + view + "-scale]"),
        position: {
          x: numericValue(root, "[data-creature-" + view + "-x]"),
          y: numericValue(root, "[data-creature-" + view + "-y]")
        }
      }]))
    } : {}),
    visual: {
      ko:readCreatureKoFieldsV1(root),
      frontAssetId: selectedValue(
        root,
        "[data-creature-front-select]"
      ),
      backAssetId: selectedValue(
        root,
        "[data-creature-back-select]"
      ),
      iconAssetId: selectedValue(
        root,
        "[data-creature-icon-select]"
      ),
      dodgeAssetId: selectedValue(
        root,
        "[data-creature-dodge-fx]"
      ),
      dodgeDisplayScale: numericValue(
        root,
        "[data-creature-dodge-scale]"
      ),
      dodgeDurationMs: numericValue(
        root,
        "[data-creature-dodge-duration]"
      ),
      dodgeOffsetX: numericValue(
        root,
        "[data-creature-dodge-offset-x]"
      ),
      dodgeOffsetY: numericValue(
        root,
        "[data-creature-dodge-offset-y]"
      ),
      idleMode: selectedValue(root, "[data-creature-idle-mode]"),
      idleFrontAssetId: selectedValue(root, "[data-creature-idle-front-visual]"),
      idleBackAssetId: selectedValue(root, "[data-creature-idle-back-visual]"),
      idleFront: {
        displayScale: spriteScale("[data-creature-idle-front-scale]","opponent","idle"),
        offsetX: numericValue(root, "[data-creature-idle-front-offset-x]"),
        offsetY: numericValue(root, "[data-creature-idle-front-offset-y]"),
        frameSpeedMultiplier: numericValue(root, "[data-creature-idle-front-speed]")
      },
      idleBack: {
        displayScale: spriteScale("[data-creature-idle-back-scale]","player","idle"),
        offsetX: numericValue(root, "[data-creature-idle-back-offset-x]"),
        offsetY: numericValue(root, "[data-creature-idle-back-offset-y]"),
        frameSpeedMultiplier: numericValue(root, "[data-creature-idle-back-speed]")
      },
      movementAssetId: selectedValue(root, "[data-creature-movement-visual]"),
      movementBackAssetId: selectedValue(root, "[data-creature-movement-back-visual]"),
      movementMode: selectedValue(root, "[data-creature-movement-mode]"),
      movementDisplayScale: numericValue(root, "[data-creature-movement-scale]"),
      movementPlayerScale: spriteScale("[data-creature-movement-player-scale]","player","movement"),
      movementOpponentScale: spriteScale("[data-creature-movement-opponent-scale]","opponent","movement"),
      movementFrameMs: numericValue(root, "[data-creature-movement-frame-ms]"),
      movementPlaybackMode: selectedValue(root, "[data-creature-movement-playback]"),
      movementRotationTurns: numericValue(root, "[data-creature-movement-turns]"),
      movementFrameCount: numericValue(root, "[data-creature-movement-frames]"),
      movementTransitionMs: numericValue(root, "[data-creature-movement-transition]"),
      rangedAttackAssetId: selectedValue(root, "[data-creature-ranged-attack-visual]"),
      rangedAttackBackAssetId: selectedValue(root, "[data-creature-ranged-attack-back-visual]"),
      rangedAttackFrontOffsetX: numericValue(root, "[data-creature-ranged-front-offset-x]"),
      rangedAttackFrontOffsetY: numericValue(root, "[data-creature-ranged-front-offset-y]"),
      rangedAttackBackOffsetX: numericValue(root, "[data-creature-ranged-back-offset-x]"),
      rangedAttackBackOffsetY: numericValue(root, "[data-creature-ranged-back-offset-y]"),
      rangedAttackMode: selectedValue(root, "[data-creature-ranged-attack-mode]"),
      rangedAttackDisplayScale: numericValue(root, "[data-creature-ranged-attack-scale]"),
      rangedAttackPlayerScale: spriteScale("[data-creature-ranged-attack-player-scale]","player","attack"),
      rangedAttackOpponentScale: spriteScale("[data-creature-ranged-attack-opponent-scale]","opponent","attack"),
      rangedAttackRotationTurns: numericValue(root, "[data-creature-ranged-attack-turns]"),
      rangedAttackFrameCount: numericValue(root, "[data-creature-ranged-attack-frames]"),
      rangedAttackTransitionMs: numericValue(root, "[data-creature-ranged-attack-transition]"),
      specialAttackAssetId: selectedValue(root, "[data-creature-special-attack-visual]"),
      specialAttackBackAssetId: selectedValue(root, "[data-creature-special-attack-back-visual]"),
      specialAttackFrontOffsetX: numericValue(root, "[data-creature-special-front-offset-x]"),
      specialAttackFrontOffsetY: numericValue(root, "[data-creature-special-front-offset-y]"),
      specialAttackBackOffsetX: numericValue(root, "[data-creature-special-back-offset-x]"),
      specialAttackBackOffsetY: numericValue(root, "[data-creature-special-back-offset-y]"),
      // 0 = same size as the attack appearance, never converted.
      specialAttackPlayerScale: numericValue(root, "[data-creature-special-attack-player-scale]") === 0
        ? 0 : captureCreatureSpriteScaleFromEditorV1(
          numericValue(root, "[data-creature-special-attack-player-scale]"),
          captureCreatureEditorBaseScaleV1(root, "player")),
      specialAttackOpponentScale: numericValue(root, "[data-creature-special-attack-opponent-scale]") === 0
        ? 0 : captureCreatureSpriteScaleFromEditorV1(
          numericValue(root, "[data-creature-special-attack-opponent-scale]"),
          captureCreatureEditorBaseScaleV1(root, "opponent")),
      channelAssetId: selectedValue(root, "[data-creature-channel-visual]"),
      channelBackAssetId: selectedValue(root, "[data-creature-channel-back-visual]"),
      channelEndAssetId: selectedValue(root, "[data-creature-channel-end-visual]"),
      channelEndBackAssetId: selectedValue(root, "[data-creature-channel-end-back-visual]"),
      channelFrontOffsetX: numericValue(root, "[data-creature-channel-front-offset-x]"),
      channelFrontOffsetY: numericValue(root, "[data-creature-channel-front-offset-y]"),
      channelBackOffsetX: numericValue(root, "[data-creature-channel-back-offset-x]"),
      channelBackOffsetY: numericValue(root, "[data-creature-channel-back-offset-y]"),
      channelPlayerScale: numericValue(root, "[data-creature-channel-player-scale]") === 0
        ? 0 : captureCreatureSpriteScaleFromEditorV1(
          numericValue(root, "[data-creature-channel-player-scale]"),
          captureCreatureEditorBaseScaleV1(root, "player")),
      channelOpponentScale: numericValue(root, "[data-creature-channel-opponent-scale]") === 0
        ? 0 : captureCreatureSpriteScaleFromEditorV1(
          numericValue(root, "[data-creature-channel-opponent-scale]"),
          captureCreatureEditorBaseScaleV1(root, "opponent"))
    },
    sockets: socketList(sockets),
    audio: {
      attack: selectedValue(
        root,
        "[data-creature-audio-attack]"
      ),
      movement:(()=>{
        const assetId=selectedValue(root,"[data-creature-audio-movement]");
        if(!assetId)return "";
        const mode=selectedValue(root,"[data-creature-audio-movement-mode]");
        if(mode==="once")return assetId;
        return {
          assetId,
          mode,
          ...(mode==="repeat"?{repeatIntervalMs:numericValue(root,"[data-creature-audio-movement-interval]")}: {})
        };
      })(),
      hit: selectedValue(
        root,
        "[data-creature-audio-hit]"
      ),
      ko: selectedValue(
        root,
        "[data-creature-audio-ko]"
      ),
      dodge: selectedValue(root,"[data-creature-audio-dodge]"),
      defense: selectedValue(root,"[data-creature-audio-defense]")
    }
  };
}

function readSkillFields(root) {
  const form = selectedValue(
    root,
    "[data-skill-form]"
  );

  return {
    id: selectedValue(root, "[data-skill-id]"),
    name: selectedValue(root, "[data-skill-name]"),
    description: selectedValue(
      root,
      "[data-skill-description]"
    ),
    requiredLevel: numericValue(
      root,
      "[data-skill-required-level]"
    ),
    loadoutSlot:
      one(
        root,
        "[data-skill-ultimate]"
      ).checked
        ? "ultimate"
        : "standard",
    usageScopes: ["capture", "combat"],
    category: selectedValue(
      root,
      "[data-skill-category]"
    ),
    form,
    element: selectedValue(
      root,
      "[data-skill-element]"
    ) || null,
    approachMode: selectedValue(
      root,
      "[data-skill-approach]"
    ),
    channeling:readHumanChannelingFieldsV1(root),
    contactHold: one(root, "[data-skill-contact-hold-enabled]").checked
      ? {
          tickIntervalMs: numericValue(root, "[data-skill-contact-hold-interval]"),
          maxDurationMs: numericValue(root, "[data-skill-contact-hold-duration]"),
          stopOnDamageFromTarget:
            one(root, "[data-skill-contact-hold-stop-target]").checked,
          effects: readHumanSkillEffectsV1(root, "[data-skill-contact-hold-effects-host]")
        }
      : null,
    hitPresenceStates:
      one(
        root,
        "[data-skill-hit-presence-enabled]"
      ).checked
        ? checkedValues(
            root,
            "[data-skill-hit-presence]:checked"
          )
        : null,
    dodgeable:
      one(
        root,
        "[data-skill-dodgeable]"
      ).checked,
    hitsIntangible: one(root, "[data-skill-hits-intangible]").checked,
    targetLocations:
      checkedValues(
        root,
        "[data-skill-location-scope]:checked"
      ),
    energyCost: numericValue(
      root,
      "[data-skill-energy-cost]"
    ),
    preparationMs: numericValue(
      root,
      "[data-skill-preparation]"
    ),
    chargedAttack: one(root,"[data-skill-charged-enabled]").checked ? {
      baseDamage:numericValue(root,"[data-skill-charged-base-damage]"),
      bonusDamagePerCharge:numericValue(root,"[data-skill-charged-bonus-damage]"),
      maxCharges:numericValue(root,"[data-skill-charged-max-charges]"),
      reactivationWindowMs:numericValue(root,"[data-skill-charged-window]"),
      sizeIncreasePct:numericValue(root,"[data-skill-charged-size-pct]")
    } : null,
    chargedEffects: one(root,"[data-skill-charged-effects-enabled]").checked ? {
      maxCharges:numericValue(root,"[data-skill-charged-effects-max-charges]"),
      reactivationWindowMs:numericValue(root,"[data-skill-charged-effects-window]"),
      potencyIncreasePct:numericValue(root,"[data-skill-charged-effects-potency]"),
      sizeIncreasePct:numericValue(root,"[data-skill-charged-effects-size-pct]")
    } : null,
    travelMs: numericValue(
      root,
      "[data-skill-travel-time]"
    ),
    recoveryMs: numericValue(
      root,
      "[data-skill-recovery]"
    ),
    cooldownMs: numericValue(
      root,
      "[data-skill-cooldown]"
    ),
    maxUsesPerCombat:
      numericValue(
        root,
        "[data-skill-max-uses-per-combat]"
      ) === 0
        ? null
        : numericValue(
            root,
            "[data-skill-max-uses-per-combat]"
          ),
    activationRequirements:
      readHumanSkillActivationRequirementsV1(
        root
      ),
    markerCost:readHumanSkillMarkerCostV1(root),
    echoCopy:one(root,"[data-skill-echo-enabled]").checked
      ? {enabled:true,powerPct:numericValue(root,"[data-skill-echo-power]")}
      : null,
    echoCopyable:one(root,"[data-skill-echo-copyable]").checked,
    decoy:{
      enabled:one(root,"[data-skill-decoy-enabled]").checked,
      count:numericValue(root,"[data-skill-decoy-count]"),
      durationMs:Math.round(numericValue(root,"[data-skill-decoy-duration]")*1000),
      retaliationDamage:numericValue(root,"[data-skill-decoy-retaliation]"),
      reshuffleMs:Math.round(numericValue(root,"[data-skill-decoy-shuffle]")*1000),
      spacingPct:numericValue(root,"[data-skill-decoy-spacing]"),
      scale:numericValue(root,"[data-skill-decoy-scale]")/100,
      templates:JSON.parse(one(root,"[data-skill-decoy-source]").value||"[]")
    },
    stampede:{
      passes:numericValue(root,"[data-skill-stampede-passes]"),
      passDurationMs:numericValue(root,"[data-skill-stampede-pass-ms]"),
      gapMs:numericValue(root,"[data-skill-stampede-gap-ms]"),
      cloneCount:numericValue(root,"[data-skill-stampede-clones]")
    },
    salvo:{
      shots:numericValue(root,"[data-skill-salvo-shots]"),
      shotDurationMs:numericValue(root,"[data-skill-salvo-shot-ms]"),
      gapMs:numericValue(root,"[data-skill-salvo-gap-ms]")
    },
    effects: readHumanSkillEffectsV1(root),
    reaction: {
      blockForms: [],
      reflectForms: [],
      immuneElements: [],
      counterForms: [],
      evadeForms: [],
      evadeApproaches: []
    },
    projectileClash:
      readHumanProjectilePowerV1(
        root,
        form
      ),
    presentation: {
      ...readSkillSpriteControlsV1(root),
      ...readBurrowStageFieldsV1(root),
      iconAssetId: selectedValue(
        root,
        "[data-skill-icon]"
      ),
      castAssetId: selectedValue(
        root,
        "[data-skill-cast-fx]"
      ),
      castDisplayScale: numericValue(
        root,
        "[data-skill-cast-scale]"
      ),
      beamStartAssetId: selectedValue(
        root,
        "[data-skill-beam-start-fx]"
      ),
      beamStartDisplayScale: numericValue(
        root,
        "[data-skill-beam-start-scale]"
      ),
      travelAssetId: selectedValue(
        root,
        "[data-skill-travel-fx]"
      ),
      travelDisplayScale: numericValue(
        root,
        "[data-skill-travel-scale]"
      ),
      travelOpacityPct: numericValue(root, "[data-skill-travel-opacity-pct]"),
      travelHueDeg: numericValue(root, "[data-skill-travel-hue-deg]"),
      travelSaturationPct: numericValue(root, "[data-skill-travel-saturation-pct]"),
      travelPlaybackMode: selectedValue(
        root,
        "[data-skill-travel-playback]"
      ),
      travelFrameSpeedMultiplier: numericValue(root, "[data-skill-travel-frame-speed]"),
      travelPerspectiveAmount: numericValue(root, "[data-skill-travel-perspective]"),
      travelFarScaleRatio: numericValue(root, "[data-skill-travel-far-scale]"),
      travelArrivalLayer: selectedValue(root, "[data-skill-travel-arrival-layer]"),
      travelTrajectoryMode: selectedValue(root, "[data-skill-trajectory-mode]"),
      waveStartRadiusPct: numericValue(root, "[data-skill-wave-start-radius]"),
      waveEndRadiusPct: numericValue(root, "[data-skill-wave-end-radius]"),
      waveThicknessPct: numericValue(root, "[data-skill-wave-thickness]"),
      fallHeightPx: numericValue(root, "[data-skill-fall-height]"),
      fallOffsetXPx: numericValue(root, "[data-skill-fall-offset-x]"),
      groundMotion: selectedValue(root,"[data-skill-ground-motion]"),
      groundOffsetXPx: numericValue(root,"[data-skill-ground-offset-x]"),
      groundOffsetYPx: numericValue(root,"[data-skill-ground-offset-y]"),
      groundRisePx: numericValue(root,"[data-skill-ground-rise-px]"),
      castLayerPlayer: selectedValue(
        root,
        "[data-skill-cast-layer-player]"
      ),
      castLayerOpponent: selectedValue(
        root,
        "[data-skill-cast-layer-opponent]"
      ),
      travelLayerPlayer: selectedValue(
        root,
        "[data-skill-travel-layer-player]"
      ),
      travelLayerOpponent: selectedValue(
        root,
        "[data-skill-travel-layer-opponent]"
      ),
      impactAssetId: selectedValue(
        root,
        "[data-skill-impact-fx]"
      ),
      impactDisplayScale: numericValue(
        root,
        "[data-skill-impact-scale]"
      ),
      impactDurationMs: numericValue(root, "[data-skill-impact-duration]"),
      impactOffsetX: numericValue(root, "[data-skill-impact-offset-x]"),
      impactOffsetY: numericValue(root, "[data-skill-impact-offset-y]"),
      zoneAssetId: selectedValue(
        root,
        "[data-skill-zone-fx]"
      ),
      zoneAttachment: selectedValue(root, "[data-skill-zone-attachment]"),
      zoneDisplayScale: numericValue(
        root,
        "[data-skill-zone-scale]"
      ),
      zoneDisplayScaleX: numericValue(
        root,
        "[data-skill-zone-scale-x]"
      ),
      zoneDisplayScaleY: numericValue(
        root,
        "[data-skill-zone-scale-y]"
      ),
      zoneOffsetX: numericValue(
        root,
        "[data-skill-zone-offset-x]"
      ),
      zoneOffsetY: numericValue(
        root,
        "[data-skill-zone-offset-y]"
      ),
      socketId: selectedValue(
        root,
        "[data-skill-socket]"
      ) || null,
      statusVisuals:
        readHumanStatusVisualsV1(root),
      castAudioAssetId: selectedValue(
        root,
        "[data-skill-cast-audio]"
      ),
      travelAudioAssetId: selectedValue(
        root,
        "[data-skill-travel-audio]"
      ),
      impactAudioAssetId: selectedValue(
        root,
        "[data-skill-impact-audio]"
      ),
      zoneAudioAssetId: selectedValue(
        root,
        "[data-skill-zone-audio]"
      ),
      fxGlowColor: selectedValue(
        root,
        "[data-skill-fx-glow-color]"
      ),
      fxGlowStrength: numericValue(
        root,
        "[data-skill-fx-glow-strength]"
      ),
      fxGlowRadiusPx: numericValue(
        root,
        "[data-skill-fx-glow-radius]"
      ),
      impactFlashColor: selectedValue(
        root,
        "[data-skill-impact-flash-color]"
      ),
      impactFlashOpacity: numericValue(
        root,
        "[data-skill-impact-flash-opacity]"
      ),
      impactFlashDurationMs: numericValue(
        root,
        "[data-skill-impact-flash-duration]"
      ),
      impactFlashScale: numericValue(
        root,
        "[data-skill-impact-flash-scale]"
      ),
      impactShakeAmplitudePx: numericValue(
        root,
        "[data-skill-impact-shake-amplitude]"
      ),
      impactShakeDurationMs: numericValue(
        root,
        "[data-skill-impact-shake-duration]"
      ),
      impactShakeSequence: readHumanCameraShakeSequenceV1(root),
      impactVisualTiming: selectedValue(root, "[data-skill-impact-visual-timing]"),
      castBurstColor: selectedValue(
        root,
        "[data-skill-cast-burst-color]"
      ),
      castBurstCount: numericValue(
        root,
        "[data-skill-cast-burst-count]"
      ),
      castBurstSpreadPx: numericValue(
        root,
        "[data-skill-cast-burst-spread]"
      ),
      castBurstSizePx: numericValue(
        root,
        "[data-skill-cast-burst-size]"
      ),
      castBurstRisePx: numericValue(
        root,
        "[data-skill-cast-burst-rise]"
      ),
      castBurstDurationMs: numericValue(
        root,
        "[data-skill-cast-burst-duration]"
      ),
      castBurstOpacity: numericValue(
        root,
        "[data-skill-cast-burst-opacity]"
      ),
      projectileTrailColor: selectedValue(
        root,
        "[data-skill-projectile-trail-color]"
      ),
      projectileTrailCount: numericValue(
        root,
        "[data-skill-projectile-trail-count]"
      ),
      projectileTrailLengthPx: numericValue(
        root,
        "[data-skill-projectile-trail-length]"
      ),
      projectileTrailSizePx: numericValue(
        root,
        "[data-skill-projectile-trail-size]"
      ),
      projectileTrailOpacity: numericValue(
        root,
        "[data-skill-projectile-trail-opacity]"
      ),
      projectileTrailAnchorX:
        numericValue(
          root,
          "[data-skill-projectile-trail-anchor-x]"
        ) / 100,
      projectileTrailAnchorY:
        numericValue(
          root,
          "[data-skill-projectile-trail-anchor-y]"
        ) / 100,
      impactBurstColor: selectedValue(
        root,
        "[data-skill-impact-burst-color]"
      ),
      impactBurstCount: numericValue(
        root,
        "[data-skill-impact-burst-count]"
      ),
      impactBurstSpreadPx: numericValue(
        root,
        "[data-skill-impact-burst-spread]"
      ),
      impactBurstSizePx: numericValue(
        root,
        "[data-skill-impact-burst-size]"
      ),
      impactBurstDurationMs: numericValue(
        root,
        "[data-skill-impact-burst-duration]"
      ),
      impactBurstOpacity: numericValue(
        root,
        "[data-skill-impact-burst-opacity]"
      ),
      aftermathSmokeColor: selectedValue(
        root,
        "[data-skill-aftermath-smoke-color]"
      ),
      aftermathSmokeCount: numericValue(
        root,
        "[data-skill-aftermath-smoke-count]"
      ),
      aftermathSmokeSpreadPx: numericValue(
        root,
        "[data-skill-aftermath-smoke-spread]"
      ),
      aftermathSmokeSizePx: numericValue(
        root,
        "[data-skill-aftermath-smoke-size]"
      ),
      aftermathSmokeRisePx: numericValue(
        root,
        "[data-skill-aftermath-smoke-rise]"
      ),
      aftermathSmokeDurationMs: numericValue(
        root,
        "[data-skill-aftermath-smoke-duration]"
      ),
      aftermathSmokeOpacity: numericValue(
        root,
        "[data-skill-aftermath-smoke-opacity]"
      )
    }
  };
}

function readLoadout(root, creatureId) {
  const skillIds = [
    ...root.querySelectorAll(
      '[data-loadout-slot-type="standard"]'
    )
  ].map((select) => select.value || null);
  const ultimateSkillId =
    one(
      root,
      '[data-loadout-slot-type="ultimate"]'
    ).value || null;

  return buildHumanLoadoutV1({
    creatureId,
    skillIds,
    ultimateSkillId
  });
}

export function preserveUnrepresentedCreatureFieldsV1({
  fields,
  previousDraft = null,
  visibleElementIds = [],
  visibleResistanceKinds = [],
  activeSkillIds = [],
  evolutionRepresented = false
}) {
  if (!fields || typeof fields !== "object") {
    throw new TypeError("fields must be an object");
  }

  const visibleElements = new Set(
    Array.isArray(visibleElementIds)
      ? visibleElementIds.map(String)
      : []
  );
  const visibleResistances = new Set(
    Array.isArray(visibleResistanceKinds)
      ? visibleResistanceKinds.map(String)
      : []
  );

  const hiddenElements =
    previousDraft?.elements?.filter(
      (id) => !visibleElements.has(String(id))
    ) ?? [];

  const editedResistances =
    resistanceEntries(fields.resistances);
  const hiddenResistances =
    previousDraft?.resistances?.filter(
      (entry) =>
        !visibleResistances.has(
          String(entry.kind)
        )
    ) ?? [];

  const hiddenSpawnTags =
    previousDraft?.capture?.spawnTags?.filter(
      (id) => !visibleElements.has(String(id))
    ) ?? [];

  return {
    ...fields,
    elements: [
      ...new Set([
        ...(fields.elements ?? []),
        ...hiddenElements
      ])
    ],
    resistances: [
      ...editedResistances,
      ...hiddenResistances
    ],
    capture: {
      ...fields.capture,
      spawnTags: [
        ...new Set([
          ...(fields.elements ?? []),
          ...hiddenElements,
          ...hiddenSpawnTags
        ])
      ],
      evolution:
        evolutionRepresented
          ? (
              fields.capture?.evolution ??
              null
            )
          : (
              previousDraft?.capture?.evolution ??
              fields.capture?.evolution ??
              null
            )
    },
    combat: {
      ...(fields.combat ?? {}),
      maxEnergy:
        previousDraft?.combat?.maxEnergy ?? 0,
      initialEnergy:
        previousDraft?.combat?.initialEnergy ?? 0,
      energyChargeAmount:
        previousDraft?.combat?.energyChargeAmount ?? 0,
      energyChargeIntervalMs:
        previousDraft?.combat?.energyChargeIntervalMs ?? 0,
      movementEnergyPerStep:
        previousDraft?.combat?.movementEnergyPerStep ?? 0,
      chargeTimeModifierPct:
        previousDraft?.combat?.chargeTimeModifierPct ?? 0
    },
    position:
      previousDraft?.presentation?.position ??
      fields.position ??
      { x: 0, y: 0 },
    transformOrigin:
      previousDraft?.presentation?.transformOrigin ??
      fields.transformOrigin ??
      { x: "50%", y: "50%" },
    linkedSkillIds: [
      ...new Set([
        ...(previousDraft?.skillIds ?? []),
        ...(Array.isArray(activeSkillIds)
          ? activeSkillIds
          : [])
      ])
    ]
  };
}

function skillGlowPresetPresentationFromControlsV1(
  root
) {
  const strength =
    root.querySelector(
      "[data-skill-fx-glow-strength]"
    );
  const radius =
    root.querySelector(
      "[data-skill-fx-glow-radius]"
    );
  const color =
    root.querySelector(
      "[data-skill-fx-glow-color]"
    );

  return {
    fxGlowColor:
      color?.value ?? "#ffffff",
    fxGlowStrength:
      Number(strength?.value) || 0,
    fxGlowRadiusPx:
      Number(radius?.value) || 16
  };
}

function syncSkillGlowPresetStateV1(
  root
) {
  const select =
    root.querySelector(
      "[data-skill-fx-glow-preset]"
    );
  const state =
    root.querySelector(
      "[data-skill-fx-glow-preset-state]"
    );

  if (!select) {
    return "custom";
  }

  const presetId =
    captureFxGlowPresetIdForValuesV1(
      skillGlowPresetPresentationFromControlsV1(
        root
      )
    );

  select.value = presetId;

  if (state) {
    const preset =
      captureFxGlowPresetByIdV1(
        presetId
      );

    if (preset) {
      state.textContent =
        preset.label +
        " — " +
        preset.description;
      state.dataset.tone = "info";
    } else {
      state.textContent =
        "Personnalisé — tes valeurs avancées ne correspondent plus exactement à un préréglage.";
      state.dataset.tone = "info";
    }
  }

  return presetId;
}

function skillParticlePresetPresentationFromControlsV1(
  root
) {
  const value = (selector, fallback = 0) => {
    const field = root.querySelector(selector);
    return Number(field?.value) || fallback;
  };
  const text = (selector, fallback) =>
    root.querySelector(selector)?.value ??
    fallback;

  return {
    castBurstColor: text(
      "[data-skill-cast-burst-color]",
      "#ffffff"
    ),
    castBurstCount: value(
      "[data-skill-cast-burst-count]"
    ),
    castBurstSpreadPx: value(
      "[data-skill-cast-burst-spread]"
    ),
    castBurstSizePx: value(
      "[data-skill-cast-burst-size]"
    ),
    castBurstRisePx: value(
      "[data-skill-cast-burst-rise]"
    ),
    castBurstDurationMs: value(
      "[data-skill-cast-burst-duration]"
    ),
    castBurstOpacity: value(
      "[data-skill-cast-burst-opacity]"
    ),
    projectileTrailColor: text(
      "[data-skill-projectile-trail-color]",
      "#ffffff"
    ),
    projectileTrailCount: value(
      "[data-skill-projectile-trail-count]"
    ),
    projectileTrailLengthPx: value(
      "[data-skill-projectile-trail-length]"
    ),
    projectileTrailSizePx: value(
      "[data-skill-projectile-trail-size]"
    ),
    projectileTrailOpacity: value(
      "[data-skill-projectile-trail-opacity]"
    ),
    impactBurstColor: text(
      "[data-skill-impact-burst-color]",
      "#ffffff"
    ),
    impactBurstCount: value(
      "[data-skill-impact-burst-count]"
    ),
    impactBurstSpreadPx: value(
      "[data-skill-impact-burst-spread]"
    ),
    impactBurstSizePx: value(
      "[data-skill-impact-burst-size]"
    ),
    impactBurstDurationMs: value(
      "[data-skill-impact-burst-duration]"
    ),
    impactBurstOpacity: value(
      "[data-skill-impact-burst-opacity]"
    ),
    aftermathSmokeColor: text(
      "[data-skill-aftermath-smoke-color]",
      "#594943"
    ),
    aftermathSmokeCount: value(
      "[data-skill-aftermath-smoke-count]"
    ),
    aftermathSmokeSpreadPx: value(
      "[data-skill-aftermath-smoke-spread]"
    ),
    aftermathSmokeSizePx: value(
      "[data-skill-aftermath-smoke-size]"
    ),
    aftermathSmokeRisePx: value(
      "[data-skill-aftermath-smoke-rise]"
    ),
    aftermathSmokeDurationMs: value(
      "[data-skill-aftermath-smoke-duration]"
    ),
    aftermathSmokeOpacity: value(
      "[data-skill-aftermath-smoke-opacity]"
    )
  };
}

function syncSkillParticlePresetStateV1(
  root
) {
  const select =
    root.querySelector(
      "[data-skill-fx-particle-preset]"
    );
  const state =
    root.querySelector(
      "[data-skill-fx-particle-preset-state]"
    );

  if (!select) {
    return "custom";
  }

  const presetId =
    captureFxParticlePresetIdForValuesV1(
      skillParticlePresetPresentationFromControlsV1(
        root
      )
    );

  select.value = presetId;

  if (state) {
    const preset =
      captureFxParticlePresetByIdV1(
        presetId
      );
    state.textContent = preset
      ? preset.label +
        " — " +
        preset.description
      : "Personnalisée — tes valeurs avancées ne correspondent plus exactement à un préréglage.";
    state.dataset.tone = "info";
  }

  return presetId;
}

// Editor-only controls: the canonical value is presentation.feedback.cameraShake.
function readHumanCameraShakeSequenceV1(root) {
  return [...root.querySelectorAll("[data-skill-impact-shake-pulse]")].map((row) => ({
    pauseMs: Number(row.querySelector("[data-skill-impact-shake-pulse-pause]")?.value),
    amplitudePx: Number(row.querySelector("[data-skill-impact-shake-pulse-amplitude]")?.value),
    durationMs: Number(row.querySelector("[data-skill-impact-shake-pulse-duration]")?.value)
  }));
}

function appendHumanCameraShakePulseRowV1(root, pulse = {pauseMs:120, amplitudePx:8, durationMs:180}) {
  const host = root.querySelector("[data-skill-impact-shake-sequence-host]");
  if (!host) return;
  if (host.querySelectorAll("[data-skill-impact-shake-pulse]").length >= 8) return;
  const row = document.createElement("div");
  row.className = "grid two";
  row.dataset.skillImpactShakePulse = "true";
  const pause = tacticalNumberInputV1("skillImpactShakePulsePause", pulse.pauseMs, {min:0,max:2500,step:"10"});
  const amplitude = tacticalNumberInputV1("skillImpactShakePulseAmplitude", pulse.amplitudePx, {min:0.5,max:24,step:"0.5"});
  const duration = tacticalNumberInputV1("skillImpactShakePulseDuration", pulse.durationMs, {min:30,max:2000,step:"10"});
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "small-action";
  remove.textContent = "Retirer cette secousse";
  remove.addEventListener("click", () => row.remove());
  row.append(
    tacticalFieldV1("Pause avant (ms)", pause),
    tacticalFieldV1("Amplitude (px)", amplitude),
    tacticalFieldV1("Durée (ms)", duration),
    remove
  );
  host.append(row);
}

function renderHumanCameraShakeSequenceV1(root, pulses=[]) {
  const host = root.querySelector("[data-skill-impact-shake-sequence-host]");
  if (!host) return;
  host.textContent = "";
  for (const pulse of pulses) appendHumanCameraShakePulseRowV1(root,pulse);
}


function refreshSkillFxQuickControlStateV1(root, {resetSelection = false, restoreSaved = false} = {}) {
  const select = root.querySelector("[data-skill-fx-quick-profile]");
  if (!select) return;
  // Saved FX values remain the only truth. Selection alone never edits them.
  const values = {
    ...skillGlowPresetPresentationFromControlsV1(root),
    ...skillParticlePresetPresentationFromControlsV1(root),
    impactShakeAmplitudePx: Number(root.querySelector("[data-skill-impact-shake-amplitude]")?.value) || 0
  };
  const savedPresetId = captureFxQuickProfileIdForValuesV1(values);
  if (restoreSaved) select.value = savedPresetId;
  else if (resetSelection) select.value = "current";
  const profile = captureFxQuickProfileByIdV1(select.value);
  const alreadyApplied = profile !== null && profile.id === savedPresetId;
  const apply = root.querySelector("[data-skill-fx-quick-apply]");
  if (apply) apply.disabled = profile === null || alreadyApplied;
  const preview = root.querySelector("[data-skill-fx-quick-preview]");
  if (preview) preview.dataset.level = profile?.id ?? "current";
  const info = root.querySelector("[data-skill-fx-quick-state]");
  if (info) info.textContent = profile
    ? profile.label + " — " + profile.description +
      (alreadyApplied
        ? " Les valeurs actuelles correspondent déjà à ce préréglage. Enregistre la capacité pour conserver tes réglages."
        : " Aperçu indicatif seulement : appuie sur Appliquer pour changer les valeurs, puis teste le vrai combat.")
    : "Aperçu indicatif : tes réglages actuels sont conservés. Choisis un style puis appuie sur Appliquer, ou personnalise avec les contrôles détaillés.";

  const context = root.querySelector("[data-skill-fx-quick-context]");
  if (context) context.textContent = captureFxQuickTrajectoryHintV1({
    form: root.querySelector("[data-skill-form]")?.value,
    trajectoryMode: root.querySelector("[data-skill-trajectory-mode]")?.value
  });
  const warning = root.querySelector("[data-skill-fx-quick-warning]");
  if (warning) {
    const fx = {
      ...skillParticlePresetPresentationFromControlsV1(root),
      impactShakeAmplitudePx: Number(root.querySelector("[data-skill-impact-shake-amplitude]")?.value) || 0,
      impactShakeSequence: readHumanCameraShakeSequenceV1(root)
    };
    const notes = captureFxQuickWarningsV1(fx);
    warning.textContent = notes.length
      ? notes.join(" ")
      : "Tailles et secousses dans les limites conseillées. Tu peux affiner sans risque dans Réglages avancés.";
    warning.dataset.tone = notes.length ? "warning" : "info";
  }
}

function writeSkillFeedbackControlsV1(
  root,
  presentation = {}
) {
  const values = [
    [
      "[data-skill-fx-glow-color]",
      presentation.fxGlowColor ??
        "#ffffff"
    ],
    [
      "[data-skill-fx-glow-strength]",
      presentation.fxGlowStrength ?? 0
    ],
    [
      "[data-skill-fx-glow-radius]",
      presentation.fxGlowRadiusPx ?? 16
    ],
    [
      "[data-skill-impact-flash-color]",
      presentation.impactFlashColor ??
        "#ffffff"
    ],
    [
      "[data-skill-impact-flash-opacity]",
      presentation.impactFlashOpacity ?? 0
    ],
    [
      "[data-skill-impact-flash-duration]",
      presentation.impactFlashDurationMs ??
        120
    ],
    [
      "[data-skill-impact-flash-scale]",
      presentation.impactFlashScale ?? 1.5
    ],
    [
      "[data-skill-impact-shake-amplitude]",
      presentation.impactShakeAmplitudePx ??
        0
    ],
    [
      "[data-skill-impact-shake-duration]",
      presentation.impactShakeDurationMs ??
        140
    ],
    [
      "[data-skill-impact-visual-timing]",
      presentation.impactVisualTiming ?? "immediate"
    ],
    [
      "[data-skill-cast-burst-color]",
      presentation.castBurstColor ??
        "#ffffff"
    ],
    [
      "[data-skill-cast-burst-count]",
      presentation.castBurstCount ?? 0
    ],
    [
      "[data-skill-cast-burst-spread]",
      presentation.castBurstSpreadPx ?? 0
    ],
    [
      "[data-skill-cast-burst-size]",
      presentation.castBurstSizePx ?? 0
    ],
    [
      "[data-skill-cast-burst-rise]",
      presentation.castBurstRisePx ?? 0
    ],
    [
      "[data-skill-cast-burst-duration]",
      presentation.castBurstDurationMs ?? 0
    ],
    [
      "[data-skill-cast-burst-opacity]",
      presentation.castBurstOpacity ?? 0
    ],
    [
      "[data-skill-projectile-trail-color]",
      presentation.projectileTrailColor ??
        "#ffffff"
    ],
    [
      "[data-skill-projectile-trail-count]",
      presentation.projectileTrailCount ?? 0
    ],
    [
      "[data-skill-projectile-trail-length]",
      presentation.projectileTrailLengthPx ?? 0
    ],
    [
      "[data-skill-projectile-trail-size]",
      presentation.projectileTrailSizePx ?? 0
    ],
    [
      "[data-skill-projectile-trail-opacity]",
      presentation.projectileTrailOpacity ?? 0
    ],
    [
      "[data-skill-projectile-trail-anchor-x]",
      (presentation.projectileTrailAnchorX ?? 0.5) * 100
    ],
    [
      "[data-skill-projectile-trail-anchor-y]",
      (presentation.projectileTrailAnchorY ?? 0.5) * 100
    ],
    [
      "[data-skill-impact-burst-color]",
      presentation.impactBurstColor ??
        "#ffffff"
    ],
    [
      "[data-skill-impact-burst-count]",
      presentation.impactBurstCount ?? 0
    ],
    [
      "[data-skill-impact-burst-spread]",
      presentation.impactBurstSpreadPx ?? 0
    ],
    [
      "[data-skill-impact-burst-size]",
      presentation.impactBurstSizePx ?? 0
    ],
    [
      "[data-skill-impact-burst-duration]",
      presentation.impactBurstDurationMs ?? 0
    ],
    [
      "[data-skill-impact-burst-opacity]",
      presentation.impactBurstOpacity ?? 0
    ],
    [
      "[data-skill-aftermath-smoke-color]",
      presentation.aftermathSmokeColor ??
        "#594943"
    ],
    [
      "[data-skill-aftermath-smoke-count]",
      presentation.aftermathSmokeCount ?? 0
    ],
    [
      "[data-skill-aftermath-smoke-spread]",
      presentation.aftermathSmokeSpreadPx ?? 0
    ],
    [
      "[data-skill-aftermath-smoke-size]",
      presentation.aftermathSmokeSizePx ?? 0
    ],
    [
      "[data-skill-aftermath-smoke-rise]",
      presentation.aftermathSmokeRisePx ?? 0
    ],
    [
      "[data-skill-aftermath-smoke-duration]",
      presentation.aftermathSmokeDurationMs ?? 0
    ],
    [
      "[data-skill-aftermath-smoke-opacity]",
      presentation.aftermathSmokeOpacity ?? 0
    ]
  ];

  for (const [selector, value] of values) {
    const field = root.querySelector(selector);
    if (field) {
      field.value = String(value ?? "");
    }
  }

  renderHumanCameraShakeSequenceV1(root,presentation.impactShakeSequence ?? []);
  syncSkillGlowPresetStateV1(root);
  syncSkillParticlePresetStateV1(root);
  refreshSkillFxQuickControlStateV1(root, {restoreSaved:true});
}

function writeCaptureFxStarterPresentationFieldsV1(
  root,
  presentation
) {
  writeSkillSpriteControlsV1(
    root,
    presentation
  );
  writeSkillFeedbackControlsV1(
    root,
    presentation
  );

  const values = [
    ["[data-skill-icon]", presentation.iconAssetId],
    ["[data-skill-cast-fx]", presentation.castAssetId],
    ["[data-skill-cast-scale]", presentation.castDisplayScale],
    ["[data-skill-travel-fx]", presentation.travelAssetId],
    ["[data-skill-travel-scale]", presentation.travelDisplayScale],
    ["[data-skill-travel-opacity-pct]", presentation.travelOpacityPct],
    ["[data-skill-travel-hue-deg]", presentation.travelHueDeg ?? 0],
    ["[data-skill-travel-saturation-pct]", presentation.travelSaturationPct ?? 100],
    ["[data-skill-travel-playback]", presentation.travelPlaybackMode],
    ["[data-skill-travel-frame-speed]", presentation.travelFrameSpeedMultiplier ?? 1],
    ["[data-skill-travel-perspective]", presentation.travelPerspectiveAmount ?? 0],
    ["[data-skill-travel-far-scale]", presentation.travelFarScaleRatio ?? 1],
    ["[data-skill-travel-arrival-layer]", presentation.travelArrivalLayer ?? "same"],
    ["[data-skill-trajectory-mode]", presentation.travelTrajectoryMode],
    ["[data-skill-wave-start-radius]", presentation.waveStartRadiusPct ?? 3],
    ["[data-skill-wave-end-radius]", presentation.waveEndRadiusPct ?? 65],
    ["[data-skill-wave-thickness]", presentation.waveThicknessPct ?? 6],
    ["[data-skill-fall-height]", presentation.fallHeightPx],
    ["[data-skill-fall-offset-x]", presentation.fallOffsetXPx],
    ["[data-skill-ground-motion]", presentation.groundMotion ?? "fixed"],
    ["[data-skill-ground-offset-x]", presentation.groundOffsetXPx ?? 0],
    ["[data-skill-ground-offset-y]", presentation.groundOffsetYPx ?? 0],
    ["[data-skill-ground-rise-px]", presentation.groundRisePx ?? 80],
    ["[data-skill-travel-layer-player]", presentation.travelLayerPlayer],
    ["[data-skill-travel-layer-opponent]", presentation.travelLayerOpponent],
    ["[data-skill-impact-fx]", presentation.impactAssetId],
    ["[data-skill-impact-scale]", presentation.impactDisplayScale],
    ["[data-skill-impact-duration]", presentation.impactDurationMs],
    ["[data-skill-zone-fx]", presentation.zoneAssetId],
    ["[data-skill-zone-attachment]", presentation.zoneAttachment],
    ["[data-skill-zone-scale]", presentation.zoneDisplayScale],
    ["[data-skill-zone-scale-x]", presentation.zoneDisplayScaleX],
    ["[data-skill-zone-scale-y]", presentation.zoneDisplayScaleY],
    ["[data-skill-cast-audio]", presentation.castAudioAssetId],
    ["[data-skill-travel-audio]", presentation.travelAudioAssetId],
    ["[data-skill-impact-audio]", presentation.impactAudioAssetId],
    ["[data-skill-zone-audio]", presentation.zoneAudioAssetId]
  ];

  for (const [selector, value] of values) {
    const field = root.querySelector(selector);
    if (field) {
      field.value = String(value ?? "");
    }
  }
}

export function mountEditorCardDisclosuresV1({
  root,
  listen
}) {
  if (!root || typeof root.querySelectorAll !== "function") {
    throw new TypeError(
      "root doit exposer querySelectorAll()"
    );
  }
  if (typeof listen !== "function") {
    throw new TypeError(
      "listen doit être une fonction"
    );
  }

  let count = 0;

  for (const card of root.querySelectorAll(".card")) {
    const title = [...card.children].find(
      (child) =>
        child?.classList?.contains?.(
          "card-title"
        )
    );

    if (!title) {
      continue;
    }

    card.dataset.editorCollapsible = "true";
    if (
      card.dataset.collapsed !== "true" &&
      card.dataset.collapsed !== "false"
    ) {
      card.dataset.collapsed = "true";
    }

    title.dataset.editorCardToggle = "true";
    title.setAttribute("role", "button");
    title.tabIndex = 0;

    const sync = () => {
      const collapsed =
        card.dataset.collapsed === "true";

      title.setAttribute(
        "aria-expanded",
        collapsed ? "false" : "true"
      );
      title.dataset.disclosureLabel =
        collapsed ? "Dérouler" : "Fermer";
      title.setAttribute(
        "aria-label",
        (
          collapsed
            ? "Dérouler "
            : "Fermer "
        ) +
          (
            title.querySelector("h2")
              ?.textContent ??
            "ce bloc"
          )
      );
    };

    const toggle = () => {
      card.dataset.collapsed =
        card.dataset.collapsed === "true"
          ? "false"
          : "true";
      sync();
    };

    listen(
      title,
      "click",
      () => {
        toggle();
      }
    );

    listen(
      title,
      "keydown",
      (event) => {
        if (
          event.key === "Enter" ||
          event.key === " "
        ) {
          event.preventDefault();
          toggle();
        }
      }
    );

    sync();
    count += 1;
  }

  return count;
}

export function mountCaptureEditorHumanV2({ root, creatorVisualAssets = null, creatorAudioAssets = null, initialTab = "creature", initialDatabase = null, arenaBackgroundUrl = () => null }) {
  if (!root || typeof root.querySelector !== "function") {
    throw new TypeError("root doit être un élément DOM");
  }
  // The canonical author UI alone selects the requested initial tab.
  if (!["creature","universe","skills","combat","music"].includes(initialTab)) {
    throw new RangeError("Onglet auteur Capture non pris en charge : "+String(initialTab));
  }

  const universeDatabase = initialDatabase === null ? null : normalizeCaptureDatabaseV1(initialDatabase);
  let hudLayoutAuthored=universeDatabase?.metadata?.combatHudLayoutV1!==undefined;
  let hudLayout=normalizeCaptureHudLayoutV1(universeDatabase?.metadata?.combatHudLayoutV1);
  // Per-universe combat style (metadata.combatStyleV1), saved with the catalogue.
  let combatStyle=normalizeCombatStyleV1(universeDatabase?.metadata?.combatStyleV1);
  // Fighters on screen per side in adventure (metadata.combatActiveSlotsV1); null = style default.
  let combatActiveSlots=normalizeCombatActiveSlotsV1(universeDatabase?.metadata?.combatActiveSlotsV1);
  // Fighter positions per arena (metadata.combatPlacementsV1); null = automatic.
  let combatPlacements=normalizeCombatPlacementsV1(universeDatabase?.metadata?.combatPlacementsV1);
  // Largest adventure team, hero included (metadata.teamMaxMembersV1); null = historical 6 (+ hero).
  let teamMaxMembers=normalizeTeamMaxMembersV1(universeDatabase?.metadata?.teamMaxMembersV1);
  const teamMaxSelect=root.querySelector("[data-team-max-members]");
  const syncTeamMaxSelect=()=>{if(teamMaxSelect)teamMaxSelect.value=teamMaxMembers===null?"":String(teamMaxMembers);};
  syncTeamMaxSelect();
  teamMaxSelect?.addEventListener("change",()=>{
    teamMaxMembers=teamMaxSelect.value===""?null:normalizeTeamMaxMembersV1(Number(teamMaxSelect.value));
  });
  // Roles and the word « Personnage » only exist in an own universe.
  if(universeDatabase!==null){
    for(const [selector,text] of [['[data-editor-tab="creature"] span',"Personnage"],
      ["[data-creature-library-title]","Bibliothèque de personnages"],
      ["[data-creature-new]","Nouveau personnage"],
      ["[data-creature-create]","Enregistrer comme nouveau"],
      ["[data-creature-update]","Mettre à jour ce personnage"]]){
      const node=root.querySelector(selector);
      if(node)node.textContent=text;
    }
  }else{
    for(const selector of ["[data-creature-recruitable]","[data-creature-ai-ally]"]){
      const row=root.querySelector(selector)?.closest("label");
      if(row)row.hidden=true;
    }
  }
  // Playable heroes of this universe (metadata.heroCreatureIdsV1): a hero is
  // an ordinary creature sheet ticked « Héros jouable » in the Créature tab.
  let heroCreatureIds=new Set(normalizeHeroCreatureIdsV1(universeDatabase?.metadata?.heroCreatureIdsV1));
  // Balance settings of this universe (metadata.balanceSettingsV1). The base
  // itself is never stored: it is recomputed from the authored creatures.
  let balanceSettings=normalizeCaptureBalanceSettingsV1(universeDatabase?.metadata?.balanceSettingsV1??null);
  let balanceSettingsAuthored=universeDatabase?.metadata?.balanceSettingsV1!==undefined;
  // Monster Invoke: the comparison base is the published Showcase bestiary.
  const showcaseCreatureIds=new Set();
  let balancePanel=null;
  const heroCheckbox=()=>root.querySelector("[data-creature-hero]");
  // Role « allié recrutable » (metadata.nonRecruitableCreatureIdsV1 lists the others).
  const nonRecruitableIds=new Set(normalizeNonRecruitableIdsV1(universeDatabase?.metadata?.nonRecruitableCreatureIdsV1));
  const recruitableCheckbox=()=>root.querySelector("[data-creature-recruitable]");
  // Role « allié dirigé par l'IA » (metadata.aiAllyCreatureIdsV1).
  const aiAllyIds=new Set(normalizeAiAllyIdsV1(universeDatabase?.metadata?.aiAllyCreatureIdsV1));
  const aiAllyCheckbox=()=>root.querySelector("[data-creature-ai-ally]");
  const syncAiNoteV1=()=>{
    const note=root.querySelector("[data-creature-ai-note]");
    if(note)note.hidden=!aiAllyCheckbox()?.checked;
  };
  aiAllyCheckbox()?.addEventListener("change",syncAiNoteV1);
  // Map model of each playable hero (metadata.heroAppearancesV1). The list of
  // models belongs to Exploration; without it (lab alone) the field stays hidden
  // and stored choices are kept.
  const heroAppearances=new Map(Object.entries(normalizeHeroAppearancesV1(universeDatabase?.metadata?.heroAppearancesV1)));
  const appearanceSelect=()=>root.querySelector("[data-creature-hero-appearance]");
  let appearanceModels=false;
  const universeIdV1=universeDatabase===null?null:
    new URLSearchParams(globalThis.location?.search??"").get("universe");
  const syncAppearanceRowV1=()=>{
    const row=appearanceSelect()?.closest("label");
    if(row)row.hidden=!(appearanceModels&&heroCheckbox()?.checked);
    const open=root.querySelector("[data-hero-appearance-editor]");
    if(open)open.hidden=!(appearanceModels&&universeIdV1&&heroCheckbox()?.checked);
  };
  const syncAppearanceV1=id=>{
    const select=appearanceSelect();
    if(select)select.value=heroAppearances.get(id)??"";
    syncAppearanceRowV1();
  };
  heroCheckbox()?.addEventListener("change",syncAppearanceRowV1);
  // Appearances drawn by this universe's author (Exploration owns them).
  async function userAppearancesV1(){
    if(!universeIdV1)return [];
    return listUniverseAppearancesV1(universeIdV1);
  }
  async function addUserAppearancesV1(){
    const select=appearanceSelect();
    const added=[];
    if(!select)return added;
    for(const hero of await userAppearancesV1()){
      if([...select.options].some(option=>option.value===hero.id))continue;
      select.add(new Option("Mon apparence : "+(hero.name??hero.id),hero.id));
      added.push(hero.id);
    }
    return added;
  }
  // The map appearance editor opens over the sheet, which stays as it is.
  function openAppearanceEditorV1(){
    const doc=root.ownerDocument??globalThis.document;
    const overlay=doc.createElement("div");
    overlay.setAttribute("data-hero-appearance-overlay","");
    overlay.style.cssText="position:fixed;inset:0;z-index:2000;display:flex;flex-direction:column;background:#0d1720";
    const back=doc.createElement("button");
    back.type="button";back.className="primary-action";back.textContent="← Revenir à la fiche";
    const frame=doc.createElement("iframe");
    frame.title="Apparence sur la carte";
    frame.style.cssText="flex:1;width:100%;border:0";
    const url=new URL("../../../exploration-lab/hero-editor.html",import.meta.url);
    url.searchParams.set("universe",universeIdV1);
    frame.src=url.href;
    back.addEventListener("click",async()=>{
      overlay.remove();
      const added=await addUserAppearancesV1();
      if(added.length){
        appearanceSelect().value=added[added.length-1];
        creatureDirty=true;
        setStatus(root,"Nouvelle apparence choisie pour ce héros. Enregistre la fiche puis le catalogue.","ok");
      }
    });
    overlay.append(back,frame);
    doc.body.append(overlay);
  }
  root.querySelector("[data-hero-appearance-editor]")?.addEventListener("click",openAppearanceEditorV1);
  async function loadAppearanceModelsV1(){
    const select=appearanceSelect();
    if(!select||universeDatabase===null||typeof fetch!=="function")return;
    try{
      const url=new URL("../../../exploration-lab/assets/exploration/actors/official/catalog.json",import.meta.url);
      const response=await fetch(url);
      if(!response.ok)return;
      const catalog=await response.json();
      const selected=selectedCreatureId?heroAppearances.get(selectedCreatureId)??"":select.value;
      for(const hero of catalog.heroes??[])select.add(new Option(hero.name,hero.id));
      await addUserAppearancesV1();
      select.value=selected;
      appearanceModels=select.options.length>1;
      syncAppearanceRowV1();
    }catch(error){console.warn(error?.message??error);}
  }
  const stageRecruitableV1=id=>{
    const appearance=appearanceSelect();
    if(appearance&&appearanceModels){
      if(appearance.value&&heroCheckbox()?.checked)heroAppearances.set(id,appearance.value);
      else heroAppearances.delete(id);
    }
    const ai=aiAllyCheckbox();
    if(ai&&universeDatabase!==null){if(ai.checked)aiAllyIds.add(id);else aiAllyIds.delete(id);}
    const box=recruitableCheckbox();
    if(!box||universeDatabase===null)return;
    if(box.checked)nonRecruitableIds.delete(id);else nonRecruitableIds.add(id);
  };
  // Creatures with their own LEFT profile in side view (no automatic mirror).
  let sideSeparateIds=new Set(normalizeSideViewSeparateCreatureIdsV1(universeDatabase?.metadata?.sideViewSeparateCreatureIdsV1));
  const sideMirrorCheckbox=()=>root.querySelector("[data-creature-side-mirror]");
  const stageSideMirrorV1=id=>{
    const box=sideMirrorCheckbox();
    if(!box)return;
    if(box.checked)sideSeparateIds.delete(id);else sideSeparateIds.add(id);
  };
  const combatStyleSelect=root.querySelector("[data-combat-style]");
  const syncCombatStyleSelect=()=>{if(combatStyleSelect)combatStyleSelect.value=combatStyle;};
  syncCombatStyleSelect();
  root.dispatchEvent(new Event("capture-visual-assets-changed"));
  const activeSlotsSelect=root.querySelector("[data-combat-active-slots]");
  const syncActiveSlotsSelect=()=>{
    if(!activeSlotsSelect)return;
    activeSlotsSelect.value=combatActiveSlots===null?"":String(combatActiveSlots);
    const fallback=activeSlotsSelect.querySelector('option[value=""]');
    if(fallback)fallback.textContent="Par défaut ("+combatActiveSlotsForUniverseV1({style:combatStyle})+" par camp)";
  };
  combatStyleSelect?.addEventListener("change",()=>{
    combatStyle=normalizeCombatStyleV1(combatStyleSelect.value);
    syncActiveSlotsSelect();
  });
  syncActiveSlotsSelect();
  activeSlotsSelect?.addEventListener("change",()=>{
    combatActiveSlots=activeSlotsSelect.value===""?null:normalizeCombatActiveSlotsV1(Number(activeSlotsSelect.value));
  });
  // Per-universe skill resource name/icon (metadata.combatResourceV1).
  let combatResource=normalizeCombatResourceV1(universeDatabase?.metadata?.combatResourceV1);
  const combatResourceLabelInput=root.querySelector("[data-combat-resource-label]");
  const combatResourceIconInput=root.querySelector("[data-combat-resource-icon]");
  // Entre les combats : valeur de la créature, rechargée, ou conservée.
  const combatResourceModeSelect=root.querySelector("[data-combat-resource-mode]");
  const syncCombatResourceInputs=()=>{
    if(combatResourceLabelInput)combatResourceLabelInput.value=combatResource.label===DEFAULT_COMBAT_RESOURCE_V1.label?"":combatResource.label;
    if(combatResourceIconInput)combatResourceIconInput.value=combatResource.icon===DEFAULT_COMBAT_RESOURCE_V1.icon?"":combatResource.icon;
    if(combatResourceModeSelect)combatResourceModeSelect.value=combatResource.startFull?"startFull":combatResource.carryOver?"carryOver":"";
  };
  syncCombatResourceInputs();
  const readCombatResourceInputs=()=>{
    try{
      combatResource=normalizeCombatResourceV1({
        label:combatResourceLabelInput?.value??"",icon:combatResourceIconInput?.value??"",
        ...(combatResourceModeSelect
          ?{startFull:combatResourceModeSelect.value==="startFull",carryOver:combatResourceModeSelect.value==="carryOver"}
          :{startFull:combatResource.startFull===true,carryOver:combatResource.carryOver===true})});
    }catch(error){console.warn(error?.message??error);}
  };
  combatResourceLabelInput?.addEventListener("change",readCombatResourceInputs);
  combatResourceIconInput?.addEventListener("change",readCombatResourceInputs);
  combatResourceModeSelect?.addEventListener("change",()=>{readCombatResourceInputs();balancePanel?.refresh?.();});
  // Per-universe combat rules (metadata.combatRulesV1) used by the game.
  let universeCombatRules=normalizeUniverseCombatRulesV1(universeDatabase?.metadata?.combatRulesV1);
  const universeRulesPanel=mountUniverseCombatRulesPanelV1({
    root,
    read:()=>universeCombatRules,
    write:value=>{universeCombatRules=value;},
    onChange:()=>balancePanel?.refresh?.()
  });
  // Per-universe composition and words (metadata.universeVocabularyV1).
  let universeVocabulary=normalizeUniverseVocabularyV1(universeDatabase?.metadata?.universeVocabularyV1);
  const vocabularyCompositionSelect=root.querySelector("[data-universe-composition]");
  const vocabularySingularInput=root.querySelector("[data-universe-word-singular]");
  const vocabularyPluralInput=root.querySelector("[data-universe-word-plural]");
  const vocabularyGenderSelect=root.querySelector("[data-universe-word-gender]");
  const syncUniverseVocabularyInputs=()=>{
    const defaults=defaultUniverseWordsV1(universeVocabulary.composition);
    if(vocabularyCompositionSelect)vocabularyCompositionSelect.value=universeVocabulary.composition;
    if(vocabularySingularInput){
      vocabularySingularInput.placeholder=defaults.singular;
      vocabularySingularInput.value=universeVocabulary.singular;
    }
    if(vocabularyPluralInput){
      vocabularyPluralInput.placeholder=defaults.plural;
      vocabularyPluralInput.value=universeVocabulary.plural;
    }
    if(vocabularyGenderSelect)vocabularyGenderSelect.value=universeVocabulary.feminine?"f":"m";
  };
  syncUniverseVocabularyInputs();
  const readUniverseVocabularyInputs=({compositionChanged=false}={})=>{
    try{
      const composition=vocabularyCompositionSelect?.value??universeVocabulary.composition;
      const previous=universeVocabulary,defaults=defaultUniverseWordsV1(previous.composition);
      // A word nobody changed stays automatic: it follows the new choice.
      const typed=(input,automatic)=>input&&input.value!==automatic?input.value:"";
      universeVocabulary=normalizeUniverseVocabularyV1({composition,
        singular:typed(vocabularySingularInput,defaults.singular),
        plural:typed(vocabularyPluralInput,
          normalizeUniverseVocabularyV1({composition:previous.composition,singular:previous.singular}).plural),
        // A new composition brings its own grammatical gender.
        feminine:compositionChanged?defaultUniverseWordsV1(composition).feminine:vocabularyGenderSelect?.value==="f"});
      syncUniverseVocabularyInputs();
    }catch(error){console.warn(error?.message??error);}
  };
  vocabularyCompositionSelect?.addEventListener("change",()=>readUniverseVocabularyInputs({compositionChanged:true}));
  vocabularySingularInput?.addEventListener("change",()=>readUniverseVocabularyInputs());
  vocabularyPluralInput?.addEventListener("change",()=>readUniverseVocabularyInputs());
  vocabularyGenderSelect?.addEventListener("change",()=>readUniverseVocabularyInputs());
  const listeners = [];
  const sockets = initialSocketStore();
  const configuredSkills = new Map();
  const configuredCreatures = new Map();
  summonCreatureChoicesV1 = () => [...configuredCreatures.values()]
    .map(record => ({id:record.draft.id,name:record.draft.displayName}));
  // Monster Invoke: historical species that were never published stay in the
  // database (evolution targets, exports, saves) but appear in no list.
  const unpublishedCreatureIds = new Set();
  const isListedCreatureId = id => !unpublishedCreatureIds.has(id);
  const listedCreatureRecords = () => [...configuredCreatures.values()]
    .filter(record => isListedCreatureId(record.draft.id));
  let selectedCreatureId = null;
  let creatureDirty = false;
  let selectedLegacyState = null;
  let disposed = false;
  let lastExport = null;
  let lastSupportOptions = null;
  let statRegistry = null;
  let initiative=normalizeInitiativeV1(universeDatabase?.metadata?.initiativeV1);
  const panel=root.querySelector("[data-initiative]");
  function syncInitiative(){
    if(!panel)return;
    const field=k=>panel.querySelector("[data-initiative-"+k+"]");
    panel.hidden=combatStyle!=="atb-side";
    const active=!panel.hidden&&!!initiative;
    const note=root.querySelector("[data-legacy-note]");
    if(note)note.hidden=active||panel.hidden;
    if(activeSlotsSelect){
      // Individual turns handle 4 fighters per side: do not offer more, say why.
      for(const opt of activeSlotsSelect.options)opt.disabled=opt.hidden=active&&Number(opt.value)>4;
      const limit=root.querySelector("[data-active-slots-limit]");
      if(limit)limit.hidden=!active;
      if(active&&combatActiveSlots>4){combatActiveSlots=4;syncActiveSlotsSelect();}
    }
    const cfg=initiative??normalizeInitiativeV1({});
    field("mode").value=initiative?.mode??"";
    field("fields").hidden=!active;
    field("time").value=String(cfg.turnMs/1000);
    field("control").value=cfg.control;
    field("manual").hidden=cfg.control!=="hybrid";
    field("free").checked=cfg.freeSwitch;
    if(field("shared"))field("shared").checked=cfg.sharedReserve;
    const checks=Array.from(field("manual").querySelectorAll("input"));
    checks.forEach((c,i)=>{c.checked=cfg.manual[i];c.disabled=i>=(combatActiveSlots??4)});
    const stat=field("stat");
    for(const entry of statRegistry?.stats??[]){
      if(!Array.from(stat.options).some(o=>o.value===entry.id))stat.add(new Option(entry.label,entry.id));
    }
    stat.value=cfg.stat;
    panel.onchange=()=>{
      initiative=field("mode").value?normalizeInitiativeV1({mode:field("mode").value,
        control:field("control").value,manual:checks.map(c=>c.checked),stat:stat.value||"speed",
        turnMs:Math.round(Math.max(.5,Math.min(10,Number(field("time").value)||2))*1000),
        freeSwitch:field("free").checked,sharedReserve:field("shared")?.checked??true}):null;
      syncInitiative();
    };
  }
  combatStyleSelect?.addEventListener("change",syncInitiative);
  activeSlotsSelect?.addEventListener("change",syncInitiative);
  syncInitiative();
  let progressionRules = null;
  const combatTeamControls = mountCaptureEditorCombatTeamControlsV1({
    root, configuredCreatures,
    getSelectedCreatureId: () => selectedValue(root, "[data-creature-id]"),
    groupCreatures: humanCreatureSelectorGroupsV1,
    isListed: isListedCreatureId,
    getUniverseActiveSlots: () => combatActiveSlotsForUniverseV1({style:combatStyle,activeSlots:combatActiveSlots}),
    getMaxActive: () => combatStyle==="atb-side"&&initiative?4:Infinity
  });
  const arenaPlacementEditor=mountCaptureArenaPlacementEditorV1({root,
    getPlacements:()=>combatPlacements,
    setPlacements:value=>{combatPlacements=value;},
    getCombatStyle:()=>combatStyle,
    getDefaultCount:()=>combatActiveSlotsForUniverseV1({style:combatStyle,activeSlots:combatActiveSlots}),
    getBackgroundUrl:arenaBackgroundUrl});
  combatStyleSelect?.addEventListener("change",arenaPlacementEditor.refresh);
  combatStyleSelect?.addEventListener("change",combatTeamControls.syncUniverseRules);
  activeSlotsSelect?.addEventListener("change",combatTeamControls.syncUniverseRules);
  activeSlotsSelect?.addEventListener("change",arenaPlacementEditor.refresh);
  panel?.addEventListener("change",combatTeamControls.syncUniverseRules);

  function listen(target, type, handler) {
    if (disposed) {
      return;
    }
    target.addEventListener(type, handler);
    listeners.push(() =>
      target.removeEventListener(type, handler)
    );
  }

  mountSkillSpriteRecolorSlidersV1(root, listen);

  const markerLibraryController = mountCaptureMarkerLibraryV1({
    root,listen,configuredSkills,getStatRegistry:()=>statRegistry,
    // The skill transfer button exports the live editor draft without saving.
    // Give marker export the same visibility, but only parse the live draft
    // when it actually contains a marker effect (unrelated incomplete new
    // skill forms must not block the standalone library export).
    getCurrentSkillDraft:()=>{
      const pending=[...root.querySelectorAll("[data-skill-effect-row]")].some(row=>
        row.querySelector("[data-skill-effect-kind]")?.value==="apply_marker");
      return pending ? buildHumanSkillDraftV1(readSkillFields(root)) : null;
    }
  });
  listen(one(root,"[data-skill-marker-cost-enabled]"),"change",() => {
    one(root,"[data-skill-marker-cost-fields]").hidden =
      !one(root,"[data-skill-marker-cost-enabled]").checked;
  });

  // Real-time balance panel: compares the creature being edited with the
  // average of the creatures already authored in this universe.
  hydrateCaptureBalanceConfigV1().then(baseConfig => {
    if (disposed) return;
    balancePanel = mountCaptureCreatureBalancePanelV1({
      host: root.querySelector("[data-creature-balance]"),
      badgeHost: root.querySelector("[data-creature-balance-badge]"),
      baseConfig,
      readSettings: () => balanceSettings,
      writeSettings: value => { balanceSettings = value; balanceSettingsAuthored = value !== null; },
      readState: () => {
        let record = null, recordError = null;
        try { record = currentCreatureRecord(); } catch (error) { recordError = "Fiche incomplète : " + error.message; }
        const editedIds = new Set([selectedCreatureId, record?.draft?.id].filter(Boolean));
        const all = [...configuredCreatures.values()].filter(r => !editedIds.has(r.draft.id));
        const published = all.filter(r => showcaseCreatureIds.has(r.draft.id));
        const referenceRecords = universeDatabase || published.length === 0 ? all : published;
        const skillsById = {};
        for (const [id, draft] of configuredSkills) skillsById[id] = draft?.definition ?? draft;
        const markersById = {};
        for (const marker of captureMarkerOptionsV1(root)) if (marker?.id) markersById[marker.id] = marker;
        let combatRules = null;
        try { combatRules = readHumanCombatRulesV1(root); } catch { combatRules = null; }
        // Universe rule: fights start with the resource at its maximum.
        if (combatResource.startFull === true || combatResource.carryOver === true) combatRules = { ...(combatRules ?? {}), startFull: true };
        return {
          record, recordError, referenceRecords, skillsById, markersById, statRegistry, combatRules,
          universeLabel: universeDatabase ? "cet univers" : "le bestiaire publié de Monster Invoke"
        };
      }
    });
    balancePanel.refresh();
  }).catch(error => {
    const host = root.querySelector("[data-creature-balance]");
    if (host) host.textContent = error.message;
  });
  const balanceBadge = root.querySelector("[data-creature-balance-badge]");
  if (balanceBadge) listen(balanceBadge, "click", event => {
    const card = root.querySelector("[data-creature-balance]")?.closest(".card");
    if (!card) return;
    event.preventDefault();
    if (card.dataset.collapsed === "true") card.querySelector("[data-editor-card-toggle]")?.click();
    card.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  const balanceScope = root.querySelector('[data-editor-panel="creature"]') ?? root;
  for (const type of ["input", "change"])
    listen(balanceScope, type, event => {
      if (event.target?.closest?.(".balance-settings")) return;
      balancePanel?.refresh();
    });
  const energyRulesScope = root.querySelector("[data-max-energy]")?.closest("article") ?? null;
  if (energyRulesScope && !balanceScope.contains(energyRulesScope))
    listen(energyRulesScope, "change", () => balancePanel?.refresh());

  const contextualHelp = mountCaptureContextualHelpV1({
    root, listen, getStatRegistry: () => statRegistry,
    // ATB universe: cooldowns and effect durations also read in turns.
    getTurnMs: () => combatStyle==="atb-side"&&initiative?initiative.turnMs:combatTurnMsForStyleV1(combatStyle)
  });
  listen(one(root,"[data-skill-approach]"),"change",()=>updateBurrowStageVisibilityV1(root));
  updateBurrowStageVisibilityV1(root);
  const beamStageLayout = mountCaptureBeamStageLayoutV1(root);
  listen(one(root, "[data-skill-form]"), "change", () => {
    beamStageLayout.sync();
    syncSkillIllusionHerdControlsV1(root);
  });
  listen(one(root,"[data-skill-trajectory-mode]"),"change",()=>{
    if(one(root,"[data-skill-trajectory-mode]").value==="stampede")
      syncHumanGuidedSkillEffectPanelsV1(root,"stampede");
    else if(one(root,"[data-skill-effect-add-kind]").value==="stampede")
      syncHumanGuidedSkillEffectPanelsV1(root,"standard");
    syncSkillIllusionHerdControlsV1(root);
  });
  listen(one(root,"[data-skill-echo-enabled]"),"change",()=>{
    const enabled=one(root,"[data-skill-echo-enabled]").checked;
    one(root,"[data-skill-echo-fields]").hidden=!enabled;
    if(enabled){
      one(root,"[data-skill-form]").value="self";
      one(root,"[data-skill-category]").value="buff_debuff";
      one(root,"[data-skill-approach]").value="none";
      one(root,"[data-skill-element]").value="shadow";
      beamStageLayout.sync();
      syncHumanGuidedSkillEffectPanelsV1(root,"echo");
    }
  });
  listen(one(root,"[data-skill-decoy-enabled]"),"change",()=>{
    if(one(root,"[data-skill-decoy-enabled]").checked){
      // The native status owner requires a self-targeting buff/debuff.
      one(root,"[data-skill-form]").value="self";
      one(root,"[data-skill-category]").value="buff_debuff";
      one(root,"[data-skill-approach]").value="none";
      beamStageLayout.sync();
    }
    syncSkillIllusionHerdControlsV1(root);
    if(one(root,"[data-skill-decoy-enabled]").checked)
      syncHumanGuidedSkillEffectPanelsV1(root,"decoy");
  });
  for(const key of ["passes","pass-ms","gap-ms"]){
    listen(one(root,"[data-skill-stampede-"+key+"]"),"input",()=>
      syncSkillIllusionHerdControlsV1(root));
  }
  for(const key of ["shots","shot-ms","gap-ms"]){
    listen(one(root,"[data-skill-salvo-"+key+"]"),"input",()=>
      syncSkillIllusionHerdControlsV1(root));
  }
  syncSkillIllusionHerdControlsV1(root);

  mountEditorCardDisclosuresV1({
    root,
    listen
  });

  listen(one(root, "[data-skill-impact-shake-add]"), "click", () => {
    const existing = readHumanCameraShakeSequenceV1(root);
    // First activation keeps the former single shake as the first pulse.
    if (existing.length === 0) {
      const legacyAmplitude = Number(root.querySelector("[data-skill-impact-shake-amplitude]")?.value) || 0;
      const legacyDuration = Number(root.querySelector("[data-skill-impact-shake-duration]")?.value) || 140;
      if (legacyAmplitude > 0) {
        appendHumanCameraShakePulseRowV1(root, {
          pauseMs:0, amplitudePx:legacyAmplitude, durationMs:legacyDuration
        });
      }
    }
    appendHumanCameraShakePulseRowV1(root);
  });

  listen(one(root, "[data-skill-impact-shake-preset]"), "click", () => {
    // Fast authoring shortcut only: writes ordinary editable sequence rows.
    renderHumanCameraShakeSequenceV1(root, [
      {pauseMs:0,amplitudePx:4,durationMs:180},
      {pauseMs:90,amplitudePx:9,durationMs:220},
      {pauseMs:120,amplitudePx:16,durationMs:320},
      {pauseMs:130,amplitudePx:7,durationMs:210}
    ]);
    const timing = root.querySelector("[data-skill-impact-visual-timing]");
    if (timing) timing.value = "after";
  });

  for (const tab of root.querySelectorAll("[data-editor-tab]")) {
    listen(tab, "click", () =>
      setTab(root, tab.dataset.editorTab)
    );
  }

  setTab(root, initialTab);
  loadAppearanceModelsV1();

  const reactionType = one(root, "[data-creature-reaction-type]");
  listen(reactionType, "change", () => syncHumanCreatureReactionControlsV1(root));
  listen(one(root, "[data-creature-reaction-icon]"), "change", () => syncHumanCreatureReactionControlsV1(root));
  syncHumanCreatureReactionControlsV1(root);

  const mobilityPreset = one(
    root,
    "[data-creature-mobility-preset]"
  );
  const mobilityModifier = one(
    root,
    "[data-creature-approach-time-modifier]"
  );

  listen(
    mobilityPreset,
    "change",
    () => {
      if (
        mobilityPreset.value !== "custom"
      ) {
        mobilityModifier.value = String(
          humanMobilityTempoPresetValueV1(
            mobilityPreset.value
          )
        );
        mobilityModifier.dispatchEvent(
          new Event("input", {
            bubbles: true
          })
        );
      }
    }
  );

  listen(
    mobilityModifier,
    "input",
    () => {
      mobilityPreset.value =
        humanMobilityTempoPresetIdV1(
          Number(mobilityModifier.value)
        );
    }
  );

  const hitPresenceEnabled = one(
    root,
    "[data-skill-hit-presence-enabled]"
  );

  function syncHitPresenceControlsV1() {
    for (
      const input of root.querySelectorAll(
        "[data-skill-hit-presence]"
      )
    ) {
      input.disabled =
        !hitPresenceEnabled.checked;
    }
  }

  listen(
    hitPresenceEnabled,
    "change",
    syncHitPresenceControlsV1
  );
  syncHitPresenceControlsV1();

  const librarySelect = one(
    root,
    "[data-skill-library-select]"
  );
  const libraryState = one(
    root,
    "[data-skill-library-state]"
  );
  const newSkillButton = one(
    root,
    "[data-skill-new]"
  );
  const skillNameInput=one(root,"[data-skill-name]");
  const skillIdInput=one(root,"[data-skill-id]");
  let newSkillDraftMode=false;
  listen(skillNameInput,"input",()=>{
    if (!newSkillDraftMode || librarySelect.value!=="") return;
    skillIdInput.value=suggestCaptureSkillDraftIdFromNameV1({
      name:skillNameInput.value,
      configuredSkillIds:[...configuredSkills.keys()]
    });
  });
  const createSkillButton = one(
    root,
    "[data-skill-create]"
  );
  const updateSkillButton = one(
    root,
    "[data-skill-update]"
  );
  const chargedEnabled = root.querySelector("[data-skill-charged-enabled]");
  const chargedEffectsEnabled = root.querySelector("[data-skill-charged-effects-enabled]");
  if (chargedEnabled) listen(chargedEnabled,"change",()=>{
    const config=root.querySelector("[data-skill-charged-config]");
    if(config)config.hidden=!chargedEnabled.checked;
    if(chargedEnabled.checked&&chargedEffectsEnabled){
      chargedEffectsEnabled.checked=false;
      one(root,"[data-skill-charged-effects-config]").hidden=true;
    }
  });
  if(chargedEffectsEnabled)listen(chargedEffectsEnabled,"change",()=>{
    one(root,"[data-skill-charged-effects-config]").hidden=!chargedEffectsEnabled.checked;
    if(chargedEffectsEnabled.checked&&chargedEnabled){
      chargedEnabled.checked=false;
      one(root,"[data-skill-charged-config]").hidden=true;
    }
  });
  const skillActivationEnabled = one(
    root,
    "[data-skill-activation-enabled]"
  );
  const skillActivationConfig = one(
    root,
    "[data-skill-activation-config]"
  );
  const skillActivationConditionsHost = one(
    root,
    "[data-skill-activation-conditions-host]"
  );
  const skillActivationAddButton = one(
    root,
    "[data-skill-activation-add]"
  );
  const skillEffectsHost = one(
    root,
    "[data-skill-effects-host]"
  );
  const skillEffectAddButton = one(
    root,
    "[data-skill-effect-add]"
  );
  listen(one(root,"[data-skill-trajectory-mode]"),"change",()=>syncSkillGroundVisualControlsV14(root));
  listen(one(root,"[data-skill-ground-motion]"),"change",()=>syncSkillGroundVisualControlsV14(root));
  syncSkillGroundVisualControlsV14(root);
  const channelingEnabled=one(root,"[data-skill-channeling-enabled]");
  const channelingConfig=one(root,"[data-skill-channeling-config]");
  const channelEffectsHost=one(root,"[data-skill-channeling-effects-host]");
  const channelEffectAdd=one(root,"[data-skill-channeling-effect-add]");
  const channelIcePreset=one(root,"[data-skill-channel-ice-preset]");
  const channelIceSpriteJump=one(root,"[data-skill-channel-ice-sprite-jump]");
  const contactHoldEnabled = one(root, "[data-skill-contact-hold-enabled]");
  const contactHoldSettings = one(root, "[data-skill-contact-hold-settings]");
  const contactHoldEffectsHost = one(root, "[data-skill-contact-hold-effects-host]");
  const contactHoldEffectAddButton = one(root, "[data-skill-contact-hold-effect-add]");
  const effectChooser = one(root, "[data-skill-effect-add-kind]");
  const effectGuide = one(root, "[data-skill-effect-guide]");
  // UI-only choices from canonical SkillEffect kinds; no second effect schema.
  const nativeEffects = document.createElement("optgroup");
  nativeEffects.label = "Effets tactiques";
  for (const kind of SKILL_EFFECT_V1_KINDS)
    createOption(nativeEffects, "effect:" + kind, tacticalEffectKindLabelV1(kind));
  effectChooser.insertBefore(nativeEffects, effectChooser.querySelector('[value="wall"]'));
  function syncGuidedEffectPanelsV1(selected = null) {
    return syncHumanGuidedSkillEffectPanelsV1(root,selected);
  }
  const guideEffectV1 = message => {effectGuide.textContent=message;};
  syncGuidedEffectPanelsV1();
  const creatureLibrarySelect = one(
    root,
    "[data-creature-library-select]"
  );
  const creatureLibraryState = one(
    root,
    "[data-creature-library-state]"
  );
  const newCreatureButton = one(
    root,
    "[data-creature-new]"
  );
  const createCreatureButton = one(
    root,
    "[data-creature-create]"
  );
  const updateCreatureButton = one(
    root,
    "[data-creature-update]"
  );
  const statRegistryApplyButton = one(
    root,
    "[data-stat-registry-apply]"
  );
  const statCustomAddButton = one(
    root,
    "[data-stat-custom-add]"
  );
  const progressionApplyButton = one(
    root,
    "[data-progression-apply]"
  );
  const progressionAddButton = one(
    root,
    "[data-progression-add-step]"
  );
  const progressionScheduleHost = one(
    root,
    "[data-progression-schedule-host]"
  );
  const exportCurrentCreatureButton = one(
    root,
    "[data-export-current-creature]"
  );
  const exportCurrentSkillButton = one(
    root,
    "[data-export-current-skill]"
  );
  const exportDatabaseButton = one(
    root,
    "[data-export-database]"
  );
  const importCaptureJsonInput = one(
    root,
    "[data-import-capture-json]"
  );
  const importReplaceExisting = one(
    root,
    "[data-import-replace-existing]"
  );
  const transferState = one(
    root,
    "[data-transfer-state]"
  );

  const fxGlowPresetSelect =
    root.querySelector(
      "[data-skill-fx-glow-preset]"
    );
  const fxGlowPresetState =
    root.querySelector(
      "[data-skill-fx-glow-preset-state]"
    );

  function updateGlowPresetStateV1(
    presetId
  ) {
    const preset =
      captureFxGlowPresetByIdV1(
        presetId
      );

    if (!fxGlowPresetState) {
      return;
    }

    fxGlowPresetState.textContent =
      preset
        ? preset.label +
          " — " +
          preset.description
        : "Personnalisé — ouvre les réglages experts pour affiner précisément le glow.";
    fxGlowPresetState.dataset.tone =
      "info";
  }

  if (fxGlowPresetSelect) {
    listen(
      fxGlowPresetSelect,
      "change",
      () => {
        const presetId =
          fxGlowPresetSelect.value;

        if (presetId === "custom") {
          updateGlowPresetStateV1(
            "custom"
          );
          return;
        }

        const applied =
          applyCaptureFxGlowPresetV1({
            presetId,
            presentation:
              skillGlowPresetPresentationFromControlsV1(
                root
              )
          });

        const strength =
          root.querySelector(
            "[data-skill-fx-glow-strength]"
          );
        const radius =
          root.querySelector(
            "[data-skill-fx-glow-radius]"
          );

        if (strength) {
          strength.value = String(
            applied.fxGlowStrength
          );
        }
        if (radius) {
          radius.value = String(
            applied.fxGlowRadiusPx
          );
        }

        updateGlowPresetStateV1(
          presetId
        );
        setStatus(
          "Glow « " +
            captureFxGlowPresetByIdV1(
              presetId
            ).label +
            " » appliqué. Les valeurs avancées restent modifiables.",
          "ok"
        );
      }
    );
  }

  for (const selector of [
    "[data-skill-fx-glow-strength]",
    "[data-skill-fx-glow-radius]"
  ]) {
    const field =
      root.querySelector(selector);
    if (!field) {
      continue;
    }

    listen(field, "input", () => {
      const presetId =
        syncSkillGlowPresetStateV1(
          root
        );
      updateGlowPresetStateV1(
        presetId
      );
    });
  }

  const fxParticlePresetSelect =
    root.querySelector(
      "[data-skill-fx-particle-preset]"
    );
  const fxParticlePresetState =
    root.querySelector(
      "[data-skill-fx-particle-preset-state]"
    );

  function updateParticlePresetStateV1(
    presetId
  ) {
    const preset =
      captureFxParticlePresetByIdV1(
        presetId
      );
    if (!fxParticlePresetState) {
      return;
    }
    fxParticlePresetState.textContent =
      preset
        ? preset.label +
          " — " +
          preset.description
        : "Personnalisée — ouvre les réglages experts pour affiner précisément les particules.";
    fxParticlePresetState.dataset.tone =
      "info";
  }

  if (fxParticlePresetSelect) {
    listen(
      fxParticlePresetSelect,
      "change",
      () => {
        const presetId =
          fxParticlePresetSelect.value;

        if (presetId === "custom") {
          updateParticlePresetStateV1(
            "custom"
          );
          return;
        }

        const applied =
          applyCaptureFxParticlePresetV1({
            presetId,
            presentation:
              skillParticlePresetPresentationFromControlsV1(
                root
              )
          });

        const fields = [
          [
            "[data-skill-cast-burst-count]",
            applied.castBurstCount
          ],
          [
            "[data-skill-cast-burst-spread]",
            applied.castBurstSpreadPx
          ],
          [
            "[data-skill-cast-burst-size]",
            applied.castBurstSizePx
          ],
          [
            "[data-skill-cast-burst-rise]",
            applied.castBurstRisePx
          ],
          [
            "[data-skill-cast-burst-duration]",
            applied.castBurstDurationMs
          ],
          [
            "[data-skill-cast-burst-opacity]",
            applied.castBurstOpacity
          ],
          [
            "[data-skill-projectile-trail-count]",
            applied.projectileTrailCount
          ],
          [
            "[data-skill-projectile-trail-length]",
            applied.projectileTrailLengthPx
          ],
          [
            "[data-skill-projectile-trail-size]",
            applied.projectileTrailSizePx
          ],
          [
            "[data-skill-projectile-trail-opacity]",
            applied.projectileTrailOpacity
          ],
          [
            "[data-skill-impact-burst-count]",
            applied.impactBurstCount
          ],
          [
            "[data-skill-impact-burst-spread]",
            applied.impactBurstSpreadPx
          ],
          [
            "[data-skill-impact-burst-size]",
            applied.impactBurstSizePx
          ],
          [
            "[data-skill-impact-burst-duration]",
            applied.impactBurstDurationMs
          ],
          [
            "[data-skill-impact-burst-opacity]",
            applied.impactBurstOpacity
          ],
          [
            "[data-skill-aftermath-smoke-count]",
            applied.aftermathSmokeCount
          ],
          [
            "[data-skill-aftermath-smoke-spread]",
            applied.aftermathSmokeSpreadPx
          ],
          [
            "[data-skill-aftermath-smoke-size]",
            applied.aftermathSmokeSizePx
          ],
          [
            "[data-skill-aftermath-smoke-rise]",
            applied.aftermathSmokeRisePx
          ],
          [
            "[data-skill-aftermath-smoke-duration]",
            applied.aftermathSmokeDurationMs
          ],
          [
            "[data-skill-aftermath-smoke-opacity]",
            applied.aftermathSmokeOpacity
          ]
        ];

        for (const [selector, value] of fields) {
          const field =
            root.querySelector(selector);
          if (field) {
            field.value = String(value);
          }
        }

        updateParticlePresetStateV1(
          presetId
        );
        setStatus(
          root,
          "Particules « " +
            captureFxParticlePresetByIdV1(
              presetId
            ).label +
            " » appliquées sans modifier le gameplay.",
          "ok"
        );
      }
    );
  }

  for (const selector of [
    "[data-skill-cast-burst-count]",
    "[data-skill-cast-burst-spread]",
    "[data-skill-cast-burst-size]",
    "[data-skill-cast-burst-rise]",
    "[data-skill-cast-burst-duration]",
    "[data-skill-cast-burst-opacity]",
    "[data-skill-projectile-trail-count]",
    "[data-skill-projectile-trail-length]",
    "[data-skill-projectile-trail-size]",
    "[data-skill-projectile-trail-opacity]",
    "[data-skill-impact-burst-count]",
    "[data-skill-impact-burst-spread]",
    "[data-skill-impact-burst-size]",
    "[data-skill-impact-burst-duration]",
    "[data-skill-impact-burst-opacity]",
    "[data-skill-aftermath-smoke-count]",
    "[data-skill-aftermath-smoke-spread]",
    "[data-skill-aftermath-smoke-size]",
    "[data-skill-aftermath-smoke-rise]",
    "[data-skill-aftermath-smoke-duration]",
    "[data-skill-aftermath-smoke-opacity]"
  ]) {
    const field =
      root.querySelector(selector);
    if (!field) {
      continue;
    }
    listen(field, "input", () => {
      const presetId =
        syncSkillParticlePresetStateV1(
          root
        );
      updateParticlePresetStateV1(
        presetId
      );
    });
  }

  syncSkillParticlePresetStateV1(root);

  const fxQuickSelect = root.querySelector("[data-skill-fx-quick-profile]");
  const fxQuickApply = root.querySelector("[data-skill-fx-quick-apply]");
  if (fxQuickSelect) {
    listen(fxQuickSelect, "change", () => refreshSkillFxQuickControlStateV1(root));
  }
  if (fxQuickApply) {
    listen(fxQuickApply, "click", () => {
      const profile = captureFxQuickProfileByIdV1(fxQuickSelect?.value);
      if (!profile) return;
      // Compose through existing FX V1 owners. The button is the only write action;
      // switching the preview choice or loading a skill must not mutate any field.
      const applied = applyCaptureFxQuickProfileV1({
        profileId: profile.id,
        presentation: {
          ...skillGlowPresetPresentationFromControlsV1(root),
          ...skillParticlePresetPresentationFromControlsV1(root),
          impactShakeAmplitudePx: Number(root.querySelector("[data-skill-impact-shake-amplitude]")?.value) || 0
        }
      });
      // Reuse the existing glow and particle handlers: no second setter or FX owner.
      if (fxGlowPresetSelect) {
        fxGlowPresetSelect.value = profile.glowPresetId;
        fxGlowPresetSelect.dispatchEvent(new Event("change", {bubbles:true}));
      }
      if (fxParticlePresetSelect) {
        fxParticlePresetSelect.value = profile.particlePresetId;
        fxParticlePresetSelect.dispatchEvent(new Event("change", {bubbles:true}));
      }
      const shake = root.querySelector("[data-skill-impact-shake-amplitude]");
      if (shake) shake.value = String(applied.impactShakeAmplitudePx);
      refreshSkillFxQuickControlStateV1(root);
      setStatus(root, "Intensité « "+profile.label+" » appliquée. Les sprites, sons et la progression ne changent pas. Enregistre ta capacité pour conserver les effets.", "ok");
    });
  }
  // Detailed edits mark the short-cut as custom; never overwrite authored settings.
  for (const selector of [
    "[data-skill-form]", "[data-skill-trajectory-mode]",
    "[data-skill-fx-glow-strength]", "[data-skill-fx-glow-radius]",
    "[data-skill-projectile-trail-count]", "[data-skill-projectile-trail-length]",
    "[data-skill-projectile-trail-size]", "[data-skill-projectile-trail-anchor-y]",
    "[data-skill-impact-shake-amplitude]", "[data-skill-aftermath-smoke-size]"
  ]) {
    const field = root.querySelector(selector);
    if (field) listen(field, "input", () => refreshSkillFxQuickControlStateV1(root, {resetSelection:true}));
  }
  refreshSkillFxQuickControlStateV1(root);

  const fxStarterProfileSelect =
    root.querySelector(
      "[data-skill-fx-starter-profile]"
    );
  const fxStarterApplyButton =
    root.querySelector(
      "[data-skill-fx-starter-apply]"
    );
  const fxStarterState =
    root.querySelector(
      "[data-skill-fx-starter-state]"
    );
  const beamPack = captureBeamVisualPackV1("pressurized-jet");
  const beamPackButton = root.querySelector("[data-skill-beam-pack-apply]");
  const beamUndoButton = root.querySelector("[data-skill-beam-pack-undo]");
  let beamUndoSnapshot = null;
  function clearBeamUndo() {
    beamUndoSnapshot = null;
    if (beamUndoButton) beamUndoButton.disabled = true;
  }
  for (const selector of ["[data-skill-library-select]", "[data-skill-new]"]) {
    const control = root.querySelector(selector);
    if (control) listen(control, selector === "[data-skill-new]" ? "click" : "change", clearBeamUndo);
  }
  const beamPackState = root.querySelector("[data-skill-beam-pack-state]");
  function syncBeamPackReady() {
    const ids = [beamPack.beamStart, beamPack.travel, beamPack.impact];
    const missing = ids.filter(id => !fxStarterVisualAssetIds.has(id));
    if (beamPackButton) beamPackButton.disabled = missing.length > 0;
    if (beamPackState) {
      beamPackState.textContent = missing.length === 0
        ? "Modèle prêt : départ/charge à la bouche, corps continu et impact. Applique le modèle pour préremplir les champs, ou configure-les manuellement."
        : "Pack indisponible : médias non chargés : " + missing.join(", ");
      beamPackState.dataset.tone = missing.length === 0 ? "ok" : "warning";
    }
  }
  if (beamPackButton) {
    listen(beamPackButton, "click", () => {
      try {
        const ids = [beamPack.beamStart, beamPack.travel, beamPack.impact];
        if (ids.some(id => !fxStarterVisualAssetIds.has(id))) {
          throw new Error("Catalogue visuel du rayon indisponible.");
        }
        const originalInputs = snapshotCaptureBeamPresetControlsV1(root);
        const current = readSkillFields(root).presentation;
        const next = applyCaptureBeamVisualPackV1({
          packId: beamPack.id,
          presentation: current
        });
        one(root, "[data-skill-form]").value = "beam";
        beamStageLayout.sync();
        writeSkillSpriteControlsV1(root, next);
        for (const [selector, value] of [
          ["[data-skill-cast-fx]", next.castAssetId],
          ["[data-skill-cast-scale]", next.castDisplayScale],
          ["[data-skill-beam-start-fx]", next.beamStartAssetId],
          ["[data-skill-beam-start-scale]", next.beamStartDisplayScale],
          ["[data-skill-travel-fx]", next.travelAssetId],
          ["[data-skill-travel-scale]", next.travelDisplayScale],
          ["[data-skill-travel-playback]", next.travelPlaybackMode],
          ["[data-skill-impact-fx]", next.impactAssetId],
          ["[data-skill-impact-scale]", next.impactDisplayScale],
          ["[data-skill-impact-duration]", next.impactDurationMs],
          ["[data-skill-impact-offset-x]", next.impactOffsetX],
          ["[data-skill-impact-offset-y]", next.impactOffsetY]
        ]) {
          one(root, selector).value = String(value);
        }
        beamUndoSnapshot ??= originalInputs;
        if (beamUndoButton) beamUndoButton.disabled = false;
        setStatus(root,
          "Modèle de rayon d’eau prêt : trois phases liées. Tu peux annuler ou enregistrer explicitement.",
          "ok");
        if (beamPackState) {
          beamPackState.textContent = "Rayon préparé à la bouche, sans modifier les dégâts ni les timings. Annuler le modèle reste possible.";
          beamPackState.dataset.tone = "ok";
        }
      } catch (error) {
        setStatus(root, error.message, "error");
      }
    });
  }
  if (beamUndoButton) {
    listen(beamUndoButton, "click", () => {
      if (!beamUndoSnapshot) return;
      try {
        restoreCaptureBeamPresetControlsV1(root, beamUndoSnapshot);
        beamStageLayout.sync();
        clearBeamUndo();
        if (beamPackState) {
          beamPackState.textContent = "Réglages précédents restaurés. La capacité enregistrée est inchangée.";
          beamPackState.dataset.tone = "info";
        }
        setStatus(root, "Modèle de rayon annulé : tes choix visuels précédents sont restaurés.", "ok");
      } catch (error) {
        setStatus(root, error.message, "error");
      }
    });
  }
  let fxStarterLibrariesReady = false;
  let fxStarterVisualAssetIds = new Set();
  let fxStarterAudioAssetIds = new Set();

  function updateFxStarterState(
    message,
    tone = "info"
  ) {
    if (!fxStarterState) {
      return;
    }
    fxStarterState.textContent = message;
    fxStarterState.dataset.tone = tone;
  }

  function syncFxStarterApplyButton() {
    if (!fxStarterApplyButton) {
      return;
    }
    fxStarterApplyButton.disabled =
      !fxStarterLibrariesReady ||
      !fxStarterProfileSelect?.value;
  }

  syncSkillGlowPresetStateV1(root);

  if (fxStarterProfileSelect) {
    fxStarterProfileSelect.textContent = "";
    createOption(
      fxStarterProfileSelect,
      "",
      "Choisir une base FX GenSrpG"
    );

    for (
      const profile of
        CAPTURE_FX_STARTER_PROFILES_V1
    ) {
      createOption(
        fxStarterProfileSelect,
        profile.id,
        profile.label
      );
    }

    fxStarterProfileSelect.disabled = true;
    listen(
      fxStarterProfileSelect,
      "change",
      syncFxStarterApplyButton
    );
  }

  if (fxStarterApplyButton) {
    fxStarterApplyButton.disabled = true;
    listen(
      fxStarterApplyButton,
      "click",
      () => {
        try {
          if (!fxStarterLibrariesReady) {
            throw new Error(
              "Les bibliothèques FX ne sont pas encore chargées."
            );
          }

          const profile =
            captureFxStarterProfileByIdV1(
              fxStarterProfileSelect?.value
            );

          if (profile === null) {
            throw new Error(
              "Choisis une base FX GenSrpG."
            );
          }

          const visualKeys = [
            "iconAssetId",
            "castAssetId",
            "travelAssetId",
            "impactAssetId",
            "zoneAssetId"
          ];
          const audioKeys = [
            "castAudioAssetId",
            "travelAudioAssetId",
            "impactAudioAssetId",
            "zoneAudioAssetId"
          ];
          const missingVisual =
            visualKeys
              .map(
                (key) =>
                  profile.presentation[key]
              )
              .filter(
                (assetId) =>
                  assetId &&
                  !fxStarterVisualAssetIds.has(
                    assetId
                  )
              );
          const missingAudio =
            audioKeys
              .map(
                (key) =>
                  profile.presentation[key]
              )
              .filter(
                (assetId) =>
                  assetId &&
                  !fxStarterAudioAssetIds.has(
                    assetId
                  )
              );

          if (
            missingVisual.length > 0 ||
            missingAudio.length > 0
          ) {
            throw new Error(
              "Profil FX incomplet dans les catalogues actifs : " +
                [
                  ...missingVisual,
                  ...missingAudio
                ].join(", ")
            );
          }

          const currentPresentation =
            readSkillFields(root)
              .presentation;

          const presentation =
            applyCaptureFxStarterProfileV1({
              profileId: profile.id,
              presentation:
                currentPresentation
            });

          writeCaptureFxStarterPresentationFieldsV1(
            root,
            presentation
          );

          updateFxStarterState(
            "Style « " +
              profile.label +
              " » appliqué. Les sprites, sons, sockets et visuels de statut déjà configurés sont conservés ; les réglages FX restent personnalisables.",
            "ok"
          );
          setStatus(
            root,
            "Style visuel « " +
              profile.label +
              " » appliqué sans remplacer les médias configurés ni modifier le gameplay.",
            "ok"
          );
        } catch (error) {
          updateFxStarterState(
            error.message,
            "error"
          );
          setStatus(
            root,
            error.message,
            "error"
          );
        }
      }
    );
  }

  function updateCreatureLibraryState(
    message,
    tone = "info"
  ) {
    creatureLibraryState.textContent = message;
    creatureLibraryState.dataset.tone = tone;
  }

  function updateTransferState(
    message,
    tone = "info"
  ) {
    transferState.textContent = message;
    transferState.dataset.tone = tone;
  }

  function downloadCaptureJsonFileV1(
    filename,
    jsonText
  ) {
    const blob = new Blob(
      [jsonText],
      {
        type:
          "application/json;charset=utf-8"
      }
    );
    const url =
      URL.createObjectURL(blob);
    const link =
      document.createElement("a");

    link.href = url;
    link.download = filename;
    link.hidden = true;
    document.body.append(link);

    try {
      link.click();
    } finally {
      link.remove();
      URL.revokeObjectURL(url);
    }
  }

  function safeTransferFilenamePartV1(
    value
  ) {
    return String(value ?? "capture")
      .trim()
      .replace(/[^a-zA-Z0-9._-]+/g, "-")
      .replace(/^-+|-+$/g, "") ||
      "capture";
  }

  function ensureTransferOwnersReadyV1() {
    if (statRegistry === null) {
      throw new Error(
        "Le registre de stats Capture n’est pas encore chargé."
      );
    }
    if (progressionRules === null) {
      throw new Error(
        "Les règles de progression Capture ne sont pas encore chargées."
      );
    }
  }

  function currentEditorDatabaseV1() {
    ensureTransferOwnersReadyV1();
    const {initiativeV1:previousInitiative,combatHudLayoutV1:previousHudLayout,combatStyleV1:previousCombatStyle,combatResourceV1:previousCombatResource,combatActiveSlotsV1:previousActiveSlots,combatPlacementsV1:previousPlacements,universeVocabularyV1:previousVocabulary,heroCreatureIdsV1:previousHeroes,teamMaxMembersV1:previousTeamMax,sideViewSeparateCreatureIdsV1:previousSideSeparate,nonRecruitableCreatureIdsV1:previousNonRecruitable,heroAppearancesV1:previousAppearances,balanceSettingsV1:previousBalanceSettings,combatRulesV1:previousCombatRules,aiAllyCreatureIdsV1:previousAiAllies,...baseMetadata}=universeDatabase?.metadata??{};
    const heroIds=[...heroCreatureIds].filter(id=>configuredCreatures.has(id));
    const nonRecruitable=[...nonRecruitableIds].filter(id=>configuredCreatures.has(id));
    const appearances=Object.fromEntries([...heroAppearances].filter(([id])=>configuredCreatures.has(id)&&heroCreatureIds.has(id)));

    return buildCaptureEditorDatabaseV1({
      statRegistry,
      progressionRules,
      configuredCreatures,
      configuredSkills,
      metadata: {
        ...baseMetadata,
        ...(hudLayoutAuthored?{combatHudLayoutV1:hudLayout}:{}),
        ...(initiative&&combatStyle==="atb-side"?{initiativeV1:initiative}:{}),
        ...(combatStyle!=="realtime"?{combatStyleV1:combatStyle}:{}),
        ...((stored=>stored?{combatResourceV1:stored}:{})(serializeCombatResourceV1(combatResource))),
        ...(combatActiveSlots!==null?{combatActiveSlotsV1:combatActiveSlots}:{}),
        ...(combatPlacements?{combatPlacementsV1:combatPlacements}:{}),
        ...((stored=>stored?{universeVocabularyV1:stored}:{})(storedUniverseVocabularyV1(universeVocabulary))),
        ...(heroIds.length?{heroCreatureIdsV1:heroIds}:{}),
        ...(nonRecruitable.length?{nonRecruitableCreatureIdsV1:nonRecruitable}:{}),
        ...((ids=>ids.length?{aiAllyCreatureIdsV1:ids}:{})([...aiAllyIds].filter(id=>configuredCreatures.has(id)))),
        ...(Object.keys(appearances).length?{heroAppearancesV1:appearances}:{}),
        ...(teamMaxMembers!==null?{teamMaxMembersV1:teamMaxMembers}:{}),
        ...(universeCombatRules?{combatRulesV1:{...universeCombatRules}}:{}),
        ...((ids=>ids.length?{sideViewSeparateCreatureIdsV1:ids}:{})([...sideSeparateIds].filter(id=>configuredCreatures.has(id)))),
        ...(balanceSettingsAuthored&&balanceSettings?{balanceSettingsV1:balanceSettings}:{}),
        producer:
          "capture-human-editor-v2"
      }
    });
  }

  function refreshEditorAfterTransferV1({
    plan,
    applyResult
  }) {
    if (
      plan.action ===
      "replace-database"
    ) {
      statRegistry =
        applyResult.statRegistry;
      progressionRules =
        applyResult.progressionRules;

      renderHumanStatRegistryV1(
        root,
        statRegistry
      );
      contextualHelp.sync();
      renderHumanProgressionRulesV1(
        root,
        progressionRules
      );
    }

    // Importing one creature file is an explicit choice to work on it.
    if (plan.kind === "creature") unpublishedCreatureIds.delete(plan.id);

    refreshSkillLibraryOptions(
      plan.kind === "skill"
        ? plan.id
        : librarySelect.value
    );
    refreshLoadoutOptions();
    refreshCreatureLibraryOptions(
      selectedCreatureId
    );

    if (
      plan.kind === "creature" &&
      plan.action !== "noop"
    ) {
      selectedCreatureId =
        plan.id;
    }

    if (
      plan.action ===
      "replace-database" &&
      (
        selectedCreatureId === null ||
        !configuredCreatures.has(
          selectedCreatureId
        )
      )
    ) {
      selectedCreatureId =
        listedCreatureRecords()[0]?.draft.id ?? null;
    }

    const selectedRecord =
      selectedCreatureId === null
        ? null
        : configuredCreatures.get(
            selectedCreatureId
          ) ?? null;

    refreshEvolutionTargetOptions(
      selectedRecord?.draft?.capture
        ?.evolution?.targetId ??
        null
    );

    if (selectedRecord !== null) {
      loadCreatureRecord(
        selectedRecord.draft.id
      );
    } else {
      creatureLibrarySelect.value = "";
    }

    if (
      plan.kind === "skill" &&
      plan.action !== "noop"
    ) {
      const draft =
        configuredSkills.get(plan.id);
      if (draft) {
        writeSkillDraftFields(
          root,
          draft,
          statRegistry
        );
        librarySelect.value = plan.id;
        one(
          root,
          "[data-skill-id]"
        ).readOnly = true;
        selectedLegacyState = null;
      }
      refreshLoadoutOptions(
        plan.id
      );
    }

    creatureDirty = false;
  }

  function refreshEvolutionTargetOptions(
    preferredId = null
  ) {
    const select = one(
      root,
      "[data-evolution-target]"
    );
    const previous =
      preferredId ??
      select.value;

    select.textContent = "";
    createOption(
      select,
      "",
      "Choisir une créature cible"
    );

    const currentId = optionalText(
      one(
        root,
        "[data-creature-id]"
      ).value
    );

    for (
      const record of listedCreatureRecords()
    ) {
      if (
        currentId !== null &&
        record.draft.id === currentId
      ) {
        continue;
      }
      createOption(
        select,
        record.draft.id,
        record.draft.displayName +
          " · " +
          record.draft.id
      );
    }

    if (
      previous &&
      ![
        ...select.options
      ].some(
        (option) =>
          option.value === previous
      )
    ) {
      // An existing evolution link to an unpublished species is kept as is.
      const hidden = configuredCreatures.get(previous);
      createOption(
        select,
        previous,
        hidden ? hidden.draft.displayName + " · non publiée" : previous
      );
    }

    select.value = previous ?? "";
    refreshHumanSkillElementFiltersV1();
  }

  function syncLoadoutAvailability() {
    // Programmatic creature/skill changes emit no input event.
    balancePanel?.refresh();
    const standardSlots = [
      ...root.querySelectorAll(
        '[data-loadout-slot-type="standard"]'
      )
    ];
    const ultimateSlot = one(
      root,
      '[data-loadout-slot-type="ultimate"]'
    );
    const summary = one(
      root,
      "[data-loadout-policy-summary]"
    );

    if (progressionRules === null) {
      [
        ...standardSlots,
        ultimateSlot
      ].forEach(
        (select) => {
          select.disabled = false;
          select.dataset.locked = "false";
        }
      );
      summary.textContent =
        "Chargement de la politique de progression…";
      return;
    }

    const level = Math.max(
      1,
      Number(
        one(
          root,
          "[data-creature-level]"
        ).value
      ) || 1
    );
    const availability =
      humanLoadoutAvailabilityV1({
        progressionRules,
        creatureLevel: level
      });
    const unlocked =
      availability.filter(Boolean).length;

    standardSlots.forEach(
      (select, index) => {
        const available =
          availability[index] === true;
        select.disabled = false;
        select.dataset.locked = "false";
        select.dataset.activeNow =
          available ? "true" : "false";
        select.title =
          available
            ? "Slot standard actif au niveau actuel"
            : "Slot standard configurable maintenant, activé automatiquement quand la progression le débloque";
        const label =
          select.closest("label");
        if (label) {
          label.dataset.locked = "false";
          label.dataset.activeNow =
            available ? "true" : "false";
        }
      }
    );

    ultimateSlot.disabled = false;
    ultimateSlot.dataset.locked = "false";
    const ultimateDraft =
      configuredSkills.get(
        ultimateSlot.value
      ) ?? null;
    const ultimateUnlocked =
      progressionRules.maxActiveSkills < 5 ||
      captureActiveSkillSlotsForLevelV1(progressionRules, level) >= 5;
    const ultimateActive =
      ultimateUnlocked &&
      ultimateDraft !== null &&
      ultimateDraft.requiredLevel <= level;
    ultimateSlot.dataset.activeNow =
      ultimateActive ? "true" : "false";
    ultimateSlot.title =
      ultimateSlot.value === ""
        ? "Slot réservé aux capacités ultimes"
        : ultimateActive
          ? "Capacité ultime disponible au niveau actuel"
          : !ultimateUnlocked
            ? "Capacité ultime configurée, débloquée au cinquième palier de progression"
            : "Capacité ultime configurée, disponible quand son niveau requis sera atteint";
    const ultimateLabel =
      ultimateSlot.closest("label");
    if (ultimateLabel) {
      ultimateLabel.dataset.locked = "false";
      ultimateLabel.dataset.activeNow =
        ultimateActive ? "true" : "false";
    }

    summary.textContent =
      unlocked +
      " slot" +
      (unlocked > 1 ? "s" : "") +
      " standard" +
      (unlocked > 1 ? "s" : "") +
      " actif" +
      (unlocked > 1 ? "s" : "") +
      " au niveau " +
      level +
      ". Les 4 slots standards suivent les quatre premiers paliers ; le 5e déverrouille le slot Ultime (qui respecte aussi le niveau requis).";
  }

  function refreshCreatureLibraryOptions(
    preferredId = null
  ) {
    balancePanel?.refresh();
    combatTeamControls.refresh();
    refreshHumanSkillElementFiltersV1();
    const previous =
      preferredId ??
      selectedCreatureId ??
      creatureLibrarySelect.value;

    creatureLibrarySelect.textContent = "";
    createOption(
      creatureLibrarySelect,
      "",
      listedCreatureRecords().length === 0
        ? "Aucune créature enregistrée"
        : "Choisir une créature"
    );

    const groups = humanCreatureSelectorGroupsV1(
      listedCreatureRecords()
    );
    for (const group of groups) {
      const optgroup = document.createElement("optgroup");
      optgroup.label = group.label;
      optgroup.dataset.creatureElement = group.element ?? "none";
      for (const entry of group.entries) {
        const multiElement = entry.elements.length > 1
          ? " · " + entry.elements.map(
              (element) => humanSkillSelectorElementMetaV1(element).label
            ).join(" + ")
          : "";
        createOption(
          optgroup,
          entry.id,
          entry.name + multiElement + " · " + entry.id
        );
      }
      creatureLibrarySelect.append(optgroup);
    }

    if (
      previous &&
      configuredCreatures.has(previous)
    ) {
      creatureLibrarySelect.value = previous;
    }
    refreshHumanSkillElementFiltersV1();
  }

  function currentCreatureRecord() {
    const creatureId = selectedValue(
      root,
      "[data-creature-id]"
    );
    // Keep the original record while the author edits its identity.
    // Otherwise hidden visuals, stats and ability links disappear on rename.
    const previousRecord =
      selectedCreatureId === null
        ? null
        : configuredCreatures.get(
            selectedCreatureId
          ) ?? null;

    const rawFields = readCreatureFields(
      root,
      sockets,
      previousRecord?.draft ?? null
    );

    const statValues =
      statRegistry === null
        ? (
            previousRecord?.statValues ??
            null
          )
        : readHumanCreatureStatValuesV1(
            root,
            creatureId,
            statRegistry
          );

    const projectedStats =
      statRegistry !== null &&
      statValues !== null
        ? projectCaptureStatEffectsV1({
            registry: statRegistry,
            statValues
          })
        : null;

    const projectedMaxHp =
      projectedStats?.hasMaxHpProjection === true
        ? projectedStats.maxHp
        : (
            previousRecord?.draft?.combat
              ?.maxHp ?? 0
          );

    const rawFieldsWithHealth = {
      ...rawFields,
      combat: {
        ...(rawFields.combat ?? {}),
        maxHp: projectedMaxHp
      }
    };

    const draftPreview =
      buildHumanCreatureDraftV3(
        preserveUnrepresentedCreatureFieldsV1({
          fields: rawFieldsWithHealth,
          previousDraft:
            previousRecord?.draft ?? null,
          visibleElementIds: [
            ...root.querySelectorAll(
              "[data-element]"
            )
          ].map((input) => input.value),
          visibleResistanceKinds: [
            ...root.querySelectorAll(
              "[data-resistance]"
            )
          ].map(
            (input) =>
              "element:" +
              input.dataset.resistance
          ),
          activeSkillIds: [],
          evolutionRepresented: true
        })
      );

    const loadout = readLoadout(
      root,
      creatureId
    );
    const activeSkillIds = [
      ...new Set(
        loadout.slots
          .map((slot) => slot.skillId)
          .filter(Boolean)
      )
    ];

    if (progressionRules !== null) {
      validateHumanLoadoutProgressionV1({
        loadout,
        progressionRules,
        creatureLevel:
          draftPreview.level,
        skillDrafts: configuredSkills
      });
    }

    const fields =
      preserveUnrepresentedCreatureFieldsV1({
        fields: rawFieldsWithHealth,
        previousDraft:
          previousRecord?.draft ?? null,
        visibleElementIds: [
          ...root.querySelectorAll(
            "[data-element]"
          )
        ].map((input) => input.value),
        visibleResistanceKinds: [
          ...root.querySelectorAll(
            "[data-resistance]"
          )
        ].map(
          (input) =>
            "element:" +
            input.dataset.resistance
        ),
        activeSkillIds,
        evolutionRepresented: true
      });

    const draft =
      buildHumanCreatureDraftV3(fields);

    return Object.freeze({
      draft,
      loadout,
      statValues
    });
  }

  function persistCurrentCreature(intent) {
    const record = currentCreatureRecord();
    const saveIntent =
      intent === "update" &&
      selectedCreatureId !== null &&
      selectedCreatureId !== record.draft.id
        ? "rename"
        : intent;
    const saveMode =
      resolveCaptureCreatureSaveModeV1({
        intent: saveIntent,
        draftId: record.draft.id,
        selectedCreatureId,
        configuredCreatureIds: [
          ...configuredCreatures.keys()
        ]
      });

    if (saveMode.mode === "rename") {
      renameCaptureCreatureInLibraryV1({
        configuredCreatures,
        previousId: saveMode.previousId,
        record
      });
      for (const [skillId, draft] of configuredSkills) {
        const effects = draft.definition?.effects ?? [];
        if (!effects.some(e => e.kind === "summon_entity" && e.creatureId === saveMode.previousId)) continue;
        configuredSkills.set(skillId, {...draft, definition: {...draft.definition,
          effects: effects.map(e => e.creatureId === saveMode.previousId ? {...e, creatureId: record.draft.id} : e)}});
      }
      combatTeamControls.renameCreatureId(
        saveMode.previousId,
        record.draft.id
      );
    } else {
      configuredCreatures.set(
        record.draft.id,
        record
      );
    }
    if(saveMode.mode==="rename"){heroCreatureIds.delete(saveMode.previousId);nonRecruitableIds.delete(saveMode.previousId);heroAppearances.delete(saveMode.previousId);sideSeparateIds.delete(saveMode.previousId);aiAllyIds.delete(saveMode.previousId);}
    stageSideMirrorV1(record.draft.id);
    if(heroCheckbox()?.checked)heroCreatureIds.add(record.draft.id);
    else heroCreatureIds.delete(record.draft.id);
    stageRecruitableV1(record.draft.id);
    selectedCreatureId = record.draft.id;
    creatureDirty = false;
    one(
      root,
      "[data-creature-id]"
    ).readOnly = true;
    refreshCreatureLibraryOptions(
      record.draft.id
    );
    refreshEvolutionTargetOptions(
      record.draft.capture.evolution
        ?.targetId ?? null
    );
    syncLoadoutAvailability();
    updateCreatureLibraryState(
      saveMode.mode === "create"
        ? "Créature « " +
            record.draft.displayName +
            " » créée dans la bibliothèque active."
        : saveMode.mode === "rename"
          ? "Identifiant modifié : " + saveMode.previousId +
            " → " + record.draft.id + ". Aucune fiche doublonnée."
          : "Créature « " +
              record.draft.displayName +
              " » mise à jour.",
      "ok"
    );

    setStatus(
      root,
      saveMode.mode === "create"
        ? "Nouvelle créature « " +
            record.draft.displayName +
            " » enregistrée."
        : saveMode.mode === "rename"
          ? "Identifiant de « " + record.draft.displayName +
            " » changé sans doublon."
          : "Créature « " +
              record.draft.displayName +
              " » mise à jour.",
      "ok"
    );

    return record;
  }

  function loadCreatureRecord(creatureId) {
    // Programmatic creature/skill changes emit no input event.
    balancePanel?.refresh();
    const record =
      configuredCreatures.get(creatureId);
    if (!record) {
      throw new RangeError(
        "Créature inconnue : " + creatureId
      );
    }

    refreshLoadoutOptions();
    refreshEvolutionTargetOptions(
      record.draft.capture.evolution
        ?.targetId ?? null
    );
    writeCreatureRecordFields(
      root,
      record,
      sockets,
      statRegistry
    );
    syncLoadoutAvailability();
    if(heroCheckbox())heroCheckbox().checked=heroCreatureIds.has(creatureId);
    if(recruitableCheckbox())recruitableCheckbox().checked=!nonRecruitableIds.has(creatureId);
    if(aiAllyCheckbox())aiAllyCheckbox().checked=aiAllyIds.has(creatureId);
    syncAiNoteV1();
    syncAppearanceV1(creatureId);
    if(sideMirrorCheckbox())sideMirrorCheckbox().checked=!sideSeparateIds.has(creatureId);
    root.dispatchEvent(new Event("capture-visual-assets-changed"));
    selectedCreatureId = creatureId;
    creatureDirty = false;
    one(
      root,
      "[data-creature-id]"
    ).readOnly = true;
    creatureLibrarySelect.value = creatureId;
    combatTeamControls.refresh();
    refreshHumanSkillElementFiltersV1();
    updateCreatureLibraryState(
      "Modification de « " +
        record.draft.displayName +
        " ». Les changements sont enregistrés avec « Mettre à jour » ou au lancement du test.",
      "info"
    );
    setStatus(
      root,
      "Créature « " +
        record.draft.displayName +
        " » chargée pour modification.",
      "info"
    );

    return record;
  }

  function updateLibraryState(state) {
    selectedLegacyState = state;
    if (state === null) {
      libraryState.textContent =
        "Aucune capacité active chargée. Sélectionne une capacité existante ou crée-en une nouvelle.";
      libraryState.dataset.tone = "info";
      return;
    }

    libraryState.textContent = state.message;
    libraryState.dataset.tone =
      state.runtimeReady ? "ok" : "warning";
  }

  // One registry-backed filter owner handles all existing creature/skill
  // dropdowns, including team rosters and evolution candidates. Filtering
  // rebuilds actual options for Android; it never edits the chosen IDs.
  const referenceElementFilters=createCaptureReferenceElementFiltersV1({
    root,configuredSkills,configuredCreatures,
    elementMeta:humanSkillSelectorElementMetaV1,
    visualAssets:()=>EDITOR_VISUAL_ASSETS_BY_ROOT.get(root)??[],
    visualAssetElement:humanVisualAssetElementV1,listen
  });
  function refreshHumanSkillElementFiltersV1() {
    referenceElementFilters.refresh();
  }
  // The official catalog notifies this editor when sprite options change.
  listen(root,"capture-visual-assets-changed",refreshHumanSkillElementFiltersV1);
  // Refresh the existing owner only after new/replaced effect controls.
  listen(root,"click",(event)=>{
    if(event.target?.closest?.(
      "[data-skill-effect-add], [data-skill-channeling-effect-add], [data-skill-contact-hold-effect-add], [data-skill-new]"
    )) refreshHumanSkillElementFiltersV1();
  });
  listen(root,"change",(event)=>{
    if(event.target?.matches?.(
      "[data-skill-library-select], [data-skill-effect-kind]"
    )) refreshHumanSkillElementFiltersV1();
  });

  function refreshSkillLibraryOptions(
    preferredId = null
  ) {
    markerLibraryController.indexSkills();
    const previous =
      preferredId ?? librarySelect.value;

    librarySelect.textContent = "";
    createOption(
      librarySelect,
      "",
      "Sélectionner une capacité active"
    );

    const groups =
      humanSkillSelectorGroupsV1(
        humanConfiguredSkillLibraryEntriesV1(
          configuredSkills
        )
      );

    const duplicatedNames = humanSkillDuplicateNameIdsV1(
      groups.flatMap((group) => group.entries)
    );
    for (const group of groups) {
      const optgroup =
        document.createElement("optgroup");
      optgroup.label = group.label;

      for (const entry of group.entries) {
        const slotLabel =
          entry.loadoutSlot === "ultimate"
            ? " · Ultime"
            : "";

        createOption(
          optgroup,
          entry.id,
          entry.name +
            " · niv. " +
            entry.requiredLevel +
            slotLabel +
            (duplicatedNames.has(entry.id) ? " · " + entry.id : "")
        );
      }

      librarySelect.append(optgroup);
    }

    if (
      previous &&
      configuredSkills.has(previous)
    ) {
      librarySelect.value = previous;
    }
    refreshHumanSkillElementFiltersV1();
  }

  function refreshLoadoutOptions(preferredId = null) {
    // Programmatic creature/skill changes emit no input event.
    balancePanel?.refresh();
    const configured = [
      ...configuredSkills.values()
    ];
    const standardSkills =
      configured.filter(
        (draft) =>
          draft.definition.loadoutSlot !==
          "ultimate"
      );
    const ultimateSkills =
      configured.filter(
        (draft) =>
          draft.definition.loadoutSlot ===
          "ultimate"
      );
    const standardSlots = [
      ...root.querySelectorAll(
        '[data-loadout-slot-type="standard"]'
      )
    ];
    const ultimateSlot = one(
      root,
      '[data-loadout-slot-type="ultimate"]'
    );

    const populate = (
      select,
      drafts,
      emptyLabel
    ) => {
      const previous = select.value;
      select.textContent = "";
      createOption(
        select,
        "",
        emptyLabel
      );

      const groups =
        humanSkillSelectorGroupsV1(
          drafts.map((draft) => ({
            id: draft.id,
            name: draft.definition.name,
            element:
              draft.definition.element ?? null,
            requiredLevel:
              draft.requiredLevel
          }))
        );

      const duplicatedNames = humanSkillDuplicateNameIdsV1(
        groups.flatMap((group) => group.entries)
      );
      for (const group of groups) {
        const optgroup =
          document.createElement("optgroup");
        optgroup.label = group.label;

        for (const entry of group.entries) {
          createOption(
            optgroup,
            entry.id,
            entry.name +
              " · déblocage niv. " +
              entry.requiredLevel +
              (duplicatedNames.has(entry.id) ? " · " + entry.id : "")
          );
        }

        select.append(optgroup);
      }

      if (
        previous &&
        drafts.some(
          (draft) =>
            draft.id === previous
        )
      ) {
        select.value = previous;
      }
    };

    for (const select of standardSlots) {
      populate(
        select,
        standardSkills,
        "Vide"
      );
    }
    populate(
      ultimateSlot,
      ultimateSkills,
      "Aucune ultime"
    );

    if (
      preferredId &&
      configuredSkills.has(preferredId) &&
      ![
        ...standardSlots,
        ultimateSlot
      ].some(
        (select) =>
          select.value === preferredId
      )
    ) {
      const draft =
        configuredSkills.get(preferredId);

      if (
        draft.definition.loadoutSlot ===
        "ultimate"
      ) {
        if (
          ultimateSlot.value === "" &&
          ultimateSlot.disabled !== true
        ) {
          ultimateSlot.value =
            preferredId;
        }
      } else {
        const empty =
          standardSlots.find(
            (select) =>
              select.value === "" &&
              select.disabled !== true
          );
        if (empty) {
          empty.value = preferredId;
        }
      }
    }

    syncLoadoutAvailability();
    refreshHumanSkillElementFiltersV1();
  }

  function persistCurrentSkill(intent) {
    if (
      selectedLegacyState !== null &&
      !selectedLegacyState.runtimeReady
    ) {
      throw new Error(
        "Cette capacité historique nécessite StatusEffectV1 avant de pouvoir être enregistrée comme équivalent runtime complet."
      );
    }

    const draft = buildHumanSkillDraftV1(
      readSkillFields(root)
    );

    const saveMode = resolveCaptureSkillSaveModeV1({
      intent,
      draftId: draft.id,
      configuredSkillIds: [...configuredSkills.keys()]
    });

    const loadoutBefore = [
      ...root.querySelectorAll(
        "[data-loadout-slot]"
      )
    ].map((select) => select.value);

    configuredSkills.set(draft.id, draft);
    newSkillDraftMode=false;
    refreshSkillLibraryOptions(draft.id);

    if (saveMode.mode === "create") {
      refreshLoadoutOptions(draft.id);
    } else {
      refreshLoadoutOptions();
    }

    writeSkillDraftFields(
      root,
      draft,
      statRegistry
    );
    librarySelect.value = draft.id;
    one(
      root,
      "[data-skill-id]"
    ).readOnly = true;
    selectedLegacyState = null;
    updateLibraryState({
      runtimeReady: true,
      message:
        "Capacité active « " +
        draft.definition.name +
        " » sauvegardée dans la bibliothèque active."
    });

    const loadoutAfter = [
      ...root.querySelectorAll(
        "[data-loadout-slot]"
      )
    ].map((select) => select.value);

    if (
      loadoutAfter.some(
        (value, index) =>
          value !== loadoutBefore[index]
      )
    ) {
      creatureDirty = true;
    }

    setStatus(
      root,
      saveMode.mode === "create"
        ? "Nouvelle capacité « " +
            draft.definition.name +
            " » créée dans la bibliothèque active."
        : "Capacité « " +
            draft.definition.name +
            " » mise à jour dans la bibliothèque active.",
      "ok"
    );

    return draft;
  }

  refreshSkillLibraryOptions();

  listen(creatureLibrarySelect, "change", () => {
    const creatureId =
      creatureLibrarySelect.value;
    if (!creatureId) {
      return;
    }

    try {
      loadCreatureRecord(creatureId);
    } catch (error) {
      setStatus(
        root,
        error.message,
        "error"
      );
    }
  });

  listen(one(root, "[data-creature-edit-id]"), "click", () => {
    const idInput = one(root, "[data-creature-id]");
    idInput.readOnly = false;
    idInput.focus?.();
    idInput.select?.();
    updateCreatureLibraryState(
      "Modifie l'identifiant puis clique sur « Mettre à jour ». " +
        "La fiche et ses liens seront déplacés sans doublon.",
      "info"
    );
  });

  const newHeroButton=root.querySelector("[data-creature-new-hero]");
  if(newHeroButton&&universeDatabase!==null){
    newHeroButton.hidden=false;
    newHeroButton.addEventListener("click",()=>{
      newCreatureButton.click();
      const hero=heroCheckbox();
      if(hero){hero.checked=true;hero.dispatchEvent(new Event("change",{bubbles:true}));}
    });
  }
  listen(newCreatureButton, "click", () => {
    const nextId =
      nextCaptureCreatureDraftIdV1({
        configuredCreatureIds: [
          ...configuredCreatures.keys()
        ]
      });

    selectedCreatureId = null;
    creatureLibrarySelect.value = "";
    prepareNewCreatureDraftFields(
      root,
      nextId,
      sockets,
      statRegistry
    );
    refreshEvolutionTargetOptions();
    syncLoadoutAvailability();
    one(
      root,
      "[data-creature-id]"
    ).readOnly = false;
    creatureDirty = true;
    updateCreatureLibraryState(
      "Nouvelle créature prête. Configure-la puis utilise « Enregistrer comme nouvelle ».",
      "info"
    );
    setStatus(
      root,
      "Nouveau brouillon créature prêt.",
      "info"
    );
    one(
      root,
      "[data-creature-name]"
    ).focus?.();
  });

  listen(createCreatureButton, "click", () => {
    try {
      persistCurrentCreature("create");
    } catch (error) {
      setStatus(
        root,
        error.message,
        "error"
      );
    }
  });

  listen(updateCreatureButton, "click", () => {
    try {
      persistCurrentCreature("update");
    } catch (error) {
      setStatus(
        root,
        error.message,
        "error"
      );
    }
  });

  listen(librarySelect, "change", () => {
    const abilityId = librarySelect.value;
    if (abilityId) newSkillDraftMode=false;

    if (!abilityId) {
      updateLibraryState(null);
      return;
    }

    const draft =
      configuredSkills.get(abilityId);
    if (!draft) {
      setStatus(
        root,
        "Capacité active inconnue : " +
          abilityId,
        "error"
      );
      return;
    }

    writeSkillDraftFields(
      root,
      draft,
      statRegistry
    );
    selectedLegacyState = null;
    one(
      root,
      "[data-skill-id]"
    ).readOnly = true;

    updateLibraryState({
      runtimeReady: true,
      message:
        "Capacité active « " +
        draft.definition.name +
        " » chargée depuis la bibliothèque active."
    });

    setStatus(
      root,
      "Capacité « " +
        draft.definition.name +
        " » chargée pour modification.",
      "info"
    );
  });

  listen(newSkillButton, "click", () => {
    newSkillDraftMode=true;
    const nextId = nextCaptureSkillDraftIdV1({
      configuredSkillIds: [...configuredSkills.keys()]
    });

    librarySelect.value = "";
    updateLibraryState(null);
    prepareNewSkillDraftFields(
      root,
      nextId,
      statRegistry
    );
    skillIdInput.readOnly = true;
    skillIdInput.value=suggestCaptureSkillDraftIdFromNameV1({
      name:skillNameInput.value,configuredSkillIds:[...configuredSkills.keys()]
    });
    selectedLegacyState = null;

    setStatus(
      root,
      "Nouvelle capacité prête : configure-la puis utilise « Enregistrer comme nouvelle ».",
      "info"
    );

    one(root, "[data-skill-name]").focus?.();
  });

  listen(createSkillButton, "click", () => {
    try {
      persistCurrentSkill("create");
    } catch (error) {
      setStatus(
        root,
        error.message,
        "error"
      );
    }
  });

  listen(updateSkillButton, "click", () => {
    try {
      persistCurrentSkill("update");
    } catch (error) {
      setStatus(
        root,
        error.message,
        "error"
      );
    }
  });

  listen(
    skillActivationEnabled,
    "change",
    () => {
      skillActivationConfig.hidden =
        !skillActivationEnabled.checked;

      if (
        skillActivationEnabled.checked &&
        skillActivationConditionsHost.children
          .length === 0
      ) {
        appendHumanSkillActivationConditionV1(
          root
        );
      }
    }
  );

  listen(
    skillActivationAddButton,
    "click",
    () => {
      if (!skillActivationEnabled.checked) {
        skillActivationEnabled.checked = true;
        skillActivationConfig.hidden = false;
      }
      appendHumanSkillActivationConditionV1(
        root
      );
    }
  );

  listen(
    skillActivationConditionsHost,
    "change",
    (event) => {
      const row =
        event.target?.closest?.(
          "[data-skill-activation-condition]"
        );
      if (!row) {
        return;
      }

      if (
        event.target.matches(
          "[data-skill-activation-condition-type]"
        )
      ) {
        syncHumanSkillActivationConditionRowV1(
          row
        );
      }
    }
  );

  listen(
    skillActivationConditionsHost,
    "click",
    (event) => {
      const remove =
        event.target?.closest?.(
          "[data-skill-activation-remove]"
        );
      if (!remove) {
        return;
      }

      const row = remove.closest(
        "[data-skill-activation-condition]"
      );
      row?.remove();

      if (
        skillActivationConditionsHost.children
          .length === 0
      ) {
        skillActivationEnabled.checked = false;
        skillActivationConfig.hidden = true;
      }
    }
  );

  function autoConfigureStandaloneWallV1() {
    const rows=[...skillEffectsHost.querySelectorAll("[data-skill-effect-row]")];
    const onlyWall=rows.length===1 &&
      rows[0].querySelector("[data-skill-effect-kind]")?.value==="summon_entity";
    const otherMechanics=chargedEnabled?.checked||chargedEffectsEnabled?.checked||
      contactHoldEnabled.checked;
    if(!onlyWall||otherMechanics){
      setStatus(root,
        "Invocation ajoutée. Cette capacité comporte d'autres effets ou mécaniques : vérifie la forme et les cibles dans les réglages avancés.",
        "warn");
      return false;
    }
    // A standalone wall is a defensive self-cast, never a melee strike.
    // SkillEffect still owns the summoned entity, and targetRelations are
    // inferred by the existing author exporter (no duplicate authority).
    one(root,"[data-skill-category]").value="defensive";
    one(root,"[data-skill-form]").value="self";
    one(root,"[data-skill-approach]").value="none";
    one(root,"[data-skill-travel-time]").value="0";
    rows[0].querySelector("[data-skill-effect-scope]").value="self";
    for(const box of root.querySelectorAll("[data-skill-location-scope]"))
      box.checked=box.value==="active";
    beamStageLayout.sync();
    updateBurrowStageVisibilityV1(root);
    if(rows[0].querySelector("[data-skill-summon-type]")?.value==="creature"){
      setStatus(root,"Invocation configurée : Protection · Sur soi · Aucun déplacement.","ok");
      return true;
    }
    setStatus(root,
      "Mur configuré automatiquement : Protection · Sur soi · Aucun déplacement. Choisis la statistique, le coefficient de PV et le sprite. Pour qu'il apparaisse, la créature doit avoir des points dans cette statistique.",
      "ok");
    return true;
  }
  listen(skillEffectAddButton, "click", () => {
    const choice = effectChooser;
    if (choice.value.startsWith("effect:")) {
      const effectKind = choice.value.slice(7);
      if (!SKILL_EFFECT_V1_KINDS.includes(effectKind)) return;
      // Channeling has one owner for tick damage; never add initial hits.
      const onChannel=channelingEnabled.checked;
      if(onChannel && !["damage","heal","apply_status","apply_marker"].includes(effectKind)){
        choice.value="standard";
        setStatus(root,"Une canalisation accepte uniquement dégâts, soins, statuts et marqueurs par pulsation. Aucun autre effet ajouté.","warn");
        return;
      }
      if(chargedEnabled.checked && ["damage","life_steal"].includes(effectKind)){
        choice.value="standard";
        setStatus(root,"L'attaque chargée gère déjà ses dégâts ; aucun effet de dégâts supplémentaire ajouté.","warn");
        return;
      }
      const row = appendHumanSkillEffectV1(root, {kind:effectKind}, statRegistry, null,
        onChannel ? "[data-skill-channeling-effects-host]" : "[data-skill-effects-host]");
      syncGuidedEffectPanelsV1(onChannel ? "channeling" : "standard");
      row.querySelector("[data-skill-effect-kind]")?.dispatchEvent(
        new Event("change", {bubbles:true}));
      choice.value="standard";
      guideEffectV1("Effet ajouté : "+tacticalEffectKindLabelV1(effectKind)+
        ". Ses réglages sont dans la nouvelle ligne ci-dessous.");
      row.scrollIntoView?.({block:"nearest"});
      row.querySelector("[data-skill-effect-kind]")?.focus?.();
      return;
    }
    if(["charged","charged-effects","mine","wall","summon-creature"].includes(choice.value) &&
       (channelingEnabled.checked ||
        (contactHoldEnabled.checked && ["charged","charged-effects"].includes(choice.value)))){
      choice.value="standard";
      setStatus(root,"Mécanique incompatible avec la canalisation ou le maintien au contact déjà actif. Aucun réglage effacé.","warn");
      return;
    }
    if (choice.value==="channeling" || choice.value==="contact-hold") {
      const selected=choice.value;
      syncGuidedEffectPanelsV1(selected);
      guideEffectV1(selected==="channeling"
        ? "Canalisation : active la case du panneau ouvert, puis règle les pulsations."
        : "Maintien au contact : active la case du panneau ouvert, puis règle les effets répétés.");
      return;
    }
    if(choice.value==="mine"){
      // Only ONE native scheduled_effect record. Its optional visualCue
      // projects an arena warning from Combat State; no duplicate timer.
      appendHumanSkillEffectV1(root,{
        kind:"scheduled_effect",targetScope:"target",visualCue:"ground_mine",
        trigger:{type:"after_ms",delayMs:3000},
        effects:[{kind:"damage",targetScope:"target",amount:20,channel:"ice"}]
      },statRegistry);
      choice.value="standard";
      guideEffectV1("Mine ajoutée : configure son délai et ses dégâts dans la ligne.");
      one(root,"[data-skill-category]").value="offensive";
      one(root,"[data-skill-form]").value="area";
      one(root,"[data-skill-approach]").value="none";
      beamStageLayout.sync();
      setStatus(root,"Mine créée : règle le délai, les dégâts, le sprite et le son d’impact ; le cercle suit la position de pose au sol.","ok");
      return;
    }
    if (choice.value === "echo") {
      const enabled=one(root,"[data-skill-echo-enabled]");
      if(!enabled.checked){
        enabled.checked=true;
        enabled.dispatchEvent(new Event("change",{bubbles:true}));
      }
      syncGuidedEffectPanelsV1("echo");
      guideEffectV1("Copie de compétence reçue : exclus les ultimes et les mécaniques incompatibles, conserve nom, icône, sprites et effets natifs. Seuls les dégâts deviennent Ombre.");
      return;
    }
    if (choice.value === "decoy") {
      // One standard apply_status(decoy) owner, presented as a first-class
      // effect choice. The fields still serialize into that same native list.
      const enabled=one(root,"[data-skill-decoy-enabled]");
      if(!enabled.checked){
        enabled.checked=true;
        enabled.dispatchEvent(new Event("change",{bubbles:true}));
      }
      syncGuidedEffectPanelsV1("decoy");
      guideEffectV1("Leurres ajoutés : règle nombre, durée, riposte et espacement. La permutation initiale est immédiate.");
      return;
    }
    if (choice.value === "stampede") {
      if(channelingEnabled.checked||chargedEnabled.checked||chargedEffectsEnabled.checked||
         contactHoldEnabled.checked){
        choice.value="standard";
        setStatus(root,"Charge de troupeau incompatible avec une autre mécanique de charge, canalisation ou maintien. Aucun effet effacé.","warn");
        return;
      }
      const authored=readHumanSkillEffectsV1(root);
      if(authored.length && !(authored.length===1 &&
          authored[0].kind==="damage" && authored[0].targetScope==="target")){
        choice.value="standard";
        setStatus(root,"La charge de troupeau nécessite un seul effet Dégâts sur la cible. Ajuste les effets existants avant de l'activer.","warn");
        return;
      }
      if(!authored.length)appendHumanSkillEffectV1(root,{
        kind:"damage",targetScope:"target",amount:40,
        channel:one(root,"[data-skill-element]").value||"shadow"
      },statRegistry);
      one(root,"[data-skill-category]").value="offensive";
      one(root,"[data-skill-form]").value="projectile";
      one(root,"[data-skill-approach]").value="none";
      one(root,"[data-skill-trajectory-mode]").value="stampede";
      beamStageLayout.sync();
      syncGuidedEffectPanelsV1("stampede");
      syncSkillIllusionHerdControlsV1(root);
      guideEffectV1("Charge de troupeau : les vagues, créatures et pauses se règlent dans le panneau. Les dégâts sont dans l'unique ligne Dégâts.");
      return;
    }
    if (choice.value === "summon-creature") {
      const first=summonCreatureChoicesV1()[0];
      if(!first){setStatus(root,"Crée d'abord la créature à invoquer.","warn");return;}
      appendHumanSkillEffectV1(root,{kind:"summon_entity",targetScope:"self",
        entityKind:"creature",creatureId:first.id,count:1},statRegistry);
      choice.value="standard";
      guideEffectV1("Invocation ajoutée : choisis la créature, combien et la durée dans la ligne « Invoquer ».");
      autoConfigureStandaloneWallV1();
      return;
    }
    if (choice.value === "wall") {
      appendHumanSkillEffectV1(root,{
        kind:"summon_entity",targetScope:"self",entityKind:"barrier",
        statId:"glace",hpPerStatPoint:1,
        interceptKinds:["projectile","beam","contact"],
        visualScale:1,offsetForwardPx:0,offsetUpPx:0
      },statRegistry);
      choice.value="standard";
      guideEffectV1("Mur ajouté : configure les PV, le placement et le sprite dans la ligne d'invocation.");
      autoConfigureStandaloneWallV1();
      return;
    }
    if (choice.value === "charged-effects") {
      chargedEffectsEnabled.checked=true;
      one(root,"[data-skill-charged-effects-config]").hidden=false;
      chargedEnabled.checked=false;
      one(root,"[data-skill-charged-config]").hidden=true;
      syncGuidedEffectPanelsV1("charged-effects");
      guideEffectV1("Charge d'effets : paramètres ouverts ci-dessous.");
      setStatus(root,"Charge d'effets activée : ajoute un soin ou un statut numérique puis règle la puissance par activation.","ok");
      return;
    }
    if (choice.value === "charged") {
      // One author control, one chargedAttack contract: never insert a
      // second normal damage effect alongside the projectile's base damage.
      const hasOtherDamage = [...skillEffectsHost.querySelectorAll("[data-skill-effect-kind]")]
        .some(select => ["damage", "life_steal"].includes(select.value));
      if (hasOtherDamage) {
        setStatus(root,
          "Retire d'abord l'effet Dégâts ou Drain de vie classique : Attaque chargée possède déjà ses dégâts de base.",
          "warn");
        return;
      }
      one(root,"[data-skill-form]").value = "projectile";
      one(root,"[data-skill-trajectory-mode]").value = "linear";
      beamStageLayout.sync();
      chargedEnabled.checked = true;
      chargedEffectsEnabled.checked=false;
      one(root,"[data-skill-charged-effects-config]").hidden=true;
      one(root,"[data-skill-charged-config]").hidden = false;
      syncGuidedEffectPanelsV1("charged");
      guideEffectV1("Attaque chargée : paramètres ouverts ci-dessous.");
      setStatus(root,"Attaque chargée ajoutée : règle les dégâts, charges et taille ici, puis choisis tes sprites Cast et Projectile.", "ok");
      return;
    }
    const row=appendHumanSkillEffectV1(root, null, statRegistry);
    syncGuidedEffectPanelsV1("standard");
    guideEffectV1("Dégâts ajoutés : configure la valeur et le canal dans la nouvelle ligne.");
    row.scrollIntoView?.({block:"nearest"});
  });
  listen(effectChooser, "change", () => {
    // A selected mechanism is an editing view, not a second saved definition.
    if(effectChooser.value==="standard"){
      syncGuidedEffectPanelsV1("standard");
      guideEffectV1("Effets immédiats : édite les lignes ci-dessous. Les mécaniques restent intactes.");
    } else {
      skillEffectAddButton.click();
    }
  });
  function prepareIceSpikeChannelV1({preset=false}={}) {
    if(chargedEnabled.checked||chargedEffectsEnabled.checked||contactHoldEnabled.checked){
      setStatus(root,"Pics de glace canalisés : désactive d'abord Charge ou Maintien au contact. Les données actuelles sont conservées.","warn");
      return false;
    }
    // One native owner for damage: migrate only compatible immediate effects
    // into the existing channeling.effects list, never copy or merge silently.
    const immediate=readHumanSkillEffectsV1(root);
    const pulse=readHumanSkillEffectsV1(root,"[data-skill-channeling-effects-host]");
    const allowed=immediate.every(e=>["damage","heal","apply_status","apply_marker"].includes(e.kind)
      && ["target","self"].includes(e.targetScope));
    if(!allowed || (immediate.length&&pulse.length)){
      setStatus(root,"Canalisation : plusieurs effets différents sont déjà configurés. Ajuste les lignes existantes avant de continuer ; aucune donnée n'a été écrasée.","warn");
      return false;
    }
    if(immediate.length){
      renderHumanSkillEffectsV1(root,immediate,statRegistry,{},"[data-skill-channeling-effects-host]");
      renderHumanSkillEffectsV1(root,[],statRegistry);
    }else if(preset&&!pulse.length){
      renderHumanSkillEffectsV1(root,[{kind:"damage",targetScope:"target",amount:12,channel:"ice"}],
        statRegistry,{},"[data-skill-channeling-effects-host]");
    }
    if(preset && !channelingEnabled.checked){
      for(const [selector,value] of [
        ["[data-skill-channeling-interval]",1000],
        ["[data-skill-channeling-duration]",5000],
        ["[data-skill-channeling-max-ticks]",4],
        ["[data-skill-channeling-energy]",3]
      ]) one(root,selector).value=String(value);
    }
    channelingEnabled.checked=true;
    channelingConfig.hidden=false;
    syncGuidedEffectPanelsV1("channeling");
    one(root,"[data-skill-channeling-section]").open=true;
    one(root,"[data-skill-category]").value="offensive";
    one(root,"[data-skill-form]").value="area";
    one(root,"[data-skill-approach]").value="none";
    one(root,"[data-skill-travel-time]").value="0";
    if(preset){
      one(root,"[data-skill-element]").value="ice";
      one(root,"[data-skill-trajectory-mode]").value="under_target";
      one(root,"[data-skill-projectile-power]").value="0";
    }
    beamStageLayout.sync();
    return true;
  }
  listen(channelIcePreset,"click",()=>{
    if(!prepareIceSpikeChannelV1({preset:true}))return;
    setStatus(root,"Pics de glace canalisés prêts : choisis le sprite montant dans Effets visuels → Personnaliser les animations → Trajet. Le son Impact se rejouera à chaque pulsation. Enregistre puis teste.","ok");
  });
  listen(channelIceSpriteJump,"click",()=>{
    const personalization=one(root,"[data-skill-fx-advanced]");
    const visualCard=personalization.closest(".card");
    // Use the existing disclosure owner's real toggle (and its ARIA
    // state), not a second independent visibility flag for this card.
    if(visualCard?.dataset.collapsed==="true")
      visualCard.querySelector(".card-title")?.click();
    personalization.open=true;
    const sprite=one(root,"[data-skill-travel-fx]");
    sprite.scrollIntoView?.({block:"center",behavior:"smooth"});
    sprite.focus?.();
  });
  listen(one(root,"[data-skill-form]"),"change",()=>{
    if(!channelingEnabled.checked || one(root,"[data-skill-form]").value!=="projectile")return;
    const rising=one(root,"[data-skill-trajectory-mode]").value==="under_target";
    one(root,"[data-skill-form]").value=rising?"area":"beam";
    beamStageLayout.sync();
    setStatus(root,rising
      ?"La canalisation de pics au sol utilise la forme Zone : « Sous la cible » règle le sprite, pas un projectile physique."
      :"Un projectile physique ne peut pas être canalisé : utilise Rayon ou Zone pour les effets répétés.","warn");
  });
  listen(channelingEnabled,"change",()=>{
    channelingConfig.hidden=!channelingEnabled.checked;
    if(channelingEnabled.checked)syncGuidedEffectPanelsV1("channeling");
    if(channelingEnabled.checked){
      if(chargedEnabled.checked||chargedEffectsEnabled.checked||contactHoldEnabled.checked){
        channelingEnabled.checked=false;channelingConfig.hidden=true;
        setStatus(root,"La canalisation ne se combine pas avec charge ou maintien au contact. Désactive d’abord cette mécanique.","warn");
        return;
      }
      // The initial skill cannot apply a second duplicate effect; move only
      // native allowed tick effects to the existing nested channel owner.
      const immediate=readHumanSkillEffectsV1(root);
      if(immediate.length){
        const allowed=immediate.every(e=>["damage","heal","apply_status","apply_marker"].includes(e.kind)
          && ["target","self"].includes(e.targetScope));
        if(allowed){
          renderHumanSkillEffectsV1(root,immediate,statRegistry,{},"[data-skill-channeling-effects-host]");
          renderHumanSkillEffectsV1(root,[],statRegistry);
        }else{
          channelingEnabled.checked=false;channelingConfig.hidden=true;
          setStatus(root,"La canalisation ne peut pas conserver simultanément les effets initiaux. Retire les zones ou programmations avant de l'activer.","warn");
          return;
        }
      }
      one(root,"[data-skill-form]").value="beam";
      one(root,"[data-skill-approach]").value="none";
      one(root,"[data-skill-travel-time]").value="0";
      beamStageLayout.sync();
    }
  });
  listen(channelEffectAdd,"click",()=>appendHumanSkillEffectV1(root,null,statRegistry,null,
    "[data-skill-channeling-effects-host]"));
  listen(contactHoldEnabled, "change", () => {
    if(contactHoldEnabled.checked&&channelingEnabled.checked){
      contactHoldEnabled.checked=false;
      setStatus(root,"Désactive la canalisation avant le maintien au contact.","warn");
    }
    contactHoldSettings.hidden = !contactHoldEnabled.checked;
    if(contactHoldEnabled.checked)syncGuidedEffectPanelsV1("contact-hold");
  });
  listen(contactHoldEffectAddButton, "click", () => {
    appendHumanSkillEffectV1(root, null, statRegistry, null,
      "[data-skill-contact-hold-effects-host]");
  });
  // The same tactical row owner handles both lists, but each host is a
  // separate explicit source. A repeated effect cannot silently become an
  // immediate impact effect (or vice versa).
  for (const effectsHost of [skillEffectsHost, contactHoldEffectsHost, channelEffectsHost]) {
    listen(effectsHost, "change", event => {
      const row = event.target?.closest?.("[data-skill-effect-row]");
      if (!row) return;
      if (event.target.matches("[data-skill-effect-kind]") && event.target.value === "summon_entity") {
        row.querySelector("[data-skill-effect-scope]").value="self";
        if(effectsHost===skillEffectsHost)autoConfigureStandaloneWallV1();
      }
      if (event.target.matches("[data-skill-effect-kind]") && event.target.value === "ally_reserve_relay") {
        one(root,"[data-skill-form]").value="self";
        one(root,"[data-skill-approach]").value="none";
        for(const input of root.querySelectorAll("[data-skill-location-scope]"))
          input.checked=input.value==="reserve";
      }
      if (event.target.matches("[data-skill-effect-kind]") && event.target.value === "force_reserve_switch") {
        // Author-only convenience: an enemy bench target must never be an
        // active target. These are the existing canonical location controls.
        for (const input of root.querySelectorAll("[data-skill-location-scope]"))
          input.checked = input.value === "reserve";
      }
      if (event.target.matches(
        "[data-skill-effect-kind], " +
        "[data-skill-status-kind], " +
        "[data-skill-status-stacking], " +
        "[data-stack-threshold-enabled], " +
        "[data-skill-status-intangible], " +
        "[data-skill-status-visual-mode], " +
        "[data-skill-zone-effect-kind], " +
        "[data-skill-zone-status-kind], " +
        "[data-skill-zone-status-stacking], " +
        "[data-skill-zone-status-behavior]"
      )) syncHumanSkillEffectRowV1(row);
    });
    listen(effectsHost, "click", event => {
      const remove = event.target?.closest?.("[data-skill-effect-remove]");
      if (remove) remove.closest("[data-skill-effect-row]")?.remove();
    });
  }

  const creatureOwnedSelectors = [
    '[data-editor-panel="creature"] input',
    '[data-editor-panel="creature"] select',
    '[data-editor-panel="creature"] textarea'
  ].join(", ");

  for (
    const field of root.querySelectorAll(
      creatureOwnedSelectors
    )
  ) {
    if (
      field === creatureLibrarySelect ||
      field === newCreatureButton ||
      field === createCreatureButton ||
      field === updateCreatureButton ||
      field.closest(
        "[data-global-editor-control]"
      )
    ) {
      continue;
    }

    listen(field, "input", () => {
      creatureDirty = true;
    });
    listen(field, "change", () => {
      creatureDirty = true;
    });
  }

  listen(
    one(
      root,
      "[data-evolution-enabled]"
    ),
    "change",
    () => {
      syncEvolutionControlsV1(root);
      creatureDirty = true;
    }
  );

  listen(
    one(
      root,
      "[data-creature-level]"
    ),
    "change",
    () => {
      refreshLoadoutOptions();
      syncLoadoutAvailability();
    }
  );

  listen(
    one(
      root,
      ".loadout-grid"
    ),
    "change",
    (event) => {
      if (
        event.target?.matches?.(
          "[data-loadout-slot]"
        )
      ) {
        syncLoadoutAvailability();
      }
    }
  );

  listen(
    one(
      root,
      "[data-stat-values-host]"
    ),
    "input",
    (event) => {
      if (
        event.target?.matches?.(
          "[data-stat-value]"
        )
      ) {
        // Show the registry cap immediately (the contract enforces it too).
        const cap=Number(event.target.max);
        if(event.target.max!==""&&Number.isFinite(cap)&&Number(event.target.value)>cap)
          event.target.value=String(cap);
        creatureDirty = true;
        refreshSpeciesStatBudget(root, statRegistry);

        const definition =
          statRegistry?.stats.find(
            (entry) =>
              entry.id ===
              event.target.dataset.statValue
          ) ?? null;
        const meta =
          event.target
            .closest(".stat-value-card")
            ?.querySelector("small");

        if (definition !== null && meta) {
          meta.textContent =
            humanStatEffectSummaryV1({
              definition,
              value: event.target.value
            });
        }
      }
    }
  );

  // Stat registry edits (name, icon, per-point effects, cap) are taken into
  // account as soon as a field is left: no hidden step before « Enregistrer
  // le catalogue ». The explicit button stays for authors used to it, and
  // the catalogue save applies any edit still pending (22 December 2026).
  function humanStatRegistryRowsDifferV1() {
    if (statRegistry === null) return false;
    try {
      return JSON.stringify(readHumanStatRegistryV1(root)) !==
        JSON.stringify(normalizeCaptureStatRegistryV1(statRegistry));
    } catch {
      return true;
    }
  }
  function applyHumanStatRegistryEditsV1({ rerender = true } = {}) {
    if (statRegistry === null) {
      throw new Error(
        "Registre de stats non chargé"
      );
    }
    const creatureId = selectedValue(
      root,
      "[data-creature-id]"
    );
    const valuesBefore =
      readHumanCreatureStatValuesV1(
        root,
        creatureId,
        statRegistry
      );
    statRegistry =
      readHumanStatRegistryV1(root);
    if (rerender) {
      renderHumanStatRegistryV1(
        root,
        statRegistry
      );
    }
    contextualHelp.sync();
    renderHumanStatValuesV1(
      root,
      statRegistry,
      valuesBefore
    );
    refreshHumanSkillEffectStatOptionsV1(
      root,
      statRegistry
    );
    balancePanel?.refresh();
    return statRegistry;
  }
  const statRegistryPendingNote = "Système de stats mis à jour. " +
    (universeDatabase
      ? "Appuie sur « Enregistrer le catalogue de cet univers » pour le garder."
      : "Exporte ou enregistre le catalogue pour le garder.");

  listen(
    statRegistryApplyButton,
    "click",
    () => {
      try {
        syncCustomStatIdentifier();
        applyHumanStatRegistryEditsV1();
        setStatus(root, statRegistryPendingNote, "ok");
      } catch (error) {
        setStatus(
          root,
          error.message,
          "error"
        );
      }
    }
  );
  listen(
    one(root, "[data-stat-registry-host]"),
    "change",
    () => {
      try {
        if (!humanStatRegistryRowsDifferV1()) return;
        // Keep the rows the author is editing: only the derived views
        // (value cards, icons, stat lists, balance) are refreshed.
        applyHumanStatRegistryEditsV1({ rerender: false });
        refreshHumanStatValueIconsV1(root);
        setStatus(root, statRegistryPendingNote, "ok");
      } catch (error) {
        setStatus(
          root,
          "Stat non prise en compte : " + error.message,
          "error"
        );
      }
    }
  );

  // User types a French stat name; its private stable ID is automatic.
  function syncCustomStatIdentifier() {
    const label = one(root, "[data-stat-custom-label]").value.trim();
    one(root, "[data-stat-custom-id]").value = label
      ? captureEditorGeneratedStatIdV1(label, statRegistry?.stats ?? [])
      : "";
    refreshHumanElementChannelSelectsV1(root, statRegistry);
  }
  listen(one(root, "[data-stat-custom-label]"), "input", syncCustomStatIdentifier);

  listen(
    statCustomAddButton,
    "click",
    () => {
      try {
        if (statRegistry === null) {
          throw new Error(
            "Registre de stats non chargé"
          );
        }

        const creatureId = selectedValue(
          root,
          "[data-creature-id]"
        );
        const valuesBefore =
          readHumanCreatureStatValuesV1(
            root,
            creatureId,
            statRegistry
          );
        const editedRegistry =
          readHumanStatRegistryV1(root);

        statRegistry =
          addHumanCustomStatDefinitionV1({
            registry: editedRegistry,
            definition: {
              id: selectedValue(
                root,
                "[data-stat-custom-id]"
              ),
              label: selectedValue(
                root,
                "[data-stat-custom-label]"
              ),
              ...readHumanStatIconFieldsV1(root,"data-stat-custom-"),
              damageChannel:
                optionalText(
                  selectedValue(
                    root,
                    "[data-stat-custom-damage-channel]"
                  )
                ),
              resistanceChannel:
                optionalText(
                  selectedValue(
                    root,
                    "[data-stat-custom-resistance-channel]"
                  )
                ),
              damagePctPerPoint:
                numericValue(
                  root,
                  "[data-stat-custom-damage-pct-per-point]"
                ),
              resistancePctPerPoint:
                numericValue(
                  root,
                  "[data-stat-custom-resistance-pct-per-point]"
                )
,
              chargeTimeReductionPctPerPoint:
                numericValue(
                  root,
                  "[data-stat-custom-charge-pct-per-point]"
                ),
              ...(root.querySelector("[data-stat-custom-cooldown-pct-per-point]")
                ? {cooldownReductionPctPerPoint:numericValue(root,"[data-stat-custom-cooldown-pct-per-point]")}
                : {}),
              ...readHumanStatExtraEffectsV1(root,"data-stat-custom-"),
              damageReductionPctPerPoint:
                numericValue(
                  root,
                  "[data-stat-custom-damage-reduction-pct-per-point]"
                ),
              maxHpPerPoint:
                numericValue(
                  root,
                  "[data-stat-custom-max-hp-per-point]"
                )
            }
          });

        renderHumanStatRegistryV1(
          root,
          statRegistry
        );
        contextualHelp.sync();
        renderHumanStatValuesV1(
          root,
          statRegistry,
          valuesBefore
        );
        refreshHumanSkillEffectStatOptionsV1(
          root,
          statRegistry
        );

        one(
          root,
          "[data-stat-custom-id]"
        ).value = "";
        one(
          root,
          "[data-stat-custom-label]"
        ).value = "";
        for(const selector of ["[data-stat-custom-icon]","[data-stat-custom-icon-asset]"]){
          const field=root.querySelector(selector);
          if(field)field.value="";
        }

        setStatus(
          root,
          "Stat personnalisée ajoutée au registre de la session.",
          "ok"
        );
      } catch (error) {
        setStatus(
          root,
          error.message,
          "error"
        );
      }
    }
  );

  listen(
    one(
      root,
      "[data-stat-registry-host]"
    ),
    "click",
    (event) => {
      const statId =
        event.target?.dataset
          ?.statDefinitionRemove;
      if (!statId) {
        return;
      }

      try {
        if (statRegistry === null) {
          throw new Error(
            "Registre de stats non chargé"
          );
        }

        const creatureId = selectedValue(
          root,
          "[data-creature-id]"
        );
        const valuesBefore =
          readHumanCreatureStatValuesV1(
            root,
            creatureId,
            statRegistry
          );
        const edited =
          readHumanStatRegistryV1(root);
        statRegistry =
          buildHumanStatRegistryV1({
            definitions:
              edited.stats.filter(
                (entry) =>
                  entry.id !== statId
              )
          });
        renderHumanStatRegistryV1(
          root,
          statRegistry
        );
        contextualHelp.sync();
        renderHumanStatValuesV1(
          root,
          statRegistry,
          valuesBefore
        );
        refreshHumanSkillEffectStatOptionsV1(
          root,
          statRegistry
        );
        setStatus(
          root,
          "Stat « " +
            statId +
            " » retirée du registre de la session.",
          "info"
        );
      } catch (error) {
        setStatus(
          root,
          error.message,
          "error"
        );
      }
    }
  );

  listen(
    progressionApplyButton,
    "click",
    () => {
      try {
        progressionRules =
          readHumanProgressionRulesV1(
            root
          );
        renderHumanProgressionRulesV1(
          root,
          progressionRules
        );
        refreshLoadoutOptions();
        setStatus(
          root,
          "Politique de déblocage des slots mise à jour.",
          "ok"
        );
      } catch (error) {
        setStatus(
          root,
          error.message,
          "error"
        );
      }
    }
  );

  listen(
    progressionAddButton,
    "click",
    () => {
      try {
        const base =
          progressionRules ??
          readHumanProgressionRulesV1(
            root
          );
        const last =
          base.slotUnlockSchedule[
            base.slotUnlockSchedule.length -
              1
          ];
        const candidate =
          buildHumanProgressionRulesV1({
            maxActiveSkills:
              base.maxActiveSkills,
            slotUnlockSchedule: [
              ...base.slotUnlockSchedule,
              {
                level:
                  last.level + 10,
                slots: Math.min(
                  base.maxActiveSkills,
                  last.slots + 1
                )
              }
            ]
          });
        progressionRules = candidate;
        renderHumanProgressionRulesV1(
          root,
          progressionRules
        );
        refreshLoadoutOptions();
      } catch (error) {
        setStatus(
          root,
          error.message,
          "error"
        );
      }
    }
  );

  listen(
    progressionScheduleHost,
    "click",
    (event) => {
      const rawIndex =
        event.target?.dataset
          ?.progressionRemove;
      if (rawIndex == null) {
        return;
      }

      try {
        const edited =
          readHumanProgressionRulesV1(
            root
          );
        if (
          edited.slotUnlockSchedule
            .length <= 1
        ) {
          throw new RangeError(
            "La progression doit conserver au moins un palier"
          );
        }
        const index = Number(rawIndex);
        progressionRules =
          buildHumanProgressionRulesV1({
            maxActiveSkills:
              edited.maxActiveSkills,
            slotUnlockSchedule:
              edited.slotUnlockSchedule
                .filter(
                  (_, stepIndex) =>
                    stepIndex !== index
                )
          });
        renderHumanProgressionRulesV1(
          root,
          progressionRules
        );
        refreshLoadoutOptions();
      } catch (error) {
        setStatus(
          root,
          error.message,
          "error"
        );
      }
    }
  );

  try {
    const initialSkill =
      buildHumanSkillDraftV1(
        readSkillFields(root)
      );
    configuredSkills.set(
      initialSkill.id,
      initialSkill
    );
    refreshSkillLibraryOptions(
      initialSkill.id
    );
    refreshLoadoutOptions(
      initialSkill.id
    );
  } catch {
    refreshSkillLibraryOptions();
    refreshLoadoutOptions();
  }

  try {
    const initialRecord =
      currentCreatureRecord();
    configuredCreatures.set(
      initialRecord.draft.id,
      initialRecord
    );
    selectedCreatureId =
      initialRecord.draft.id;
    creatureDirty = false;
    one(
      root,
      "[data-creature-id]"
    ).readOnly = true;
    refreshCreatureLibraryOptions(
      selectedCreatureId
    );
    updateCreatureLibraryState(
      "Créature initiale « " +
        initialRecord.draft.displayName +
        " » chargée dans la bibliothèque active.",
      "info"
    );
  } catch (error) {
    refreshCreatureLibraryOptions();
    updateCreatureLibraryState(
      "Créature initiale non enregistrée : " +
        error.message,
      "warning"
    );
  }

  updateLibraryState(null);
  syncSkillSocketSelect(root, sockets);
  syncCreatureSocketMarkers(root, sockets);

  listen(
    one(root, "[data-socket-kind]"),
    "change",
    () => {
      syncCreatureSocketMarkers(
        root,
        sockets
      );
    }
  );

  for (const surface of root.querySelectorAll("[data-socket-surface]")) {
    listen(surface, "pointerdown", (event) => {
      const socketId = selectedValue(
        root,
        "[data-socket-kind]"
      );
      const label = one(
        root,
        "[data-socket-kind]"
      ).selectedOptions[0]?.textContent || socketId;

      const point = normalizedSocketPointV2({
        clientX: event.clientX,
        clientY: event.clientY,
        rect: surface.getBoundingClientRect()
      });

      const current = sockets.get(socketId) ?? {
        id: socketId,
        label,
        front: null,
        back: null
      };

      current[surface.dataset.socketView] = point;
      sockets.set(socketId, current);
      syncCreatureSocketMarkers(
        root,
        sockets
      );
      syncSkillSocketSelect(root, sockets);
      creatureDirty = true;
      setStatus(
        root,
        "Point " + label + " placé sur la vue " +
          (surface.dataset.socketView === "front" ? "face" : "dos") +
          ".",
        "ok"
      );
    });
  }

  const validateButton = one(
    root,
    "[data-editor-validate]"
  );

  function currentSkillHasUnsavedChanges() {
    try {
      return captureSkillDraftHasUnsavedChangesV1({
        currentDraft: buildHumanSkillDraftV1(
          readSkillFields(root)
        ),
        configuredSkills
      });
    } catch {
      return true;
    }
  }

  function validate({hudAuthoring=false}={}) {
    try {
      const useSavedCreatureForTest = shouldTestSavedCreatureWhenEvolutionIncompleteV1({
        selectedCreatureId,
        hasUnsavedCreatureChanges: creatureDirty,
        evolutionEnabled: one(root, "[data-evolution-enabled]").checked,
        evolutionTargetId: selectedValue(root, "[data-evolution-target]"),
        configuredCreatures
      });
      if (!hudAuthoring && selectedLegacyState !== null && !selectedLegacyState.runtimeReady) {
        throw new Error("La capacité sélectionnée n’est pas encore utilisable en combat.");
      }
      // HUD authoring is presentation-only: use the saved catalogue and
      // existing team configuration, without staging unrelated form drafts.
      const buildExport=()=>{
        const teams=combatTeamControls.read();
        if(hudAuthoring&&!configuredCreatures.has(teams.localCreatureIds[0])){
          const first=listedCreatureRecords()[0]?.draft.id;
          if(!first)throw new Error("Crée ou importe une créature avant d’aménager le combat.");
          teams.localCreatureIds[0]=first;
        }
        const supportOptions={configuredCreatures, configuredSkills,
          previewLevel: numericValue(root, "[data-test-creature-level]")};
        lastSupportOptions=supportOptions;
        const options={
          configuredCreatures, configuredSkills,
          ...teams,
          arenaId: selectedValue(root, "[data-test-arena]"),
          combatRules: readHumanCombatRulesV1(root),
          gameOptions: readHumanGameOptionsV1(root),
          skillSpeedMultiplier: captureCombatPaceToSkillSpeedV1(numericValue(root, "[data-combat-skill-speed]")),
          recallPreparationMs: numericValue(root, "[data-recall-seconds]") * 1000,
          statRegistry, progressionRules,
          previewLevel: numericValue(root, "[data-test-creature-level]")
        };
        const {localCreatureIds,opponentCreatureIds,activePerTeam,allyControlMode,...shared}=options;
        Object.assign(supportOptions,shared);
        return buildCaptureEditorCombatTestV1(options);
      };
      const result = hudAuthoring
        ? {exported:buildExport(),skillDraft:null,creatureRecord:null}
        : prepareCaptureEditorCombatEditsV1({
        configuredSkills, configuredCreatures,
        selectedSkillId: librarySelect.value || null,
        selectedCreatureId,
        readSkillDraft: () => currentSkillHasUnsavedChanges()
          ? buildHumanSkillDraftV1(readSkillFields(root)) : null,
        readCreatureRecord: () => useSavedCreatureForTest
          ? null
          : creatureDirty || selectedCreatureId === null
            ? currentCreatureRecord() : null,
        buildExport
      });
      lastExport = result.exported;
      if (result.skillDraft !== null) {
        refreshSkillLibraryOptions(result.skillDraft.id);
        refreshLoadoutOptions();
        writeSkillDraftFields(root, result.skillDraft, statRegistry);
        librarySelect.value = result.skillDraft.id;
        one(root, "[data-skill-id]").readOnly = true;
        updateLibraryState({ runtimeReady: true, message: "Modifications de la capacité enregistrées pour le test." });
      }
      if (result.creatureRecord !== null) {
        selectedCreatureId = result.creatureRecord.draft.id;
        // Keep the pending « Héros jouable » choice staged with the creature.
        if(heroCheckbox()?.checked)heroCreatureIds.add(selectedCreatureId);
        else if(heroCheckbox())heroCreatureIds.delete(selectedCreatureId);
        stageRecruitableV1(selectedCreatureId);
        stageSideMirrorV1(selectedCreatureId);
        refreshCreatureLibraryOptions(selectedCreatureId);
        loadCreatureRecord(selectedCreatureId);
      }
      combatTeamControls.refresh();
    refreshHumanSkillElementFiltersV1();
      const teamSizes = Object.values(lastExport.teams).map(actorIds =>
        lastExport.rosters.filter(roster => actorIds.includes(roster.slotId))
          .reduce((size, roster) => size + roster.members.length, 0)
      );
      one(root, "[data-editor-summary]").textContent =
        teamSizes.join(" contre ") + " monstres · " + lastExport.actors.length + " actifs";
      setStatus(root, hudAuthoring ? "Aménagement prêt avec le catalogue enregistré ; brouillons inchangés." : useSavedCreatureForTest
        ? "Test de capacité prêt avec la créature enregistrée. Le brouillon créature reste inchangé : choisis une cible d'évolution ou décoche Évolution avant de l'enregistrer."
        : result.skillDraft !== null || result.creatureRecord !== null
          ? "Configuration valide. Modifications enregistrées pour le test."
          : "Configuration valide. Le combat de test est prêt.", !hudAuthoring && useSavedCreatureForTest ? "warning" : "ok");
      return lastExport;
    } catch (error) {
      lastExport = null;
      one(root, "[data-editor-summary]").textContent = "Corrige les champs signalés.";
      setStatus(root, error.message, "error");
      return null;
    }
  }

  listen(validateButton, "click", validate);

  listen(
    exportCurrentCreatureButton,
    "click",
    () => {
      try {
        ensureTransferOwnersReadyV1();
        const record =
          currentCreatureRecord();
        const json =
          exportCaptureCreatureTransferJsonV1(
            record,
            {
              statRegistry
            }
          );
        const filename =
          "gensrpg-capture-creature-" +
          safeTransferFilenamePartV1(
            record.draft.id
          ) +
          ".json";

        downloadCaptureJsonFileV1(
          filename,
          json
        );
        updateTransferState(
          "Créature « " +
            record.draft.displayName +
            " » exportée.",
          "ok"
        );
        setStatus(
          root,
          "Export créature prêt : " +
            filename,
          "ok"
        );
      } catch (error) {
        updateTransferState(
          error.message,
          "error"
        );
        setStatus(
          root,
          error.message,
          "error"
        );
      }
    }
  );

  listen(
    exportCurrentSkillButton,
    "click",
    () => {
      try {
        const draft =
          buildHumanSkillDraftV1(
            readSkillFields(root)
          );
        const healExportWarning = humanSkillHealExportWarningV1(draft);
        const json =
          exportCaptureSkillTransferJsonV1(
            draft
          );
        const filename =
          "gensrpg-capture-skill-" +
          safeTransferFilenamePartV1(
            draft.id
          ) +
          ".json";

        downloadCaptureJsonFileV1(
          filename,
          json
        );
        updateTransferState(
          "Capacité « " +
            draft.definition.name +
            " » exportée." +
            (healExportWarning ? " " + healExportWarning : ""),
          healExportWarning ? "warning" : "ok"
        );
        setStatus(
          root,
          "Export capacité prêt : " +
            filename +
            (healExportWarning ? " " + healExportWarning : ""),
          healExportWarning ? "warn" : "ok"
        );
      } catch (error) {
        updateTransferState(
          error.message,
          "error"
        );
        setStatus(
          root,
          error.message,
          "error"
        );
      }
    }
  );

  listen(
    exportDatabaseButton,
    "click",
    () => {
      try {
        if (
          creatureDirty ||
          currentSkillHasUnsavedChanges()
        ) {
          throw new Error(
            "Enregistre les modifications de la créature et de la capacité avant d’exporter toute la base."
          );
        }

        const database =
          currentEditorDatabaseV1();
        const json =
          exportCaptureDatabaseJsonV1(
            database
          );
        const filename =
          "gensrpg-capture-database-v1.json";

        downloadCaptureJsonFileV1(
          filename,
          json
        );
        updateTransferState(
          database.creatures.length +
            " créatures et " +
            database.skills.length +
            " capacités exportées dans la base complète.",
          "ok"
        );
        setStatus(
          root,
          "Base Capture complète exportée.",
          "ok"
        );
      } catch (error) {
        updateTransferState(
          error.message,
          "error"
        );
        setStatus(
          root,
          error.message,
          "error"
        );
      }
    }
  );

  listen(
    importCaptureJsonInput,
    "change",
    async () => {
      const file =
        importCaptureJsonInput.files?.[0] ??
        null;

      if (file === null) {
        return;
      }

      try {
        if (
          creatureDirty ||
          currentSkillHasUnsavedChanges()
        ) {
          throw new Error(
            "Enregistre ou annule les modifications en cours avant d’importer un fichier."
          );
        }

        ensureTransferOwnersReadyV1();

        const jsonText =
          await file.text();
        const transfer =
          importCaptureTransferJsonV1(
            jsonText,
            {
              statRegistry
            }
          );
        const currentDatabase =
          currentEditorDatabaseV1();
        const mode =
          importReplaceExisting.checked
            ? "replace"
            : "reject";
        let plan;
        try {
          plan = planCaptureTransferImportV1({
            currentDatabase,
            transfer,
            mode
          });
        } catch (error) {
          // A catalog preset can already occupy this exact skill ID.
          // Preserve explicit replacement approval, but never leave the player
          // thinking that the incoming required level was imported.
          if (transfer.kind === "skill" &&
              error.message.startsWith("Capture import conflict for existing skill:")) {
            const incoming = transfer.value.draft;
            const existing = configuredSkills.get(incoming.id);
            throw new Error(
              "Import refusé : « " + incoming.definition.name +
              " » existe déjà (niveau " + (existing?.requiredLevel ?? "?") +
              "). Ton fichier demande le niveau " + incoming.requiredLevel +
              ". Pour conserver la version du fichier, coche « Remplacer explicitement les IDs existants », puis importe-le à nouveau."
            );
          }
          throw error;
        }
        const applyResult =
          applyCaptureTransferPlanToEditorStateV1({
            plan,
            configuredCreatures,
            configuredSkills,
            statRegistry,
            progressionRules
          });

        statRegistry =
          applyResult.statRegistry;
        progressionRules =
          applyResult.progressionRules;

        if(plan.action==='replace-database'){
          hudLayout=normalizeCaptureHudLayoutV1(transfer.value.metadata?.combatHudLayoutV1);
          hudLayoutAuthored=transfer.value.metadata?.combatHudLayoutV1!==undefined;
          combatStyle=normalizeCombatStyleV1(transfer.value.metadata?.combatStyleV1);syncCombatStyleSelect();
          combatResource=normalizeCombatResourceV1(transfer.value.metadata?.combatResourceV1);syncCombatResourceInputs();
          combatActiveSlots=normalizeCombatActiveSlotsV1(transfer.value.metadata?.combatActiveSlotsV1);syncActiveSlotsSelect();
          combatPlacements=normalizeCombatPlacementsV1(transfer.value.metadata?.combatPlacementsV1);arenaPlacementEditor.refresh();
          initiative=normalizeInitiativeV1(transfer.value.metadata?.initiativeV1);syncInitiative();
          universeVocabulary=normalizeUniverseVocabularyV1(transfer.value.metadata?.universeVocabularyV1);syncUniverseVocabularyInputs();
          heroCreatureIds=new Set(normalizeHeroCreatureIdsV1(transfer.value.metadata?.heroCreatureIdsV1));
          heroAppearances.clear();
          for(const [id,model] of Object.entries(normalizeHeroAppearancesV1(transfer.value.metadata?.heroAppearancesV1)))heroAppearances.set(id,model);
          nonRecruitableIds.clear();
          for(const id of normalizeNonRecruitableIdsV1(transfer.value.metadata?.nonRecruitableCreatureIdsV1))nonRecruitableIds.add(id);
          aiAllyIds.clear();
          for(const id of normalizeAiAllyIdsV1(transfer.value.metadata?.aiAllyCreatureIdsV1))aiAllyIds.add(id);
          teamMaxMembers=normalizeTeamMaxMembersV1(transfer.value.metadata?.teamMaxMembersV1);syncTeamMaxSelect();
          universeCombatRules=normalizeUniverseCombatRulesV1(transfer.value.metadata?.combatRulesV1);universeRulesPanel.sync();
          sideSeparateIds=new Set(normalizeSideViewSeparateCreatureIdsV1(transfer.value.metadata?.sideViewSeparateCreatureIdsV1));
        }
        newSkillDraftMode=false;
        refreshEditorAfterTransferV1({
          plan,
          applyResult
        });

        const label =
          plan.action === "noop"
            ? "Le fichier est déjà identique à la bibliothèque active."
            : plan.kind === "database"
              ? "Base Capture importée et appliquée."
              : plan.kind === "creature"
                ? "Créature « " +
                  plan.id +
                  " » importée."
                : "Capacité « " +
                  plan.id +
                  " » importée.";

        updateTransferState(
          label,
          "ok"
        );
        setStatus(
          root,
          label,
          "ok"
        );
      } catch (error) {
        updateTransferState(
          error.message,
          "error"
        );
        setStatus(
          root,
          error.message,
          "error"
        );
      } finally {
        importCaptureJsonInput.value = "";
      }
    }
  );

  const ready =
    settleCaptureEditorStartupDependenciesV1({
      assetCatalogPromise:
        hydrateAssetCatalog(root, listen, creatorVisualAssets),
      privateAudioCatalogPromise:
        hydratePrivateAudioCatalog(
          root,
          listen,
          creatorAudioAssets
        ),
      nativeSkillsPromise:
        hydrateNativeSkillCatalog(),
      captureDataPromise:
        hydrateCaptureStatRegistryV1()
          .then(async (registry) => ({
            registry,
            records:
              await hydrateMonsterCaptureCreatureCatalog(
                registry
              )
          })),
      progressionRulesPromise:
        hydrateCaptureProgressionRulesV1(),
      creatureVisualMetaPromise:
        hydrateCaptureCreatureVisualMetadataV1()
    })
    .then(async ({
      assetCatalog,
      privateAudioCatalog,
      nativeSkills,
      captureData,
      loadedProgressionRules,
      creatureVisualMetaById,
      availability,
      warnings
    }) => {
      fxStarterVisualAssetIds = new Set(
        (assetCatalog.assets ?? [])
          .map((asset) => asset?.id)
          .filter(Boolean)
      );
      fxStarterAudioAssetIds = new Set(
        (privateAudioCatalog?.entries ?? [])
          .map((entry) => entry?.assetId)
          .filter(Boolean)
      );
      fxStarterLibrariesReady =
        availability.assetCatalog &&
        availability.privateAudioCatalog;
      if (fxStarterProfileSelect) {
        fxStarterProfileSelect.disabled =
          !fxStarterLibrariesReady;
      }
      syncFxStarterApplyButton();
      syncBeamPackReady();
      updateFxStarterState(
        fxStarterLibrariesReady
          ? CAPTURE_FX_STARTER_PROFILES_V1.length +
              " profils FX GenSrpG prêts. Choisis une base : elle sera copiée, jamais liée ni verrouillée."
          : "Profils FX temporairement indisponibles : la bibliothèque de créatures reste utilisable.",
        fxStarterLibrariesReady
          ? "ok"
          : "warning"
      );

      statRegistry = universeDatabase?.statRegistry ?? captureData.registry;syncInitiative();
      progressionRules = universeDatabase?.progressionRules ?? loadedProgressionRules;

      renderHumanStatRegistryV1(
        root,
        statRegistry
      );
      contextualHelp.sync();
      renderHumanProgressionRulesV1(
        root,
        progressionRules
      );

      // A new project has no implicit historical species or presets. Only
      // the native project owner supplies authored content on this route.
      const monsterCaptureRecords = universeDatabase ? [] : captureData.records;

      if (!universeDatabase && !currentSkillHasUnsavedChanges()) {
        const initialFields =
          readSkillFields(root);
        const nativeInitialDraft =
          nativeSkills.get(initialFields.id) ?? null;
        const hydratedInitialFields =
          hydrateInitialSkillEffectsFromNativeV1(
            initialFields,
            nativeInitialDraft
          );

        if (
          hydratedInitialFields !== initialFields
        ) {
          renderHumanSkillEffectsV1(
            root,
            hydratedInitialFields.effects,
            statRegistry
          );

          const hydratedInitialDraft =
            buildHumanSkillDraftV1(
              readSkillFields(root)
            );

          configuredSkills.set(
            hydratedInitialDraft.id,
            hydratedInitialDraft
          );
        }
      }

      const retiredNativeSkillIds = new Set(
        CAPTURE_SHOWCASE_RETIRED_NATIVE_SKILL_IDS_V1
      );

      for (
        const [skillId, draft] of nativeSkills
      ) {
        if (!retiredNativeSkillIds.has(skillId) && !configuredSkills.has(skillId)) {
          configuredSkills.set(
            skillId,
            draft
          );
        }
      }

      for (
        const draft of capturePortableNativeSkillDraftsV1()
      ) {
        if (!retiredNativeSkillIds.has(draft.id) && !configuredSkills.has(draft.id)) {
          configuredSkills.set(
            draft.id,
            draft
          );
        }
      }

      for (
        const draft of captureComplexNativeSkillDraftsV1()
      ) {
        if (!retiredNativeSkillIds.has(draft.id) && !configuredSkills.has(draft.id)) {
          configuredSkills.set(
            draft.id,
            draft
          );
        }
      }

      const availableAssetIds = new Set(
        (assetCatalog.assets ?? [])
          .map((asset) => asset?.id)
          .filter(
            (assetId) =>
              typeof assetId === "string" &&
              assetId !== ""
          )
      );
      const runtimeSkillIds = new Set(
        configuredSkills.keys()
      );

      for (
        const record of monsterCaptureRecords
      ) {
        const historicalLoadout =
          buildCaptureCreatureHistoricalLoadoutV1({
            creatureId: record.draft.id,
            level: record.draft.level,
            selectionMode: "planned",
            abilityIds:
              record.draft.skillIds,
            runtimeSkillIds
          });

        const recordWithLoadout =
          Object.freeze({
            draft: record.draft,
            loadout:
              historicalLoadout.loadout,
            statValues:
              record.statValues
          });

        const binding =
          captureCreatureVisualBindingForIdV1(
            record.draft.id
          );
        const creatureMeta =
          binding === null
            ? null
            : (
                creatureVisualMetaById[
                  binding.metaId
                ] ?? null
              );
        const visualRecord =
          binding === null ||
          !availability.assetCatalog ||
          !availability.creatureVisualMeta ||
          creatureMeta === null
            ? recordWithLoadout
            : applyCaptureCreatureVisualBindingV1({
                record: recordWithLoadout,
                binding,
                creatureMeta,
                availableAssetIds
              });
        const hydratedRecord =
          Object.freeze({
            ...visualRecord,
            statValues:
              recordWithLoadout.statValues
          });

        if (
          !configuredCreatures.has(
            hydratedRecord.draft.id
          )
        ) {
          configuredCreatures.set(
            hydratedRecord.draft.id,
            hydratedRecord
          );
          unpublishedCreatureIds.add(hydratedRecord.draft.id);
        }
      }

      for (
        const [
          creatureId,
          record
        ] of configuredCreatures
      ) {
        if (record.statValues !== null &&
            record.statValues !== undefined) {
          continue;
        }

        const legacy =
          record.draft.sourceStats ?? {};
        const statValues =
          importMonsterCaptureStatValuesV1(
            {
              id: creatureId,
              stats: {
                force:
                  Number(legacy.force) || 0,
                power:
                  Number(legacy.force) || 0,
                speed:
                  Number(
                    legacy.initiative
                  ) || 0,
                agility:
                  Number(
                    legacy.agility
                  ) || 0
              }
            },
            statRegistry
          );

        configuredCreatures.set(
          creatureId,
          Object.freeze({
            ...record,
            statValues
          })
        );
      }

      // Native Combat database is the complete authoritative catalog for
      // an authored universe. Defaults are presentation-only visual palettes;
      // no showcase creature or skill may leak into a new game's catalog.
      if (universeDatabase) {
        configuredSkills.clear();
        configuredCreatures.clear();
        for (const skill of universeDatabase.skills)
          configuredSkills.set(skill.id, skill);
        for (const creature of universeDatabase.creatures)
          configuredCreatures.set(creature.draft.id, creature);
      }

      refreshSkillLibraryOptions(
        librarySelect.value
      );
      refreshLoadoutOptions();
      refreshCreatureLibraryOptions(
        selectedCreatureId
      );

      let selectedRecord =
        selectedCreatureId
          ? configuredCreatures.get(
              selectedCreatureId
            )
          : null;

      refreshEvolutionTargetOptions(
        selectedRecord?.draft?.capture
          ?.evolution?.targetId ?? null
      );

      if (
        selectedRecord &&
        creatureDirty === false
      ) {
        renderHumanStatValuesV1(
          root,
          statRegistry,
          selectedRecord.statValues
        );
      }

      syncLoadoutAvailability();

      const optionalStartupMessage =
        warnings.length === 0
          ? ""
          : " Ressources de présentation partielles : " +
            warnings.join(" · ");

      updateCreatureLibraryState(
        "Chargement des créatures publiées…" +
          optionalStartupMessage,
        warnings.length === 0
          ? "ok"
          : "warning"
      );

      if (!disposed) {
        setStatus(
          root,
          "Bibliothèques principales chargées : 9 capacités laboratoire + 103 capacités Capture natives. Application des modèles vitrine en cours." +
            optionalStartupMessage,
          warnings.length === 0
            ? "info"
            : "warning"
        );
      }

      if (universeDatabase) {
        updateCreatureLibraryState(
          configuredCreatures.size + " personnages/créatures propres à cet univers chargés.",
          "ok"
        );
        setStatus(root,
          "Univers indépendant chargé. Enregistre les fiches dans leur éditeur puis sauvegarde la base de cet univers.",
          "ok"
        );
        return;
      }
      try {
        const showcaseSkillPresets =
          await hydrateCaptureShowcaseSkillPresetsV1();
        const showcaseCreaturePresets =
          await hydrateCaptureShowcaseCreaturePresetsV1(
            statRegistry
          );
        for (const transfer of showcaseCreaturePresets)
          if (transfer?.value?.draft?.id) {
            showcaseCreatureIds.add(transfer.value.draft.id);
            unpublishedCreatureIds.delete(transfer.value.draft.id);
          }
        const showcaseMarkers=await hydrateCaptureShowcaseMarkersV1();
        const showcasePresets = [
          ...showcaseSkillPresets,
          ...showcaseCreaturePresets
        ];

        const reloadSelectedSkillAfterPresets = !currentSkillHasUnsavedChanges();

        const showcaseResult =
          applyCaptureTransferBatchToEditorStateV1({
            transfers: showcasePresets,
            configuredCreatures,
            configuredSkills,
            statRegistry,
            progressionRules,
            mode: "replace",
            metadata: {
              producer:
                "capture-human-editor-v2-showcase-startup"
            }
          });

        statRegistry =
          showcaseResult.statRegistry;
        progressionRules =
          showcaseResult.progressionRules;

        refreshSkillLibraryOptions(
          librarySelect.value
        );
        markerLibraryController.seedMarkers(showcaseMarkers);
        refreshLoadoutOptions();
        if (reloadSelectedSkillAfterPresets) {
          const selectedSkill = configuredSkills.get(librarySelect.value);
          if (selectedSkill) {
            writeSkillDraftFields(root, selectedSkill, statRegistry);
            selectedLegacyState = null;
            one(root, "[data-skill-id]").readOnly = true;
          }
        }

        refreshCreatureLibraryOptions(
          selectedCreatureId
        );

        selectedRecord =
          selectedCreatureId
            ? configuredCreatures.get(
                selectedCreatureId
              )
            : null;

        refreshEvolutionTargetOptions(
          selectedRecord?.draft?.capture
            ?.evolution?.targetId ?? null
        );

        if (
          selectedRecord &&
          creatureDirty === false
        ) {
          loadCreatureRecord(
            selectedRecord.draft.id
          );
        }

        syncLoadoutAvailability();

        updateCreatureLibraryState(
          "Créatures publiées chargées. Sélectionne une créature pour la modifier ou crée une nouvelle entrée." +
            optionalStartupMessage,
          warnings.length === 0
            ? "ok"
            : "warning"
        );

        if (!disposed) {
          setStatus(
            root,
            "Bibliothèques principales, 9 capacités laboratoire + 103 capacités Capture natives et 3 modèles vitrine chargés." +
              optionalStartupMessage,
            warnings.length === 0
              ? "info"
              : "warning"
          );
        }
      } catch (presetError) {
        // Last resort only: never leave the author with an empty list.
        unpublishedCreatureIds.clear();
        refreshCreatureLibraryOptions(selectedCreatureId);
        refreshEvolutionTargetOptions();
        updateCreatureLibraryState(
          "Créatures publiées indisponibles, liste de secours (anciennes fiches) affichée. Recharge la page. " +
            presetError.message,
          "error"
        );

        if (!disposed) {
          setStatus(
            root,
            "Erreur de chargement des créatures publiées : " +
              presetError.message,
            "error"
          );
        }
      }
    })
    .catch((error) => {
      if (!disposed) {
        setStatus(
          root,
          "Bibliothèques indisponibles : " +
            error.message,
          "error"
        );
      }
      throw error;
    });

  return Object.freeze({
    validate,
    ready,
    openSpeciesStats(id) {
      if (disposed) throw new Error("Éditeur fermé");
      loadCreatureRecord(id);
      setTab(root, "creature");
      const heading = root.querySelector("#creature-stats");
      for (let node = heading; node; node = node.parentElement) {
        if (node.tagName === "DETAILS") node.open = true;
      }
      const card = heading?.closest(".card");
      if (card?.dataset.collapsed === "true") {
        card.querySelector("[data-editor-card-toggle]")?.click();
      }
      heading?.focus();
      heading?.scrollIntoView({block:"start"});
    },
    readHudLayout(){return hudLayout;},
    readInitiative(){return combatStyle==="atb-side"?initiative:null;},
    readCombatStyle(){return combatStyle;},
    readCombatResource(){readCombatResourceInputs();return combatResource;},
    readSideViewSeparateIds(){
      // The creature being edited is tested with its current, unsaved choice.
      const id=selectedCreatureId??selectedValue(root,"[data-creature-id]");
      if(id)stageSideMirrorV1(id);
      return [...sideSeparateIds];
    },
    readUniverseVocabulary(){return universeVocabulary;},
    readAiAllyIds(){
      const id=selectedCreatureId??selectedValue(root,"[data-creature-id]");
      if(id&&aiAllyCheckbox()){if(aiAllyCheckbox().checked)aiAllyIds.add(id);else aiAllyIds.delete(id);}
      return [...aiAllyIds];
    },
    readCombatPlacements(){return combatPlacements;},
    readCombatActiveSlots(){return combatActiveSlotsForUniverseV1({style:combatStyle,activeSlots:combatActiveSlots});},
    writeHudLayout(value){hudLayout=normalizeCaptureHudLayoutV1(value);hudLayoutAuthored=true;},
    // A universe may take skills from the original game into its own catalog:
    // only unknown IDs are added, nothing is equipped or replaced, and the
    // author still saves the universe catalog explicitly.
    async addOriginSkills(){
      await ready;
      if(disposed)throw new Error("Éditeur fermé");
      if(!universeDatabase)throw new Error("Réservé à un univers indépendant");
      const [nativeSkills,showcasePresets]=await Promise.all([
        hydrateNativeSkillCatalog(),hydrateCaptureShowcaseSkillPresetsV1()
      ]);
      const origin=new Map();
      const retired=new Set(CAPTURE_SHOWCASE_RETIRED_NATIVE_SKILL_IDS_V1);
      for(const draft of [...nativeSkills.values(),...capturePortableNativeSkillDraftsV1(),...captureComplexNativeSkillDraftsV1()])
        if(!retired.has(draft.id)&&!origin.has(draft.id))origin.set(draft.id,draft);
      applyCaptureTransferBatchToEditorStateV1({
        transfers:showcasePresets,configuredCreatures:new Map(),configuredSkills:origin,
        statRegistry,progressionRules,mode:"replace",
        metadata:{producer:"capture-universe-origin-skills"}
      });
      let added=0;
      for(const [id,draft] of origin){
        if(configuredSkills.has(id))continue;
        configuredSkills.set(id,draft);
        added+=1;
      }
      refreshSkillLibraryOptions(one(root,"[data-skill-library-select]").value);
      refreshLoadoutOptions();
      return Object.freeze({added,total:configuredSkills.size});
    },
    readDatabase({includePendingSpecies = false} = {}){
      if(disposed)throw new Error("Éditeur fermé");
      // A stat edit still pending in the registry rows is saved too.
      if (includePendingSpecies && humanStatRegistryRowsDifferV1())
        applyHumanStatRegistryEditsV1();
      if (includePendingSpecies && creatureDirty) {
        if (!selectedCreatureId || selectedValue(root, "[data-creature-id]") !== selectedCreatureId)
          throw new Error("Enregistre la nouvelle identité de la créature avant de sauvegarder le catalogue.");
        persistCurrentCreature("update");
      }
      if (includePendingSpecies && progressionRules !== null) {
        try { progressionRules = readHumanProgressionRulesV1(root); }
        catch (error) { throw new Error("Progression (paliers de niveaux) invalide : " + error.message); }
      }
      return currentEditorDatabaseV1();
    },
    getLastExport() {
      return lastExport;
    },
    // PNJ guests and summonable creatures of the combat test.
    attachSupportCombatants(source) {
      return lastSupportOptions === null ? source : attachCaptureSupportCombatantsV1(source,
        {...lastSupportOptions, guests: combatTeamControls.readGuests()});
    },
    dispose() {
      if (disposed) {
        return;
      }
      disposed = true;
      markerLibraryController.dispose();
      beamStageLayout.dispose();
      combatTeamControls.dispose();
      for (const remove of listeners.splice(0)) {
        remove();
      }
    }
  });
}


