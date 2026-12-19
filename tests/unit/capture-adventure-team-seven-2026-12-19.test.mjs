// A playable hero plus six allies (7) must build a real Adventure combat.
import test from 'node:test';
import assert from 'node:assert/strict';
import {buildCaptureEncounterCombatSourceV1} from '../../src/ui/capture-encounter-combat-source-v1.js';
import {buildCaptureEditorCombatTestV1} from '../../src/ui/capture-editor-combat-test-v1.js';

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
const x={configuredCreatures:new Map([['hero',record('hero')],['a',record('a')],['enemy',record('enemy')]]),
 configuredSkills:new Map([['basic',skill]]),arenaId:'forest',combatRules:rules,statRegistry:registry};

test('hero plus six allies builds one native Adventure roster of 7',()=>{
 const source=buildCaptureEncounterCombatSourceV1({...x,
  local:{instanceId:'hero-1',speciesId:'hero',level:1},
  localReserve:Array.from({length:6},(_,i)=>({instanceId:'ally-'+i,speciesId:'a',level:1})),
  opponent:{speciesId:'enemy',level:1}
 });
 assert.equal(source.roster.teams['local-1'].members.length,7);
 assert.throws(()=>buildCaptureEncounterCombatSourceV1({...x,
  local:{instanceId:'hero-1',speciesId:'hero',level:1},
  localReserve:Array.from({length:7},(_,i)=>({instanceId:'ally-'+i,speciesId:'a',level:1})),
  opponent:{speciesId:'enemy',level:1}
 }),/1 to 7/);
});

test('the editor Tester keeps its 6-creature limit',()=>{
 assert.throws(()=>buildCaptureEditorCombatTestV1({...x,
  localCreatureIds:['hero','a','a','a','a','a','a'],opponentCreatureIds:['enemy'],activePerTeam:1
 }),/1 à 6/);
});
