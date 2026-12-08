import test from 'node:test';
import assert from 'node:assert/strict';
import {createPersonalArenaCatalogV1} from '../../src/assets/personal-arena-catalog-v1.js';
const sha='a'.repeat(64),id='user-arena:'+sha,blob=new Blob(['123'],{type:'image/webp'});
const row={id,sha256:sha,label:'Herbe 1',category:'natural',blob,mime:blob.type,bytes:blob.size};
test('catalog lists metadata without creating URLs; only chosen backdrop gets one',async()=>{
 const created=[],revoked=[];let rows=[row];
 const catalog=createPersonalArenaCatalogV1({library:{list:async()=>rows},
  createObjectURL:b=>{created.push(b);return 'blob:test/1';},revokeObjectURL:u=>revoked.push(u)});
 await catalog.refresh();
 assert.deepEqual(catalog.arenaOptions(),[{id,label:'Herbe 1',category:'natural',source:'personal'}]);
 assert.equal(created.length,0);
 assert.equal(catalog.presentationForArena('forest'),null);
 const selected=catalog.presentationForArena(id);
 assert.equal(selected.background.url,'blob:test/1');assert.equal(selected.background.assetId,id);
 assert.equal(catalog.presentationForArena(id).background.url,selected.background.url);
 assert.equal(created.length,1);
 rows=[{...row,label:'Prairie'}];await catalog.refresh();
 assert.equal(catalog.arenaOptions()[0].label,'Prairie');
 assert.equal(revoked.length,0);
 catalog.dispose();catalog.dispose();assert.deepEqual(revoked,['blob:test/1']);
});
test('failed refresh preserves last valid catalog',async()=>{
 let rows=[row];const catalog=createPersonalArenaCatalogV1({library:{list:async()=>rows}});
 await catalog.refresh();rows=[{...row,bytes:0}];await assert.rejects(catalog.refresh(),/illisible/);
 assert.equal(catalog.arenaOptions().length,1);catalog.dispose();
});
test('late asynchronous refresh cannot restore a disposed catalog',async()=>{
 let resolve;const catalog=createPersonalArenaCatalogV1({library:{list:()=>new Promise(r=>resolve=r)}});
 const pending=catalog.refresh();catalog.dispose();resolve([row]);
 assert.equal(await pending,false);assert.equal(catalog.arenaOptions().length,0);
});
