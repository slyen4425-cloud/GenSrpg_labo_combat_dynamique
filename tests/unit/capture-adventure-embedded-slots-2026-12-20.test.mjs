// Régression 2026-12-20 : une aventure à plusieurs combattants à l'écran
// doit démarrer le vrai combat intégré (plus de « Combat indisponible »).
import test from 'node:test';
import assert from 'node:assert/strict';
import {buildCaptureEncounterCombatSourceV1} from '../../src/ui/capture-encounter-combat-source-v1.js';
import {createEmbeddedCombatLifecycleV1} from '../../src/ui/embedded-combat-lifecycle-v1.js';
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

test('adventure sources with 1 to 7 fighters on screen start the embedded lifecycle',()=>{
 for(const [slots,allies,rivals] of [[1,0,0],[4,1,0],[4,6,1],[2,3,2],[7,6,5]]){
  const source=buildCaptureEncounterCombatSourceV1({...x,activeSlots:slots,
   local:{instanceId:'hero-1',speciesId:'hero',level:1},
   localReserve:Array.from({length:allies},(_,i)=>({instanceId:'ally-'+i,speciesId:'a',level:1})),
   opponent:{speciesId:'enemy',level:1},
   opponentReserve:Array.from({length:rivals},()=>({speciesId:'enemy',level:1}))
  });
  const expected=Math.min(slots,allies+1)+Math.min(slots,rivals+1);
  assert.equal(source.battleFormat.actors.length,expected);
  assert.doesNotThrow(()=>createEmbeddedCombatLifecycleV1({format:source.battleFormat}),
   slots+' à l\'écran, '+(allies+1)+' contre '+(rivals+1));
 }
});
