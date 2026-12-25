import {withCombatPlacementV1,combatPlacementForV1} from '../contracts/combat-placements-v1.js';
import {combatCrowdFormationV1} from './combat-crowd-slots-v1.js?v=placements-20261223-summon-20261223-team-left-20261223-turns-20261223-rest-size-20261223-sons-20261223-sons2-20261223-golems-20261223-visuels-20261223-speciale-20261223-reglages-20261223-ephemus-20261224-canalisation-20261225';

// Where the automatic layout puts 1 or 2 fighters (mirrors demo.css); from 3 on
// the shared crowd formation is used.
const SMALL={
  'atb-side':{local:{1:[[22,50]],2:[[22,50],[9,40]]},enemy:{1:[[78,50]],2:[[78,50],[90,40]]}},
  realtime:{local:{1:[[28,62]],2:[[26,67],[66,64]]},enemy:{1:[[72,38]],2:[[74,36],[31,37]]}}
};
export function automaticCombatPlacesV1({style,side,count}){
  const small=(SMALL[style]??SMALL.realtime)[side][count];
  if(small)return small.map(([x,y])=>({x,y}));
  return combatCrowdFormationV1({count,side}).map(place=>({x:place.left,y:place.top}));
}
// Markers stay on screen and above the bottom skill bar.
export function clampCombatPlaceV1({x,y}){
  const bound=(value,min,max)=>Math.round(Math.max(min,Math.min(max,value))*10)/10;
  return {x:bound(x,4,96),y:bound(y,20,85)};
}
export function mountCaptureArenaPlacementEditorV1({root,getPlacements,setPlacements,getCombatStyle,getDefaultCount,getBackgroundUrl}){
  const panel=root.querySelector('[data-arena-placement]');
  if(!panel)return Object.freeze({refresh(){}});
  const stage=panel.querySelector('[data-placement-stage]');
  const countSelect=panel.querySelector('[data-placement-count]');
  const reset=panel.querySelector('[data-placement-reset]');
  const status=panel.querySelector('[data-placement-status]');
  const arenaSelect=root.querySelector('[data-test-arena]');
  const document=panel.ownerDocument;
  let chosenCount=null;
  const count=()=>chosenCount??getDefaultCount();
  const stored=side=>combatPlacementForV1(getPlacements(),{arenaId:arenaSelect.value,side,count:count()});
  const places=side=>stored(side)?.map(place=>({...place}))??
    automaticCombatPlacesV1({style:getCombatStyle(),side,count:count()});
  function store(side,value){
    setPlacements(withCombatPlacementV1(getPlacements(),{arenaId:arenaSelect.value,side,count:count(),places:value}));
  }
  function describe(){
    const authored=['local','enemy'].filter(side=>stored(side));
    status.textContent=authored.length
      ? 'Positions réglées à la main pour '+authored.map(s=>s==='local'?'ton camp':'le camp adverse').join(' et ')+
        '. Enregistre le catalogue pour les garder.'
      : 'Placement automatique.';
  }
  function marker(side,index,place){
    const node=document.createElement('button');
    node.type='button';node.className='arena-placement__marker';node.dataset.side=side;
    node.textContent=(side==='local'?'Toi ':'Adv. ')+(index+1);
    const put=value=>{node.style.left=value.x+'%';node.style.top=value.y+'%';};
    put(place);
    let moved=null;
    node.addEventListener('pointerdown',event=>{event.preventDefault();node.setPointerCapture?.(event.pointerId);moved=place;});
    node.addEventListener('pointermove',event=>{
      if(!moved)return;
      const box=stage.getBoundingClientRect();
      moved=clampCombatPlaceV1({x:(event.clientX-box.left)/box.width*100,y:(event.clientY-box.top)/box.height*100});
      put(moved);
    });
    const drop=()=>{
      if(!moved||moved===place){moved=null;return;}
      const next=places(side);next[index]=moved;place=moved;moved=null;
      store(side,next);describe();
    };
    node.addEventListener('pointerup',drop);node.addEventListener('pointercancel',drop);
    return node;
  }
  function refresh(){
    countSelect.value=String(count());
    if(!panel.open)return;
    const url=arenaSelect.value?getBackgroundUrl(arenaSelect.value):null;
    stage.style.backgroundImage=url?`url("${url}")`:'none';
    stage.replaceChildren(...['local','enemy'].flatMap(side=>places(side).map((place,index)=>marker(side,index,place))));
    describe();
  }
  panel.addEventListener('toggle',refresh);
  arenaSelect.addEventListener('change',refresh);
  countSelect.addEventListener('change',()=>{chosenCount=Number(countSelect.value);refresh();});
  reset.addEventListener('click',()=>{store('local',null);store('enemy',null);refresh();});
  refresh();
  return Object.freeze({refresh});
}
