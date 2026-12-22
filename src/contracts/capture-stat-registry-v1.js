export const CAPTURE_STAT_REGISTRY_V1_SCHEMA =
  "capture-stat-registry-v1";

const TOP_LEVEL_FIELDS = new Set([
  "schema",
  "stats"
]);

const STAT_FIELDS = new Set([
  "id",
  "label",
  "damageChannel",
  "resistanceChannel",
  "damagePctPerPoint",
  "resistancePctPerPoint",
  "chargeTimeReductionPctPerPoint",
  "cooldownReductionPctPerPoint",
  "damageReductionPctPerPoint",
  "outgoingDamagePctPerPoint",
  "maxHpPerPoint",
  "energyRegenPerPoint",
  "maxEnergyPerPoint",
  "healPctPerPoint",
  "movementSpeedPctPerPoint",
  "maxValue",
  "icon",
  "iconAssetId"
]);

const OPTIONAL_PER_POINT_FIELDS = Object.freeze([
  "energyRegenPerPoint",
  "maxEnergyPerPoint",
  "healPctPerPoint",
  "movementSpeedPctPerPoint"
]);

function objectValue(value, field) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new TypeError(field + " must be an object");
  }
  return value;
}

function assertKnownFields(value, allowed, field) {
  for (const key of Object.keys(value)) {
    if (!allowed.has(key)) {
      throw new TypeError(field + " contains unknown field: " + key);
    }
  }
}

function requiredString(value, field) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new TypeError(field + " must be a non-empty string");
  }
  return value.trim();
}

function optionalString(value, field) {
  return value == null
    ? null
    : requiredString(value, field);
}

function nonNegativeNumber(value, field, fallback = 0) {
  const number = Number(value ?? fallback);
  if (!Number.isFinite(number) || number < 0) {
    throw new RangeError(
      field + " must be a non-negative finite number"
    );
  }
  return number;
}

function positiveNumber(value, field) {
  const number = Number(value);
  if (!Number.isFinite(number) || number <= 0) {
    throw new RangeError(field + " must be a positive finite number");
  }
  return number;
}

const STAT_ICON_MAX_CODE_POINTS = 8;

function optionalIconFields(value, field) {
  const out = {};
  if (value.icon != null) {
    if (typeof value.icon !== "string") {
      throw new TypeError(field + ".icon must be a string");
    }
    const icon = value.icon.trim();
    if ([...icon].length > STAT_ICON_MAX_CODE_POINTS) {
      throw new RangeError(
        field + ".icon is too long (" + STAT_ICON_MAX_CODE_POINTS + " max)"
      );
    }
    if (icon !== "") out.icon = icon;
  }
  if (value.iconAssetId != null) {
    if (typeof value.iconAssetId !== "string") {
      throw new TypeError(field + ".iconAssetId must be a string");
    }
    const assetId = value.iconAssetId.trim();
    if (assetId !== "") out.iconAssetId = assetId;
  }
  return out;
}

function normalizeStat(raw, index) {
  const field = "stats[" + index + "]";
  const value = objectValue(raw, field);
  assertKnownFields(value, STAT_FIELDS, field);

  const damageChannel = optionalString(
    value.damageChannel,
    field + ".damageChannel"
  );
  const resistanceChannel = optionalString(
    value.resistanceChannel,
    field + ".resistanceChannel"
  );

  return Object.freeze({
    id: requiredString(value.id, field + ".id"),
    label: requiredString(value.label, field + ".label"),
    damageChannel,
    resistanceChannel,
    damagePctPerPoint:
      damageChannel === null
        ? 0
        : nonNegativeNumber(
            value.damagePctPerPoint,
            field + ".damagePctPerPoint",
            1
          ),
    resistancePctPerPoint:
      resistanceChannel === null
        ? 0
        : nonNegativeNumber(
            value.resistancePctPerPoint,
            field + ".resistancePctPerPoint",
            1
          ),
    chargeTimeReductionPctPerPoint:
      nonNegativeNumber(
        value.chargeTimeReductionPctPerPoint,
        field + ".chargeTimeReductionPctPerPoint",
        0
      ),
    maxHpPerPoint:
      nonNegativeNumber(
        value.maxHpPerPoint,
        field + ".maxHpPerPoint",
        0
      ),
    // Optional icon chosen in the stat editor (21 December 2026): a short
    // emoji/text (« 🔮 ») and/or an icon of the shared asset catalog. Written
    // only when set, so older registries keep their exact shape. Display
    // order: catalog icon, then emoji, then the published default icon.
    ...optionalIconFields(value, field),
    // Optional author cap on the stat value (e.g. endurance 100). Absent or
    // null = no limit. The stat-values contract applies it everywhere.
    ...(value.maxValue != null
      ? {maxValue:positiveNumber(value.maxValue,field+".maxValue")}
      : {}),
    // Skill cooldown reduction (%) per point. Optional: absent = 0 and the
    // field stays absent so older registries keep their exact shape.
    // Optional effects of 20 December 2026 (written only when authored):
    // skill resource gained per turn/tick, resource pool, healing done and
    // movement speed (shorter approach/dash travel).
    ...Object.fromEntries(OPTIONAL_PER_POINT_FIELDS
      .filter(key=>Object.prototype.hasOwnProperty.call(value,key))
      .map(key=>[key,nonNegativeNumber(value[key],field+"."+key,0)])),
    ...(Object.prototype.hasOwnProperty.call(value,"cooldownReductionPctPerPoint")
      ? {cooldownReductionPctPerPoint:nonNegativeNumber(value.cooldownReductionPctPerPoint,field+".cooldownReductionPctPerPoint",0)}
      : {}),
    ...(Object.prototype.hasOwnProperty.call(value,"outgoingDamagePctPerPoint")
      ? {outgoingDamagePctPerPoint:nonNegativeNumber(value.outgoingDamagePctPerPoint,field+".outgoingDamagePctPerPoint",0)}
      : {}),
    ...(
      Object.prototype.hasOwnProperty.call(
        value,
        "damageReductionPctPerPoint"
      )
        ? {
            damageReductionPctPerPoint:
              nonNegativeNumber(
                value.damageReductionPctPerPoint,
                field + ".damageReductionPctPerPoint",
                0
              )
          }
        : {}
    )
  });
}

export function normalizeCaptureStatRegistryV1(input) {
  const value = objectValue(input, "CaptureStatRegistryV1");
  assertKnownFields(
    value,
    TOP_LEVEL_FIELDS,
    "CaptureStatRegistryV1"
  );

  if (value.schema !== CAPTURE_STAT_REGISTRY_V1_SCHEMA) {
    throw new RangeError(
      "schema must be " + CAPTURE_STAT_REGISTRY_V1_SCHEMA
    );
  }

  if (!Array.isArray(value.stats)) {
    throw new TypeError("stats must be an array");
  }

  const stats = value.stats.map(normalizeStat);
  const ids = stats.map((entry) => entry.id);

  if (new Set(ids).size !== ids.length) {
    throw new RangeError("stats must not contain duplicate ids");
  }

  return Object.freeze({
    schema: CAPTURE_STAT_REGISTRY_V1_SCHEMA,
    stats: Object.freeze(stats)
  });
}

export function captureStatDefinitionForIdV1(
  registryInput,
  statId
) {
  const registry =
    normalizeCaptureStatRegistryV1(registryInput);
  const id = requiredString(statId, "statId");
  return (
    registry.stats.find((entry) => entry.id === id) ??
    null
  );
}

// Speed rule of 20 December 2026 (author decision): each Speed point reduces
// creature charge time by 0.25 % (was 1 %) and skill cooldowns by 0.1 %.
export const CAPTURE_SPEED_RULE_20261220 = Object.freeze({
  statId: "speed",
  legacyChargeTimeReductionPctPerPoint: 1,
  chargeTimeReductionPctPerPoint: 0.25,
  cooldownReductionPctPerPoint: 0.1
});

// Saved universes carry their own copy of the registry. Upgrade ONLY the
// untouched historical default (speed = 1 % of charge, no cooldown field):
// a value the author already customised, or a registry saved after this rule
// (it has the cooldown field), is kept exactly as it is and stays editable.
export function upgradeCaptureStatRegistrySpeedRuleV1(input) {
  if (!input || typeof input !== "object" || !Array.isArray(input.stats)) {
    return input;
  }
  const rule = CAPTURE_SPEED_RULE_20261220;
  let changed = false;
  const stats = input.stats.map((stat) => {
    if (
      !stat || typeof stat !== "object" ||
      stat.id !== rule.statId ||
      Object.prototype.hasOwnProperty.call(stat, "cooldownReductionPctPerPoint") ||
      Number(stat.chargeTimeReductionPctPerPoint) !==
        rule.legacyChargeTimeReductionPctPerPoint
    ) {
      return stat;
    }
    changed = true;
    return {
      ...stat,
      chargeTimeReductionPctPerPoint: rule.chargeTimeReductionPctPerPoint,
      cooldownReductionPctPerPoint: rule.cooldownReductionPctPerPoint
    };
  });
  return changed ? { ...input, stats } : input;
}
