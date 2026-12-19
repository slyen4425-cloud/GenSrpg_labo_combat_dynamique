import {projectStatusEffectInfoV1} from "./status-effect-info-v1.js";

// Render Adapter only: short, readable combat callouts.
// - a skill announcement above its caster when the skill starts;
// - short effect texts next to the target (new buff/debuff, block, immunity).
// It reads the native state/resolutions it is given; it never owns a rule,
// a gameplay timer or a status. Every node is removed on finish/dispose.

export const COMBAT_CALLOUTS_V1 = Object.freeze({
  announceMs: 1400,
  effectMs: 1300,
  maxEffectsPerActor: 3,
  maxEffectChars: 28
});

const OUTCOME_LABELS_V1 = Object.freeze({
  blocked: "Bloqué",
  immune: "Immunisé",
  reflected: "Renvoyé",
  countered: "Contré"
});

const TONES_V1 = Object.freeze({
  skill: {color: "#fff4c2", border: "rgba(255, 214, 102, 0.75)"},
  buff: {color: "#b8ffcf", border: "rgba(92, 214, 140, 0.7)"},
  debuff: {color: "#ffc2c2", border: "rgba(240, 96, 96, 0.7)"},
  neutral: {color: "#e9f2f7", border: "rgba(255, 255, 255, 0.35)"}
});

// Readable fallback when an authored status has no label (its ID may be a
// technical name such as "status"). The authored label always wins.
const STATUS_KIND_LABELS_V1 = Object.freeze({
  stat_modifier: "Stats",
  outgoing_damage_modifier: "Dégâts infligés",
  incoming_damage_channel_modifier: "Dégâts reçus",
  incoming_effect_modifier: "Effets reçus",
  approach_time_modifier: "Temps d'approche",
  energy_regen_modifier: "Régén. d'énergie",
  skill_cooldown_rate_modifier: "Recharge",
  heal_inversion: "Soins inversés",
  stack_counter: "Cumul",
  damage_over_time: "Dégâts sur la durée",
  heal_over_time: "Soin sur la durée",
  shield: "Bouclier",
  damage_reflection: "Renvoi de dégâts",
  projectile_mirror: "Miroir",
  auto_dodge: "Esquive auto",
  triggered_buff: "Bonus déclenché",
  immunity: "Immunité",
  immobilize: "Immobilisé",
  roster_lock: "Changement bloqué",
  silence: "Silence",
  stun: "Étourdi",
  taunt: "Provocation",
  decoy: "Leurre"
});
const MODIFIER_KINDS_V1 = new Set(["stat_modifier", "outgoing_damage_modifier",
  "incoming_damage_channel_modifier", "incoming_effect_modifier", "approach_time_modifier",
  "energy_regen_modifier", "skill_cooldown_rate_modifier"]);

export function statusCalloutNameV1(definition, polarity = definition?.polarity) {
  if (typeof definition?.label === "string" && definition.label.trim()) return definition.label.trim();
  const base = STATUS_KIND_LABELS_V1[definition?.kind];
  if (!base) return null;
  if (!MODIFIER_KINDS_V1.has(definition.kind)) return base;
  return base + (polarity === "beneficial" ? " ↑" : polarity === "detrimental" ? " ↓" : "");
}

export function combatOutcomeCalloutV1(outcome) {
  return Object.hasOwn(OUTCOME_LABELS_V1, outcome) ? OUTCOME_LABELS_V1[outcome] : null;
}

function shortText(text, max = COMBAT_CALLOUTS_V1.maxEffectChars) {
  const value = String(text ?? "").replace(/\s+/g, " ").trim();
  return value.length > max ? value.slice(0, max - 1).trimEnd() + "…" : value;
}

/**
 * Pure: compares two snapshots of fighters' statuses and returns the
 * callouts for statuses that appeared (or gained stacks) in `next`.
 */
export function diffCombatStatusCalloutsV1(previous, state, {resolveSkillDefinition = () => null} = {}) {
  const seen = new Map();
  const callouts = [];
  for (const [actorId, fighter] of Object.entries(state?.fighters ?? {})) {
    const statuses = Array.isArray(fighter?.statusEffects) ? fighter.statusEffects : [];
    for (const instance of statuses) {
      const statusId = String(instance?.definition?.id ?? "").trim();
      if (!statusId) continue;
      const key = actorId + "|" + statusId + "|" + (instance?.sourceSkillId ?? "");
      const stacks = Math.max(1, Math.floor(Number(instance?.stacks) || 1));
      seen.set(key, stacks);
      if (previous === null) continue;
      const before = previous.get(key);
      if (before !== undefined && stacks <= before) continue;
      const polarity = instance?.definition?.polarity;
      let name = statusCalloutNameV1(instance.definition, polarity);
      if (name === null) try {
        name = projectStatusEffectInfoV1({
          instance, elapsedMs: Number(state?.elapsedMs) || 0,
          sourceSkill: instance?.sourceSkillId ? resolveSkillDefinition(instance.sourceSkillId) : null,
          fighter
        }).statusName;
      } catch {
        continue;
      }
      callouts.push(Object.freeze({
        actorId, statusId,
        text: shortText(name + (stacks > 1 ? " ×" + stacks : "")),
        tone: polarity === "beneficial" ? "buff" : polarity === "detrimental" ? "debuff" : "neutral"
      }));
    }
  }
  return {seen, callouts: Object.freeze(callouts)};
}

export function createDomCombatCalloutsV1({arena, anchorFor, resolveSkillDefinition = () => null} = {}) {
  if (!arena?.ownerDocument) throw new TypeError("Arène de combat requise");
  if (typeof anchorFor !== "function") throw new TypeError("anchorFor requis");
  const doc = arena.ownerDocument;
  const active = new Set();
  const effectsByActor = new Map();
  let statusMemory = null;
  let disposed = false;

  function remove(record) {
    if (!active.delete(record)) return;
    record.animation?.cancel?.();
    record.node.remove();
    const list = effectsByActor.get(record.actorId);
    if (list) {
      const index = list.indexOf(record);
      if (index >= 0) list.splice(index, 1);
    }
  }

  function place(actorId, kind, text, tone) {
    if (disposed || !text) return null;
    const anchor = anchorFor(actorId);
    if (!anchor?.getBoundingClientRect) return null;
    const a = arena.getBoundingClientRect();
    const r = anchor.getBoundingClientRect();
    if (!(a.width > 0 && a.height > 0 && r.width > 0 && r.height > 0)) return null;
    const node = doc.createElement("span");
    node.className = "combat-callout combat-callout--" + kind;
    node.dataset.combatCallout = kind;
    node.dataset.calloutActor = actorId;
    node.dataset.calloutTone = tone;
    node.setAttribute("aria-hidden", "true");
    node.textContent = text;
    const colors = TONES_V1[tone] ?? TONES_V1.neutral;
    const skill = kind === "skill";
    // Inline presentation so every page that mounts the combat shows the
    // same compact label, without a stylesheet dependency.
    Object.assign(node.style, {
      position: "absolute", zIndex: "12", pointerEvents: "none", whiteSpace: "nowrap",
      transform: "translate(-50%, -100%)", padding: skill ? "0.14rem 0.5rem" : "0.08rem 0.36rem",
      borderRadius: "999px", border: "1px solid " + colors.border,
      background: "rgba(5, 15, 20, 0.78)", color: colors.color,
      font: (skill ? "800 " : "700 ") + (skill ? "clamp(0.66rem, 2.2vw, 0.92rem)" : "clamp(0.6rem, 1.9vw, 0.8rem)") + "/1.1 system-ui, sans-serif",
      textShadow: "0 0.06rem 0.18rem rgba(0, 0, 0, 0.8)", maxWidth: "45%",
      overflow: "hidden", textOverflow: "ellipsis"
    });
    const x = Math.max(24, Math.min(a.width - 24, r.left + r.width / 2 - a.left));
    let y;
    const record = {node, actorId, animation: null};
    if (skill) {
      y = r.top - a.top + Math.min(8, r.height * 0.05);
    } else {
      const list = effectsByActor.get(actorId) ?? [];
      effectsByActor.set(actorId, list);
      while (list.length >= COMBAT_CALLOUTS_V1.maxEffectsPerActor) remove(list[0]);
      // Side of the model, stacked downward, so the damage number above
      // the model and the model itself stay visible.
      y = r.top - a.top + r.height * 0.3 + list.length * 18;
      list.push(record);
    }
    node.style.left = x + "px";
    node.style.top = Math.max(14, Math.min(a.height - 4, y)) + "px";
    arena.append(node);
    active.add(record);
    const duration = skill ? COMBAT_CALLOUTS_V1.announceMs : COMBAT_CALLOUTS_V1.effectMs;
    if (typeof node.animate === "function") {
      record.animation = node.animate([
        {opacity: 0, translate: "0 0.3rem"},
        {opacity: 1, translate: "0 0", offset: 0.12},
        {opacity: 1, translate: "0 -0.2rem", offset: 0.78},
        {opacity: 0, translate: "0 -0.6rem"}
      ], {duration, easing: "ease-out", fill: "forwards"});
      Promise.resolve(record.animation.finished).then(() => remove(record), () => remove(record));
    } else {
      doc.defaultView?.setTimeout(() => remove(record), duration);
    }
    return node;
  }

  return Object.freeze({
    announceSkill({actorId, name}) {
      return place(actorId, "skill", shortText(name, 32), "skill");
    },
    showEffect({actorId, text, tone = "neutral"}) {
      return place(actorId, "effect", shortText(text), tone);
    },
    showOutcome({targetId, outcome}) {
      const text = combatOutcomeCalloutV1(outcome);
      return text ? place(targetId, "effect", text, "neutral") : null;
    },
    // Called with each rendered native state; the first call only memorises.
    observeStatuses(state) {
      if (disposed) return [];
      const {seen, callouts} = diffCombatStatusCalloutsV1(statusMemory, state, {resolveSkillDefinition});
      statusMemory = seen;
      for (const callout of callouts) place(callout.actorId, "effect", callout.text, callout.tone);
      return callouts;
    },
    activeCount: () => active.size,
    dispose() {
      if (disposed) return;
      disposed = true;
      for (const record of [...active]) remove(record);
      effectsByActor.clear();
    }
  });
}
