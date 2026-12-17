import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {
 importCaptureTransferJsonV1,
 exportCaptureCreatureTransferJsonV1
} from "../../src/adapters/input/capture/capture-entity-transfer-v1.js";
import {normalizeCaptureStatRegistryV1} from "../../src/contracts/capture-stat-registry-v1.js";
import {CAPTURE_SHOWCASE_CREATURE_PRESET_FILES_V1 as creatures} from "../../src/catalogs/capture-showcase-creature-presets-v1.js";
import {CAPTURE_SHOWCASE_SKILL_PRESET_FILES_V1 as skills} from "../../src/catalogs/capture-showcase-skill-presets-v1.js";
const path="data/capture/showcase/crea_voltik.capture-creature-transfer-v1.json";
const source=()=>readFileSync(new URL("../../"+path,import.meta.url));
const registry=normalizeCaptureStatRegistryV1(JSON.parse(readFileSync(new URL("../../data/capture/monster-capture-stat-registry.v1.json",import.meta.url),"utf8")));
const expected="2604a305f422e92cc86cd4b877533c0cb42db8e48a34476db8f742a60b384726";

test("Voltige December 17 transfer is byte-identical to the authored 7811-byte export",()=>{
 const b=source();
 assert.equal(b.byteLength,7811);
 assert.equal(createHash("sha256").update(b).digest("hex"),expected);
 assert.equal(JSON.parse(b.toString("utf8")).draft.id,"crea_voltik");
 assert.equal(creatures.filter(p=>p===path).length,1);
});
test("Voltige December 17 equips dodge and Surcharge ultimate without discarding the character and authored sockets",()=>{
 const d=JSON.parse(source().toString("utf8"));
 assert.equal(d.draft.skillIds.length,15);
 assert.equal(d.draft.skillIds.filter(x=>x==="dodge").length,1);
 assert.deepEqual(d.loadout.slots.map(x=>x.skillId),[
   "teleport-strike","lib_static_bite","lib_chain_lightning","dodge","cap_electric_special_2"
 ]);
 assert.equal(d.draft.presentation.profileId,"quadruped");
 assert.equal(d.draft.capture.rarity,"rare");
 assert.equal(d.draft.presentation.visual.idle.front.displayScale,1.4285714285714);
 assert.equal(d.draft.presentation.visual.idle.back.displayScale,1.6666666666667);
 assert.deepEqual(d.draft.presentation.visual.movementScaleByView,{player:1.6666666666667,opponent:1.4285714285714});
 assert.deepEqual(d.draft.presentation.visual.rangedAttackScaleByView,{player:1.6666666666667,opponent:1.4285714285714});
 assert.deepEqual(d.draft.presentation.sockets[0],{id:"mouth",label:"Bouche",front:{x:0.2682323679108554,y:0.3920080384386527},back:{x:0.7151294697901699,y:0.32334958044649637}});
 assert.equal(d.draft.presentation.displayScale,1.08);
 assert.equal(d.draft.presentation.viewOverrides.player.displayScale,0.9);
 assert.equal(d.draft.presentation.viewOverrides.opponent.displayScale,0.7);
 assert.deepEqual(d.draft.presentation.viewOverrides.opponent.position,{x:0,y:60});
 assert.equal(d.draft.combat.approachTimeModifierPct,-40);
 assert.equal(d.statValues.values.health,120);
 assert.equal(d.statValues.values.electric,15);
 assert.equal(d.draft.presentation.sockets.length,5);
 assert.equal(d.draft.capture.evolution.targetId,"crea_fulguro");
 for(const id of ["dodge","cap_electric_special_2"]) {
   const skillPath="data/capture/showcase/"+id+".capture-skill-transfer-v1.json";
   assert.equal(skills.filter(p=>p===skillPath).length,1,"capability already registered, never duplicated");
   const skill=JSON.parse(readFileSync(new URL("../../"+skillPath,import.meta.url),"utf8"));
   assert.equal(skill.draft.id,id);
 }
 const transfer=importCaptureTransferJsonV1(source().toString("utf8"),{statRegistry:registry});
 assert.equal(transfer.kind,"creature");
 assert.deepEqual(transfer.value.loadout.slots.map(s=>s.skillId),d.loadout.slots.map(s=>s.skillId));
 const round=importCaptureTransferJsonV1(exportCaptureCreatureTransferJsonV1(transfer.value,{statRegistry:registry}),{statRegistry:registry});
 assert.deepEqual(round.value,transfer.value);
});
