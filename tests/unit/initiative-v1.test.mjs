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
test('wait mode preserves the selected turn after a free switch',()=>{
 const clock=createAtbPauseClockV1({now:()=>0});
 const q=createInitiativeQueueV1({ids:['a','b'],clock,policy:normalizeInitiativeV1({mode:'wait',turnMs:1000}),human:id=>id==='a'});
 const tick=(ms,busy=false)=>q.tick(ms,()=>true,()=>0,busy);
 assert.equal(tick(1000).selected,'a');
 clock.resume();
 assert.equal(tick(1200,true).selected,'a');
 assert.equal(clock.paused,false);
 assert.equal(tick(1200).ai,null);
 assert.equal(clock.paused,true);
 q.spend('a');
 assert.equal(tick(1200).ai,'b');
});
test('all automatic and fixed duration',()=>{
 const clock=createAtbPauseClockV1({now:()=>0});
 const q=createInitiativeQueueV1({ids:['a','b'],clock,policy:normalizeInitiativeV1({turnMs:750}),human:()=>false});
 const tick=(ms,busy=false)=>q.tick(ms,()=>true,()=>0,busy);
 assert.equal(tick(749).ai,null);
 assert.equal(tick(750,true).ai,null);
 assert.equal(tick(750).ai,'a');
 q.spend('a');assert.equal(tick(750).ai,'b');
 assert.equal(clock.paused,false);
});
