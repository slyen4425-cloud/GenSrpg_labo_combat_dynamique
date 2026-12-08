import test from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {deflateRawSync,inflateRawSync} from 'node:zlib';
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

function zipFixture(entries){
 const locals=[],central=[];let offset=0;
 for(const {name,raw,compressed=false,badCRC=false} of entries){
  const filename=Buffer.from(name),payload=compressed?deflateRawSync(raw):raw;
  let crc=0xffffffff;
  for(const byte of raw){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}
  crc=(crc^0xffffffff)>>>0;if(badCRC)crc=(crc^1)>>>0;
  const local=Buffer.alloc(30),c=Buffer.alloc(46),method=compressed?8:0;
  local.writeUInt32LE(0x04034b50);local.writeUInt16LE(20,4);local.writeUInt16LE(method,8);
  local.writeUInt32LE(crc,14);local.writeUInt32LE(payload.length,18);local.writeUInt32LE(raw.length,22);local.writeUInt16LE(filename.length,26);
  c.writeUInt32LE(0x02014b50);c.writeUInt16LE(20,4);c.writeUInt16LE(20,6);c.writeUInt16LE(method,10);
  c.writeUInt32LE(crc,16);c.writeUInt32LE(payload.length,20);c.writeUInt32LE(raw.length,24);c.writeUInt16LE(filename.length,28);c.writeUInt32LE(offset,42);
  locals.push(local,filename,payload);central.push(c,filename);offset+=local.length+filename.length+payload.length;
 }
 const directory=Buffer.concat(central),end=Buffer.alloc(22);
 end.writeUInt32LE(0x06054b50);end.writeUInt16LE(entries.length,8);end.writeUInt16LE(entries.length,10);
 end.writeUInt32LE(directory.length,12);end.writeUInt32LE(offset,16);
 const blob=new Blob([...locals,directory,end],{type:'application/zip'});
 Object.defineProperty(blob,'name',{value:'arenes.zip'});return blob;
}
test('ZIP stored and deflated entries retain exact image bytes',async()=>{
 const raw=Buffer.from(await png().arrayBuffer());
 const zip=zipFixture([{name:'grass/arena1.png',raw},{name:'arena2.png',raw,compressed:true}]);
 const images=await unpackArenaImagesZipV1(zip,{inflate:async b=>inflateRawSync(b)});
 assert.deepEqual(images.map(b=>b.name),['arena1.png','arena2.png']);
 for(const image of images)assert.deepEqual(Buffer.from(await image.arrayBuffer()),raw);
});
test('ZIP rejects traversal, duplicate entries and CRC mismatch',async()=>{
 const raw=Buffer.from(await png().arrayBuffer());
 for(const entries of [
  [{name:'../arena.png',raw}],
  [{name:'arena.png',raw},{name:'ARENA.PNG',raw}],
  [{name:'arena.png',raw,badCRC:true}]
 ])await assert.rejects(unpackArenaImagesZipV1(zipFixture(entries)),/ZIP/);
});
test('complete stored archive enters one atomic import, duplicates reused by hash',async()=>{
 const raw=Buffer.from(await png().arrayBuffer()),other=Buffer.from(await png('b.png',1).arrayBuffer());
 const zip=zipFixture([{name:'arena1.png',raw},{name:'arena2.png',raw:other},{name:'copy.png',raw}]);
 let calls=0;
 const lib=createPersonalArenaLibraryV1({...opts,store:{addBatch(rows){calls++;assert.equal(rows.length,2);return {added:2,reused:0};}}});
 assert.deepEqual(await lib.importFiles([zip],{category:'natural'}),{added:2,reused:0});
 assert.equal(calls,1);
});
