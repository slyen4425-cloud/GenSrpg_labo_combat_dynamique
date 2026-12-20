import test from 'node:test';
import assert from 'node:assert/strict';
import {createInitiativeQueueV1,createAtbPauseClockV1} from '../../src/core/combat/atb-pause-clock-v1.js';
import {normalizeInitiativeV1} from '../../src/contracts/initiative-v1.js';
for(const mode of ['wait','active'])test('initiative '+mode+' : ordre, IA, KO, sans double tour',()=>{
 const clock=createAtbPauseClockV1({now:()=>0});
 const q=createInitiativeQueueV1({ids:['a','enemy','b','c'],clock,policy:normalizeInitiativeV1({mode}),human:id=>id!=='enemy'});
 const tick=(ms,dead)=>q.tick(ms,id=>id!==dead,id=>({a:100,enemy:50,b:25}[id]??0),false);
 assert.equal(tick(999).selected,null);
 assert.equal(tick(1000).selected,'a');
 assert.equal(clock.paused,mode==='wait');
 if(mode==='active')assert.equal(tick(1400).ai,'enemy');
 q.spend('a');assert.equal(clock.paused,false);
 assert.equal(tick(1450).ai,'enemy');q.spend('enemy');
 assert.equal(tick(1600).selected,'b');
 assert.equal(tick(2000,'b').selected,mode==='wait'?'a':'c');if(mode==='wait'){q.spend('a');assert.equal(tick(2000).selected,'c')}
 q.spend('c');assert.equal(tick(2000).selected,null);
});
test('legacy and invalid',()=>{assert.equal(normalizeInitiativeV1(),null);assert.throws(()=>normalizeInitiativeV1({turnMs:0}))});
