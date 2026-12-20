import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeCombatResourceV1, isDefaultCombatResourceV1,
  combatResourceLowerV1, combatResourceShortageV1, DEFAULT_COMBAT_RESOURCE_V1
} from "../../src/contracts/combat-resource-v1.js";
import {normalizeCaptureDatabaseV1} from "../../src/contracts/capture-database-v1.js";
import {projectCombatEnergyOrbsV1} from "../../src/adapters/renderer/combat-energy-orbs-v1.js";

test("absent resource keeps Monster InvoC's « Énergie ⚡ »", () => {
  assert.deepEqual(normalizeCombatResourceV1(undefined), DEFAULT_COMBAT_RESOURCE_V1);
  assert.equal(isDefaultCombatResourceV1(null), true);
  assert.deepEqual(normalizeCombatResourceV1({label:"  ",icon:""}), DEFAULT_COMBAT_RESOURCE_V1);
  assert.equal(combatResourceShortageV1(undefined), "Pas assez d'énergie");
});

test("an universe can rename its resource to Mana", () => {
  const mana = normalizeCombatResourceV1({label:" Mana ",icon:"🔮"});
  assert.deepEqual(mana, {label:"Mana",icon:"🔮"});
  assert.equal(isDefaultCombatResourceV1(mana), false);
  assert.equal(combatResourceLowerV1(mana), "mana");
  assert.equal(combatResourceShortageV1(mana), "Pas assez de mana");
});

test("invalid resource is refused", () => {
  assert.throws(() => normalizeCombatResourceV1({label:"Mana",color:"blue"}), /champ inconnu/);
  assert.throws(() => normalizeCombatResourceV1({label:"x".repeat(25)}), /trop long/);
  assert.throws(() => normalizeCombatResourceV1({label:3}), /texte/);
  assert.throws(() => normalizeCombatResourceV1("Mana"), /objet/);
});

test("the Capture database keeps and validates metadata.combatResourceV1", () => {
  const base = {
    schema:"capture-database-v1", version:1,
    statRegistry:{schema:"capture-stat-registry-v1",stats:[]},
    progressionRules:{schema:"capture-progression-rules-v1",maxActiveSkills:5,
      slotUnlockSchedule:[{level:1,slots:3}]},
    creatures:[], skills:[]
  };
  const saved = normalizeCaptureDatabaseV1({...base,metadata:{combatResourceV1:{label:"Mana",icon:"🔮"}}});
  assert.deepEqual({...saved.metadata.combatResourceV1}, {label:"Mana",icon:"🔮"});
  assert.throws(() => normalizeCaptureDatabaseV1({...base,metadata:{combatResourceV1:{label:5}}}));
  assert.equal(normalizeCaptureDatabaseV1({...base,metadata:{}}).metadata.combatResourceV1, undefined);
});

test("orb projection is unchanged by the resource name", () => {
  assert.deepEqual(projectCombatEnergyOrbsV1({energy:1,maxEnergy:2}), [1,0]);
});
