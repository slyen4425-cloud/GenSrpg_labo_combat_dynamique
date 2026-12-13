import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {privateAudioRuntimeAssetV1} from "../../src/assets/private-audio-runtime-library-v1.js";
import {normalizeCreaturePresentationBinding} from "../../src/contracts/creature-presentation-binding.js";
const read=p=>readFileSync(new URL("../../"+p,import.meta.url));const json=p=>JSON.parse(read(p));
const cases=[{"slug":"vipfer","path":"data/capture/showcase/Vipfer.capture-creature-transfer-v1.json","style":"serpent","attackAudio":"gensrpg:sound:vipfer-a399c85e"},{"slug":"pieuvre","path":"data/capture/showcase/crea_mer_3.capture-creature-transfer-v1.json","style":"cephalopode","attackAudio":"gensrpg:sound:pieuvre-b720d9b2"}];
const audio=json("data/presentation/audio/vipfer-pieuvre-runtime-source.v1.json");
test("four exact MP3 and two bound attack sounds; idle available but not auto-triggered",()=>{
const cat=json("data/presentation/audio/private-audio-catalog.v1.json"),rt=json("data/presentation/audio/private-audio-runtime.v1.json");assert.equal(audio.entries.length,4);
for(const e of audio.entries){assert.equal(e.assetId,"gensrpg:sound:"+e.creature+"-"+e.sourceSha256.slice(0,8));assert.equal(cat.entries.filter(a=>a.assetId===e.assetId).length,1);assert.equal(rt.entries.filter(a=>a.assetId===e.assetId).length,1);const b=read("assets/runtime/audio/"+e.runtimeFile);assert.equal(b.length,e.bytes);assert.equal(createHash("sha256").update(b).digest("hex"),e.runtimeSha256);assert.ok(privateAudioRuntimeAssetV1(e.assetId));}
});
for(const c of cases)test(c.slug+" has exact canonical media roles, no duplicate creature, source references",()=>{
const p=normalizeCreaturePresentationBinding(json(c.path).draft.presentation),v=p.visual;const m=json("atelier-animations/styles/"+c.style+"/references/"+c.slug+"/manifest.json");assert.equal(m.sources.length,8);assert.equal(p.audio.attack.assetId,c.attackAudio);assert.equal(v.idle.mode,"both");
for(const [view,side] of [["face","opponent"],["dos","player"]]){const e=(action)=>m.sources.find(x=>x.action===action&&x.view===view);const id=(action)=>"pack:capture:creature-"+c.slug+"-"+action+"-"+side+"-strip-v1";assert.equal(v.idle[view==="face"?"frontAssetId":"backAssetId"],id("idle"));const movement=v[view==="face"?"movement":"movementBack"],attack=v[view==="face"?"rangedAttack":"rangedAttackBack"];assert.equal(movement.assetId,id("movement"));assert.equal(movement.frameCount,e("mouvement").frameCount);assert.equal(attack.assetId,id("attack"));assert.equal(attack.frameCount,e("attaque").frameCount);assert.equal(e("ko").playbackMode,"hold-last");}
});
