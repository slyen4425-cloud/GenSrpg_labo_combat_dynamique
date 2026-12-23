import { normalizeCreaturePresentationBindingV9 } from "./creature-presentation-binding-v9.js";
import { normalizeCreaturePresentationBindingV10 } from "./creature-presentation-binding-v10.js";
import { normalizeCreaturePresentationBindingV11 } from "./creature-presentation-binding-v11.js";

export const CREATURE_PRESENTATION_BINDING_V12_VERSION = 12;

function optionalViewScales(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new TypeError("specialAttackScaleByView expected");
  const out = {};
  for (const [view, value] of Object.entries(raw)) {
    if (view !== "player" && view !== "opponent") throw new TypeError("specialAttackScaleByView unknown view " + view);
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0.1 || value > 8) {
      throw new RangeError("specialAttackScaleByView." + view + " invalid");
    }
    out[view] = value;
  }
  return Object.freeze(out);
}

// Additive: the special-attack appearance (played by the ultimate). Without a
// size or an offset of its own it follows the ones of the attack appearance.
export function normalizeCreaturePresentationBindingV12(input) {
  if (!input || typeof input !== "object" || Array.isArray(input) ||
      input.version !== CREATURE_PRESENTATION_BINDING_V12_VERSION) {
    throw new TypeError("CreaturePresentationBinding V12 expected");
  }
  const { specialAttack, specialAttackBack, specialAttackPlacement, specialAttackScaleByView,
    ...priorVisual } = input.visual ?? {};
  // V11 requires an idle block; without one the V10 rules apply unchanged.
  const hasIdle = priorVisual.idle !== undefined || priorVisual.ko !== undefined;
  const base = hasIdle
    ? normalizeCreaturePresentationBindingV11({ ...input, version: 11, visual: priorVisual })
    : normalizeCreaturePresentationBindingV10({ ...input, version: 10, visual: priorVisual });
  if (specialAttack == null && specialAttackBack == null) {
    if (specialAttackPlacement != null || specialAttackScaleByView != null) {
      throw new TypeError("special attack settings require a special attack sprite");
    }
    return Object.freeze({ ...base, version: 12 });
  }
  // Same validated sprite schema as the attack appearance: one authority.
  const { shadowOffset, ...plain } = input;
  const parsed = normalizeCreaturePresentationBindingV9({
    ...plain, version: 9,
    visual: {
      front: priorVisual.front, back: priorVisual.back, icon: priorVisual.icon,
      ...(specialAttack == null ? {} : { rangedAttack: specialAttack }),
      ...(specialAttackBack == null ? {} : { rangedAttackBack: specialAttackBack }),
      ...(specialAttackPlacement == null ? {} : { rangedAttackPlacement: specialAttackPlacement })
    }
  }).visual;
  return Object.freeze({ ...base, version: 12, visual: Object.freeze({
    ...base.visual,
    ...(specialAttack == null ? {} : { specialAttack: parsed.rangedAttack }),
    ...(specialAttackBack == null ? {} : { specialAttackBack: parsed.rangedAttackBack }),
    ...(specialAttackPlacement == null ? {} : { specialAttackPlacement: parsed.rangedAttackPlacement }),
    ...(specialAttackScaleByView == null ? {} : {
      specialAttackScaleByView: optionalViewScales(specialAttackScaleByView)
    })
  }) });
}
