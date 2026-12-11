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
 const {kind,value}=load(p); assert.equal(kind,"creature"); assert.deepEqual(value.draft.elements,["steel"]); assert.equal(value.statValues.values.health,155);
 const v=value.draft.presentation.visual; assert.equal(v.front.assetId,"pack:capture:creature-lupacier-opponent-01"); assert.equal(v.back.assetId,"pack:capture:creature-lupacier-player-01"); assert.equal(v.idle.frontAssetId,"pack:capture:creature-lupacier-idle-opponent-gif-v1"); assert.equal(v.idle.backAssetId,"pack:capture:creature-lupacier-idle-player-gif-v1");
 const ids=value.loadout.slots.map(s=>s.skillId); assert.equal(new Set(ids).size,5);
 const ds=ids.map(id=>{const p=skills.find(p=>p.endsWith("/"+id+".capture-skill-transfer-v1.json"));assert.ok(p,id);const s=load(p);assert.equal(s.kind,"skill");assert.equal(s.value.draft.definition.element,"steel");return JSON.parse(read(p)).draft.definition;});
 for(const d of ds.slice(0,2)){const m=d.effects.find(e=>e.kind==="apply_marker");assert.equal(m.marker.maxStacks,3);assert.equal(m.marker.durationMs,20000);}
 assert.equal(ds[2].effects[1].status.consumeOnContact,true);for(const d of ds.slice(3)){assert.equal(d.effects.find(e=>e.kind==="consume_marker").markerId,"lupacier-entaille");}
 assert.equal(ds[4].maxUsesPerCombat,1);assert.equal(ds[4].loadoutSlot,"ultimate");
});
