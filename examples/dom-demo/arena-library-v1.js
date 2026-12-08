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
  save.textContent='Enregistrer';save.onclick=async()=>{save.disabled=true;try{
   await library.classify(record.id,{label:name.value,category:select.value});await render();$('status').textContent='Classement enregistré.';
  }catch(e){$('status').textContent=e.message;save.disabled=false;}};
  node.append(name,select,save);$(record.category).append(node);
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
