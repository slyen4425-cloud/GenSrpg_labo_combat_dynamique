// Persistent owner of the creator's personal creature/skill images.
// One IndexedDB store on this device, shared by every universe: an image is
// identified by its role and SHA-256, never by a session URL. No image bytes
// or Blob URLs are written to Web Storage or to a universe database.
export const PERSONAL_VISUAL_LIBRARY_DB_V1='gensrpg-combat-personal-visuals-v1';
export const PERSONAL_VISUAL_MAX_BYTES_V1=16*1024*1024;
const STORE='visuals';
const ROLE=/^[a-z]{2,16}$/;
const ID=/^user-visual:([a-z]{2,16}):([a-f0-9]{64})$/;
const hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
const IDLE_TYPES=new Set(['image/gif','image/webp']);
const STILL_TYPES=new Set(['image/png','image/webp','image/jpeg']);

export function personalVisualIdV1(role,sha256){
 if(!ROLE.test(String(role)))throw RangeError('Rôle de visuel invalide');
 if(!/^[a-f0-9]{64}$/.test(String(sha256)))throw RangeError('Empreinte de visuel invalide');
 return 'user-visual:'+role+':'+sha256;
}
export function isPersonalVisualIdV1(id){return typeof id==='string'&&ID.test(id);}

function labelOf(value,fallback){
 const s=String(value??'').trim()||String(fallback??'').replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').trim();
 if(!s||s.length>160)throw Error('Nom du visuel invalide (1 à 160 caractères).');
 return s;
}
function checkMagic(bytes,type){
 const a=new Uint8Array(bytes),str=(start,len)=>String.fromCharCode(...a.subarray(start,start+len));
 return type==='image/png'?a.length>=24&&[137,80,78,71,13,10,26,10].every((v,i)=>a[i]===v):
  type==='image/jpeg'?a[0]===255&&a[1]===216&&a[2]===255:
  type==='image/webp'?str(0,4)==='RIFF'&&str(8,4)==='WEBP':
  type==='image/gif'?str(0,6)==='GIF87a'||str(0,6)==='GIF89a':false;
}

// Validation and identity only: no database, no URL.
export async function preparePersonalVisualV1({file,role,label}={},{subtle=globalThis.crypto?.subtle}={}){
 if(!ROLE.test(String(role)))throw RangeError('Rôle de visuel invalide');
 if(!(file instanceof Blob)||!file.size)throw Error('Choisis une image non vide.');
 if(file.size>PERSONAL_VISUAL_MAX_BYTES_V1)throw Error('Image limitée à 16 Mio.');
 const accepted=role==='idle'?IDLE_TYPES:STILL_TYPES;
 if(!accepted.has(file.type))
  throw Error(role==='idle'?'Idle animé : GIF ou WebP uniquement.':'Image PNG, WebP ou JPEG uniquement.');
 if(!subtle?.digest)throw Error('Vérification cryptographique indisponible.');
 const bytes=await file.arrayBuffer();
 if(!checkMagic(bytes,file.type))throw Error('Le contenu ne correspond pas au format image annoncé.');
 const sha256=hex(await subtle.digest('SHA-256',bytes));
 return Object.freeze({id:personalVisualIdV1(role,sha256),sha256,role,
  label:labelOf(label,file.name),mime:file.type,bytes:file.size,
  originalName:typeof file.name==='string'?file.name:'',
  blob:new Blob([bytes],{type:file.type})});
}

export function validPersonalVisualRecordV1(record){
 const m=ID.exec(record?.id??'');
 return Boolean(m&&m[1]===record.role&&m[2]===record.sha256&&
  typeof record.label==='string'&&record.label.trim()&&
  record.blob instanceof Blob&&record.blob.size===record.bytes&&record.blob.type===record.mime);
}

export function createPersonalVisualStoreV1({indexedDBFactory=globalThis.indexedDB}={}){
 let opening;
 function open(){
  if(!indexedDBFactory?.open)return Promise.reject(Error('Stockage du navigateur (IndexedDB) indisponible.'));
  if(opening)return opening;
  opening=new Promise((resolve,reject)=>{
   const request=indexedDBFactory.open(PERSONAL_VISUAL_LIBRARY_DB_V1,1);let blocked=false;
   request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains(STORE))request.result.createObjectStore(STORE,{keyPath:'id'});};
   request.onblocked=()=>{blocked=true;reject(Error('Bibliothèque d’images bloquée dans un autre onglet.'));};
   request.onerror=()=>reject(request.error??Error('Ouverture de la bibliothèque impossible.'));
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
   tx.oncomplete=()=>resolve(value);tx.onabort=()=>reject(failure??tx.error??Error('Enregistrement annulé.'));
   try{command(tx.objectStore(STORE),v=>{value=v;},fail);}catch(e){fail(e);}
  });
 }
 return Object.freeze({
  list(){return transaction('readonly',(store,done)=>{const r=store.getAll();r.onsuccess=()=>done(r.result);});},
  // Content-addressed: an identical image is reused, a conflicting one is refused.
  add(record){return transaction('readwrite',(store,done,fail)=>{
   const get=store.get(record.id);
   get.onsuccess=()=>{try{
    if(get.result){
     if(get.result.sha256!==record.sha256||get.result.bytes!==record.bytes)throw Error('Conflit d’image : aucun écrasement.');
     done({record:get.result,reused:true});return;
    }
    const req=store.add(record);req.onsuccess=()=>done({record,reused:false});
   }catch(e){fail(e);}};
  });}
 });
}

// Synchronous marker: a device that never saved a personal image does not
// open IndexedDB at editor start (no added startup latency for most authors).
export const PERSONAL_VISUAL_PRESENT_KEY_V1='gensrpg.combat.personal-visuals.present.v1';
function defaultHintStorage(){try{return globalThis.localStorage??null;}catch{return null;}}
export function createPersonalVisualLibraryV1({store=createPersonalVisualStoreV1(),subtle,
 requestPersistence=()=>globalThis.navigator?.storage?.persist?.(),
 hintStorage=defaultHintStorage()}={}){
 let persistenceAsked=false;
 const hinted=()=>{try{return !hintStorage||hintStorage.getItem(PERSONAL_VISUAL_PRESENT_KEY_V1)==='1';}catch{return true;}};
 const markPresent=()=>{try{hintStorage?.setItem(PERSONAL_VISUAL_PRESENT_KEY_V1,'1');}catch{}};
 return Object.freeze({
  async list(){
   if(!hinted())return Object.freeze([]);
   const rows=await store.list();
   // A damaged row is skipped, never deleted: other images stay usable.
   return Object.freeze((rows??[]).filter(validPersonalVisualRecordV1));
  },
  async importFile({file,role,label}){
   const record=await preparePersonalVisualV1({file,role,label},{subtle});
   const result=await store.add({...record,createdAt:new Date().toISOString()});
   markPresent();
   if(!persistenceAsked){
    persistenceAsked=true;
    // Ask the browser once to keep this device library; refusal is harmless.
    try{await requestPersistence();}catch{}
   }
   return result;
  }
 });
}
