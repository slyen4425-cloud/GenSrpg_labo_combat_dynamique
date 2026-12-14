import test from "node:test";
import assert from "node:assert/strict";
import {groundShadowLayoutFromOpaqueMaskV2,projectGroundShadowAppearanceV1} from "../../src/adapters/renderer/dom-ground-shadow-v2.js";
function mask(x0,y0,x1,y1) {
 const width=100,height=100,opaque=new Uint8Array(width*height);
 for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)opaque[y*width+x]=1;
 return {width,height,opaque};
}
test("active pose scales and shifts the ellipse exactly once and preserves the alpha pivot",()=>{
 const layout=groundShadowLayoutFromOpaqueMaskV2(mask(20,15,65,80),{offsetXPct:4,offsetYPct:-3});
 const p=projectGroundShadowAppearanceV1(layout,{scale:1.2,xPct:10,yPct:-5});
 assert.equal(p.widthPct,layout.widthPct*1.2);
 assert.equal(p.heightPct,layout.heightPct*1.2);
 assert.ok(Math.abs(p.centerXPct-(50+(layout.centerXPct-4-50)*1.2+14))<1e-10);
 assert.ok(Math.abs(p.bottomPct-(50+(layout.bottomPct-3-50)*1.2+8))<1e-10);
 assert.equal(p.contactXPct,layout.contactXPct);
 assert.equal(p.contactYPct,layout.contactYPct);
 assert.ok(Math.abs(p.offsetXPct-(14+.2*(layout.contactXPct-50)))<1e-10);
 assert.ok(Math.abs(p.offsetYPct-(-8+.2*(layout.contactYPct-50)))<1e-10);
 assert.equal(p.appearanceScale,1.2);
});
test("identity projection preserves all resting geometry; switching alpha changes the footprint",()=>{
 const rest=groundShadowLayoutFromOpaqueMaskV2(mask(20,20,80,85));
 const active=groundShadowLayoutFromOpaqueMaskV2(mask(35,25,65,65));
 const {appearanceScale,...same}=projectGroundShadowAppearanceV1(rest);
 for(const key of Object.keys(rest))assert.ok(typeof rest[key]==="number"?Math.abs(same[key]-rest[key])<1e-10:same[key]===rest[key],key);
 assert.equal(appearanceScale,1);
 assert.notEqual(active.opaqueWidthRatio,rest.opaqueWidthRatio);
 assert.notEqual(active.contactYPct,rest.contactYPct);
 assert.throws(()=>projectGroundShadowAppearanceV1(rest,{scale:0}));
});
