import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";

const editor = await readFile(new URL("../src/ui/capture-editor-human-v2.js", import.meta.url), "utf8");
const page = await readFile(new URL("../examples/dom-demo/capture-editor-v2.js", import.meta.url), "utf8");
const body = editor.slice(editor.indexOf("async addOriginSkills()"), editor.indexOf("readDatabase({includePendingSpecies"));

test("a universe can take every skill source of the original game", () => {
  for (const source of [
    "hydrateNativeSkillCatalog()",
    "capturePortableNativeSkillDraftsV1()",
    "captureComplexNativeSkillDraftsV1()",
    "hydrateCaptureShowcaseSkillPresetsV1()"
  ]) assert.ok(body.includes(source), source);
});

test("only unknown skills are added, and the button saves nothing by itself", () => {
  assert.match(body, /if\(configuredSkills\.has\(id\)\)continue;/);
  assert.doesNotMatch(body, /configuredCreatures\.(set|delete)|configuredSkills\.(delete|clear)/);
  assert.match(page, /dataset\.addOriginSkills/);
  assert.match(page, /addOriginSkills\(\)/);
});
