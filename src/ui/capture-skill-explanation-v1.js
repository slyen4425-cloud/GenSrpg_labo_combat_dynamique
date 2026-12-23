import {normalizeSkillDefinition} from "../contracts/skill-definition.js";
import {projectCaptureDamageAgainstNeutralV1,projectCaptureSkillDescriptionDamageV1} from "./capture-owned-combat-preview-v1.js";

// Player-facing projection of the one authoritative SkillDefinition.
// No manually maintained descriptions; no engine timings or ranges.
// Nested effects are interpreted recursively, with no gameplay simulation.
const elNames=Object.freeze({fire:"Feu",water:"Eau",earth:"Terre",air:"Air",electric:"Électricité",
  light:"Lumière",shadow:"Ombre",poison:"Poison",nature:"Nature",steel:"Acier",acier:"Acier",
  ice:"Glace",spirit:"Esprit",physical:"Physique"});
const statNames=Object.freeze({speed:"la vitesse",defense:"la défense",attack:"l'attaque",
  hp:"les PV",health:"les PV",initiative:"l'initiative",agility:"l'agilité",
  force:"la force",endurance:"l'endurance",intelligence:"l'intelligence",
  spirit:"l'esprit",energy:"l'énergie"});
const scopes=Object.freeze({self:"la créature",target:"la cible",
  all_enemies:"tous les ennemis",all_allies:"tous les alliés",
  all_except_self:"toutes les autres créatures",
  all_enemy_reserves:"les ennemis en réserve",all_ally_reserves:"les alliés en réserve",
  all_active:"toutes les créatures sur le terrain"});
const events=Object.freeze({damage_dealt:"inflige des dégâts",damage_taken:"subit des dégâts",
  movement:"se déplace",evaded:"esquive une attaque",
  offensive_skill_start:"utilise une compétence offensive"});
const num=n=>String(Math.round(Number(n)*100)/100).replace(".",",");
const element=k=>elNames[k]??k??"";
const elementOf=k=>/^[aeéèêiouy]/i.test(element(k))?"d'"+element(k):"de "+element(k);
const stat=k=>statNames[k]??(elNames[k]?"l\'affinité "+elNames[k]:(k?"la caractéristique "+String(k).replace(/_/g," "):"la caractéristique"));
// ATB « tours cadencés »: while a description is built for an ATB universe,
// every duration reads as whole turns (one turn = durationTurnMs).
let durationTurnMs=null;
const turnsOf=ms=>Math.max(1,Math.round(ms/durationTurnMs));
const duration=ms=>{
  if(durationTurnMs){const t=turnsOf(ms);return t+" "+(t>1?"tours":"tour");}
  const n=ms/1000;return num(n)+" "+(n===1?"seconde":"secondes");
};
function withTurnUnit(turnMs,build){
  if(!(Number(turnMs)>0))return build();
  const previous=durationTurnMs;durationTurnMs=Number(turnMs);
  try{return build();}finally{durationTurnMs=previous;}
}
const lowerSentence=x=>x.replace(/^[A-Z]/,c=>c.toLowerCase()).replace(/\.$/,"").replace(/k\.o\b/gi,"K.O.");
const frequency=ms=>durationTurnMs?(turnsOf(ms)===1?"à chaque tour":"tous les "+duration(ms)):
  ms===1000?"chaque seconde":"toutes les "+duration(ms);
const words=(arr)=>arr.length<=1?(arr[0]??""):arr.length===2?
  arr.join(" et "):arr.slice(0,-1).join(", ")+" et "+arr[arr.length-1];
const subject=key=>scopes[key]??"la cible";
const actor=key=>key==="self"?"la créature":subject(key);
const onTarget=key=>key==="self"?"":key==="target"?" à la cible":
  key==="all_enemies"?" à tous les ennemis":key==="all_allies"?" à tous les alliés":
  key==="all_enemy_reserves"?" aux ennemis en réserve":
  key==="all_ally_reserves"?" aux alliés en réserve":" à "+subject(key);
const forTarget=key=>key==="self"?"":key==="target"?" chez la cible":" chez "+subject(key);
const period=s=>s.durationModel==="permanent"?"de façon permanente":
  s.durationModel==="owner_action_end"?"jusqu'à la fin de sa prochaine action":
  s.durationMs!=null?"pendant "+duration(s.durationMs):
  s.durationActions!=null?"pendant "+num(s.durationActions)+" actions":"";
const finish=s=>s? s.replace(/\s+/g," ").trim().replace(/[. ]*$/,"")+".":"";
const plus=(value)=>value>=0?"Augmente":"Réduit";
const modifier=(noun,value,unit)=>{
  const v=Number(value);
  if(v===0)return null;
  return {positive:v>0,text:noun+" de "+num(Math.abs(v))+" "+unit};
};
function simpleChange(s){
  if(s.kind==="stat_modifier"){
    const unit=s.modifierMode==="percent"?"%":"point"+(Math.abs(s.deltaPoints)===1?"":"s");
    return modifier(stat(s.statId),(s.modifierMode==="percent"?s.percent:s.deltaPoints),unit);
  }
  if(s.kind==="outgoing_damage_modifier")return modifier("les dégâts infligés",s.modifierPct,"%");
  if(s.kind==="incoming_effect_modifier")return modifier(s.affectedPolarity==="beneficial"?"les soins reçus":s.affectedPolarity==="both"?"les dégâts et soins reçus":"les dégâts reçus",s.modifierPct,"%");
  if(s.kind==="incoming_damage_channel_modifier")return modifier("les dégâts "+elementOf(s.channel)+" reçus",s.modifierPct,"%");
  if(s.kind==="energy_regen_modifier")return modifier("la régénération d'énergie",s.modifierPct,"%");
  if(s.kind==="skill_cooldown_rate_modifier")return modifier("la vitesse de recharge des compétences",s.modifierPct,"%");
  if(s.kind==="approach_time_modifier")return modifier(s.appliesTo==="projectile"?"le temps de trajet de ses projectiles":
    s.appliesTo==="all"?"le temps d'approche et de trajet de ses projectiles":"le temps d'approche",s.modifierPct,"%");
  return null;
}
function groupChangeSentence(effects,indices){
  const first=effects[indices[0]],st=first.status,scope=first.targetScope;
  const pos=[],neg=[];
  for(const i of indices){
    const x=effects[i].status,m=simpleChange(x);
    if(!m)continue;
    // Reducing approach time is beneficial, but remains a reduction.
    (m.positive?pos:neg).push(m.text+
      (x.activationCondition==="moving"?" lors des déplacements":""));
  }
  // Changes of approach time use the stored sign, not invented movement speed.
  const parts=[];
  if(pos.length)parts.push("Augmente "+words(pos));
  if(neg.length)parts.push((parts.length?"mais réduit ":"Réduit ")+words(neg));
  return finish(parts.join(", ")+forTarget(scope)+" "+period(st));
}
function durationKey(s){
  return [s.durationModel,s.durationMs??"",s.durationActions??""].join(":");
}
function statusStory(s){
  const end=period(s);
  const tick=s.tickIntervalMs?frequency(s.tickIntervalMs):"à chaque fin d'action";
  let line;
  switch(s.kind){
    case "damage_over_time":line="Inflige "+num(s.amount)+" dégâts "+elementOf(s.channel)+" "+tick;break;
    case "heal_over_time":line="Rend "+num(s.amount)+" PV "+tick;break;
    case "heal_inversion":line="Transforme "+num(s.percent)+" % des soins reçus en dégâts (la part restante soigne)";break;
    case "shield":line="Accorde un bouclier de "+num(s.amount)+" points";break;
    case "damage_reflection": {
      const types=s.incomingKinds?.length && s.incomingKinds.length<7
        ? " après une attaque "+words(s.incomingKinds.map(kind=>kind==="contact"?"au corps à corps":
            kind==="beam"?"par rayon":kind==="projectile"?"par projectile":kind))
        : " après une attaque reçue";
      const clauses=[];
      if(s.percent>0)clauses.push("Renvoie "+num(s.percent)+" % des dégâts reçus"+types);
      if(s.contactDamage>0)clauses.push("Riposte : inflige "+num(s.contactDamage)+
        " dégâts fixes à l'attaquant"+types+
        (s.consumeOnContact?" (une seule fois)":""));
      line=clauses.join(" ; ")||"Ne renvoie aucun dégât";
      break;
    }
    case "projectile_mirror":line="Renvoie les projectiles reçus";break;
    case "auto_dodge":line="Esquive automatiquement les attaques";break;
    case "immunity":line=s.intangible?"Devient immatérielle et résiste aux dégâts et aux états négatifs":
      "Devient immunisée contre "+words((s.domains??[]).map(x=>x==="damage"?"les dégâts":"les états négatifs"));break;
    case "immobilize":line="Immobilise la cible";break;
    case "roster_lock":line="Interdit le rappel et l’échange de la cible sans empêcher ses attaques ; verrou non destructible";break;
    case "silence":line="Empêche la cible d'utiliser certaines capacités";break;
    case "stun":line="Étourdit la cible";break;
    case "taunt":line="Provoque la cible";break;
    case "stack_counter":line="Accumule des charges"+(s.maxStacks>1?" (maximum "+num(s.maxStacks)+")":"");break;
    case "decoy":line="Crée un leurre ciblable ; si ce leurre est touché, il disparaît et inflige "+
      num(s.retaliationDamage)+" dégâts "+elementOf(s.channel)+" à l'attaquant";break;
    case "triggered_buff":line="Déclenche un effet sous certaines conditions";break;
    default:{
      const change=simpleChange(s);
      if(change)return [finish((change.positive?"Augmente ":"Réduit ")+change.text+" "+end)];
      line="Applique un effet (« "+(s.label??s.kind)+" »)";
    }
  }
  if(s.kind==="triggered_buff"){
    const trigger=s.onEvent??s.onDamageDealt;
    const evt=s.onEvent?.event??"damage_dealt";
    return [finish("Pendant "+duration(s.durationMs)+", quand la créature "+
      (events[evt]??"agit")+", "+
      descriptions(trigger.effects).map(x=>lowerSentence(x)).join(" et "))];
  }
  const result=[finish(line+" "+end)];
  if(s.periodic){
    const p=s.periodic;
    result.push(finish(frequency(p.intervalMs).replace(/^t/,"T").replace(/^c/,"C")+", "+
      (p.kind==="damage"?"inflige "+num(p.amount)+" dégâts "+elementOf(p.channel):
        p.kind==="life_steal"?"inflige "+num(p.amount)+" dégâts "+elementOf(p.channel)+
          " par charge et rend "+num(p.percent)+" % des PV réellement retirés au lanceur":
        "rend "+num(p.amount)+" PV")));
  }
  if(s.onEvent||s.onDamageDealt){
    const t=s.onEvent??s.onDamageDealt;
    const when=s.onEvent?.event??"damage_dealt";
    result.push(finish("Quand la créature "+(events[when]??"agit")+", "+
      descriptions(t.effects).map(x=>lowerSentence(x)).join(" et ")));
  }
  if(s.onStackThreshold){
    const t=s.onStackThreshold;
    result.push(finish("À "+num(t.count)+" charges, "+
      descriptions(t.effects).map(x=>lowerSentence(x)).join(" et ")+
      (t.consume==="reset"?", puis les charges sont remises à zéro":"")));
  }
  if(s.onStackAdded?.effects?.length){
    result.push(finish("À chaque charge gagnée, "+
      descriptions(s.onStackAdded.effects).map(x=>lowerSentence(x)).join(" et ")));
  }
  return result;
}
function statusSentence(effect){
  if(effect.status.kind==="triggered_buff" &&
     effect.status.onEvent?.event==="offensive_skill_start"){
    const status=effect.status;
    const effects=descriptions(status.onEvent.effects).map(lowerSentence).join(" et ");
    return [finish("Marque "+(effect.targetScope==="target"?"la cible":"la créature")+
      " pendant "+duration(status.durationMs)+
      " : à sa prochaine compétence offensive, "+effects+
      (status.onEvent.consume?" puis la marque disparaît":""))];
  }
  const result=statusStory(effect.status);
  const movingTick=effect.status.activationCondition==="moving" &&
    ["damage_over_time","heal_over_time"].includes(effect.status.kind);
  // A conditional tick is not a continuous damage/healing promise.
  if(movingTick && effect.targetScope==="target")
    return result.map((line,i)=>i===0?finish(line.replace(/\.$/,"")+" uniquement si la cible se déplace"):line);
  if(movingTick)
    result[0]=finish(result[0].replace(/\.$/,"")+" uniquement pendant les déplacements de la créature affectée");
  if(effect.targetScope==="self") {
    // The caster is the recipient. Harmful periodic effects must never
    // read like attacks on the selected enemy, regardless of the skill form.
    const verb=effect.status.kind==="damage_over_time"?"Inflige ":
      effect.status.kind==="heal_over_time"?"Rend ":null;
    const replacement=effect.status.kind==="damage_over_time"?
      "La créature qui utilise cette capacité subit ":
      "La créature qui utilise cette capacité récupère ";
    return verb?result.map((line,i)=>i===0?line.replace(verb,replacement):line):result;
  }
  if(effect.status.kind==="triggered_buff")return result;
  // Present targets only when they differ from the default self-effect.
  return result.map((line,i)=>i===0?
    (effect.targetScope==="target" && ["immobilize","silence","stun","taunt"].includes(effect.status.kind)
      ? line
      : line.replace(/\.$/,"")+" "+(effect.targetScope==="target"?"sur la cible":"sur "+subject(effect.targetScope))+".")
    :line);
}
// The skill editor and the Bestiary share this status projection; neither
// owns a parallel translation of durations, target scopes or periodic ticks.
export function describeCaptureStatusEffectV1(effect,{turnMs=null}={}) {
  return withTurnUnit(turnMs,()=>Object.freeze(statusSentence(effect)));
}
function penetrates(e){
  const clauses=[];
  if(e.ignoreResistancePct>0)clauses.push(e.ignoreResistancePct===100?
    "ignore la résistance":"ignore "+num(e.ignoreResistancePct)+" % de la résistance");
  if(e.ignoreDamageReductionPct>0)clauses.push(e.ignoreDamageReductionPct===100?
    "ignore la réduction des dégâts":"ignore "+num(e.ignoreDamageReductionPct)+" % de la réduction des dégâts");
  return clauses;
}
// Turn a nested effect into the infinitive required by a conditional sentence.
// Unrecognized text remains explicitly framed as an effect, not an invented rule.
function infinitiveClause(line){
  const s=lowerSentence(line);
  const verbs={inflige:"infliger",rend:"rendre",augmente:"augmenter",
    réduit:"réduire",étourdit:"étourdir",immobilise:"immobiliser",
    retire:"retirer",récupère:"récupérer",applique:"appliquer",
    empêche:"empêcher",transforme:"transformer",supprime:"supprimer",
    invoque:"invoquer",crée:"créer",force:"forcer",accorde:"accorder",
    provoque:"provoquer",renvoie:"renvoyer",esquive:"esquiver",
    devient:"devenir",bloque:"bloquer",met:"mettre",accumule:"accumuler"};
  const match=s.match(/^([^ ]+) (.*)$/);
  return match && Object.hasOwn(verbs,match[1])?
    verbs[match[1]]+" "+match[2]:
    "déclencher l'effet suivant : "+s;
}
function effectSentence(e,{perCharge=false,markerNames={}}={}){
  switch(e.kind){
    case "damage":return [finish((e.targetScope==="self"?
      "La créature qui utilise cette capacité subit ":"Inflige ")+num(e.amount)+" dégâts"+
      (e.channel?" "+elementOf(e.channel):"")+
      (perCharge?" par charge consommée":"")+
      onTarget(e.targetScope)+(penetrates(e).length?" et "+words(penetrates(e)):""))];
    case "heal":return [finish("Rend "+num(e.amount)+" PV"+(perCharge?" par charge consommée":"")+onTarget(e.targetScope))];
    case "energy_restore":return [finish("Rend "+num(e.amount)+" points d'énergie"+(perCharge?" par charge consommée":"")+onTarget(e.targetScope))];
    case "energy_drain":return [finish("Retire "+num(e.amount)+" points d'énergie"+(perCharge?" par charge consommée":"")+onTarget(e.targetScope))];
    case "life_steal":return [finish("Récupère "+num(e.percent)+" % des dégâts infligés sous forme de PV"+
      (e.maxHeal!=null?" (maximum "+num(e.maxHeal)+" PV)":""))];
    case "knockout":return [finish("Met "+subject(e.targetScope)+" K.O.")];
    case "summon_entity":if(e.entityKind==="creature")return [finish("Invoque "+e.count+" créature"+(e.count>1?"s":"")+
      " « "+(e.label??e.creatureId)+" » qui combat"+(e.count>1?"ent":"")+" à vos côtés, dirigée"+(e.count>1?"s":"")+" par l'IA, "+
      (e.durationMs?"pendant "+num(e.durationMs/1000)+" secondes":"jusqu'au K.O."))];
      return [finish("Invoque une barrière destructible protégeant "+
      (e.targetScope==="self"?"la créature":"sa cible")+
      " : "+num(e.hpPerStatPoint)+" PV par point de la statistique "+
      (e.statId==="glace"?"Glace":e.statId)+
      " du lanceur au moment de l'invocation. Intercepte : "+
      words(e.interceptKinds.map(k=>k==="contact"?"contact":k==="beam"?"rayons":"projectiles"))+
      " ; la frappe s'arrête au mur même si celui-ci est détruit.")];
    case "ally_reserve_relay":return [finish("Choisit un allié de sa propre réserve, même K.O., lui rend jusqu’à "+
      num(e.healAmount)+" PV sans dépasser ses PV maximum, augmente tous ses dégâts infligés de "+
      num(e.outgoingDamagePct)+" % pendant "+duration(e.durationMs)+
      " et le fait entrer en combat à la place du lanceur, dans le respect des verrous et délais de rappel")];
    case "force_reserve_switch":return [
      "Force la créature ennemie choisie dans sa réserve à entrer en combat à la place de la créature adverse active, si l'attaque touche."
    ];
    case "apply_status":return statusSentence(e);
    case "cleanse":return [finish(e.slowOnly===true?
      "Supprime uniquement les ralentissements"+onTarget(e.targetScope):e.statusTags.length===0?
      (e.targetScope==="target"?"Supprime tous les effets et marqueurs négatifs de la cible":
        e.targetScope==="self"?"Supprime tous les effets et marqueurs négatifs de la créature":
        "Supprime tous les effets et marqueurs négatifs"+onTarget(e.targetScope)):
      "Supprime les effets négatifs sélectionnés"+onTarget(e.targetScope))];
    case "dispel":return [finish("Retire les bonus"+onTarget(e.targetScope))];
    case "apply_marker":{
      const m=e.marker;
      const lines=[finish("Ajoute "+num(e.charges)+" charge"+(e.charges>1?"s":"")+" de "+m.name+
        onTarget(e.targetScope)+(m.maxStacks>1?" (maximum "+num(m.maxStacks)+")":"")+
        (m.permanent?" sans limite de durée":m.durationMs?" pendant "+duration(m.durationMs):""))];
      if(m.periodic){
        const p=m.periodic;
        lines.push(finish(frequency(p.intervalMs).replace(/^t/,"T").replace(/^c/,"C")+", ce marqueur "+
          (p.kind==="damage"?"inflige "+num(p.amount)+" dégâts "+elementOf(p.channel):
            p.kind==="life_steal"?"inflige "+num(p.amount)+" dégâts "+elementOf(p.channel)+
              " par charge et rend "+num(p.percent)+" % des PV réellement retirés au lanceur":
            "soigne "+num(p.amount)+" PV")));
      }
      if(m.onStackThreshold){
        const t=m.onStackThreshold;
        lines.push(finish("À "+num(t.count)+" charges, "+
          descriptions(t.effects).map(x=>lowerSentence(x)).join(" et ")+
          (t.consume==="reset"?", puis les charges sont remises à zéro":"")));
      }
      if(m.onStackAdded?.effects?.length){
        lines.push(finish("À chaque charge ajoutée, "+
          descriptions(m.onStackAdded.effects).map(x=>lowerSentence(x)).join(" et ")));
      }
      return lines;
    }
    case "consume_marker":{
      // Bestiary and editor use the same reader-friendly conditional wording.
      // This changes descriptions only: the marker contract and runtime remain authoritative.
      const name=markerNames[e.markerId]??(e.markerId==="*"?"marqueur":
        e.markerId.replace(/[_-]+/g," "));
      const plural=!["self","target"].includes(e.targetScope);
      const holder=e.targetScope==="self"?"la créature":
        e.targetScope==="target"?"la cible":"les créatures concernées";
      const minimum=e.minimum>1?"au moins "+num(e.minimum)+" charges":
        "au moins une charge";
      const available=e.count==="all"?(plural?"toutes leurs charges":"toutes ses charges"):
        (e.count>e.minimum?"jusqu'à ":"")+num(e.count)+" charge"+(e.count===1?"":"s");
      const outcomes=descriptions(e.effects,{perCharge:e.perCharge===true,markerNames})
        .map(infinitiveClause);
      const consequence=outcomes.length?" pour "+words(outcomes):
        " pour déclencher l'effet associé";
      return [finish("Si "+holder+(plural?" possèdent ":" possède ")+minimum+" de "+name+
        ", "+(plural?"elles":"elle")+" consomme"+(plural?"nt":"")+" "+available+consequence)];
    }
    case "scheduled_effect":return [finish("Après "+duration(e.trigger.delayMs)+", "+
      descriptions(e.effects).map(x=>lowerSentence(x)).join(" et "))];
    case "persistent_zone":return groupZones([e]);
    default:return [finish("Effet non encore décrit : "+e.kind)];
  }
}
function zoneClause(zone){
  const e=zone.tickEffect;
  const status=e.kind==="apply_status"?e.status:null;
  const change=status?simpleChange(status):null;
  if(change)return (change.positive?"augmentent ":"réduisent ")+change.text;
  if(e.kind==="damage")return "infligent "+num(e.amount)+" dégâts"+
    (e.channel?" "+elementOf(e.channel):"")+
    (zone.damageTrigger==="entry_only"?" à l'entrée dans la zone":
      zone.damageTrigger==="entry_and_tick"?" à l'entrée puis "+frequency(zone.tickIntervalMs):
      " "+frequency(zone.tickIntervalMs));
  if(status?.kind==="heal_inversion")return "convertissent "+num(status.percent)+" % des soins reçus en dégâts";
  if(status?.kind==="heal_over_time")return "rendent "+num(status.amount)+" PV "+
    (status.tickIntervalMs?frequency(status.tickIntervalMs):"après chaque action");
  if(status?.kind==="damage_over_time")return "infligent "+num(status.amount)+" dégâts"+
    (status.channel?" de "+element(status.channel):"")+" "+
    (status.tickIntervalMs?frequency(status.tickIntervalMs):"après chaque action");
  if(status?.kind==="shield")return "accordent un bouclier de "+num(status.amount)+" points";
  if(status?.kind==="auto_dodge")return "permettent d'esquiver automatiquement";
  return null;
}
function groupZones(zones){
  const first=zones[0], many=zones.length>1;
  const clauses=zones.map(zoneClause);
  if(clauses.some(x=>x===null)){
    return zones.map(z=>finish("Crée une zone "+onTarget(z.targetScope)+
      " pendant "+duration(z.durationMs)+" : "+
      effectSentence(z.tickEffect).map(x=>x.replace(/\.$/,"")).join(" puis ")));
  }
  const target=first.targetScope==="self"?"autour de la créature":
    first.targetScope==="all_allies"?"pour tous les alliés":
    first.targetScope==="all_enemies"?"contre tous les ennemis":
    "sur "+subject(first.targetScope);
  // The individual clauses use plural verbs for grouped zones. A single
  // authored zone requires singular agreement without changing any effect.
  const singular=Object.freeze({
    augmentent:"augmente",réduisent:"réduit",infligent:"inflige",rendent:"rend",
    convertissent:"convertit",accordent:"accorde",permettent:"permet"
  });
  const toSingular=clause=>clause.replace(
    /^(augmentent|réduisent|infligent|rendent|convertissent|accordent|permettent)\b/,
    verb=>singular[verb]);
  // A skill that leaves three identical native areas must NEVER print the
  // same damage clause three times. Keep the zone COUNT and per-zone damage
  // visible, even when those effects share duration, channel and trigger.
  const identical=many && clauses.every(clause=>clause===clauses[0]);
  if(identical){
    const indexedTrail=zones.every(z=>
      Number.isInteger(z.trailIndex) && z.trailCount===zones.length);
    if(indexedTrail && first.tickEffect.kind==="damage" &&
        first.damageTrigger==="entry_only"){
      const channel=first.tickEffect.channel??"fire";
      return [finish("Laisse "+num(zones.length)+" traînées de "+element(channel)+
        " au sol, espacées uniformément sur son passage pendant "+
        duration(first.durationMs)+". Chaque zone traversée inflige "+
        num(first.tickEffect.amount)+" dégâts "+elementOf(channel)+
        " une fois par entrée")];
    }
    return [finish("Crée "+num(zones.length)+" zones "+target+
      " pendant "+duration(first.durationMs)+". Chaque zone "+
      toSingular(clauses[0])+
      (first.statusBehavior==="while_inside"?", tant que les créatures s'y trouvent":"")+
      (first.persistAfterRecall?" ; elles restent actives après un rappel":""))];
  }
  const displayClauses=many?clauses:clauses.map(toSingular);
  let text="Crée "+(many?"des zones qui ":"une zone qui ")+words(displayClauses)+
    " "+target+" pendant "+duration(first.durationMs);
  if(first.statusBehavior==="while_inside")text+=", tant que les créatures s'y trouvent";
  if(first.statusBehavior==="on_enter")text+=", dès leur entrée dans la zone";
  if(first.persistAfterRecall)text+=" ; "+(many?"elles restent actives":"elle reste active")+
    " après un rappel";
  return [finish(text)];
}
function descriptions(effects,{perCharge=false,markerNames={}}={}){
  const list=effects??[], used=new Set(),out=[];
  for(let i=0;i<list.length;i++){
    if(used.has(i))continue;
    const e=list[i];
    if(e.kind==="heal" && list[i+1]?.kind==="cleanse" &&
       list[i+1].targetScope===e.targetScope && list[i+1].statusTags?.length===0 &&
       list[i+1].slowOnly!==true &&
       !used.has(i+1)){
      // One gameplay sentence, but never misrepresent a tag-filtered cleanse
      // or an effect that targets a different recipient.
      used.add(i+1);
      const subject=e.targetScope==="target"?"à la cible":onTarget(e.targetScope);
      const clause=e.targetScope==="target"?
        "et supprime tous ses effets et marqueurs négatifs":
        "et supprime tous les effets et marqueurs négatifs"+onTarget(e.targetScope);
      out.push(finish("Rend "+num(e.amount)+" PV"+(perCharge?" par charge consommée":"")+" "+subject+" "+clause));
    }else if(e.kind==="persistent_zone"){
      const same=[];
      for(let j=i;j<list.length;j++){
        const x=list[j];
        if(x.kind==="persistent_zone" && x.targetScope===e.targetScope &&
           x.durationMs===e.durationMs && x.statusBehavior===e.statusBehavior &&
           Boolean(x.persistAfterRecall)===Boolean(e.persistAfterRecall) &&
           (x.tickEffect?.kind!=="damage" || x.damageTrigger===e.damageTrigger)){
          same.push(j);used.add(j);
        }
      }
      out.push(...groupZones(same.map(j=>list[j])));
    }else if(e.kind==="apply_marker"){
      // A single marker applied both on the field and to reserves is one
      // gameplay effect with two recipient groups, not two repetitions.
      const reserve=e.targetScope==="all_enemies"?"all_enemy_reserves":
        e.targetScope==="all_allies"?"all_ally_reserves":null;
      let reserveIndex=-1;
      if(reserve!==null){
        reserveIndex=list.findIndex((x,j)=>j>i&&!used.has(j)&&
          x.kind==="apply_marker"&&x.targetScope===reserve&&
          x.charges===e.charges&&JSON.stringify(x.marker)===JSON.stringify(e.marker));
      }
      const lines=effectSentence(e,{markerNames});
      if(reserveIndex>=0){
        used.add(reserveIndex);
        lines[0]=lines[0].replace(/\.$/,"")+
          (reserve==="all_enemy_reserves"?", y compris ceux en réserve.":", y compris ceux en réserve.");
      }
      out.push(...lines);
    }else if(e.kind==="apply_status" && !e.condition && e.status?.kind==="decoy"){
      const same=[];
      for(let j=i;j<list.length;j++){
        const y=list[j];
        if(y.kind==="apply_status" && !y.condition && y.status?.kind==="decoy" &&
           y.targetScope===e.targetScope && durationKey(y.status)===durationKey(e.status) &&
           y.status.retaliationDamage===e.status.retaliationDamage &&
           y.status.channel===e.status.channel){
          same.push(j);used.add(j);
        }
      }
      out.push(finish("Crée "+num(same.length)+" leurre"+(same.length>1?"s":"")+
        " spectral"+(same.length>1?"s":"")+" ciblable"+(same.length>1?"s":"")+
        " pendant "+duration(e.status.durationMs)+
        ". Chaque leurre touché disparaît et inflige "+num(e.status.retaliationDamage)+
        " dégâts "+elementOf(e.status.channel)+" à l'assaillant. Si la véritable créature est touchée, tous ses leurres disparaissent immédiatement"));
    }else if(e.kind==="apply_status" && !e.condition && simpleChange(e.status)){
      const same=[];
      for(let j=i;j<list.length;j++){
        const y=list[j];
        if(y.kind==="apply_status" && simpleChange(y.status) &&
           y.targetScope===e.targetScope && durationKey(y.status)===durationKey(e.status)){
          same.push(j);used.add(j);
        }
      }
      out.push(groupChangeSentence(list,same));
    }else{
      const lines=effectSentence(e,{perCharge,markerNames});
      if(e.condition?.type==="marker"){
        const name=markerNames[e.condition.value]??e.condition.value.replace(/[_-]+/g," ");
        const premise="Si la cible "+(e.condition.invert?"ne ":"")+
          "possède "+(e.condition.minimum===1?"au moins une charge":"au moins "+num(e.condition.minimum)+" charges")+
          " de "+name+", ";
        out.push(...lines.map(line=>finish(premise+lowerSentence(line))));
      }else out.push(...lines);
    }
  }
  return out.filter(Boolean);
}
function conditions(d){
  const dict={
    combat_elapsed_ms:v=>"au moins "+duration(v)+" écoulées depuis le début du combat",
    damage_dealt:v=>"avoir infligé "+num(v)+" dégâts",
    damage_taken:v=>"avoir subi "+num(v)+" dégâts",
    hp_at_or_below_pct:v=>"être à "+num(v)+" % de PV ou moins",
    allies_defeated:v=>"avoir perdu "+num(v)+" alliés",
    enemies_defeated:v=>"avoir vaincu "+num(v)+" ennemis",
    kills_by_self:v=>"avoir mis "+num(v)+" ennemis K.O."
  };
  const clauses=d.activationRequirements.conditions.map(x=>dict[x.type]?.(x.threshold)??"remplir la condition « "+x.type+" »");
  if(clauses.length===0&&!d.markerCost)return [];
  const notes=[];
  if(clauses.length)notes.push(finish("Pour l'utiliser, il faut "+clauses.join(
    d.activationRequirements.mode==="any"?" ou ":" et ")));
  if(d.markerCost)notes.push(finish("Consomme "+num(d.markerCost.count)+" charges de "+
    d.markerCost.markerId+" "+(d.markerCost.source==="target"?"sur la cible":"sur la créature")));
  return notes;
}
// Exceptional reach only: the standard surface target is never a tooltip
// by itself. The explicit list is owned by SkillDefinition/Combat Rules;
// intangible immunity penetration is a separate, orthogonal flag.
function exceptionalReachSentence(d){
  const configured=Array.isArray(d.hitPresenceStates);
  const flight=configured && d.hitPresenceStates.includes("airborne");
  const underground=configured && d.hitPresenceStates.includes("underground");
  const intangible=d.hitsIntangible===true;
  if(!flight && !underground && !intangible)return null;

  const uncommon=[
    ...(flight?["en vol"]:[]),
    ...(underground?["sous terre"]:[])
  ];
  const surfaceAllowed=!configured || d.hitPresenceStates.includes("surface");
  if(uncommon.length===0) {
    return "Peut aussi toucher les créatures immatérielles.";
  }
  const targets=words(uncommon);
  if(surfaceAllowed) {
    return "Peut aussi toucher les créatures "+targets+
      (intangible?", même immatérielles.":".");
  }
  // Some authored attacks deliberately omit surface from hitPresenceStates;
  // avoid falsely claiming that they can also hit ordinary ground targets.
  return "Peut toucher les créatures "+targets+
    (intangible?", même immatérielles":"")+", mais pas celles au sol.";
}
function specialRules(d,ownedFighter=null){
  const list=[];
  const exceptionalReach=exceptionalReachSentence(d);
  if(exceptionalReach)list.push(exceptionalReach);
  // Dodgeability describes a hostile attack only; a wall or heal is not
  // an attack, even when its SkillDefinition explicitly marks false.
  if(d.dodgeable===false && d.category==="offensive" &&
     d.targetRelations.includes("enemy") && d.form!=="self")
    list.push("Cette attaque ne peut pas être esquivée.");
  if(d.reaction.reflectForms.length)list.push(finish("Renvoie les attaques "+
    words(d.reaction.reflectForms)));
  if(d.reaction.blockForms.length)list.push(finish("Bloque les attaques "+
    words(d.reaction.blockForms)));
  if(d.reaction.immuneElements.length)list.push(finish("Protège contre "+
    words(d.reaction.immuneElements.map(element))));
  if(d.reaction.evadeForms.length)list.push(finish("Esquive les attaques "+
    words(d.reaction.evadeForms)));
  if(d.reaction.counterForms.length)list.push(finish("Contre les attaques "+
    words(d.reaction.counterForms)));
  if(d.evasion?.incomingForms?.length)list.push(finish("Permet d'esquiver "+
    words(d.evasion.incomingForms)));
  if(d.evasionSiphon){
    const rule=d.evasionSiphon;
    list.push(finish("Inflige "+num(rule.baseDamage)+" + "+num(rule.perMaxChargeDamage)+
      (ownedFighter?" dégâts de base ":" dégâts ")+elementOf(d.element)+" par charge d'esquive MAXIMALE de la cible, "+
      "même si ses charges sont épuisées"));
    if(ownedFighter)list.push(finish("Avec les statistiques actuelles : "+num(projectCaptureDamageAgainstNeutralV1(ownedFighter,rule.baseDamage,d.element))+" dégâts sans charge maximale adverse ; le total dépend de sa capacité d'esquive"));
    list.push(finish("Vole jusqu'à "+num(rule.stealCharges)+
      " charge d'esquive encore disponible, sans dépasser le maximum du lanceur"));
  }
  if(d.echoCopy){
    list.push(finish("Mémorise la dernière compétence compatible réellement reçue par le lanceur. "+
      "Son nom, son icône, son cast et ses autres visuels deviennent ceux de la compétence reçue, "+
      "jusqu'à son utilisation unique. Ses dégâts deviennent des dégâts "+elementOf(d.element)+
      ". Les ultimes, le vol, la téléportation et les mécanismes non reproductibles sont exclus"));
    list.push(finish("Puissance des dégâts et soins copiés : "+num(d.echoCopy.powerPct)+
      " % de l'effet d'origine. Les malus et autres effets secondaires sont également reproduits avec leurs durées et intensités d'origine"));
  }
  if(d.stampede){
    const rule=d.stampede;
    list.push(finish("Charge en groupe de "+num(rule.cloneCount)+" chevaux pendant "+
      num(rule.passes)+" passages de "+duration(rule.passDurationMs)+
      ". Chaque adversaire réellement touché subit "+num(d.effect.damage)+
      " dégâts "+elementOf(d.element)+" par passage ; les copies sont visuelles"));
  }
  return list;
}
export function describeCaptureSkillV1(input,{turnMs=null,...options}={}) {
  return withTurnUnit(turnMs,()=>describeCaptureSkillInSecondsV1(input,options));
}
function describeCaptureSkillInSecondsV1(input,{markerNames={},ownedFighter=null}={}) {
  const original=normalizeSkillDefinition(input);
  const owned=ownedFighter?projectCaptureSkillDescriptionDamageV1(original,ownedFighter):null;
  const d=owned?.definition??original;
  const adjusted=amount=>ownedFighter?projectCaptureDamageAgainstNeutralV1(ownedFighter,amount,d.element):amount;
  const phrases=[];
  if(d.chargedAttack){
    const c=d.chargedAttack;
    const maxDamage=c.baseDamage+(c.maxCharges-1)*c.bonusDamagePerCharge;
    phrases.push(finish("Inflige "+num(adjusted(c.baseDamage))+(ownedFighter?" dégâts avec les statistiques actuelles":" dégâts de base")+". Après chaque préparation, une nouvelle activation pendant la fenêtre de "+duration(c.reactivationWindowMs)+
      " ajoute "+num(adjusted(c.bonusDamagePerCharge))+
      " dégâts supplémentaires et augmente la taille du cast et du projectile de "+num(c.sizeIncreasePct)+
      " %, jusqu'à "+num(c.maxCharges)+" activations ("+num(adjusted(maxDamage))+" dégâts maximum). Chaque activation exige une préparation complète et consomme "+num(d.energyCost)+" énergie. La fenêtre pour réactiver commence après chaque préparation ; à la charge maximale, le tir part une fois la dernière préparation terminée."));
  }
  if(d.chargedEffects){
    const c=d.chargedEffects;
    phrases.push(finish("Charge les soins, buffs ou debuffs : chaque activation après une préparation complète augmente leur intensité de "+num(c.potencyIncreasePct)+
      " % (maximum "+num(c.maxCharges)+" activations), sans changer leurs durées. Chaque activation consomme "+num(d.energyCost)+
      " énergie et peut agrandir le cast de "+num(c.sizeIncreasePct)+" %. Nouvelle activation possible pendant "+duration(c.reactivationWindowMs)+
      " après la préparation. Une seule application à l'impact, immunités conservées."));
  }
  if(d.effect.damage>0&&!d.evasionSiphon&&!d.stampede)
    phrases.push(finish("Inflige "+num(d.effect.damage)+" dégâts"+(ownedFighter?" "+elementOf(d.element??"physical"):"")));
  if(d.effect.heal>0)phrases.push(finish("Rend "+num(d.effect.heal)+" PV"));
  if(d.effect.stunMs>0)phrases.push(finish("Étourdit pendant "+duration(d.effect.stunMs)));
  if(d.effect.interruptsPreparation)phrases.push("Interrompt l'action en préparation.");
  // A salvo is one configurable action with independently dodgeable impacts.
  // Its effects are authored once but resolved for EACH real projectile hit:
  // describe that shared rule without pretending that it is one single hit.
  if(d.salvo){
    const perHit=d.effects.filter(e=>e.kind==="damage"&&e.targetScope==="target");
    phrases.push(finish("Lance "+num(d.salvo.shots)+
      " projectiles successifs, esquivables séparément"));
    if(perHit.length===1){
      const hit=perHit[0];
      phrases.push(finish("Chaque projectile touchant la cible inflige "+num(hit.amount)+
        " dégâts "+elementOf(hit.channel??d.element)+" ("+
        num(d.salvo.shots*hit.amount)+" dégâts maximum si tous touchent)"));
    }
    phrases.push(...descriptions(d.effects.filter(e=>perHit.length!==1||e!==perHit[0]),{markerNames}));
  }else phrases.push(...descriptions(d.effects,{markerNames}));
  if(d.channeling){
    const ch=d.channeling;
    // Separate repeated damage from duration-based statuses. This avoids
    // 'Canalise inflige...' and keeps the effective durations visible.
    const damage=ch.effects.filter(x=>x.kind==="damage");
    const perPulse=descriptions(damage.length?damage:ch.effects,{markerNames})
      .map(x=>lowerSentence(x));
    const additional=damage.length?
      descriptions(ch.effects.filter(x=>x.kind!=="damage"),{markerNames}):[];
    const total=ch.maxTicks!=null&&damage.length===1&&damage[0].targetScope==="target"?
      ", soit "+num(ch.maxTicks*damage[0].amount)+
      " dégâts de base si toutes touchent":"";
    phrases.push(finish("Canalise une attaque"+
      (ch.maxDurationMs>0?" pendant "+duration(ch.maxDurationMs):"")+" : "+
      (perPulse.length?perPulse.join(" et "):"applique ses effets")+" "+
      frequency(ch.tickIntervalMs)+
      (ch.maxTicks!=null?" ("+num(ch.maxTicks)+" pulsations maximum"+total+")":"")+
      (ch.energyCostPerTick>0?", pour "+num(ch.energyCostPerTick)+" énergie par pulsation":"")));
    for(const line of additional){
      phrases.push(finish(line.replace(/\.$/,"")+" (effet renouvelé à chaque pulsation)"));
    }
    const interruptions=[
      ...(ch.stopOnDamage?["subit des dégâts"]:[]),
      ...(ch.stopOnStun?["est étourdi"]:[]),
      ...(ch.stopOnSilence?["est réduit au silence"]:[])
    ];
    if(interruptions.length)phrases.push(finish("La canalisation s'interrompt si le lanceur "+interruptions.join(" ou ")));
    if(ch.finalTickEffects?.length){
      const last=descriptions(ch.finalTickEffects,{markerNames});
      const moment=ch.maxTicks!=null?"À la "+num(ch.maxTicks)+"e pulsation réellement atteinte, ":
        "À la dernière pulsation réellement atteinte, ";
      phrases.push(...last.map(line=>finish(moment+lowerSentence(line))));
    }
  }
  if(d.contactHold){
    const hold=d.contactHold,damage=hold.effects.filter(x=>x.kind==="damage");
    const steal=hold.effects.filter(x=>x.kind==="life_steal");
    if(hold.effects.length===2 && damage.length===1 && steal.length===1 &&
       damage[0].targetScope==="target" && steal[0].targetScope==="self"){
      phrases.push(finish("Au corps à corps, reste accroché à la cible et lui inflige "+
        num(damage[0].amount)+" dégâts"+(damage[0].channel?" "+elementOf(damage[0].channel):"")+
        " "+frequency(hold.tickIntervalMs)+", tout en récupérant "+num(steal[0].percent)+
        " % de ces dégâts sous forme de PV"+
        (steal[0].maxHeal!=null?" (maximum "+num(steal[0].maxHeal)+" PV)":"")+
        (hold.maxDurationMs>0?" pendant "+duration(hold.maxDurationMs):"")));
    }else{
      const held=descriptions(hold.effects);
      if(held.length)phrases.push(finish("Au corps à corps, reste accroché à la cible et "+
        held.map(x=>lowerSentence(x)).join(" et ")+
        " "+frequency(hold.tickIntervalMs)+
        (hold.maxDurationMs>0?" pendant "+duration(hold.maxDurationMs):"")));
    }
  }
  phrases.push(...specialRules(d,ownedFighter),...conditions(d));
  if(owned?.conditionalBase)phrases.push("Les effets dont le lanceur ou l’élément dépend d’une autre action conservent leurs valeurs de base.");
  if(d.maxUsesPerCombat!=null)phrases.push(finish("Utilisable "+
    (d.maxUsesPerCombat===1?"une fois":num(d.maxUsesPerCombat)+" fois")+" par combat"));
  if(!phrases.length)phrases.push("Aucun effet de combat défini.");
  return Object.freeze({sentences:Object.freeze(phrases.map(String))});
}
