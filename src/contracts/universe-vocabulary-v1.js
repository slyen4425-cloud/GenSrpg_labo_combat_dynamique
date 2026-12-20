// Per-universe composition and vocabulary, stored in the Capture database
// metadata (metadata.universeVocabularyV1) and edited in the creature editor
// (block « Vocabulaire et composition de cet univers »).
//
// composition:
//  - « creatures » : the hero leads a team of companions (Monster InvoC);
//  - « allies »    : same rules, the companions are called allies by default;
//  - « hero-only » : the player's hero fights alone, no starting companions.
// The words only change what the player reads; the engine keeps its single
// « creature » record. Absent = Monster InvoC's historical « Créature ».
export const UNIVERSE_COMPOSITIONS_V1=Object.freeze(['creatures','allies','hero-only']);

const DEFAULT_WORDS_V1=Object.freeze({
  creatures:Object.freeze({singular:'Créature',plural:'Créatures',feminine:true}),
  allies:Object.freeze({singular:'Allié',plural:'Alliés',feminine:false}),
  'hero-only':Object.freeze({singular:'Héros',plural:'Héros',feminine:false})
});
export const DEFAULT_UNIVERSE_VOCABULARY_V1=Object.freeze({
  composition:'creatures',...DEFAULT_WORDS_V1.creatures
});
const FIELDS=new Set(['composition','singular','plural','feminine']);

export function defaultUniverseWordsV1(composition){
  const words=DEFAULT_WORDS_V1[composition];
  if(!words)throw new RangeError('Composition d’univers inconnue : '+composition);
  return words;
}

// « Esprit » → « Esprits », kept within the 24-character limit.
function inferredPluralV1(singular){
  if(/[sxz]$/i.test(singular)||[...singular].length>=24)return singular;
  return singular+'s';
}

export function normalizeUniverseVocabularyV1(value){
  if(value===undefined||value===null)return DEFAULT_UNIVERSE_VOCABULARY_V1;
  if(typeof value!=='object'||Array.isArray(value))
    throw new TypeError('Vocabulaire d’univers : objet attendu');
  for(const key of Object.keys(value))
    if(!FIELDS.has(key))throw new TypeError('Vocabulaire d’univers : champ inconnu '+key);
  const composition=value.composition??'creatures';
  if(!UNIVERSE_COMPOSITIONS_V1.includes(composition))
    throw new RangeError('Composition d’univers inconnue : '+composition);
  const defaults=DEFAULT_WORDS_V1[composition];
  const text=(raw,fallback,field)=>{
    if(raw===undefined||raw===null)return fallback;
    if(typeof raw!=='string')throw new TypeError('Vocabulaire d’univers : '+field+' doit être un texte');
    const trimmed=raw.trim();
    if(trimmed==='')return fallback;
    if([...trimmed].length>24)throw new RangeError('Vocabulaire d’univers : '+field+' trop long (24 max)');
    return trimmed;
  };
  const singular=text(value.singular,defaults.singular,'singulier');
  // A custom singular without a plural gets a plain French « s ».
  const plural=text(value.plural,value.singular!==undefined&&String(value.singular).trim()!==''&&
    singular!==defaults.singular?inferredPluralV1(singular):defaults.plural,'pluriel');
  if(value.feminine!==undefined&&typeof value.feminine!=='boolean')
    throw new TypeError('Vocabulaire d’univers : féminin doit être vrai ou faux');
  return Object.freeze({composition,singular,plural,
    feminine:value.feminine??defaults.feminine});
}

export function isDefaultUniverseVocabularyV1(value){
  const v=normalizeUniverseVocabularyV1(value),d=DEFAULT_UNIVERSE_VOCABULARY_V1;
  return v.composition===d.composition&&v.singular===d.singular&&
    v.plural===d.plural&&v.feminine===d.feminine;
}

// Compact stored form: only what differs from the composition's defaults.
export function storedUniverseVocabularyV1(value){
  const v=normalizeUniverseVocabularyV1(value);
  if(isDefaultUniverseVocabularyV1(v))return undefined;
  const d=DEFAULT_WORDS_V1[v.composition];
  const compact={composition:v.composition,
    ...(v.singular!==d.singular?{singular:v.singular}:{}),
    ...(v.feminine!==d.feminine?{feminine:v.feminine}:{})};
  // Keep the plural whenever reloading without it would give another word.
  if(normalizeUniverseVocabularyV1(compact).plural!==v.plural)compact.plural=v.plural;
  return Object.freeze(compact);
}
