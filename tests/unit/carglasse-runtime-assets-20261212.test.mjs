import {historicalReworkV3} from "../helpers/rework-v3-catalog.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {inflateSync} from "node:zlib";
const read=p=>readFileSync(new URL("../../"+p,import.meta.url));
const m=JSON.parse(read("assets/library/capture/creatures/carglasse/animations/runtime.manifest.json"));
const catalog= historicalReworkV3(JSON.parse(read("data/assets/catalog/global-visual-assets.v1.json")));
const blob=b=>createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");
test("Carglasse approved source provenance, six real RGBA strips and two original KO WebPs",()=>{
 assert.equal(m.source.gitBlob,"6fef67fd466cf87c4548a00e8cfbe93737d9ccd5");
 assert.equal(m.animations.length,8);
 assert.equal(m.animations.filter(a=>a.runtime).length,6);
 assert.equal(catalog.assets.length,catalog.counts.assets);
 assert.equal(new Set(catalog.assets.map(a=>a.id)).size,catalog.assets.length);
 for(const a of m.animations){
  const b=read("assets/library/"+a.file);
  assert.equal(blob(b),a.gitBlob,a.id);
  const matches=catalog.assets.filter(x=>x.id===a.id);
  assert.equal(matches.length,1,a.id);
  const r=matches[0];
  assert.equal(r.resource.file,a.file);
  assert.equal(a.durationsMs.length,a.frameCount);
  if(a.runtime){
   assert.equal(a.frameCount,36);
   assert.equal(r.resource.frameCount,36);
   assert.ok(a.durationsMs.every(t=>t===r.resource.frameMs));
   assert.ok(r.compatibility.uses.includes("combat"));
   assert.equal(b.readUInt32BE(16),384*36);
   assert.equal(b.readUInt32BE(20),384);
   assert.equal(b[24],8);assert.equal(b[25],6);
   const chunks=[];
   for(let p=8;p<b.length;){const n=b.readUInt32BE(p);if(b.toString("ascii",p+4,p+8)==="IDAT")chunks.push(b.subarray(p+8,p+8+n));p+=n+12;}
   assert.equal(inflateSync(Buffer.concat(chunks)).length,(384*36*4+1)*384);
  }else{
   assert.equal(a.gitBlob,a.sourceGitBlob);
   assert.equal(b.toString("ascii",8,12),"WEBP");
   assert.ok(!r.compatibility.uses.includes("combat"));
  }
 }
});
