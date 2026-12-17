import test from "node:test";
import assert from "node:assert/strict";
import {playCreatureIdleStripV1} from "../src/assets/creature-idle-preview-v1.js";

test("36-frame idle samples each exact frame and loops without blank output",()=>{
  let next, cancelled=false;
  const drawn=[];
  const canvas={isConnected:true,ownerDocument:{defaultView:{
    requestAnimationFrame(fn){next=fn;return 1;},
    cancelAnimationFrame(){cancelled=true;}
  }},getContext(type,options){assert.equal(type,"2d");assert.equal(options.willReadFrequently,true);
    return {drawImage(...args){drawn.push(args.slice(1));}};
  }};
  const source={naturalWidth:13824,naturalHeight:384};
  const player=playCreatureIdleStripV1(canvas,source,{frameCount:36,frameMs:59});
  assert.equal(canvas.width,384);
  assert.equal(canvas.height,384);
  for(let i=0;i<=36;i++)next(i*59);
  assert.deepEqual(drawn.map(a=>a[0]),[...Array.from({length:36},(_,i)=>i*384),0]);
  assert.ok(drawn.every(a=>a.slice(1).join(",")==="0,384,384,0,0,384,384"));
  player.cancel();assert.equal(cancelled,true);
  next(37*59);assert.equal(drawn.length,37);
});

test("KO preview plays once and holds the last frame without altering idle looping",()=>{
  let next,requests=0;
  const drawn=[];
  const canvas={isConnected:true,ownerDocument:{defaultView:{
    requestAnimationFrame(fn){next=fn;return ++requests;},
    cancelAnimationFrame(){}
  }},getContext(){return {drawImage(...args){drawn.push(args[1]);}};}};
  playCreatureIdleStripV1(canvas,{naturalWidth:128,naturalHeight:32},{frameCount:4,frameMs:50,holdLast:true});
  for(let i=0;i<4;i++)next(i*50);
  assert.deepEqual(drawn,[0,32,64,96]);
  assert.equal(requests,4);
});
