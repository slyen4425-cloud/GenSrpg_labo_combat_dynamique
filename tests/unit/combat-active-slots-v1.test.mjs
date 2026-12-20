import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  normalizeCombatActiveSlotsV1,
  combatActiveSlotsForUniverseV1
} from "../../src/contracts/combat-style-v1.js";

test("fighters on screen per universe: 1 to 7, default by combat style", () => {
  assert.equal(normalizeCombatActiveSlotsV1(undefined), null);
  assert.equal(normalizeCombatActiveSlotsV1(7), 7);
  for (const bad of [0, 8, 2.5, "4"]) {
    assert.throws(() => normalizeCombatActiveSlotsV1(bad), RangeError);
  }
  assert.equal(combatActiveSlotsForUniverseV1({ style: "realtime" }), 1);
  assert.equal(combatActiveSlotsForUniverseV1({}), 1);
  assert.equal(combatActiveSlotsForUniverseV1({ style: "atb-side" }), 4);
  assert.equal(combatActiveSlotsForUniverseV1({ style: "atb-side", activeSlots: 6 }), 6);
  assert.equal(combatActiveSlotsForUniverseV1({ style: "realtime", activeSlots: 3 }), 3);
});

test("the editor exposes and saves « Combattants à l'écran »", async () => {
  const html = await readFile(new URL("../../examples/dom-demo/capture-editor-v2.html", import.meta.url), "utf8");
  const select = html.match(/<select data-combat-active-slots>[\s\S]*?<\/select>/)?.[0] ?? "";
  assert.match(select, /<option value="">Par défaut<\/option>/);
  assert.match(select, /<option value="7">7 par camp<\/option>/);
  const editor = await readFile(new URL("../../src/ui/capture-editor-human-v2.js", import.meta.url), "utf8");
  assert.match(editor, /combatActiveSlots!==null\?\{combatActiveSlotsV1:combatActiveSlots\}/);
  assert.match(editor, /readCombatActiveSlots\(\)/);
  const database = await readFile(new URL("../../src/contracts/capture-database-v1.js", import.meta.url), "utf8");
  assert.match(database, /normalizeCombatActiveSlotsV1\(rawMetadata\.combatActiveSlotsV1\)/);
});

test("the universe encounter source carries the fighters on screen to Adventure", async () => {
  const source = await readFile(new URL("../../src/adapters/input/capture/capture-universe-encounter-source-v1.js", import.meta.url), "utf8");
  assert.match(source, /slots>1\?\{combatActiveSlots:slots\}/);
  assert.match(source, /combatActiveSlotsForUniverseV1\(\{/);
});
