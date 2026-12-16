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
test("Carglasse is discoverable, Ice-only, with five independent native skills and existing artwork",()=>{
 const file=creatures.find(p=>p.endsWith("/carglasse.capture-creature-transfer-v1.json"));
 assert.ok(file); const {kind,value}=load(file);
 assert.equal(kind,"creature"); assert.equal(value.draft.id,"carglasse");
 assert.deepEqual(value.draft.elements,["ice"]);
 assert.equal(value.statValues.values.health,150);
 const visual=value.draft.presentation.visual;
 assert.equal(visual.idle.mode,"both");
 assert.equal(visual.idle.frontAssetId,"pack:capture:creature-carglasse-idle-opponent-strip-v1");
 assert.equal(visual.idle.backAssetId,"pack:capture:creature-carglasse-idle-player-strip-v1");
 for(const [role,action,side] of [["movement","movement","opponent"],["movementBack","movement","player"],["rangedAttack","attack","opponent"],["rangedAttackBack","attack","player"]]){
  assert.equal(visual[role].assetId,"pack:capture:creature-carglasse-"+action+"-"+side+"-strip-v1");
  assert.equal(visual[role].frameCount,36);
 }
 for(const [role,id] of [["front","opponent"],["back","player"],["icon","icon"]]) assert.equal(visual[role].assetId,"pack:capture:creature-carglasse-"+id+"-01");
 const ids=value.loadout.slots.map(s=>s.skillId);
 assert.equal(new Set(ids).size,5);
 for(const id of ids){const path=skills.find(p=>p.endsWith("/"+id+".capture-skill-transfer-v1.json"));assert.ok(path,id);const skill=load(path);assert.equal(skill.kind,"skill");assert.equal(skill.value.draft.definition.element,"ice");}
 const raw=ids.map(id=>JSON.parse(read(skills.find(p=>p.endsWith("/"+id+".capture-skill-transfer-v1.json")))).draft.definition);
 assert.equal(raw[4].maxUsesPerCombat,1);assert.equal(raw[4].loadoutSlot,"ultimate");
 for(const d of raw.slice(0,2)){const mark=d.effects.find(e=>e.kind==="apply_marker");assert.equal(mark.marker.maxStacks,2);assert.equal(mark.marker.durationMs,18000);}
 for(const d of [raw[3],raw[4]]){const consume=d.effects.find(e=>e.kind==="consume_marker");assert.equal(consume.markerId,"carglasse-fracture");assert.equal(consume.count,2);assert.equal(consume.perCharge,true);}
});


test("Carglasse imports the approved skills and valid authored polar shell",()=>{
 const get=id=>load(skills.find(p=>p.endsWith("/carglasse-"+id+".capture-skill-transfer-v1.json"))).value.draft.definition;
 const brume=get("brume-cristalline");
 const dot=brume.effects.find(e=>e.status?.kind==="damage_over_time").status;
 assert.equal(dot.activationCondition,"moving");assert.equal(dot.amount,3);
 assert.equal(dot.tickIntervalMs,500);assert.equal(dot.durationMs,8000);
 assert.ok(!brume.effects.some(e=>e.status?.kind==="approach_time_modifier"));
 const shell=get("carapace-polaire");
 assert.equal(shell.energyCost,4);assert.equal(shell.cooldownMs,3000);
 const immune=shell.effects.find(e=>e.status?.kind==="immunity").status;
 assert.deepEqual(immune.domains,["damage"]);assert.ok(Number.isFinite(immune.durationMs)&&immune.durationMs>0);
 // The offensive lock is an optional author decision, not a mandatory default.
 for(const effect of shell.effects.filter(e=>e.status?.kind==="silence"))assert.ok(effect.status.durationMs>0);
 const ultimate=get("hiver-absolu");
 assert.equal(ultimate.effects.find(e=>e.kind==="damage").amount,42);
 assert.equal(ultimate.effects.find(e=>e.kind==="consume_marker").effects[0].amount,30);
 for(const kind of ["immobilize","stun"])assert.equal(ultimate.effects.find(e=>e.status?.kind===kind).status.durationMs,5000);
});

// Alpha bounds measured on the certified 512px static images and all 36
// frames of each 384px strip. Keep the two viewing directions independent.
test('Carglasse has independent valid animation scale settings for both views',()=>{
 const raw=JSON.parse(read(creatures.find(p=>p.endsWith('/carglasse.capture-creature-transfer-v1.json')))).draft.presentation;
 const normalized=load(creatures.find(p=>p.endsWith('/carglasse.capture-creature-transfer-v1.json'))).value.draft.presentation;
 for(const role of ["movement","movementBack","rangedAttack","rangedAttackBack"]){
  assert.ok(Number.isFinite(raw.visual[role].displayScale)&&raw.visual[role].displayScale>0);
  assert.equal(normalized.visual[role].displayScale,raw.visual[role].displayScale);
 }
 for(const field of ["movementScaleByView","rangedAttackScaleByView"]){
  assert.deepEqual(normalized.visual[field],raw.visual[field]);
  for(const scale of Object.values(raw.visual[field]))assert.ok(Number.isFinite(scale)&&scale>0);
 }
 for(const view of ["front","back"])assert.deepEqual(normalized.visual.idle[view],raw.visual.idle[view]);
});

test("Brume uses the existing author-selected frost fog icon and snowball cast",()=>{
 const file=skills.find(p=>p.endsWith("/carglasse-brume-cristalline.capture-skill-transfer-v1.json"));
 const v=load(file).value.draft.presentation.visual;
 assert.equal(v.icon.assetId,"pack:capture:icon-skill-brouillard-givrant-01");
 assert.equal(v.cast.assetId,"pack:capture:sprite-boule-de-neige-cast-01");
});
