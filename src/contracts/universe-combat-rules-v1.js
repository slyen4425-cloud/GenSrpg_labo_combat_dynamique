// Combat rules of one universe (metadata.combatRulesV1). They apply in the
// game; the editor's « Combat de test » starts from them. Only the values the
// author changed are stored: an absent field keeps the historical game value.
import {captureCombatPaceToSkillSpeedV1} from './capture-battle-setup-editor-draft-v1.js';

export const UNIVERSE_COMBAT_RULES_DEFAULT_V1=Object.freeze({
 maxEnergy:10,initialEnergy:0,energyChargeAmount:1,energyChargeIntervalMs:2000,
 chargeTimeModifierPct:0,pace:1,recallSeconds:2,recallCooldownSeconds:45,
 dodgeEnabled:false,dodgeCharges:1,dodgeRechargeSeconds:30,dodgeActiveSeconds:0.25
});

const LIMITS=Object.freeze({
 maxEnergy:[0,100000],initialEnergy:[0,100000],energyChargeAmount:[0,100000],
 energyChargeIntervalMs:[0,3600000],chargeTimeModifierPct:[-95,1000],pace:[0.5,4],
 recallSeconds:[0,60],recallCooldownSeconds:[0,3600],dodgeCharges:[1,99],
 dodgeRechargeSeconds:[0,3600],dodgeActiveSeconds:[0.05,10]
});
const FIGHTER=Object.freeze(['maxEnergy','initialEnergy','energyChargeAmount',
 'energyChargeIntervalMs','chargeTimeModifierPct']);
const DODGE=Object.freeze(['dodgeEnabled','dodgeCharges','dodgeRechargeSeconds','dodgeActiveSeconds']);

// Empty, unreadable or out-of-range values are simply not authored.
export function normalizeUniverseCombatRulesV1(input){
 if(!input||typeof input!=='object'||Array.isArray(input))return null;
 const out={};
 for(const [key,[min,max]] of Object.entries(LIMITS)){
  const raw=input[key];
  if(raw===undefined||raw===null||raw==='')continue;
  const value=Number(raw);
  if(!Number.isFinite(value)||value<min||value>max)continue;
  out[key]=key==='dodgeCharges'?Math.trunc(value):value;
 }
 if(typeof input.dodgeEnabled==='boolean')out.dodgeEnabled=input.dodgeEnabled;
 return Object.keys(out).length?Object.freeze(out):null;
}

export function resolveUniverseCombatRulesV1(input){
 const merged={...UNIVERSE_COMBAT_RULES_DEFAULT_V1,...normalizeUniverseCombatRulesV1(input)};
 merged.initialEnergy=Math.min(merged.initialEnergy,merged.maxEnergy);
 return Object.freeze(merged);
}

// What an Adventure fight receives: fighter rules replacing the published
// defaults, and battle options. Nothing authored = nothing changes.
export function universeCombatOverrideV1(input){
 const rules=normalizeUniverseCombatRulesV1(input);
 if(rules===null)return null;
 const all=resolveUniverseCombatRulesV1(rules);
 const fighter={};
 for(const key of FIGHTER)if(rules[key]!==undefined)fighter[key]=all[key];
 if(rules.maxEnergy!==undefined)fighter.initialEnergy=all.initialEnergy;
 const options={};
 if(rules.pace!==undefined)options.skillSpeedMultiplier=captureCombatPaceToSkillSpeedV1(all.pace);
 if(rules.recallSeconds!==undefined)options.recallPreparationMs=Math.round(all.recallSeconds*1000);
 if(rules.recallCooldownSeconds!==undefined||DODGE.some(key=>rules[key]!==undefined))
  options.gameOptions=Object.freeze({
   recallCooldownMs:Math.round(all.recallCooldownSeconds*1000),
   dodge:Object.freeze({enabled:all.dodgeEnabled,maxCharges:all.dodgeCharges,
    rechargeMs:Math.round(all.dodgeRechargeSeconds*1000),
    activeWindowMs:Math.round(all.dodgeActiveSeconds*1000)})
  });
 return Object.freeze({fighter:Object.freeze(fighter),options:Object.freeze(options)});
}
