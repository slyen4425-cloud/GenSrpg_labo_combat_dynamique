import {normalizeInitiativeV1} from '../contracts/initiative-v1.js';
import {captureHudSkillRoleV1,normalizeCaptureHudLayoutV1} from '../contracts/capture-hud-layout-v1.js';
import {ensureCombatCrowdSlotsV1,applyCombatCrowdLayoutV1,applyCombatPlacementsV1} from "./combat-crowd-slots-v1.js?v=placements-20261223-summon-20261223-team-left-20261223-turns-20261223-rest-size-20261223-sons-20261223-sons2-20261223-golems-20261223-visuels-20261223-speciale-20261223-reglages-20261223-ephemus-20261224-canalisation-20261225-rework-v3-20261226";
import {mountCaptureHudLayoutPreviewV1} from './capture-hud-layout-preview-v1.js';
import {resolveCaptureCombatBattleOutcomeV1} from "./capture-combat-battle-outcome-v1.js";
import {createDomDecoyOverlayV1} from "../adapters/renderer/dom-decoy-overlay-v1.js";
import {activeDecoyForV1} from "../core/combat/decoy-hit-v1.js";
import {createCombatEntityOverlayV1} from "../adapters/renderer/combat-entity-overlay-v1.js?v=wall-spatial-20261031-wall-state-20261031-wall-geometry-20261031-wall-placement-ux-20261101-wall-layer-scale-xy-20261101-wall-bestiary-hp-20261102-author-three-wall-side-hp-20261103-wall-channel-loop-audio-20261103-wall-trajectory-phone-pc-20261103-wall-opponent-channel-safe-20261103-barrier-dual-view-20261105-barrier-side-layout-20261105";
import { captureReactionRechargeClockV1 } from "./capture-reaction-recharge-clock-v1.js";
import { normalizeBattleFormatDefinition } from "../contracts/battle-format-definition.js";
import { normalizeSkillDefinition } from "../contracts/skill-definition.js";
import {projectNativeSkillEchoV1} from "../core/combat/skill-echo-v1.js";
import {
  normalizeCaptureGameOptionsV1,
  buildCaptureDodgeReactionSkillV1,
  captureDodgeActiveWindowMsV1
} from "../contracts/capture-game-options-v1.js";
import { captureCreatureReactionActionIdV1 } from "../contracts/capture-creature-defensive-reaction-v1.js";
import { captureReactionIconAssetIdV1 } from "../assets/capture-reaction-icon-presets-v1.js";
import { configureCombatRecallCommandsV1 } from "../contracts/combat-command-definition.js";
import { createCaptureCombatRosterControllerV1, mountCaptureCombatRosterPanelV1 } from "./capture-combat-roster-controller-v1.js?v=liane-audio-r2-20261030-snowball-v46-20261031-stage-energy-boule-20261031-ice-author-r2-20261031-charged-effects-20261031-ice-ground-spike-fog-20261031-barrier-20261031-hud-20261031-wall-spatial-20261031-wall-state-20261031-wall-geometry-20261031-persistent-ice-walls-20261101-wall-live-r2-20261101-wall-placement-ux-20261101-wall-layer-scale-xy-20261101-wall-impact-20261101-wall-bestiary-hp-20261102-channel-ground-mine-filter-20261102-ice-channel-spikes-20261102-unified-effects-20261102-pique-glace-editor-20261102-ground-filter-20261102-attack-pose-hold-20261102-gorice-pique-furie-20261102-self-periodic-prose-20261102-author-three-wall-side-hp-20261103-wall-channel-loop-audio-20261103-phone-pc-author-offset-20261103-global-fx-phone-pc-20261103-wall-trajectory-phone-pc-20261103-wall-opponent-channel-safe-20261103-lumilo-attack-role-20261104-reference-elements-skill-id-20261104-dual-status-sprite-20261104-armure-pointe-import-20261105-visual-elements-20261105-ground-approach-steps-20261105-ai-charge-hold-20261105-barrier-dual-view-20261105-barrier-side-layout-20261105-burrow-visual-fields-20261107-sylvorne-showcase-media-20261111-sylvorne-editor-media-20261111-sylvorne-combat-visuals-20261111-sylvorne-fx-size-20261111-shared-reserve-20261220-summon-20261223";
import { createCombatSession } from "../core/combat/combat-session.js";
import {skillCooldownRemainingMs} from "../core/combat/combat-state.js";
import { createEmbeddedCombatLifecycleV1 } from "./embedded-combat-lifecycle-v1.js";
import { createAtbPauseClockV1, createAtbDecisionGateV1, createInitiativeQueueV1, normalizeCombatStyleV1, ATB_TURN_MS_V1 } from "../core/combat/atb-pause-clock-v1.js?v=initiative-r2-20261220";
import { createCombatRuntime } from "../core/combat/combat-runtime.js?v=wall-state-20261031-wall-geometry-20261031-wall-ground-stop-20261101-wall-impact-20261101-channel-ground-mine-filter-20261102-solar-beneficial-contact-20261103";
import { createBattleActorAiController, CAPTURE_AI_TACTICS_V1_DEFAULT } from "../core/combat/battle-actor-ai-controller.js?v=ai-charge-hold-20261105";
import {
  isSkillTargetAllowed,
  targetRelation
} from "../core/combat/targeting.js";
import { createCombatResolutionPresenter } from "../adapters/renderer/combat-resolution-presenter.js?v=liane-audio-r2-20261030-snowball-v46-20261031-stage-energy-boule-20261031-ice-author-r2-20261031-charged-effects-20261031-ice-ground-spike-fog-20261031-barrier-20261031-hud-20261031-wall-spatial-20261031-wall-state-20261031-wall-geometry-20261031-persistent-ice-walls-20261101-wall-live-r2-20261101-wall-placement-ux-20261101-wall-layer-scale-xy-20261101-wall-impact-20261101-channel-ground-mine-filter-20261102-wall-channel-loop-audio-20261103-solar-beneficial-contact-20261103";
import { createDomSkillFxRenderer, applySpriteVisual } from "../adapters/renderer/dom-skill-fx.js?v=liane-audio-r2-20261030-snowball-v46-20261031-stage-energy-boule-20261031-ice-author-r2-20261031-charged-effects-20261031-ice-ground-spike-fog-20261031-barrier-20261031-hud-20261031-wall-spatial-20261031-wall-state-20261031-wall-geometry-20261031-persistent-ice-walls-20261101-wall-live-r2-20261101-wall-placement-ux-20261101-wall-layer-scale-xy-20261101-wall-impact-20261101-wall-bestiary-hp-20261102-channel-ground-mine-filter-20261102-ice-channel-spikes-20261102-unified-effects-20261102-pique-glace-editor-20261102-ground-filter-20261102-attack-pose-hold-20261102-gorice-pique-furie-20261102-self-periodic-prose-20261102-author-three-wall-side-hp-20261103-wall-channel-loop-audio-20261103-phone-pc-author-offset-20261103-global-fx-phone-pc-20261103-wall-trajectory-phone-pc-20261103-wall-opponent-channel-safe-20261103-lumilo-attack-role-20261104-reference-elements-skill-id-20261104-dual-status-sprite-20261104-armure-pointe-import-20261105-visual-elements-20261105-ground-approach-steps-20261105-ai-charge-hold-20261105-barrier-dual-view-20261105-barrier-side-layout-20261105-burrow-visual-fields-20261107-sylvorne-showcase-media-20261111-sylvorne-editor-media-20261111-sylvorne-combat-visuals-20261111-ko-editor-20261217-sylvorne-fx-size-20261111-recolor-20261113-recolor-sliders-20261113-carglasse-20261206-feralune-20261213-idle-exclusive-20261215-manteor-20261218-balance-clash-20261219-personal-visuals-20261219-atb-side-20261219-balance-20261220-combat-resource-20261220-stat-effects-20261220-initiative-20261220-start-full-stat-icons-20261221-combat-test-20261222-side-profiles-20261222-team-max-20261222-published-list-adventure-mirror-20261222-reglages-univers-20261222-roles-20261222-hero-look-20261222-published-retry-20261222-regles-univers-20261223-univers-mots-20261223-side-placement-20261223-stat-save-20261223-personnages-20261223-placements-20261223-summon-20261223-team-left-20261223-turns-20261223-rest-size-20261223-sons-20261223-sons2-20261223-golems-20261223-visuels-20261223-speciale-20261223-reglages-20261223-ephemus-20261224-canalisation-20261225-rework-v3-20261226";
import { createCombatImpactHealthCueSyncV1 } from "../adapters/renderer/combat-impact-health-cue-v1.js";
import { createDomStatusFxRenderer } from "../adapters/renderer/dom-status-fx.js";
import { createDomCombatCalloutsV1 } from "../adapters/renderer/dom-combat-callouts-v1.js";
import { createDomDamageFeedbackRenderer } from "../adapters/renderer/dom-damage-feedback.js";
import { createCombatEnergyOrbsRendererV1 } from "../adapters/renderer/combat-energy-orbs-v1.js?v=combat-resource-20261220";
import { normalizeCombatResourceV1, combatResourceLowerV1, combatResourceShortageV1, applyCombatResourceStartV1 } from "../contracts/combat-resource-v1.js";
import { createCombatCastChargePresenterV1 } from "../adapters/renderer/combat-cast-charge-presentation-v1.js";
import { createDomCombatAudio } from "../adapters/audio/dom-combat-audio.js?v=wall-channel-loop-audio-20261103";
import { createPersistentZoneAudioSyncV1 } from "../adapters/audio/persistent-zone-audio-sync-v1.js";

const DATA_URLS = Object.freeze({
  commands: Object.freeze({
    recall: new URL("../../data/combat/commands/recall.command.json", import.meta.url),
    summon: new URL("../../data/combat/commands/summon.command.json", import.meta.url),
    switch: new URL("../../data/combat/commands/switch.command.json", import.meta.url)
  }),
  format: new URL(
    "../../data/combat/battle-formats/demo-coop-2v2.format.json",
    import.meta.url
  ),
  skillLoadouts: new URL(
    "../../data/combat/ai/demo-coop-2v2-skill-loadouts.json",
    import.meta.url
  ),
  fighters: Object.freeze({
    maraileron: new URL(
      "../../data/combat/fighters/maraileron.combat.json",
      import.meta.url
    ),
    braisombre: new URL(
      "../../data/combat/fighters/braisombre.combat.json",
      import.meta.url
    ),
    loup_volcanique: new URL(
      "../../data/combat/fighters/loup_volcanique.combat.json",
      import.meta.url
    ),
    golem_moussu: new URL(
      "../../data/combat/fighters/golem_moussu.combat.json",
      import.meta.url
    )
  }),
  skills: Object.freeze([
    new URL("../../data/combat/skills/fireball.skill.json", import.meta.url),
    new URL("../../data/combat/skills/claw.skill.json", import.meta.url),
    new URL("../../data/combat/skills/aerial-dive.skill.json", import.meta.url),
    new URL("../../data/combat/skills/teleport-strike.skill.json", import.meta.url)
  ])
});

async function fetchJson(url, fetchImpl) {
  const response = await fetchImpl(url);
  if (!response.ok) {
    throw new Error(`Unable to load ${url}: HTTP ${response.status}`);
  }
  return response.json();
}

function normalizeSkillIdsByActor(
  input,
  format,
  skillsById,
  field = "skillIdsByActor"
) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError(`${field} must be an object`);
  }

  const normalized = {};

  for (const actor of format.actors) {
    const rawIds = input[actor.actorId];
    if (!Array.isArray(rawIds)) {
      throw new RangeError(
        `${field} is missing actor: ${actor.actorId}`
      );
    }

    const ids = rawIds.map((skillId, index) => {
      if (typeof skillId !== "string" || skillId.trim() === "") {
        throw new TypeError(
          `${field}.${actor.actorId}[${index}] must be a skill id`
        );
      }
      const id = skillId.trim();
      if (!skillsById[id]) {
        throw new RangeError(
          `${field}.${actor.actorId} references unknown skill: ${id}`
        );
      }
      return id;
    });

    if (new Set(ids).size !== ids.length) {
      throw new RangeError(
        `${field}.${actor.actorId} must not contain duplicates`
      );
    }

    normalized[actor.actorId] = Object.freeze(ids);
  }

  return Object.freeze(normalized);
}

// Client-side selection of which LOCAL human actor owns the single visible HUD.
// It never mutates BattleFormat, Combat Session, AI controllers or the fighter roster.
export function createLocalControlSelectionV1({ format, manualIds=null, onChange = () => {} }) {
  const localId = format?.localActorId;
  const localActor = format?.actor?.(localId) ?? format?.actors?.find(actor => actor.actorId === localId);
  if (!localActor || localActor.controllerId !== "human-local") {
    throw new RangeError("A local human actor is required");
  }
  const localHumans = manualIds ?? format.actors.filter(actor =>
    actor.teamId === localActor.teamId && actor.controllerId === "human-local"
  ).map(actor => actor.actorId);
  // A future remote human is deliberately not treated as local or as an AI.
  const mode = manualIds ? "initiative" : localHumans.length === 2 ? "solo-dual" : "human-ai";
  let currentActorId = localId;
  return Object.freeze({
    mode,
    get actorId() { return currentActorId; },
    select(actorId) {
      if (!localHumans.includes(actorId)) {
        return Object.freeze({ ok: false, outcome: "not_local_human", changed: false });
      }
      if (currentActorId === actorId) {
        return Object.freeze({ ok: true, outcome: "already_controlled", changed: false });
      }
      const oldActorId = currentActorId;
      currentActorId = actorId;
      onChange(actorId, oldActorId);
      return Object.freeze({ ok: true, outcome: "control_switched", changed: true });
    }
  });
}

export function resolveCombatPresentationViewV1({
  format,
  actorId
}) {
  if (
    !format ||
    !Array.isArray(format.actors)
  ) {
    throw new TypeError(
      "format must expose actors"
    );
  }

  const localActor = format.actors.find(
    (actor) =>
      actor.actorId === format.localActorId
  );
  const actor = format.actors.find(
    (item) => item.actorId === actorId
  );

  if (!localActor) {
    throw new RangeError(
      "localActorId must reference a declared actor"
    );
  }
  if (!actor) {
    throw new RangeError(
      `Unknown presentation actor: ${actorId}`
    );
  }

  return actor.teamId === localActor.teamId
    ? "player"
    : "opponent";
}

export const AI_START_SPACING_MS = 400;

export function resolveCombatPreviewFormatV1(format) {
  if (!format || typeof format !== "object" || Array.isArray(format)) {
    throw new TypeError(
      "format must be a BattleFormatDefinition"
    );
  }

  const teamEntries = Object.entries(format.teams ?? {});
  if (teamEntries.length !== 2) {
    throw new RangeError(
      "combat preview supports exactly two teams"
    );
  }

  const localTeamEntry = teamEntries.find(([, actorIds]) =>
    Array.isArray(actorIds) &&
    actorIds.includes(format.localActorId)
  );

  if (!localTeamEntry) {
    throw new RangeError(
      "localActorId must belong to a declared team"
    );
  }

  const enemyTeamEntry = teamEntries.find(
    ([teamId]) => teamId !== localTeamEntry[0]
  );

  const localActorIds = localTeamEntry[1];
  const enemyActorIds = enemyTeamEntry?.[1] ?? [];

  // 1 to 7 fighters per side, sides may differ (4 against 1).
  for (const ids of [localActorIds, enemyActorIds]) {
    if (ids.length < 1 || ids.length > 7) {
      throw new RangeError(
        "combat preview supports 1 to 7 fighters per side"
      );
    }
  }

  return Object.freeze({
    localTeamId: localTeamEntry[0],
    enemyTeamId: enemyTeamEntry[0],
    localActorIds: Object.freeze([...localActorIds]),
    enemyActorIds: Object.freeze([...enemyActorIds]),
    allyActorId:
      localActorIds.find(
        (actorId) => actorId !== format.localActorId &&
          !format.actors?.find(actor => actor.actorId === actorId)?.support
      ) ?? null,
    initialTargetId: enemyActorIds[0]
  });
}

// A character flagged « allié dirigé par l'IA » acts on its own while it holds
// any allied place except the player's first one. Read at each use, because the
// member standing in a place changes with switches and replacements.
export function isAiAllyPlaceV1({format,actorId,creatureId,aiAllies}) {
  if (!aiAllies.size || actorId === format.localActorId || !aiAllies.has(creatureId)) return false;
  return format.teamOf(actorId) === format.teamOf(format.localActorId) &&
    format.actor(actorId)?.controllerId !== "human-remote";
}

export function buildCoop2v2AiControllerSpecs({
  format,
  skillIdsByActor
}) {
  if (!format || !Array.isArray(format.actors)) {
    throw new TypeError("format must be a BattleFormatDefinition");
  }
  if (
    !skillIdsByActor ||
    typeof skillIdsByActor !== "object" ||
    Array.isArray(skillIdsByActor)
  ) {
    throw new TypeError("skillIdsByActor must be an object");
  }

  return Object.freeze(
    format.actors
      .filter(
        (actor) =>
          actor.actorId !== format.localActorId &&
          actor.controllerId.startsWith("ai")
      )
      .map((actor) => {
        const skillIds = skillIdsByActor[actor.actorId];
        if (!Array.isArray(skillIds)) {
          throw new RangeError(
            `skillIdsByActor is missing actor: ${actor.actorId}`
          );
        }

        return Object.freeze({
          actorId: actor.actorId,
          targetIds: Object.freeze(
            format.actors
              .filter(
                (target) => target.teamId !== actor.teamId
              )
              .map((target) => target.actorId)
          ),
          skillIds: Object.freeze([...skillIds])
        });
      })
  );
}

// The level comes from the official encounter member, never from species
// defaults or the visual skin. Missing levels stay hidden in the Lab tester.
export function captureCombatActorLevelLabelV1(displayName,level){
  const name=typeof displayName==="string"&&displayName.trim()?displayName:"—";
  return Number.isSafeInteger(level)&&level>=1
    ? name+" · Niv. "+level : name;
}

function normalizedInjectedCombatSource(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError("nativeCombatSource must be an object");
  }

  const format = normalizeBattleFormatDefinition(
    input.battleFormat
  );

  if (!Array.isArray(input.fighters)) {
    throw new TypeError(
      "nativeCombatSource.fighters must be an array"
    );
  }

  const fighterById = new Map(
    input.fighters.map((fighter) => [
      String(fighter?.id ?? ""),
      fighter
    ])
  );

  const fighters = Object.freeze(
    format.actors.map((actor) => {
      const fighter = fighterById.get(actor.actorId);
      if (!fighter) {
        throw new RangeError(
          `nativeCombatSource is missing fighter: ${actor.actorId}`
        );
      }
      return Object.freeze({ ...fighter });
    })
  );

  if (
    !input.skills ||
    typeof input.skills !== "object" ||
    Array.isArray(input.skills)
  ) {
    throw new TypeError(
      "nativeCombatSource.skills must be an object"
    );
  }

  const skills = Object.freeze(
    Object.values(input.skills).map((skill) =>
      normalizeSkillDefinition(skill)
    )
  );
  const skillsById = Object.freeze(
    Object.fromEntries(
      skills.map((skill) => [skill.id, skill])
    )
  );

  const skillIdsByActor = normalizeSkillIdsByActor(
    input.skillIdsByActor,
    format,
    skillsById,
    "nativeCombatSource.skillIdsByActor"
  );

  return Object.freeze({
    format,
    fighters,
    skills,
    skillsById,
    skillIdsByActor,
    roster: input.roster ?? null,
    displayLevelsByRosterMember: input.displayLevelsByRosterMember ?? null,
    displayNamesByRosterMember: input.displayNamesByRosterMember ?? null,
    fighterConfigs: input.fighterConfigs ?? null,
    skillIdsByCreature: input.skillIdsByCreature ?? null,
    ...(input.skillIdsByRosterMember === undefined ? {} : {
      skillIdsByRosterMember: input.skillIdsByRosterMember
    }),
    ...(input.recallPreparationMs === undefined ? {} : { recallPreparationMs: input.recallPreparationMs }),
    gameOptions:
      normalizeCaptureGameOptionsV1(
        input.gameOptions
      ),
    skillSpeedMultiplier:
      input.skillSpeedMultiplier ?? 1
  });
}

// Universe rule « commencer le combat avec la ressource au maximum »
// (metadata.combatResourceV1.startFull): applied by the shared loader, before
// the single CombatSession and roster exist, so real time and both ATB
// systems share it, reserve creatures included. Untouched when the universe
// keeps each creature's own initial energy.
function withCombatResourceStartV1(source, combatResource) {
  const fighters = applyCombatResourceStartV1(combatResource, source.fighters);
  const fighterConfigs = applyCombatResourceStartV1(combatResource, source.fighterConfigs);
  return fighters === source.fighters && fighterConfigs === source.fighterConfigs
    ? source : Object.freeze({ ...source, fighters, fighterConfigs });
}

export async function loadCoop2v2CombatSource({
  nativeCombatSource = null,
  fetchImpl = fetch,
  formatUrl = DATA_URLS.format,
  combatResource = nativeCombatSource?.combatResource
} = {}) {
  if (nativeCombatSource !== null) {
    return withCombatResourceStartV1(normalizedInjectedCombatSource(
      nativeCombatSource
    ), combatResource);
  }

  const [
    rawFormat,
    rawSkillIdsByActor,
    maraileron,
    braisombre,
    loupVolcanique,
    golemMoussu,
    ...rawSkills
  ] = await Promise.all([
    fetchJson(formatUrl, fetchImpl),
    fetchJson(DATA_URLS.skillLoadouts, fetchImpl),
    fetchJson(DATA_URLS.fighters.maraileron, fetchImpl),
    fetchJson(DATA_URLS.fighters.braisombre, fetchImpl),
    fetchJson(DATA_URLS.fighters.loup_volcanique, fetchImpl),
    fetchJson(DATA_URLS.fighters.golem_moussu, fetchImpl),
    ...DATA_URLS.skills.map((url) =>
      fetchJson(url, fetchImpl)
    )
  ]);

  const format = normalizeBattleFormatDefinition(rawFormat);
  const skills = Object.freeze(
    rawSkills.map((skill) =>
      normalizeSkillDefinition(skill)
    )
  );
  const skillsById = Object.freeze(
    Object.fromEntries(
      skills.map((skill) => [skill.id, skill])
    )
  );
  const fighterConfigs = Object.freeze({
    maraileron,
    braisombre,
    loup_volcanique: loupVolcanique,
    golem_moussu: golemMoussu
  });

  const fighters = Object.freeze(
    format.actors.map((actor) => {
      const config =
        fighterConfigs[actor.fighterConfigId];
      if (!config) {
        throw new RangeError(
          `Unknown fighter config: ${actor.fighterConfigId}`
        );
      }
      return Object.freeze({
        ...config,
        id: actor.actorId
      });
    })
  );

  const skillIdsByActor = normalizeSkillIdsByActor(
    rawSkillIdsByActor,
    format,
    skillsById,
    "demo skill loadouts"
  );

  return withCombatResourceStartV1(Object.freeze({
    format,
    fighters,
    skills,
    skillsById,
    skillIdsByActor,
    gameOptions:
      normalizeCaptureGameOptionsV1(),
    skillSpeedMultiplier: 1
  }), combatResource);
}

function requiredElement(root, selector) {
  const element = root.querySelector(selector);
  if (!element) {
    throw new Error(`2v2 element not found: ${selector}`);
  }
  return element;
}

function formatEnergy(value) {
  const rounded = Math.round(Number(value) * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

function relationLabel(relation) {
  if (relation === "ally") {
    return "allié";
  }
  if (relation === "self") {
    return "vous";
  }
  return "ennemi";
}

// The combat UI derives candidate targets from the existing Rules preview;
 // it never owns targeting permissions or an independent availability clock.
export function combatSkillTargetOptionsV1({
  format, actorId, skill, state, previewSkill,
  isPresent = () => true
}) {
  if (typeof previewSkill !== "function") {
    throw new TypeError("previewSkill must be a function");
  }
  const allowedIds = [];
  const availableIds = [];
  const previewsById = {};
  if (!(skill?.targetLocations ?? ["active"]).includes("active")) {
    return Object.freeze({allowedIds:Object.freeze([]),availableIds:Object.freeze([]),previewsById:Object.freeze({})});
  }
  for (const actor of format.actors) {
    const targetId = actor.actorId;
    if (!(Number(state?.fighters?.[targetId]?.hp) > 0) || !isPresent(targetId)) {
      continue;
    }
    if (!isSkillTargetAllowed({ format, actorId, targetId, skill }).ok) {
      continue;
    }
    allowedIds.push(targetId);
    const preview = previewSkill({ actorId, targetId, skill });
    previewsById[targetId] = preview;
    if (preview?.ok) availableIds.push(targetId);
  }
  return Object.freeze({
    allowedIds: Object.freeze(allowedIds),
    availableIds: Object.freeze(availableIds),
    previewsById: Object.freeze(previewsById)
  });
}

// The UI projects canonical Roster candidate previews; no team/HP/damage rules
// are duplicated here. A reserve ref always identifies its exact member.
export function combatSkillReserveTargetOptionsV2({
  format, actorId, skill, rosterSnapshot, previewTarget
}) {
  if (!(skill?.targetLocations ?? ["active"]).includes("reserve") || !rosterSnapshot) return Object.freeze([]);
  if (typeof previewTarget !== "function") throw new TypeError("previewTarget is required");
  const available = [];
  for (const actor of format.actors) {
    const team = rosterSnapshot[actor.actorId];
    if (!team) continue;
    for (const member of team.members) {
      if (member.active || (!(Number(member.hp) > 0) &&
          !skill.effects?.some(effect => effect.kind === "ally_reserve_relay"))) continue;
      const targetRef = Object.freeze({scope:"reserve",teamId:actor.actorId,memberId:member.id});
      const preview = previewTarget({actorId,targetRef,skill});
      if (preview?.ok) available.push(Object.freeze({targetRef,preview,displayName:member.displayName}));
    }
  }
  return Object.freeze(available);
}

// Only the UI chooses an unambiguous target; Combat Rules still validates
// eligibility and Combat Runtime still owns the action commitment.
export function resolveCombatSkillClickTargetV1({
  actorId, skill, selectedTargetId, availableIds
}) {
  const available = Array.isArray(availableIds) ? availableIds : [];
  const relations = skill?.targetRelations ?? ["enemy"];

  // A self-only skill never needs a prior click on the caster.
  if (relations.length === 1 && relations[0] === "self") {
    return available.includes(actorId) ? actorId : null;
  }

  // Self-capable support needs no extra click when only one valid ally exists.
  // Preserve explicit ally-only targeting and any multi-candidate choice.
  if (available.length === 1 &&
      (relations.includes("self") ||
       (relations.length === 1 && relations[0] === "enemy"))) {
    return available[0];
  }

  // Preserve explicit selection for ally-only and multiple-candidate skills.
  return available.includes(selectedTargetId) ? selectedTargetId : null;
}

// Presentation-only projection for the future configurable Combat HUD.
// Loadouts, cooldowns and fighter state remain owned by RosterSession / CombatSession.
export function projectOpponentSkillLoadoutV1({
  enemyActorIds, skillsById, skillIdsFor, actorNameFor, state
}) {
  if(!state?.fighters||!Array.isArray(enemyActorIds)||
     typeof skillIdsFor!=="function"||typeof actorNameFor!=="function")
    throw new TypeError("Opponent skill HUD requires native Combat state and actor adapters");
  return Object.freeze(enemyActorIds.map(actorId=>{
    const fighter=state.fighters[actorId];
    if(!fighter)throw new RangeError("Unknown opponent actor "+actorId);
    const ids=skillIdsFor(actorId)??[];
    if(!Array.isArray(ids))throw new TypeError("Opponent loadout must be an array");
    return Object.freeze({
      actorId, name:String(actorNameFor(actorId)??actorId),
      defeated:Number(fighter.hp)<=0,
      skills:Object.freeze(ids.map(id=>{
        const skill=skillsById[id];
        if(!skill)throw new RangeError("Unknown opponent equipped skill "+id);
        return Object.freeze({
          id, name:skill.name, energyCost:skill.energyCost,
          ultimate:skill.loadoutSlot==="ultimate",
          cooldownMs:skillCooldownRemainingMs(state,actorId,id)
        });
      }))
    });
  }));
}

export async function mountCoop2v2Test({
  root,
  visuals,
  presentationAssets = null,
  fetchImpl = fetch,
  formatUrl = DATA_URLS.format,
  nativeCombatSource = null,
  embeddedBattle = null,
  hudLayout = nativeCombatSource?.hudLayout,
  onHudLayoutStatus = message => { if(message)console.warn(message); },
  hudAuthoring = false,
  onBattleOutcome = () => {},
  initiativeConfig = nativeCombatSource?.initiativeConfig,
  combatStyle = nativeCombatSource?.combatStyle ?? "realtime",
  combatResource = nativeCombatSource?.combatResource,
  aiAllyCreatureIds = nativeCombatSource?.aiAllyCreatureIds ?? [],
  // Positions authored per arena (metadata.combatPlacementsV1).
  combatPlacements = nativeCombatSource?.combatPlacements ?? null,
  arenaId = nativeCombatSource?.arenaId ?? null
}) {
  const aiAllies = new Set(aiAllyCreatureIds);
  const atbStyle = normalizeCombatStyleV1(combatStyle) === "atb-side";
  // Per-universe words for the skill resource (« Énergie ⚡ » by default).
  const policy=atbStyle?normalizeInitiativeV1(initiativeConfig):null;
  const turnDuration=policy?.turnMs??ATB_TURN_MS_V1;
  let queue=null,aiTurn=null;
  const resource = normalizeCombatResourceV1(combatResource);
  const resourceLower = combatResourceLowerV1(resource);
  const authoredHudLayout=normalizeCaptureHudLayoutV1(hudLayout);
  if (typeof onBattleOutcome !== "function") throw new TypeError("onBattleOutcome callback required");
  if (!root || typeof root.querySelector !== "function") {
    throw new TypeError("root must provide querySelector()");
  }
  if (
    !visuals ||
    typeof visuals.setCreatureFor !== "function" ||
    typeof visuals.playEventFor !== "function" ||
    typeof visuals.playApproachFor !== "function" ||
    typeof visuals.getFxAnchorFor !== "function" ||
    typeof visuals.getCollisionModelFor !== "function" ||
    typeof visuals.getCreatureDescriptor !== "function"
  ) {
    throw new TypeError(
      "visuals must provide generic actor slot controls and creature descriptors"
    );
  }

  const {
    format,
    fighters,
    skills,
    skillsById,
    skillIdsByActor,
    roster: rosterDefinition, fighterConfigs, skillIdsByCreature, skillIdsByRosterMember,
    displayLevelsByRosterMember,displayNamesByRosterMember,
    skillSpeedMultiplier, recallPreparationMs, gameOptions
  } = await loadCoop2v2CombatSource({
    nativeCombatSource,
    fetchImpl,
    formatUrl,
    combatResource: resource
  });

  // An embedded host supplies only an already validated, Capture-owned HP
  // snapshot. The Lab still constructs the ONLY CombatSession and controls
  // all rules, state, effects and the single native combat clock.
  const initialHpByActor = embeddedBattle?.initialHpByActor ?? null;
  if(embeddedBattle!==null&&(!initialHpByActor||
     typeof initialHpByActor!=="object"||Array.isArray(initialHpByActor)||
     Object.keys(initialHpByActor).length!==fighters.length||
     fighters.some(fighter=>format.actor(fighter.id).support!=="summon"&&(!Object.prototype.hasOwnProperty.call(initialHpByActor,fighter.id)||
       !Number.isFinite(initialHpByActor[fighter.id])||
       initialHpByActor[fighter.id]<=0||
       initialHpByActor[fighter.id]>fighter.maxHp)))) {
    throw new TypeError("Embedded native Combat HP snapshot must match every active Lab fighter");
  }
  // A reserved summon place starts empty, whatever HP a host computed for it.
  const emptyPlaces = new Set(format.actors.filter(actor=>actor.support==="summon")
    .map(actor=>actor.actorId));
  const nativeFighters = (initialHpByActor===null ? fighters :
    fighters.map(fighter=>({...fighter,initialHp:initialHpByActor[fighter.id]})))
    .map(fighter=>emptyPlaces.has(fighter.id)?{...fighter,initialHp:0}:fighter);
  const session = createCombatSession({
    distance: "medium",
    battleFormat: format,
    fighters: nativeFighters,
    skillSpeedMultiplier
  });
  const encourage = embeddedBattle?.encourage ?? null;
  if (encourage !== null &&
      (!rosterDefinition || !Number.isInteger(encourage.reviveHpPercent) ||
       encourage.reviveHpPercent < 1 || encourage.reviveHpPercent > 100 ||
       !Number.isInteger(encourage.lossRiskPerUsePercent) ||
       encourage.lossRiskPerUsePercent < 0 || encourage.lossRiskPerUsePercent > 100)) {
    throw new RangeError("Invalid embedded Combat Encourager policy");
  }
  const embeddedLifecycle=embeddedBattle===null?null:
    createEmbeddedCombatLifecycleV1({format});

  const arena = requiredElement(root, "[data-combat-arena]");
  const status = requiredElement(root, "[data-combat-live-status]");
  const skillContainer = requiredElement(root, "[data-combat-skills]");
  const energyBar = requiredElement(
    root,
    `[data-combat-energy="${format.localActorId}"]`
  );
  const energyValue = requiredElement(
    root,
    `[data-combat-energy-value="${format.localActorId}"]`
  );
  const energyOrbs = createCombatEnergyOrbsRendererV1({
    host: requiredElement(root, `[data-combat-energy-orbs="${format.localActorId}"]`),
    label: resource.label
  });
  const energyTitle = energyValue.closest?.(".hud__energy-line")?.querySelector("strong");
  if (energyTitle) energyTitle.textContent = "Votre " + resourceLower;
  const dodgeButton =
    root.querySelector("[data-combat-dodge]");
  const reactionIcon = dodgeButton?.querySelector("[data-combat-reaction-icon]") ?? null;
  const reactionColorIcon = dodgeButton?.querySelector("[data-combat-reaction-icon-color]") ?? null;
  const reactionIconShell = dodgeButton?.querySelector("[data-combat-reaction-icon-shell]") ?? null;
  const dodgeCharges =
    root.querySelector(
      "[data-combat-dodge-charges]"
    );
  const dodgeRecharge =
    root.querySelector(
      "[data-combat-dodge-recharge]"
    );
  // Resolve at the moment of use: roster recall and solo-dual control both
  // change which creature owns the action. No global dodge singleton.
  function defensiveActionFor(actorId) {
    const creatureId = actorMeta(actorId)?.creatureId;
    const personal = creatureId == null ? null :
      fighterConfigs?.[creatureId]?.defensiveReaction ?? null;
    if (personal !== null) {
      if (personal.type === "none") return null;
      const actionId = captureCreatureReactionActionIdV1(
        creatureId, personal.type
      );
      return Object.freeze({
        type: personal.type,
        iconAssetId: personal.iconAssetId ?? null,
        label: personal.type === "defense" ? "Défense" : "Esquive",
        skill: personal.type === "dodge" ?
          buildCaptureDodgeReactionSkillV1({
            ...gameOptions,
            dodge: {
              enabled: true,
              maxCharges: personal.maxCharges,
              rechargeMs: personal.rechargeMs,
              activeWindowMs: personal.activeWindowMs
            }
          }) : null,
        recharge: Object.freeze({
          actionId,
          maxCharges: personal.maxCharges,
          rechargeMs: personal.rechargeMs
        }),
        activeWindowMs: personal.activeWindowMs
      });
    }
    // Unedited legacy creature exports retain the old global rules.
    const legacySkill = buildCaptureDodgeReactionSkillV1(gameOptions);
    return legacySkill === null ? null : Object.freeze({
      type: "dodge",
      iconAssetId: null,
      label: "Esquive",
      skill: legacySkill,
      recharge: Object.freeze({
        actionId: legacySkill.id,
        maxCharges: gameOptions.dodge.maxCharges,
        rechargeMs: gameOptions.dodge.rechargeMs
      }),
      activeWindowMs: captureDodgeActiveWindowMsV1(gameOptions)
    });
  }

  const previewFormat =
    resolveCombatPreviewFormatV1(format);
  // The HTML preview class is shared by 1v1 and 2v2. Only the actual
  // BattleFormat may opt into 2v2-only landscape presentation.
  arena.dataset.combatActiveCount = String(previewFormat.localActorIds.length);
  // UI ownership only: the same two actor slots keep separate state/actions.
  const controlledLabel = root.querySelector("[data-combat-controlled-name]");
  const manualIds=policy?previewFormat.localActorIds.filter((id,i)=>
    !format.actor(id).support && format.actor(id).controllerId!=="human-remote" && (policy.control==="manual" ||
      (policy.control==="hybrid" && policy.manual[i]))):null;
  const localControl = createLocalControlSelectionV1({
    manualIds,
    format,
    onChange(nextActorId) {
      pendingSkillId = null;
      renderLocalSkills();
      renderState();
      setStatus("Tu contrôles maintenant " + (actorMeta(nextActorId)?.displayName ?? nextActorId) + ".", "accent");
    }
  });
  const controlledActorId = () => localControl.actorId;
  const isAiAlly = actorId => isAiAllyPlaceV1({
    format, actorId, creatureId: actorMeta(actorId)?.creatureId, aiAllies });
  root.dataset.localControlMode = localControl.mode;
  const allyActorId = previewFormat.allyActorId;
  const allyIcon =
    allyActorId === null
      ? null
      : requiredElement(
          root,
          "[data-ally-creature-icon]"
        );

  // Up to 7 fighters per side: extra actors get cloned slots and HUD cards.
  ensureCombatCrowdSlotsV1({root,teams:[previewFormat.localActorIds,previewFormat.enemyActorIds]});
  applyCombatCrowdLayoutV1({root,localActorIds:previewFormat.localActorIds,enemyActorIds:previewFormat.enemyActorIds});
  applyCombatPlacementsV1({root,localActorIds:previewFormat.localActorIds,enemyActorIds:previewFormat.enemyActorIds,
    placements:combatPlacements,arenaId});
  arena.dataset.localCount=String(previewFormat.localActorIds.length);
  arena.dataset.enemyCount=String(previewFormat.enemyActorIds.length);

  const fighterContainers = Object.fromEntries(
    format.actors.map((actor) => [
      actor.actorId,
      requiredElement(
        root,
        `[data-demo-slot="${actor.actorId}"]`
      )
    ])
  );

  const combatEntityOverlay=createCombatEntityOverlayV1({fighterContainers,arenaHost:arena,
    teamOf:actorId=>format.teamOf(actorId),
    assetForId:assetId=>presentationAssets?.visualAsset?.(assetId)??null
  });

  const motionAnchors = Object.fromEntries(
    format.actors.map((actor) => [
      actor.actorId,
      requiredElement(
        fighterContainers[actor.actorId],
        "[data-demo-motion]"
      )
    ])
  );

  const decoyOverlay=createDomDecoyOverlayV1({
    fighterContainers,applySpriteVisual,
    appearanceFor:actorId=>visuals.getMovementAppearanceFor?.(actorId)??null,
    formationFor:(_actorId,statuses)=>skillsById[statuses[0]?.sourceSkillId]?.decoyFormation??null,
    onChoose:({actorId,decoyId})=>decoyId===null
      ?selectTarget(actorId):selectDecoy(actorId,decoyId)
  });

  const hpRefs = Object.fromEntries(
    format.actors.map((actor) => [
      actor.actorId,
      {
        bar: requiredElement(
          root,
          `[data-combat-hp="${actor.actorId}"]`
        ),
        value: requiredElement(
          root,
          `[data-combat-hp-value="${actor.actorId}"]`
        ),
        statusHost: requiredElement(
          root,
          `[data-combat-status-icons="${actor.actorId}"]`
        )
      }
    ])
  );

  const actionRefs = Object.fromEntries(
    format.actors.map((actor) => [
      actor.actorId,
      requiredElement(
        root,
        `[data-combat-action="${actor.actorId}"]`
      )
    ])
  );

  const chargeRefs = Object.fromEntries(
    format.actors.map((actor) => [
      actor.actorId,
      requiredElement(
        root,
        `[data-combat-actor-charge="${actor.actorId}"]`
      )
    ])
  );

  const chargePresenters = Object.fromEntries(
    Object.entries(chargeRefs).map(([actorId, bar]) => [
      actorId,
      createCombatCastChargePresenterV1({
        bar, showSkillIcon:previewFormat.enemyActorIds.includes(actorId)
      })
    ])
  );

  const cleanups = [];
  const skillRefs = new Map();
  // A copied skill's original media is authoritative for the whole native
  // cast/release/impact. The slot itself returns to Rémanence after activation.
  const inFlightEchoByActor=new Map();
  const targetPulseTimers = new Map();
  let disposed = false;
  let selectedTargetId = previewFormat.initialTargetId;
  let selectedDecoyId = null;
  let pendingSkillId = null;
  // The inspected enemy caster is distinct from the selected bench target.
  // This is a read-only UI intent; RosterSession validates the actual member.
  let pendingReserveEcho = null;
  // Only the selected reserve reference lives in UI; CombatRuntime owns the
  // entire clock/reactions, and RosterSession owns all applied bench effects.
  const pendingTimedReserveByActor = new Map();
  let runtime = null;
  let atbAvailableSkillIds = [];
  let atbGate = null;
  let rosterController = null;
  let rosterPanel = null;
  const koTransitions = new Set();
  let pendingEncourage = null;
  let announcedBattleOutcome = null;
  function announceBattleOutcome(outcome) {
    if (disposed || announcedBattleOutcome !== null ||
        !["victory","defeat","draw"].includes(outcome)) return;
    announcedBattleOutcome=outcome;
    try { onBattleOutcome(outcome); }
    catch (error) { console.warn("Présentation audio du résultat indisponible",error); }
  }
  // The existing embedded Combat lifecycle settles before KO animations finish.
  // Subscribe before the host gets its completion Promise; do not infer results.
  if (embeddedLifecycle) {
    void embeddedLifecycle.completion.then(({outcome}) => {
      if (outcome === "victory" || outcome === "defeat")
        announceBattleOutcome(outcome);
    });
  }
  let aiDecisionQueued = false;

  for (const actor of format.actors) {
    visuals.setCreatureFor(
      actor.actorId,
      actor.creatureId,
      { displayName: actor.displayName }
    );
  }

  if (allyActorId !== null) {
    const allyDescriptor = visuals.getCreatureDescriptor(
      format.actor(allyActorId).creatureId
    );
    allyIcon.src = allyDescriptor.iconUrl;
    allyIcon.dataset.assetId = allyDescriptor.id;
  }
  // Crowded side: the cloned ally cards (third fighter and up) get their portrait too.
  for (const actorId of previewFormat.localActorIds) {
    const icon = root.querySelector(`.squad-card--command-ally[data-preview-actor-ui="${actorId}"] .squad-card__creature-icon`);
    if (!icon || actorId === allyActorId) continue;
    const descriptor = visuals.getCreatureDescriptor(format.actor(actorId).creatureId);
    icon.src = descriptor.iconUrl;
    icon.dataset.assetId = descriptor.id;
  }

  function presentationForActorSkill(
    skillId,
    context = {}
  ) {
    const sourceActorId =
      (["impact", "clash-impact"].includes(context.fxType) ? context.targetView : null) ??
      context.sourceActorId ??
      context.sourceView ??
      null;

    const view =
      sourceActorId === null
        ? (context.view ?? "player")
        : resolveCombatPresentationViewV1({
            format,
            actorId: sourceActorId
          });

    const caster=context.sourceActorId ?? context.sourceView ?? null;
    const nativeSkillId=skillsById[skillId]?.echoCopy && caster !== null
      ? (inFlightEchoByActor.get(caster)??skillId) : skillId;
    return (
      presentationAssets?.presentationForSkill?.(
        nativeSkillId,
        {
          ...context,
          sourceActorId,
          view
        }
      ) ?? null
    );
  }

  const combatAudio = createDomCombatAudio({
    presentationForCreature(actorSlot) {
      return visuals.getCreatureAudioFor?.(actorSlot) ?? null;
    },
    resolveAudioAsset(assetId) {
      return presentationAssets?.audioAsset?.(assetId) ?? null;
    },
    presentationForSkill(skillId, context = {}) {
      return presentationForActorSkill(
        skillId,
        context
      );
    },
  });

  const zoneAudio = createPersistentZoneAudioSyncV1({
    audio: combatAudio
  });

  const fx = createDomSkillFxRenderer({
    arena,
    onProjectileContact(contact) {
      if (!contact.waveMultiTarget) return runtime?.reportActionContact(contact) ?? null;
      return runtime?.reportExpandingWaveTargetContact(contact) ?? null;
    },
    onProjectileClashContact(contact) {
      return runtime?.reportProjectileClashContact(contact) ?? null;
    },
    targetCollisionModelFor(slotId) {
      return visuals.getCollisionModelFor(slotId);
    },
    barrierCollisionRectsFor({sourceActorId,targetActorId,kind}) {
      return combatEntityOverlay.collisionRectsFor({sourceActorId,targetActorId,kind});
    },
    sourceSpriteFor(slotId) {
      // The movement atlas is authoritative for a visible herd, including
      // the real caster. Attack artwork is a fallback for old creatures.
      return {
        attack:visuals.getAttackAppearanceFor?.(slotId)??null,
        movement:visuals.getMovementAppearanceFor?.(slotId)??null
      };
    },
    sourceMotionFor(slotId) { return motionAnchors[slotId]??null; },
    waveTargetsFor(fromSlot) {
      // This is only a list of visible opponent models. The Runtime
      // independently enforces valid active enemy targets.
      if (previewFormat.enemyActorIds.length !== 2) return [];
      return format.actors
        .filter(actor => format.teamOf(actor.actorId) !== format.teamOf(fromSlot))
        .map(actor => actor.actorId);
    },
    anchors: motionAnchors,
    targetAnchors: fighterContainers,
    targetAnchorFor(slotId) {
      return visuals.getVisibleTargetRectFor(
        slotId
      );
    },
    restingOffsetFor(slotId) {
      return visuals.getRestingOffsetFor?.(slotId) ?? null;
    },
    sourceAnchorFor(actorId, anchorName) {
      return visuals.getFxAnchorFor(actorId, anchorName);
    },
    playCameraFx(plan) {
      return visuals.playCameraFx?.(plan) ?? {
        status: "ignored",
        finished: Promise.resolve({
          status: "ignored"
        })
      };
    },
    presentationForSkill(skillId, context = {}) {
      return presentationForActorSkill(
        skillId,
        context
      );
    }
  });

  const statusFx =
    typeof visuals.getStatusPresentationTargetFor ===
      "function" &&
    typeof presentationAssets?.statusPresentationFor ===
      "function"
      ? createDomStatusFxRenderer({
          ...(atbStyle ? { turnMs: turnDuration } : {}),
          targetFor(actorId) {
            return {
              ...visuals.getStatusPresentationTargetFor(
                actorId
              ),
              statusHost:
                hpRefs[actorId]?.statusHost ??
                null
            };
          },
          statusPresentationFor(statusId, context = {}) {
            return (
              presentationAssets.statusPresentationFor(
                statusId,
                {
                  ...context,
                  view: resolveCombatPresentationViewV1({ format, actorId: context.actorId
                }
              ) }
              )
            );
          },
          skillPresentationFor(skillId, context = {}) {
            return presentationForActorSkill(
              skillId,
              context
            );
          },
          skillDefinitionFor(skillId) {
            return skillsById[skillId] ?? null;
          }
        })
      : null;

  // Short skill announcements and effect texts (presentation only).
  const callouts = createDomCombatCalloutsV1({
    arena,
    anchorFor: (actorId) => fighterContainers[actorId] ?? null,
    resolveSkillDefinition: (skillId) => skillsById[skillId] ?? null
  });

  const damageFeedback =
    typeof visuals.getStatusPresentationTargetFor ===
      "function"
      ? createDomDamageFeedbackRenderer({
          targetFor(actorId) {
            return visuals.getStatusPresentationTargetFor(
              actorId
            );
          }
        })
      : null;

  const presenter = createCombatResolutionPresenter({
    visuals,
    fx,
    audio: combatAudio,
    barrierRectsFor({sourceActorId,targetActorId,kind}) {
      return combatEntityOverlay.collisionRectsFor({sourceActorId,targetActorId,kind});
    },
    onActionContact(contact) {
      return runtime?.reportActionContact(contact) ?? null;
    },
    onActionTravelEnd(approach) {
      return runtime?.reportGroundApproachEnd(approach) ?? null;
    }
  });

  function listen(element, type, handler) {
    element.addEventListener(type, handler);
    cleanups.push(() =>
      element.removeEventListener(type, handler)
    );
  }

  function setStatus(message, tone = "info") {
    status.textContent = message;
    status.dataset.tone = tone;
  }

  // This collapsible HUD widget is read-only and can later be moved by the
  // canonical layout editor. It never becomes a command or a second loadout.
  const opponentSkillPanel=root.querySelector("[data-combat-enemy-skills]");
  const opponentSkillHost=opponentSkillPanel?.querySelector("[data-combat-enemy-skills-list]");
  const opponentReservePanel=root.querySelector("[data-combat-enemy-reserves]");
  let opponentSkillPaintSignature="";
  function renderOpponentSkillLoadouts(state=session.snapshot()) {
    if(!opponentSkillPanel?.open||!opponentSkillHost)return;
    const rows=projectOpponentSkillLoadoutV1({
      enemyActorIds:previewFormat.enemyActorIds,skillsById,
      skillIdsFor:actorId=>rosterController?.skillIdsFor(actorId)??skillIdsByActor[actorId],
      actorNameFor:actorId=>actorMeta(actorId)?.displayName, state
    });
    const signature=JSON.stringify(rows);
    if(signature===opponentSkillPaintSignature)return;
    opponentSkillPaintSignature=signature;
    const doc=root.ownerDocument;
    const fragment=doc.createDocumentFragment();
    for(const group of rows){
      const section=doc.createElement("section");
      section.className="combat-enemy-skill-group";
      section.dataset.opponentActorId=group.actorId;
      const title=doc.createElement("strong");
      title.textContent=group.name+(group.defeated?" · KO":"");
      section.append(title);
      if(group.skills.length===0){
        const message=doc.createElement("small");
        message.textContent="Aucune capacité équipée";
        section.append(message);
      }
      for(const skill of group.skills){
        const item=doc.createElement("div");
        item.className="combat-enemy-skill";
        item.dataset.opponentSkill=skill.id;
        item.dataset.recharging=skill.cooldownMs>0?"true":"false";
        const url=opponentSkillIconUrl(group.actorId,skill.id);
        if(url){
          const image=doc.createElement("img");
          image.src=url;
          image.alt="";
          image.setAttribute("aria-hidden","true");
          item.append(image);
        }
        const body=doc.createElement("span");
        const name=doc.createElement("strong");
        name.textContent=skill.name;
        const info=doc.createElement("small");
        info.textContent=(skill.ultimate?"Ultime · ":"")+
          "Coût "+skill.energyCost+" "+resourceLower+" · "+
          (group.defeated?"KO":skill.cooldownMs>0
            ?"Recharge "+(atbStyle?Math.ceil(skill.cooldownMs/turnDuration)+" t":Math.ceil(skill.cooldownMs/1000)+" s")
            :"Hors recharge");
        body.append(name,info);
        item.append(body);
        section.append(item);
      }
      fragment.append(section);
    }
    opponentSkillHost.replaceChildren(fragment);
  }
  if(opponentSkillPanel){
    listen(opponentSkillPanel,"toggle",()=>{
      if(opponentSkillPanel.open){
        if(opponentReservePanel?.open)opponentReservePanel.open=false;
        renderOpponentSkillLoadouts();
      }
    });
    if(opponentReservePanel)listen(opponentReservePanel,"toggle",()=>{
      if(opponentReservePanel.open&&opponentSkillPanel.open)
        opponentSkillPanel.open=false;
    });
  }

  const opponentSkillIconCache=new Map();
  function opponentSkillIconUrl(actorId,skillId) {
    if (!previewFormat.enemyActorIds.includes(actorId) || !skillId) return null;
    const key=actorId+"::"+skillId;
    if (!opponentSkillIconCache.has(key)) {
      const url=presentationForActorSkill(skillId,{sourceActorId:actorId})?.icon?.url
        ?? presentationAssets?.asset?.("core:icon-skill-"+skillId+"-01")?.url
        ?? null;
      opponentSkillIconCache.set(key,url);
    }
    return opponentSkillIconCache.get(key);
  }
  function setCharge(actorId, snapshot = {}) {
    chargePresenters[actorId]?.render(snapshot);
  }

  function actorState(actorId, state = session.snapshot()) {
    return state.fighters[actorId] ?? null;
  }

  function actorMeta(actorId) {
    const actor = format.actor(actorId);
    const member = rosterController?.activeMember(actorId);
    return member ? { ...actor, displayName: member.displayName, creatureId: member.creatureId } : actor;
  }

  function isAlive(actorId, state = session.snapshot()) {
    return Number(actorState(actorId, state)?.hp) > 0 && (rosterController === null || rosterController.isPresent(actorId));
  }

  function targetNodes(actorId) {
    return [
      ...root.querySelectorAll(
        `[data-target-actor="${actorId}"]`
      )
    ];
  }

  function clearTargetPulses() {
    for (const [actorId, timerId] of targetPulseTimers) {
      globalThis.clearTimeout(timerId);
      fighterContainers[actorId]?.removeAttribute(
        "data-target-pulse"
      );
    }
    targetPulseTimers.clear();
  }

  function pulseTarget(actorId) {
    const fighter = fighterContainers[actorId];
    if (!fighter) {
      return;
    }

    clearTargetPulses();
    fighter.dataset.targetPulse = "true";

    const timerId = globalThis.setTimeout(() => {
      targetPulseTimers.delete(actorId);
      if (!disposed) {
        fighter.removeAttribute("data-target-pulse");
      }
    }, 680);

    targetPulseTimers.set(actorId, timerId);
  }

  function effectiveSlotSkillV1(skill){
    if(!skill?.echoCopy)return skill;
    const received=session.inspectMemorizedEcho({actorId:controlledActorId()});
    if(!received?.skill)return skill;
    const projection=projectNativeSkillEchoV1({
      echoSkill:skill,sourceSkill:received.skill,
      actorId:controlledActorId(),targetId:selectedTargetId
    });
    return projection.ok?projection.skill:skill;
  }

  function reserveSkillTargetOptions(skill) {
    const projected=pendingReserveEcho?.skillId===skill?.id
      ? pendingReserveEcho.projectedSkill : skill;
    return combatSkillReserveTargetOptionsV2({
      format, actorId:controlledActorId(), skill:projected,
      rosterSnapshot:rosterController?.snapshot() ?? null,
      previewTarget:args=>rosterController.previewSkillOnTarget(args)
    });
  }

  function skillTargetOptions(skill, state = session.snapshot()) {
    return combatSkillTargetOptionsV1({
      format,
      actorId: controlledActorId(),
      skill:effectiveSlotSkillV1(skill),
      state,
      previewSkill: ({ actorId, targetId, skill }) => {
        const ordinary=session.previewSkill({actorId,targetId,skill});
        if(!skill.echoCopy || ordinary.outcome!=="copy_reserve_requires_member_selection" ||
           !rosterController)return ordinary;
        const inspected=session.inspectEchoSource({actorId,targetId,skill});
        if(!inspected.ok || !inspected.reserveMemberRequired)return ordinary;
        const legal=combatSkillReserveTargetOptionsV2({
          format,actorId,skill:inspected.skill,
          rosterSnapshot:rosterController.snapshot(),
          previewTarget:args=>rosterController.previewSkillOnTarget(args)
        });
        return legal.length>0
          ? Object.freeze({ok:true,outcome:"copy_reserve_selection_required"})
          : ordinary;
      },
      isPresent: actorId =>
        rosterController === null || rosterController.isPresent(actorId)
    });
  }

  function renderControlledSelection() {
    const isDual = Boolean(queue?.selected) || localControl.mode === "solo-dual";
    if (controlledLabel) {
      controlledLabel.hidden = !isDual;
      if (isDual) controlledLabel.textContent = "Commandes : " +
        (actorMeta(controlledActorId())?.displayName ?? controlledActorId());
    }
    for (const actor of format.actors) {
      for (const node of targetNodes(actor.actorId)) {
        node.dataset.controlledActor = isDual && actor.actorId === controlledActorId() ? "true" : "false";
      }
    }
  }

  function renderTargetSelection() {
    if(selectedDecoyId && !activeDecoyForV1(session.snapshot(),selectedTargetId,selectedDecoyId)) selectedDecoyId=null;
    const armedSkill = pendingSkillId === null
      ? null : skillRefs.get(pendingSkillId)?.skill ?? null;
    const candidates = armedSkill
      ? new Set(skillTargetOptions(armedSkill).availableIds)
      : new Set();
    for (const actor of format.actors) {
      const relation = targetRelation({
        format,
        actorId: controlledActorId(),
        targetId: actor.actorId
      });

      for (const node of targetNodes(actor.actorId)) {
        node.dataset.targetSelected =
          actor.actorId === selectedTargetId
            ? "true"
            : "false";
        node.dataset.targetRelation = relation;
        node.dataset.skillTargetCandidate =
          candidates.has(actor.actorId) ? "true" : "false";
      }
    }
  }

  // The opponents' resource pool is shown under each enemy life bar
  // (read-only projection of Combat State; crowd clones included).
  const enemyEnergyNodes=new Map();
  for(const actorId of previewFormat.enemyActorIds){
    const hpLine=root.querySelector(`[data-combat-hp="${actorId}"]`)?.closest?.(".squad-card__hp");
    if(!hpLine?.after)continue;
    const line=root.ownerDocument.createElement("span");
    line.className="squad-card__energy";
    line.dataset.combatEnemyEnergy=actorId;
    hpLine.after(line);
    enemyEnergyNodes.set(actorId,line);
  }
  function renderEnemyEnergy(state){
    for(const [actorId,line] of enemyEnergyNodes){
      const fighter=state.fighters[actorId];
      if(!fighter)continue;
      const text=`${resource.icon} ${formatEnergy(fighter.energy)} / ${formatEnergy(fighter.maxEnergy)}`;
      if(line.textContent===text)continue;
      line.textContent=text;
      line.setAttribute("aria-label",resource.label+" adverse : "+formatEnergy(fighter.energy)+" sur "+formatEnergy(fighter.maxEnergy));
    }
  }

  function renderState(state = session.snapshot()) {
    decoyOverlay.render(state);
    statusFx?.sync(state);
    callouts.observeStatuses(state);
    combatEntityOverlay.render(state);
    for (const actor of format.actors) {
      // One read-only HUD projection: exact instance level from Capture's
      // official encounter, also after recall, switch and KO replacement.
      const activeMember=rosterController?.activeMember(actor.actorId);
      const level=activeMember
        ? displayLevelsByRosterMember?.[actor.actorId]?.[activeMember.id]
        : null;
      const heading=captureCombatActorLevelLabelV1(
        (activeMember&&displayNamesByRosterMember?.[actor.actorId]?.[activeMember.id])??
         actorMeta(actor.actorId)?.displayName,level);
      for(const card of targetNodes(actor.actorId)){
        if(!card.classList?.contains("squad-card"))continue;
        const title=card.querySelector("strong");
        if(title&&title.textContent!==heading)title.textContent=heading;
      }
      const fighter = state.fighters[actor.actorId];
      const refs = hpRefs[actor.actorId];
      refs.bar.max = fighter.maxHp;
      refs.bar.value = fighter.hp;
      refs.value.textContent =
        `${Math.round(fighter.hp)} / ${Math.round(fighter.maxHp)} PV`;

      const defeated = Number(fighter.hp) <= 0;
      for (const node of targetNodes(actor.actorId)) {
        node.dataset.defeated = defeated ? "true" : "false";
      }
    }

    const local = state.fighters[controlledActorId()];
    renderEnemyEnergy(state);
    energyBar.max = local.maxEnergy;
    energyBar.value = local.energy;
    energyValue.textContent =
      `${formatEnergy(local.energy)} / ${formatEnergy(local.maxEnergy)}${resource.icon}`;
    energyOrbs.render({
      energy: local.energy,
      maxEnergy: local.maxEnergy
    });

    fx.syncPersistentZones(
      state.persistentZones ?? []
    );
    const mines=fx.syncScheduledMines(state);
    for(const mine of mines.triggered)
      combatAudio.play({type:"impact",skillId:mine.skillId,
        actorSlot:mine.actorId,targetSlot:mine.targetId,loop:false});
    zoneAudio.sync(
      state.persistentZones ?? []
    );
    renderAvailability();
    renderTargetSelection();
    renderControlledSelection();
    rosterPanel?.render();
    renderOpponentSkillLoadouts(state);
  }

  // Réserve commune (initiative individuelle) : les places du même camp tenues sur cet
  // appareil partagent leurs bancs. Le banc d'un joueur distant reste le sien.
  function sharedReserveFrom(actorId){
    if(!policy?.sharedReserve)return [];
    if(format.actor(actorId)?.support)return [];
    const side=format.teamOf(actorId);
    return format.actors.filter(a=>!a.support&&a.actorId!==actorId&&format.teamOf(a.actorId)===side&&
      a.controllerId!=="human-remote"&&format.actor(actorId)?.controllerId!=="human-remote").map(a=>a.actorId);
  }

  function initiativeLocked(){
    if(!policy)return false;
    if(queue?.selected!==controlledActorId()||koTransitions.size>0)return true;
    // Actif : les jauges continuent et le joueur choisit pendant que les autres agissent ;
    // seule sa propre action en cours le bloque. Attente : une action à la fois.
    if(policy.mode==="active")return runtime.hasActiveActionFor(controlledActorId());
    return aiTurn!==null || runtime.activeActions.length>0;
  }

  function renderAvailability() {
    if (!runtime) {
      return;
    }

    const state = session.snapshot();
    const localAlive = isAlive(controlledActorId(), state);
    const lockedByAction = initiativeLocked() ||
      runtime.hasActiveActionFor(controlledActorId()) ||
      (localControl.mode !== "solo-dual" && runtime.activeActions.some(action =>
        action.actionType === "command" && action.command.kind !== "switch"
      ));

    if (pendingSkillId !== null) {
      const pending = skillRefs.get(pendingSkillId)?.skill;
      if (!pending || lockedByAction ||
        (skillTargetOptions(pending, state).availableIds.length === 0 && reserveSkillTargetOptions(pending).length === 0)) {
        pendingSkillId = null;
      }
    }

    atbAvailableSkillIds = [];
    for (const { button, cooldown, skill } of skillRefs.values()) {
      const options = skillTargetOptions(skill, state);
      const reserveOptions = reserveSkillTargetOptions(skill);
      const preview = options.previewsById[selectedTargetId] ??
        options.previewsById[options.allowedIds[0]] ?? reserveOptions[0]?.preview ?? { ok: false };
      const resolvedTargetId = resolveCombatSkillClickTargetV1({
        actorId: controlledActorId(), skill:effectiveSlotSkillV1(skill),
        selectedTargetId, availableIds: options.availableIds
      });
      button.dataset.targetRequired =
        reserveOptions.length > 0 || (options.availableIds.length > 0 && resolvedTargetId === null)
          ? "true" : "false";
      button.dataset.targeting =
        pendingSkillId === skill.id ? "true" : "false";
      const statMissing = preview?.outcome === "no_stat_points";
      if(skill.echoCopy){
        const memory=session.inspectMemorizedEcho({actorId:controlledActorId()});
        const original=memory?.skill??null;
        const nativeIcon=button.dataset.originalIconUrl??"";
        const copyIcon=original
          ? presentationForActorSkill(original.id,{sourceActorId:controlledActorId()})?.icon?.url
          : null;
        const selectedIcon=copyIcon??nativeIcon;
        for(const image of button.querySelectorAll(".action-option__icon")){
          if(selectedIcon && image.src!==selectedIcon)image.src=selectedIcon;
        }
        const name=button.querySelector("strong");
        if(name)name.textContent=original?.name??skill.name;
        button.dataset.echoSourceSkillId=original?.id??"";
        button.dataset.echoReady=original?"true":"false";
      }
      button.title = statMissing
        ? `Invocation impossible : ${preview.statId} = 0 point`
        : button.dataset.targetRequired === "true"
          ? skill.name + " — choisir une cible autorisée"
          : skill.name;

      // The CombatState owns each deadline, even while another action makes
      // previewSkill report 'busy'. Never derive the HUD timer from that preview.
      const remainingCooldownMs = skillCooldownRemainingMs(
        state, controlledActorId(), skill.id);
      const remainingSeconds = Math.ceil(remainingCooldownMs / 1000);
      const totalCooldownMs =
        Math.max(0, Number(skill.cooldownMs) || 0);
      const cooldownProgress =
        remainingCooldownMs > 0 && totalCooldownMs > 0
          ? Math.max(
              0,
              Math.min(
                1,
                1 - remainingCooldownMs / totalCooldownMs
              )
            )
          : 1;

      cooldown.textContent = statMissing
        ? `${preview.statId} : 0 point — mur impossible`
        : remainingSeconds > 0
          ? (atbStyle ? Math.ceil(remainingCooldownMs / turnDuration) + " t" : remainingSeconds + " s")
          : "";
      if(skill.echoCopy){
        const sourceId=button.dataset.echoSourceSkillId;
        button.title=sourceId
          ? "Rémanence : compétence reçue "+button.querySelector("strong")?.textContent+
            " · 1 copie, effets natifs, dégâts Ombre"
          : "Rémanence : attends de subir une compétence compatible";
      }
      if (remainingSeconds > 0) button.title += " · recharge dans " + (atbStyle
        ? Math.ceil(remainingCooldownMs / turnDuration) + " tour(s)" : remainingSeconds + " s");
      cooldown.hidden = !statMissing && remainingCooldownMs <= 0;
      button.dataset.combatCooldown =
        remainingCooldownMs > 0
          ? String(remainingSeconds)
          : "";
      button.dataset.cooldownActive =
        remainingCooldownMs > 0 ? "true" : "false";
      button.style.setProperty(
        "--cooldown-progress",
        String(cooldownProgress)
      );

      const chargePreview = runtime.previewChargedSkillRetrigger({
        actorId:controlledActorId(),skillId:skill.id
      });
      const canCharge = chargePreview.ok;
      const owned = runtime.activeActionFor(controlledActorId());
      const charge = owned?.actionId === skill.id ? owned.chargeState : null;
      if (charge && !owned.released) {
        cooldown.textContent = chargePreview.outcome === "charge_preparing"
          ? `Charge ${charge.chargeCount}/${charge.maxCharges} · ${(chargePreview.remainingCastMs/1000).toFixed(1)} s`
          : canCharge ? `Renforcer ${charge.chargeCount}/${charge.maxCharges}`
          : chargePreview.outcome === "insufficient_energy" ? combatResourceShortageV1(resource)
          : `Charge ${charge.chargeCount}/${charge.maxCharges}`;
        cooldown.hidden = false;
        button.dataset.cooldownActive = "false";
      }
      button.disabled =
        !localAlive || (!canCharge && (lockedByAction ||
          (options.availableIds.length === 0 && reserveOptions.length === 0)));
      if (!button.disabled && preview?.ok === true && remainingCooldownMs <= 0)
        atbAvailableSkillIds.push(skill.id);
    }

    if (dodgeButton) {
      const reaction = defensiveActionFor(controlledActorId());
      const enabled = reaction !== null;
      dodgeButton.hidden = !enabled;
      if (!enabled) {
        dodgeButton.dataset.cooldownActive = "false";
        dodgeButton.dataset.cooldownExhausted = "false";
        dodgeButton.style.setProperty("--cooldown-progress", "1");
      }
      if (enabled) {
        const label = dodgeButton.querySelector("strong");
        if (label) label.textContent = reaction.label;
        if (reactionIcon) {
          const iconId = captureReactionIconAssetIdV1(reaction);
          const asset = iconId && typeof presentationAssets?.asset === "function"
            ? presentationAssets.asset(iconId) : null;
          const url = asset?.url;
          const hasIcon = typeof url === "string" && url !== "";
          reactionIcon.hidden = !hasIcon;
          if (reactionColorIcon) reactionColorIcon.hidden = !hasIcon;
          if (reactionIconShell) reactionIconShell.hidden = !hasIcon;
          for (const icon of [reactionIcon, reactionColorIcon]) {
            if (!icon) continue;
            if (!hasIcon) icon.removeAttribute("src");
            else if (icon.getAttribute("src") !== url) icon.src = url;
          }
        }
        const availability =
          runtime.rechargeableActionAvailability({
            actorId:
              controlledActorId(),
            ...reaction.recharge
          });

        const windowStatus =
          runtime.rechargeableReactionWindowStatus({
            actorId:
              controlledActorId(),
            recharge:
              reaction.recharge,
            activeWindowMs:
              reaction.activeWindowMs
          });

        dodgeButton.disabled =
          !localAlive ||
          lockedByAction ||
          windowStatus.active ||
          availability.charges <= 0;
        dodgeButton.dataset.active =
          windowStatus.active
            ? "true"
            : "false";
        // Same clockwise color-return fraction as ordinary skill buttons.
        // A charge still recharges while remaining charges are usable.
        const clock = captureReactionRechargeClockV1(availability);
        dodgeButton.dataset.cooldownActive = clock.active ? "true" : "false";
        dodgeButton.dataset.cooldownExhausted = clock.exhausted ? "true" : "false";
        dodgeButton.style.setProperty("--cooldown-progress", String(clock.progress));

        if (dodgeCharges) {
          dodgeCharges.textContent =
            availability.charges +
            " / " +
            availability.maxCharges;
        }

        if (dodgeRecharge) {
          const recharging =
            availability.nextRechargeMs > 0;
          const showingStatus =
            windowStatus.active ||
            recharging;
          dodgeRecharge.hidden =
            !showingStatus;
          dodgeRecharge.textContent =
            windowStatus.active
              ? "Active " +
                (
                  windowStatus.remainingMs /
                  1000
                ).toFixed(1) +
                " s"
              : recharging
                ? "Recharge " +
                  (
                    availability.nextRechargeMs /
                    1000
                  ).toFixed(1) +
                  " s"
                : "";
        }
      }
    }

    rosterPanel?.render();
    renderTargetSelection();
  }

  function orientToTarget(actorId,targetId) {
    if(atbStyle && actorId!==targetId) visuals.faceTargetFor?.(actorId,targetId);
  }
  function orientToEnemy(actorId) {
    const enemy=format.actors.find(a=>format.teamOf(a.actorId)!==format.teamOf(actorId) && isAlive(a.actorId));
    if(enemy)orientToTarget(actorId,enemy.actorId);
  }

  function selectDecoy(actorId,decoyId) {
    if(!isAlive(actorId) || !activeDecoyForV1(session.snapshot(),actorId,decoyId))return;
    const armedSkill=pendingSkillId===null?null:skillRefs.get(pendingSkillId)?.skill??null;
    selectedTargetId=actorId;
    selectedDecoyId=decoyId;
    orientToTarget(controlledActorId(),actorId);
    if(!armedSkill){
      setStatus("Leurre spectral sélectionné. Choisis une attaque ciblée pour essayer de le frapper.","accent");
      renderTargetSelection();
      return;
    }
    const preview=session.previewSkill({actorId:controlledActorId(),targetId:actorId,
      skill:armedSkill,decoyId});
    if(!preview.ok){
      setStatus("Ce leurre ne peut pas recevoir "+armedSkill.name+" : "+preview.outcome+".","warn");
      return;
    }
    activateLocalSkill(armedSkill,actorId,decoyId);
    renderTargetSelection();
  }

  function selectTarget(actorId) {
    if (!actorMeta(actorId) || !isAlive(actorId)) {
      return;
    }
    // In optional solo 2v2 an unarmed tap on either allied model/card
    // switches the HUD owner, not the target nor the roster.
    if (localControl.mode === "solo-dual" &&
        previewFormat.localActorIds.includes(actorId) &&
        pendingSkillId === null) {
      localControl.select(actorId);
      renderControlledSelection();
      return;
    }

    const armedSkill = pendingSkillId === null
      ? null : skillRefs.get(pendingSkillId)?.skill ?? null;
    if (armedSkill && !skillTargetOptions(armedSkill).availableIds.includes(actorId)) {
      setStatus("Cette créature ne peut pas recevoir " + armedSkill.name + ". Choisis une cible mise en évidence.", "warn");
      return;
    }

    selectedTargetId = actorId;
    selectedDecoyId = null;
    orientToTarget(controlledActorId(),actorId);
    if(pendingReserveEcho?.sourceActorId!==actorId)pendingReserveEcho=null;
    const relation = targetRelation({
      format,
      actorId: controlledActorId(),
      targetId: actorId
    });
    const actor = actorMeta(actorId);

    setStatus(
      `Cible : ${actor.displayName} · ${relationLabel(relation)}.`,
      relation === "enemy" ? "accent" : "info"
    );
    renderTargetSelection();
    pulseTarget(actorId);
    if (armedSkill) {
      pendingSkillId = null;
      activateLocalSkill(armedSkill, actorId);
    }
    renderAvailability();
  }

  for (const actor of format.actors) {
    for (const node of targetNodes(actor.actorId)) {
      listen(node, "click", () => selectTarget(actor.actorId));
      listen(node, "keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectTarget(actor.actorId);
        }
      });
    }
  }

  if (dodgeButton) {
    listen(
      dodgeButton,
      "click",
      () => {
        const reaction = defensiveActionFor(controlledActorId());
        if (reaction === null || initiativeLocked()) return;

        const result = runtime.activateRechargeableReaction(
          reaction.skill,
          {
            actorId: controlledActorId(),
            recharge: reaction.recharge,
            activeWindowMs: reaction.activeWindowMs
          }
        );

        if (!result.ok) {
          setStatus(
            result.outcome ===
              "no_charges"
              ? "Aucune charge de réaction disponible."
              : result.outcome ===
                  "already_active"
                ? "Réaction déjà active."
                : "Réaction impossible : " +
                  result.outcome +
                  ".",
            "warn"
          );
          renderAvailability();
          return;
        }

        // Successful activation only; never play for rejected actions.


        combatAudio.play({type:reaction.type,actorSlot:controlledActorId(),loop:false});

        const visualDurationMs =
          Number(
            result.window?.remainingMs ?? 0
          );
        if (visualDurationMs > 0) {
          visuals
            .playEventFor(
              controlledActorId(),
              reaction.type === "defense" ? "defense" : "dodge",
              {
                metadata: {
                  durationMs: visualDurationMs,
                  defensiveReaction: reaction.type
                }
              }
            )
            .catch(() => {});
        }

        setStatus(
          reaction.label + " active pendant " +
            (reaction.activeWindowMs / 1000).toFixed(1) + " s.",
          "accent"
        );
        renderAvailability();
      }
    );
  }

  function activateLocalReserveSkill(skill, targetRef) {
    if(initiativeLocked())return;
    let effectiveSkill=skill;
    if(skill.echoCopy){
      const intent=pendingReserveEcho;
      if(!intent || intent.skillId!==skill.id){
        setStatus("Rémanence : choisis d'abord la créature dont tu copies la compétence.","warn");
        return false;
      }
      const current=session.inspectEchoSource({
        actorId:controlledActorId(),targetId:intent.sourceActorId,skill});
      if(!current.ok || !current.reserveMemberRequired ||
         current.sourceSkillId!==intent.sourceSkillId){
        pendingReserveEcho=null;
        pendingSkillId=null;
        setStatus("La compétence à copier a changé. Sélectionne de nouveau la source.","warn");
        renderAvailability();
        return false;
      }
      effectiveSkill=current.skill;
    }
    const eligible = reserveSkillTargetOptions(skill).some(option =>
      option.targetRef.teamId === targetRef.teamId && option.targetRef.memberId === targetRef.memberId
    );
    if (!eligible || runtime.hasActiveActionFor(controlledActorId())) {
      setStatus(skill.name + " : créature de réserve indisponible.", "warn");
      renderAvailability();
      return false;
    }
    const actorId=controlledActorId();
    const staged=rosterController.prepareSkillOnTarget({actorId,targetRef,skill:effectiveSkill});
    if (!staged.ok) {
      setStatus(skill.name + " : " + staged.outcome + ".", "warn");
      renderAvailability();
      return false;
    }
    // Register the selected bench member before starting: a zero-duration
    // skill can be resolved synchronously by the canonical Runtime.
    const intent={skill:effectiveSkill,targetRef,expectedActiveMemberId:staged.expectedActiveMemberId,
      targetId:staged.targetId};
    pendingTimedReserveByActor.set(actorId,intent);
    const result=runtime.startSkill({actorId,targetId:staged.targetId,skill:staged.skill});
    if (!result.ok) {
      if (pendingTimedReserveByActor.get(actorId)===intent)pendingTimedReserveByActor.delete(actorId);
      setStatus(skill.name + " : " + result.outcome + ".", "warn");
      renderAvailability();
      return false;
    }
    pendingSkillId=null;
    pendingReserveEcho=null;
    const member=rosterController.snapshot()[targetRef.teamId]?.members.find(x=>x.id===targetRef.memberId);
    setStatus(skill.name + (effectiveSkill.effects?.some(effect => effect.kind === "ally_reserve_relay")
      ? " se prépare : relève céleste pour " : " se prépare : liane vers ") +
      (member?.displayName ?? targetRef.memberId) + ". L'adversaire peut esquiver ou contrer.", "accent");
    renderAvailability();
    return true;
  }

  function activateLocalSkill(skill, targetId, decoyId = null) {
    if(initiativeLocked())return;
    const allowed = isSkillTargetAllowed({
      format, actorId: controlledActorId(), targetId,
      skill:effectiveSlotSkillV1(skill)
    });
    if (!allowed.ok || !skillTargetOptions(skill).availableIds.includes(targetId)) {
      setStatus(skill.name + " : cible indisponible.", "warn");
      renderAvailability();
      return;
    }
    if(skill.echoCopy){
      const inspected=session.inspectEchoSource({
        actorId:controlledActorId(),targetId,skill});
      if(inspected.ok && inspected.reserveMemberRequired){
        pendingReserveEcho={
          skillId:skill.id,sourceActorId:targetId,
          sourceSkillId:inspected.sourceSkillId,projectedSkill:inspected.skill
        };
        pendingSkillId=skill.id;
        const candidates=reserveSkillTargetOptions(skill);
        if(candidates.length===0){
          pendingReserveEcho=null;pendingSkillId=null;
          setStatus("Rémanence : aucune créature de réserve éligible.","warn");
          renderAvailability();
          return;
        }
        const enemyBench=candidates.some(option=>
          format.teamOf(option.targetRef.teamId)!==format.teamOf(controlledActorId()));
        setStatus("Rémanence copie "+inspected.sourceSkillId+
          " : choisis la réserve "+(enemyBench?"adverse.":"alliée."),"accent");
        if(enemyBench)rosterPanel?.openEnemyForSkill();
        else rosterPanel?.openForSkill();
        renderAvailability();
        renderTargetSelection();
        return;
      }
    }
    const result = runtime.startSkill({
      actorId: controlledActorId(), targetId, skill, decoyId
    });
    if (!result.ok) {
      setStatus(result.outcome === "insufficient_energy"
        ? combatResourceShortageV1(resource) + "."
        : result.outcome === "no_free_place" ? "Aucune place libre pour invoquer."
        : "Action impossible : " + result.outcome + ".", "warn");
      renderAvailability();
      return;
    }
    pendingSkillId = null;
    selectedDecoyId = null;
    const target = actorMeta(targetId);
    setStatus(skill.name + (decoyId ? " vise le leurre de " : " se prépare sur ") + target.displayName + ".", "accent");
    renderAvailability();
  }

  function createSkillButton(skill) {
    const button = root.ownerDocument.createElement("button");
    button.type = "button";
    button.className = "action-option action-option--skill";
    button.dataset.combatSkill = skill.id;
    button.dataset.cooldownActive = "false";
    button.style.setProperty("--cooldown-progress", "1");

    const presentation =
      presentationForActorSkill(
        skill.id,
        {
          sourceActorId:
            controlledActorId()
        }
      );
    if (presentation?.icon?.url) {
      const iconShell =
        root.ownerDocument.createElement("span");
      iconShell.className = "action-option__icon-shell";
      iconShell.setAttribute("aria-hidden", "true");

      const baseImage =
        root.ownerDocument.createElement("img");
      baseImage.className =
        "action-option__icon action-option__icon--base";
      baseImage.src = presentation.icon.url;
      baseImage.alt = "";

      const colorImage =
        root.ownerDocument.createElement("img");
      colorImage.className =
        "action-option__icon action-option__icon--color";
      colorImage.src = presentation.icon.url;
      colorImage.alt = "";

      const dial =
        root.ownerDocument.createElement("span");
      dial.className = "action-option__cooldown-dial";

      const needle =
        root.ownerDocument.createElement("span");
      needle.className =
        "action-option__cooldown-needle";

      iconShell.append(
        baseImage,
        colorImage,
        dial,
        needle
      );
      button.classList.add("action-option--with-icon");
      button.append(iconShell);
    }

    button.dataset.originalIconUrl=presentation?.icon?.url??"";
    const label = root.ownerDocument.createElement("strong");
    label.textContent = skill.name;

    const cooldown =
      root.ownerDocument.createElement("small");
    cooldown.className = "action-option__cooldown";
    cooldown.dataset.combatCooldown = "";
    cooldown.hidden = true;

    button.append(label, cooldown);

    const onClick = () => {
      const active = runtime.activeActionFor(controlledActorId());
      if (active?.actionId === skill.id && active.chargeState) {
        const next = runtime.startSkill({
          actorId:controlledActorId(),targetId:active.targetId,skill
        });
        setStatus(next.ok
          ? `${skill.name} renforcée : ${next.chargeCount}/${next.maxCharges} activations.`
          : `${skill.name} : ${next.outcome}.`,next.ok?"accent":"warn");
        renderAvailability();
        return;
      }
      if(initiativeLocked())return;
      const options = skillTargetOptions(skill);
      const reserveOptions = reserveSkillTargetOptions(skill);
      if (reserveOptions.length > 0) {
        pendingSkillId = skill.id;
        const enemyBench = reserveOptions.some(x =>
          format.teamOf(x.targetRef.teamId)!==format.teamOf(controlledActorId()));
        setStatus(skill.name+(enemyBench
          ? " : touche une cible active ou choisis une créature dans Réserves adverses."
          : " : touche une cible active ou choisis une réserve alliée dans Rappel."),"accent");
        if(enemyBench)rosterPanel?.openEnemyForSkill();
        else rosterPanel?.openForSkill();
        renderAvailability();
        renderTargetSelection();
        return;
      }
      const resolvedTargetId = resolveCombatSkillClickTargetV1({
        actorId: controlledActorId(), skill:effectiveSlotSkillV1(skill),
        selectedTargetId, availableIds: options.availableIds
      });
      if (resolvedTargetId === null) {
        pendingSkillId = skill.id;
        setStatus(skill.name + " : touche une cible mise en évidence pour lancer la capacité.", "accent");
        renderAvailability();
        renderTargetSelection();
        return;
      }
      pendingSkillId = null;
      const decoy=selectedTargetId===resolvedTargetId && skill.targetRelations?.includes("enemy") &&
        ["contact","projectile","beam"].includes(skill.form) ? selectedDecoyId : null;
      activateLocalSkill(skill, resolvedTargetId, decoy);
    };
    button.addEventListener("click", onClick);

    return Object.freeze({ button, cooldown, dispose() { button.removeEventListener("click", onClick); } });
  }

  function renderLocalSkills() {
    pendingSkillId = null;
    pendingReserveEcho = null;
    for (const refs of skillRefs.values()) refs.dispose();
    skillRefs.clear();
    skillContainer.replaceChildren();
    const ids = rosterController?.skillIdsFor(controlledActorId()) ?? skillIdsByActor[controlledActorId()];
    for (const skillId of ids) {
      const skill = skillsById[skillId];
      if (!skill) throw new RangeError(`Unknown local skill: ${skillId}`);
      skillRefs.set(skill.id, { skill, ...createSkillButton(skill) });
      const button=skillRefs.get(skill.id).button;
      const role=captureHudSkillRoleV1(nativeCombatSource?.hudSkillSlotsByCreature?.[actorMeta(controlledActorId())?.creatureId],skill.id);
      if(role)button.dataset.combatHudSkillRole=role;
      skillContainer.append(button);
    }
  }

  const aiControllers = [];


  const aiControllerSpecs = policy ? format.actors
    .filter(a=>a.controllerId!=="human-remote"&&(!manualIds.includes(a.actorId)||
      // A commanded ally place also gets a controller; it only acts while an AI ally holds it.
      (aiAllies.size>0&&a.actorId!==format.localActorId&&format.teamOf(a.actorId)===format.teamOf(format.localActorId))))
    .map(a=>({actorId:a.actorId,skillIds:skillIdsByActor[a.actorId],alliedPlace:manualIds.includes(a.actorId),
      targetIds:format.actors.filter(b=>b.teamId!==a.teamId).map(b=>b.actorId)})) :
    buildCoop2v2AiControllerSpecs({
      format,
      skillIdsByActor
    });

  // Places the player commands stay silent for the AI until an AI ally holds them.
  const aiMayPlay = actorId => !aiControllerSpecs.some(spec => spec.actorId === actorId && spec.alliedPlace) ||
    isAiAlly(actorId);

  const aiReadyAt = new Map(
    aiControllerSpecs.map((spec, index) => [
      spec.actorId,
      700 + index * 450
    ])
  );

  // Real-time and cadenced turns: opponents and AI allies act one after the
  // other, never on the same instant. The one who waited longest goes first.
  let aiNextStartMs=0;
  // Combat State only notifies on change. Without automatic energy recovery
  // nothing changes by itself, so the combat clock also wakes the AI.
  let lastAiPollMs=0;
  function queueAiDecisions() {
    if (disposed || hudAuthoring || pendingEncourage || aiDecisionQueued || !runtime) {
      return;
    }

    aiDecisionQueued = true;
    queueMicrotask(() => {
      aiDecisionQueued = false;
      if (disposed || pendingEncourage) {
        return;
      }

      const state = session.snapshot();
      if (runtime.activeActions.some(action => action.actionType === "command" && action.command.kind !== "switch")) return;
      const waiting = controller => Number(aiReadyAt.get(controller.snapshot().actorId) ?? 0);
      for (const controller of policy ? aiControllers : [...aiControllers].sort((a,b) => waiting(a) - waiting(b))) {
        const actorId = controller.snapshot().actorId;
        if (!aiMayPlay(actorId)) continue;
        if(policy){
          if(controller.pendingCharge()){controller.takeTurn();continue;}
          if(aiTurn!==actorId||runtime.activeActions.length||koTransitions.size)continue;
          aiTurn=null;
          const decision=controller.takeTurn();
          if(decision.status!=="skill_started")queue.spend(actorId);
          break;
        }
        if (
          Number(state.elapsedMs) <
          Math.max(aiNextStartMs, Number(aiReadyAt.get(actorId) ?? 0)) && !controller.pendingCharge()
        ) {
          continue;
        }

        const decision = controller.takeTurn();
        if (decision.status === "skill_started") {
          aiNextStartMs = Number(state.elapsedMs) + AI_START_SPACING_MS;
          aiReadyAt.set(
            actorId,
            Number(state.elapsedMs) + 2200
          );
        } else if (decision.status === "saving") {
          aiReadyAt.set(
            actorId,
            Number(state.elapsedMs) + 500
          );
        }
      }
    });
  }

  const impactHealthCue = createCombatImpactHealthCueSyncV1({
    presentationForSkill(skillId, context = {}) {
      return presentationForActorSkill(skillId, context);
    }
  });

  // ATB with pause (per-universe style): ONE native runtime whose clock
  // stops while the player chooses; the side layout is presentation only.
  const atbClock = atbStyle ? createAtbPauseClockV1() : null;
  // Every fighter has a gauge, including another player's (coop/PvP): its turn
  // waits for its own command and never moves this device's HUD.
  if(policy)queue=createInitiativeQueueV1({ids:format.actors.map(a=>a.actorId),
    human:id=>manualIds.includes(id)&&!isAiAlly(id),remote:id=>format.actor(id)?.controllerId==="human-remote",policy,clock:atbClock});
  let atbPrompt = null;
  let orderBar=null;
  function consumeTurn(id){
    if(!queue)return;
    const wasPlayer=queue.selected===id;
    queue.spend(id);
    if(wasPlayer){atbPrompt.hidden=true;arena.dataset.atbPaused="false";pendingSkillId=null;}
  }
  function advanceInitiative(state){
    if(disposed||pendingEncourage||hudAuthoring)return;
    const busy=runtime.activeActions.length>0||koTransitions.size>0;
    const result=queue.tick(state.elapsedMs,id=>isAlive(id,state),id=>
      policy.stat==="fixed"?0:state.fighters[id]?.statValuesById?.[policy.stat],busy);
    aiTurn=result.ai;
    if(aiTurn)queueAiDecisions();
    const name=id=>actorMeta(id)?.displayName??id;
    const order=result.order.map(id=>(format.teamOf(id)===format.teamOf(format.localActorId)?"◆ ":"◇ ")+name(id)).join(" → ");
    if(orderBar.textContent!==order)orderBar.textContent=order;
    if(result.remote&&!result.selected)setStatus("En attente de "+name(result.remote)+"…","info");
    const id=result.selected;
    const canChoose=id&&(policy.mode==="active"?!koTransitions.size:!busy&&aiTurn===null);
    atbPrompt.hidden=!canChoose;
    arena.dataset.atbPaused=String(atbClock.paused);
    if(canChoose){
      if(controlledActorId()!==id)localControl.select(id);
      const label=atbPrompt.querySelector(".atb-prompt__label");
      const title=(policy.mode==="wait"?"⏸ ":"")+name(id)+" · À toi !";
      if(label.textContent!==title)label.textContent=title;
    }
  }
  if (atbStyle) {
    arena.classList.add("arena--atb-side");
    root.querySelector("[data-combat-demo]")?.classList.add("game--atb-side");
    const doc = root.ownerDocument ?? globalThis.document;
    atbPrompt = doc.createElement("div");
    atbPrompt.className = "atb-prompt";
    atbPrompt.hidden = true;
    atbPrompt.setAttribute("role", "status");
    atbPrompt.setAttribute("aria-live", "polite");
    const label = doc.createElement("strong");
    label.className = "atb-prompt__label";
    label.textContent = "⏸ À toi ! Choisis une action";
    const wait = doc.createElement("button");
    wait.type = "button";
    wait.className = "atb-prompt__wait";
    wait.textContent = "Passer le tour ⏩";
    wait.addEventListener("click", () => {
      if(queue){if(queue.selected&&!initiativeLocked())consumeTurn(queue.selected);renderAvailability();}
      else atbGate?.wait(atbAvailableSkillIds);
    });
    if(policy){
      orderBar=doc.createElement("div");
      orderBar.dataset.initiativeOrder="true";
      orderBar.style.cssText="position:absolute;top:2%;left:15%;width:70%;z-index:20;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;text-align:center;background:#101926de;color:white;border-radius:8px;font-size:clamp(11px,1.4vw,16px);pointer-events:none";
      arena.append(orderBar);
    }
    atbPrompt.append(label, wait);
    arena.append(atbPrompt);
  }
  atbGate = atbStyle && !policy ? createAtbDecisionGateV1({
    clock: atbClock,
    // Tours cadencés: one decision per turn; every duration reads in turns.
    turnMs: turnDuration,
    onPrompt(ids, turn) {
      if (atbPrompt) {
        atbPrompt.hidden = false;
        const label = atbPrompt.querySelector(".atb-prompt__label");
        if (label) label.textContent = "⏸ Tour " + turn + " · À toi ! Choisis une action";
      }
      arena.dataset.atbPaused = "true";
      arena.dataset.atbTurn = String(turn);
    },
    onResume() { if (atbPrompt) atbPrompt.hidden = true; arena.dataset.atbPaused = "false"; }
  }) : null;

  runtime = createCombatRuntime({
    ...(atbClock ? { now: atbClock.now } : {}),
    session,
    groundContactResolution: "visible",
    enableExpandingWaveMultiTarget: previewFormat.enemyActorIds.length === 2,
    readBarrierContact({sourceActorId,targetActorId,kind,skillId}) {
      return fx.barrierContactFor({sourceActorId,targetActorId,kind,skillId});
    },
    readZoneSpatialContext: state => fx.sampleZoneSpatialContext(state.persistentZones ?? []),
    readMineSpatialContext: state => fx.sampleMineSpatialContext(state),
    onState(state) {
      impactHealthCue.clear();
      if (rosterController) for (const actor of format.actors) {
        if (Number(state.fighters[actor.actorId]?.hp) <= 0 && rosterController.isPresent(actor.actorId)) {
          queueKoReplacement(actor.actorId);
        }
      }
      renderState(state);
      if (!pendingEncourage) embeddedLifecycle?.observe(state,rosterController?.snapshot() ?? null);
      queueAiDecisions();
    },
    onHealthDelta(feedback) {
      if (!["damage", "heal"].includes(feedback.kind)) return;
      const delayMs = impactHealthCue.delayFor(feedback);
      fx.play({
        type: feedback.kind,
        targetSlot: feedback.actorId,
        amount: feedback.amount,
        durationMs: 700,
        delayMs
      });
      if (feedback.kind === "damage") {
        damageFeedback?.flash(feedback.actorId, { delayMs });
      }
    },
    onChannelStart({actorId,targetId}) {
      presenter.presentChannelStart({actorSlot:actorId,targetSlot:targetId});
      if(actionRefs[actorId])actionRefs[actorId].textContent="Canalisation";
    },
    onChannelTick({actorId,targetId,skillId,tick}) {
      // Same native tick and same FX/audio adapter in 1v1 and 2v2.
      fx.play({type:"channel-pulse",skillId,fromSlot:actorId,targetSlot:targetId,durationMs:420});
      combatAudio.play({type:"channel-pulse",skillId,actorSlot:actorId,targetSlot:targetId,loop:false});
      if(actionRefs[actorId])actionRefs[actorId].textContent="Canalisation · "+tick;
    },
    onChannelEnd({actorId,reason}) {
      presenter.endChannelPose({actorSlot:actorId});
      if(actionRefs[actorId])actionRefs[actorId].textContent="Prêt";
      renderState();queueAiDecisions();
    },
    onContactHoldStart({actorId}) {
      if (actionRefs[actorId]) actionRefs[actorId].textContent = "Au contact";
    },
    onContactHoldEnd({actorId,reason}) {
      if (reason === "ko_or_absent") visuals.cancelFor(actorId);
      else visuals.releaseHeldApproachFor?.(actorId);
      if (actionRefs[actorId]) actionRefs[actorId].textContent = "Prêt";
      renderState();
      queueAiDecisions();
    },
    onClock(state) {
      expireSupports();
      if(queue)advanceInitiative(state);
      statusFx?.syncCountdowns(state);
      renderAvailability();
      if (atbGate) {
        const actorId = controlledActorId();
        atbGate.observe({
          available: isAlive(actorId, state) ? atbAvailableSkillIds : [],
          actionInFlight: runtime.activeActions.length > 0 || koTransitions.size > 0,
          playerActing: runtime.hasActiveActionFor(actorId),
          battleOver: disposed
        });
      }
      const aiPoll=!policy&&state.elapsedMs-lastAiPollMs>=500;
      if(aiPoll)lastAiPollMs=state.elapsedMs;
      if(aiPoll||aiControllers.some(controller=>controller.pendingCharge()))queueAiDecisions();
      for (const controller of aiControllers) {
        if (!aiMayPlay(controller.snapshot().actorId)) continue;
        const decision = controller.maybeDodge({ elapsedMs: state.elapsedMs });
        if (decision.status === "dodged" || decision.status === "defended") {
          combatAudio.play({type:decision.status === "defended"?"defense":"dodge",actorSlot:decision.actorId,loop:false});
          void Promise.resolve(visuals.playEventFor(decision.actorId, decision.status === "defended" ? "defense" : "dodge", {
            metadata: { durationMs: decision.durationMs }
          })).catch(() => {});
        }
      }
    },
    onStarted({ action }) {
      if(queue){
        if(action.actionType==="command"&&action.command.kind==="switch"&&policy.freeSwitch)atbClock.resume();
        else consumeTurn(action.actorId);
      }
      if(action.actionType==="skill" && action.skill?.echoSourceSkillId)
        inFlightEchoByActor.set(action.actorId,action.skill.echoSourceSkillId);
      if (action.actionType !== "skill") {
        presenter.presentPreparation({ action, actorSlot: action.actorId });
        actionRefs[action.actorId].textContent = `${action.command.name} · préparation`;
        return;
      }
      presenter.presentPreparation({
        action,
        actorSlot: action.actorId
      });
      callouts.announceSkill({ actorId: action.actorId, name: action.skill.name });
      actionRefs[action.actorId].textContent =
        `${action.skill.name} · préparation`;
    },
    onProgress(progress) {
      if (!progress.actorId) {
        return;
      }

      const ref = actionRefs[progress.actorId];
      if (!ref) {
        return;
      }

      const preparing =
        Boolean(progress.actionId) &&
        progress.phase === "preparation";
      if (preparing && progress.chargeCount) {
        presenter.presentChargeAmplification({actorSlot:progress.actorId,sizeMultiplier:progress.sizeMultiplier,durationMs:progress.preparationMs});
      }

      setCharge(progress.actorId, {
        value: preparing ? progress.chargeProgress : 0,
        active: preparing,
        actionName: progress.actionName,
        remainingMs: preparing ? progress.remainingPreparationMs : 0,
        iconUrl: preparing ? opponentSkillIconUrl(progress.actorId,progress.actionId) : null
      });

      if (!progress.actionId) {
        ref.textContent = "Prêt";
      } else if (preparing) {
        ref.textContent =
          `${progress.actionName} · ${(progress.remainingPreparationMs / 1000).toFixed(1)} s${progress.chargeCount ? ` · ${progress.chargeCount}/${progress.chargeMax} charges` : ""}`;
      } else {
        ref.textContent =
          `${progress.actionName} · ${progress.phase}`;
      }

      if (progress.actorId === controlledActorId()) {
        renderAvailability();
      }
    },
    onRelease({ action }) {
      for (const controller of aiControllers) {
        controller.observeRelease({ action, elapsedMs: session.snapshot().elapsedMs });
      }
      if (action.actionType !== "skill") {
        return;
      }
      presenter.presentRelease({
        action,
        actorSlot: action.actorId,
        targetSlot: action.targetId
      });
      setCharge(action.actorId);
      actionRefs[action.actorId].textContent =
        `${action.skill.name} · lancé`;
    },
    onResolved(resolution) {
      impactHealthCue.register(resolution);
      if (resolution.actionType === "command") {
        const result = rosterController?.applyCommandResolution(resolution);
        if (result?.slotId) {
          setCharge(result.slotId);
          actionRefs[result.slotId].textContent = "Prêt";
        }
        renderState();
        queueAiDecisions();
        return;
      }
      const reserveIntent=pendingTimedReserveByActor.get(resolution.actorId);
      if (reserveIntent && reserveIntent.skill.id===resolution.skillId &&
          reserveIntent.targetId===resolution.targetId) {
        pendingTimedReserveByActor.delete(resolution.actorId);
        if (resolution.ok && resolution.outcome==="hit") {
          const result=rosterController.completeTimedSkillOnTarget({
            actorId:resolution.actorId,targetRef:reserveIntent.targetRef,
            skill:reserveIntent.skill,expectedActiveMemberId:reserveIntent.expectedActiveMemberId,
            completedResolution:resolution
          });
          if (result.ok) {
            const member=rosterController.snapshot()[reserveIntent.targetRef.teamId]?.members.find(
              x=>x.id===reserveIntent.targetRef.memberId);
            setStatus(reserveIntent.skill.name + " : " +
              (member?.displayName ?? reserveIntent.targetRef.memberId) +
              (result.outcome==="allied_relay" ? " réanimée/soignée, renforcée et envoyée au combat." :
                 result.outcome==="forced_switched" ? " capturée par la liane et forcée d'entrer en combat." : " touchée en réserve."), "ok");
          } else {
            setStatus(reserveIntent.skill.name + " : " + result.outcome + ".", "warn");
          }
        } else {
          setStatus(reserveIntent.skill.name + " : " + resolution.outcome +
            " — aucun remplacement ni marqueur appliqué.", "warn");
        }
      }
      const presentation = presenter.presentOutcome({
        resolution,
        actorSlot: resolution.actorId,
        targetSlot: resolution.targetId,
        targetRelation: resolution.targetId === resolution.actorId ? "self"
          : format.teamOf(resolution.targetId) !== null &&
            format.teamOf(resolution.targetId) === format.teamOf(resolution.actorId) ? "ally" : "enemy"
      });
      if (resolution.ok !== false) callouts.showOutcome({ targetId: resolution.targetId, outcome: resolution.outcome });

      // Each wave hit resolves immediately, but the one action and its
      // visible growth keep running until the native travel deadline.
      if (resolution.waveContact !== true) {
        setCharge(resolution.actorId);
        actionRefs[resolution.actorId].textContent = "Prêt";
      }

      const actor = actorMeta(resolution.actorId);
      const target = actorMeta(resolution.targetId);
      const healEvents = resolution.events?.filter(event => event.type === "heal") ?? [];
      if(resolution.outcome==="decoy"){
        const retaliation=resolution.events?.find(event=>event.decoyRetaliation===true);
        setStatus("Leurre détruit ! " +(actor?.displayName??resolution.actorId)+
          " subit " +(retaliation?.appliedDamage??0)+" dégâts Ombre.","accent");
      } else if (resolution.outcome === "hit" && healEvents.length > 0) {
        const totalHealed = healEvents.reduce(
          (sum, event) => sum + Math.max(0, Number(event.applied) || 0), 0
        );
        setStatus(
          totalHealed > 0
            ? `${actor?.displayName ?? resolution.actorId} soigne +${totalHealed} PV.`
            : "Soin appliqué : PV déjà au maximum.",
          "ok"
        );
      } else if (resolution.outcome === "hit" && resolution.echoCopied === true) {
        // Display the actual native resolution instead of saying "touche"
        // when a copied support/status spell deals no immediate damage.
        // Floating numbers still belong exclusively to onHealthDelta().
        const actualDamage=(resolution.events??[])
          .filter(event=>event.type==="hit" && event.actorId===resolution.targetId &&
            event.sourceActorId===resolution.actorId)
          .reduce((sum,event)=>sum+Math.max(0,Number(event.appliedDamage)||0),0);
        setStatus(actualDamage>0
          ? "Rémanence interdite : "+actualDamage+" dégâts Ombre infligés à "+
            (target?.displayName??resolution.targetId)+"."
          : "Rémanence interdite : effet copié appliqué, sans dégâts immédiats.",
          actualDamage>0?"ok":"accent");
      } else if (resolution.outcome === "hit") {
        setStatus(
          `${actor?.displayName ?? resolution.actorId} touche ${target?.displayName ?? resolution.targetId}.`,
          "ok"
        );
      }

      if (presentation.ko) queueKoReplacement(presentation.koActorId, presentation.finished);
      void Promise.resolve(presentation.finished).then(() => {
        if(resolution.echoCopied===true)inFlightEchoByActor.delete(resolution.actorId);
        if (!disposed) renderState();
      });

      if (resolution.waveContact !== true) {
        aiReadyAt.set(
          resolution.actorId,
          Number(session.snapshot().elapsedMs) + 900
        );
        queueAiDecisions();
      }
    },
    onInterrupted(result) {
      const actorId = result.action?.actorId;
      if(actorId)inFlightEchoByActor.delete(actorId);
      if (actorId) pendingTimedReserveByActor.delete(actorId);
      if (actorId && actionRefs[actorId]) {
        actionRefs[actorId].textContent = "Interrompu";
        setCharge(actorId);
      }
      presenter.cancelActionPresentation(actorId);
      renderState();
    }
  });

  function refreshAiControllers() {
    aiControllers.splice(0);
    for (const spec of aiControllerSpecs) {
      const ids = rosterController?.skillIdsFor(spec.actorId) ?? spec.skillIds;
      const targets = spec.targetIds.filter(id => isAlive(id));
      if (!isAlive(spec.actorId) || ids.length === 0 || targets.length === 0) continue;
      const allyIds = format.actors
        .filter(actor => actor.actorId !== spec.actorId && format.teamOf(actor.actorId) === format.teamOf(spec.actorId))
        .map(actor => actor.actorId);
      aiControllers.push(createBattleActorAiController({
        session, runtime, actorId: spec.actorId, targetIds: targets, allyIds, skillIds: ids, skillsById,
        tactics: CAPTURE_AI_TACTICS_V1_DEFAULT,
        dodge: (() => {
          const reaction = defensiveActionFor(spec.actorId);
          return reaction === null ? null : {
            type: reaction.type,
            skill: reaction.skill,
            recharge: reaction.recharge,
            activeWindowMs: reaction.activeWindowMs
          };
        })()
      }));
    }
  }

  function askToEncourage(member, decision) {
    const dialog = root.ownerDocument.createElement("dialog");
    dialog.setAttribute("data-combat-encourage-dialog", "");
    dialog.setAttribute("aria-label", "Encourager une créature K.-O.");
    const message = root.ownerDocument.createElement("p");
    const risk = member.nextEncourageRiskPercent;
    message.textContent = member.displayName + " peut revenir avec " + encourage.reviveHpPercent +
      " % de ses PV max. Risque immédiat de mort définitive : " + risk + " %.";
    const form = root.ownerDocument.createElement("form");
    form.method = "dialog";
    for (const [label, value] of [["Continuer sans encourager", "continue"], ["Encourager", "encourage"]]) {
      const button = root.ownerDocument.createElement("button");
      button.type = "submit";
      button.value = value;
      button.textContent = label;
      form.append(button);
    }
    dialog.append(message, form);
    root.append(dialog);
    return new Promise(resolve => {
      decision.dialog = dialog;
      dialog.addEventListener("close", () => {
        dialog.remove();
        resolve(dialog.returnValue === "encourage");
      }, { once: true });
      try {
        dialog.showModal();
      } catch {
        dialog.remove();
        resolve(false);
      }
    });
  }

  function showEncourageLoss(result, decision) {
    const dialog = root.ownerDocument.createElement("dialog");
    dialog.setAttribute("data-combat-encourage-loss-dialog", "");
    dialog.setAttribute("aria-label", "Perte définitive");
    const message = root.ownerDocument.createElement("p");
    message.textContent = result.displayName + " est mort définitivement au combat.";
    message.setAttribute("role", "alert");
    const form = root.ownerDocument.createElement("form");
    form.method = "dialog";
    const button = root.ownerDocument.createElement("button");
    button.type = "submit";
    button.textContent = "Continuer";
    form.append(button);
    dialog.append(message, form);
    root.append(dialog);
    return new Promise(resolve => {
      decision.dialog = dialog;
      dialog.addEventListener("close", () => { dialog.remove(); resolve(); }, {once:true});
      try { dialog.showModal(); } catch { dialog.remove(); resolve(); }
    });
  }

  function queueKoReplacement(actorId, finished = null) {
    if (!rosterController || !actorId || koTransitions.has(actorId) || disposed) return;
    const member = actorId === format.localActorId && encourage !== null && !embeddedLifecycle.settled
      ? rosterController.activeMember(actorId) : null;
    if (member && member.hp === 0 && !pendingEncourage) pendingEncourage = { actorId, memberId: member.id };
    koTransitions.add(actorId);
    renderAvailability();
    const completion = finished ?? Promise.resolve(visuals.playEventFor(actorId, "ko"));
    void Promise.resolve(completion).then(async () => {
      if (disposed) return;
      runtime.cancelActionsForActor(actorId, { includeTargeted: true, reason: "ko" });
      const decision = pendingEncourage?.actorId === actorId ? pendingEncourage : null;
      const encourageChosen = decision !== null && !embeddedLifecycle.settled &&
        await askToEncourage(member, decision);
      if (disposed) return;
      if (decision && embeddedLifecycle.settled) {
        pendingEncourage = null;
        koTransitions.delete(actorId);
        return;
      }
      const revived = encourageChosen ? rosterController.encourageKnockedOut(actorId, decision.memberId) : null;
      if (revived?.outcome === "permanent_loss") {
        await showEncourageLoss(revived, decision);
        if (disposed) return;
      }
      if (decision) pendingEncourage = null;
      const result = revived?.outcome === "encouraged" ? revived : rosterController.replaceKnockedOut(actorId,
        policy?.sharedReserve ? { borrowFromTeamIds: sharedReserveFrom(actorId) } : undefined);
      koTransitions.delete(actorId);
      if (result.outcome === "team_defeated") {
        setStatus("Plus de réserve pour cette créature.", "info");
        if (announcedBattleOutcome === null && !embeddedLifecycle) {
          // Standalone editor preview reads real RosterSession only after
          // replacement; embedded sessions use their native completion.
          const outcome=resolveCaptureCombatBattleOutcomeV1({
            format,rosterSnapshot:rosterController.snapshot(),defeatedActorId:actorId
          });
          if (outcome !== null) announceBattleOutcome(outcome);
        }
      }
      renderState();
      if (decision) embeddedLifecycle.observe(session.snapshot(), rosterController.snapshot());
      queueAiDecisions();
    });
  }

  // Summon places: nothing is shown while empty, and the arena is laid out for
  // the fighters actually present.
  function syncSupportPlaces() {
    if (!rosterController || emptyPlaces.size === 0) return;
    const present = id => !emptyPlaces.has(id) || rosterController.isPresent(id);
    for (const actorId of emptyPlaces) {
      const hidden = !present(actorId);
      for (const element of root.querySelectorAll(`[data-preview-actor-ui="${actorId}"]`)) {
        if (hidden) element.setAttribute("data-support-empty", "true");
        else { element.removeAttribute("data-support-empty"); element.hidden = false; }
      }
      if (hidden) visuals.setSlotVisible(actorId, false);
    }
    const localActorIds = previewFormat.localActorIds.filter(present);
    const enemyActorIds = previewFormat.enemyActorIds.filter(present);
    applyCombatCrowdLayoutV1({root,localActorIds,enemyActorIds});
    applyCombatPlacementsV1({root,localActorIds,enemyActorIds,placements:combatPlacements,arenaId});
    arena.dataset.localCount=String(localActorIds.length);
    arena.dataset.enemyCount=String(enemyActorIds.length);
  }
  function expireSupports() {
    for (const actorId of rosterController?.expiredSupports() ?? []) {
      runtime.cancelActionsForActor(actorId, { includeTargeted: true, reason: "ko" });
      rosterController.dismissSupport(actorId);
    }
  }

  if (rosterDefinition && Object.keys(rosterDefinition.teams ?? {}).length > 0) {
    const commands = configureCombatRecallCommandsV1(
      Object.fromEntries(await Promise.all(Object.entries(DATA_URLS.commands).map(async ([kind, url]) => [kind, await fetchJson(url, fetchImpl)]))),
      recallPreparationMs
    );
    rosterController = createCaptureCombatRosterControllerV1({
      session, rosterDefinition, fighterConfigs, skillIdsByCreature, skillIdsByRosterMember, visuals,
      battleFormat:format,
      encourage:encourage === null ? null : {teamId:format.localActorId,reviveHpPercent:encourage.reviveHpPercent,lossRiskPerUsePercent:encourage.lossRiskPerUsePercent},
      recallCooldownMs: gameOptions.recallCooldownMs,
      beforeActorChanged: actorId => presenter.cancelActionPresentation(actorId),
      cancelActiveActionForForcedSwitch: actorId => runtime?.cancelActionsForActor(actorId,{reason:"forced_switch"}),
      onActorChanged(actorId, result) {
        syncSupportPlaces();
        if (result.outcome !== "dismissed") {
          presenter.presentRosterArrival({ actorSlot: actorId, result });
          orientToEnemy(actorId);
        }
        const actor = actorMeta(actorId);
        if (!["recalled","dismissed"].includes(result.outcome)) for (const element of root.querySelectorAll(`[data-preview-actor-ui="${actorId}"]`)) {
          for (const label of element.querySelectorAll("[data-demo-label], strong")) label.textContent = actor.displayName;
        }
        if (!isAlive(selectedTargetId)) selectedTargetId = previewFormat.enemyActorIds.find(id => isAlive(id)) ?? selectedTargetId;
        renderLocalSkills();
        refreshAiControllers();
        setStatus(result.outcome === "dismissed" ? "Le renfort invoqué disparaît." : result.outcome === "recalled" ? "Créature rappelée. Choisis une réserve puis Invocation." : `${result.displayName ?? actor.displayName} entre en combat.`, "accent");
        renderState();
      }
    });
    rosterPanel = mountCaptureCombatRosterPanelV1({ root, controller: rosterController, format, commands, session,
      getControlledActorId: controlledActorId,
      getCreatureDescriptor: creatureId => visuals.getCreatureDescriptor(creatureId),
      getRuntime: () => runtime, isTransitionPending: () => koTransitions.size > 0 || initiativeLocked(), setStatus,
      reserveTargetCandidates: () => pendingSkillId === null ? [] : reserveSkillTargetOptions(skillRefs.get(pendingSkillId)?.skill),
      sharedReserveFrom,
      onTargetReserve(targetRef) {
        const skill = pendingSkillId === null ? null : skillRefs.get(pendingSkillId)?.skill;
        return skill ? activateLocalReserveSkill(skill,targetRef) : false;
      }
    });
  }
  syncSupportPlaces();
  renderLocalSkills();
  refreshAiControllers();
  if(atbStyle)for(const actor of format.actors)orientToEnemy(actor.actorId);

  renderTargetSelection();
  renderState();
  const hudOwner=mountCaptureHudLayoutPreviewV1({root,layout:authoredHudLayout,onStatus:onHudLayoutStatus,authoring:hudAuthoring});
  if(!hudAuthoring){runtime.start();queueAiDecisions();}
  let authoring=hudAuthoring;

  return Object.freeze({
    hudOwner,
    startHudTest(){if(!authoring||disposed)return false;authoring=false;hudAuthoring=false;runtime.start();queueAiDecisions();return true;},
    format,
    session,
    runtime,
    rosterSnapshot: () => rosterController?.snapshot() ?? null,
    // An embedded host receives a native Lab outcome and actual native
    // snapshots, never a fabricated GenSrpg UI result or a second runtime.
    completion: embeddedLifecycle?.completion ?? null,
    flee(){
      if(!embeddedLifecycle||disposed)return false;
      return embeddedLifecycle.flee(session.snapshot(),rosterController?.snapshot() ?? null);
    },
    get selectedTargetId() {
      return selectedTargetId;
    },
    get controlledActorId() { return controlledActorId(); },
    get controlMode() { return localControl.mode; },
    selectTarget,
    dispose() {
      if (disposed) {
        return;
      }
      disposed = true;
      queue?.dispose();orderBar?.remove();
      atbGate?.dispose();
      atbPrompt?.remove();
      hudOwner.dispose();
      for(const line of enemyEnergyNodes.values())line.remove();
      rosterPanel?.dispose();
      rosterController?.dispose();
      pendingEncourage?.dialog?.close();
      pendingEncourage = null;
      koTransitions.clear();
      for (const refs of skillRefs.values()) refs.dispose();
      skillRefs.clear();
      clearTargetPulses();
      decoyOverlay.dispose();
      for (const cleanup of cleanups.splice(0)) {
        cleanup();
      }
      runtime.dispose();
      presenter.dispose();
      combatEntityOverlay.dispose();
      statusFx?.dispose();
      callouts.dispose();
      damageFeedback?.dispose();
      fx.dispose();
      zoneAudio.dispose();
      combatAudio.dispose?.();
    }
  });
}
