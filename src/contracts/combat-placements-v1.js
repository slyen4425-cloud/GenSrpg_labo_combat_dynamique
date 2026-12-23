// Fighter positions authored per arena (metadata.combatPlacementsV1).
// { [arenaId]: { local: { "4": [{x,y}, …4] }, enemy: { "1": [{x,y}] } } }
// x and y are percentages of the arena and give the centre of the fighter box.
// Nothing stored for a side and a head count means automatic placement.
export const COMBAT_PLACEMENT_MAX_PER_SIDE_V1=7;
const SIDES=['local','enemy'];
const isObject=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
export function normalizeCombatPlacementsV1(raw){
  if(raw===undefined||raw===null)return null;
  if(!isObject(raw))throw new TypeError('Positions de combat invalides.');
  const result={};
  for(const [arenaId,entry] of Object.entries(raw)){
    if(!arenaId||arenaId.length>256||arenaId==='__proto__'||!isObject(entry))
      throw new TypeError('Positions de combat invalides : arène '+arenaId);
    const sides={};
    for(const [side,counts] of Object.entries(entry)){
      if(!SIDES.includes(side)||!isObject(counts))throw new RangeError('Camp de placement invalide : '+side);
      const kept={};
      for(const [key,places] of Object.entries(counts)){
        const count=Number(key);
        if(!Number.isInteger(count)||count<1||count>COMBAT_PLACEMENT_MAX_PER_SIDE_V1||
            !Array.isArray(places)||places.length!==count)
          throw new RangeError('Positions de combat invalides pour '+key+' combattants.');
        kept[String(count)]=Object.freeze(places.map(place=>{
          const x=place?.x,y=place?.y;
          if(![x,y].every(v=>Number.isFinite(v)&&v>=0&&v<=100))
            throw new RangeError('Position de combat : pourcentage de 0 à 100.');
          return Object.freeze({x,y});
        }));
      }
      if(Object.keys(kept).length)sides[side]=Object.freeze(kept);
    }
    if(Object.keys(sides).length)result[arenaId]=Object.freeze(sides);
  }
  return Object.keys(result).length?Object.freeze(result):null;
}
// One side of one arena for one head count; null removes it (back to automatic).
export function withCombatPlacementV1(map,{arenaId,side,count,places}){
  const next=structuredClone(normalizeCombatPlacementsV1(map)??{});
  const entry=Object.hasOwn(next,arenaId)?next[arenaId]:{};
  const counts=entry[side]??{};
  if(places===null)delete counts[String(count)];else counts[String(count)]=places;
  entry[side]=counts;next[arenaId]=entry;
  return normalizeCombatPlacementsV1(next);
}
export function combatPlacementForV1(map,{arenaId,side,count}){
  if(!map||!Object.hasOwn(map,arenaId))return null;
  return map[arenaId]?.[side]?.[String(count)]??null;
}
