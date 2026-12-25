import { normalizeCreaturePresentationBindingV9 } from "./creature-presentation-binding-v9.js";
import { normalizeCreaturePresentationBindingV12 } from "./creature-presentation-binding-v12.js";

export const CREATURE_PRESENTATION_BINDING_V13_VERSION = 13;

function viewScales(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new TypeError("channelScaleByView expected");
  const out = {};
  for (const [view, value] of Object.entries(raw)) {
    if (view !== "player" && view !== "opponent") throw new TypeError("channelScaleByView unknown view " + view);
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0.1 || value > 8) {
      throw new RangeError("channelScaleByView." + view + " invalid");
    }
    out[view] = value;
  }
  return Object.freeze(out);
}

// Additive: the appearance looping while a skill is channeled, and the one
// played once when the channel ends. Without a size or an offset of their own
// they follow the ones of the attack appearance.
export function normalizeCreaturePresentationBindingV13(input) {
  if (!input || typeof input !== "object" || Array.isArray(input) ||
      input.version !== CREATURE_PRESENTATION_BINDING_V13_VERSION) {
    throw new TypeError("CreaturePresentationBinding V13 expected");
  }
  const { channel, channelBack, channelEnd, channelEndBack, channelPlacement, channelScaleByView,
    ...priorVisual } = input.visual ?? {};
  const base = normalizeCreaturePresentationBindingV12({ ...input, version: 12, visual: priorVisual });
  const hasChannel = channel != null || channelBack != null;
  if (!hasChannel) {
    if (channelEnd != null || channelEndBack != null || channelPlacement != null || channelScaleByView != null) {
      throw new TypeError("channel settings require a channel sprite");
    }
    return Object.freeze({ ...base, version: 13 });
  }
  // Same validated sprite schema as the attack appearance: one authority.
  const { shadowOffset, ...plain } = input;
  const parse = (front, back, placement) => normalizeCreaturePresentationBindingV9({
    ...plain, version: 9,
    visual: {
      front: priorVisual.front, back: priorVisual.back, icon: priorVisual.icon,
      ...(front == null ? {} : { rangedAttack: front }),
      ...(back == null ? {} : { rangedAttackBack: back }),
      ...(placement == null ? {} : { rangedAttackPlacement: placement })
    }
  }).visual;
  const loop = parse(channel, channelBack, channelPlacement);
  const end = channelEnd == null && channelEndBack == null ? null : parse(channelEnd, channelEndBack, null);
  return Object.freeze({ ...base, version: 13, visual: Object.freeze({
    ...base.visual,
    ...(channel == null ? {} : { channel: loop.rangedAttack }),
    ...(channelBack == null ? {} : { channelBack: loop.rangedAttackBack }),
    ...(channelEnd == null ? {} : { channelEnd: end.rangedAttack }),
    ...(channelEndBack == null ? {} : { channelEndBack: end.rangedAttackBack }),
    ...(channelPlacement == null ? {} : { channelPlacement: loop.rangedAttackPlacement }),
    ...(channelScaleByView == null ? {} : { channelScaleByView: viewScales(channelScaleByView) })
  }) });
}
