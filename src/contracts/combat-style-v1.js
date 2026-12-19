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
export function combatTurnMsForStyleV1(style){
  return normalizeCombatStyleV1(style)==='atb-side'?ATB_TURN_MS_V1:null;
}
