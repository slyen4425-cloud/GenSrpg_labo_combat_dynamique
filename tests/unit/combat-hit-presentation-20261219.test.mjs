import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createCombatResolutionPresenter} from "../../src/adapters/renderer/combat-resolution-presenter.js";
import {createDomCreatureMovementVisualV1} from "../../src/adapters/renderer/dom-creature-movement-visual-v1.js";

function harness(){
  const events=[];
  const visuals={
    playEventFor(actorSlot,type){events.push({actorSlot,type});return Promise.resolve({status:"finished"});},
    cancelFor(){},
    hasHeldAttackPoseFor(){return false;},
    releaseHeldAttackPoseFor(){return false;}
  };
  return {events,presenter:createCombatResolutionPresenter({visuals})};
}
const buff=(actorId,targetId,damage=0)=>({ok:true,outcome:"hit",actorId,targetId,skillId:"s",
  events:[{type:"hit",actorId:targetId,sourceActorId:actorId,appliedDamage:damage,hpAfter:50}]});

test("a support skill on oneself or an ally plays no hit pose",()=>{
  for(const [targetRelation,actorSlot,targetSlot] of [["self","local-1","local-1"],["ally","local-1","local-2"]]){
    const h=harness();
    h.presenter.presentOutcome({resolution:buff(actorSlot,targetSlot),actorSlot,targetSlot,targetRelation});
    assert.equal(h.events.filter(e=>e.type==="hit").length,0,targetRelation);
  }
  // Self-targeting stays hit-free even without the UI hint.
  const h=harness();
  h.presenter.presentOutcome({resolution:buff("a","a"),actorSlot:"a",targetSlot:"a"});
  assert.equal(h.events.filter(e=>e.type==="hit").length,0);
});

test("an enemy target, or real damage on an ally, still plays the hit pose",()=>{
  const enemy=harness();
  enemy.presenter.presentOutcome({resolution:buff("local-1","opponent-1",12),actorSlot:"local-1",targetSlot:"opponent-1",targetRelation:"enemy"});
  assert.equal(enemy.events.filter(e=>e.type==="hit"&&e.actorSlot==="opponent-1").length,1);
  const friendlyFire=harness();
  friendlyFire.presenter.presentOutcome({resolution:buff("local-1","local-2",8),actorSlot:"local-1",targetSlot:"local-2",targetRelation:"ally"});
  assert.equal(friendlyFire.events.filter(e=>e.type==="hit").length,1);
});

function fakeDom(){
  const style=()=>({transform:"",opacity:"",visibility:"",transition:""});
  const arena={getBoundingClientRect:()=>({width:1000,height:600}),clientWidth:1000,clientHeight:600};
  const image={style:style(),ownerDocument:{defaultView:{}},addEventListener(){},complete:false};
  const motion={closest:()=>arena,append(){}};
  const scales=[];
  const collisionModel={setPresentationScale:s=>scales.push(s),clear(){},refreshFromImage(){return true;}};
  return {image,motion,collisionModel,scales};
}

test("the fixed model is shown at the authored idle size, editable through idle fields",()=>{
  const dom=fakeDom();
  const visual=createDomCreatureMovementVisualV1(dom);
  visual.setRestPose({displayScale:1.6667,offsetX:0,offsetY:0,url:"idle.webp"});
  assert.match(dom.image.style.transform,/scale\(1\.6667\)/);
  assert.equal(dom.scales.at(-1),1.6667);
  visual.cancel();
  assert.match(dom.image.style.transform,/scale\(1\.6667\)/,"cancelling an appearance keeps the idle size");
  visual.setRestPose(null);
  assert.equal(dom.image.style.transform,"");
  assert.equal(dom.scales.at(-1),1);
  const app=readFileSync(new URL("../../src/ui/demo-app.js",import.meta.url),"utf8");
  assert.ok(app.includes("movementAppearance.setRestPose("));
});
