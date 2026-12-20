// Read-only player presentation using the existing Combat owners.
import {projectCaptureEncounterOwnedStatsV1} from "../adapters/input/capture/capture-encounter-owned-stats-v1.js";
import {adaptCaptureCreatureToFighterConfig} from "../adapters/input/capture/capture-creature-to-fighter-config.js";
import {projectCaptureStatEffectsV1} from "../core/combat/capture-stat-effects-v1.js";
import {canonicalCombatDamageChannelV1,computeCombatDamageV1} from "../core/combat/combat-damage-v1.js";

const neutral=Object.freeze({});
function neutralDamage(attacker,target,baseDamage,channel){
  return computeCombatDamageV1({state:{elapsedMs:0,fighters:{source:attacker,target}},
    attackerId:"source",targetId:"target",baseDamage,channel});
}
export function projectCaptureDamageAgainstNeutralV1(fighter,baseDamage,channel){
  return neutralDamage(fighter,neutral,baseDamage,channel).damage;
}
export function projectCaptureOwnedCombatPreviewV1({record,statRegistry,statAllocations}){
  const speciesId=record.draft.id;
  const owned=projectCaptureEncounterOwnedStatsV1({
    configuredCreatures:new Map([[speciesId,record]]),statRegistry,speciesId,statAllocations
  }).get(speciesId);
  const effects=projectCaptureStatEffectsV1({registry:statRegistry,statValues:owned.statValues});
  const {damagePctByChannel,resistancePctByChannel,chargeTimeReductionPct,
    cooldownReductionPct,damageReductionPct,outgoingDamagePct,
    energyRegen,maxEnergy,healPct,movementSpeedPct}=effects;
  const fighter=adaptCaptureCreatureToFighterConfig({...record.draft,combat:{
    ...record.draft.combat,
    ...(effects.hasMaxHpProjection?{maxHp:effects.maxHp}:{}),
    statValuesById:owned.statValues.values,
    statEffects:{damagePctByChannel,resistancePctByChannel,chargeTimeReductionPct,
      cooldownReductionPct,damageReductionPct,outgoingDamagePct,
      energyRegen,maxEnergy,healPct,movementSpeedPct}
  }});
  const natural=adaptCaptureCreatureToFighterConfig({...record.draft,combat:{
    ...record.draft.combat,statEffects:undefined
  }});
  // The damage resolver already merges historical aliases (acier/steel etc.).
  const channels=new Set([
    ...statRegistry.stats.map(stat=>stat.resistanceChannel).filter(Boolean),
    ...Object.keys(natural.resistancePctByChannel??{}),
    ...Object.keys(fighter.resistancePctByChannel??{})
  ].map(canonicalCombatDamageChannelV1));
  const resistances=Object.freeze([...channels].map(element=>{
    const baseAmount=neutralDamage(neutral,natural,0,element).resistancePct;
    const amount=neutralDamage(neutral,fighter,0,element).resistancePct;
    return Object.freeze({element,baseAmount,statBonus:amount-baseAmount,amount});
  }));
  return Object.freeze({fighter,resistances,statValues:owned.statValues.values});
}

// Only the temporary prose projection receives adjusted amounts. Authored
// definitions and executable skill exports remain untouched.
export function projectCaptureSkillDescriptionDamageV1(definition,fighter){
  let conditionalBase=false;
  const damage=(amount,channel)=>{
    if(channel==null){conditionalBase=true;return amount;}
    return projectCaptureDamageAgainstNeutralV1(fighter,amount,channel);
  };
  const mapEffects=(list,channel)=>(list??[]).map(effect=>mapEffect(effect,channel));
  function mapTrigger(trigger,channel,knownSource=true){
    if(!trigger)return trigger;
    if(!knownSource){
      conditionalBase=true;
      return trigger;
    }
    return {...trigger,effects:mapEffects(trigger.effects,channel)};
  }
  function mapStatus(status,scope){
    const out={...status};
    if(status.kind==="damage_over_time"&&status.damageMode!=="fixed")
      out.amount=damage(status.amount,status.channel);
    if(status.kind==="decoy"){
      if(scope==="self")out.retaliationDamage=damage(status.retaliationDamage,status.channel);
      else conditionalBase=true;
    }
    if(status.periodic&&["damage","life_steal"].includes(status.periodic.kind)&&status.periodic.damageMode!=="fixed")
      out.periodic={...status.periodic,amount:damage(status.periodic.amount,status.periodic.channel)};
    for(const key of ["onStackThreshold","onStackAdded"])
      if(status[key])out[key]=mapTrigger(status[key],"physical");
    for(const key of ["onEvent","onDamageDealt"]){
      if(!status[key])continue;
      // The event runtime uses the holder as source for ordinary buffs;
      // offensive_skill_start curses use their original caster and Shadow.
      const curse=status[key].event==="offensive_skill_start";
      out[key]=mapTrigger(status[key],curse?"shadow":null,curse||scope==="self");
    }
    return out;
  }
  function mapEffect(effect,channel){
    const out={...effect};
    if(effect.kind==="damage"){
      const effective=effect.channel??channel;
      out.amount=damage(effect.amount,effective);
      if(effective!=null)out.channel=effective;
    }
    if(effect.kind==="apply_status")out.status=mapStatus(effect.status,effect.targetScope);
    if(effect.kind==="apply_marker")out.marker=mapStatus(effect.marker,effect.targetScope);
    if(effect.kind==="persistent_zone")out.tickEffect=mapEffect(effect.tickEffect,channel);
    if(effect.kind==="consume_marker"||effect.kind==="scheduled_effect")
      out.effects=mapEffects(effect.effects,channel);
    return out;
  }
  const channel=definition.element??"physical";
  const projected={...definition,
    effect:{...definition.effect,damage:definition.evasionSiphon?definition.effect.damage:
      damage(definition.effect.damage,channel)},
    effects:mapEffects(definition.effects,channel)
  };
  if(definition.channeling)projected.channeling={...definition.channeling,
    effects:mapEffects(definition.channeling.effects,channel),
    finalTickEffects:mapEffects(definition.channeling.finalTickEffects,channel)};
  if(definition.contactHold)projected.contactHold={...definition.contactHold,
    effects:mapEffects(definition.contactHold.effects,channel)};
  return {definition:projected,conditionalBase};
}
