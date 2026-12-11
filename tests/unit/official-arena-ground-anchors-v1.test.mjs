import test from 'node:test';
import assert from 'node:assert/strict';
import {OFFICIAL_ARENA_PACK_20261208} from '../../src/assets/official-arena-pack-20261208.js';
import {demoPresentationAssets} from '../../examples/dom-demo/demo-assets.js';
import {normalizeArenaGroundAnchorsV1} from '../../src/assets/arena-ground-anchors-v1.js';
test('all 25 official backdrops project their authored ground coordinates; legacy five unchanged',()=>{
 assert.equal(OFFICIAL_ARENA_PACK_20261208.length,25);
 for(const entry of OFFICIAL_ARENA_PACK_20261208){
  const anchors=normalizeArenaGroundAnchorsV1(entry.groundAnchors);
  assert.equal(Object.keys(anchors).length,6);
  assert.deepEqual(demoPresentationAssets.presentationForArena(entry.id).groundAnchors,anchors);
  assert.equal(demoPresentationAssets.presentationForArena(entry.id).background.assetId,entry.assetId);
  assert.ok(anchors.nearY>anchors.farY);
 }
 for(const id of ['forest','city','cave','snow','lava'])assert.equal(demoPresentationAssets.presentationForArena(id).groundAnchors,undefined);
 assert.ok(demoPresentationAssets.presentationForArena('champion-terre-01').groundAnchors.farY>demoPresentationAssets.presentationForArena('plain-01').groundAnchors.farY);
});

test('reviewed player and opponent spacing is applied to both single and coop slots',()=>{
 for(const {groundAnchors:a} of OFFICIAL_ARENA_PACK_20261208){
  for(const key of ['nearY','coopNearPrimaryY','coopNearSecondaryY'])assert.ok(a[key]>=67&&a[key]<=76,key);
  for(const key of ['farY','coopFarPrimaryY','coopFarSecondaryY'])assert.ok(a[key]>=23&&a[key]<=36,key);
 }
 assert.deepEqual(demoPresentationAssets.presentationForArena('forest-02').groundAnchors,{nearY:72,farY:23,coopNearPrimaryY:74,coopNearSecondaryY:72,coopFarPrimaryY:24,coopFarSecondaryY:24});
});
