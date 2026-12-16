import test from 'node:test';
import assert from 'node:assert/strict';
import {globalVisualAssetUrl} from '../../src/assets/global-visual-library.js';
import fs from 'node:fs';

test('Polocendre V8 and Voltige V3 resolve through the one Release-backed media publisher',()=>{
 const prefix='https://slyen4425-cloud.github.io/Zombicide-40k/preview/capture-v2-pr225/vendor/exploration-lab/capture-assets/assets/library/';
 for(const path of ['capture/creatures/cheval-de-feu/release-v8/idle-player.webp','capture/creatures/cheval-de-feu/release-v8/idle-opponent.webp','capture/creatures/voltige/release-v3/idle-opponent.webp']){
  assert.equal(globalVisualAssetUrl(path),prefix+path);
 }
 for(const path of ['capture/creatures/cheval-de-feu/release-v8/../old.webp','capture/creatures/voltige/release-v3/../old.webp'])assert.throws(()=>globalVisualAssetUrl(path),/Invalid/);
 const source=JSON.parse(fs.readFileSync(new URL('../../data/capture/showcase/polocendre.capture-creature-transfer-v1.json',import.meta.url)));
 const idle=source.draft.presentation.visual.idle;
 assert.equal(idle.frontAssetId,'pack:capture:creature-cheval-de-feu-idle-opponent-gif-v1');
 assert.equal(idle.backAssetId,'pack:capture:creature-cheval-de-feu-idle-player-gif-v1');
});
