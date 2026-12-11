import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { privateAudioRuntimeAssetV1 } from "../../src/assets/private-audio-runtime-library-v1.js";
const json=async path=>JSON.parse(await readFile(new URL(path,import.meta.url),"utf8"));
test("six Lupacier sounds resolve to verified runtime MP3s",async()=>{
 const source=await json("../../data/presentation/audio/lupacier-runtime-source.v1.json");
 const catalog=await json("../../data/presentation/audio/private-audio-catalog.v1.json");
 const runtime=await json("../../data/presentation/audio/private-audio-runtime.v1.json");
 assert.equal(source.entries.length,6);
 assert.equal(new Set(source.entries.map(e=>e.event+":"+e.view)).size,6);
 for(const e of source.entries){
  const asset=catalog.entries.find(x=>x.assetId===e.assetId);
  assert.ok(asset);
  assert.equal(e.assetId,"gensrpg:sound:lupacier-"+e.sourceSha256.slice(0,8));
  assert.ok(asset.tags.includes(e.event)&&asset.tags.includes(e.view));
  assert.deepEqual(asset.roles,[{attack:"release",movement:"movement",idle:"other"}[e.event]]);
  assert.equal(runtime.entries.find(x=>x.assetId===e.assetId)?.runtimeFile,e.runtimeFile);
  const bytes=await readFile(new URL("../../assets/runtime/audio/"+e.runtimeFile,import.meta.url));
  assert.equal(bytes.length,e.bytes);
  assert.equal(createHash("sha256").update(bytes).digest("hex"),e.runtimeSha256);
  assert.equal(privateAudioRuntimeAssetV1(e.assetId)?.url,new URL("../../assets/runtime/audio/"+e.runtimeFile,import.meta.url).href);
 }
});
