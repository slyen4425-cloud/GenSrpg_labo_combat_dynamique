import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const catalog=JSON.parse(readFileSync(new URL('../../data/assets/catalog/global-visual-assets.v1.json',import.meta.url)));
test('Veldra V2 release catalog declares six stable native slots with no Git distribution binaries',()=>{
 const rows=catalog.assets.filter(a=>a.id.endsWith('-release-v2')&&a.id.includes('creature-veldra-'));
 assert.equal(rows.length,6);
 assert.equal(catalog.counts.assets,catalog.assets.length);
 assert.equal(catalog.counts.sprites,catalog.assets.filter(a=>a.assetType==='sprite').length);
 assert.equal(new Set(catalog.assets.map(a=>a.id)).size,catalog.assets.length);
 for(const row of rows){
  assert.ok(row.resource.file.startsWith('capture/creatures/veldra/release-v2/'));
  assert.equal(existsSync(new URL('../../assets/library/'+row.resource.file,import.meta.url)),false);
  assert.deepEqual(row.compatibility.uses,['combat','capture','editor']);
 }
 assert.deepEqual(rows.map(x=>x.resource.frameCount),[1,1,11,9,25,16]);
});
