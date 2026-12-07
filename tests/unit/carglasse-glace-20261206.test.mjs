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
 assert.equal(visual.idle.mode,"engine","author chose engine-only idle");
 assert.equal(visual.idle.frontAssetId,null);
 assert.equal(visual.idle.backAssetId,null);
 for(const [role,id] of [["front","opponent"],["back","player"],["icon","icon"]]) assert.equal(visual[role].assetId,"pack:capture:creature-carglasse-"+id+"-01");
 const ids=value.loadout.slots.map(s=>s.skillId);
 assert.equal(new Set(ids).size,5);
 for(const id of ids){const path=skills.find(p=>p.endsWith("/"+id+".capture-skill-transfer-v1.json"));assert.ok(path,id);const skill=load(path);assert.equal(skill.kind,"skill");assert.equal(skill.value.draft.definition.element,"ice");}
 const raw=ids.map(id=>JSON.parse(read(skills.find(p=>p.endsWith("/"+id+".capture-skill-transfer-v1.json")))).draft.definition);
 assert.equal(raw[4].maxUsesPerCombat,1);assert.equal(raw[4].loadoutSlot,"ultimate");
 for(const d of raw.slice(0,2)){const mark=d.effects.find(e=>e.kind==="apply_marker");assert.equal(mark.marker.maxStacks,2);assert.equal(mark.marker.durationMs,18000);}
 for(const d of [raw[3],raw[4]]){const consume=d.effects.find(e=>e.kind==="consume_marker");assert.equal(consume.markerId,"carglasse-fracture");assert.equal(consume.count,2);assert.equal(consume.perCharge,true);}
});
