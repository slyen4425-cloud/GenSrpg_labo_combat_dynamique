import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {CAPTURE_SHOWCASE_CREATURE_PRESET_FILES_V1} from "../../src/catalogs/capture-showcase-creature-presets-v1.js";
import {normalizeCreaturePresentationBinding} from "../../src/contracts/creature-presentation-binding.js";

const read=path=>JSON.parse(readFileSync(new URL("../../"+path,import.meta.url),"utf8"));
test("every published creature with a certified idle pair has its own FACE and DOS, combined engine mode and authored idle scale",()=>{
 const files=CAPTURE_SHOWCASE_CREATURE_PRESET_FILES_V1;
 assert.equal(files.length,32);
 const ids=new Set();
 let configured=0,waiting=0;
 for(const path of files){
  const p=read(path).draft.presentation;
  if(path.endsWith("/Ephemus.capture-creature-transfer-v1.json")){
   // Separate #398 owns the as-yet unpublished Ephemus animation media.
   waiting++;continue;
  }
  if(/\/crea_(gravok|fonderak|astrolithe)\./.test(path)){
   // Golems: their own animations are not delivered yet, so none is borrowed.
   assert.equal(p.visual.idle,undefined,path);waiting++;continue;
  }
  const normalized=normalizeCreaturePresentationBinding(p);
  assert.equal(normalized.version,11,path);
  const idle=normalized.visual.idle;
  assert.equal(idle.mode,"both",path);
  for(const view of ["front","back"]){
   assert.ok(Number.isFinite(idle[view].displayScale)&&idle[view].displayScale>0,path);
   assert.deepEqual(idle[view],p.visual.idle[view],path+" authored "+view+" settings");
  }
  const suffix=["carglasse","Vipfer","crea_mer_3"].some(id=>path.endsWith("/"+id+".capture-creature-transfer-v1.json"))?"strip":"gif";
  if(path.endsWith("/Veldra_crea.capture-creature-transfer-v1.json")){
   assert.equal(idle.frontAssetId,"pack:capture:creature-veldra-idle-opponent-release-v2");
   assert.equal(idle.backAssetId,"pack:capture:creature-veldra-idle-player-release-v2");
  }else{
  assert.equal(idle.frontAssetId,p.visual.front.assetId.replace(/-opponent-(01|v1)$/,"-idle-opponent-"+suffix+"-v1"),path);
  assert.equal(idle.backAssetId,p.visual.back.assetId.replace(/-player-(01|v1)$/,"-idle-player-"+suffix+"-v1"),path);
  }
  for(const id of [idle.frontAssetId,idle.backAssetId]){
   assert.ok(id.includes("-idle-"),path);
   assert.ok(!ids.has(id),"shared or duplicate idle "+id);ids.add(id);
  }
  assert.deepEqual(normalizeCreaturePresentationBinding(normalized),normalized,path);
  configured++;
 }
 assert.equal(configured,28);assert.equal(ids.size,56);assert.equal(waiting,4);
});


// All live cards are importable and roundtrip without losing authored changes.
test("every Showcase creature preserves its canonical author data through export and reimport",async()=>{
 const {importCaptureTransferJsonV1,exportCaptureCreatureTransferJsonV1}=await import("../../src/adapters/input/capture/capture-entity-transfer-v1.js");
 const {normalizeCaptureStatRegistryV1}=await import("../../src/contracts/capture-stat-registry-v1.js");
 const statRegistry=normalizeCaptureStatRegistryV1(read("data/capture/monster-capture-stat-registry.v1.json"));
 const ids=new Set();
 for(const path of CAPTURE_SHOWCASE_CREATURE_PRESET_FILES_V1){
  const imported=importCaptureTransferJsonV1(readFileSync(new URL("../../"+path,import.meta.url),"utf8"),{statRegistry});
  assert.equal(imported.kind,"creature",path);
  assert.ok(!ids.has(imported.value.draft.id),path);ids.add(imported.value.draft.id);
  const exported=exportCaptureCreatureTransferJsonV1(imported.value,{statRegistry});
  assert.deepEqual(importCaptureTransferJsonV1(exported,{statRegistry}).value,imported.value,path);
 }
});
