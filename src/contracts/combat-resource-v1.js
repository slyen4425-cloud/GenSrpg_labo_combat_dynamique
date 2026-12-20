// Per-universe name of the combat resource spent by skills, stored in the
// Capture database metadata (metadata.combatResourceV1). The engine keeps its
// single « energy » pool: only the words and the icon shown to the player
// change (e.g. « Mana 🔮 » for a magic universe). Absent = Monster InvoC's
// historical « Énergie ⚡ ».
export const DEFAULT_COMBAT_RESOURCE_V1=Object.freeze({label:'Énergie',icon:'⚡'});
const FIELDS=new Set(['label','icon']);

export function normalizeCombatResourceV1(value){
  if(value===undefined||value===null)return DEFAULT_COMBAT_RESOURCE_V1;
  if(typeof value!=='object'||Array.isArray(value))
    throw new TypeError('Ressource de combat : objet attendu');
  for(const key of Object.keys(value))
    if(!FIELDS.has(key))throw new TypeError('Ressource de combat : champ inconnu '+key);
  const text=(raw,fallback,max,field)=>{
    if(raw===undefined||raw===null)return fallback;
    if(typeof raw!=='string')throw new TypeError('Ressource de combat : '+field+' doit être un texte');
    const trimmed=raw.trim();
    if(trimmed==='')return fallback;
    if([...trimmed].length>max)throw new RangeError('Ressource de combat : '+field+' trop long ('+max+' max)');
    return trimmed;
  };
  return Object.freeze({
    label:text(value.label,DEFAULT_COMBAT_RESOURCE_V1.label,24,'nom'),
    icon:text(value.icon,DEFAULT_COMBAT_RESOURCE_V1.icon,4,'icône')
  });
}

export function isDefaultCombatResourceV1(value){
  const resource=normalizeCombatResourceV1(value);
  return resource.label===DEFAULT_COMBAT_RESOURCE_V1.label&&
    resource.icon===DEFAULT_COMBAT_RESOURCE_V1.icon;
}

// Lower-case form for running text (« énergie insuffisante », « mana insuffisant »
// reads the same with the author's word).
export function combatResourceLowerV1(value){
  const {label}=normalizeCombatResourceV1(value);
  return label.charAt(0).toLocaleLowerCase('fr')+label.slice(1);
}

// « Pas assez d'énergie » / « Pas assez de mana » (French elision before a vowel).
export function combatResourceShortageV1(value){
  const lower=combatResourceLowerV1(value);
  return 'Pas assez '+(/^[aeiouyhàâäéèêëîïôöùûü]/i.test(lower)?"d'":'de ')+lower;
}
