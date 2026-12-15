import test from 'node:test';
import assert from 'node:assert/strict';
import {planAuthoredCreatureKoV1} from '../../src/core/animation/plan-animation.js';
import {applySpriteVisual} from '../../src/adapters/renderer/dom-skill-fx.js';
test('Core owns KO timing and no procedural second fall',()=>{
 for(const [frameCount,frameMs] of [[32,50],[36,45]]){
 const p=planAuthoredCreatureKoV1({actor:{id:'actor'},visual:{frameCount,frameMs}});
 assert.equal(p.segments[0].durationMs,frameCount*frameMs);assert.equal(p.segments[0].transform.rotateDeg,0);assert.equal(p.segments[0].transform.translateY,0);assert.equal(p.segments[0].opacity,1);assert.equal(p.restoreBaseState,false);
 }
 assert.throws(()=>planAuthoredCreatureKoV1({actor:{id:'actor'},visual:{frameCount:0,frameMs:50}}));
});
test('Exact KO frame intervals are opt-in; existing zone/status hold-last behavior unchanged',()=>{
 for(const flag of [false,true]){
 const node={style:{},dataset:{},className:''};
 applySpriteVisual(node,{url:'/asset.webp',frameCount:8,frameMs:50,playbackMode:'hold-last',equalFrameIntervals:flag},400);
 assert.equal(node.style.animationTimingFunction,flag?'steps(8, jump-none)':'steps(7, end)');
 assert.equal(node.style.animationIterationCount,'1');assert.equal(node.style.animationFillMode,'forwards');
 }
});
