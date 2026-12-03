import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url));
const root='assets/library/capture/creatures/carglasse/';
const meta=JSON.parse(read(root+'carglasse.meta.json'));
const catalog=JSON.parse(read('data/assets/catalog/global-visual-assets.v1.json'));
test('Carglasse: source recut, fixed identities and verified transparent PNGs',()=>{
assert.deepEqual(meta.recut20261202.sourceSheetSize,[2172,724]);
for(const [role,id] of Object.entries(meta.assetIds)){
 const entries=catalog.assets.filter(a=>a.id===id);assert.equal(entries.length,1);
 const key=role==='opponent'?'face':role==='player'?'dos':'icone';
 assert.equal(entries[0].resource.file,'capture/creatures/carglasse/runtime/carglasse_'+key+'.png');
 const bytes=read(root+'runtime/carglasse_'+key+'.png');
 assert.equal(bytes.readUInt32BE(16),512);assert.equal(bytes.readUInt32BE(20),512);assert.equal(bytes[25],6);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),meta.verification[key].runtimeSha256);
 const [l,t,r,b]=meta.verification[key].runtimeAlphaBox;assert.ok(Math.min(l,t,512-r,512-b)>=48);
}
});
