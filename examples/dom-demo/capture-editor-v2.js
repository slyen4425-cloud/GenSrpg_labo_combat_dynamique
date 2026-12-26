import {applyArenaGroundAnchorsV1} from '../../src/assets/arena-ground-anchors-v1.js';
import {createPersonalArenaCatalogV1} from '../../src/assets/personal-arena-catalog-v1.js';
import {
  SOUNDTRACK_STARTER_CATALOG_V1,
  SOUNDTRACK_STARTER_CAPTURE_PROJECT_V1,
  SOUNDTRACK_STARTER_BATTLE_IDS_V1
} from "../../src/assets/soundtrack-starter-catalog-v1.js";
import {createSoundtrackLocalMediaV1} from "../../src/assets/soundtrack-local-media-v1.js";
import {createCaptureUniverseEditorBrowserV1} from "../../src/ui/capture-universe-editor-browser-v1.js";
import {createSoundtrackBrowserStorageV1}
 from "../../src/ui/soundtrack-browser-storage-v1.js";
import {soundtrackRuntimeAssetV1} from "../../src/assets/soundtrack-runtime-library-v1.js";
import {
  mountSoundtrackAuthoringV1
} from "../../src/ui/soundtrack-editor-v1.js";
import {
  createCombatSoundtrackPreviewBridgeV1
} from "../../src/adapters/audio/combat-soundtrack-preview-bridge-v1.js";
import {
  mountCaptureEditorHumanV2
} from "../../src/ui/capture-editor-human-v2.js?v=liane-audio-r2-20261030-snowball-v46-20261031-stage-energy-boule-20261031-ice-author-r2-20261031-charged-effects-20261031-ice-ground-spike-fog-20261031-barrier-20261031-hud-20261031-wall-spatial-20261031-wall-state-20261031-wall-geometry-20261031-persistent-ice-walls-20261101-wall-live-r2-20261101-wall-placement-ux-20261101-wall-layer-scale-xy-20261101-wall-impact-20261101-wall-bestiary-hp-20261102-channel-ground-mine-filter-20261102-ice-channel-spikes-20261102-unified-effects-20261102-pique-glace-editor-20261102-ground-filter-20261102-attack-pose-hold-20261102-gorice-pique-furie-20261102-self-periodic-prose-20261102-author-three-wall-side-hp-20261103-wall-channel-loop-audio-20261103-phone-pc-author-offset-20261103-global-fx-phone-pc-20261103-wall-trajectory-phone-pc-20261103-wall-opponent-channel-safe-20261103-lumilo-attack-role-20261104-reference-elements-skill-id-20261104-dual-status-sprite-20261104-armure-pointe-import-20261105-visual-elements-20261105-ground-approach-steps-20261105-ai-charge-hold-20261105-barrier-dual-view-20261105-barrier-side-layout-20261105-burrow-visual-fields-20261107-sylvorne-showcase-media-20261111-sylvorne-editor-media-20261111-sylvorne-combat-visuals-20261111-ko-editor-20261217-sylvorne-fx-size-20261111-recolor-20261113-recolor-sliders-20261113-carglasse-20261206-feralune-20261213-idle-exclusive-20261215-manteor-20261218-balance-clash-20261219-personal-visuals-20261219-atb-side-20261219-balance-20261220-combat-resource-20261220-stat-effects-20261220-initiative-20261220-start-full-stat-icons-20261221-combat-test-20261222-side-profiles-20261222-team-max-20261222-published-list-adventure-mirror-20261222-reglages-univers-20261222-roles-20261222-hero-look-20261222-published-retry-20261222-regles-univers-20261223-univers-mots-20261223-side-placement-20261223-stat-save-20261223-personnages-20261223-placements-20261223-summon-20261223-team-left-20261223-turns-20261223-rest-size-20261223-sons-20261223-sons2-20261223-golems-20261223-visuels-20261223-speciale-20261223-reglages-20261223-ephemus-20261224-canalisation-20261225-rework-v3-20261226";
import {
  createCreatorVisualAssetSessionV1
} from "../../src/assets/creator-visual-asset-session-v1.js";
import {
  createPersonalVisualLibraryV1
} from "../../src/assets/personal-creature-visual-library-v1.js";
import {
  createCreatorAudioAssetSessionV1
} from "../../src/assets/creator-audio-asset-session-v1.js";
import {
  createCaptureEditorPreviewSessionV2
} from "../../src/ui/capture-editor-preview-session-v2.js";
import {
  loadCaptureEditorPreviewRuntimeV1
} from "../../src/ui/capture-editor-preview-runtime-loader-v1.js?v=liane-audio-r2-20261030-snowball-v46-20261031-stage-energy-boule-20261031-ice-author-r2-20261031-charged-effects-20261031-ice-ground-spike-fog-20261031-barrier-20261031-hud-20261031-wall-spatial-20261031-wall-state-20261031-wall-geometry-20261031-persistent-ice-walls-20261101-wall-live-r2-20261101-wall-placement-ux-20261101-wall-layer-scale-xy-20261101-wall-impact-20261101-wall-bestiary-hp-20261102-channel-ground-mine-filter-20261102-ice-channel-spikes-20261102-unified-effects-20261102-pique-glace-editor-20261102-ground-filter-20261102-attack-pose-hold-20261102-gorice-pique-furie-20261102-self-periodic-prose-20261102-author-three-wall-side-hp-20261103-wall-channel-loop-audio-20261103-phone-pc-author-offset-20261103-global-fx-phone-pc-20261103-wall-trajectory-phone-pc-20261103-wall-opponent-channel-safe-20261103-lumilo-attack-role-20261104-reference-elements-skill-id-20261104-dual-status-sprite-20261104-armure-pointe-import-20261105-visual-elements-20261105-ground-approach-steps-20261105-ai-charge-hold-20261105-barrier-dual-view-20261105-barrier-side-layout-20261105-burrow-visual-fields-20261107-sylvorne-showcase-media-20261111-sylvorne-editor-media-20261111-sylvorne-combat-visuals-20261111-ko-editor-20261217-sylvorne-fx-size-20261111-recolor-20261113-recolor-sliders-20261113-carglasse-20261206-feralune-20261213-idle-exclusive-20261215-manteor-20261218-balance-clash-20261219-personal-visuals-20261219-atb-side-20261219-balance-20261220-combat-resource-20261220-stat-effects-20261220-initiative-20261220-start-full-stat-icons-20261221-combat-test-20261222-side-profiles-20261222-team-max-20261222-published-list-adventure-mirror-20261222-reglages-univers-20261222-roles-20261222-hero-look-20261222-published-retry-20261222-regles-univers-20261223-univers-mots-20261223-side-placement-20261223-stat-save-20261223-personnages-20261223-placements-20261223-summon-20261223-team-left-20261223-turns-20261223-rest-size-20261223-sons-20261223-sons2-20261223-golems-20261223-visuels-20261223-speciale-20261223-reglages-20261223-ephemus-20261224-canalisation-20261225-rework-v3-20261226";
import {
  GLOBAL_VISUAL_LIBRARY,
  globalVisualAssetUrl
} from "../../src/assets/global-visual-library.js?v=liane-audio-r2-20261030-snowball-v46-20261031-stage-energy-boule-20261031-ice-author-r2-20261031-charged-effects-20261031-ice-ground-spike-fog-20261031-barrier-20261031-hud-20261031-wall-spatial-20261031-wall-state-20261031-wall-geometry-20261031-persistent-ice-walls-20261101-wall-live-r2-20261101-wall-placement-ux-20261101-wall-layer-scale-xy-20261101-wall-impact-20261101-wall-bestiary-hp-20261102-channel-ground-mine-filter-20261102-ice-channel-spikes-20261102-unified-effects-20261102-pique-glace-editor-20261102-ground-filter-20261102-attack-pose-hold-20261102-gorice-pique-furie-20261102-self-periodic-prose-20261102-author-three-wall-side-hp-20261103-wall-channel-loop-audio-20261103-phone-pc-author-offset-20261103-global-fx-phone-pc-20261103-wall-trajectory-phone-pc-20261103-wall-opponent-channel-safe-20261103-lumilo-attack-role-20261104-reference-elements-skill-id-20261104-dual-status-sprite-20261104-armure-pointe-import-20261105-visual-elements-20261105-ground-approach-steps-20261105-ai-charge-hold-20261105-barrier-dual-view-20261105-barrier-side-layout-20261105-burrow-visual-fields-20261107-sylvorne-showcase-media-20261111-sylvorne-editor-media-20261111-sylvorne-combat-visuals-20261111-ko-editor-20261217-sylvorne-fx-size-20261111-recolor-20261113-recolor-sliders-20261113-carglasse-20261206-feralune-20261213-idle-exclusive-20261215-manteor-20261218-balance-clash-20261219-personal-visuals-20261219-atb-side-20261219-balance-20261220-combat-resource-20261220-stat-effects-20261220-initiative-20261220-start-full-stat-icons-20261221-combat-test-20261222-side-profiles-20261222-team-max-20261222-published-list-adventure-mirror-20261222-reglages-univers-20261222-roles-20261222-hero-look-20261222-published-retry-20261222-regles-univers-20261223-univers-mots-20261223-side-placement-20261223-stat-save-20261223-personnages-20261223-placements-20261223-summon-20261223-team-left-20261223-turns-20261223-rest-size-20261223-sons-20261223-sons2-20261223-golems-20261223-visuels-20261223-speciale-20261223-reglages-20261223-ephemus-20261224-canalisation-20261225-rework-v3-20261226";
import {
  demoPresentationAssets
} from "./demo-assets.js";
import {
  createCaptureSkillPresentationAssetsV2
} from "../../src/adapters/renderer/capture-skill-presentation-assets-v2.js?v=wall-spatial-20261031-wall-state-20261031-wall-geometry-20261031-ice-channel-spikes-20261102-unified-effects-20261102-pique-glace-editor-20261102-ground-filter-20261102-dual-status-20261104-sylvorne-fx-size-20261111-recolor-20261113-recolor-sliders-20261113";
import {
  createGlobalPresentationAssetResolverV1
} from "../../src/assets/global-presentation-asset-resolver-v1.js";
import {
  privateAudioRuntimeAssetV1
} from "../../src/assets/private-audio-runtime-library-v1.js";
import {
  createPrivateAudioPreviewControllerV1
} from "../../src/ui/private-audio-preview-controller-v1.js";
import {mountCaptureHudVisualAuthorV1} from '../../src/ui/capture-hud-visual-author-v1.js';
import {
  createCapturePreviewDisplayModeV1
} from "../../src/ui/capture-preview-display-mode-v1.js";
import {mountUniverseArenaReliefV1} from "../../src/adapters/renderer/dom-arena-diorama-v1.js?v=arenes-relief-20261226";
import {readArenaReliefV1,writeArenaReliefV1} from "../../src/contracts/arena-relief-setting-v1.js";
const PROFILE_URLS = Object.freeze([
  new URL("../../data/profiles/biped.profile.json", import.meta.url),
  new URL("../../data/profiles/quadruped.profile.json", import.meta.url),
  new URL("../../data/profiles/serpentine.profile.json", import.meta.url),
  new URL("../../data/profiles/flying.profile.json", import.meta.url),
  new URL("../../data/profiles/massive.profile.json", import.meta.url)
]);

async function fetchJson(url) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(
      "Ressource preview indisponible (" + response.status + ")"
    );
  }
  return response.json();
}

async function loadPreviewVisualContext() {
  const [assetCatalog, profiles] = await Promise.all([
    fetchJson(GLOBAL_VISUAL_LIBRARY.catalogUrl),
    Promise.all(PROFILE_URLS.map(url => fetchJson(url)))
  ]);
  // The exact same canonical media resolver used by browser and unit tests.
  // Preserve native headings (including explicit zero), frame metadata and
  // future presentation fields in the live author editor's battle preview.
  const resolvePresentationAsset = createGlobalPresentationAssetResolverV1({
    assetCatalog,
    assetUrlForFile: globalVisualAssetUrl
  });
  return Object.freeze({
    assetCatalog,
    profiles: Object.freeze(profiles),
    resolvePresentationAsset
  });
}

const root = document.querySelector(
  "[data-capture-editor-human]"
);
const previewShell = document.querySelector(
  "[data-capture-preview-shell]"
);
const previewHost = document.querySelector(
  "[data-capture-preview-host]"
);
const previewTemplate = document.querySelector(
  "[data-capture-preview-template]"
);
const testButton = document.querySelector(
  "[data-editor-test-combat]"
);
const backButton = document.querySelector(
  "[data-preview-back-editor]"
);
const editorStatus = root?.querySelector(
  "[data-editor-status]"
);
const arenaSelect = root?.querySelector(
  "[data-test-arena]"
);

if (
  !root ||
  !previewShell ||
  !previewHost ||
  !previewTemplate ||
  !testButton ||
  !backButton ||
  !editorStatus ||
  !arenaSelect
) {
  throw new Error("Structure Capture Editor preview incomplète");
}

const personalArenaCatalog=createPersonalArenaCatalogV1();
arenaSelect.textContent = "";
for (
  const option of
  demoPresentationAssets.arenaOptions()
) {
  const element = document.createElement("option");
  element.value = option.id;
  element.textContent = option.label;
  arenaSelect.append(element);
}
arenaSelect.value = "city";
async function refreshPersonalArenaOptions(){
 try{
  if(!await personalArenaCatalog.refresh())return;
  const selected=arenaSelect.value;
  for(const option of [...arenaSelect.options])if(option.dataset.personalArena)option.remove();
  for(const entry of personalArenaCatalog.arenaOptions()){
   const option=new Option(entry.label+' · personnelle',entry.id);
   option.dataset.personalArena='true';arenaSelect.add(option);
  }
  arenaSelect.value=[...arenaSelect.options].some(o=>o.value===selected)?selected:'city';
 }catch(error){console.warn('Catalogue personnel indisponible : décors officiels conservés',error);}
}
void refreshPersonalArenaOptions();
window.addEventListener('focus',refreshPersonalArenaOptions);
window.addEventListener('pagehide',()=>{
 window.removeEventListener('focus',refreshPersonalArenaOptions);
 personalArenaCatalog.dispose();
},{once:true});

// Independent per-game soundtrack authoring. No coupling to creature drafts,
// skill FX, test-runtime timing or user-upload storage.
const officialSoundtrackStorage=createSoundtrackBrowserStorageV1(window);
let savedSoundtrackProject=null;
try{
  savedSoundtrackProject=officialSoundtrackStorage.read(
    SOUNDTRACK_STARTER_CAPTURE_PROJECT_V1.projectId,SOUNDTRACK_STARTER_CATALOG_V1);
}catch(error){
  console.warn("Ancienne configuration audio illisible : projet d'origine conservé",error);
}
const soundtrackEditor = mountSoundtrackAuthoringV1({
  root: root.querySelector("[data-soundtrack-editor]"),
  initialCatalog:SOUNDTRACK_STARTER_CATALOG_V1,
  initialProject:savedSoundtrackProject??SOUNDTRACK_STARTER_CAPTURE_PROJECT_V1,
  saveProject:project=>officialSoundtrackStorage.save(
    project,SOUNDTRACK_STARTER_CATALOG_V1)
});
const soundtrackLocalMedia=createSoundtrackLocalMediaV1({
  catalog:SOUNDTRACK_STARTER_CATALOG_V1,allowCustom:true
});
const soundtrackLocalInput=root.querySelector("[data-soundtrack-local-files]");
const soundtrackLocalStatus=root.querySelector("[data-soundtrack-local-status]");
if(!soundtrackLocalInput||!soundtrackLocalStatus)
  throw new Error("Champs d'import de musiques manquants");
function showSoundtrackLocalStatus(message=null,error=false) {
  const ready=soundtrackLocalMedia.status().ready;
  const battleLocal=SOUNDTRACK_STARTER_BATTLE_IDS_V1
    .filter(id=>soundtrackLocalMedia.runtimeAsset(id)).length;
  soundtrackLocalStatus.textContent=
    (battleLocal===6?"6 / 6 musiques Battle disponibles pour essai local. ":"")+
    (message ?? ready+" fichier(s) MP3 chargé(s) pour cette session. Les musiques officielles restent disponibles.");
  soundtrackLocalStatus.dataset.tone=error?"error":"info";
}
soundtrackLocalInput.addEventListener("change",()=>{
  try {
    const imported=soundtrackLocalMedia.importFiles(soundtrackLocalInput.files);
    soundtrackEditor.addImportedAssets(imported);
    showSoundtrackLocalStatus(imported.imported.length+
      " musique(s) ajoutée(s) à l'onglet actif (session temporaire).");
  } catch(error) {
    showSoundtrackLocalStatus("Import musique refusé : "+(error?.message??String(error)),true);
  } finally {
    soundtrackLocalInput.value="";
  }
});


// Personal images persist in the device library shared by all universes.
const creatorVisualAssets =
  createCreatorVisualAssetSessionV1({
    library: createPersonalVisualLibraryV1()
  });
const creatorAudioAssets =
  createCreatorAudioAssetSessionV1();

function resolveEditorAudioAsset(assetId) {
  return (
    soundtrackLocalMedia.runtimeAsset(assetId) ??
    soundtrackRuntimeAssetV1(assetId) ??
    creatorAudioAssets.runtimeAsset(assetId) ??
    privateAudioRuntimeAssetV1(assetId) ??
    demoPresentationAssets.audioAsset(assetId)
  );
}

// The native Combat owner alone reads project creature/skill data.
// Unrecognised or incomplete universes fail CLOSED: never show the global
// Monster InvoC editor as though it were an independent project.
const {universeId,universeStore,universeSnapshot} =
 createCaptureUniverseEditorBrowserV1({search:globalThis.location?.search ?? ''});
let universeRevision=universeSnapshot?.revision??null;

const arenaReliefToggle=document.querySelector("[data-test-arena-3d]");
if(arenaReliefToggle){
  arenaReliefToggle.checked=readArenaReliefV1(universeId);
  arenaReliefToggle.addEventListener("change",()=>{
    try{writeArenaReliefV1(universeId,arenaReliefToggle.checked);}
    catch(error){console.warn("Réglage des arènes en relief non enregistré",error);}
  });
}

let editor;
try {
  editor = mountCaptureEditorHumanV2({
    root,
    creatorVisualAssets,
    creatorAudioAssets,
    // The author UI itself selects the tab; no post-ready synthetic click.
    initialTab: new URLSearchParams(globalThis.location?.search ?? "").get("tab") ?? "creature",
    initialDatabase: universeSnapshot?.database ?? null,
    arenaBackgroundUrl: arenaId => (personalArenaCatalog.presentationForArena(arenaId) ??
      demoPresentationAssets.presentationForArena(arenaId))?.background?.url ?? null
  });
} catch (error) {
  editorStatus.textContent =
    "Initialisation de l'éditeur impossible : " +
    (error?.message ?? String(error));
  editorStatus.dataset.tone = "error";
  throw error;
}

const speciesFromProfile = new URLSearchParams(location.search).get("species");
if (speciesFromProfile && location.hash === "#creature-stats") {
  editor.ready.then(() => editor.openSpeciesStats(speciesFromProfile)).catch(error => {
    editorStatus.textContent = error.message;
    editorStatus.dataset.tone = "error";
  });
}

if(universeSnapshot){
 const panel=document.createElement("section");
 panel.dataset.captureUniverseProjectEditor="true";
 panel.className="card";
 const label=document.createElement("p");
 label.textContent="Univers indépendant — catalogue personnages et capacités";
 const save=document.createElement("button");
 save.type="button";save.textContent="Enregistrer le catalogue de cet univers";
 const notice=document.createElement("p");
 notice.setAttribute("role","status");
 notice.textContent="Modifie les fiches et capacités, puis enregistre ce projet. Aucun autre univers n’est modifié.";
 save.addEventListener("click",async()=>{
  try{
   await editor.ready;
   const result=universeStore.save(universeId,editor.readDatabase({includePendingSpecies:true}),
    {expectedRevision:universeRevision});
   universeRevision=result.revision;
   const words=editor.readUniverseVocabulary?.();
   notice.textContent="Catalogue sauvegardé dans cet univers (révision "+universeRevision+")."+
    (words?" Mots en jeu : "+words.singular+" / "+words.plural+".":"");
   notice.dataset.tone="ok";
  }catch(error){
   notice.textContent="Sauvegarde refusée sans modifier les autres univers : "+String(error?.message??error);
   notice.dataset.tone="error";
  }
 });
 panel.append(label,save,notice);
 const skillsPanel=root.querySelector('[data-editor-panel="skills"]');
 if(skillsPanel){
  const card=document.createElement("article");
  card.className="card";
  const help=document.createElement("p");
  help.textContent="Ajoute à cet univers les capacités du jeu d’origine qui lui manquent. Aucune n’est équipée, aucune capacité existante n’est remplacée.";
  const add=document.createElement("button");
  add.type="button";add.dataset.addOriginSkills="true";
  add.textContent="Ajouter les capacités du jeu d’origine";
  const result=document.createElement("p");
  result.setAttribute("role","status");
  add.addEventListener("click",async()=>{
   add.disabled=true;result.textContent="Ajout en cours…";
   try{
    const {added,total}=await editor.addOriginSkills();
    result.textContent=added
     ?added+" capacités ajoutées ("+total+" au total). Appuie sur « Enregistrer le catalogue de cet univers » en haut pour les garder."
     :"Aucune capacité manquante ("+total+" au total).";
    result.dataset.tone="ok";
   }catch(error){
    result.textContent="Ajout impossible, catalogue inchangé : "+String(error?.message??error);
    result.dataset.tone="error";
   }finally{add.disabled=false;}
  });
  card.append(help,add,result);
  skillsPanel.prepend(card);
 }
 const nav=root.querySelector(".editor-tabs");
 nav?.insertAdjacentElement("afterend",panel);
 const bestiary=root.querySelector('a.bestiary-link');
 if(bestiary){
  const target=new URL(bestiary.href,location.href);
  target.searchParams.set("universe",universeId);
  bestiary.href=target.href;
 }
}

const creatureLibraryState = root.querySelector(
  "[data-creature-library-state]"
);
editor.ready.catch((error) => {
  if (creatureLibraryState) {
    creatureLibraryState.textContent =
      "Chargement des créatures impossible : " +
      (error?.message ?? String(error));
    creatureLibraryState.dataset.tone = "error";
  }
});

let previewRuntime = null;
const previewRuntimePromise = editor.ready
  .then(() =>
    loadCaptureEditorPreviewRuntimeV1()
  )
  .then((runtime) => {
    previewRuntime = runtime;
    return runtime;
  })
  .catch((error) => {
    editorStatus.textContent =
      "Runtime de preview combat indisponible : " +
      error.message;
    editorStatus.dataset.tone = "error";
    throw error;
  });

const audioPreviewController =
  createPrivateAudioPreviewControllerV1({
    root,
    resolveAudioAsset:
      resolveEditorAudioAsset
  });

const previewDisplayMode =
  createCapturePreviewDisplayModeV1({
    documentRef: document,
    screenRef: globalThis.screen,
    fullscreenHost:
      document.documentElement,
    previewShell
  });

let visualContext = null;
const visualContextPromise = loadPreviewVisualContext()
  .then((context) => {
    visualContext = context;
    return context;
  })
  .catch((error) => {
    editorStatus.textContent =
      "Preview combat indisponible : " + error.message;
    editorStatus.dataset.tone = "error";
    throw error;
  });

Promise.all([
  visualContextPromise,
  previewRuntimePromise,
  editor.ready
]).then(() => {
  testButton.disabled = false;
}).catch(error => {
  editorStatus.textContent = "Combat de test indisponible : " + error.message;
  editorStatus.dataset.tone = "error";
});

function readCombatLightEditor() {
  // Preview-only arena settings from the Combat tab; never exported as
  // authored creature data or copied into another runtime registry.
  const controls = root.querySelector("[data-combat-light-settings] [data-shadow-light-controls]");
  if (!controls) throw new Error("Réglages d'éclairage introuvables dans l'onglet Combat");
  const value = name => controls.querySelector("[data-shadow-light-" + name + "]")?.value;
  return Object.freeze({
    mode: value("mode"),
    azimuthDeg: value("azimuth"),
    elevationDeg: value("elevation"),
    softness: Number(value("softness")) / 100,
    intensity: Number(value("intensity")) / 100,
    flightHeightPx: value("flight-height")
  });
}

function setMode(mode) {
  const preview = mode === "preview";
  root.hidden = preview;
  previewShell.hidden = !preview;
  document.body.dataset.editorView = mode;
}

function clonePreviewRoot(nativeCombatSource) {
  previewHost.replaceChildren(
    previewTemplate.content.cloneNode(true)
  );

  const previewRoot = previewHost.querySelector(
    "[data-combat-demo]"
  );
  if (!previewRoot) {
    throw new Error("Template combat preview invalide");
  }

  const activeActorIds = new Set(
    nativeCombatSource.battleFormat.actors.map(
      (actor) => actor.actorId
    )
  );

  const actorById = new Map(
    nativeCombatSource.battleFormat.actors.map(
      (actor) => [actor.actorId, actor]
    )
  );

  for (
    const element of previewRoot.querySelectorAll(
      "[data-preview-actor-ui]"
    )
  ) {
    const actorId =
      element.dataset.previewActorUi;
    const actor = actorById.get(actorId);
    element.hidden = !activeActorIds.has(actorId);

    if (actor) {
      for (
        const label of element.querySelectorAll(
          "[data-demo-label], strong"
        )
      ) {
        label.textContent = actor.displayName;
      }
    }
  }

  return previewRoot;
}

function applyPreviewArenaPresentation(
  previewRoot,
  arenaId
) {
  const arena = previewRoot.querySelector(
    "[data-combat-arena]"
  );
  if (!arena) {
    throw new Error(
      "Arène de preview introuvable"
    );
  }

  const presentation =
    personalArenaCatalog.presentationForArena(arenaId) ??
    demoPresentationAssets.presentationForArena(
      arenaId
    );

  if (!presentation?.background?.url) {
    throw new RangeError(
      "Présentation d’arène inconnue : " +
        arenaId
    );
  }

  applyArenaGroundAnchorsV1(arena,presentation?.groundAnchors);

  arena.dataset.arenaBackground = "image";
  arena.dataset.arenaTheme = arenaId;
  arena.style.setProperty(
    "--arena-background-image",
    `url("${presentation.background.url}")`
  );
  arena.style.setProperty(
    "--arena-background-position",
    presentation.backgroundPosition ??
      "center"
  );
  arena.style.setProperty(
    "--arena-background-size",
    presentation.backgroundSize ??
      "cover"
  );
  mountPreviewDiorama(arena, presentation);
}

// Relief de l'arène derrière les combattants, selon le réglage de l'univers. Il se
// libère seul quand la preview est retirée ; sans lui, l'arène peinte reste affichée.
function mountPreviewDiorama(arena, presentation) {
  requestAnimationFrame(() => mountUniverseArenaReliefV1({
    arena, background: presentation.background,
    universeId
  }).catch(error => console.warn("Décor en relief indisponible", error)));
}

function resolvePreviewPresentationAsset(assetId) {
  const demoAsset = demoPresentationAssets.asset(assetId);
  if (demoAsset) {
    return demoAsset;
  }

  const creatorAsset =
    creatorVisualAssets.asset(assetId);
  if (creatorAsset) {
    return Object.freeze({
      assetId,
      url: creatorAsset.resource.runtimeUrl,
      frameCount: 1,
      playbackMode: "once"
    });
  }

  // The media catalog is the only source of the sprite's native facing.
  // Never rebuild a partial asset object here: dropping headingRad turns
  // opponent projectiles (e.g. Graine sansue) the wrong way in REAL combat.
  return visualContext?.resolvePresentationAsset?.(assetId) ?? null;
}

function buildPreviewPresentationAssets(
  nativeCombatSource
) {
  const native =
    createCaptureSkillPresentationAssetsV2({
      skillPresentations:
        nativeCombatSource.skillPresentations ?? {},
      assetForId: resolvePreviewPresentationAsset,
      audioAssetForId(assetId) {
        return resolveEditorAudioAsset(assetId);
      }
    });

  return Object.freeze({
    asset(assetId) { return resolvePreviewPresentationAsset(assetId); },
    // The same native asset resolver must reach persistent wall overlays in
    // both 1v1 and 2v2. 2v2 reads visualAsset, not the legacy asset alias.
    visualAsset(assetId) { return native.visualAsset(assetId); },
    presentationForArena(arenaId) {
      return personalArenaCatalog.presentationForArena(arenaId) ??
        demoPresentationAssets.presentationForArena(
          arenaId
        );
    },
    presentationForSkill(skillId, context = {}) {
      return (
        native.presentationForSkill(skillId, context) ??
        demoPresentationAssets.presentationForSkill(
          skillId,
          context
        )
      );
    },
    statusPresentationFor(statusId, context = {}) {
      return native.statusPresentationFor(statusId, context);
    },
    audioAsset(assetId) {
      return (
        native.audioAsset(assetId) ??
        resolveEditorAudioAsset(assetId)
      );
    }
  });
}

let hudAuthoringRequested=false;
const session = createCaptureEditorPreviewSessionV2({
  editor,
  adaptVisualExport(exported) {
    if (!visualContext) {
      throw new Error(
        "Contexte visuel de preview non chargé"
      );
    }

    if (!previewRuntime) {
      throw new Error(
        "Runtime de preview combat non chargé"
      );
    }

    return previewRuntime
      .adaptCaptureExportToNativeVisualSourceV1({
      exported,
      assetCatalog: {
        ...visualContext.assetCatalog,
        assets: [
          ...(visualContext.assetCatalog.assets ?? []),
          ...creatorVisualAssets.list()
        ]
      },
      profiles: visualContext.profiles,
      assetUrlForFile: globalVisualAssetUrl
    });
  },
  async mountPreview({
    nativeCombatSource,
    nativeVisualSource
  }) {
    const previewRoot = clonePreviewRoot(
      nativeCombatSource
    );

    applyPreviewArenaPresentation(
      previewRoot,
      nativeVisualSource.arenaId
    );

    if (!previewRuntime) {
      throw new Error(
        "Runtime de preview combat non chargé"
      );
    }

    // Same SoundtrackSession is retained through normal battle and result.
    // Combat only reports the final, roster-aware result; the music editor
    // remains the sole owner of the chosen scene/asset IDs.
    let soundtrack = null;
    const layoutWarning=previewShell.querySelector('[data-hud-layout-warning]');
    const mounted =
      await previewRuntime
        .mountCaptureCombatPreviewV1({
      root: previewRoot,
      nativeCombatSource,
      nativeVisualSource,
      arenaLight: readCombatLightEditor(),
      hudLayout:editor.readHudLayout(),
      hudAuthoring:hudAuthoringRequested,
      initiativeConfig:editor.readInitiative?.(),
      combatStyle:editor.readCombatStyle?.()??"realtime",
      combatPlacements:editor.readCombatPlacements?.(),
      combatResource:editor.readCombatResource?.(),
      sideViewSeparateCreatureIds:editor.readSideViewSeparateIds?.()??[],
      aiAllyCreatureIds:editor.readAiAllyIds?.()??[],
      onHudLayoutStatus(message){if(layoutWarning){layoutWarning.textContent=message;layoutWarning.hidden=!message;}},
      onBattleOutcome(outcome) {
        soundtrack?.transitionTo("capture:combat:"+outcome);
      },
      presentationAssets:
        buildPreviewPresentationAssets(
          nativeCombatSource
        )
    });

    let visualAuthor=null;
    try{if(hudAuthoringRequested)visualAuthor=mountCaptureHudVisualAuthorV1({
      root:previewRoot,toolbar:previewShell.querySelector('[data-hud-author-toolbar]'),
      hudOwner:mounted.combat.hudOwner,readLayout:()=>editor.readHudLayout(),
      writeLayout:value=>editor.writeHudLayout(value),
      startTest:()=>{if(mounted.combat.startHudTest())soundtrack?.transitionTo('capture:combat:normal');}
    });}catch(error){mounted.dispose();previewHost.replaceChildren();throw error;}

    // Opt-in authored soundtrack. No entry means silence and never blocks
    // existing battle audio. The combat session exclusively owns skill SFX.
    try {
      soundtrack = createCombatSoundtrackPreviewBridgeV1({
        project:soundtrackEditor.snapshot(),
        catalog:soundtrackEditor.catalog(),
        resolveAudioAsset:resolveEditorAudioAsset,
        onAudioError(error) {
          // A missing/blocked music file does not invalidate gameplay.
          console.warn("Soundtrack indisponible en prévisualisation", error);
        }
      });
      if(!hudAuthoringRequested)soundtrack.transitionTo("capture:combat:normal");
    } catch (error) {
      console.warn("Musique de prévisualisation désactivée",error);
      soundtrack?.dispose();
      soundtrack=null;
    }

    let disposed = false;
    return Object.freeze({
      dispose() {
        if (disposed) {
          return;
        }
        disposed = true;
        visualAuthor?.dispose();
        soundtrack?.dispose();
        mounted.dispose();
        previewHost.replaceChildren();
      }
    });
  },
  onModeChange: setMode
});

testButton.disabled = true;
setMode("editor");

root.querySelector("[data-hud-layout-preview]")?.addEventListener("click",()=>{
  if(!testButton.disabled){hudAuthoringRequested=true;testButton.click();}
});

testButton.addEventListener("click", async () => {
  testButton.disabled = true;

  const displayModePromise =
    previewDisplayMode.enter({
      enabled: true
    });

  try {
    await Promise.all([
      visualContextPromise,
      previewRuntimePromise
    ]);
    await displayModePromise;
    const launchResult =
      await session.launch({hudAuthoring:hudAuthoringRequested});

    if (launchResult?.ok !== true) {
      await previewDisplayMode.leave();
    }
  } catch (error) {
    await previewDisplayMode.leave();
    editorStatus.textContent =
      "Impossible de lancer le combat : " + error.message;
    editorStatus.dataset.tone = "error";
    setMode("editor");
  } finally {
    hudAuthoringRequested=false;
    testButton.disabled =
      visualContext === null ||
      session.previewActive;
  }
});

backButton.addEventListener("click", () => {
  session.returnToEditor();
  testButton.disabled =
    visualContext === null;
  void previewDisplayMode.leave();
});

window.addEventListener(
  "pagehide",
  () => {
    audioPreviewController.dispose();
    session.dispose();
    void previewDisplayMode.dispose();
  },
  { once: true }
);


globalThis.addEventListener(
  "pagehide",
  () => {
    soundtrackLocalMedia.dispose();
    creatorAudioAssets.dispose();
    creatorVisualAssets.dispose();
  },
  { once: true }
);
