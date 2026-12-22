import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { normalizeHeroAppearancesV1 } from "../../src/contracts/hero-appearance-v1.js";

const source = path => readFile(new URL("../../" + path, import.meta.url), "utf8");

test("a hero sheet may name an official map model, nothing else", () => {
  assert.deepEqual(normalizeHeroAppearancesV1(undefined), {});
  assert.deepEqual(normalizeHeroAppearancesV1({ kaito: "hero.official.01_vert" }), { kaito: "hero.official.01_vert" });
  for (const bad of [[], "x", { kaito: "hero.user.abc" }]) assert.throws(() => normalizeHeroAppearancesV1(bad), TypeError);
});

test("hero appearance is authored, saved and forwarded to Adventure", async () => {
  const [html, editor, database, encounter] = await Promise.all([
    source("examples/dom-demo/capture-editor-v2.html"),
    source("src/ui/capture-editor-human-v2.js"),
    source("src/contracts/capture-database-v1.js"),
    source("src/adapters/input/capture/capture-universe-encounter-source-v1.js")
  ]);
  assert.match(html, /data-creature-hero-appearance/);
  assert.match(editor, /heroAppearancesV1:appearances\}/);
  assert.match(database, /normalizeHeroAppearancesV1\(rawMetadata\.heroAppearancesV1\)/);
  assert.match(encounter, /heroAppearances:/);
});
