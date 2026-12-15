import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {normalizeCreaturePresentationBinding} from '../../src/contracts/creature-presentation-binding.js';
import {globalVisualAssetUrl} from '../../src/assets/global-visual-library.js';
import {beforeBestiaryIdleActivationBytesV1} from '../helpers/bestiary-idle-activation-archive-v1.mjs';
test('Two Release V2 creatures keep all historical author data except exact frame metadata',()=>{
 for(const [id,n] of [['crea_dracendre',24],['crea_mossback',32]]){
 const raw=readFileSync(new URL('../../data/capture/showcase/'+id+'.capture-creature-transfer-v1.json',import.meta.url));
 beforeBestiaryIdleActivationBytesV1(raw);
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

test('V2 scale follows first-frame silhouette instead of obsolete sprite dimensions',()=>{
 const read=id=>JSON.parse(readFileSync(new URL('../../data/capture/showcase/'+id+'.capture-creature-transfer-v1.json',import.meta.url))).draft.presentation.visual;
 const dragon=read('crea_dracendre'),moss=read('crea_mossback');
 assert.deepEqual(dragon.movementScaleByView,{player:1.2,opponent:1.2});
 assert.deepEqual(dragon.rangedAttackScaleByView,{player:1.16,opponent:1.16});
 assert.deepEqual(moss.movementScaleByView,{player:1.02,opponent:1.01});
 assert.equal(moss.idle.front.displayScale,1);assert.equal(moss.idle.back.displayScale,1);
 assert.deepEqual(moss.rangedAttackScaleByView,{player:1,opponent:1.4});
});
