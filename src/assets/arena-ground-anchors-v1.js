// Presentation metadata only. The existing CSS fighter anchors remain the
// default authority; overrides are scoped to one arena element and reset on switch.
export const ARENA_GROUND_ANCHOR_VARS_V1=Object.freeze({
 nearY:'--arena-near-y',farY:'--arena-far-y',
 coopNearPrimaryY:'--arena-coop-near-primary-y',
 coopNearSecondaryY:'--arena-coop-near-secondary-y',
 coopFarPrimaryY:'--arena-coop-far-primary-y',
 coopFarSecondaryY:'--arena-coop-far-secondary-y'
});
export function normalizeArenaGroundAnchorsV1(raw){
 if(raw==null)return null;
 if(typeof raw!=='object'||Array.isArray(raw))throw new TypeError('Ancrages d’arène invalides.');
 const result={};
 for(const [key,value] of Object.entries(raw)){
  if(!Object.hasOwn(ARENA_GROUND_ANCHOR_VARS_V1,key)||!Number.isFinite(value)||value<0||value>100)
   throw new RangeError('Ancrage d’arène invalide : '+key);
  result[key]=value;
 }
 return Object.keys(result).length?Object.freeze(result):null;
}
export function applyArenaGroundAnchorsV1(arena,raw){
 const anchors=normalizeArenaGroundAnchorsV1(raw);
 // The shared 2v2 template also renders 1v1. Flags distinguish authored
 // single-slot overrides from inherited CSS defaults, without another value.
 arena.toggleAttribute?.('data-arena-ground-near',!!anchors&&Object.hasOwn(anchors,'nearY'));
 arena.toggleAttribute?.('data-arena-ground-far',!!anchors&&Object.hasOwn(anchors,'farY'));
 for(const [key,property] of Object.entries(ARENA_GROUND_ANCHOR_VARS_V1)){
  if(anchors&&Object.hasOwn(anchors,key))arena.style.setProperty(property,anchors[key]+'%');
  else arena.style.removeProperty(property);
 }
}
