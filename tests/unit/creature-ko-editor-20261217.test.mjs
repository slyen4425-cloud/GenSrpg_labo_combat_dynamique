import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {normalizeCreaturePresentationBinding} from "../../src/contracts/creature-presentation-binding.js";
import {normalizeCreatureKoVisualV1} from "../../src/contracts/creature-ko-visual-v1.js";
import {resolveCreatureKoAssetV1} from "../../src/assets/creature-ko-visual-v1.js";
import {captureEditorAssetMatchesRoleV1,buildHumanCreatureDraftV3} from "../../src/ui/capture-editor-human-v2.js";
import {importCaptureTransferJsonV1,exportCaptureCreatureTransferJsonV1} from "../../src/adapters/input/capture/capture-entity-transfer-v1.js";
const read=p=>readFileSync(new URL("../../"+p,import.meta.url),"utf8");
const record=JSON.parse(read("data/capture/showcase/crea_voltik.capture-creature-transfer-v1.json"));
const registry=JSON.parse(read("data/capture/monster-capture-stat-registry.v1.json"));
const binding=record.draft.presentation;
const koId="pack:capture:creature-voltige-ko-opponent-release-v2";
const ko={front:{mode:"sprite",assetId:koId,displayScale:1.4,frameSpeedMultiplier:2},back:{mode:"auto",frameSpeedMultiplier:.5}};
test("optional KO extends existing V11 without migrating idle or other legacy records",()=>{
  assert.equal(normalizeCreaturePresentationBinding(binding).visual.ko,undefined);
  const updated=normalizeCreaturePresentationBinding({...binding,visual:{...binding.visual,ko}});
  assert.deepEqual(updated.visual.ko,ko);
  assert.deepEqual(updated.visual.idle,normalizeCreaturePresentationBinding(binding).visual.idle);
  assert.deepEqual(normalizeCreaturePresentationBinding(updated),updated);
  for(const invalid of [{front:{mode:"sprite",assetId:"bad"}},{back:{mode:"auto",frameSpeedMultiplier:0}},{front:{displayScale:9}},{front:{mode:"engine",assetId:koId}},{left:{mode:"auto"}}])
    assert.throws(()=>normalizeCreatureKoVisualV1(invalid));
});
test("save and export KO through the same author transfer; stats and loadout unchanged",()=>{
  const d=record.draft,p=d.presentation,v=p.visual;
  const fields={...d,linkedSkillIds:d.skillIds,profileId:p.profileId,displayScale:p.displayScale,position:p.position,
    viewOverrides:p.viewOverrides,sockets:p.sockets,audio:p.audio,
    resistances:Object.fromEntries(d.resistances.map(x=>[x.kind.slice(8),x.value])),
    visual:{frontAssetId:v.front.assetId,backAssetId:v.back.assetId,iconAssetId:v.icon.assetId,
      idleMode:v.idle.mode,idleFrontAssetId:v.idle.frontAssetId,idleBackAssetId:v.idle.backAssetId,
      idleFront:v.idle.front,idleBack:v.idle.back,ko}};
  const draft=buildHumanCreatureDraftV3(fields);
  assert.deepEqual(draft.presentation.visual.ko,ko);
  const value=importCaptureTransferJsonV1(JSON.stringify({...record,draft:{...d,presentation:{...p,visual:{...v,ko}}}}),{statRegistry:registry}).value;
  const restored=importCaptureTransferJsonV1(exportCaptureCreatureTransferJsonV1(value,{statRegistry:registry}),{statRegistry:registry}).value;
  assert.deepEqual(restored,value);
  assert.deepEqual(restored.loadout,record.loadout);
  assert.deepEqual(restored.statValues,record.statValues);
});
test("KO chooser accepts only certified combat strips and both directions remain independent",()=>{
  const asset={id:koId,mediaType:"image",assetType:"sprite",category:"creature",tags:["creature","ko","opponent"],compatibility:{uses:["combat","capture"]},resource:{file:"capture/creatures/voltige/release-v3/ko-opponent-strip.webp",mime:"image/webp",format:"sprite-strip",frameCount:32,frameMs:50,playbackMode:"hold-last"}};
  assert.equal(captureEditorAssetMatchesRoleV1(asset,"ko"),true);
  assert.equal(captureEditorAssetMatchesRoleV1(asset,"attack"),false);
  assert.equal(captureEditorAssetMatchesRoleV1({...asset,tags:["creature","attack","opponent"]},"ko"),false);
  const assets=[asset,{id:binding.visual.front.assetId,resource:{file:"capture/creatures/voltige/release-v3/model-opponent.webp"}}];
  assert.equal(resolveCreatureKoAssetV1(binding,"opponent",assets),asset);
  assert.equal(resolveCreatureKoAssetV1(binding,"player",assets),null);
  const html=read("examples/dom-demo/capture-editor-v2.html");
  for(const side of ["front","back"])for(const field of ["visual","scale","speed","play","preview"])assert.ok(html.includes("data-creature-ko-"+side+"-"+field));
  assert.match(html,/ko-editor-20261217/);
});
