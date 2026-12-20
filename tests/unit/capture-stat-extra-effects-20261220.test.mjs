import test from "node:test";
import assert from "node:assert/strict";
import { normalizeCaptureStatRegistryV1 } from "../../src/contracts/capture-stat-registry-v1.js";
import { projectCaptureStatEffectsV1 } from "../../src/core/combat/capture-stat-effects-v1.js";
import { adaptCaptureCreatureToFighterConfig } from "../../src/adapters/input/capture/capture-creature-to-fighter-config.js";
import { createCombatState, advanceCombatTime } from "../../src/core/combat/combat-state.js";
import { applyCombatHealV1, healerAmountV1 } from "../../src/core/combat/combat-damage-application-v1.js";
import { captureStatEffectSummaryV1 } from "../../src/ui/capture-stat-effect-summary-v1.js";

const registry = (stats) => ({ schema: "capture-stat-registry-v1", stats });
const intel = (extra = {}) => ({
  id: "intelligence", label: "Intelligence", damageChannel: null, resistanceChannel: null,
  damagePctPerPoint: 0, resistancePctPerPoint: 0, ...extra
});

test("new per-point effects are optional, validated and never written when absent", () => {
  const plain = normalizeCaptureStatRegistryV1(registry([intel()]));
  for (const key of ["energyRegenPerPoint", "maxEnergyPerPoint", "healPctPerPoint", "movementSpeedPctPerPoint"])
    assert.equal(Object.hasOwn(plain.stats[0], key), false, key);
  const full = normalizeCaptureStatRegistryV1(registry([intel({
    energyRegenPerPoint: 0.05, maxEnergyPerPoint: 0.2, healPctPerPoint: 1, movementSpeedPctPerPoint: 0.5
  })]));
  assert.equal(full.stats[0].energyRegenPerPoint, 0.05);
  assert.throws(() => normalizeCaptureStatRegistryV1(registry([intel({ healPctPerPoint: -1 })])), /non-negative/);
});

test("an Intelligence stat feeds mana pool, mana per turn, healing and movement", () => {
  const effects = projectCaptureStatEffectsV1({
    registry: registry([intel({ energyRegenPerPoint: 0.05, maxEnergyPerPoint: 0.2, healPctPerPoint: 1, movementSpeedPctPerPoint: 0.5 })]),
    statValues: { schema: "capture-creature-stat-values-v1", creatureId: "c", values: { intelligence: 20 } }
  });
  assert.equal(effects.energyRegen, 1);
  assert.equal(effects.maxEnergy, 4);
  assert.equal(effects.healPct, 20);
  assert.equal(effects.movementSpeedPct, 10);

  const config = adaptCaptureCreatureToFighterConfig({
    id: "crea", name: "Créa",
    combat: {
      maxHp: 10, maxEnergy: 10, initialEnergy: 0, energyChargeAmount: 1, energyChargeIntervalMs: 2000,
      approachTimeModifierPct: 0,
      statEffects: { damagePctByChannel: {}, resistancePctByChannel: {}, chargeTimeReductionPct: 0,
        energyRegen: 1, maxEnergy: 4, healPct: 20, movementSpeedPct: 10 }
    }
  });
  assert.equal(config.maxEnergy, 14);
  assert.equal(config.energyChargeAmount, 2);
  assert.equal(config.outgoingHealPct, 20);
  assert.equal(config.approachTimeModifierPct, -10);
});

test("without the new effects a fighter is exactly as before (Monster InvoC)", () => {
  const config = adaptCaptureCreatureToFighterConfig({
    id: "crea", name: "Créa",
    combat: { maxHp: 10, maxEnergy: 10, energyChargeAmount: 1,
      statEffects: { damagePctByChannel: {}, resistancePctByChannel: {}, chargeTimeReductionPct: 0 } }
  });
  assert.equal(config.maxEnergy, 10);
  assert.equal(config.energyChargeAmount, 1);
  assert.equal(Object.hasOwn(config, "outgoingHealPct"), false);
  assert.equal(Object.hasOwn(config, "approachTimeModifierPct"), false);
});

test("mana per turn really refills faster, and healing done is boosted", () => {
  let state = createCombatState({ fighters: [
    { id: "a", maxHp: 100, initialHp: 40, maxEnergy: 10, initialEnergy: 0, energyChargeAmount: 2, energyChargeIntervalMs: 2000, outgoingHealPct: 50 },
    { id: "b", maxHp: 100, maxEnergy: 10, initialEnergy: 0, energyChargeAmount: 1, energyChargeIntervalMs: 2000 }
  ] });
  state = advanceCombatTime(state, 2000);
  assert.equal(state.fighters.a.energy, 2);
  assert.equal(state.fighters.b.energy, 1);
  assert.equal(healerAmountV1(state, "a", 10), 15);
  assert.equal(healerAmountV1(state, "b", 10), 10);
  const healed = applyCombatHealV1({ state, targetActorId: "a", amount: healerAmountV1(state, "a", 10) });
  assert.equal(healed.state.fighters.a.hp, 55);
});

test("the stat summary lists the new effects", () => {
  const summary = captureStatEffectSummaryV1({
    definition: intel({ energyRegenPerPoint: 0.05, healPctPerPoint: 1 }), points: 20
  });
  const text = JSON.stringify(summary);
  assert.match(text, /énergie par tour/);
  assert.match(text, /soins prodigués/);
});
