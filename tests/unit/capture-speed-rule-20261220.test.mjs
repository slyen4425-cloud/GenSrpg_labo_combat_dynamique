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

test("temporary Speed statuses also shorten the cooldown that starts during them", async () => {
  const { projectStatusStatEffectsV1 } = await import("../../src/core/combat/status-effect-projection-v1.js");
  const { normalizeStatEffectRulesByIdV1 } = await import("../../src/contracts/stat-effect-rules-v1.js");
  const rules = normalizeStatEffectRulesByIdV1({
    speed: { damageChannel: null, resistanceChannel: null, chargeTimeReductionPctPerPoint: 0.25, cooldownReductionPctPerPoint: 0.1 }
  });
  assert.equal(rules.speed.cooldownReductionPctPerPoint, 0.1);
  const fighter = {
    statEffectRulesById: rules,
    statValuesById: { speed: 40 },
    statusEffects: [{
      definition: { kind: "stat_modifier", statId: "speed", modifierMode: "points", deltaPoints: 30, durationModel: "timed" },
      stacks: 1, appliedAtMs: 0, expiresAtMs: 5000
    }]
  };
  const active = projectStatusStatEffectsV1({ fighter, atMs: 1000 });
  assert.equal(active.cooldownReductionPct, 3);
  assert.equal(active.chargeTimeReductionPct, 7.5);
  assert.equal(projectStatusStatEffectsV1({ fighter, atMs: 6000 }).cooldownReductionPct, 0);
  // 40 base Speed (-4 %) + active +30 Speed (-3 %) => 30 s becomes 27.9 s.
  const base = { hp: 10, maxHp: 10, energy: 0, maxEnergy: 10 };
  const state = createCombatState({ fighters: [
    { id: "a", name: "A", team: "player", ...base, skillCooldownModifierPct: -4 },
    { id: "b", name: "B", team: "enemy", ...base }
  ] });
  const after = withSkillCooldown(state, "a", "s", 30000, -active.cooldownReductionPct);
  assert.equal(skillCooldownRemainingMs(after, "a", "s"), 27900);
});

test("exporter carries the cooldown coefficient into runtime stat rules and the resolver uses it", async () => {
  const { readFile } = await import("node:fs/promises");
  const exporter = await readFile(new URL("../../src/adapters/input/capture/capture-editor-exporter-v3.js", import.meta.url), "utf8");
  assert.match(exporter, /cooldownReductionPctPerPoint:definition\.cooldownReductionPctPerPoint/);
  const resolver = await readFile(new URL("../../src/core/combat/action-resolver.js", import.meta.url), "utf8");
  assert.equal((resolver.match(/activeCooldownModifierPctV1\(spent, /g) ?? []).length, 2);
});
