// Optional V11 extension. Missing sides retain automatic canonical KO.
export function normalizeCreatureKoVisualV1(value) {
  if(!value || typeof value!=="object" || Array.isArray(value))throw new TypeError("visual.ko must be an object");
  const result={};
  for(const [side,slot] of Object.entries(value)){
    if(!["front","back"].includes(side) || !slot || typeof slot!=="object" || Array.isArray(slot))throw new TypeError("invalid KO side: "+side);
    for(const key of Object.keys(slot))if(!["mode","assetId","displayScale","frameSpeedMultiplier"].includes(key))throw new TypeError("unknown KO field: "+key);
    const mode=slot.mode??"auto";
    if(!["auto","engine","sprite"].includes(mode))throw new RangeError("invalid KO mode");
    const id=slot.assetId;
    if(mode==="sprite" && (typeof id!=="string" || !/^[A-Za-z0-9._-]+(?::[A-Za-z0-9._-]+)+$/.test(id)))throw new TypeError("KO requires stable asset ID");
    if(mode!=="sprite" && id!=null)throw new TypeError("KO asset requires sprite mode");
    const finite=(v,min,max)=>typeof v==="number"&&Number.isFinite(v)&&v>=min&&v<=max;
    if(slot.displayScale!=null&&!finite(slot.displayScale,.25,8))throw new RangeError("invalid KO scale");
    if(slot.frameSpeedMultiplier!=null&&!finite(slot.frameSpeedMultiplier,.25,4))throw new RangeError("invalid KO speed");
    result[side]=Object.freeze({mode,...(mode==="sprite"?{assetId:id}:{}),
      ...(slot.displayScale==null?{}:{displayScale:slot.displayScale}),
      ...(slot.frameSpeedMultiplier==null?{}:{frameSpeedMultiplier:slot.frameSpeedMultiplier})});
  }
  return Object.freeze(result);
}
