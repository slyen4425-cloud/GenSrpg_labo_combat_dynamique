export const SIDE_SPRITE_MIRROR_VAR_V1 = "--combat-side-sprite-mirror";
// Single right-facing source; use live horizontal geometry, not team identity.
export function sideSpriteFacingV1(source,target,previous=1) {
  const valid=r=>r && Number.isFinite(r.left) && Number.isFinite(r.width) && r.width>0;
  if(!valid(source)||!valid(target))return previous;
  const dx=target.left+target.width/2-source.left-source.width/2;
  return Math.abs(dx)<1?previous:dx<0?-1:1;
}
const mirroredMasks=new WeakMap();
export function sideSpriteMirroredMaskV1(mask) {
  if(mirroredMasks.has(mask))return mirroredMasks.get(mask);
  const {width,height,opaque}=mask;
  const pixels=new Uint8Array(opaque.length);
  for(let y=0;y<height;y++)for(let x=0;x<width;x++)
    pixels[y*width+x]=opaque[y*width+width-1-x];
  const result=Object.freeze({...mask,opaque:pixels});
  mirroredMasks.set(mask,result);mirroredMasks.set(result,mask);
  return result;
}
