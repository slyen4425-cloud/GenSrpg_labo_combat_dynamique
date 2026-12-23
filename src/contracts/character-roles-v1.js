// Per-universe character roles. Every sheet is recruitable unless listed in
// metadata.nonRecruitableCreatureIdsV1 (absent = historical behaviour). A sheet
// that is not recruitable is never a starting companion and drops no fragment.
export function normalizeNonRecruitableIdsV1(value){
  if(value===undefined||value===null)return Object.freeze([]);
  if(!Array.isArray(value))throw new TypeError('nonRecruitableCreatureIdsV1 must be an array');
  for(const id of value)
    if(typeof id!=='string'||!id.trim())
      throw new TypeError('nonRecruitableCreatureIdsV1 entries must be sheet ids');
  return Object.freeze([...new Set(value)]);
}

// Characters that act on their own when they fight beside the player
// (metadata.aiAllyCreatureIdsV1). Absent = the player commands everyone.
export function normalizeAiAllyIdsV1(value){
  if(value===undefined||value===null)return Object.freeze([]);
  if(!Array.isArray(value)||value.some(id=>typeof id!=='string'||!id.trim()))
    throw new TypeError('aiAllyCreatureIdsV1 must be an array of sheet ids');
  return Object.freeze([...new Set(value)]);
}
