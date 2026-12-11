import {normalizeArenaGroundAnchorsV1} from './arena-ground-anchors-v1.js';
import {createImageSourceManager} from './image-source-manager.js';
import {unpackArenaImagesZipV1,ARENA_ZIP_MAX_BYTES,ARENA_ZIP_MAX_IMAGES} from './arena-image-zip-v1.js';

export const ARENA_LIBRARY_DB_V1='gensrpg-combat-personal-arenas-v1';
export const ARENA_CATEGORIES_V1=Object.freeze(['natural','temple','personal']);
const STORE='arenas',MAX_IMAGE=8*1024*1024;
const hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
const categoryOf=value=>{if(!ARENA_CATEGORIES_V1.includes(value))throw Error('Catégorie d’arène invalide');return value;};
const labelOf=value=>{const s=String(value??'').trim();if(!s||s.length>160)throw Error('Nom d’arène invalide');return s;};
function checkMagic(bytes,type){
 const a=new Uint8Array(bytes),str=(start,len)=>String.fromCharCode(...a.subarray(start,start+len));
 return type==='image/png'?a.length>=24&&[137,80,78,71,13,10,26,10].every((v,i)=>a[i]===v):
  type==='image/jpeg'?a[0]===255&&a[1]===216&&a[2]===255:
  type==='image/webp'?str(0,4)==='RIFF'&&str(8,4)==='WEBP':false;
}
function checkedDimensions({width,height}){
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<320||height<180||
    width>4096||height>4096||width*height>12*1024*1024||width<=height)
  throw Error('Image paysage requise, 320×180 minimum, 4096 px et 12 mégapixels maximum.');
 return {width,height};
}
async function decodeImage(blob){
 const bitmap=await createImageBitmap(blob);
 try{return {width:bitmap.width,height:bitmap.height};}finally{bitmap.close();}
}
export async function preparePersonalArenaImagesV1(files,{category='personal',subtle=globalThis.crypto?.subtle,decode=decodeImage}={}){
 categoryOf(category);
 if(!subtle?.digest)throw Error('Vérification cryptographique indisponible.');
 const images=[];
 for(const file of Array.from(files??[])){
  if(!(file instanceof Blob)||!file.size||file.size>ARENA_ZIP_MAX_BYTES)throw Error('Fichier invalide ou trop volumineux.');
  if(/\.zip$/i.test(file.name??'')||file.type==='application/zip')images.push(...await unpackArenaImagesZipV1(file));
  else images.push(file);
  if(images.length>ARENA_ZIP_MAX_IMAGES||images.reduce((n,f)=>n+f.size,0)>ARENA_ZIP_MAX_BYTES)
   throw Error('Import limité à 64 images et 32 Mio par lot.');
 }
 if(!images.length)throw Error('Choisis au moins une image.');
 const manager=createImageSourceManager(),records=new Map();
 for(const file of images){
  manager.validateFile(file);
  if(file.size>MAX_IMAGE)throw Error('Image limitée à 8 Mio.');
  const bytes=await file.arrayBuffer();
  if(!checkMagic(bytes,file.type))throw Error('Le contenu ne correspond pas au format image annoncé.');
  const dimensions=checkedDimensions(await decode(file));
  const digest=hex(await subtle.digest('SHA-256',bytes));
  const id='user-arena:'+digest;
  if(!records.has(id))records.set(id,Object.freeze({id,sha256:digest,
   label:labelOf(String(file.name??'Arène').replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ')),
   category,...dimensions,mime:file.type,bytes:file.size,blob:new Blob([bytes],{type:file.type})}));
 }
 return Object.freeze([...records.values()]);
}
// This is the single local media owner. No URLs or image bytes in Web Storage.
export function createPersonalArenaStoreV1({indexedDBFactory=globalThis.indexedDB}={}){
 let opening;
 function open(){
  if(!indexedDBFactory?.open)return Promise.reject(Error('IndexedDB indisponible.'));
  if(opening)return opening;
  opening=new Promise((resolve,reject)=>{
   const request=indexedDBFactory.open(ARENA_LIBRARY_DB_V1,1);let blocked=false;
   request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains(STORE))request.result.createObjectStore(STORE,{keyPath:'id'});};
   request.onblocked=()=>{blocked=true;reject(Error('Bibliothèque bloquée dans un autre onglet.'));};
   request.onerror=()=>reject(request.error??Error('Ouverture impossible.'));
   request.onsuccess=()=>{const db=request.result;if(blocked){db.close();return;}
    db.onversionchange=()=>{db.close();opening=null;};resolve(db);};
  });
  opening.catch(()=>{opening=null;});return opening;
 }
 async function transaction(mode,command){
  const db=await open();
  return new Promise((resolve,reject)=>{
   const tx=db.transaction(STORE,mode);let value,failure;
   const fail=e=>{failure=e;try{tx.abort();}catch{reject(e);}};
   tx.oncomplete=()=>resolve(value);tx.onabort=()=>reject(failure??tx.error??Error('Import annulé.'));
   try{command(tx.objectStore(STORE),v=>{value=v;},fail);}catch(e){fail(e);}
  });
 }
 return Object.freeze({
  list(){return transaction('readonly',(store,done)=>{const r=store.getAll();r.onsuccess=()=>done(r.result);});},
  get(id){return transaction('readonly',(store,done)=>{const r=store.get(id);r.onsuccess=()=>done(r.result??null);});},
  addBatch(records){return transaction('readwrite',(store,done,fail)=>{
   let added=0,reused=0;
   function step(i){
    if(i===records.length){done({added,reused});return;}
    const record=records[i],get=store.get(record.id);
    get.onsuccess=()=>{try{
     if(get.result){
      if(get.result.sha256!==record.sha256||get.result.bytes!==record.bytes)throw Error('Conflit de média : aucun écrasement.');
      reused++;step(i+1);return;
     }
     const req=store.add(record);req.onsuccess=()=>{added++;step(i+1);};
    }catch(e){fail(e);}};
   }step(0);
  });},
  classify(id,{label,category,groundAnchors}){
   label=labelOf(label);category=categoryOf(category);
   const anchors=groundAnchors===undefined?undefined:normalizeArenaGroundAnchorsV1(groundAnchors);
   return transaction('readwrite',(store,done,fail)=>{
    const req=store.get(id);req.onsuccess=()=>{try{
     if(!req.result)throw Error('Arène introuvable.');
     const next={...req.result,label,category};
     if(anchors!==undefined){if(anchors)next.groundAnchors=anchors;else delete next.groundAnchors;}
     const put=store.put(next);put.onsuccess=()=>done(next);
    }catch(e){fail(e);}};
   });
  }
 });
}
export function createPersonalArenaLibraryV1({store=createPersonalArenaStoreV1(),subtle,decode}={}){
 return Object.freeze({
  list:()=>store.list(),get:id=>store.get(id),
  // Portable restore submits fully revalidated records in one atomic transaction.
  restorePrepared:records=>store.addBatch(records),
  classify:(id,metadata)=>store.classify(id,metadata),
  async importFiles(files,{category='personal'}={}){
   const records=await preparePersonalArenaImagesV1(files,{category,subtle,decode});
   return store.addBatch(records);
  }
 });
}
