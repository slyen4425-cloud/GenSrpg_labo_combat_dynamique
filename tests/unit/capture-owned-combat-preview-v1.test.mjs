import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {projectCaptureOwnedCombatPreviewV1,projectCaptureDamageAgainstNeutralV1} from "../../src/ui/capture-owned-combat-preview-v1.js";
import {describeCaptureSkillV1} from "../../src/ui/capture-skill-explanation-v1.js";
import {captureBestiaryCardsV1} from "../../src/ui/capture-bestiary-cards-v1.js";
import {computeCombatDamageV1} from "../../src/core/combat/combat-damage-v1.js";
const read=p=>JSON.parse(readFileSync(new URL("../../"+p,import.meta.url),"utf8"));
const registry=read("data/capture/monster-capture-stat-registry.v1.json");
const record=read("data/capture/showcase/crea_crys_2.capture-creature-transfer-v1.json");
const leaf=read("data/capture/showcase/coupe_feuille.capture-skill-transfer-v1.json");
const fire=read("data/capture/showcase/cap_fire_atk_5.capture-skill-transfer-v1.json");
const owned=(statAllocations={})=>projectCaptureOwnedCombatPreviewV1({record,statRegistry:registry,statAllocations});
test("owned resistance includes authored natural resistance and native stat effects, merging Acier/steel",()=>{
 const before=JSON.stringify(record),view=owned({earth:40,acier:20});
 const r=Object.fromEntries(view.resistances.map(x=>[x.element,x]));
 assert.equal(r.earth.baseAmount,35);
 assert.equal(r.earth.statBonus,13.75);
 assert.equal(r.earth.amount,48.75);
 assert.equal(r.steel.baseAmount,-50);
 assert.equal(r.steel.statBonus,5);
 assert.equal(r.steel.amount,-45);
 assert.equal(r.acier,undefined);
 assert.equal(JSON.stringify(record),before);
});
test("10 Nature points make a 10 damage Nature skill show 10.5 (0.5 % per point), using the native resolver",()=>{
 const example={...record,statValues:{...record.statValues,values:{...record.statValues.values,nature:0}}};
 const preview=projectCaptureOwnedCombatPreviewV1({record:example,statRegistry:registry,statAllocations:{nature:10}});
 const skill={...leaf.draft.definition,effects:[{...leaf.draft.definition.effects[0],amount:10}]};
 const base=describeCaptureSkillV1(skill).sentences.join(" ");
 const projected=describeCaptureSkillV1(skill,{ownedFighter:preview.fighter}).sentences.join(" ");
 assert.match(base,/Inflige 10 dégâts/);
 assert.match(projected,/Inflige 10,5 dégâts de Nature/);
 const damage=computeCombatDamageV1({state:{elapsedMs:0,fighters:{a:preview.fighter,b:{}}},
   attackerId:"a",targetId:"b",baseDamage:10,channel:"nature"}).damage;
 assert.equal(damage,10.5);
 assert.equal(projectCaptureDamageAgainstNeutralV1(preview.fighter,10,"nature"),damage);
 assert.equal(skill.effects[0].amount,10);
});
test("impact and combat DOT scale, fixed DOT does not; original prose remains unchanged",()=>{
 const fighter=owned({fire:40}).fighter;
 const original=fire.draft.definition;
 const before=JSON.stringify(original);
 const boosted=describeCaptureSkillV1(original,{ownedFighter:fighter}).sentences.join(" ");
 assert.match(boosted,/30 dégâts de Feu/);
 assert.match(boosted,/9,6 dégâts de Feu/);
 const fixed={...original,effects:original.effects.map(e=>e.kind==="apply_status"?{...e,status:{...e.status,damageMode:"fixed"}}:e)};
 assert.match(describeCaptureSkillV1(fixed,{ownedFighter:fighter}).sentences.join(" "),/8 dégâts de Feu/);
 assert.match(describeCaptureSkillV1(original).sentences.join(" "),/25 dégâts de Feu/);
 assert.equal(JSON.stringify(original),before);
});
test("the same Bestiary loadout provides contextual descriptions for one instance only",()=>{
 const assets={assets:["front","back","icon"].map(key=>({
  id:record.draft.presentation.visual[key].assetId,assetType:key==="icon"?"icon":"sprite",
  mediaType:"image",resource:{file:"capture/creatures/test/"+key+".webp"}
 }))};
 const args={creatureTransfers:[record],skillTransfers:[leaf],assetCatalog:assets,statRegistry:registry};
 const [base]=captureBestiaryCardsV1(args);
 const [grown]=captureBestiaryCardsV1({...args,ownedActor:{speciesId:record.draft.id,statAllocations:{nature:40}}});
 assert.equal(base.skills.length,5);assert.equal(grown.skills.length,5);
 assert.equal(base.skills[0].name,grown.skills[0].name);
 assert.match(base.skills[0].explanation.sentences.join(" "),/15 dégâts/);
 assert.match(grown.skills[0].explanation.sentences.join(" "),/19,13 dégâts de Nature/);
 assert.equal(grown.measures.find(x=>x.key==="nature").value,55);
 assert.equal(base.measures.find(x=>x.key==="nature").value,15);
 assert.equal(grown.resistances.find(x=>x.element==="nature").amount,13.75);
 assert.equal(base.resistances.some(x=>x.element==="nature"),false);
});
