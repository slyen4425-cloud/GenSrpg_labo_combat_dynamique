import test from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {preparePersonalArenaImagesV1,createPersonalArenaLibraryV1} from '../../src/assets/personal-arena-library-v1.js';
import {unpackArenaImagesZipV1} from '../../src/assets/arena-image-zip-v1.js';
function png(name='arena.png',marker=0){
 const bytes=new Uint8Array(24);bytes.set([137,80,78,71,13,10,26,10]);bytes[23]=marker;
 const b=new Blob([bytes],{type:'image/png'});Object.defineProperty(b,'name',{value:name});return b;
}
const opts={subtle:webcrypto.subtle,decode:async()=>({width:1536,height:864})};
test('stable content-derived identity, deduplication and category; no runtime URL',async()=>{
 const rows=await preparePersonalArenaImagesV1([png(),png('copy.png'),png('other.png',1)],{...opts,category:'temple'});
 assert.equal(rows.length,2);assert.match(rows[0].id,/^user-arena:[a-f0-9]{64}$/);
 assert.equal(rows[0].category,'temple');assert.equal(rows[0].width,1536);
 assert.equal(rows[0].blob.type,'image/png');assert.equal('runtimeUrl' in rows[0],false);
 assert.notEqual(rows[0].id,rows[1].id);
});
test('reject corrupt and non-landscape before any transaction',async()=>{
 let called=0;
 const lib=createPersonalArenaLibraryV1({...opts,store:{addBatch(){called++;}}});
 await assert.rejects(lib.importFiles([png(),new Blob(['not png'],{type:'image/png'})]),/format/);
 await assert.rejects(preparePersonalArenaImagesV1([png()],{...opts,decode:async()=>({width:500,height:900})}),/paysage/);
 assert.equal(called,0);
});
test('valid batch delegated once; repeated imports have same ID',async()=>{
 let calls=[];const lib=createPersonalArenaLibraryV1({...opts,store:{addBatch(rows){calls.push(rows);return {added:rows.length,reused:0};}}});
 await lib.importFiles([png()]);await lib.importFiles([png('renamed.png')]);
 assert.equal(calls.length,2);assert.equal(calls[0][0].id,calls[1][0].id);
});
test('invalid ZIP rejected',async()=>{await assert.rejects(unpackArenaImagesZipV1(new Blob(['bad'])),/ZIP/);});
