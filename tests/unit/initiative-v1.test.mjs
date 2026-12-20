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
test('active : le joueur prêt reçoit la main pendant l’action d’un autre, pas l’IA',()=>{
 const clock=createAtbPauseClockV1({now:()=>0});
 const q=createInitiativeQueueV1({ids:['a','e'],clock,policy:normalizeInitiativeV1({mode:'active',turnMs:1000}),human:id=>id==='a'});
 const r=q.tick(1000,()=>true,()=>0,true);
 assert.equal(r.selected,'a');assert.equal(r.ai,null);assert.equal(clock.paused,false);
 assert.equal(q.tick(1000,()=>true,()=>0,false).ai,'e');
});
test('joueur distant : son tour attend sa commande sans prendre le HUD local',()=>{
 const clock=createAtbPauseClockV1({now:()=>0});
 const q=createInitiativeQueueV1({ids:['r','a'],clock,policy:normalizeInitiativeV1({mode:'wait',turnMs:1000}),human:id=>id==='a',remote:id=>id==='r'});
 const tick=ms=>q.tick(ms,()=>true,id=>id==='r'?100:0,false);
 const first=tick(500);
 assert.equal(first.remote,'r');assert.equal(first.selected,null);assert.equal(clock.paused,true);
 assert.equal(tick(1000).selected,null);
 q.spend('r');assert.equal(clock.paused,false);
 assert.equal(tick(1000).selected,'a');
});
test('snapshot/restore : une file autoritaire peut être reprise à l’identique',()=>{
 const mk=()=>createInitiativeQueueV1({ids:['a','b'],clock:createAtbPauseClockV1({now:()=>0}),policy:normalizeInitiativeV1({mode:'active',turnMs:1000}),human:id=>id==='a'});
 const host=mk(),guest=mk();
 host.tick(600,()=>true,id=>id==='b'?50:0,false);
 guest.restore(JSON.parse(JSON.stringify(host.snapshot())));
 assert.deepEqual(guest.tick(1000,()=>true,id=>id==='b'?50:0,false),host.tick(1000,()=>true,id=>id==='b'?50:0,false));
});
test('réserve commune : activée par défaut, réglable',()=>{
 assert.equal(normalizeInitiativeV1({}).sharedReserve,true);
 assert.equal(normalizeInitiativeV1({sharedReserve:false}).sharedReserve,false);
 assert.throws(()=>normalizeInitiativeV1({sharedReserve:'oui'}));
});
