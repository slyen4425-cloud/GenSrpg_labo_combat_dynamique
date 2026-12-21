import test from "node:test";
import assert from "node:assert/strict";
import {sideSpriteFacingV1,sideSpriteMirroredMaskV1} from "../../src/adapters/renderer/side-sprite-mirror-v1.js";
import {composeDomTransform,composeDomShadowTransform,animationPlanToDomTimeline} from "../../src/adapters/renderer/dom-keyframes.js";
const rect=(left,width=20)=>({left,width});
test("same fighter faces the actual target on either side",()=>{
  assert.equal(sideSpriteFacingV1(rect(40),rect(90)) ,1);
  assert.equal(sideSpriteFacingV1(rect(40),rect(0)) ,-1);
  assert.equal(sideSpriteFacingV1(rect(40),rect(40),-1),-1);
  assert.equal(sideSpriteFacingV1(rect(40),rect(0,0),1),1);
});
test("asymmetric shadow alpha is reflected and cached without modifying source",()=>{
  const mask={width:3,height:2,opaque:Uint8Array.of(1,0,0,0,1,1)};
  const mirror=sideSpriteMirroredMaskV1(mask);
  assert.deepEqual([...mirror.opaque],[0,0,1,1,1,0]);
  assert.deepEqual([...mask.opaque],[1,0,0,0,1,1]);
  assert.equal(sideSpriteMirroredMaskV1(mask),mirror);
  assert.equal(sideSpriteMirroredMaskV1(mirror),mask);
});
test("motion translation and shadow projection are unchanged; only ATB artwork has reflection",()=>{
  const actor={id:"hero",scale:1.2,position:{x:10,y:15}};
  const transient={translateX:22,translateY:-3,scaleX:1.1};
  const base=composeDomTransform(actor,transient);
  assert.equal(composeDomTransform({...actor,sideSpriteMirror:true},transient),
    base+" scaleX(var(--combat-side-sprite-mirror, 1))");
  assert.equal(composeDomShadowTransform({...actor,sideSpriteMirror:true}),composeDomShadowTransform(actor));
});
