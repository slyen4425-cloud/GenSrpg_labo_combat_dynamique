import test from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {preparePersonalArenaImagesV1} from '../../src/assets/personal-arena-library-v1.js';
import {createPersonalArenaBackupV1} from '../../src/assets/personal-arena-backup-v1.js';
const decodeImage=async()=>({width:1536,height:864});
const options={subtle:webcrypto.subtle,decodeImage};
async function fixture(){
 const bytes=new Uint8Array(24);bytes.set([137,80,78,71,13,10,26,10]);
 const blob=new Blob([bytes],{type:'image/png'});Object.defineProperty(blob,'name',{value:'plaine.png'});
 const [record]=await preparePersonalArenaImagesV1([blob],{subtle:webcrypto.subtle,decode:decodeImage,category:'natural'});
 return {...record,label:'Prairie fleurie'};
}
test('portable selected media keeps identity, exact bytes and classification',async()=>{
 const record=await fixture();let restored;
 const backup=createPersonalArenaBackupV1({...options,library:{get:async()=>record,restorePrepared:async r=>{restored=r;return {added:1,reused:0};}}});
 const exported=await backup.export([record.id,record.id]);
 assert.equal(exported.assets.length,1);
 await backup.restore(JSON.parse(JSON.stringify(exported)),{requiredIds:[record.id]});
 assert.equal(restored[0].id,record.id);assert.equal(restored[0].label,record.label);assert.equal(restored[0].category,'natural');
 assert.deepEqual(await restored[0].blob.arrayBuffer(),await record.blob.arrayBuffer());
});
test('tamper or missing referenced media cannot write anything',async()=>{
 const record=await fixture();let writes=0;
 const backup=createPersonalArenaBackupV1({...options,library:{get:async()=>record,restorePrepared:()=>writes++}});
 const exported=await backup.export([record.id]);
 await assert.rejects(backup.restore(exported,{requiredIds:['user-arena:'+'f'.repeat(64)]}),/référencées/);
 exported.assets[0].width=1500;
 await assert.rejects(backup.restore(exported),/non conforme/);
 assert.equal(writes,0);
});

test('portable arena metadata roundtrips authored ground anchors and rejects invalid values before writes',async()=>{
 const record={...(await fixture()),groundAnchors:{nearY:71.5,farY:43,coopFarSecondaryY:45}};
 let restored,writes=0;
 const backup=createPersonalArenaBackupV1({...options,library:{get:async()=>record,restorePrepared:async r=>{restored=r;writes++;return {added:1,reused:0};}}});
 const exported=await backup.export([record.id]);
 assert.deepEqual(exported.assets[0].groundAnchors,record.groundAnchors);
 await backup.restore(JSON.parse(JSON.stringify(exported)),{requiredIds:[record.id]});
 assert.deepEqual(restored[0].groundAnchors,record.groundAnchors);
 assert.equal(restored[0].id,record.id);
 exported.assets[0].groundAnchors={...exported.assets[0].groundAnchors,farY:101};
 await assert.rejects(backup.restore(exported),/Ancrage/);
 assert.equal(writes,1);
});
