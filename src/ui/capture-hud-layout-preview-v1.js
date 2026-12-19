import {normalizeCaptureHudLayoutV1,validateCaptureHudGeometryV1,isCaptureHudSkillRoleV1,captureHudPageRegionV1,resolveCaptureHudRoleBoxV1} from '../contracts/capture-hud-layout-v1.js';
import {mountCaptureHudSkillPagesV1} from './capture-hud-skill-pages-v1.js';
// Stable role selectors point to the ONE native HUD, never species IDs.
const selectors=Object.freeze({
 'local-status':'.squad-card--local-full',
 'opponent-status':'.squad-card--opponent',
 'opponent-secondary-status':'.squad-card--opponent-b',
 'ally-status':'.squad-card--command-ally',
 'energy':'.hud__energy',
 'opponent-reserves':'[data-combat-enemy-reserves]',
 'local-reserves':'[data-combat-team-menu]',
 'opponent-skills':'[data-combat-enemy-skills]',
 'command-dock':'.coop-command-stack',
 'dodge':'[data-combat-dodge]',
 'protected-status':'[data-combat-live-status]'
});
// Uniform content scale for a resized HUD region. 1 = historic behaviour.
// The smaller ratio keeps the native content inside the authored rectangle.
export const CAPTURE_HUD_CONTENT_SCALE_LIMITS_V1=Object.freeze({min:0.6,max:3});
// A foldable panel (<details>) changes height when opened: only its width
// drives the scale, so opening it never shrinks the text.
export function captureHudContentScaleV1({role,native,width,height,fluidHeight=false}){
 if(role==='command-dock'||isCaptureHudSkillRoleV1(role))return 1;
 if(!(native?.width>0&&native?.height>0&&width>0&&height>0))return 1;
 const {min,max}=CAPTURE_HUD_CONTENT_SCALE_LIMITS_V1;
 const ratio=fluidHeight?width/native.width:Math.min(width/native.width,height/native.height);
 const factor=Math.max(min,Math.min(max,ratio));
 return Math.abs(factor-1)<0.02?1:Math.round(factor*1000)/1000;
}
const desktopQuery='(min-width: 1100px) and (min-height: 650px) and (pointer: fine)';
export function mountCaptureHudLayoutPreviewV1({root,layout,onStatus=()=>{},authoring=false}){
 let normalized=normalizeCaptureHudLayoutV1(layout);
 const arena=root.querySelector('[data-combat-arena]'),win=root.ownerDocument.defaultView;
 if(!arena||!win){
  if(!authoring&&!Object.keys(normalized.profiles).length&&!normalized.groups)return Object.freeze({dispose(){}});
  throw new TypeError('Arène native requise');
 }
 const pages=mountCaptureHudSkillPagesV1({grid:arena.querySelector('[data-combat-skills]'),onChange:previous=>{
  if(frame){win.cancelAnimationFrame(frame);frame=0;}
  if(!apply(false,draftMode)&&!draftMode){const rejected=last;apply();if(previous&&pages.select(previous))apply();report(rejected);}
 }});
 let nodes={};
 const originals=new Map(),portraitOriginals=new Map(),boxOriginals=new Map();
 const styleKeys=['translate','scale','transform-origin','position','left','top','right','bottom','width','height','min-width','min-height','max-width','max-height','box-sizing','margin','aspect-ratio'];
 function syncNodes(){
  const next=Object.fromEntries(Object.entries(selectors).map(([key,selector])=>[key,arena.querySelector(selector)]).filter(([,node])=>node));
  for(const node of arena.querySelectorAll('[data-combat-hud-skill-role]')){
   const role=node.dataset.combatHudSkillRole;
   if(isCaptureHudSkillRoleV1(role)&&!Object.hasOwn(next,role))next[role]=node;
  }
  for(const node of originals.keys())if(!Object.values(next).includes(node)){resize?.unobserve(node);originals.delete(node);portraitOriginals.delete(node);boxOriginals.delete(node);}
  for(const node of Object.values(next))if(!originals.has(node)){
   if(node.matches('[data-combat-team-menu],[data-combat-enemy-reserves]'))portraitOriginals.set(node,node.getAttribute('data-hud-reserve-portraits'));
   boxOriginals.set(node,node.getAttribute('data-hud-box'));
   originals.set(node,styleKeys.flatMap(key=>[node.style.getPropertyValue(key),node.style.getPropertyPriority(key)]));
   resize?.observe(node);
  }
  nodes=next;
 }
 let frame=0,disposed=false,last='',draftMode=false;
 function restore(){
  for(const [node,v] of originals)for(const [i,key] of styleKeys.entries()){
   if(v[2*i])node.style.setProperty(key,v[2*i],v[2*i+1]);else node.style.removeProperty(key);
  }
  for(const [node,value] of boxOriginals){if(value===null)node.removeAttribute('data-hud-box');else node.setAttribute('data-hud-box',value);}
  for(const [node,value] of portraitOriginals){if(value===null)node.removeAttribute('data-hud-reserve-portraits');else node.setAttribute('data-hud-reserve-portraits',value);}
 }
 function report(message){if(message!==last){last=message;onStatus(message);}}
 const relative=(r,a)=>({left:r.left-a.left,top:r.top-a.top,right:r.right-a.left,bottom:r.bottom-a.top,width:r.width,height:r.height});
 // Chromium may expose nonzero rectangles for descendants of a closed
 // <details> (its content-visibility box). They are not visible HUD targets.
 // Only the native summary is part of the collapsed region.
 function visible(el){
  if(el.closest('[hidden],[data-hud-page-hidden]'))return false;
  for(let parent=el.closest('details:not([open])');parent;parent=parent.parentElement?.closest('details:not([open])')){
   if(el!==parent&&!parent.querySelector(':scope > summary')?.contains(el))return false;
  }
  const style=win.getComputedStyle(el);
  return style.display!=='none'&&style.visibility!=='hidden'&&el.getClientRects().length>0;
 }
 function measure(a,independent=[]){
  const result={};
  for(const [key,node] of Object.entries(nodes)){
   const r=node.getBoundingClientRect();if(!visible(node)||r.width<=0||r.height<=0)continue;
   const elements=[...(node.matches('button,summary,select')?[node]:[]),...node.querySelectorAll('button,summary,select')];
   const belongs=el=>!independent.some(role=>role!==key&&nodes[role]&&node.contains(nodes[role])&&nodes[role].contains(el));
   const targets=elements.filter(el=>belongs(el)&&visible(el)).map(el=>{
    const rect=el.getBoundingClientRect(),hit=(root.ownerDocument.elementsFromPoint?.(rect.x+rect.width/2,rect.y+rect.height/2)??[root.ownerDocument.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2)]).find(el=>el&&!el.closest('[data-hud-author-overlay],[data-hud-author-toolbar]'));
    return {...relative(rect,a),hit:!!hit&&(hit===el||el.contains(hit))};
   }).filter(r=>r.width>0&&r.height>0);
   const panels=[...node.querySelectorAll('details[open] > :not(summary)')].filter(el=>belongs(el)&&visible(el)).map(el=>relative(el.getBoundingClientRect(),a)).filter(r=>r.width>0&&r.height>0);
   const bounds=[relative(r,a),...targets,...panels];
   result[key]={left:Math.min(...bounds.map(b=>b.left)),top:Math.min(...bounds.map(b=>b.top)),
    right:Math.max(...bounds.map(b=>b.right)),bottom:Math.max(...bounds.map(b=>b.bottom)),targets,
    ...(key!=='command-dock'&&nodes['command-dock']?.contains(node)?{parentRole:'command-dock'}:{})};
  }
  return result;
 }
 function profileKey(){return (win.matchMedia(desktopQuery).matches?'desktop':'touch')+'-'+(arena.dataset.combatActiveCount==='2'?'2v2':'1v1');}
 function apply(allPages=false,keepInvalid=false){
  frame=0;if(disposed)return false;
  restore();syncNodes();
  const a=arena.getBoundingClientRect();if(a.width<=0||a.height<=0)return false;
  const desktop=win.matchMedia(desktopQuery).matches,profile=profileKey();
  const baseValues=normalized.profiles[profile]??{};
  const groups=normalized.groups?.[profile]??[];
  pages.sync(groups,baseValues['command-dock']?.grid??null);
  const options=pages.options();
  if(!options.length&&!Object.keys(baseValues).length){report('');return true;}
  // Compare the native dock against the projected page without treating
  // intentionally folded skills as lost actions. Each view is then checked
  // with its actual controls by the existing geometry owner.
  const topOnly=geometry=>Object.fromEntries(Object.entries(geometry)
   .filter(([role])=>!isCaptureHudSkillRoleV1(role)).map(([role,bounds])=>[role,{...bounds,targets:[]}]));
  let native=null;
  if(options.length){pages.suspend();native=topOnly(measure(a));pages.resume();}
  function applyCurrent(){
   restore();
   const values={...baseValues};
   const region=captureHudPageRegionV1(normalized,profile,pages.current());
   if(Object.keys(region).length)values['command-dock']=region;
   const independent=Object.entries(values).filter(([role,v])=>role!=='command-dock'&&v.box).map(([role])=>role);
   const baseline=measure(a,independent);
   let nativeError=null;
   if(native&&!values['command-dock']?.box&&!independent.length){
    const error=validateCaptureHudGeometryV1({baseline:native,proposed:topOnly(baseline),width:a.width,height:a.height,touch:!desktop});
    if(error)nativeError=error;
   }
   const ordered=Object.entries(values).sort(([a],[b])=>a==='command-dock'?-1:b==='command-dock'?1:0);
   for(const [role,value] of ordered){
    const node=nodes[role];if(!node||!baseline[role])continue;
    if(value.portraits)node.dataset.hudReservePortraits='true';
    let resolved;
    const nativeRect=node.getBoundingClientRect();
    try{resolved=resolveCaptureHudRoleBoxV1(value,nativeRect,a);}catch(error){return error.message+' : '+role;}
    if(resolved){
     const {x,y,w,h}=resolved;
     const targetW=a.width*w/1000,targetH=a.height*h/1000;
     // Status cards, reserves and the enemy skill list keep their native
     // layout and are scaled as a whole, so text, icons and HP bars grow
     // with the authored rectangle. The command dock and its skill cells
     // keep reflowing into the rectangle (grid/pages own their geometry).
     const factor=captureHudContentScaleV1({role,native:nativeRect,width:targetW,height:targetH,fluidHeight:node.matches('details')});
     // Existing nodes retain their DOM ownership/listeners, including roster
     // and skill controls. Convert arena coordinates to their actual offset parent.
     const styles={position:'absolute',right:'auto',bottom:'auto',
      width:targetW/factor+'px',height:targetH/factor+'px','min-width':'0','min-height':'0','max-width':'none','max-height':'none',
      'box-sizing':'border-box',translate:'none',scale:factor===1?'none':String(factor),
      'transform-origin':factor===1?'':'0 0',margin:'0','aspect-ratio':'auto'};
     for(const [key,val] of Object.entries(styles)){if(val==='')node.style.removeProperty(key);else node.style.setProperty(key,val);}
     const parent=node.offsetParent??arena,p=parent.getBoundingClientRect();
     node.style.setProperty('left',a.left+a.width*x/1000-p.left-(parent.clientLeft??0)+(parent.scrollLeft??0)+'px');
     node.style.setProperty('top',a.top+a.height*y/1000-p.top-(parent.clientTop??0)+(parent.scrollTop??0)+'px');
     node.dataset.hudBox=role;
    }
   }
   const dock=nodes['command-dock'],grid=arena.querySelector('[data-combat-skills]');
   // The grid has already been projected when baseline is measured. Enforce
   // the authored touch-width floor on every visible native or reserved cell,
   // not just empty cells, without changing the historical unedited layout.
   if(!desktop&&grid&&(values['command-dock']?.box||values['command-dock']?.grid||grid.hasAttribute('data-hud-grid-columns'))){
    const cells=[...grid.children].filter(cell=>(cell.matches('button,[data-hud-empty-skill]'))&&visible(cell));
    if(cells.some(cell=>cell.getBoundingClientRect().width<43))return 'Cases tactiles trop étroites';
   }
   if(values['command-dock']?.box&&dock&&grid){
    const box=dock.getBoundingClientRect(),content=grid.getBoundingClientRect();
    // Reject if the actual grid or its contents cannot fit the authored rectangle.
    if(content.left<box.left-1||content.right>box.right+1||content.top<box.top-1||content.bottom>box.bottom+1||
       grid.scrollHeight>grid.clientHeight+2||grid.scrollWidth>grid.clientWidth+2)return 'Agrandis le volet pour accueillir ses cases';
   }
   const nav=pages.navigation();
   if(nav){
    const r=nav.getBoundingClientRect();
    const hit=(root.ownerDocument.elementsFromPoint?.(r.x+r.width/2,r.y+r.height/2)??[root.ownerDocument.elementFromPoint(r.x+r.width/2,r.y+r.height/2)]).find(el=>el&&!el.closest('[data-hud-author-overlay],[data-hud-author-toolbar]'));
    if(!hit||!(hit===nav||nav.contains(hit))||r.left<a.left-1||r.right>a.right+1||r.top<a.top-1||r.bottom>a.bottom+1)
     return 'Sélecteur de volet inaccessible';
    if(!desktop&&(r.width<43||r.height<43))return 'Sélecteur de volet trop petit';
   }
   return nativeError??validateCaptureHudGeometryV1({baseline,proposed:measure(a,independent),width:a.width,height:a.height,touch:!desktop,authoredRegions:ordered.filter(([,value])=>value.box).map(([role])=>role)});
  }
  const selected=pages.current();
  let error=null;
  if(allPages)for(const option of options){pages.select(option.id);error=applyCurrent();if(error)break;}
  if(selected)pages.select(selected);
  if(!error)error=applyCurrent();
  if(error){
   if(keepInvalid){if(allPages)applyCurrent();report('Brouillon à corriger — '+error);}
   else{restore();pages.sync([],null);pages.suspend();report('Disposition non appliquée — '+error);}
   return false;
  }
  report('');return true;
 }
 function schedule(){if(!disposed&&!frame)frame=win.requestAnimationFrame(()=>apply(false,draftMode));}
 const resize=typeof win.ResizeObserver==='function'?new win.ResizeObserver(schedule):null;
 resize?.observe(arena);syncNodes();
 const mutations=typeof win.MutationObserver==='function'?new win.MutationObserver(records=>{
  if(records.some(record=>record.type==='childList'
    ?record.target.matches?.('[data-combat-skills]')&&[...record.addedNodes,...record.removedNodes].some(node=>node.tagName==='BUTTON')
    :record.oldValue!==record.target.getAttribute(record.attributeName)))schedule();
 }):null;
 mutations?.observe(arena,{subtree:true,childList:true,attributes:true,attributeOldValue:true,attributeFilter:['hidden','open','data-combat-active-count']});
 win.addEventListener('resize',schedule);schedule();
 return Object.freeze({
  profile:profileKey,
  lastError:()=>last,
  pageOptions:()=>pages.options(),
  currentPage:()=>pages.current(),
  showPage(id){
   const previous=pages.current();if(!pages.select(id))return false;
   if(draftMode){apply(false,true);return true;}
   if(apply())return true;
   const rejected=last;apply();if(previous&&pages.select(previous))apply();report(rejected);return false;
  },
  elements(){syncNodes();return {...nodes};},
  setDraft(value){
   if(!authoring)throw new Error('Brouillon hors mode auteur');
   normalized=normalizeCaptureHudLayoutV1(value);draftMode=true;
   if(frame){win.cancelAnimationFrame(frame);frame=0;}
   return apply(false,true);
  },
  set(value){
   const previous=normalized,previousPage=pages.current(),wasDraft=draftMode;
   normalized=normalizeCaptureHudLayoutV1(value);draftMode=false;
   if(frame){win.cancelAnimationFrame(frame);frame=0;}
   if(apply(true))return true;
   const rejected=last;normalized=previous;draftMode=wasDraft;apply(false,wasDraft);if(previousPage&&pages.select(previousPage))apply(false,wasDraft);report(rejected);return false;
  },
  dispose(){
  if(disposed)return;disposed=true;if(frame)win.cancelAnimationFrame(frame);
  resize?.disconnect();mutations?.disconnect();win.removeEventListener('resize',schedule);restore();pages.dispose();report('');
 }});
}
