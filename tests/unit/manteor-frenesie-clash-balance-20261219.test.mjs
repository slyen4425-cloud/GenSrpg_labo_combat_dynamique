import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";

import { importCaptureTransferJsonV1 } from "../../src/adapters/input/capture/capture-entity-transfer-v1.js";
import { normalizeSkillDefinition } from "../../src/contracts/skill-definition.js";
import { normalizeStatusEffectV1 } from "../../src/contracts/status-effect-v1.js";
import { effectiveApproachTimingMs } from "../../src/core/combat/combat-timing.js";
import { createStatusEffectRuntimeInstanceV1 } from "../../src/core/combat/status-effect-instance-v1.js";
import { planSkillOutcomeFx } from "../../src/core/fx/skill-fx-plan.js";
import { createCombatSession } from "../../src/core/combat/combat-session.js";
import { createCombatRuntime } from "../../src/core/combat/combat-runtime.js";
import { isPureBeneficialAllySkillV1 } from "../../src/contracts/skill-beneficial-contact-v1.js";

const showcase = new URL("../../data/capture/showcase/", import.meta.url);
const skill = async id => importCaptureTransferJsonV1(
  await readFile(new URL(id + ".capture-skill-transfer-v1.json", showcase), "utf8")
).value.draft.definition;

test("Manteor compétence 4 : 20 dégâts et ralentit les projectiles de la cible (pas ses approches)", async () => {
  const def = normalizeSkillDefinition(await skill("manteor-poussiere-d-ailes"));
  const damage = def.effects.find(e => e.kind === "damage");
  assert.equal(damage.amount, 20);
  const status = def.effects.find(e => e.kind === "apply_status").status;
  assert.equal(status.kind, "approach_time_modifier");
  assert.equal(status.appliesTo, "projectile");
  assert.equal(status.modifierPct, 30);
});

test("Manteor ultime : 70 dégâts, ignore la Défense, 20 dégâts aux réserves", async () => {
  const def = normalizeSkillDefinition(await skill("manteor-moisson-des-sept-lames"));
  const main = def.effects.find(e => e.kind === "damage" && e.targetScope === "target");
  const reserves = def.effects.find(e => e.kind === "damage" && e.targetScope === "all_enemy_reserves");
  assert.equal(main.amount, 70);
  assert.equal(main.ignoreDamageReductionPct, 100);
  assert.equal(reserves.amount, 20);
  assert.equal(reserves.ignoreDamageReductionPct, 100);
  assert.equal(def.loadoutSlot, "ultimate");
});

test("approach_time_modifier appliesTo : approche, projectile ou les deux", () => {
  assert.throws(() => normalizeStatusEffectV1({ id: "x", kind: "approach_time_modifier",
    polarity: "detrimental", durationModel: "time_ms", durationMs: 1000, stacking: "refresh", maxStacks: 1,
    modifierPct: 30, appliesTo: "beam" }), /appliesTo/);
  const instance = appliesTo => createStatusEffectRuntimeInstanceV1({
    definition: { id: "slow-" + (appliesTo ?? "legacy"), kind: "approach_time_modifier",
      polarity: "detrimental", durationModel: "time_ms", durationMs: 6000, modifierPct: 30, stacking: "refresh", maxStacks: 1,
      ...(appliesTo ? { appliesTo } : {}) },
    sourceActorId: "manteor", appliedAtMs: 0
  });
  const timing = (form, approachMode, appliesTo) => effectiveApproachTimingMs({
    baseMs: 1000, form, approachMode, statusEffects: [instance(appliesTo)], atMs: 100
  });
  // Historical statuses (no appliesTo) keep slowing approaches only.
  assert.equal(timing("contact", "ground", undefined), 1300);
  assert.equal(timing("projectile", "none", undefined), 1000);
  assert.equal(timing("projectile", "none", "projectile"), 1300);
  assert.equal(timing("contact", "aerial", "projectile"), 1000);
  assert.equal(timing("projectile", "none", "all"), 1300);
  assert.equal(timing("contact", "ground", "all"), 1300);
  // Permanent creature approach bonus never touches projectiles.
  assert.equal(effectiveApproachTimingMs({ baseMs: 1000, form: "projectile",
    approachMode: "none", permanentPct: -15 }), 1000);
});

test("Frénésie carnassière : une vraie approche au sol (sinon RATÉ) et des dégâts de rang 4", async () => {
  const def = normalizeSkillDefinition(await skill("selachombre-frenesie-carnassiere"));
  assert.equal(def.approachMode, "ground");
  assert.ok(def.travelMs >= 500, "an approach of 0 ms ends before any visible contact: always a miss");
  const [bite, iceBonus] = def.channeling.effects;
  assert.equal(bite.amount * def.channeling.maxTicks, 36);
  assert.equal((bite.amount + iceBonus.amount) * def.channeling.maxTicks, 48);
});

test("Aucune attaque au contact au sol du Showcase n'a une approche de 0 ms", async () => {
  const offenders = [];
  for (const name of await readdir(showcase)) {
    if (!name.endsWith(".capture-skill-transfer-v1.json")) continue;
    const def = importCaptureTransferJsonV1(await readFile(new URL(name, showcase), "utf8")).value.draft.definition;
    if (def.form !== "contact" || def.approachMode !== "ground") continue;
    if (isPureBeneficialAllySkillV1(normalizeSkillDefinition(def))) continue;
    if (!(Number(def.travelMs) > 0)) offenders.push(def.id);
  }
  assert.deepEqual(offenders, []);
});

test("Runtime visible : une approche au sol terminée sans contact est un RATÉ (cause du bug Frénésie)", () => {
  const fighter = id => ({ id, maxHp: 100, initialHp: 100, maxEnergy: 30, initialEnergy: 30,
    energyChargeAmount: 0, energyChargeIntervalMs: 2000, movementEnergyPerStep: 0 });
  const session = createCombatSession({ distance: "medium", fighters: ["player", "enemy"].map(fighter),
    battleFormat: { teamOf: id => id === "enemy" ? "opposing" : "local" } });
  const strike = normalizeSkillDefinition({ id: "zero-travel-contact", name: "Contact", category: "offensive",
    form: "contact", approachMode: "ground", targetRelations: ["enemy"], energyCost: 0,
    preparationMs: 0, travelMs: 0, recoveryMs: 0, cooldownMs: 0, effect: { damage: 15, heal: 0 } });
  let clock = 1000, pending = () => {};
  const resolved = [];
  const runtime = createCombatRuntime({ session, groundContactResolution: "visible", tickMs: 25,
    now: () => clock, onResolved: r => resolved.push(r),
    setTimer: f => { pending = f; return 1; }, clearTimer: () => { pending = () => {}; } });
  try {
    runtime.start();
    assert.equal(runtime.startSkill({ actorId: "player", targetId: "enemy", skill: strike }).ok, true);
    clock += 50; pending();
    runtime.reportGroundApproachEnd({ actorId: "player", targetId: "enemy", skillId: strike.id });
    assert.equal(resolved.at(-1)?.outcome, "evaded");
    assert.equal(session.snapshot().fighters.enemy.hp, 100);
  } finally { runtime.dispose(); }
});

const clashResolution = ({ actorId, otherActorId, survivorActorId }) => ({
  ok: true, actorId, targetId: otherActorId, skillId: actorId + "-bolt", outcome: "clashed",
  clash: { otherActorId, otherSkillId: otherActorId + "-bolt", survivorActorId, progress: 0.4 },
  events: [{ type: "projectile-clash", actorId, otherActorId, otherSkillId: otherActorId + "-bolt",
    survivorActorId, progress: 0.4 }]
});

test("Collision de projectiles : le perdant affiche toujours l'impact, quel que soit son camp", () => {
  for (const [loser, winner] of [["player", "opponent"], ["opponent", "player"]]) {
    const plans = planSkillOutcomeFx({ resolution: clashResolution({
      actorId: loser, otherActorId: winner, survivorActorId: winner }), actorSlot: loser, targetSlot: winner });
    assert.equal(plans.length, 1, loser + " losing must still show an impact");
    assert.equal(plans[0].type, "clash-impact");
    assert.equal(plans[0].fallbackSkillId, winner + "-bolt");
  }
});

test("Collision mutuelle : un seul impact (pas de doublon)", () => {
  const count = ["player", "opponent"].map(actorId => {
    const other = actorId === "player" ? "opponent" : "player";
    return planSkillOutcomeFx({ resolution: clashResolution({ actorId, otherActorId: other,
      survivorActorId: null }), actorSlot: actorId, targetSlot: other }).length;
  });
  assert.equal(count[0] + count[1], 1);
});

function fakeArena() {
  const nodes = [];
  const doc = { createElement() {
    const node = { className: "", dataset: {}, style: {}, append() {}, remove() {} };
    return node;
  } };
  return { nodes, arena: { ownerDocument: doc, append(n) { nodes.push(n); },
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 400, height: 300 }) } };
}
const anchors = {
  player: { getBoundingClientRect: () => ({ left: 40, top: 220, width: 40, height: 40 }) },
  opponent: { getBoundingClientRect: () => ({ left: 300, top: 120, width: 40, height: 40 }) }
};

test("Impact de collision : sprite de l'autre projectile, sinon éclat générique", async () => {
  const { createDomSkillFxRenderer } = await import("../../src/adapters/renderer/dom-skill-fx.js");
  const animate = () => ({ finished: new Promise(() => {}), cancel() {} });
  const sprite = { url: "data:image/png;base64,AA==", displayScale: 1 };

  const a = fakeArena();
  createDomSkillFxRenderer({ arena: a.arena, anchors, animate,
    presentationForSkill: id => id === "opponent-bolt" ? { impact: sprite } : null
  }).play({ type: "clash-impact", skillId: "player-bolt", fallbackSkillId: "opponent-bolt",
    fromSlot: "player", targetSlot: "opponent", progress: 0.5, durationMs: 520 });
  assert.ok(a.nodes.some(n => n.dataset.skillFx === "clash-impact" && n.dataset.clashBurst !== "generic"),
    "uses the other projectile's impact sprite");

  const b = fakeArena();
  createDomSkillFxRenderer({ arena: b.arena, anchors, animate, presentationForSkill: () => null })
    .play({ type: "clash-impact", skillId: "player-bolt", fallbackSkillId: "opponent-bolt",
      fromSlot: "player", targetSlot: "opponent", progress: 0.5, durationMs: 520 });
  assert.ok(b.nodes.some(n => n.dataset.clashBurst === "generic"), "generic burst when no sprite exists");
});
