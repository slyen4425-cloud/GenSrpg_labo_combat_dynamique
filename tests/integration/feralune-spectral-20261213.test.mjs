import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {normalizeSkillEffectV1} from "../../src/contracts/skill-effect-v1.js";
import {normalizeCaptureSkillTransferV1} from "../../src/contracts/capture-skill-transfer-v1.js";
import {createCombatState,withFighterHp} from "../../src/core/combat/combat-state.js";
import {applyStatusEffectV1,activeStatusEffectsV1} from "../../src/core/combat/status-effect-runtime-v1.js";
import {applyImmediateTacticalEffectsV1} from "../../src/core/combat/immediate-tactical-effects-v1.js";
import {buildHumanTacticalSkillEffectsV1} from "../../src/ui/capture-editor-human-v2.js";
const load=id=>normalizeCaptureSkillTransferV1(JSON.parse(readFileSync(new URL("../../data/capture/showcase/feralune-"+id+".capture-skill-transfer-v1.json",import.meta.url),"utf8"))).draft.definition;
const [howl,pact,form,ult]=["hurlement-nocturne","pacte-penombre","traque-minuit","eclipse-sauvage"].map(load);
const fighter=id=>({id,maxHp:300,initialHp:300,maxEnergy:30,initialEnergy:30,movementEnergyPerStep:0});
const initial=()=>withFighterHp(createCombatState({fighters:[fighter("a"),fighter("b")]}),"a",50);
const cast=(state,skill,atMs=0,targetId="b")=>applyImmediateTacticalEffectsV1({state,actorId:"a",targetId,skill,atMs,combatAtMs:atMs}).state;
const spectral=()=>cast(initial(),form,0,"a");
const statuses=(s,id,t=0)=>activeStatusEffectsV1(s,id,t);
test("exact source condition and life steal preserve editor round trip",()=>{
 const e=pact.effects[1];
 assert.deepEqual(normalizeSkillEffectV1(e),e);
 assert.deepEqual(buildHumanTacticalSkillEffectsV1([e])[0],e);
 assert.throws(()=>normalizeSkillEffectV1({...e,condition:{type:"sleep"}}),/condition/i);
});
test("spectral form is native intangible and boosts damage for exactly 20 seconds",()=>{
 const s=spectral();
 assert.ok(statuses(s,"a").some(x=>x.definition.intangible===true));
 assert.equal(statuses(s,"a").find(x=>x.definition.kind==="outgoing_damage_modifier").definition.modifierPct,25);
 assert.equal(statuses(s,"a",20000).length,0);
 assert.equal(cast(s,howl).fighters.b.hp,280);
 assert.equal(cast(s,howl,20000).fighters.b.hp,284);
});
test("howl stun depends on caster's exact spectral state at impact, not target or unrelated immunity",()=>{
 assert.ok(statuses(cast(spectral(),howl),"b").some(x=>x.definition.id==="feralune-hurlement-stun"&&x.expiresAtMs===2000));
 assert.ok(!statuses(cast(initial(),howl),"b").some(x=>x.definition.kind==="stun"));
 const other=applyStatusEffectV1({state:initial(),sourceActorId:"a",targetActorId:"a",sourceSkillId:"other",status:{id:"other-immunity",kind:"immunity",polarity:"beneficial",durationMs:20000,stacking:"refresh",domains:["damage"]},atMs:0});
 assert.ok(!statuses(cast(other,howl),"b").some(x=>x.definition.kind==="stun"));
 assert.ok(!statuses(cast(spectral(),howl,20000),"b",20000).some(x=>x.definition.kind==="stun"));
});
test("pact and eclipse drain 100 percent actual HP only in spectral form, including shield and overkill",()=>{
 for(const [skill,base] of [[pact,20],[ult,80]]){
  const normal=cast(initial(),skill);
  assert.equal(normal.fighters.a.hp,50);assert.equal(normal.fighters.b.hp,300-base);
  const s=cast(spectral(),skill);
  assert.equal(s.fighters.a.hp,50+base*1.25);assert.equal(s.fighters.b.hp,300-base*1.25);
  const over=cast(withFighterHp(spectral(),"b",7),skill);
  assert.equal(over.fighters.a.hp,57);assert.equal(over.fighters.b.hp,0);
  const shield=applyStatusEffectV1({state:spectral(),sourceActorId:"b",targetActorId:"b",sourceSkillId:"shield",status:{id:"shield",kind:"shield",polarity:"beneficial",durationMs:20000,stacking:"refresh",amount:200},atMs:0});
  assert.equal(cast(shield,skill).fighters.a.hp,50);
  assert.equal(cast(spectral(),skill,20000).fighters.a.hp,50);
 }
});
