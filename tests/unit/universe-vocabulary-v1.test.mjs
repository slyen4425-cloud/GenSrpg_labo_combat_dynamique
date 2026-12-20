import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  normalizeUniverseVocabularyV1,
  isDefaultUniverseVocabularyV1,
  storedUniverseVocabularyV1,
  DEFAULT_UNIVERSE_VOCABULARY_V1
} from "../../src/contracts/universe-vocabulary-v1.js";

test("absent vocabulary = Monster InvoC « Créature »", () => {
  assert.deepEqual({ ...normalizeUniverseVocabularyV1(undefined) },
    { composition: "creatures", singular: "Créature", plural: "Créatures", feminine: true });
  assert.equal(isDefaultUniverseVocabularyV1(undefined), true);
  assert.equal(storedUniverseVocabularyV1(DEFAULT_UNIVERSE_VOCABULARY_V1), undefined);
});

test("each composition brings its own words, custom words win", () => {
  assert.deepEqual({ ...normalizeUniverseVocabularyV1({ composition: "allies" }) },
    { composition: "allies", singular: "Allié", plural: "Alliés", feminine: false });
  assert.equal(normalizeUniverseVocabularyV1({ composition: "hero-only" }).singular, "Héros");
  const spirit = normalizeUniverseVocabularyV1({ composition: "allies", singular: "Esprit" });
  assert.equal(spirit.plural, "Esprits");
  assert.equal(normalizeUniverseVocabularyV1({ singular: "Compagnon", plural: "Compagnons", feminine: false }).feminine, false);
  assert.deepEqual({ ...storedUniverseVocabularyV1({ composition: "allies" }) }, { composition: "allies" });
  assert.deepEqual({ ...storedUniverseVocabularyV1({ composition: "creatures", singular: "Esprit", feminine: false }) },
    { composition: "creatures", singular: "Esprit", feminine: false });
});

test("compact storage reloads the exact authored words", () => {
  for (const authored of [
    { composition: "creatures", singular: "Monstre", plural: "Créatures" },
    { composition: "allies", singular: "Esprit", plural: "Esprits" },
    { composition: "creatures", plural: "Bêtes" },
    { composition: "hero-only", singular: "Mage", feminine: true }
  ]) {
    const v = normalizeUniverseVocabularyV1(authored);
    assert.deepEqual({ ...normalizeUniverseVocabularyV1(storedUniverseVocabularyV1(v)) }, { ...v });
  }
  const long = "a".repeat(24);
  const v = normalizeUniverseVocabularyV1({ singular: long });
  assert.equal(v.plural, long);
  assert.doesNotThrow(() => storedUniverseVocabularyV1(v));
});

test("invalid vocabulary is refused", () => {
  assert.throws(() => normalizeUniverseVocabularyV1({ composition: "robots" }), RangeError);
  assert.throws(() => normalizeUniverseVocabularyV1({ other: 1 }), TypeError);
  assert.throws(() => normalizeUniverseVocabularyV1({ singular: "x".repeat(25) }), RangeError);
  assert.throws(() => normalizeUniverseVocabularyV1({ feminine: "oui" }), TypeError);
});

test("the editor exposes, saves and the encounter source carries the vocabulary", async () => {
  const html = await readFile(new URL("../../examples/dom-demo/capture-editor-v2.html", import.meta.url), "utf8");
  assert.match(html, /Vocabulaire et composition de cet univers/);
  assert.match(html, /<option value="hero-only">Héros seul/);
  const editor = await readFile(new URL("../../src/ui/capture-editor-human-v2.js", import.meta.url), "utf8");
  assert.match(editor, /universeVocabularyV1:stored/);
  assert.match(editor, /readUniverseVocabulary\(\)/);
  const database = await readFile(new URL("../../src/contracts/capture-database-v1.js", import.meta.url), "utf8");
  assert.match(database, /normalizeUniverseVocabularyV1\(rawMetadata\.universeVocabularyV1\)/);
  const source = await readFile(new URL("../../src/adapters/input/capture/capture-universe-encounter-source-v1.js", import.meta.url), "utf8");
  assert.match(source, /universeVocabulary:normalizeUniverseVocabularyV1\(/);
});
