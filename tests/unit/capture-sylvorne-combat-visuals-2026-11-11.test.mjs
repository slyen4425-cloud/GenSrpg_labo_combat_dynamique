import {beforeRefaitesTextV1} from "../helpers/showcase-refaites-20261225.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {importCaptureTransferJsonV1} from "../../src/adapters/input/capture/capture-entity-transfer-v1.js";
import {normalizeCaptureStatRegistryV1} from "../../src/contracts/capture-stat-registry-v1.js";
import {normalizeCaptureProgressionRulesV1} from "../../src/contracts/capture-progression-rules-v1.js";
import {buildCaptureEditorCombatTestV1} from "../../src/ui/capture-editor-combat-test-v1.js";
import {adaptCaptureExportToNativeVisualSourceV1} from "../../src/adapters/input/capture/capture-export-to-native-visual-source-v1.js";
import {loadCombatDemoVisualSource} from "../../src/ui/demo-app.js";
import {captureEditorAssetMatchesRoleV1} from "../../src/ui/capture-editor-human-v2.js";
import {globalVisualAssetUrl} from "../../src/assets/global-visual-library.js";
const read=async path=>beforeRefaitesTextV1(await readFile(new URL("../../"+path,import.meta.url),"utf8"));
const media=[
  ["front","pack:capture:creature-sylvorne-opponent-01","capture/creatures/sylvorne/runtime/sylvorne_face.png","sprite"],
  ["back","pack:capture:creature-sylvorne-player-01","capture/creatures/sylvorne/runtime/sylvorne_dos.png","sprite"],
  ["icon","pack:capture:creature-sylvorne-icon-01","capture/creatures/sylvorne/runtime/sylvorne_icone.png","portrait"]
];
test("Sylvorne: real Showcase -> editor combat export -> native visual adapter -> actor slots",async()=>{
  const registry=normalizeCaptureStatRegistryV1(JSON.parse(await read("data/capture/monster-capture-stat-registry.v1.json")));
  const progressionRules=normalizeCaptureProgressionRulesV1(JSON.parse(await read("data/capture/monster-capture-progression-rules.v1.json")));
  const creature=importCaptureTransferJsonV1(await read("data/capture/showcase/crea_sylvorne.capture-creature-transfer-v1.json"),{statRegistry:registry}).value;
  const configuredCreatures=new Map([[creature.draft.id,{draft:creature.draft,loadout:creature.loadout,statValues:creature.statValues}]]);
  const configuredSkills=new Map();
  for(const id of creature.draft.skillIds){
    const skill=importCaptureTransferJsonV1(await read("data/capture/showcase/"+id+".capture-skill-transfer-v1.json")).value.draft;
    configuredSkills.set(id,skill);
  }
  const combatRules={schema:"capture-combat-rules-editor-draft-v1",maxEnergy:12,initialEnergy:12,energyChargeAmount:1,energyChargeIntervalMs:2000,movementEnergyPerStep:1,chargeTimeModifierPct:0};
  const exported=buildCaptureEditorCombatTestV1({
    configuredCreatures,configuredSkills,localCreatureIds:["crea_sylvorne"],
    opponentCreatureIds:["crea_sylvorne"],activePerTeam:1,arenaId:null,
    combatRules,statRegistry:registry,progressionRules,previewLevel:20
  });
  const assets=media.map(([,id,file,assetType])=>({
    id,mediaType:"image",assetType,category:assetType==="portrait"?"ui":"creature",
    tags:["capture","creature","sylvorne"],
    compatibility:{uses:["editor","combat","capture"]},
    resource:{file,mime:"image/png"}
  }));
  for(const id of ["pack:capture:creature-sylvorne-idle-player-gif-v1","pack:capture:creature-sylvorne-idle-opponent-gif-v1"]){
    assets.push({id,mediaType:"image",assetType:"animated-image",category:"creature",resource:{file:id+".gif",mime:"image/gif",frameCount:1}});
  }
  assets.push({"id":"pack:capture:sprite-teleportation-1","mediaType":"image","resource":{"manifest":"capture/sprites/skills/teleportation_1/sprite_skill_teleportation_1_sequence.json","format":"image-sequence"}});
  const profile=JSON.parse(await read("data/profiles/massive.profile.json"));
  const native=adaptCaptureExportToNativeVisualSourceV1({
    exported,assetCatalog:{assets},profiles:[profile],assetUrlForFile:globalVisualAssetUrl
  });
  assert.equal(native.creatureMetas.length,1,"both actor slots must reuse the one Sylvorne definition");
  const meta=native.creatureMetas[0];
  assert.equal(meta.id,"crea_sylvorne");
  assert.equal(meta.profile,"massive");
  assert.equal(meta.idleMode,"both");
  assert.equal(meta.idleFxByView.player.assetId,"pack:capture:creature-sylvorne-idle-player-gif-v1");
  assert.equal(meta.idleFxByView.opponent.assetId,"pack:capture:creature-sylvorne-idle-opponent-gif-v1");
  assert.equal(meta.idleFxByView.player.displayScale,creature.draft.presentation.visual.idle.back.displayScale);
  assert.equal(meta.idleFxByView.opponent.displayScale,creature.draft.presentation.visual.idle.front.displayScale);
  assert.equal(meta.presentationFallback,undefined,"must never use SANS IMAGE");
  assert.equal(meta.runtimePreview.player,globalVisualAssetUrl(media[1][2]));
  assert.equal(meta.runtimePreview.opponent,globalVisualAssetUrl(media[0][2]));
  assert.equal(meta.runtimePreview.icon,globalVisualAssetUrl(media[2][2]));
  assert.equal(meta.displayScale.player,1.6);
  assert.equal(meta.displayScale.opponent,1.16);
  assert.deepEqual(meta.offsetByView.opponent,{x:0,y:45},"Sylvorne opponent must be lowered by 45px");
  assert.deepEqual(meta.offsetByView.player,{x:0,y:0},"Sylvorne player view must remain anchored at Y=0");
  const visuals=await loadCombatDemoVisualSource({
    nativeVisualSource:native,
    fetchImpl:()=>{throw Error("Preview must use the injected native visual source, not demo creature fixtures");}
  });
  assert.equal(visuals.creatureMetas[0],meta);
  assert.deepEqual(exported.actors.map(actor=>actor.creatureId),["crea_sylvorne","crea_sylvorne"]);
});
test("Sylvorne portrait is selectable as creature icon without polluting reaction icons",()=>{
  const portrait={assetType:"portrait",mediaType:"image",category:"ui",tags:["capture","creature","sylvorne"],compatibility:{uses:["editor"]}};
  assert.equal(captureEditorAssetMatchesRoleV1(portrait,"creature-icon"),true);
  assert.equal(captureEditorAssetMatchesRoleV1(portrait,"icon"),false);
  const ordinaryIcon={assetType:"icon",mediaType:"image",category:"ui",tags:["skill"],compatibility:{uses:["editor"]}};
  assert.equal(captureEditorAssetMatchesRoleV1(ordinaryIcon,"creature-icon"),true);
  const unsafe={...portrait,compatibility:{uses:["combat"]}};
  assert.equal(captureEditorAssetMatchesRoleV1(unsafe,"creature-icon"),false);
});

test("public combat preview uses one Sylvorne cache revision from HTML to live actor renderer",async()=>{
  const html=await read("examples/dom-demo/capture-editor-v2.html");
  const rev=html.match(/capture-editor-v2[.]js[?]v=([^"]+)/)?.[1];
  assert.ok(rev?.endsWith("sylvorne-fx-size-20261111-recolor-20261113-recolor-sliders-20261113-carglasse-20261206-feralune-20261213-idle-exclusive-20261215-manteor-20261218-balance-clash-20261219-personal-visuals-20261219-atb-side-20261219-balance-20261220-combat-resource-20261220-stat-effects-20261220-initiative-20261220-start-full-stat-icons-20261221-combat-test-20261222-side-profiles-20261222-team-max-20261222-published-list-adventure-mirror-20261222-reglages-univers-20261222-roles-20261222-hero-look-20261222-published-retry-20261222-regles-univers-20261223-univers-mots-20261223-side-placement-20261223-stat-save-20261223-personnages-20261223-placements-20261223-summon-20261223-team-left-20261223-turns-20261223-rest-size-20261223-sons-20261223-sons2-20261223-golems-20261223-visuels-20261223-speciale-20261223-reglages-20261223-ephemus-20261224-canalisation-20261225-rework-v3-20261226"));
  for(const [path,dependencies] of [
    ["examples/dom-demo/capture-editor-v2.js",["capture-editor-human-v2.js","capture-editor-preview-runtime-loader-v1.js"]],
    ["src/ui/capture-editor-preview-runtime-loader-v1.js",["capture-combat-preview-v1.js"]],
    ["src/ui/capture-combat-preview-v1.js",["demo-app.js","combat-2v2-test-ui.js"]]
  ]){
    const source=await read(path);
    for(const dependency of dependencies)
      assert.ok(source.includes(dependency+"?v="+rev),"stale combat module "+dependency+" in "+path);
  }
});
