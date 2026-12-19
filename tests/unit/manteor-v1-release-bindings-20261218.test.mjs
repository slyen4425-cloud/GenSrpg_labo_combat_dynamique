import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {globalVisualAssetUrl} from '../../src/assets/global-visual-library.js';

test('Manteor V1 animations resolve through the one Release-backed media publisher',()=>{
 const prefix='https://slyen4425-cloud.github.io/Zombicide-40k/preview/capture-v2-pr225/vendor/exploration-lab/capture-assets/assets/library/';
 for(const path of ['capture/creatures/manteor/release-v1/idle-opponent.webp','capture/creatures/manteor/release-v1/movement-player-strip.webp','capture/creatures/manteor/release-v1/attack-opponent-strip.webp'])
  assert.equal(globalVisualAssetUrl(path),prefix+path);
 assert.throws(()=>globalVisualAssetUrl('capture/creatures/manteor/release-v1/../old.webp'),/Invalid/);
});

test('Manteor creature points to its six Release-backed animations',()=>{
 const text=fs.readFileSync(new URL('../../data/capture/showcase/manteor.capture-creature-transfer-v1.json',import.meta.url),'utf8');
 for(const view of ['opponent','player'])assert.ok(text.includes('pack:capture:creature-manteor-idle-'+view+'-gif-v1'),'idle '+view);
 assert.ok(text.includes('pack:capture:creature-manteor-flight-opponent-v1'));
 assert.ok(text.includes('pack:capture:creature-manteor-flight-player-v1'));
 assert.ok(text.includes('pack:capture:creature-manteor-attack-opponent-v1'));
});
