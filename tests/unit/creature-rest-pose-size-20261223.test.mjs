import test from "node:test";
import assert from "node:assert/strict";
import {visibleBodyInSquareV1,matchRestPoseToIdleV1} from "../../src/assets/creature-rest-pose-v1.js";

function picture(width,height,left,top,right,bottom){
  const rgba=new Uint8ClampedArray(width*height*4);
  for(let y=top;y<bottom;y++)for(let x=left;x<right;x++)rgba[(y*width+x)*4+3]=255;
  return visibleBodyInSquareV1(rgba,width,height);
}
// What the player sees: body size and ground point after the CSS pose.
const seen=(body,scale,xPct=0,yPct=0)=>({
  size:body.size*scale,x:xPct/100+body.footX*scale,y:yPct/100+body.footY*scale});

test("a tight model and a wide-margin idle are shown at the same size on the same ground",()=>{
  // Dracendre's case: the idle body fills half of its frame, the model 85 %.
  const idleBody=picture(100,100,25,30,75,80), modelBody=picture(100,100,5,10,90,95);
  const pose=matchRestPoseToIdleV1({displayScale:2.625},idleBody,modelBody);
  const idle=seen(idleBody,2.625), rest=seen(modelBody,pose.displayScale,pose.shiftXPct,pose.shiftYPct);
  for(const key of ["size","x","y"]) assert.ok(Math.abs(idle[key]-rest[key])<1e-9,key);
  assert.ok(pose.displayScale<1.6,"copying the idle scale (2.625) made the model huge");
});

test("the idle size and offsets edited by the author still drive the standing model",()=>{
  const body=picture(100,100,10,10,90,90);
  const pose=matchRestPoseToIdleV1({displayScale:1.4,offsetX:7,offsetY:-3},body,body);
  assert.equal(pose.displayScale,1.4);
  assert.deepEqual([pose.offsetX,pose.offsetY,pose.shiftXPct,pose.shiftYPct],[7,-3,0,0]);
});

test("an unreadable picture keeps the native model size",()=>{
  assert.equal(picture(10,10,0,0,0,0),null);
  assert.equal(matchRestPoseToIdleV1({displayScale:2},null,picture(10,10,1,1,9,9)),null);
});
