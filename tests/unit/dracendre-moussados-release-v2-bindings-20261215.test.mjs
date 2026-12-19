import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {normalizeCreaturePresentationBinding} from '../../src/contracts/creature-presentation-binding.js';
import {globalVisualAssetUrl} from '../../src/assets/global-visual-library.js';
test('Two Release V2 creatures retain valid exact frame metadata',()=>{
 for(const [id,n] of [['crea_dracendre',24],['crea_mossback',32]]){
 const raw=readFileSync(new URL('../../data/capture/showcase/'+id+'.capture-creature-transfer-v1.json',import.meta.url));
 const v=normalizeCreaturePresentationBinding(JSON.parse(raw).draft.presentation).visual;
 for(const key of id==='crea_dracendre'?['movement','movementBack','rangedAttack','rangedAttackBack']:['movement','movementBack']){
 assert.equal(v[key].frameCount,n); assert.equal(v[key].rotationTurns,0);
 }
 }
});
test('Both new creature paths resolve to the one published library; old paths unchanged',()=>{
 for(const slug of ['braisombre','golem-moussu']){
 const rel='capture/creatures/'+slug+'/release-v2/model-player.webp';
 assert.equal(globalVisualAssetUrl(rel),'https://slyen4425-cloud.github.io/Zombicide-40k/preview/capture-v2-pr225/vendor/exploration-lab/capture-assets/assets/library/'+rel);
 assert.throws(()=>globalVisualAssetUrl('capture/creatures/'+slug+'/release-v2/../other.webp'),/Invalid/);
 }
 assert.ok(globalVisualAssetUrl('capture/creatures/braisombre/runtime/old.webp').startsWith('https://raw.githubusercontent.com/'));
});

test('V2 authored scales are valid and survive normalization',()=>{
 for(const id of ['crea_dracendre','crea_mossback']){
  const p=JSON.parse(readFileSync(new URL('../../data/capture/showcase/'+id+'.capture-creature-transfer-v1.json',import.meta.url))).draft.presentation;
  const v=normalizeCreaturePresentationBinding(p).visual;
  for(const field of ["movementScaleByView","rangedAttackScaleByView"]){
   assert.deepEqual(v[field],p.visual[field]);
   for(const scale of Object.values(v[field]))assert.ok(Number.isFinite(scale)&&scale>0);
  }
  assert.deepEqual(v.idle,p.visual.idle);
 }
});

test('Dracendre HD dos idle (896 px source) keeps the same on-screen size and the KO dos keeps its prior scale',()=>{
 const p=JSON.parse(readFileSync(new URL('../../data/capture/showcase/crea_dracendre.capture-creature-transfer-v1.json',import.meta.url))).draft.presentation;
 const v=normalizeCreaturePresentationBinding(p).visual;
 // 896-px square frame instead of the 552-px crop to 512: 2.4375 * 552 / 512.
 assert.equal(v.idle.back.displayScale,2.625);
 assert.equal(v.idle.front.displayScale,2);
 // The KO falls back to the idle scale when unset: pin the former value.
 assert.equal(v.ko.back.displayScale,2.4375);
 assert.equal(v.ko.back.mode,'auto');
 assert.equal(v.ko.front,undefined);
});
