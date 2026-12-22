import test from "node:test";
import assert from "node:assert/strict";
import { advanceEnergyTicks } from "../../src/core/combat/combat-timing.js";
import { mountCaptureEditorCombatTeamControlsV1 } from "../../src/ui/capture-editor-combat-test-v1.js";

test("recovery interval 0 means no recovery and never freezes the combat clock", () => {
  const tick = advanceEnergyTicks({ energy: 50, maxEnergy: 2000, amount: 0, intervalMs: 0, deltaMs: 4000 });
  assert.equal(tick.energy, 50);
  assert.equal(advanceEnergyTicks({ energy: 50, maxEnergy: 2000, amount: 5, intervalMs: 0, deltaMs: 4000 }).energy, 50);
});

test("the editor combat test fields fighters as the universe says unless a number is chosen", () => {
  const control = (value, extra = {}) => ({ value, dataset: {}, options: [], addEventListener() {}, removeEventListener() {}, ...extra });
  const select = () => control("", { append() {}, set textContent(_) {} });
  const active = control("", { options: [{ value: "" }, { value: "1" }, { value: "2" }, { value: "3" }, { value: "4" }] });
  const selectors = { "[data-test-local-team-size]": control("3"), "[data-test-opponent-team-size]": control("2"), "[data-active-per-team]": active };
  const locals = Array.from({ length: 5 }, select), opponents = Array.from({ length: 6 }, select);
  const root = {
    ownerDocument: { createElement: () => ({}) },
    querySelector: s => selectors[s] ?? null,
    querySelectorAll: s => s === "[data-test-local-creature]" ? locals : s === "[data-test-opponent-creature]" ? opponents : []
  };
  let universe = 4;
  const creatures = new Map([["a", { draft: { id: "a", displayName: "A" } }]]);
  const controls = mountCaptureEditorCombatTeamControlsV1({ root, configuredCreatures: creatures,
    getSelectedCreatureId: () => "a", getUniverseActiveSlots: () => universe });
  assert.deepEqual(controls.read().activePerTeam, { local: 3, opponent: 2 });
  assert.equal(active.options[0].textContent, "Comme l’univers (4 par camp)");
  universe = 1;
  controls.syncUniverseRules();
  assert.equal(controls.read().activePerTeam, 1);
  active.value = "2";
  assert.equal(controls.read().activePerTeam, 2);
});

test("unpublished species stay in the database but are offered by no team selector", () => {
  const select = () => {
    const node = { value: "", dataset: {}, offered: [], addEventListener() {}, removeEventListener() {},
      append(option) { node.offered.push(option.value); }, set textContent(_) { node.offered = []; } };
    return node;
  };
  const control = value => ({ value, dataset: {}, options: [], addEventListener() {}, removeEventListener() {} });
  const selectors = { "[data-test-local-team-size]": control("1"), "[data-test-opponent-team-size]": control("1"), "[data-active-per-team]": control("") };
  const locals = Array.from({ length: 5 }, select), opponents = Array.from({ length: 6 }, select);
  const root = {
    ownerDocument: { createElement: () => ({}) },
    querySelector: s => selectors[s] ?? null,
    querySelectorAll: s => s === "[data-test-local-creature]" ? locals : s === "[data-test-opponent-creature]" ? opponents : []
  };
  const creatures = new Map(["ghost", "published", "mine"].map(id => [id, { draft: { id, displayName: id } }]));
  mountCaptureEditorCombatTeamControlsV1({ root, configuredCreatures: creatures,
    getSelectedCreatureId: () => null, isListed: id => id !== "ghost" });
  for (const node of [...locals, ...opponents]) {
    assert.deepEqual(node.offered, ["published", "mine"]);
    assert.equal(node.value, "published");
  }
  assert.equal(creatures.has("ghost"), true);
});
