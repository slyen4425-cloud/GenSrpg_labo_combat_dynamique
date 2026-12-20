import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeCaptureStatRegistryV1,
  upgradeCaptureStatRegistrySpeedRuleV1,
  CAPTURE_SPEED_RULE_20261220
} from "../../src/contracts/capture-stat-registry-v1.js";
import { projectCaptureStatEffectsV1 } from "../../src/core/combat/capture-stat-effects-v1.js";
import { adaptCaptureCreatureToFighterConfig } from "../../src/adapters/input/capture/capture-creature-to-fighter-config.js";
import { createCombatState, withSkillCooldown, skillCooldownRemainingMs } from "../../src/core/combat/combat-state.js";

const speed = (extra = {}) => ({
  id: "speed", label: "Vitesse", damageChannel: null, resistanceChannel: null,
  damagePctPerPoint: 0, resistancePctPerPoint: 0, ...extra
});
const registry = (stats) => ({ schema: "capture-stat-registry-v1", stats });

test("speed rule: 0.25 % charge and 0.1 % cooldown per point", () => {
  assert.deepEqual(
    { ...CAPTURE_SPEED_RULE_20261220 },
    { statId: "speed", legacyChargeTimeReductionPctPerPoint: 1, chargeTimeReductionPctPerPoint: 0.25, cooldownReductionPctPerPoint: 0.1 }
  );
  const effects = projectCaptureStatEffectsV1({
    registry: registry([speed({ chargeTimeReductionPctPerPoint: 0.25, cooldownReductionPctPerPoint: 0.1 })]),
    statValues: { schema: "capture-creature-stat-values-v1", creatureId: "c", values: { speed: 40 } }
  });
  assert.equal(effects.chargeTimeReductionPct, 10);
  assert.equal(effects.cooldownReductionPct, 4);
});

test("cooldown field is optional and validated; absent keeps the old shape", () => {
  const plain = normalizeCaptureStatRegistryV1(registry([speed({ chargeTimeReductionPctPerPoint: 0.5 })]));
  assert.equal(Object.hasOwn(plain.stats[0], "cooldownReductionPctPerPoint"), false);
  assert.throws(() => normalizeCaptureStatRegistryV1(registry([speed({ cooldownReductionPctPerPoint: -1 })])), /non-negative/);
});

test("saved universes: only the untouched historical Speed default is upgraded", () => {
  const legacy = registry([speed({ chargeTimeReductionPctPerPoint: 1 })]);
  const upgraded = upgradeCaptureStatRegistrySpeedRuleV1(legacy);
  assert.equal(upgraded.stats[0].chargeTimeReductionPctPerPoint, 0.25);
  assert.equal(upgraded.stats[0].cooldownReductionPctPerPoint, 0.1);
  // Author-customised value: untouched.
  const custom = registry([speed({ chargeTimeReductionPctPerPoint: 2 })]);
  assert.equal(upgradeCaptureStatRegistrySpeedRuleV1(custom), custom);
  // Saved after the rule (field present, even 0 with charge 1): untouched.
  const chosen = registry([speed({ chargeTimeReductionPctPerPoint: 1, cooldownReductionPctPerPoint: 0 })]);
  assert.equal(upgradeCaptureStatRegistrySpeedRuleV1(chosen), chosen);
  // Other stats never change.
  const other = registry([{ ...speed({ chargeTimeReductionPctPerPoint: 1 }), id: "agilite" }]);
  assert.equal(upgradeCaptureStatRegistrySpeedRuleV1(other), other);
});

test("fighter config turns the stat cooldown reduction into a shorter real cooldown", () => {
  const config = adaptCaptureCreatureToFighterConfig({
    id: "crea", name: "Créa", maxHp: 10,
    combat: {
      maxHp: 10, maxEnergy: 10, initialEnergy: 10,
      statEffects: { damagePctByChannel: {}, resistancePctByChannel: {}, chargeTimeReductionPct: 10, cooldownReductionPct: 4 }
    }
  });
  assert.equal(config.skillCooldownModifierPct, -4);
  assert.equal(config.chargeTimeModifierPct, -10);
});

test("withSkillCooldown applies the fighter's permanent cooldown modifier", () => {
  const base = { hp: 10, maxHp: 10, energy: 0, maxEnergy: 10 };
  const state = createCombatState({
    fighters: [
      { id: "a", name: "A", team: "player", ...base, skillCooldownModifierPct: -4 },
      { id: "b", name: "B", team: "enemy", ...base }
    ]
  });
  const a = withSkillCooldown(state, "a", "s", 30000);
  assert.equal(skillCooldownRemainingMs(a, "a", "s"), 28800);
  const b = withSkillCooldown(state, "b", "s", 30000);
  assert.equal(skillCooldownRemainingMs(b, "b", "s"), 30000);
});

test("saved universe databases and the editor go through the Speed upgrade and expose the cooldown field", async () => {
  const { readFile } = await import("node:fs/promises");
  const db = await readFile(new URL("../../src/contracts/capture-database-v1.js", import.meta.url), "utf8");
  assert.match(db, /normalizeCaptureStatRegistryV1\(\s*upgradeCaptureStatRegistrySpeedRuleV1\(\s*value\.statRegistry/);
  const editor = await readFile(new URL("../../src/ui/capture-editor-human-v2.js", import.meta.url), "utf8");
  assert.match(editor, /"Réduction recharge % \/ point"/);
  assert.match(editor, /data-stat-definition-cooldown-rate/);
});
