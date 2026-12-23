// Per-universe name of the combat resource spent by skills, stored in the
// Capture database metadata (metadata.combatResourceV1). The engine keeps its
// single « energy » pool: only the words and the icon shown to the player
// change (e.g. « Mana 🔮 » for a magic universe). Absent = Monster InvoC's
// historical « Énergie ⚡ ».
// startFull (21 December 2026, optional): every fighter of this universe
// enters combat with the resource at its maximum (Final Fantasy style),
// whatever the combat style (real time or ATB). Absent/false = each
// creature's own authored « énergie initiale » (historical behaviour).
// carryOver (23 December 2026, optional, exclusive with startFull): the
// player's team keeps what it had at the end of the previous combat (the host
// saves it and gives it back as `carriedEnergy`). Without a saved value
// (new game, rest, enemies, editor test) the fighter starts full.
export const DEFAULT_COMBAT_RESOURCE_V1=Object.freeze({label:'Énergie',icon:'⚡'});
const FIELDS=new Set(['label','icon','startFull','carryOver']);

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
  if(value.startFull!==undefined&&value.startFull!==null&&typeof value.startFull!=='boolean')
    throw new TypeError('Ressource de combat : startFull doit être vrai ou faux');
  if(value.carryOver!==undefined&&value.carryOver!==null&&typeof value.carryOver!=='boolean')
    throw new TypeError('Ressource de combat : carryOver doit être vrai ou faux');
  if(value.startFull===true&&value.carryOver===true)
    throw new RangeError('Ressource de combat : « rechargée » et « conservée » s’excluent');
  return Object.freeze({
    label:text(value.label,DEFAULT_COMBAT_RESOURCE_V1.label,24,'nom'),
    icon:text(value.icon,DEFAULT_COMBAT_RESOURCE_V1.icon,4,'icône'),
    // Written only when ticked: older universes keep their exact shape.
    ...(value.startFull===true?{startFull:true}:{}),
    ...(value.carryOver===true?{carryOver:true}:{})
  });
}

export function isDefaultCombatResourceV1(value){
  const resource=normalizeCombatResourceV1(value);
  return resource.label===DEFAULT_COMBAT_RESOURCE_V1.label&&
    resource.icon===DEFAULT_COMBAT_RESOURCE_V1.icon&&
    resource.startFull!==true&&resource.carryOver!==true;
}

// Stored shape: only what differs from the default, so a universe that only
// ticks « commencer au maximum » keeps the historical words and icon.
export function serializeCombatResourceV1(value){
  const resource=normalizeCombatResourceV1(value);
  if(isDefaultCombatResourceV1(resource))return undefined;
  return {label:resource.label,icon:resource.icon,...(resource.startFull?{startFull:true}:{}),
    ...(resource.carryOver?{carryOver:true}:{})};
}

// Energy a fighter (or a reserve creature) holds when the combat starts.
// One rule for every combat style: the universe setting wins over the
// creature's own initial energy, never above its (stat-adjusted) maximum.
export function combatStartEnergyV1(resourceInput,{initialEnergy=0,maxEnergy=0,carriedEnergy}={}){
  const resource=normalizeCombatResourceV1(resourceInput);
  const max=Math.max(0,Number(maxEnergy)||0);
  if(resource.startFull===true)return max;
  if(resource.carryOver===true)
    return Number.isFinite(carriedEnergy)?Math.min(max,Math.max(0,carriedEnergy)):max;
  return Math.min(max,Math.max(0,Number(initialEnergy)||0));
}

// Applies the start rule to fighter configs (array or id-keyed object).
// Returns the input untouched when the universe keeps creature values.
export function applyCombatResourceStartV1(resourceInput,configs){
  const resource=normalizeCombatResourceV1(resourceInput);
  if((resource.startFull!==true&&resource.carryOver!==true)||!configs)return configs;
  const full=config=>config&&typeof config==='object'&&Number.isFinite(Number(config.maxEnergy))
    ?{...config,initialEnergy:combatStartEnergyV1(resource,config)}:config;
  if(Array.isArray(configs))return Object.freeze(configs.map(full));
  return Object.freeze(Object.fromEntries(Object.entries(configs).map(([id,config])=>[id,full(config)])));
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
