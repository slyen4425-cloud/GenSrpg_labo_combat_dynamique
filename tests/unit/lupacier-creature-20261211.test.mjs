import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {CAPTURE_SHOWCASE_CREATURE_PRESET_FILES_V1 as creatures} from "../../src/catalogs/capture-showcase-creature-presets-v1.js";
import {CAPTURE_SHOWCASE_SKILL_PRESET_FILES_V1 as skills} from "../../src/catalogs/capture-showcase-skill-presets-v1.js";
import {importCaptureTransferJsonV1} from "../../src/adapters/input/capture/capture-entity-transfer-v1.js";
import {normalizeCaptureStatRegistryV1} from "../../src/contracts/capture-stat-registry-v1.js";
const read=p=>readFileSync(new URL("../../"+p,import.meta.url),"utf8");
const registry=normalizeCaptureStatRegistryV1(JSON.parse(read("data/capture/monster-capture-stat-registry.v1.json")));
const load=p=>importCaptureTransferJsonV1(read(p),{statRegistry:registry});
test("Lupacier: registered native loadout and official face/back/idle IDs",()=>{
 const p=creatures.find(p=>p.endsWith("/lupacier.capture-creature-transfer-v1.json")); assert.ok(p);
 const {kind,value}=load(p); assert.equal(kind,"creature"); assert.deepEqual(value.draft.elements,["steel"]); assert.equal(value.statValues.values.health,140);
 const v=value.draft.presentation.visual; assert.equal(v.front.assetId,"pack:capture:creature-lupacier-opponent-01"); assert.equal(v.back.assetId,"pack:capture:creature-lupacier-player-01"); assert.equal(v.idle.frontAssetId,"pack:capture:creature-lupacier-idle-opponent-gif-v1"); assert.equal(v.idle.backAssetId,"pack:capture:creature-lupacier-idle-player-gif-v1");
 const ids=value.loadout.slots.map(s=>s.skillId); assert.equal(new Set(ids).size,5);
 const ds=ids.map(id=>{const p=skills.find(p=>p.endsWith("/"+id+".capture-skill-transfer-v1.json"));assert.ok(p,id);const s=load(p);assert.equal(s.kind,"skill");assert.equal(s.value.draft.definition.element,"steel");return JSON.parse(read(p)).draft.definition;});
 assert.equal(ds[0].effects[0].channel,"physical"); const marker=ds[0].effects[1].marker;assert.equal(marker.maxStacks,5);assert.equal(marker.permanent,true);assert.equal(ds[0].effects[1].targetScope,"self");
 const evade=ds[1].effects[0].status;assert.equal(evade.onEvent.event,"evaded");assert.equal(evade.onEvent.effects[0].charges,2);assert.deepEqual(evade.onEvent.effects[0].marker,marker);
 assert.equal(ds[2].markerCost.count,2);assert.equal(ds[2].effects[0].status.durationMs,5000);assert.equal(ds[3].markerCost.count,3);assert.equal(ds[3].effects[0].amount,40);assert.equal(ds[3].effects[0].channel,"steel");assert.equal(ds[3].effects[0].ignoreResistancePct,75);
 assert.equal(ds[4].markerCost.count,5);assert.equal(ds[4].maxUsesPerCombat,1);assert.equal(ds[4].loadoutSlot,"ultimate");const dance=ds[4].effects[0].status;assert.equal(dance.durationMs,30000);assert.equal(dance.onEvent.effects[0].amount,20);assert.equal(dance.onEvent.effects[0].channel,"steel");
});

test("Lupacier uses exact front/back media roles and creature-owned shared audio",()=>{
const {value}=load(creatures.find(p=>p.endsWith("/lupacier.capture-creature-transfer-v1.json"))),p=value.draft.presentation,v=p.visual;
assert.equal(v.movement.assetId,"pack:capture:creature-lupacier-movement-opponent-gif-v1");assert.equal(v.movementBack.assetId,"pack:capture:creature-lupacier-movement-player-gif-v1");
assert.equal(v.rangedAttack.assetId,"pack:capture:creature-lupacier-attack-opponent-strip-v1");assert.equal(v.rangedAttackBack.assetId,"pack:capture:creature-lupacier-attack-player-strip-v1");assert.equal(v.rangedAttackBack.frameCount,25);
assert.equal(p.audio.attack.assetId,"gensrpg:sound:lupacier-815fc2f3");assert.equal(p.audio.movement.assetId,"gensrpg:sound:lupacier-91f1ff17");assert.equal(p.audio.movement.mode,"loop");
});

test("Lupacier: resting, movement and attack first-frame alpha heights match the original idle reference in both views",()=>{
 const {value}=load(creatures.find(p=>p.endsWith("/lupacier.capture-creature-transfer-v1.json"))),p=value.draft.presentation,v=p.visual;
 // Measured nontransparent silhouette heights / square presentation canvas;
 // the two attack values come from the actual runtime PNG strips, not the GIF originals.
 const cases=[
  ["player","back",1.2,400/480,398/512,405/572,241/384,v.movementBack,v.rangedAttackBack],
  ["opponent","front",0.9,402/486,384/512,374/434,212/384,v.movement,v.rangedAttack]
 ];
 for(const [side,pose,oldBase,idle,rest,move,attack,moveSlot,attackSlot] of cases){
  const target=oldBase*1.2*idle,base=p.viewOverrides[side].displayScale;
  for(const [name,height] of [["rest",base*rest],["idle",base*v.idle[pose].displayScale*idle],["move",base*v.movementScaleByView[side]*move],["attack",base*v.rangedAttackScaleByView[side]*attack]]){
   assert.ok(Math.abs(height/target-1)<0.002,side+" "+name+" "+height+" vs "+target);
  }
  assert.equal(moveSlot.displayScale,v.movementScaleByView[side]);
  assert.equal(attackSlot.displayScale,v.rangedAttackScaleByView[side]);
 }
});

test("Lupacier: five distinct existing skill icon references; shared combo marker remains unchanged",()=>{
 const expected=[
  "core:icon-skill-claw-01",
  "pack:capture:icon-skill-il-ethere-01",
  "pack:capture:icon-skill-silhouette-malefique-01",
  "pack:capture:icon-skill-attaque-teleporte-01",
  "pack:capture:icon-skill-serres-de-titane-01"
 ];
 const {value}=load(creatures.find(p=>p.endsWith("/lupacier.capture-creature-transfer-v1.json")));
 const defs=value.loadout.slots.map(({skillId})=>load(skills.find(p=>p.endsWith("/"+skillId+".capture-skill-transfer-v1.json"))).value.draft);
 assert.deepEqual(defs.map(s=>s.presentation.visual.icon.assetId),expected);
 assert.equal(new Set(expected).size,5);
 assert.equal(defs[0].definition.effects[1].marker.iconAssetId,"core:icon-skill-claw-01");
 assert.equal(defs[1].definition.effects[0].status.onEvent.effects[0].marker.iconAssetId,"core:icon-skill-claw-01");
});
