import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {captureBestiaryCardsV1} from "../../src/ui/capture-bestiary-cards-v1.js";
import {normalizeCaptureStatRegistryV1} from "../../src/contracts/capture-stat-registry-v1.js";
import {normalizeCaptureCreatureStatValuesV1} from "../../src/contracts/capture-creature-stat-values-v1.js";
import {projectCaptureEncounterOwnedStatsV1} from "../../src/adapters/input/capture/capture-encounter-owned-stats-v1.js";
import {captureHudContentScaleV1} from "../../src/ui/capture-hud-layout-preview-v1.js";
import {captureHudLayoutFromFileTextV1} from "../../src/ui/capture-hud-visual-author-v1.js";
import {diffCombatStatusCalloutsV1,combatOutcomeCalloutV1} from "../../src/adapters/renderer/dom-combat-callouts-v1.js";

const read=path=>readFileSync(new URL("../../"+path,import.meta.url),"utf8");
const parse=path=>JSON.parse(read(path));

test("Bestiary cards expose each skill's authored energy cost",()=>{
  const creature=parse("data/capture/showcase/crea_sylvorne.capture-creature-transfer-v1.json");
  const visuals=creature.draft.presentation.visual;
  const image=(id,file,type)=>({id:id.assetId,assetType:type,mediaType:"image",resource:{file}});
  const assetCatalog={assets:[
    image(visuals.front,"capture/creatures/sylvorne/runtime/sylvorne_face.png","sprite"),
    image(visuals.back,"capture/creatures/sylvorne/runtime/sylvorne_dos.png","sprite"),
    image(visuals.icon,"capture/creatures/sylvorne/runtime/sylvorne_icone.png","portrait")
  ]};
  const skills=creature.draft.skillIds.map(id=>parse("data/capture/showcase/"+id+".capture-skill-transfer-v1.json"));
  const [card]=captureBestiaryCardsV1({creatureTransfers:[creature],skillTransfers:skills,assetCatalog,nativeSkills:[]});
  for(const slot of card.skills.filter(s=>s.state==="ready")){
    const source=skills.find(s=>s.draft.definition.name===slot.name).draft.definition;
    assert.equal(slot.energyCost,Number(source.energyCost)||0,slot.name);
  }
  assert.match(read("examples/dom-demo/bestiary.js"),/"Énergie : "/);
});

const registry={schema:"capture-stat-registry-v1",stats:[
  {id:"endurance",label:"Endurance",maxValue:100},{id:"speed",label:"Vitesse"}
]};

test("a stat may carry an optional maximum; absent means no limit",()=>{
  const normalized=normalizeCaptureStatRegistryV1(registry);
  assert.equal(normalized.stats[0].maxValue,100);
  assert.equal("maxValue" in normalized.stats[1],false);
  assert.throws(()=>normalizeCaptureStatRegistryV1({...registry,stats:[{id:"x",label:"X",maxValue:0}]}),RangeError);
  assert.equal("maxValue" in normalizeCaptureStatRegistryV1({...registry,stats:[{id:"x",label:"X",maxValue:null}]}).stats[0],false);
});

test("stat values and owned level-up points never exceed the maximum",()=>{
  const values=normalizeCaptureCreatureStatValuesV1({schema:"capture-creature-stat-values-v1",creatureId:"c",values:{endurance:140,speed:500}},registry);
  assert.deepEqual({...values.values},{endurance:100,speed:500});
  const record={statValues:{schema:"capture-creature-stat-values-v1",creatureId:"c",values:{endurance:90,speed:10}}};
  const projected=projectCaptureEncounterOwnedStatsV1({configuredCreatures:new Map([["c",record]]),statRegistry:registry,speciesId:"c",statAllocations:{endurance:25,speed:25}});
  assert.equal(projected.get("c").statValues.values.endurance,100);
  assert.equal(projected.get("c").statValues.values.speed,35);
});

test("a resized HUD region scales status content; the command dock keeps reflowing",()=>{
  const native={width:200,height:60};
  assert.equal(captureHudContentScaleV1({role:"opponent-status",native,width:400,height:120}),2);
  assert.equal(captureHudContentScaleV1({role:"opponent-status",native,width:400,height:90}),1.5);
  assert.equal(captureHudContentScaleV1({role:"opponent-status",native,width:200,height:60}),1);
  assert.equal(captureHudContentScaleV1({role:"command-dock",native,width:400,height:120}),1);
  assert.equal(captureHudContentScaleV1({role:"skill-slot-1",native,width:400,height:120}),1);
  // An open <details> panel scales by width only.
  assert.equal(captureHudContentScaleV1({role:"opponent-skills",native:{width:200,height:300},width:300,height:60,fluidHeight:true}),1.5);
  assert.equal(captureHudContentScaleV1({role:"opponent-status",native,width:5000,height:5000}),3);
});

test("HUD layout import accepts its own export and a full Capture base export",()=>{
  const layout={schema:"capture-hud-layout-v1",profiles:{"desktop-1v1":{"opponent-status":{box:{x:600,y:20,w:300,h:120}}}}};
  assert.deepEqual(captureHudLayoutFromFileTextV1(JSON.stringify(layout)).profiles["desktop-1v1"]["opponent-status"].box,{x:600,y:20,w:300,h:120});
  assert.equal(captureHudLayoutFromFileTextV1(JSON.stringify({metadata:{combatHudLayoutV1:layout}})).schema,"capture-hud-layout-v1");
  assert.throws(()=>captureHudLayoutFromFileTextV1("{"),/illisible/);
  assert.throws(()=>captureHudLayoutFromFileTextV1("{}"),/Aucune disposition/);
  const html=read("examples/dom-demo/capture-editor-v2.html");
  assert.ok(html.includes("data-hud-author-export")&&html.includes("data-hud-author-import"));
});

test("combat callouts report new buffs/debuffs and stack gains, not the initial state",()=>{
  const status=(id,polarity,stacks=1)=>({definition:{id,label:id==="def-down"?"Défense −20 %":"Hâte",polarity,kind:"stat_modifier"},stacks,sourceSkillId:"s1"});
  const state=fighters=>({elapsedMs:0,fighters});
  const first=diffCombatStatusCalloutsV1(null,state({a:{statusEffects:[status("haste","beneficial")]}}));
  assert.equal(first.callouts.length,0);
  const second=diffCombatStatusCalloutsV1(first.seen,state({a:{statusEffects:[status("haste","beneficial")]},b:{statusEffects:[status("def-down","detrimental")]}}));
  assert.deepEqual(second.callouts.map(c=>[c.actorId,c.text,c.tone]),[["b","Défense −20 %","debuff"]]);
  const third=diffCombatStatusCalloutsV1(second.seen,state({a:{statusEffects:[status("haste","beneficial",2)]},b:{statusEffects:[status("def-down","detrimental")]}}));
  assert.deepEqual(third.callouts.map(c=>[c.actorId,c.text,c.tone]),[["a","Hâte ×2","buff"]]);
  assert.equal(combatOutcomeCalloutV1("blocked"),"Bloqué");
  assert.equal(combatOutcomeCalloutV1("hit"),null);
});

test("the combat announces skills and observes statuses through the callout renderer",()=>{
  const ui=read("src/ui/combat-2v2-test-ui.js");
  assert.ok(ui.includes("callouts.announceSkill("));
  assert.ok(ui.includes("callouts.observeStatuses(state)"));
  assert.ok(ui.includes("callouts.dispose()"));
});
