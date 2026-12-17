// One selection rule for the editor and native combat. The old model-based
// association remains the default for records without a KO override.
export function isCreatureKoAssetV1(asset,view) {
  const r=asset?.resource;
  return Boolean(asset?.mediaType==="image" && asset.assetType==="sprite" &&
    asset.tags?.includes("creature") && asset.tags?.includes("ko") &&
    (!view || asset.tags.includes(view)) && asset.compatibility?.uses?.includes("combat") &&
    r?.format==="sprite-strip" && r.mime==="image/webp" && r.playbackMode==="hold-last" &&
    Number.isInteger(r.frameCount) && r.frameCount>=2 && Number.isFinite(r.frameMs) && r.frameMs>0 &&
    r.frameCount*r.frameMs<=30000);
}
export function resolveCreatureKoAssetV1(binding,view,assets) {
  const side=view==="player"?"back":"front";
  const slot=binding.visual?.ko?.[side];
  if(slot?.mode==="engine")return null;
  if(slot?.assetId) {
    const asset=assets.find(a=>a.id===slot.assetId);
    return isCreatureKoAssetV1(asset,view)?asset:null;
  }
  const modelId=binding.visual?.[side]?.assetId;
  const modelFile=assets.find(a=>a.id===modelId)?.resource?.file;
  if(typeof modelFile!=="string" || !/^capture\/creatures\/[a-z0-9-]+\/release-v[23]\/model-(player|opponent)\.webp$/.test(modelFile) ||
     !modelFile.endsWith("/model-"+view+".webp"))return null;
  const file=modelFile.replace("/model-"+view+".webp","/ko-"+view+"-strip.webp");
  const rows=assets.filter(a=>a.resource?.file===file && a.tags?.includes("ko") &&
    a.tags?.includes(view) && a.compatibility?.uses?.includes("combat"));
  if(rows.length>1)throw new RangeError("duplicate canonical KO: "+file);
  if(!rows.length)return null;
  if(!isCreatureKoAssetV1(rows[0],view))throw new RangeError("invalid canonical KO: "+file);
  return rows[0];
}
