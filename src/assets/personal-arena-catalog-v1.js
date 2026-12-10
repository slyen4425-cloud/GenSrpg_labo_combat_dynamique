import {normalizeArenaGroundAnchorsV1} from './arena-ground-anchors-v1.js';
import {createPersonalArenaLibraryV1} from './personal-arena-library-v1.js';

const isPersonalId=id=>typeof id==='string'&&/^user-arena:[a-f0-9]{64}$/.test(id);
// One projection of the persistent Combat-owned library. No data URL in a
// WorldDocument or encounter; only the chosen asset gets a temporary Blob URL.
export function createPersonalArenaCatalogV1({
 library=createPersonalArenaLibraryV1(),
 createObjectURL=blob=>URL.createObjectURL(blob),
 revokeObjectURL=url=>URL.revokeObjectURL(url)
}={}){
 let records=new Map(),urls=new Map(),disposed=false,revision=0;
 function assertLive(){if(disposed)throw Error('Catalogue d’arènes fermé.');}
 async function refresh(){
  assertLive();const token=++revision;
  const rows=await library.list();
  if(disposed||token!==revision)return false;
  const next=new Map();
  for(const record of rows){
   if(!isPersonalId(record?.id)||record.id!=='user-arena:'+record.sha256||
      typeof record.label!=='string'||!(record.blob instanceof Blob)||
      record.blob.size!==record.bytes||record.blob.type!==record.mime)
     throw Error('Bibliothèque d’arènes illisible : médias conservés.');
   const groundAnchors=normalizeArenaGroundAnchorsV1(record.groundAnchors);
   next.set(record.id,{...record,groundAnchors});
  }
  records=next;return true;
 }
 function arenaOptions(){
  return Object.freeze([...records.values()].map(({id,label,category})=>Object.freeze({id,label,category,source:'personal'})));
 }
 function presentationForArena(id){
  assertLive();const record=records.get(id);if(!record)return null;
  let url=urls.get(id);
  if(!url){url=createObjectURL(record.blob);urls.set(id,url);}
  return Object.freeze({background:Object.freeze({assetId:id,url}),
    backgroundPosition:'center',backgroundSize:'cover',
    ...(record.groundAnchors?{groundAnchors:record.groundAnchors}:{})});
 }
 function dispose(){
  if(disposed)return;disposed=true;revision++;
  for(const url of urls.values())revokeObjectURL(url);
  urls.clear();records.clear();
 }
 return Object.freeze({refresh,arenaOptions,presentationForArena,dispose});
}
