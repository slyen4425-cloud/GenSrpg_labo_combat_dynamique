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
