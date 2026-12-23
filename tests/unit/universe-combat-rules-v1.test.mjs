import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeUniverseCombatRulesV1,resolveUniverseCombatRulesV1,universeCombatOverrideV1
} from "../../src/contracts/universe-combat-rules-v1.js";

test("nothing authored changes nothing in the game", () => {
  assert.equal(normalizeUniverseCombatRulesV1(undefined), null);
  assert.equal(normalizeUniverseCombatRulesV1({ maxEnergy: "", pace: 99 }), null);
  assert.equal(universeCombatOverrideV1({}), null);
});

test("only authored values override the Adventure fight", () => {
  const out = universeCombatOverrideV1({ maxEnergy: 2000, initialEnergy: 50, energyChargeAmount: 0 });
  assert.deepEqual(out.fighter, { maxEnergy: 2000, initialEnergy: 50, energyChargeAmount: 0 });
  assert.deepEqual(out.options, {});
});

test("pace, recall and dodge become native battle options", () => {
  const { options } = universeCombatOverrideV1({ pace: 2, recallSeconds: 3, recallCooldownSeconds: 0 });
  assert.equal(options.skillSpeedMultiplier, 1);
  assert.equal(options.recallPreparationMs, 3000);
  assert.equal(options.gameOptions.recallCooldownMs, 0);
  assert.equal(options.gameOptions.dodge.enabled, false);
  assert.equal(resolveUniverseCombatRulesV1({ maxEnergy: 4, initialEnergy: 9 }).initialEnergy, 4);
});
