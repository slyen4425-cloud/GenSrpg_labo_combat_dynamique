import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeCombatPlacementsV1,withCombatPlacementV1,combatPlacementForV1} from '../../src/contracts/combat-placements-v1.js';
import {applyCombatPlacementsV1} from '../../src/ui/combat-crowd-slots-v1.js';
import {automaticCombatPlacesV1,clampCombatPlaceV1} from '../../src/ui/capture-arena-placement-editor-v1.js';

const places=[{x:60,y:50},{x:70,y:55},{x:80,y:60}];
test('positions are stored per arena, side and head count, and can return to automatic',()=>{
  const map=withCombatPlacementV1(null,{arenaId:'forest',side:'local',count:3,places});
  assert.deepEqual(combatPlacementForV1(map,{arenaId:'forest',side:'local',count:3}),places);
  assert.equal(combatPlacementForV1(map,{arenaId:'forest',side:'local',count:2}),null);
  assert.equal(combatPlacementForV1(map,{arenaId:'forest',side:'enemy',count:3}),null);
  assert.equal(combatPlacementForV1(map,{arenaId:'cave',side:'local',count:3}),null);
  assert.equal(withCombatPlacementV1(map,{arenaId:'forest',side:'local',count:3,places:null}),null);
  assert.throws(()=>normalizeCombatPlacementsV1({forest:{local:{3:places.slice(1)}}}),RangeError);
  assert.throws(()=>normalizeCombatPlacementsV1({forest:{local:{1:[{x:120,y:1}]}}}),RangeError);
});
test('authored positions override the layout and are removed again without them',()=>{
  const slots=new Map(['a','b','c'].map(id=>{
    const attributes=new Set(),style=new Map();
    return [id,{attributes,style:{map:style,setProperty:(k,v,p)=>style.set(k,[v,p]),removeProperty:k=>style.delete(k)},
      setAttribute:n=>attributes.add(n),removeAttribute:n=>attributes.delete(n),hasAttribute:n=>attributes.has(n)}];
  }));
  const root={querySelector:selector=>slots.get(selector.match(/="(.+)"/)[1])??null};
  const sides={root,localActorIds:['a','b','c'],enemyActorIds:[]};
  applyCombatPlacementsV1({...sides,arenaId:'forest',placements:{forest:{local:{3:places}}}});
  assert.deepEqual(slots.get('b').style.map.get('left'),['70%','important']);
  assert.deepEqual(slots.get('c').style.map.get('top'),['60%','important']);
  applyCombatPlacementsV1({...sides,arenaId:'cave',placements:{forest:{local:{3:places}}}});
  assert.equal(slots.get('b').style.map.size,0);
});
test('the editor starts from the automatic layout and keeps markers on the floor',()=>{
  for(let count=1;count<=7;count++)for(const side of ['local','enemy'])
    assert.equal(automaticCombatPlacesV1({style:'atb-side',side,count}).length,count);
  assert.ok(automaticCombatPlacesV1({style:'atb-side',side:'local',count:4}).every(p=>p.x>50));
  assert.deepEqual(clampCombatPlaceV1({x:-5,y:99}),{x:4,y:85});
});
