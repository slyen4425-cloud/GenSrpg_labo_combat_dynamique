import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url));
const m=JSON.parse(read('assets/library/capture/creatures/lupacier/animations/source.manifest.json'));
const catalog=JSON.parse(read('data/assets/catalog/global-visual-assets.v1.json'));
test('Lupacier exact author GIFs in the unique visual library',()=>{
 assert.equal(m.animations.length,8);
 assert.equal(m.animations.reduce((sum,a)=>sum+a.frames,0),195);
 assert.equal(catalog.counts.assets,catalog.assets.length);
 assert.equal(catalog.counts.sprites,catalog.assets.filter(a=>a.assetType==='sprite').length);
 assert.equal(new Set(catalog.assets.map(a=>a.id)).size,catalog.assets.length);
 for(const a of m.animations){const b=read('assets/library/'+a.file);assert.equal(b.subarray(0,6).toString(),'GIF89a');assert.equal(createHash('sha1').update('blob '+b.length+'\\0'.replace('\\0','\0')).update(b).digest('hex'),a.sha);assert.deepEqual([b.readUInt16LE(6),b.readUInt16LE(8)],a.canvas);let rows=catalog.assets.filter(x=>x.id===a.id);assert.equal(rows.length,1);assert.equal(rows[0].resource.file,a.file);assert.equal(rows[0].resource.mime,'image/gif');}
});
