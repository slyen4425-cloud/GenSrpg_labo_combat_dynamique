import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {normalizeCreaturePresentationBinding} from '../../src/contracts/creature-presentation-binding.js';
import {globalVisualAssetUrl} from '../../src/assets/global-visual-library.js';
import {beforeBestiaryIdleActivationBytesV1} from '../helpers/bestiary-idle-activation-archive-v1.mjs';
const raw=readFileSync(new URL('../../data/capture/showcase/Veldra_crea.capture-creature-transfer-v1.json',import.meta.url));
test('Veldra keeps the immutable historical author data and binds all six release animations',()=>{
 beforeBestiaryIdleActivationBytesV1(raw);
 const p=normalizeCreaturePresentationBinding(JSON.parse(raw).draft.presentation),v=p.visual;
 assert.equal(p.subjectId,'Veldra_crea');
 assert.equal(v.idle.frontAssetId,'pack:capture:creature-veldra-idle-opponent-release-v2');
 assert.equal(v.idle.backAssetId,'pack:capture:creature-veldra-idle-player-release-v2');
 for(const [slot,n] of [[v.movement,11],[v.movementBack,9],[v.rangedAttack,25],[v.rangedAttackBack,16]])assert.equal(slot.frameCount,n);
 assert.equal(p.viewOverrides.player.displayScale,2);
 assert.equal(p.viewOverrides.opponent.displayScale,1);
});
test('release media use the sole canonical Pages copy, legacy media still use raw Git',()=>{
 const rel='capture/creatures/veldra/release-v2/attack-opponent-strip.webp';
 assert.equal(globalVisualAssetUrl(rel),'https://slyen4425-cloud.github.io/Zombicide-40k/preview/capture-v2-pr225/vendor/exploration-lab/capture-assets/assets/library/'+rel);
 assert.throws(()=>globalVisualAssetUrl('capture/creatures/veldra/release-v2/../other.webp'),/Invalid/);
 assert.ok(globalVisualAssetUrl('capture/creatures/veldra/runtime/old.png').startsWith('https://raw.githubusercontent.com/'));
});
