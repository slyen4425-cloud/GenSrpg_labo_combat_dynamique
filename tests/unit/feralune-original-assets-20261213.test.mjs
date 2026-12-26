import {historicalReworkV3} from "../helpers/rework-v3-catalog.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
const read=p=>readFileSync(new URL("../../"+p,import.meta.url));
const m=JSON.parse(read("assets/library/capture/creatures/feralune/animations/source.manifest.json"));
const c= historicalReworkV3(JSON.parse(read("data/assets/catalog/global-visual-assets.v1.json")));
test("Feralune has eight unchanged author animations and two pixel-certified runtime strips in the sole canonical library",()=>{
 assert.equal(m.assets.length,10);
 assert.equal(m.assets.filter(a=>a.original).length,8);
 assert.equal(c.storage.branch,"global-assets");
 assert.equal(c.assets.length,c.counts.assets);
 assert.equal(c.assets.filter(a=>a.assetType==="sprite").length,c.counts.sprites);
 assert.equal(new Set(c.assets.map(a=>a.id)).size,c.assets.length);
 for(const a of m.assets){
  const b=read("assets/library/"+a.file);
  assert.equal(b.length,a.bytes,a.id);
  assert.equal(createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex"),a.gitBlob,a.id);
  if(a.original)assert.equal(createHash("sha256").update(b).digest("hex"),a.sha256,a.id);
  const match=c.assets.filter(e=>e.id===a.id);
  assert.equal(match.length,1,a.id);
  assert.deepEqual(match[0].resource,a.resource);
  assert.deepEqual(match[0].compatibility.uses,a.uses);
  if(!a.original){
   const face=a.id.includes("-opponent-");
   assert.equal(b.readUInt32BE(16),face?3101:6656);
   assert.equal(b.readUInt32BE(20),face?443:512);
   assert.equal(a.resource.frameCount,face?7:13);
   assert.equal(a.resource.frameMs,face?110:80);
   assert.ok(a.uses.includes("combat"));
  }
  if(a.id.includes("-ko-"))assert.deepEqual(a.uses,["editor"]);
 }
});
