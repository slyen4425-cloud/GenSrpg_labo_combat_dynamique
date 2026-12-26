import {
  mountCombatDemo
} from "./demo-app.js?v=liane-audio-r2-20261030-snowball-v46-20261031-stage-energy-boule-20261031-ice-author-r2-20261031-charged-effects-20261031-ice-ground-spike-fog-20261031-barrier-20261031-hud-20261031-wall-spatial-20261031-wall-state-20261031-wall-geometry-20261031-persistent-ice-walls-20261101-wall-live-r2-20261101-wall-placement-ux-20261101-wall-layer-scale-xy-20261101-wall-impact-20261101-wall-bestiary-hp-20261102-channel-ground-mine-filter-20261102-ice-channel-spikes-20261102-unified-effects-20261102-pique-glace-editor-20261102-ground-filter-20261102-attack-pose-hold-20261102-gorice-pique-furie-20261102-self-periodic-prose-20261102-author-three-wall-side-hp-20261103-wall-channel-loop-audio-20261103-phone-pc-author-offset-20261103-global-fx-phone-pc-20261103-wall-trajectory-phone-pc-20261103-wall-opponent-channel-safe-20261103-lumilo-attack-role-20261104-reference-elements-skill-id-20261104-dual-status-sprite-20261104-armure-pointe-import-20261105-visual-elements-20261105-ground-approach-steps-20261105-ai-charge-hold-20261105-barrier-dual-view-20261105-barrier-side-layout-20261105-burrow-visual-fields-20261107-sylvorne-showcase-media-20261111-sylvorne-editor-media-20261111-sylvorne-combat-visuals-20261111-ko-editor-20261217-sylvorne-fx-size-20261111-recolor-20261113-recolor-sliders-20261113-carglasse-20261206-feralune-20261213-idle-exclusive-20261215-manteor-20261218-balance-clash-20261219-personal-visuals-20261219-atb-side-20261219-balance-20261220-combat-resource-20261220-stat-effects-20261220-initiative-20261220-start-full-stat-icons-20261221-combat-test-20261222-side-profiles-20261222-team-max-20261222-published-list-adventure-mirror-20261222-reglages-univers-20261222-roles-20261222-hero-look-20261222-published-retry-20261222-regles-univers-20261223-univers-mots-20261223-side-placement-20261223-stat-save-20261223-personnages-20261223-placements-20261223-summon-20261223-team-left-20261223-turns-20261223-rest-size-20261223-sons-20261223-sons2-20261223-golems-20261223-visuels-20261223-speciale-20261223-reglages-20261223-ephemus-20261224-canalisation-20261225-rework-v3-20261226";
import {
  mountCoop2v2Test, resolveCombatPreviewFormatV1
} from "./combat-2v2-test-ui.js?v=liane-audio-r2-20261030-snowball-v46-20261031-stage-energy-boule-20261031-ice-author-r2-20261031-charged-effects-20261031-ice-ground-spike-fog-20261031-barrier-20261031-hud-20261031-wall-spatial-20261031-wall-state-20261031-wall-geometry-20261031-persistent-ice-walls-20261101-wall-live-r2-20261101-wall-placement-ux-20261101-wall-layer-scale-xy-20261101-wall-impact-20261101-wall-bestiary-hp-20261102-channel-ground-mine-filter-20261102-ice-channel-spikes-20261102-unified-effects-20261102-pique-glace-editor-20261102-ground-filter-20261102-attack-pose-hold-20261102-gorice-pique-furie-20261102-self-periodic-prose-20261102-author-three-wall-side-hp-20261103-wall-channel-loop-audio-20261103-phone-pc-author-offset-20261103-global-fx-phone-pc-20261103-wall-trajectory-phone-pc-20261103-wall-opponent-channel-safe-20261103-lumilo-attack-role-20261104-reference-elements-skill-id-20261104-dual-status-sprite-20261104-armure-pointe-import-20261105-visual-elements-20261105-ground-approach-steps-20261105-ai-charge-hold-20261105-barrier-dual-view-20261105-barrier-side-layout-20261105-burrow-visual-fields-20261107-sylvorne-showcase-media-20261111-sylvorne-editor-media-20261111-sylvorne-combat-visuals-20261111-ko-editor-20261217-sylvorne-fx-size-20261111-recolor-20261113-recolor-sliders-20261113-carglasse-20261206-feralune-20261213-idle-exclusive-20261215-manteor-20261218-balance-clash-20261219-personal-visuals-20261219-atb-side-20261219-balance-20261220-combat-resource-20261220-stat-effects-20261220-initiative-20261220-start-full-stat-icons-20261221-combat-test-20261222-side-profiles-20261222-team-max-20261222-published-list-adventure-mirror-20261222-reglages-univers-20261222-roles-20261222-hero-look-20261222-published-retry-20261222-regles-univers-20261223-univers-mots-20261223-side-placement-20261223-stat-save-20261223-personnages-20261223-placements-20261223-summon-20261223-team-left-20261223-turns-20261223-rest-size-20261223-sons-20261223-sons2-20261223-golems-20261223-visuels-20261223-speciale-20261223-reglages-20261223-ephemus-20261224-canalisation-20261225-rework-v3-20261226";

import {ensureCombatCrowdSlotsV1} from "./combat-crowd-slots-v1.js?v=placements-20261223-summon-20261223-team-left-20261223-turns-20261223-rest-size-20261223-sons-20261223-sons2-20261223-golems-20261223-visuels-20261223-speciale-20261223-reglages-20261223-ephemus-20261224-canalisation-20261225-rework-v3-20261226";
import {createCombatSoundtrackPreviewBridgeV1} from "../adapters/audio/combat-soundtrack-preview-bridge-v1.js";
import {
  SOUNDTRACK_STARTER_CATALOG_V1,SOUNDTRACK_STARTER_CAPTURE_PROJECT_V1
} from "../assets/soundtrack-starter-catalog-v1.js";
import {soundtrackRuntimeAssetV1} from "../assets/soundtrack-runtime-library-v1.js";

function requiredFunction(value, field) {
  if (typeof value !== "function") {
    throw new TypeError(`${field} must be a function`);
  }
  return value;
}

function disposableOwner(value, field) {
  if (
    !value ||
    typeof value !== "object" ||
    typeof value.dispose !== "function"
  ) {
    throw new TypeError(
      `${field} must return an object with dispose()`
    );
  }
  return value;
}

export async function mountCaptureCombatPreviewV1({
  root,
  nativeCombatSource,
  nativeVisualSource,
  presentationAssets = null,
  arenaLight = null,
  embeddedBattle = null,
  hudLayout = undefined,
  onHudLayoutStatus = undefined,
  hudAuthoring = false,
  combatStyle = "realtime",
  combatPlacements = undefined,
  initiativeConfig = nativeCombatSource?.initiativeConfig,
  combatResource = undefined,
  sideViewSeparateCreatureIds = nativeCombatSource?.sideViewSeparateCreatureIds ?? [],
  aiAllyCreatureIds = nativeCombatSource?.aiAllyCreatureIds ?? [],
  onBattleOutcome = null,
  soundtrackProject = SOUNDTRACK_STARTER_CAPTURE_PROJECT_V1,
  soundtrackCatalog = SOUNDTRACK_STARTER_CATALOG_V1,
  resolveSoundtrackAsset = soundtrackRuntimeAssetV1,
  mountVisuals = mountCombatDemo,
  mountCombat = mountCoop2v2Test
}) {
  const mountVisualOwner = requiredFunction(
    mountVisuals,
    "mountVisuals"
  );
  const mountCombatOwner = requiredFunction(
    mountCombat,
    "mountCombat"
  );

  // 3 to 7 fighters on a side: create their slots before the visual owner
  // collects the arena slots (the template carries two per side).
  if (nativeCombatSource?.battleFormat && root?.querySelector) {
    const crowd = resolveCombatPreviewFormatV1(nativeCombatSource.battleFormat);
    ensureCombatCrowdSlotsV1({ root, teams: [crowd.localActorIds, crowd.enemyActorIds],
      displayNameByActor: Object.fromEntries((nativeCombatSource.battleFormat.actors ?? [])
        .map(actor => [actor.actorId, actor.displayName])) });
  }
  // ATB side view: the team uses the same face-on art as the enemies.
  const atbSide = combatStyle === "atb-side" && !hudAuthoring;
  const localSlots = atbSide ? [...(root.querySelectorAll?.('.fighter--player[data-demo-slot],.fighter--ally[data-demo-slot]') ?? [])] : [];
  const originalViews=localSlots.map(slot=>({slot,view:slot.dataset.demoView,side:slot.dataset.demoSide}));
  function restoreViews(){
    for(const {slot,view,side} of originalViews){
      if(view===undefined)delete slot.dataset.demoView;else slot.dataset.demoView=view;
      if(side===undefined)delete slot.dataset.demoSide;else slot.dataset.demoSide=side;
    }
  }
  for(const slot of localSlots){slot.dataset.demoSide="local";slot.dataset.demoView="opponent";}
  let visuals;
  try {
    visuals=disposableOwner(await mountVisualOwner({
      root,nativeVisualSource,
      ...(atbSide ? {sideSpriteMirror:true,
        ...(sideViewSeparateCreatureIds.length?{sideViewSeparateCreatureIds}:{})} : {}),
      ...(arenaLight === null ? {} : {initialArenaLight:arenaLight})
    }),"mountVisuals");
  } catch(error){restoreViews();throw error;}

  let combat;
  let outcomeSoundtrack = null;
  let disposed = false;
  function presentBattleOutcome(outcome) {
    if (disposed || !["victory","defeat","draw"].includes(outcome)) return;
    if (typeof onBattleOutcome === "function") {
      onBattleOutcome(outcome);
      return;
    }
    // For embedded GenSRPG/Combat without an editor callback, playback is
    // still driven by the ONE official SoundtrackSession. No extra Audio loop.
    try {
      if (!outcomeSoundtrack) outcomeSoundtrack=createCombatSoundtrackPreviewBridgeV1({
        project:soundtrackProject,catalog:soundtrackCatalog,
        resolveAudioAsset:resolveSoundtrackAsset,
        onAudioError:error=>console.warn("Musique de résultat indisponible",error)
      });
      // Draw is silent unless an explicit future scene is configured.
      outcomeSoundtrack.transitionTo("capture:combat:"+outcome);
    } catch (error) {
      console.warn("Scène de résultat non jouée",error);
    }
  }
  try {
    combat = disposableOwner(
      await mountCombatOwner({
        root,
        visuals,
        nativeCombatSource,
        ...(aiAllyCreatureIds.length?{aiAllyCreatureIds}:{}),
        embeddedBattle,
        ...(hudLayout===undefined?{}:{hudLayout}),
        ...(onHudLayoutStatus===undefined?{}:{onHudLayoutStatus}),
        ...(hudAuthoring?{hudAuthoring:true}:{}),
        ...(atbSide?{combatStyle:"atb-side",...(initiativeConfig===undefined?{}:{initiativeConfig})}:{}),
        ...(combatResource===undefined?{}:{combatResource}),
        presentationAssets,
        ...(combatPlacements?{combatPlacements,arenaId:nativeVisualSource?.arenaId}:{}),
        onBattleOutcome:presentBattleOutcome
      }),
      "mountCombat"
    );
    // Arranging the combat screen of a side-view universe: same sides as the
    // real combat (team on the right), without the turn pauses.
    if (hudAuthoring && combatStyle === "atb-side")
      root.querySelector?.("[data-combat-arena]")?.classList.add("arena--atb-side");
  } catch (error) {
    outcomeSoundtrack?.dispose();
    visuals.dispose();
    restoreViews();
    throw error;
  }

  return Object.freeze({
    visuals,
    combat,
    dispose() {
      if (disposed) {
        return;
      }
      disposed = true;
      outcomeSoundtrack?.dispose();
      combat.dispose();
      if (hudAuthoring) root.querySelector?.("[data-combat-arena]")?.classList.remove("arena--atb-side");
      visuals.dispose();
      restoreViews();
    }
  });
}
