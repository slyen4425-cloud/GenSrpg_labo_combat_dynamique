// Per-universe playable heroes (metadata.heroCreatureIdsV1). A hero is an
// ordinary Capture creature sheet (stats, skills, levels, evolution) that the
// player picks as the head of the team: it is never a wild encounter, never a
// starter ally and never captured. Monster InvoC declares none.
export const MAX_HERO_COMBATANTS_V1=24;
export function normalizeHeroCreatureIdsV1(value,{creatureIds=null}={}){
  if(value===undefined||value===null)return Object.freeze([]);
  if(!Array.isArray(value))throw new TypeError('heroCreatureIdsV1 must be an array');
  if(value.length>MAX_HERO_COMBATANTS_V1)throw new RangeError('Trop de héros jouables (maximum '+MAX_HERO_COMBATANTS_V1+')');
  const seen=new Set();
  for(const id of value){
    if(typeof id!=='string'||!id.trim())throw new TypeError('heroCreatureIdsV1 entries must be creature ids');
    if(seen.has(id))throw new RangeError('Héros en double : '+id);
    if(creatureIds&&!creatureIds.has(id))throw new RangeError('Héros inconnu dans cet univers : '+id);
    seen.add(id);
  }
  return Object.freeze([...seen]);
}
