// ATB « avec pause » (style Final Fantasy IV à IX), réglage par univers.
// The native combat runtime only reads time through `now()`: this clock
// freezes that time while the player chooses an action. Energy, cooldowns,
// enemy AI and every in-flight action therefore wait too. No second engine.
export {COMBAT_STYLES_V1,normalizeCombatStyleV1} from '../../contracts/combat-style-v1.js';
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
export function createAtbDecisionGateV1({clock,onPrompt=()=>{},onResume=()=>{}}={}){
  if(!clock||typeof clock.pause!=='function'||typeof clock.resume!=='function')
    throw new TypeError('ATB pause clock required');
  let acknowledged=new Set(),prompting=false,disposed=false;
  function resume(reason){
    if(!prompting)return;
    prompting=false;clock.resume();onResume(reason);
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
      if(playerActing||actionInFlight){acknowledged=new Set([...acknowledged].filter(id=>now.has(id)));return;}
      const fresh=[...now].some(id=>!acknowledged.has(id));
      // A skill that became unavailable is forgotten, so it prompts again later.
      acknowledged=new Set([...acknowledged].filter(id=>now.has(id)));
      if(fresh&&now.size){prompting=true;clock.pause();onPrompt([...now]);}
    },
    wait(available=[]){acknowledged=new Set(available);resume('wait');},
    get prompting(){return prompting;},
    dispose(){if(prompting){prompting=false;clock.resume();}disposed=true;}
  });
}
