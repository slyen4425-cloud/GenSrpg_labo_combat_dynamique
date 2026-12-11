import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {inflateSync} from "node:zlib";
import {createHash} from "node:crypto";
const read=p=>readFileSync(new URL("../../"+p,import.meta.url));
const m=JSON.parse(read("assets/library/capture/creatures/lupacier/animations/runtime.manifest.json"));
const source=JSON.parse(read("assets/library/capture/creatures/lupacier/animations/source.manifest.json"));
const catalog=JSON.parse(read("data/assets/catalog/global-visual-assets.v1.json"));
test("Lupacier native strips: PNG decoded data, author source and catalog agree",()=>{
assert.ok(m.animations.length>=2);
for(const a of m.animations){const b=read("assets/library/"+a.file);assert.equal(createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex"),a.gitBlob);assert.equal(b.readUInt32BE(16),a.cell[0]*a.frames);assert.equal(b.readUInt32BE(20),a.cell[1]);assert.equal(b[24],8);assert.equal(b[25],6);const chunks=[];for(let p=8;p<b.length;){const n=b.readUInt32BE(p),type=b.toString("ascii",p+4,p+8);if(type==="IDAT")chunks.push(b.subarray(p+8,p+8+n));p+=n+12;}const raw=inflateSync(Buffer.concat(chunks));assert.equal(raw.length,(a.cell[0]*a.frames*4+1)*a.cell[1]);assert.equal(source.animations.find(s=>s.id===a.sourceId).sha,a.sourceGitBlob);const r=catalog.assets.find(x=>x.id===a.id);assert.equal(r.resource.frameCount,a.frames);assert.equal(r.resource.file,a.file);assert.ok(r.compatibility.uses.includes("combat"));}
});

test("Lupacier uses the exact original motion GIFs, not an attack or a fake frame count",()=>{
 for(const view of ["player","opponent"]){const src=source.animations.find(a=>a.event==="movement"&&a.view===view);assert.equal(src.frames,36);const a=catalog.assets.find(a=>a.id===src.id);assert.equal(a.resource.format,"animated-image");assert.equal(a.resource.frameCount,1);assert.equal(a.resource.playbackMode,"loop");assert.equal(a.resource.file,src.file);assert.ok(a.compatibility.uses.includes("combat"));assert.ok(a.compatibility.uses.includes("capture"));}
});
