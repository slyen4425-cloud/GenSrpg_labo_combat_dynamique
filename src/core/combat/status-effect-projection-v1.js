import {
  isStatusEffectRuntimeInstanceActiveV1
} from "./status-effect-instance-v1.js";

function addChannel(target, channel, value) {
  if (channel == null || value === 0) {
    return;
  }
  target[channel] =
    (target[channel] ?? 0) + value;
}

function modifierPointsForInstance(
  fighter,
  instance
) {
  const definition = instance.definition;

  if (definition.modifierMode === "percent") {
    const basePoints = Number(
      fighter.statValuesById?.[
        definition.statId
      ]
    );
    if (!Number.isFinite(basePoints)) {
      throw new RangeError(
        "Missing base stat value for percent status: " +
          definition.statId
      );
    }
    return (
      basePoints *
      (definition.percent / 100) *
      instance.stacks
    );
  }

  return (
    definition.deltaPoints *
    instance.stacks
  );
}

export function projectStatusStatEffectsV1({
  fighter,
  atMs
}) {
  if (
    !fighter ||
    typeof fighter !== "object"
  ) {
    throw new TypeError(
      "fighter must be an object"
    );
  }
  const time = Number(atMs);
  if (!Number.isFinite(time) || time < 0) {
    throw new RangeError(
      "atMs must be a non-negative finite number"
    );
  }

  const damagePctByChannel = {};
  const resistancePctByChannel = {};
  const incomingDamagePctByChannel = {};
  let chargeTimeReductionPct = 0;
  let cooldownReductionPct = 0;
  let damageReductionPct = 0;
  let outgoingDamagePct = 0;

  for (
    const instance of
    fighter.statusEffects ?? []
  ) {
    if (!isStatusEffectRuntimeInstanceActiveV1(instance,time)) continue;
    if (instance.definition.kind === "stat_modifier" &&
        instance.definition.activationCondition === "moving" &&
        fighter.movementActive !== true) continue;
    if(instance.definition.kind==="incoming_damage_channel_modifier"){
      addChannel(incomingDamagePctByChannel,instance.definition.channel,
        instance.definition.modifierPct * instance.stacks);
      continue;
    }
    if(instance.definition.kind==="outgoing_damage_modifier"){
      outgoingDamagePct += instance.definition.modifierPct * instance.stacks;
      continue;
    }
    if(instance.definition.kind!=="stat_modifier")continue;

    const statId =
      instance.definition.statId;
    const rule =
      fighter.statEffectRulesById?.[
        statId
      ];

    if (!rule) {
      throw new RangeError(
        "Unsupported status statId: " +
          statId
      );
    }

    const points =
      modifierPointsForInstance(
        fighter,
        instance
      );

    addChannel(
      damagePctByChannel,
      rule.damageChannel,
      points * rule.damagePctPerPoint
    );
    addChannel(
      resistancePctByChannel,
      rule.resistanceChannel,
      points *
        rule.resistancePctPerPoint
    );
    chargeTimeReductionPct +=
      points *
      rule.chargeTimeReductionPctPerPoint;
    // Temporary Speed buffs/debuffs also shorten/lengthen new cooldowns.
    cooldownReductionPct +=
      points *
      (rule.cooldownReductionPctPerPoint ?? 0);
    damageReductionPct +=
      points *
      (
        rule.damageReductionPctPerPoint ??
        0
      );
    outgoingDamagePct += points*(rule.outgoingDamagePctPerPoint??0);
  }

  return Object.freeze({
    damagePctByChannel:
      Object.freeze(damagePctByChannel),
    resistancePctByChannel:
      Object.freeze(resistancePctByChannel),
    incomingDamagePctByChannel: Object.freeze(incomingDamagePctByChannel),
    chargeTimeReductionPct,
    cooldownReductionPct,
    damageReductionPct,
    outgoingDamagePct
  });
}
