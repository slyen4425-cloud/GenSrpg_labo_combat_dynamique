import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  buildCaptureBalanceReferenceV1,
  evaluateCaptureCreatureBalanceV1,
  normalizeCaptureBalanceConfigV1
} from "../../src/core/balance/capture-balance-evaluator-v1.js";
import { CAPTURE_SHOWCASE_CREATURE_PRESET_FILES_V1 } from "../../src/catalogs/capture-showcase-creature-presets-v1.js";

const root = path.resolve(import.meta.dirname, "../..");
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
const config = read("data/capture/capture-balance-config.v1.json");
const statRegistry = read("data/capture/monster-capture-stat-registry.v1.json");
const combatRules = { maxEnergy: 12, initialEnergy: 2, energyChargeAmount: 1, energyChargeIntervalMs: 1800 };
const showcase = path.join(root, "data/capture/showcase");
const skillsById = {};
for (const f of fs.readdirSync(showcase).filter(f => f.endsWith("skill-transfer-v1.json"))) {
  const d = JSON.parse(fs.readFileSync(path.join(showcase, f), "utf8")).draft.definition;
  skillsById[d.id] = d;
}
skillsById.claw = read("data/combat/skills/claw.skill.json");
const markersById = Object.fromEntries(read("data/capture/showcase/markers.capture-markers-v1.json").markers.map(m => [m.id, m]));
const records = CAPTURE_SHOWCASE_CREATURE_PRESET_FILES_V1.map(f => read(f));
const byName = name => records.find(r => r.draft.displayName === name);
const ctx = { skillsById, markersById, statRegistry, config };

test("balance config is valid data", () => {
  assert.doesNotThrow(() => normalizeCaptureBalanceConfigV1(config));
  assert.throws(() => normalizeCaptureBalanceConfigV1({ schema: "x" }));
});

test("base is built from the universe's own creatures and is deterministic", () => {
  const ref = buildCaptureBalanceReferenceV1({ records, combatRules, ...ctx });
  assert.equal(ref.ok, true);
  assert.equal(ref.count, records.length);
  const again = buildCaptureBalanceReferenceV1({ records, combatRules, ...ctx });
  assert.deepEqual(again.base, ref.base);
  const a = evaluateCaptureCreatureBalanceV1({ record: byName("Venombre"), reference: ref, ...ctx });
  const b = evaluateCaptureCreatureBalanceV1({ record: byName("Venombre"), reference: ref, ...ctx });
  assert.equal(a.score, b.score);
});

test("audit outliers are flagged against the Monster Invoke base", () => {
  const ref = buildCaptureBalanceReferenceV1({ records, combatRules, ...ctx });
  const strong = evaluateCaptureCreatureBalanceV1({ record: byName("Venombre"), reference: ref, ...ctx });
  const weak = evaluateCaptureCreatureBalanceV1({ record: byName("Sélachombre"), reference: ref, ...ctx });
  assert.equal(strong.verdict, "strong");
  assert.equal(weak.verdict, "weak");
  const scarab = evaluateCaptureCreatureBalanceV1({ record: byName("Scarabacier"), reference: ref, ...ctx });
  assert.ok(scarab.notes.some(n => n.includes("invulnérabilité")));
  const dracendre = evaluateCaptureCreatureBalanceV1({ record: byName("Dracendre"), reference: ref, ...ctx });
  assert.ok(dracendre.notes.some(n => n.includes("effet inversé")));
});

test("the base follows the universe: uniformly stronger monsters keep the same relative scores", () => {
  const ref = buildCaptureBalanceReferenceV1({ records, combatRules, ...ctx });
  const stronger = records.map(r => ({
    ...r,
    draft: { ...r.draft, combat: { ...r.draft.combat, maxHp: (r.draft.combat.maxHp || r.statValues.values.health) * 2 } },
    statValues: { ...r.statValues, values: { ...r.statValues.values, health: r.statValues.values.health * 2 } }
  }));
  const strongRef = buildCaptureBalanceReferenceV1({ records: stronger, combatRules, ...ctx });
  const name = "Vyrâme";
  const normal = evaluateCaptureCreatureBalanceV1({ record: byName(name), reference: ref, ...ctx });
  const inStrongUniverse = evaluateCaptureCreatureBalanceV1({ record: stronger.find(r => r.draft.displayName === name), reference: strongRef, ...ctx });
  assert.ok(Math.abs(normal.score - inStrongUniverse.score) <= 3, normal.score + " vs " + inStrongUniverse.score);
  // The ordinary creature judged against the stronger universe looks weaker.
  const ordinaryInStrong = evaluateCaptureCreatureBalanceV1({ record: byName(name), reference: strongRef, ...ctx });
  assert.ok(ordinaryInStrong.score < normal.score);
});

test("too few creatures: no fake average", () => {
  const ref = buildCaptureBalanceReferenceV1({ records: records.slice(0, 2), combatRules, ...ctx });
  assert.equal(ref.ok, false);
  const res = evaluateCaptureCreatureBalanceV1({ record: records[0], reference: ref, ...ctx });
  assert.equal(res.ok, false);
});

test("skill weights say which equipped skill weighs the most", () => {
  const ref = buildCaptureBalanceReferenceV1({ records, combatRules, ...ctx });
  const res = evaluateCaptureCreatureBalanceV1({ record: byName("Venombre"), reference: ref, withSkillWeights: true, ...ctx });
  assert.equal(res.skillWeights.length, 5);
  assert.ok(res.skillWeights[0].points >= res.skillWeights[4].points);
});

test("recast buffs honour stacking and maxStacks like the combat runtime", () => {
  const ref = buildCaptureBalanceReferenceV1({ records, combatRules, ...ctx });
  const owner = records.find(r => r.loadout.slots.some(s => s.skillId === "furie_bestiale"));
  const score = (stacking, maxStacks) => {
    const skills = structuredClone(skillsById);
    Object.assign(skills.furie_bestiale, { energyCost: 0, maxUsesPerCombat: null, cooldownMs: 3000, effects: [{
      kind: "apply_status", targetScope: "self",
      status: { id: "probe_rage", kind: "outgoing_damage_modifier", modifierPct: 50, durationMs: 60000, stacking, maxStacks } }] });
    return evaluateCaptureCreatureBalanceV1({ record: owner, reference: ref, ...ctx, skillsById: skills }).score;
  };
  const refresh = score("refresh", 1), three = score("stack", 3), many = score("stack", 99);
  assert.ok(refresh < three && three < many, `${refresh} < ${three} < ${many}`);
});

test("explicit zero energy rules are kept, not replaced by defaults", () => {
  const ref = buildCaptureBalanceReferenceV1({ records, combatRules: { maxEnergy: 0, initialEnergy: 0, energyChargeAmount: 0, energyChargeIntervalMs: 1800 }, ...ctx });
  assert.equal(ref.energyRules.max, 0);
  assert.equal(ref.energyRules.chargeAmount, 0);
});

// Charte § 38 (21 December 2026): a custom stat (author's « Ki » giving
// mana) counts through its generic per-point effects, never by name.
test("custom « Ki » stat: evaluated without « non évalué » note and raises the energy criterion", () => {
  const kiRegistry = { ...statRegistry, stats: [...statRegistry.stats, {
    id: "ki", label: "Ki", damageChannel: null, resistanceChannel: null,
    damagePctPerPoint: 0, resistancePctPerPoint: 0, chargeTimeReductionPctPerPoint: 0,
    maxEnergyPerPoint: 0.5, energyRegenPerPoint: 0.05 }] };
  const kiCtx = { ...ctx, statRegistry: kiRegistry };
  const ref = buildCaptureBalanceReferenceV1({ records, combatRules, ...kiCtx });
  const base = byName("Venombre");
  const withKi = ki => ({ ...base, statValues: { ...base.statValues, values: { ...base.statValues.values, ki } } });
  const without = evaluateCaptureCreatureBalanceV1({ record: withKi(0), reference: ref, ...kiCtx });
  const ki = evaluateCaptureCreatureBalanceV1({ record: withKi(40), reference: ref, ...kiCtx });
  assert.ok(!ki.notes.some(n => /non évalué/.test(n)), ki.notes.join(" | "));
  assert.ok(ki.byComp.energy > without.byComp.energy, ki.byComp.energy + " > " + without.byComp.energy);
  assert.ok(ki.score > without.score);
});

// Generic rule (author, 22 December 2026): ANY new stat counts through its
// per-point effects, whatever its name. One arbitrary stat per effect.
test("any new stat with any name counts in the balance through its per-point effects", () => {
  const effects = ["maxEnergyPerPoint", "energyRegenPerPoint", "outgoingDamagePctPerPoint",
    "cooldownReductionPctPerPoint", "healPctPerPoint", "movementSpeedPctPerPoint"];
  const scoreOf = (record, field, points) => {
    const registry = { ...statRegistry, stats: [...statRegistry.stats, {
      id: "zq-stat-auteur", label: "Nom libre", damageChannel: null, resistanceChannel: null,
      damagePctPerPoint: 0, resistancePctPerPoint: 0, chargeTimeReductionPctPerPoint: 0,
      [field]: field === "energyRegenPerPoint" ? 0.05 : 0.5 }] };
    const c = { ...ctx, statRegistry: registry };
    // A bigger pool only pays when the bar can be full: start full here.
    const rules = field === "maxEnergyPerPoint" ? { ...combatRules, startFull: true } : combatRules;
    const ref = buildCaptureBalanceReferenceV1({ records, combatRules: rules, ...c });
    const r = { ...record, statValues: { ...record.statValues,
      values: { ...record.statValues.values, "zq-stat-auteur": points } } };
    return evaluateCaptureCreatureBalanceV1({ record: r, reference: ref, ...c });
  };
  for (const field of effects) {
    const raised = records.some(record => {
      const before = scoreOf(record, field, 0), after = scoreOf(record, field, 40);
      assert.ok(!after.notes.some(n => /non évalué/.test(n) && n.includes("zq-stat-auteur")));
      return after.score > before.score;
    });
    assert.ok(raised, field + " must raise the score of at least one creature");
  }
});
