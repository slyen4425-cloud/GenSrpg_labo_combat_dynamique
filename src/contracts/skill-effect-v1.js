import {
  normalizeStatusEffectV1, STATUS_EFFECT_V1_KINDS
} from "./status-effect-v1.js";
import { normalizeCaptureMarkerV1 } from "./capture-marker-v1.js";

export const SKILL_EFFECT_V1_KINDS = Object.freeze([
  "damage",
  "heal",
  "energy_restore",
  "energy_drain",
  "life_steal",
  "knockout",
  "apply_status",
  "apply_marker",
  "force_reserve_switch",
  "ally_reserve_relay",
  "consume_marker",
  "cleanse",
  "dispel",
  "persistent_zone",
  "scheduled_effect",
  "summon_entity"
]);

export const SKILL_EFFECT_V1_TARGET_SCOPES =
  Object.freeze([
    "target",
    "self",
    "all_enemies",
    "all_allies",
    "all_except_self",
    "all_enemy_reserves",
    "all_ally_reserves",
    "all_active"
  ]);

export const RESERVE_EFFECT_TARGET_SCOPES_V2 = Object.freeze(["all_enemy_reserves", "all_ally_reserves"]);
export function isReserveEffectTargetScopeV2(scope) {
  return RESERVE_EFFECT_TARGET_SCOPES_V2.includes(scope);
}

const KIND_SET = new Set(SKILL_EFFECT_V1_KINDS);
const TARGET_SCOPE_SET = new Set(
  SKILL_EFFECT_V1_TARGET_SCOPES
);

const COMMON_FIELDS = new Set([
  "kind",
  "targetScope",
  "condition"
]);

const FIELDS_BY_KIND = Object.freeze({
  damage: new Set([
    ...COMMON_FIELDS,
    "amount",
    "channel",
    "ignoreResistancePct",
    "ignoreDamageReductionPct"
  ]),
  heal: new Set([
    ...COMMON_FIELDS,
    "amount"
  ]),
  energy_restore: new Set([
    ...COMMON_FIELDS,
    "amount"
  ]),
  energy_drain: new Set([
    ...COMMON_FIELDS,
    "amount"
  ]),
  life_steal: new Set([
    ...COMMON_FIELDS,
    "percent",
    "maxHeal"
  ]),
  knockout: COMMON_FIELDS,
  apply_status: new Set([
    ...COMMON_FIELDS,
    "status"
  ]),
  apply_marker: new Set([...COMMON_FIELDS, "marker", "charges"]),
  force_reserve_switch: COMMON_FIELDS,
  ally_reserve_relay: new Set([...COMMON_FIELDS, "healAmount", "outgoingDamagePct", "durationMs"]),
  consume_marker: new Set([...COMMON_FIELDS, "markerId", "count", "minimum", "perCharge", "effects"]),
  cleanse: new Set([
    ...COMMON_FIELDS,
    "statusTags", "slowOnly"
  ]),
  dispel: new Set([
    ...COMMON_FIELDS,
    "statusTags"
  ]),
  persistent_zone: new Set([
    ...COMMON_FIELDS,
    "zoneId",
    "trailIndex",
    "trailCount",
    "radius",
    "durationMs",
    "tickIntervalMs",
    "reactivation",
    "maxActivations",
    "radiusGrowthSteps",
    "tickEffect",
    "statusBehavior",
    "damageTrigger",
    "persistAfterRecall"
  ]),
  scheduled_effect: new Set([
    ...COMMON_FIELDS,
    "trigger",
    "effects",
    "visualCue"
  ]),
  summon_entity: new Set([
    ...COMMON_FIELDS, "entityKind", "statId", "hpPerStatPoint", "interceptKinds", "spriteAssetId",
    "visualScale", "visualScaleX", "visualScaleY", "offsetForwardPx", "offsetUpPx", "placementMode", "arenaXPct", "arenaYPct", "opponentSpriteAssetId",
    "opponentVisualScale", "opponentVisualScaleX", "opponentVisualScaleY",
    "opponentPlacementMode", "opponentArenaXPct", "opponentArenaYPct",
    "opponentOffsetForwardPx", "opponentOffsetUpPx",
    "durationMs","contactDamage","contactDamageIntervalMs",
    "contactImmobilizeMs","contactImmobilizeCooldownMs","label",
    "creatureId","count"
  ])
});

function objectValue(value, field) {
  if (
    !value ||
    typeof value !== "object" ||
    Array.isArray(value)
  ) {
    throw new TypeError(field + " must be an object");
  }
  return value;
}

function requiredString(value, field) {
  if (
    typeof value !== "string" ||
    value.trim() === ""
  ) {
    throw new TypeError(
      field + " must be a non-empty string"
    );
  }
  return value.trim();
}

function nonNegativeNumber(value, field) {
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0) {
    throw new RangeError(
      field +
        " must be a non-negative finite number"
    );
  }
  return number;
}

function penetrationPercentV1(value, field) {
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0 || number > 100) {
    throw new RangeError(field + " must be between 0 and 100");
  }
  return number;
}

function positiveNumber(value, field) {
  const number = Number(value);
  if (!Number.isFinite(number) || number <= 0) {
    throw new RangeError(
      field +
        " must be a positive finite number"
    );
  }
  return number;
}

function positiveInteger(value, field) {
  const number = Number(value);
  if (!Number.isInteger(number) || number < 1) {
    throw new RangeError(
      field +
        " must be an integer greater than or equal to 1"
    );
  }
  return number;
}

function nonNegativeInteger(value, field) {
  const number = Number(value);
  if (!Number.isInteger(number) || number < 0) {
    throw new RangeError(
      field +
        " must be a non-negative integer"
    );
  }
  return number;
}

function stringArray(value, field) {
  const list = value ?? [];
  if (!Array.isArray(list)) {
    throw new TypeError(field + " must be an array");
  }
  return Object.freeze([
    ...new Set(
      list.map((entry, index) =>
        requiredString(
          entry,
          field + "[" + index + "]"
        )
      )
    )
  ]);
}

function assertKnownFields(
  value,
  allowed,
  field
) {
  for (const key of Object.keys(value)) {
    if (!allowed.has(key)) {
      throw new TypeError(
        field + " contains unknown field: " + key
      );
    }
  }
}

export function normalizeSkillEffectV1(input) {
  const value = objectValue(
    input,
    "SkillEffectV1"
  );

  const kind = requiredString(
    value.kind,
    "SkillEffectV1.kind"
  );
  if (!KIND_SET.has(kind)) {
    throw new RangeError(
      "Unsupported SkillEffectV1.kind: " + kind
    );
  }

  assertKnownFields(
    value,
    FIELDS_BY_KIND[kind],
    "SkillEffectV1"
  );

  const targetScope = requiredString(
    value.targetScope,
    "SkillEffectV1.targetScope"
  );
  if (!TARGET_SCOPE_SET.has(targetScope)) {
    throw new RangeError(
      "Unsupported SkillEffectV1.targetScope: " +
        targetScope
    );
  }

  if (targetScope === "all_active" && !["apply_marker", "consume_marker"].includes(kind)) {
    throw new RangeError("all_active is only valid for marker effects");
  }

  // Reserve scopes are executed by the existing RosterSession owner on a
  // temporary native CombatState: status application shares the exact same
  // clock, immunity and status lifetime rules as active combat.
  if (isReserveEffectTargetScopeV2(targetScope) && !["damage", "heal", "apply_marker", "apply_status"].includes(kind)) {
    throw new RangeError("Reserve effect scopes support damage/heal/apply_marker/apply_status only: " + kind);
  }

  if (["force_reserve_switch", "ally_reserve_relay"].includes(kind) && targetScope !== "target") {
    throw new RangeError(kind + " requires target scope");
  }

  if (kind === "summon_entity" && !["self","target"].includes(targetScope)) {
    throw new RangeError("summon_entity.targetScope must be self or target");
  }
  if (kind === "life_steal" && targetScope !== "self") {
    throw new RangeError("SkillEffectV1.life_steal targetScope must be self");
  }

  const output = {
    kind,
    targetScope
  };

  if(value.condition != null){
    const c=objectValue(value.condition,"SkillEffectV1.condition");
    assertKnownFields(c,new Set(["type","value","values","minimum","invert"]),"SkillEffectV1.condition");
    const type=requiredString(c.type,"condition.type");
    if(!["sleep","status_kind","status_kind_any","marker","source_status_id"].includes(type))throw new RangeError("Unknown condition type");
    let ref=null,values=null;
    if(type==="status_kind_any"){
      if(c.value!=null)throw new TypeError("status_kind_any uses values");
      if(!Array.isArray(c.values)||c.values.length<2||c.values.length>6||
        new Set(c.values).size!==c.values.length||
        c.values.some(kind=>!STATUS_EFFECT_V1_KINDS.includes(kind)))
        throw new RangeError("status_kind_any requires distinct native statuses");
      values=Object.freeze([...c.values]);
    } else {
      if(c.values!=null)throw new TypeError("values require status_kind_any");
      ref=type==="sleep"?null:requiredString(c.value,"condition.value");
      if(type==="sleep"&&c.value!=null)throw new RangeError("Sleep has no ID");
      if(type==="status_kind"&&!STATUS_EFFECT_V1_KINDS.includes(ref))throw new RangeError("Unknown status condition");
      if(type==="marker"&&!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(ref))throw new RangeError("Invalid marker condition");
    }
    const minimum=positiveInteger(c.minimum??1,"condition.minimum");
    if(minimum>99)throw new RangeError("Condition max is 99");
    if(c.invert!=null&&typeof c.invert!=="boolean")throw new TypeError("Invalid condition.invert");
    if(["persistent_zone","scheduled_effect"].includes(kind)||(kind==="life_steal"&&type!=="source_status_id")||isReserveEffectTargetScopeV2(targetScope))
      throw new RangeError("Conditions apply to immediate active-target effects only");
    output.condition=Object.freeze({type,...(ref===null?{}:{value:ref}),
      ...(values===null?{}:{values}),minimum,...(c.invert===true?{invert:true}:{})});
  }

  if (kind === "summon_entity" && value.entityKind === "creature") {
    // Invocation d'une créature : une place du camp, réservée au départ du
    // combat, accueille le combattant au moment où la compétence aboutit.
    if (value.condition != null) throw new RangeError("summon_entity conditions are unsupported");
    if (targetScope !== "self") throw new RangeError("Invoquer une créature vise le lanceur (targetScope self)");
    for (const field of Object.keys(value))
      if (!["kind","targetScope","entityKind","creatureId","count","durationMs","label"].includes(field))
        throw new TypeError("summon_entity creature does not support " + field);
    output.entityKind = "creature";
    output.creatureId = requiredString(value.creatureId, "summon_entity.creatureId");
    const count = value.count ?? 1;
    if (!Number.isInteger(count) || count < 1 || count > 3)
      throw new RangeError("summon_entity.count must be 1, 2 or 3");
    output.count = count;
    if (value.durationMs != null) output.durationMs = positiveNumber(value.durationMs, "summon_entity.durationMs");
    if (value.label != null) output.label = requiredString(value.label, "summon_entity.label");
  } else if (kind === "summon_entity") {
    if (value.condition != null) throw new RangeError("summon_entity conditions are unsupported");
    if (value.entityKind !== "barrier") throw new RangeError("summon_entity.entityKind supports barrier or creature");
    if (value.creatureId != null || value.count != null) throw new TypeError("creatureId/count require entityKind creature");
    output.entityKind = "barrier";
    output.statId = requiredString(value.statId, "summon_entity.statId");
    output.hpPerStatPoint = positiveNumber(value.hpPerStatPoint, "summon_entity.hpPerStatPoint");
    if(value.durationMs!=null)output.durationMs=positiveNumber(value.durationMs,"summon_entity.durationMs");
    if(value.label!=null)output.label=requiredString(value.label,"summon_entity.label");
    if(value.contactDamage!=null){
      output.contactDamage=nonNegativeNumber(value.contactDamage,"summon_entity.contactDamage");
      output.contactDamageIntervalMs=positiveNumber(value.contactDamageIntervalMs??1000,"summon_entity.contactDamageIntervalMs");
    } else if(value.contactDamageIntervalMs!=null)throw new TypeError("contactDamageIntervalMs requires contactDamage");
    if(value.contactImmobilizeMs!=null){
      output.contactImmobilizeMs=positiveNumber(value.contactImmobilizeMs,"summon_entity.contactImmobilizeMs");
      output.contactImmobilizeCooldownMs=positiveNumber(value.contactImmobilizeCooldownMs??6000,"summon_entity.contactImmobilizeCooldownMs");
    } else if(value.contactImmobilizeCooldownMs!=null)throw new TypeError("contactImmobilizeCooldownMs requires contactImmobilizeMs");
    const kinds=value.interceptKinds??["projectile","beam","contact"];
    if (!Array.isArray(kinds) || kinds.length===0 ||
        kinds.some(kind=>!["projectile","beam","contact"].includes(kind)) ||
        new Set(kinds).size!==kinds.length) {
      throw new RangeError("summon_entity.interceptKinds must list distinct projectile/beam/contact");
    }
    output.interceptKinds=Object.freeze([...kinds]);
    const placementMode=value.placementMode??"protected";
    if(!["protected","behind","arena"].includes(placementMode))
      throw new RangeError("summon_entity.placementMode must be protected, behind or arena");
    if(placementMode==="arena"){
      const x=Number(value.arenaXPct),y=Number(value.arenaYPct);
      for(const [name,n] of [["arenaXPct",x],["arenaYPct",y]])
        if(!Number.isFinite(n)||n<0||n>100)
          throw new RangeError("summon_entity."+name+" must be between 0 and 100");
      output.placementMode="arena";output.arenaXPct=x;output.arenaYPct=y;
    } else {
      if(value.arenaXPct!=null||value.arenaYPct!=null)
        throw new RangeError("arenaXPct and arenaYPct require placementMode arena");
      // Older author exports omit placementMode and still mean front.
      if(placementMode==="behind")output.placementMode="behind";
    }
    if(value.spriteAssetId != null) output.spriteAssetId=requiredString(value.spriteAssetId,"summon_entity.spriteAssetId");
    if(value.opponentSpriteAssetId != null) output.opponentSpriteAssetId=requiredString(value.opponentSpriteAssetId,"summon_entity.opponentSpriteAssetId");
    // Enemy wall parameters are OPTIONAL; missing values inherit the exact
    // legacy player settings and its previous opponent-side projection.
    if(value.opponentPlacementMode != null){
      if(!["protected","behind","arena"].includes(value.opponentPlacementMode))
        throw new RangeError("summon_entity.opponentPlacementMode must be protected, behind or arena");
      output.opponentPlacementMode=value.opponentPlacementMode;
    }
    for(const axis of ["opponentVisualScale","opponentVisualScaleX","opponentVisualScaleY"]){
      if(value[axis]==null)continue;
      const scale=positiveNumber(value[axis],"summon_entity."+axis);
      const maximum=axis==="opponentVisualScale"?12:8;
      if(scale<0.25||scale>maximum)
        throw new RangeError("summon_entity."+axis+" must be between 0.25 and "+maximum);
      output[axis]=scale;
    }
    for(const axis of ["opponentArenaXPct","opponentArenaYPct"]){
      if(value[axis]==null)continue;
      const coordinate=Number(value[axis]);
      if(!Number.isFinite(coordinate)||coordinate<0||coordinate>100)
        throw new RangeError("summon_entity."+axis+" must be between 0 and 100");
      output[axis]=coordinate;
    }
    for(const axis of ["opponentOffsetForwardPx","opponentOffsetUpPx"]){
      if(value[axis]==null)continue;
      const displacement=Number(value[axis]);
      if(!Number.isFinite(displacement)||Math.abs(displacement)>150)
        throw new RangeError("summon_entity."+axis+" must be between -150 and 150");
      output[axis]=displacement;
    }
    if(value.visualScale != null){
      const scale=positiveNumber(value.visualScale,"summon_entity.visualScale");
      if(scale<0.25||scale>12)throw new RangeError("summon_entity.visualScale must be 0.25 to 12");
      output.visualScale=scale;
    }
    for(const axis of ["visualScaleX","visualScaleY"]){
      if(value[axis]==null)continue;
      const scale=positiveNumber(value[axis],"summon_entity."+axis);
      if(scale<0.25||scale>8)throw new RangeError("summon_entity."+axis+" must be 0.25 to 8");
      output[axis]=scale;
    }
    for(const name of ["offsetForwardPx","offsetUpPx"]){
      if(value[name]==null)continue;
      const displacement=Number(value[name]);
      if(!Number.isFinite(displacement)||Math.abs(displacement)>150)
        throw new RangeError("summon_entity."+name+" must be between -150 and 150");
      output[name]=displacement;
    }
  }

  // The relay is resolved exclusively by RosterSession: no duplicate HP,
  // status clock or fighter replacement authority in ordinary Combat effects.
  if (kind === "ally_reserve_relay") {
    output.healAmount = nonNegativeNumber(value.healAmount, "ally_reserve_relay.healAmount");
    output.outgoingDamagePct = nonNegativeNumber(value.outgoingDamagePct, "ally_reserve_relay.outgoingDamagePct");
    if (output.outgoingDamagePct > 100) throw new RangeError("ally_reserve_relay.outgoingDamagePct must be <= 100");
    const durationMs = Number(value.durationMs);
    if (!Number.isInteger(durationMs) || durationMs <= 0 || durationMs > 120000)
      throw new RangeError("ally_reserve_relay.durationMs must be 1..120000 ms");
    output.durationMs = durationMs;
    if (output.healAmount <= 0) throw new RangeError("ally_reserve_relay.healAmount must be positive to revive KO reserves");
  }

  if (kind === "apply_marker") {
    output.marker = normalizeCaptureMarkerV1(value.marker);
    output.charges = positiveInteger(value.charges ?? 1, "SkillEffectV1.charges");
    if (output.charges > 99) throw new RangeError("Marker placement is limited to 99 charges per effect");
  }

  if (kind === "consume_marker") {
    const markerId = value.markerId ?? "*";
    if (markerId !== "*" && (typeof markerId !== "string" || !/^[a-z0-9][a-z0-9_-]{0,63}$/.test(markerId))) {
      throw new RangeError("consume_marker.markerId must be * or a stable marker ID");
    }
    output.markerId = markerId;
    output.count = value.count ?? "all";
    if (output.count !== "all") output.count = positiveInteger(output.count, "SkillEffectV1.count");
    output.minimum = positiveInteger(value.minimum ?? 1, "SkillEffectV1.minimum");
    // Optional opt-in: older authored marker consumers keep fixed child amounts.
    if (value.perCharge !== undefined && typeof value.perCharge !== "boolean") {
      throw new TypeError("consume_marker.perCharge must be a boolean");
    }
    if (value.perCharge === true) output.perCharge = true;
    if (output.count !== "all" && output.minimum > output.count) {
      throw new RangeError("Marker minimum exceeds the maximum charges consumed");
    }
    if (!Array.isArray(value.effects) || value.effects.length > 12) {
      throw new RangeError("consume_marker.effects requires an array of up to 12 effects");
    }
    output.effects = Object.freeze(value.effects.map(normalizeSkillEffectV1));
    for (const child of output.effects) {
      if (!["damage", "heal", "energy_restore", "energy_drain", "knockout", "apply_status", "cleanse", "dispel"].includes(child.kind) ||
          !["target", "self"].includes(child.targetScope)) {
        throw new RangeError("Unsupported nested effect for marker consumption");
      }
    }
  }

  if (kind === "life_steal") {
    output.percent = penetrationPercentV1(value.percent, "SkillEffectV1.percent");
    if (value.maxHeal !== undefined) {
      output.maxHeal = nonNegativeNumber(value.maxHeal, "SkillEffectV1.maxHeal");
    }
  }

  if (
    kind === "damage" ||
    kind === "heal" ||
    kind === "energy_restore" ||
    kind === "energy_drain"
  ) {
    output.amount = nonNegativeNumber(
      value.amount,
      "SkillEffectV1.amount"
    );
  }

  if (kind === "damage") {
    output.channel =
      value.channel == null
        ? null
        : requiredString(
            value.channel,
            "SkillEffectV1.channel"
          );
    for (const key of [
      "ignoreResistancePct",
      "ignoreDamageReductionPct"
    ]) {
      if (Object.prototype.hasOwnProperty.call(value, key)) {
        output[key] = penetrationPercentV1(
          value[key],
          "SkillEffectV1." + key
        );
      }
    }
  }

  if (kind === "apply_status") {
    output.status = normalizeStatusEffectV1(
      value.status
    );
  }

  if (
    kind === "cleanse" ||
    kind === "dispel"
  ) {
    if (kind === "cleanse" && value.slowOnly != null) {
      if (typeof value.slowOnly !== "boolean") throw new TypeError("cleanse.slowOnly must be boolean");
      output.slowOnly = value.slowOnly;
    }
    output.statusTags = stringArray(
      value.statusTags,
      "SkillEffectV1.statusTags"
    );
  }

  if (kind === "scheduled_effect") {
    if (targetScope !== "target") {
      throw new RangeError(
        "scheduled_effect targetScope must be target in V1"
      );
    }

    const trigger = objectValue(
      value.trigger,
      "SkillEffectV1.trigger"
    );
    for (const key of Object.keys(trigger)) {
      if (!["type", "delayMs"].includes(key)) {
        throw new TypeError(
          "SkillEffectV1.trigger contains unknown field: " +
            key
        );
      }
    }

    const triggerType = requiredString(
      trigger.type,
      "SkillEffectV1.trigger.type"
    );
    if (triggerType !== "after_ms") {
      throw new RangeError(
        "Unsupported SkillEffectV1.trigger.type: " +
          triggerType
      );
    }

    const delayMs = nonNegativeNumber(
      trigger.delayMs,
      "SkillEffectV1.trigger.delayMs"
    );

    if (!Array.isArray(value.effects)) {
      throw new TypeError(
        "SkillEffectV1.effects must be an array"
      );
    }
    if (value.effects.length === 0) {
      throw new TypeError(
        "scheduled_effect effects must contain at least one effect"
      );
    }

    const nestedEffects = Object.freeze(
      value.effects.map((entry) =>
        normalizeSkillEffectV1(entry)
      )
    );

    for (const nested of nestedEffects) {
      if (
        nested.kind === "scheduled_effect" ||
        nested.kind === "persistent_zone"
      ) {
        throw new RangeError(
          "scheduled_effect cannot contain " +
            nested.kind +
            " in V1"
        );
      }
    }

    output.trigger = Object.freeze({
      type: triggerType,
      delayMs
    });
    output.effects = nestedEffects;
    if(value.visualCue!==undefined){
      if(value.visualCue!=="ground_mine"||!nestedEffects.some(e=>e.kind==="damage"))
        throw new RangeError("scheduled_effect.visualCue ground_mine requires damage");
      output.visualCue="ground_mine";
    }
  }

  if (kind === "persistent_zone") {
    output.zoneId = requiredString(
      value.zoneId,
      "SkillEffectV1.zoneId"
    );

    // Explicit path positions create multiple separate, ground-anchored native zones.
    // Non-trail skills keep the exact legacy effect contract and radius semantics.
    if (value.trailIndex !== undefined || value.trailCount !== undefined) {
      const count = positiveInteger(value.trailCount, "persistent_zone.trailCount");
      const index = positiveInteger(value.trailIndex, "persistent_zone.trailIndex");
      if (count > 5 || index > count) throw new RangeError("persistent_zone trailIndex/trailCount must describe 1..5 distinct zones");
      output.trailIndex = index;
      output.trailCount = count;
    }

    output.radius = requiredString(
      value.radius,
      "SkillEffectV1.radius"
    );
    if (
      !["short", "medium", "long"].includes(
        output.radius
      )
    ) {
      throw new RangeError(
        "Unsupported SkillEffectV1.radius: " +
          output.radius
      );
    }

    output.durationMs = positiveNumber(
      value.durationMs,
      "SkillEffectV1.durationMs"
    );
    output.tickIntervalMs = positiveNumber(
      value.tickIntervalMs,
      "SkillEffectV1.tickIntervalMs"
    );

    output.reactivation = requiredString(
      value.reactivation ?? "refresh",
      "SkillEffectV1.reactivation"
    );
    if (
      !["refresh", "reinforce"].includes(
        output.reactivation
      )
    ) {
      throw new RangeError(
        "Unsupported SkillEffectV1.reactivation: " +
          output.reactivation
      );
    }

    output.maxActivations = positiveInteger(
      value.maxActivations ?? 1,
      "SkillEffectV1.maxActivations"
    );
    output.radiusGrowthSteps =
      nonNegativeInteger(
        value.radiusGrowthSteps ?? 0,
        "SkillEffectV1.radiusGrowthSteps"
      );

    output.tickEffect =
      normalizeSkillEffectV1(
        objectValue(
          value.tickEffect,
          "SkillEffectV1.tickEffect"
        )
      );

    if (
      output.tickEffect.kind ===
      "persistent_zone"
    ) {
      throw new RangeError(
        "persistent_zone cannot contain another persistent_zone"
      );
    }

    if (!["damage", "apply_status", "apply_marker"].includes(output.tickEffect.kind)) {
      throw new RangeError("persistent_zone tickEffect must be damage, apply_status or apply_marker");
    }
    if (value.damageTrigger !== undefined) {
      if (output.tickEffect.kind !== "damage" || !["entry_only", "entry_and_tick"].includes(value.damageTrigger)) {
        throw new RangeError("SkillEffectV1.damageTrigger requires a damaging zone and entry_only or entry_and_tick");
      }
      output.damageTrigger = value.damageTrigger;
    }
    if (value.persistAfterRecall !== undefined) {
      if (typeof value.persistAfterRecall !== "boolean") {
        throw new TypeError("SkillEffectV1.persistAfterRecall must be boolean");
      }
      if (value.persistAfterRecall && output.tickEffect.kind !== "apply_status") {
        throw new RangeError("persistAfterRecall requires a status zone in V1");
      }
      output.persistAfterRecall = value.persistAfterRecall;
    }
    if (output.tickEffect.kind === "apply_status") {
      output.statusBehavior = requiredString(
        value.statusBehavior ?? "while_inside",
        "SkillEffectV1.statusBehavior"
      );
      if (!["while_inside", "on_enter"].includes(output.statusBehavior)) {
        throw new RangeError("Unsupported SkillEffectV1.statusBehavior: " + output.statusBehavior);
      }
    } else if (value.statusBehavior != null) {
      throw new TypeError("SkillEffectV1.statusBehavior is only valid for status zones");
    }
  }

  return Object.freeze(output);
}
