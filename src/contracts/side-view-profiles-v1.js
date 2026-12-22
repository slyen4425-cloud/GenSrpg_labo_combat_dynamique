// Side view (per-universe « atb-side » style). By default a creature only needs
// its FACE art, a profile looking RIGHT: the team mirrors it to look left.
// Creatures listed here instead use their own DOS art as the LEFT profile
// (metadata.sideViewSeparateCreatureIdsV1). Presentation only.
export function normalizeSideViewSeparateCreatureIdsV1(value){
  if(value===undefined||value===null)return Object.freeze([]);
  if(!Array.isArray(value)||value.some(id=>typeof id!=='string'||!id.trim()))
    throw new TypeError('sideViewSeparateCreatureIdsV1 doit être une liste d’identifiants de créature');
  return Object.freeze([...new Set(value)]);
}
