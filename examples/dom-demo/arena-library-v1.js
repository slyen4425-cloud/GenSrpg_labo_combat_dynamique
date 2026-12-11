import {ARENA_GROUND_ANCHOR_VARS_V1} from '../../src/assets/arena-ground-anchors-v1.js';
import {createPersonalArenaLibraryV1,ARENA_CATEGORIES_V1} from '../../src/assets/personal-arena-library-v1.js';
import {demoPresentationAssets} from './demo-assets.js';
const $=id=>document.getElementById(id);
const library=createPersonalArenaLibraryV1(),urls=new Set();
const categories={natural:'Naturelles',temple:'Temples',personal:'Personnelles'};
function release(){for(const url of urls)URL.revokeObjectURL(url);urls.clear();}
function showPreview(url,label){const img=$('preview').querySelector('img');img.src=url;img.alt=label;$('preview').showModal();}
function tile(label,url){
 const node=document.createElement('article');node.className='tile';
 const image=document.createElement('img');image.src=url;image.alt=label;image.loading='lazy';
 const button=document.createElement('button');button.type='button';button.textContent='Aperçu';button.onclick=()=>showPreview(url,label);
 image.onclick=button.onclick;
 const title=document.createElement('div');title.textContent=label;node.append(image,title,button);return node;
}
async function render(){
 const records=await library.list();
 if($('preview').open)$('preview').close();
 release();
 for(const category of ARENA_CATEGORIES_V1)$(category).replaceChildren();
 for(const option of demoPresentationAssets.arenaOptions()){
  const url=demoPresentationAssets.presentationForArena(option.id)?.background?.url;
  if(url){const node=tile(option.label,url);const meta=document.createElement('small');meta.textContent=' · Officielle';node.append(meta);$(option.category??'natural').append(node);}
 }
 for(const record of records){
  const url=URL.createObjectURL(record.blob);urls.add(url);
  const node=tile(record.label,url),name=document.createElement('input'),select=document.createElement('select'),save=document.createElement('button');
  name.value=record.label;name.maxLength=160;name.setAttribute('aria-label','Nom de '+record.label);
  for(const category of ARENA_CATEGORIES_V1)select.add(new Option(categories[category],category));
  select.value=record.category;select.setAttribute('aria-label','Catégorie de '+record.label);
  const anchors=document.createElement('details'),summary=document.createElement('summary');summary.textContent='Position des créatures (%)';anchors.append(summary);
  const fields={};const titles={nearY:'Joueur 1v1',farY:'Adversaire 1v1',coopNearPrimaryY:'Joueur 2v2',coopNearSecondaryY:'Allié 2v2',coopFarPrimaryY:'Adversaire 1 (2v2)',coopFarSecondaryY:'Adversaire 2 (2v2)'};
  for(const key of Object.keys(ARENA_GROUND_ANCHOR_VARS_V1)){
   const label=document.createElement('label'),input=document.createElement('input');
   label.textContent=titles[key];input.type='number';input.min='0';input.max='100';input.step='0.5';input.placeholder='Par défaut';input.value=record.groundAnchors?.[key]??'';
   label.append(input);anchors.append(label);fields[key]=input;
  }
  save.textContent='Enregistrer';save.onclick=async()=>{save.disabled=true;try{
   const groundAnchors={};for(const [key,input] of Object.entries(fields)){if(input.value!==''){if(!input.checkValidity())throw Error('Ancrage : pourcentage de 0 à 100.');groundAnchors[key]=Number(input.value);}}
   await library.classify(record.id,{label:name.value,category:select.value,groundAnchors});await render();$('status').textContent='Classement enregistré.';
  }catch(e){$('status').textContent=e.message;save.disabled=false;}};
  node.append(name,select,anchors,save);$(record.category).append(node);
 }
 for(const category of ARENA_CATEGORIES_V1)$(category+'-count').textContent='('+$(category).children.length+')';
}
$('import').onclick=async()=>{
 const button=$('import');button.disabled=true;$('status').textContent='Vérification et import…';
 try{const result=await library.importFiles($('files').files,{category:$('category').value});
  $('files').value='';await render();$('status').textContent=result.added+' ajoutée(s), '+result.reused+' déjà présente(s).';
 }catch(e){$('status').textContent='Import non confirmé : '+e.message;}finally{button.disabled=false;}
};
window.addEventListener('pagehide',release);
render().catch(e=>{$('status').textContent=e.message;});
