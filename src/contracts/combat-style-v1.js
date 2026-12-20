import {normalizeInitiativeV1} from './initiative-v1.js';
// Per-universe combat style, stored in the Capture database metadata
// (metadata.combatStyleV1). « realtime » is the historical Monster InvoC
// combat; « atb-side » pauses time while the player chooses (FF style).
export const COMBAT_STYLES_V1=Object.freeze(['realtime','atb-side']);
export function normalizeCombatStyleV1(value){
  if(value===undefined||value===null)return 'realtime';
  if(!COMBAT_STYLES_V1.includes(value))throw new RangeError('Style de combat inconnu : '+String(value));
  return value;
}
// « Tours cadencés »: in an « atb-side » universe one turn is this slice of
// combat time; durations authored in milliseconds read as whole turns.
export const ATB_TURN_MS_V1=2000;
export function combatTurnMsForStyleV1(style,initiativeConfig){
  return normalizeCombatStyleV1(style)==='atb-side'?(normalizeInitiativeV1(initiativeConfig)?.turnMs??ATB_TURN_MS_V1):null;
}
// Fighters on screen per side in adventure encounters (metadata.combatActiveSlotsV1).
// The rest of the team waits in reserve. Default: 1 in real time (Monster
// InvoC), 4 in « atb-side ».
export const COMBAT_ACTIVE_SLOTS_MAX_V1=7;
export function normalizeCombatActiveSlotsV1(value){
  if(value===undefined||value===null)return null;
  if(!Number.isInteger(value)||value<1||value>COMBAT_ACTIVE_SLOTS_MAX_V1)
    throw new RangeError('Combattants à l\'écran : entier de 1 à '+COMBAT_ACTIVE_SLOTS_MAX_V1);
  return value;
}
export function combatActiveSlotsForUniverseV1({style,activeSlots}={}){
  const authored=normalizeCombatActiveSlotsV1(activeSlots);
  if(authored!==null)return authored;
  return normalizeCombatStyleV1(style)==='atb-side'?4:1;
}
