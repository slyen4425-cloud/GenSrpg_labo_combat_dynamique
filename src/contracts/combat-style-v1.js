// Per-universe combat style, stored in the Capture database metadata
// (metadata.combatStyleV1). « realtime » is the historical Monster InvoC
// combat; « atb-side » pauses time while the player chooses (FF style).
export const COMBAT_STYLES_V1=Object.freeze(['realtime','atb-side']);
export function normalizeCombatStyleV1(value){
  if(value===undefined||value===null)return 'realtime';
  if(!COMBAT_STYLES_V1.includes(value))throw new RangeError('Style de combat inconnu : '+String(value));
  return value;
}
