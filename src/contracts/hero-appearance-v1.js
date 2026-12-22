// Map appearance of each playable hero (metadata.heroAppearancesV1): sheet id
// -> official Exploration hero model id. Absent = historical default. The
// models and their media stay owned by the Exploration catalog.
const MODEL_ID=/^hero\.official\.\d\d_[a-z_]+$/;
export function normalizeHeroAppearancesV1(value){
  if(value===undefined||value===null)return Object.freeze({});
  if(typeof value!=='object'||Array.isArray(value))throw new TypeError('heroAppearancesV1 must be an object');
  for(const [sheetId,modelId] of Object.entries(value))
    if(!sheetId.trim()||typeof modelId!=='string'||!MODEL_ID.test(modelId))
      throw new TypeError('heroAppearancesV1 entries map a sheet id to an official hero model');
  return Object.freeze({...value});
}
