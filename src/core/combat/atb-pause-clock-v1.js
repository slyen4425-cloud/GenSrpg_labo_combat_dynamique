// ATB « avec pause » (style Final Fantasy IV à IX), réglage par univers.
// The native combat runtime only reads time through `now()`: this clock
// freezes that time while the player chooses an action. Energy, cooldowns,
// enemy AI and every in-flight action therefore wait too. No second engine.
export {COMBAT_STYLES_V1,normalizeCombatStyleV1,ATB_TURN_MS_V1,combatTurnMsForStyleV1} from '../../contracts/combat-style-v1.js';
import {ATB_TURN_MS_V1} from '../../contracts/combat-style-v1.js';
const defaultNow=()=>globalThis.performance?.now?.()??Date.now();
export function createAtbPauseClockV1({now=defaultNow}={}){
  let pausedAt=null,offset=0;
  return Object.freeze({
    now:()=>(pausedAt??now())-offset,
    pause(){if(pausedAt===null)pausedAt=now();},
    resume(){if(pausedAt!==null){offset+=now()-pausedAt;pausedAt=null;}},
    get paused(){return pausedAt!==null;}
  });
}
// Decides WHEN to stop time: as soon as the player's fighter can use a skill
// it could not use at the previous decision (new energy, cooldown over…),
// but never while any action is still in flight, so animations stay in sync.
// « Attendre » acknowledges the current choices and lets time run again.
// « Tours cadencés » : one ATB turn is a fixed slice of combat time. Every
// duration authored in milliseconds (effects, cooldowns, ticks) is therefore
// read as a whole number of turns in an ATB universe.
export function atbTurnsFromMsV1(ms,turnMs=ATB_TURN_MS_V1){
  const value=Number(ms);
  if(!Number.isFinite(value)||value<=0)return 0;
  return Math.max(1,Math.round(value/turnMs));
}
export function formatAtbTurnsV1(ms,turnMs=ATB_TURN_MS_V1){
  const turns=atbTurnsFromMsV1(ms,turnMs);
  return turns+' '+(turns>1?'tours':'tour');
}
// Decides WHEN to stop time. Without turnMs (historical ATB): as soon as the
// player's fighter can use a skill it could not use at the previous decision.
// With turnMs (tours cadencés): exactly once per turn, i.e. when one turn of
// combat time has passed since the last decision. Never while any action is
// still in flight, so animations stay in sync. « Attendre » passes the turn.
export function createAtbDecisionGateV1({clock,turnMs=null,onPrompt=()=>{},onResume=()=>{}}={}){
  if(!clock||typeof clock.pause!=='function'||typeof clock.resume!=='function')
    throw new TypeError('ATB pause clock required');
  if(turnMs!==null&&!(Number.isFinite(turnMs)&&turnMs>0))throw new RangeError('ATB turnMs must be positive');
  const cadenced=turnMs!==null,clockNow=()=>typeof clock.now==='function'?clock.now():0;
  let acknowledged=new Set(),prompting=false,disposed=false,turn=0,nextTurnAt=-Infinity;
  function resume(reason){
    if(!prompting)return;
    prompting=false;
    if(cadenced)nextTurnAt=clockNow()+turnMs;
    clock.resume();onResume(reason);
  }
  function prompt(now){
    prompting=true;turn+=1;clock.pause();onPrompt([...now],turn);
  }
  return Object.freeze({
    // Called on every native clock tick with the CURRENT situation.
    observe({available=[],actionInFlight=false,playerActing=false,battleOver=false}={}){
      if(disposed)return;
      const now=new Set(available);
      if(battleOver){resume('end');return;}
      if(prompting){
        // The player started an action: the chosen action plays out.
        if(playerActing){acknowledged=now;resume('action');}
        // Nothing left to choose (KO, replacement…): time runs again.
        else if(!now.size){acknowledged=now;resume('none');}
        return;
      }
      if(cadenced){
        if(playerActing||actionInFlight||!now.size)return;
        if(clockNow()>=nextTurnAt)prompt(now);
        return;
      }
      if(playerActing||actionInFlight){acknowledged=new Set([...acknowledged].filter(id=>now.has(id)));return;}
      const fresh=[...now].some(id=>!acknowledged.has(id));
      // A skill that became unavailable is forgotten, so it prompts again later.
      acknowledged=new Set([...acknowledged].filter(id=>now.has(id)));
      if(fresh&&now.size)prompt(now);
    },
    wait(available=[]){acknowledged=new Set(available);resume('wait');},
    get prompting(){return prompting;},
    get turn(){return turn;},
    dispose(){if(prompting){prompting=false;clock.resume();}disposed=true;}
  });
}

// One readiness slot per fighter. Only simulation time advances gauges.
// human(id): local manual fighter (HUD). remote(id): fighter driven by another
// player (coop/PvP later): its turn waits for its command like a human's, but it
// never takes this device's HUD. Everything else is AI. snapshot()/restore()
// carry the gauges so a host can make one queue authoritative for every player.
export function createInitiativeQueueV1({ids,clock,policy,human,remote=()=>false}){
  let last=0,selected=null,waiting=null;
  const progress=new Map(), ready=new Map();
  function spend(id){
    if(!ready.delete(id))return;
    progress.set(id,0);
    if(id===selected){selected=null;clock.resume();}
    if(id===waiting){waiting=null;clock.resume();}
  }
  function tick(ms,alive,points,busy){
    const dt=Math.max(0,ms-last);last=ms;
    const next=[];
    for(const id of ids){
      if(!alive(id)){
        spend(id);progress.delete(id);continue;
      }
      const value=Number(points(id));
      const rate=(1+Math.min(300,Math.max(0,Number.isFinite(value)?value:0))/100)/policy.turnMs;
      const before=progress.get(id)??0;
      const remaining=(1-before)/rate;
      if(!ready.has(id)&&remaining<=dt+1e-7)ready.set(id,ms-dt+remaining);
      progress.set(id,Math.min(1,before+dt*rate));
      next.push({id,time:ready.get(id)??ms-dt+remaining});
    }
    next.sort((a,b)=>a.time-b.time);
    let ai=null;
    if(!busy && (selected||waiting) && policy.mode==="wait"){
      clock.pause();
    }else if(!busy || policy.mode==="active"){
      // Actif : un joueur prêt reçoit la main même pendant l'action d'un autre ;
      // l'IA attend toujours que la scène soit libre.
      for(const {id} of next){
        if(!ready.has(id))break;
        if(human(id)||remote(id)){
          if(human(id)){if(!selected)selected=id;}
          else if(!waiting)waiting=id;
          if(policy.mode==='wait'){clock.pause();break;}
        }else if(!busy){ai=id;break;}
      }
    }
    return {selected,ai,remote:waiting,order:next.map(x=>x.id)};
  }
  function snapshot(){
    return Object.freeze({last,selected,waiting,
      progress:Object.freeze(Object.fromEntries(progress)),ready:Object.freeze(Object.fromEntries(ready))});
  }
  function restore(state){
    last=Number(state?.last)||0;selected=state?.selected??null;waiting=state?.waiting??null;
    progress.clear();ready.clear();
    for(const [id,v] of Object.entries(state?.progress??{}))if(ids.includes(id))progress.set(id,Number(v)||0);
    for(const [id,v] of Object.entries(state?.ready??{}))if(ids.includes(id))ready.set(id,Number(v)||0);
  }
  return {tick,spend,snapshot,restore,get selected(){return selected},get remote(){return waiting},dispose(){clock.resume()}};
}
