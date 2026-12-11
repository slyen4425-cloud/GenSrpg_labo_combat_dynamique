import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeArenaGroundAnchorsV1,applyArenaGroundAnchorsV1,ARENA_GROUND_ANCHOR_VARS_V1} from '../../src/assets/arena-ground-anchors-v1.js';
import {createPersonalArenaCatalogV1} from '../../src/assets/personal-arena-catalog-v1.js';
test('optional ground metadata is validated; old arena retains CSS defaults',()=>{
 assert.equal(normalizeArenaGroundAnchorsV1(undefined),null);
 assert.deepEqual(normalizeArenaGroundAnchorsV1({nearY:70,farY:42}),{nearY:70,farY:42});
 for(const value of [{nearY:-1},{farY:101},{nearY:'70'},{farY:NaN},{other:50},[]])assert.throws(()=>normalizeArenaGroundAnchorsV1(value));
});
test('switching scenes clears former overrides including cooperative slots',()=>{
 const values=new Map(),arena={style:{setProperty:(k,v)=>values.set(k,v),removeProperty:k=>values.delete(k)}};
 applyArenaGroundAnchorsV1(arena,{nearY:70,coopNearPrimaryY:72,coopFarSecondaryY:45});
 assert.equal(values.get('--arena-near-y'),'70%');assert.equal(values.get('--arena-coop-far-secondary-y'),'45%');
 applyArenaGroundAnchorsV1(arena,{farY:41});
 assert.deepEqual([...values],[['--arena-far-y','41%']]);
 applyArenaGroundAnchorsV1(arena,null);assert.equal(values.size,0);assert.equal(Object.keys(ARENA_GROUND_ANCHOR_VARS_V1).length,6);
});
test('native personal arena presentation projects saved anchors without changing media identity',async()=>{
 const sha='a'.repeat(64),id='user-arena:'+sha,blob=new Blob(['123'],{type:'image/webp'});
 const catalog=createPersonalArenaCatalogV1({library:{list:async()=>[{id,sha256:sha,label:'Test',category:'personal',blob,mime:blob.type,bytes:blob.size,groundAnchors:{nearY:71,farY:43}}]},createObjectURL:()=> 'blob:test/1',revokeObjectURL:()=>{}});
 await catalog.refresh();const p=catalog.presentationForArena(id);assert.deepEqual(p.groundAnchors,{nearY:71,farY:43});assert.equal(p.background.assetId,id);catalog.dispose();
});

test('single-active markers reflect only authored values, and reset on arena switch',()=>{
 const attrs=new Set(),arena={style:{setProperty(){},removeProperty(){}},toggleAttribute:(k,v)=>v?attrs.add(k):attrs.delete(k)};
 applyArenaGroundAnchorsV1(arena,{nearY:58,coopFarPrimaryY:37});assert.deepEqual([...attrs],['data-arena-ground-near']);
 applyArenaGroundAnchorsV1(arena,{farY:42});assert.deepEqual([...attrs],['data-arena-ground-far']);
 applyArenaGroundAnchorsV1(arena,null);assert.equal(attrs.size,0);
});
