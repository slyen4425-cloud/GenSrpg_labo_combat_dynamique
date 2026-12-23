// « Mana conservé entre les combats » (23 December 2026) and compact editor options.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildCaptureEncounterCombatSourceV1} from '../../src/ui/capture-encounter-combat-source-v1.js';
import {loadCoop2v2CombatSource} from '../../src/ui/combat-2v2-test-ui.js';
import {normalizeCombatResourceV1,serializeCombatResourceV1} from '../../src/contracts/combat-resource-v1.js';

const record=(id)=>({
 draft:{schema:'capture-creature-editor-draft-v3',id,displayName:id,description:'Test creature',level:1,
 sourceStats:{force:0,agility:0,intelligence:0,spirit:0,endurance:0,initiative:0},
 elements:[],resistances:[],capture:{capturable:true,captureRate:50,spawnChance:10,spawnTags:[],evolution:null},
 combat:{maxHp:100,maxEnergy:10,initialEnergy:10},skillIds:['basic'],presentation:null},
 loadout:{schema:'capture-active-skill-loadout-v1',creatureId:id,
 slots:[{id:'slot-1',skillId:'basic'},{id:'slot-2',skillId:null},
 {id:'slot-3',skillId:null},{id:'slot-4',skillId:null},{id:'slot-ultimate',skillId:null}]},
 statValues:{schema:'capture-creature-stat-values-v1',creatureId:id,values:{health:100}}
});
const skill={schema:'capture-skill-editor-draft-v1',id:'basic',description:'Test skill',requiredLevel:1,
 usageScopes:['capture','combat'],definition:{id:'basic',name:'Basic',category:'offensive',form:'projectile',
 element:null,approachMode:'none',energyCost:0,preparationMs:0,travelMs:0,recoveryMs:0,cooldownMs:0,
 allowedDistances:['short','medium','long'],targetRelations:['enemy'],
 effect:{damage:10,heal:0,interruptsPreparation:false,stunMs:0,tags:[]}},presentation:null};
const rules={schema:'capture-combat-rules-editor-draft-v1',
 maxEnergy:10,initialEnergy:10,energyChargeAmount:0,energyChargeIntervalMs:1000,
 movementEnergyPerStep:0,chargeTimeModifierPct:0};
const registry={schema:'capture-stat-registry-v1',stats:[{id:'health',label:'PV',maxHpPerPoint:1}]};
const x={configuredCreatures:new Map([['a',record('a')],['b',record('b')],['enemy',record('enemy')]]),
 configuredSkills:new Map([['basic',skill]]),arenaId:'forest',combatRules:rules,statRegistry:registry};
const party=()=>buildCaptureEncounterCombatSourceV1({...x,
 local:{instanceId:'owned-1',speciesId:'a',level:1,energy:3},
 localReserve:[{instanceId:'owned-2',speciesId:'b',level:1,energy:0},{instanceId:'owned-3',speciesId:'a',level:1}],
 opponent:{speciesId:'enemy',level:1}
});
const energies=source=>source.roster.teams['local-1'].members.map(m=>source.fighterConfigs[m.fighterConfigId].initialEnergy);

test('the option is stored only when chosen and excludes « rechargée »',()=>{
 assert.deepEqual(serializeCombatResourceV1({carryOver:true}),{label:'Énergie',icon:'⚡',carryOver:true});
 assert.equal(serializeCombatResourceV1({}),undefined);
 assert.throws(()=>normalizeCombatResourceV1({carryOver:true,startFull:true}),RangeError);
});

test('conservée: each saved creature restarts with what it had, the others start full',async()=>{
 const loaded=await loadCoop2v2CombatSource({nativeCombatSource:party(),combatResource:{carryOver:true}});
 assert.deepEqual(energies(loaded),[3,0,10]);
 assert.equal(loaded.fighters.find(f=>f.id==='local-1').initialEnergy,3);
 assert.equal(loaded.fighters.find(f=>f.id==='opponent-1').initialEnergy,10);
});

test('a saved value is ignored by the other modes',async()=>{
 const plain=await loadCoop2v2CombatSource({nativeCombatSource:party(),combatResource:{}});
 assert.deepEqual(energies(plain),[10,10,10]);
 const full=await loadCoop2v2CombatSource({nativeCombatSource:party(),combatResource:{startFull:true}});
 assert.deepEqual(energies(full),[10,10,10]);
});

test('an invalid saved energy is refused',()=>{
 assert.throws(()=>buildCaptureEncounterCombatSourceV1({...x,
  local:{instanceId:'owned-1',speciesId:'a',level:1,energy:-1},opponent:{speciesId:'enemy',level:1}}),RangeError);
});

test('editor options live in closed panels, with no full-width checkbox',()=>{
 const html=fs.readFileSync(new URL('../../examples/dom-demo/capture-editor-v2.html',import.meta.url),'utf8');
 assert.doesNotMatch(html,/<details class="card"[^>]* open>/);
 assert.match(html,/<article class="card" data-character-roles>\s*<div class="card-title">/);
 const css=fs.readFileSync(new URL('../../examples/dom-demo/capture-editor-v2.css',import.meta.url),'utf8');
 assert.match(css,/:where\(\.editor-shell\) input\[type="checkbox"\]/);
});
