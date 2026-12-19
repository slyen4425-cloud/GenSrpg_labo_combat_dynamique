import test from 'node:test';
import assert from 'node:assert/strict';
import {createAtbPauseClockV1,createAtbDecisionGateV1,normalizeCombatStyleV1}
 from '../../src/core/combat/atb-pause-clock-v1.js';
test('the ATB clock freezes combat time while paused, then continues without a jump',()=>{
 let real=1000;const clock=createAtbPauseClockV1({now:()=>real});
 assert.equal(clock.now(),1000);
 real=1500;clock.pause();real=9000;
 assert.equal(clock.now(),1500,'no time passes while the player chooses');
 clock.resume();assert.equal(clock.now(),1500);
 real=9100;assert.equal(clock.now(),1600);
});
test('the gate pauses when a new skill becomes usable, never during an action, and Attendre resumes',()=>{
 let real=0;const clock=createAtbPauseClockV1({now:()=>real});
 const prompts=[];const gate=createAtbDecisionGateV1({clock,onPrompt:ids=>prompts.push(ids)});
 gate.observe({available:['fire'],actionInFlight:true});
 assert.equal(gate.prompting,false,'an action in flight is never frozen mid-animation');
 gate.observe({available:['fire']});
 assert.equal(gate.prompting,true);assert.equal(clock.paused,true);
 gate.observe({available:['fire'],playerActing:true});
 assert.equal(gate.prompting,false,'choosing an action lets time run');
 gate.observe({available:[],playerActing:true});
 gate.observe({available:['fire']});
 assert.equal(gate.prompting,true,'next turn: the skill is usable again');
 gate.wait(['fire']);assert.equal(clock.paused,false);
 gate.observe({available:['fire']});assert.equal(gate.prompting,false,'Attendre: no prompt for the same choices');
 gate.observe({available:['fire','ice']});assert.equal(gate.prompting,true,'a newly affordable skill prompts again');
 gate.observe({available:[]});assert.equal(gate.prompting,false,'KO or nothing to choose: time runs');
 assert.equal(prompts.length,3);
});
test('combat style is validated',()=>{
 assert.equal(normalizeCombatStyleV1(undefined),'realtime');
 assert.equal(normalizeCombatStyleV1('atb-side'),'atb-side');
 assert.throws(()=>normalizeCombatStyleV1('turbo'),/inconnu/);
});
test('tours cadencés: one decision per turn of combat time, Attendre passes the turn',()=>{
 let real=0;const clock=createAtbPauseClockV1({now:()=>real});
 const turns=[];const gate=createAtbDecisionGateV1({clock,turnMs:2000,onPrompt:(ids,turn)=>turns.push(turn)});
 gate.observe({available:['fire']});
 assert.equal(gate.prompting,true,'turn 1 starts at once');assert.equal(gate.turn,1);
 gate.observe({available:['fire'],playerActing:true});
 assert.equal(gate.prompting,false);
 real=500;gate.observe({available:['fire','ice']});
 assert.equal(gate.prompting,false,'a newly affordable skill waits for the next turn');
 real=2100;gate.observe({available:['fire'],actionInFlight:true});
 assert.equal(gate.prompting,false,'never mid-animation');
 gate.observe({available:['fire']});
 assert.equal(gate.prompting,true);assert.equal(gate.turn,2);
 gate.wait(['fire']);real=3000;gate.observe({available:['fire']});
 assert.equal(gate.prompting,false,'Attendre: the whole turn passes');
 real=4200;gate.observe({available:['fire']});assert.equal(gate.turn,3);
 assert.deepEqual(turns,[1,2,3]);
});
test('durations read as whole turns',async()=>{
 const {atbTurnsFromMsV1,formatAtbTurnsV1}=await import('../../src/core/combat/atb-pause-clock-v1.js');
 assert.equal(atbTurnsFromMsV1(6000),3);assert.equal(atbTurnsFromMsV1(500),1);
 assert.equal(atbTurnsFromMsV1(0),0);assert.equal(formatAtbTurnsV1(2000),'1 tour');
 assert.equal(formatAtbTurnsV1(20000),'10 tours');
});
