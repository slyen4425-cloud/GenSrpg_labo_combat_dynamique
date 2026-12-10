import {normalizeArenaGroundAnchorsV1} from './arena-ground-anchors-v1.js';
import {createPersonalArenaLibraryV1,preparePersonalArenaImagesV1,ARENA_CATEGORIES_V1} from './personal-arena-library-v1.js';
export const ARENA_BACKUP_KIND_V1='gensrpg.personal-arena-media.v1';
export const ARENA_BACKUP_MAX_BYTES_V1=64*1024*1024;
const MAX_RECORDS=512,MAX_IMAGE=8*1024*1024;
export const isPersonalArenaIdV1=id=>typeof id==='string'&&/^user-arena:[a-f0-9]{64}$/.test(id);
function encode(bytes){let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s);}
function decode(s,size){
 if(typeof s!=='string'||s.length!==4*Math.ceil(size/3)||!/^[A-Za-z0-9+/]*={0,2}$/.test(s))throw Error('Encodage de l’arène invalide.');
 const b=Uint8Array.from(atob(s),x=>x.charCodeAt(0));
 if(b.length!==size||encode(b)!==s)throw Error('Taille de l’arène incohérente.');return b;
}
const sizeOf=r=>{if(!Number.isInteger(r?.bytes)||r.bytes<1||r.bytes>MAX_IMAGE)throw Error('Taille de média invalide.');return r.bytes;};
function metadata(r){
 if(!isPersonalArenaIdV1(r.id)||r.id!=='user-arena:'+r.sha256||
 !ARENA_CATEGORIES_V1.includes(r.category)||typeof r.label!=='string'||!r.label.trim()||r.label.trim()!==r.label||r.label.length>160)
 throw Error('Métadonnées d’arène invalides.');
 const groundAnchors=normalizeArenaGroundAnchorsV1(r.groundAnchors);
 return {id:r.id,sha256:r.sha256,label:r.label,category:r.category,mime:r.mime,width:r.width,height:r.height,bytes:sizeOf(r),...(groundAnchors?{groundAnchors}:{})};
}
export function createPersonalArenaBackupV1({library=createPersonalArenaLibraryV1(),subtle=globalThis.crypto?.subtle,decodeImage}={}){
 async function validate(meta,blob){
  const m=metadata(meta);
  if(blob.size!==m.bytes||blob.type!==m.mime)throw Error('Média incohérent : '+m.id);
  Object.defineProperty(blob,'name',{value:'arena'});
  const [record]=await preparePersonalArenaImagesV1([blob],{category:m.category,subtle,decode:decodeImage});
  for(const key of ['id','sha256','mime','width','height','bytes'])if(record[key]!==m[key])throw Error('Média non conforme : '+m.id);
  return Object.freeze({...record,label:m.label,...(m.groundAnchors?{groundAnchors:m.groundAnchors}:{})});
 }
 return Object.freeze({
  async export(ids){
   const rows=ids===undefined?await library.list():await Promise.all([...new Set(ids)].map(async id=>{
    if(!isPersonalArenaIdV1(id))throw Error('Identifiant d’arène personnelle invalide.');
    const row=await library.get(id);if(!row)throw Error('Arène personnelle manquante : '+id);return row;
   }));
   if(rows.length>MAX_RECORDS||rows.reduce((n,r)=>n+sizeOf(r),0)>ARENA_BACKUP_MAX_BYTES_V1)throw Error('Sauvegarde limitée à 64 Mio de médias.');
   const assets=[];
   for(const row of rows){
    const checked=await validate(row,row.blob.slice(0,row.blob.size,row.blob.type));
    assets.push({...metadata(checked),data:encode(new Uint8Array(await checked.blob.arrayBuffer()))});
   }
   return {kind:ARENA_BACKUP_KIND_V1,version:1,assets};
  },
  async restore(raw,{requiredIds}={}){
   if(raw?.kind!==ARENA_BACKUP_KIND_V1||raw.version!==1||!Array.isArray(raw.assets)||raw.assets.length>MAX_RECORDS)
    throw Error('Sauvegarde d’arènes invalide.');
   const ids=new Set(),records=[];let total=0;
   for(const entry of raw.assets){
    const m=metadata(entry);
    if(ids.has(m.id))throw Error('Arène dupliquée dans la sauvegarde.');
    ids.add(m.id);total+=m.bytes;if(total>ARENA_BACKUP_MAX_BYTES_V1)throw Error('Sauvegarde trop volumineuse.');
    records.push(await validate(m,new Blob([decode(entry.data,m.bytes)],{type:m.mime})));
   }
   if(requiredIds&&([...new Set(requiredIds)].some(id=>!ids.has(id))||ids.size!==new Set(requiredIds).size))
    throw Error('Les médias ne correspondent pas aux arènes référencées par le monde.');
   if(!records.length)return {added:0,reused:0};
   return library.restorePrepared(records);
  }
 });
}
