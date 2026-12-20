import {releaseFX,fxTypes} from "../../data/release-fx-v1.js";
import {applySpriteVisual as playReleaseFX} from "../adapters/renderer/dom-skill-fx.js";
export function installReleaseFX(root, assets = releaseFX, resolveUrl = asset => asset.resource?.runtimeUrl){
  if(typeof document==='undefined'||!root.querySelectorAll)return;
  const make=(tag,label)=>{const a=document.createElement(tag);if(label)a.textContent=label;return a};
  function open(target){
    const d=make('dialog'),type=make('select'),search=make('input'),list=make('select'),screen=make('div'),note=make('p'),ok=make('button','Associer'),close=make('button','Fermer'),credit=make('a','VFX by vinish.dev · CC BY 4.0');
    credit.href='https://vinish.dev/free-vfx';credit.target='_blank';credit.rel='noopener';credit.style.color='#9edfff';
    d.style.cssText='max-width:94vw;max-height:92dvh;overflow:auto;background:#182234;color:white;border:1px solid #8794ab;border-radius:14px;padding:14px';
    const panel=make('div'),left=make('div'),right=make('div');
    panel.style.cssText='display:flex;flex-wrap:wrap;gap:12px;align-items:center';
    left.style.cssText='display:grid;gap:6px;min-width:0;flex:1 1 190px';
    right.style.textAlign='center';
    screen.style.cssText='width:min(40vh,192px);aspect-ratio:1;background:#080f1c;margin:auto;position:relative';
    search.type='search';search.placeholder='Rechercher par nom ou type';
    type.setAttribute('aria-label','Type');list.setAttribute('aria-label','Effet');list.size=6;
    for(const a of [type,search,list])a.style.cssText='width:100%;min-width:0;color:#142132;background:white;padding:6px';
    for(const a of [ok,close])a.type='button';
    fxTypes.forEach(t=>type.append(make('option',t)));
    const available = new Set(Array.from(target.options, o => o.value));
    const candidates = [...new Map(assets.filter(a => available.has(a.id)).map(a => [a.id,a])).values()];
    type.append(make('option','Autres'));
    const category = a => a.typeIndex ?? fxTypes.length;
    let serial=0,chosen,anim;
    function preview(){
      const token=++serial;
      anim?.cancel();screen.replaceChildren();ok.disabled=true;
      chosen=candidates.find(a=>a.id===list.value);
      if(!chosen){note.textContent='Aucun résultat';return}
      note.textContent='Chargement…';
      const img=new Image();
      img.onerror=()=>{if(token===serial)note.textContent='Image indisponible'};
      img.onload=()=>{
        if(token!==serial||!d.open)return;
        const resource=chosen.resource || {};
        const frames=Number(resource.frameCount)||1;
        const node=make('div');node.style.cssText='position:absolute;inset:0;width:100%;height:100%;background-repeat:no-repeat';
        screen.append(node);
        if(frames>1) anim=playReleaseFX(node,{...resource,frameCount:frames,url:img.src,assetId:chosen.id,playbackMode:'loop'},frames*(Number(resource.frameMs)||100)).frameAnimation;
        else Object.assign(node.style,{backgroundImage:`url(${JSON.stringify(img.src)})`,backgroundSize:'contain',backgroundPosition:'center'});
        note.textContent=(fxTypes[category(chosen)]||'Autres')+' · '+(chosen.resource.playbackMode==='loop'?'Boucle':'Lecture unique');
        ok.disabled=false;
      };
      const url=resolveUrl(chosen); if(url) img.src=url; else note.textContent='Image indisponible';
    }
    const clean=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    function filter(){
      const old=list.value||target.value;
      const matches=candidates.filter(a=>(!type.selectedIndex||category(a)===type.selectedIndex)&&clean((a.label||a.id)+' '+(fxTypes[category(a)]||'Autres')+' '+(a.tags||[]).join(' ')).includes(clean(search.value)));
      list.replaceChildren(...matches.map(a=>{const o=make('option',a.label||a.id);o.value=a.id;return o}));
      if(matches.length)list.value=matches.find(a=>a.id===old)?.id||matches[0].id;
      preview();
    }
    search.oninput=type.onchange=filter;list.onchange=preview;
    close.onclick=()=>d.close();
    ok.onclick=()=>{
      if(!chosen||!target.isConnected)return;
      if(!Array.from(target.options).some(o=>o.value===chosen.id))target.add(new Option(chosen.label||chosen.id,chosen.id));
      target.value=chosen.id;target.dispatchEvent(new Event('change',{bubbles:true}));d.close();
    };
    d.onclose=()=>{serial++;anim?.cancel();d.remove()};
    left.append(make('strong','Bibliothèque FX'),search,type,list,credit);
    right.append(screen,note,ok,close);panel.append(left,right);d.append(panel);document.body.append(d);d.showModal();filter();
  }
  for(const s of root.querySelectorAll('select[data-asset-role]')){
    if(!['cast','travel','impact','zone','status','dodge'].includes(s.dataset.assetRole)||!s.after||s.nextElementSibling?.hasAttribute('data-release-fx'))continue;
    const b=make('button','Bibliothèque FX');b.type='button';b.dataset.releaseFx='';b.onclick=()=>open(s);s.after(b);
  }
}
