import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {normalizeCaptureCreatureTransferV1} from "../../src/contracts/capture-creature-transfer-v1.js";
import {normalizeCaptureSkillTransferV1} from "../../src/contracts/capture-skill-transfer-v1.js";
import {normalizeCaptureStatRegistryV1} from "../../src/contracts/capture-stat-registry-v1.js";
import {CAPTURE_SHOWCASE_CREATURE_PRESET_FILES_V1} from "../../src/catalogs/capture-showcase-creature-presets-v1.js";
import {CAPTURE_SHOWCASE_SKILL_PRESET_FILES_V1} from "../../src/catalogs/capture-showcase-skill-presets-v1.js";
const read=p=>JSON.parse(readFileSync(new URL("../../"+p,import.meta.url),"utf8"));
const root="data/capture/showcase/";
const ids=["feralune-griffes-croissant","feralune-hurlement-nocturne","feralune-pacte-penombre","feralune-traque-minuit","feralune-eclipse-sauvage"];
test("Feralune is one mythic creature with five native skills, independent icons and two mouth sockets",()=>{
 const file=root+"feralune.capture-creature-transfer-v1.json";
 assert.equal(CAPTURE_SHOWCASE_CREATURE_PRESET_FILES_V1.filter(p=>p===file).length,1);
 const registry=normalizeCaptureStatRegistryV1(read("data/capture/monster-capture-stat-registry.v1.json"));
 const c=normalizeCaptureCreatureTransferV1(read(file),registry);
 assert.equal(c.draft.capture.rarity,"mythic");assert.equal(c.draft.combat.maxHp,150);
 assert.deepEqual(c.draft.skillIds,ids);assert.deepEqual(c.loadout.slots.map(s=>s.skillId),ids);
 const skills=ids.map(id=>{const p=root+id+".capture-skill-transfer-v1.json";assert.equal(CAPTURE_SHOWCASE_SKILL_PRESET_FILES_V1.filter(f=>f===p).length,1);return normalizeCaptureSkillTransferV1(read(p)).draft;});
 assert.equal(new Set(skills.map(s=>s.presentation.visual.icon.assetId)).size,5);
 assert.deepEqual(skills.map(s=>s.definition.loadoutSlot),["standard","standard","standard","standard","ultimate"]);
 assert.equal(skills[4].definition.maxUsesPerCombat,1);
 assert.equal(skills[0].definition.effects.length,1);
 assert.equal(skills[1].definition.effects[1].status.durationMs,2000);
 assert.equal(skills[2].definition.effects[0].amount,20);
 assert.equal(skills[3].definition.name,"Forme spectrale");
 assert.equal(skills[3].definition.energyCost,4);
 assert.equal(skills[3].definition.cooldownMs,45000);
 assert.equal(skills[3].definition.effects[0].status.durationMs,20000);
 assert.equal(skills[3].definition.effects[1].status.modifierPct,25);
 assert.equal(skills[4].definition.effects[0].amount,80);
 for(const i of [2,4])assert.equal(skills[i].definition.effects[1].percent,100);
 for(const i of [1,2,4])assert.equal(skills[i].definition.effects[1].condition.value,"feralune-forme-spectrale");
 assert.ok(skills.every(s=>s.definition.effects.every(e=>!["apply_marker","consume_marker"].includes(e.kind))));
 for(const i of [1,2,4])assert.equal(skills[i].presentation.visual.travel.anchor,"mouth");
 assert.equal(c.draft.presentation.sockets[0].id,"mouth");
});


test("Feralune uses exactly its own six native animation slots and original author calibration",()=>{
 const registry=normalizeCaptureStatRegistryV1(read("data/capture/monster-capture-stat-registry.v1.json"));
 const {draft}=normalizeCaptureCreatureTransferV1(read(root+"feralune.capture-creature-transfer-v1.json"),registry);
 const p=draft.presentation,v=p.visual, id=(role,side,format)=>"pack:capture:creature-feralune-"+role+"-"+side+"-"+format+"-v1";
 assert.equal(v.idle.mode,"both");
 assert.equal(v.idle.frontAssetId,id("idle","opponent","gif"));assert.equal(v.idle.backAssetId,id("idle","player","gif"));
 assert.equal(v.idle.front.displayScale,.816);assert.equal(v.idle.back.displayScale,.827);
 assert.equal(v.movement.assetId,id("movement","opponent","gif"));assert.equal(v.movementBack.assetId,id("movement","player","webp"));
 assert.equal(v.rangedAttack.assetId,id("attack","opponent","strip"));assert.equal(v.rangedAttackBack.assetId,id("attack","player","strip"));
 assert.equal(v.movement.frameCount,1);assert.equal(v.movementBack.frameCount,1);
 assert.equal(v.rangedAttack.frameCount,7);assert.equal(v.rangedAttackBack.frameCount,13);
 assert.deepEqual(v.movementScaleByView,{opponent:.811,player:1});
 assert.deepEqual(v.rangedAttackScaleByView,{opponent:.842,player:1});
 for(const [side,m,a] of [["opponent",v.movement,v.rangedAttack],["player",v.movementBack,v.rangedAttackBack]]){
  assert.equal(m.displayScale,v.movementScaleByView[side]);assert.equal(a.displayScale,v.rangedAttackScaleByView[side]);
 }
 assert.equal(p.viewOverrides.player.displayScale,1.35);assert.equal(p.viewOverrides.opponent.displayScale,1);
});
