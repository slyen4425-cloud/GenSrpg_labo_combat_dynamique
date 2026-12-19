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
