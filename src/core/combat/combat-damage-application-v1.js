import {
  recordFighterDamage,
  recordFighterKnockout,
  withFighterHp,
  withFighterStatusEffects
} from "./combat-state.js";
import {
  isStatusEffectRuntimeInstanceActiveV1
} from "./status-effect-instance-v1.js";
import {interceptCombatBarrierV1} from "./combat-entity-v1.js";
import {
  combatProtectionForIncomingV1
} from "./combat-protection-v1.js";

function fighterOf(state, fighterId) {
  const fighter = state.fighters[fighterId];
  if (!fighter) {
    throw new RangeError(
      "Unknown fighter: " + fighterId
    );
  }
  return fighter;
}

function activeShield(instance, atMs) {
  return (
    instance.definition.kind === "shield" &&
    isStatusEffectRuntimeInstanceActiveV1(
      instance,
      atMs
    ) &&
    Number(instance.shieldRemaining) > 0
  );
}

// The one incoming HP quantity modifier, evaluated against the target's active statuses.
// Detrimental = damage; beneficial = healing. Never adjusts shields, defense,
// immunity, energy, or arbitrary status durations/strength.
export function incomingEffectMultiplierV1({state,targetActorId,affectedPolarity,atMs=state.elapsedMs}) {
  const target=fighterOf(state,targetActorId);
  const pct=(target.statusEffects ?? []).reduce((sum,instance)=>{
    const d=instance.definition;
    if (d.kind !== "incoming_effect_modifier" ||
        !["both",affectedPolarity].includes(d.affectedPolarity) ||
        !isStatusEffectRuntimeInstanceActiveV1(instance,atMs)) return sum;
    return sum+d.modifierPct*instance.stacks;
  },0);
  return Math.max(0,1+pct/100);
}

// One HP-heal owner for ordinary heals, periodic healing and life steal.
// The cure cannot create a second HP authority or a damage/heal recursion.
// Healer's permanent « Soins prodigués » bonus (stats), applied to the
// requested amount before the target's own beneficial modifiers.
export function healerAmountV1(state,healerActorId,amount){
  const pct=Number(state?.fighters?.[healerActorId]?.outgoingHealPct)||0;
  const base=Math.max(0,Number(amount)||0);
  return pct>0?Math.round(base*(1+pct/100)*100)/100:base;
}

export function applyCombatHealV1({state,targetActorId,amount,atMs=state.elapsedMs}) {
  const before=fighterOf(state,targetActorId).hp;
  const requested=Math.max(0,Number(amount)||0);
  const rounded=value=>Math.round(value*100)/100;
  const adjusted=rounded(requested*incomingEffectMultiplierV1({
    state,targetActorId,affectedPolarity:"beneficial",atMs
  }));
  const inversions=(fighterOf(state,targetActorId).statusEffects??[]).filter(instance=>
    instance.definition?.kind==="heal_inversion" &&
    isStatusEffectRuntimeInstanceActiveV1(instance,atMs));
  const percent=Math.min(100,inversions.reduce((sum,instance)=>
    sum+instance.definition.percent*instance.stacks,0));
  const convertedRequested=rounded(adjusted*percent/100);
  const healingRequested=rounded(adjusted-convertedRequested);
  // Attribute converted damage to the last active curse source. Its HP loss
  // uses Combat Damage Application, including shields, immunity and KO.
  const curseSourceActorId=[...inversions].reverse().find(instance=>
    state.fighters[instance.sourceActorId])?.sourceActorId??targetActorId;
  let nextState=state;
  let convertedDamage=0,absorbedByShield=0,immuneDamage=0;
  if(convertedRequested>0&&before>0){
    const result=applyCombatDamageV1({
      state:nextState,sourceActorId:curseSourceActorId,targetActorId,
      damage:convertedRequested,atMs,incomingKind:"other",allowReflection:false
    });
    nextState=result.state;
    convertedDamage=result.appliedDamage;
    absorbedByShield=result.absorbedByShield;
    immuneDamage=result.immuneDamage;
  }
  const hpBeforeHeal=fighterOf(nextState,targetActorId).hp;
  // The residual cure cannot resurrect someone brought to 0 by conversion,
  // nor someone already knocked out with an active inversion.
  if(healingRequested>0&&(hpBeforeHeal>0||convertedRequested===0)){
    nextState=withFighterHp(nextState,targetActorId,hpBeforeHeal+healingRequested);
  }
  const after=fighterOf(nextState,targetActorId).hp;
  return Object.freeze({
    state:nextState,requested,adjusted,applied:after-hpBeforeHeal,
    convertedRequested,convertedDamage,absorbedByShield,immuneDamage,
    curseSourceActorId:convertedRequested>0?curseSourceActorId:null,
    hpBefore:before,hpAfter:after,netHpDelta:after-before
  });
}

export function applyCombatDamageV1({
  state,
  sourceActorId,
  targetActorId,
  damage,
  atMs = state.elapsedMs,
  allowReflection = true,
  hitsIntangible = false,
  incomingKind = "other",
  contactedEntityId = undefined
}) {
  const time=Number(atMs);
  if(!Number.isFinite(time)||time<0)throw new RangeError("atMs must be a non-negative finite number");
  const target=fighterOf(state,targetActorId);
  // The visible obstacle is in front of the fighter. It takes the raw physical
  // hit first; a fighter's immunity/debuffs must never protect or amplify it.
  const intercepted=interceptCombatBarrierV1({state,sourceActorId,targetActorId,
    damage:Math.round(Math.max(0,Number(damage)||0)*100)/100,incomingKind,contactedEntityId});
  let nextState=intercepted.state;
  const remainingAfterBarrier=Math.round(intercepted.remainingDamage*
    incomingEffectMultiplierV1({state:nextState,targetActorId,affectedPolarity:"detrimental",atMs})*100)/100;
  const requested=Math.round((intercepted.absorbedByEntity+remainingAfterBarrier)*100)/100;
  let remaining=remainingAfterBarrier;
  let absorbedByShield=0;
  const protection=combatProtectionForIncomingV1({state:nextState,targetActorId,
    domain:"damage",atMs:time,hitsIntangible});
  if(protection.protected){
    return Object.freeze({state:nextState,requestedDamage:requested,absorbedByShield:0,
      absorbedByEntity:intercepted.absorbedByEntity,entityId:intercepted.entityId,
      destroyedEntityId:intercepted.destroyedEntityId,entityHpBefore:intercepted.entityHpBefore,
      entityHpAfter:intercepted.entityHpAfter,
      immuneDamage:remaining,appliedDamage:0,reflection:null,hpBefore:target.hp,hpAfter:target.hp,
      protectingStatusIds:protection.protectingStatusIds,
      // Presentation provenance only: this is the SAME native protection
      // result, not a new immunity rule or a separate damage calculation.
      intangibleProtection: remaining > 0 && target.statusEffects.some(instance =>
        instance.definition.intangible === true &&
        protection.protectingStatusIds.includes(instance.definition.id))});
  }
  const statuses = [
    ...(target.statusEffects ?? [])
  ];

  for (
    let index = 0;
    index < statuses.length &&
    remaining > 0;
    index += 1
  ) {
    const instance = statuses[index];
    if (!activeShield(instance, time)) {
      continue;
    }

    const available =
      Number(instance.shieldRemaining) || 0;
    const absorbed = Math.min(
      available,
      remaining
    );
    remaining -= absorbed;
    absorbedByShield += absorbed;

    statuses[index] = Object.freeze({
      ...instance,
      shieldRemaining:
        available - absorbed
    });
  }

  if (absorbedByShield > 0) {
    nextState = withFighterStatusEffects(
      nextState,
      targetActorId,
      statuses
    );
  }

  const hpBefore =
    fighterOf(nextState, targetActorId).hp;
  nextState = withFighterHp(
    nextState,
    targetActorId,
    hpBefore - remaining
  );
  const hpAfter =
    fighterOf(nextState, targetActorId).hp;
  const appliedDamage = hpBefore - hpAfter;

  nextState = recordFighterDamage(
    nextState,
    {
      sourceActorId,
      targetActorId,
      amount: appliedDamage
    }
  );

  // This is the single HP-loss authority for every damage source. A
  // Sommeil (stun with until_damage lifetime) ends only if HP was really
  // removed, never when an attack was immune, avoided or shielded.
  if (appliedDamage > 0) {
    const current = fighterOf(nextState, targetActorId).statusEffects;
    // A real damage-over-time tick exposes the genuine actor: Dédale clones
    // cannot survive while their owner is visibly losing HP to a status.
    // Preserve shields, other buffs and all damage/KO ownership here.
    const remaining = current.filter(entry =>
      entry.definition?.durationModel !== "until_damage" &&
      !(incomingKind === "dot" && entry.definition?.kind === "decoy"));
    if (remaining.length !== current.length) {
      nextState = withFighterStatusEffects(nextState, targetActorId, remaining);
    }
  }

  if (
    hpBefore > 0 &&
    hpAfter === 0 &&
    sourceActorId !== targetActorId
  ) {
    nextState = recordFighterKnockout(
      nextState,
      sourceActorId,
      targetActorId
    );
  }

  // Reactive damage belongs to the same Combat Damage Application authority.
  // Calculate from real HP loss, never from raw damage or absorbed shields.
  // The reciprocal application explicitly cannot reflect again.
  let reflection = null;
  if (
    allowReflection &&
    appliedDamage > 0 &&
    sourceActorId !== targetActorId &&
    Number(nextState.fighters[sourceActorId]?.hp) > 0
  ) {
    const reflectionPercent = Math.min(
      100,
      (fighterOf(nextState, targetActorId).statusEffects ?? [])
        .filter((instance) =>
          instance.definition?.kind === "damage_reflection" &&
          isStatusEffectRuntimeInstanceActiveV1(instance, time) &&
          (instance.definition.incomingKinds === undefined ||
           instance.definition.incomingKinds.includes(incomingKind))
        )
        .reduce((total, instance) =>
          total + instance.definition.percent * instance.stacks, 0
        )
    );
    const reflectedRequested = Math.round(
      appliedDamage * reflectionPercent
    ) / 100;
    if (reflectedRequested > 0) {
      const appliedReflection = applyCombatDamageV1({
        state: nextState,
        sourceActorId: targetActorId,
        targetActorId: sourceActorId,
        damage: reflectedRequested,
        atMs: time,
        allowReflection: false
      });
      nextState = appliedReflection.state;
      reflection = Object.freeze({
        sourceActorId: targetActorId,
        targetActorId: sourceActorId,
        requestedDamage: reflectedRequested,
        appliedDamage: appliedReflection.appliedDamage,
        absorbedByShield: appliedReflection.absorbedByShield,
        immuneDamage: appliedReflection.immuneDamage
      });
    }
  }

  return Object.freeze({
    state: nextState,
    requestedDamage: requested,
    absorbedByShield,
    absorbedByEntity:intercepted.absorbedByEntity,
    entityId:intercepted.entityId,
    destroyedEntityId:intercepted.destroyedEntityId,
    entityHpBefore:intercepted.entityHpBefore,
    entityHpAfter:intercepted.entityHpAfter,
    immuneDamage: 0,
    appliedDamage,
    reflection,
    hpBefore,
    hpAfter
  });
}

// One real melee impact may hurt its attacker even when damage was shielded.
// This is NOT a second hit resolver: the same Combat Damage authority owns HP,
// immunity, shields, knockout credit and anti-recursive reflection.
export function applyCombatContactRetaliationV1({
  state, attackerId, defenderId, atMs = state.elapsedMs,
  incomingKind = "contact"
}) {
  fighterOf(state, attackerId);
  fighterOf(state, defenderId);
  if (attackerId === defenderId || incomingKind !== "contact" ||
      Number(state.fighters[attackerId].hp) <= 0) {
    return Object.freeze({ state, requestedDamage: 0, appliedDamage: 0, absorbedByShield: 0 });
  }
  const statuses=state.fighters[defenderId].statusEffects ?? [];
  const active=statuses.filter(instance =>
    instance.definition?.kind === "damage_reflection" &&
    isStatusEffectRuntimeInstanceActiveV1(instance, atMs) &&
    (instance.definition.incomingKinds === undefined ||
     instance.definition.incomingKinds.includes("contact")));
  const requestedDamage=active.reduce((sum,instance)=>
    sum+(instance.definition.contactDamage??0)*instance.stacks,0);
  if(requestedDamage<=0)
    return Object.freeze({state,requestedDamage:0,appliedDamage:0,absorbedByShield:0});
  // Consume precisely the activated one-shot statuses before resolving the
  // existing canonical Combat Damage calculation. Ordinary thorns survive.
  const consumed=new Set(active.filter(instance=>instance.definition.consumeOnContact===true));
  const ready=consumed.size
    ? withFighterStatusEffects(state,defenderId,statuses.filter(instance=>!consumed.has(instance)))
    : state;
  return applyCombatDamageV1({
    state:ready, sourceActorId:defenderId,targetActorId:attackerId,
    damage:requestedDamage,atMs,allowReflection:false,incomingKind:"other"
  });
}
