import test from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {
 preparePersonalVisualV1,createPersonalVisualLibraryV1,personalVisualIdV1,isPersonalVisualIdV1
} from '../../src/assets/personal-creature-visual-library-v1.js';
import {createCreatorVisualAssetSessionV1} from '../../src/assets/creator-visual-asset-session-v1.js';

function png(name='mage.png',marker=0){
 const bytes=new Uint8Array(32);bytes.set([137,80,78,71,13,10,26,10]);bytes[31]=marker;
 const b=new Blob([bytes],{type:'image/png'});Object.defineProperty(b,'name',{value:name});return b;
}
function gif(){
 const b=new Blob([new TextEncoder().encode('GIF89a-animated-test')],{type:'image/gif'});
 Object.defineProperty(b,'name',{value:'idle.gif'});return b;
}
function memoryStore(){
 const rows=new Map();
 return {rows,list:async()=>[...rows.values()],
  add:async record=>{const old=rows.get(record.id);if(old)return {record:old,reused:true};rows.set(record.id,record);return {record,reused:false};}};
}
const subtle=webcrypto.subtle;

test('identity is role + SHA-256: same image, same id across imports and names',async()=>{
 const a=await preparePersonalVisualV1({file:png(),role:'creature',label:'Aiko'},{subtle});
 const b=await preparePersonalVisualV1({file:png('copie.png'),role:'creature',label:'Autre'},{subtle});
 const c=await preparePersonalVisualV1({file:png(),role:'icon'},{subtle});
 assert.match(a.id,/^user-visual:creature:[a-f0-9]{64}$/);
 assert.equal(a.id,b.id);assert.notEqual(a.id,c.id);
 assert.equal(c.label,'mage');assert.equal(isPersonalVisualIdV1(a.id),true);
 assert.equal('runtimeUrl' in a,false);assert.equal(a.blob.type,'image/png');
 assert.throws(()=>personalVisualIdV1('creature','abc'),/Empreinte/);
});

test('rejects wrong type, forged content and empty files before storage',async()=>{
 await assert.rejects(preparePersonalVisualV1({file:new Blob(['x'],{type:'image/png'}),role:'creature'},{subtle}),/format/);
 await assert.rejects(preparePersonalVisualV1({file:gif(),role:'creature'},{subtle}),/PNG, WebP ou JPEG/);
 await assert.rejects(preparePersonalVisualV1({file:png(),role:'idle'},{subtle}),/GIF ou WebP/);
 await assert.rejects(preparePersonalVisualV1({file:new Blob([],{type:'image/png'}),role:'creature'},{subtle}),/non vide/);
 const idle=await preparePersonalVisualV1({file:gif(),role:'idle'},{subtle});
 assert.match(idle.id,/^user-visual:idle:/);
});

test('library persists once, asks persistence once, skips damaged rows without deleting',async()=>{
 const store=memoryStore();let asked=0;
 const library=createPersonalVisualLibraryV1({store,subtle,requestPersistence:async()=>{asked++;return true;}});
 const first=await library.importFile({file:png(),role:'creature',label:'Aiko'});
 const again=await library.importFile({file:png(),role:'creature',label:'Aiko'});
 assert.equal(first.reused,false);assert.equal(again.reused,true);assert.equal(asked,1);
 store.rows.set('broken',{id:'broken'});
 const rows=await library.list();
 assert.equal(rows.length,1);assert.equal(store.rows.size,2);
});

test('session restores saved images with the SAME id after a reload',async()=>{
 const store=memoryStore();
 const library=createPersonalVisualLibraryV1({store,subtle,requestPersistence:()=>{}});
 let n=0;const revoked=[];
 const make=()=>createCreatorVisualAssetSessionV1({library,
  createObjectURL:()=>'blob:test/'+(++n),revokeObjectURL:u=>revoked.push(u)});
 const first=make();
 assert.equal(first.persistent,true);
 const imported=await first.importImagePersistent({file:png(),role:'creature',label:'Aiko'});
 assert.equal(imported.source.scope,'user');assert.equal(imported.assetType,'portrait');
 first.dispose();assert.deepEqual(revoked,['blob:test/1']);
 const reloaded=make();
 const restored=await reloaded.restore();
 assert.equal(restored.length,1);
 assert.equal(restored[0].id,imported.id);assert.equal(restored[0].label,'Aiko');
 assert.equal(reloaded.asset(imported.id).resource.runtimeUrl,'blob:test/2');
 assert.equal(reloaded.list().length,1);
 reloaded.dispose();
});

test('a device that never saved an image does not open the store at startup',async()=>{
 let opened=0;const hint=new Map();
 const hintStorage={getItem:k=>hint.get(k)??null,setItem:(k,v)=>hint.set(k,v)};
 const store={list:async()=>{opened++;return [];},add:async record=>({record,reused:false})};
 const library=createPersonalVisualLibraryV1({store,subtle,hintStorage,requestPersistence:()=>{}});
 assert.deepEqual(await library.list(),[]);assert.equal(opened,0);
 await library.importFile({file:png(),role:'creature'});
 await library.list();assert.equal(opened,1);
});

test('session without library keeps the historical session-only import',async()=>{
 const session=createCreatorVisualAssetSessionV1({createObjectURL:()=>'blob:x',revokeObjectURL(){},createId:()=>'z'});
 assert.equal(session.persistent,false);
 assert.deepEqual(await session.restore(),[]);
 const asset=await session.importImagePersistent({file:{name:'a.png',type:'image/png',size:3},label:'A',role:'creature'});
 assert.equal(asset.id,'user:z');
});
