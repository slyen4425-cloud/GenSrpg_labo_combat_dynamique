import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { normalizeSideViewSeparateCreatureIdsV1 } from "../../src/contracts/side-view-profiles-v1.js";

test("side view profile list: absent means automatic mirror, ids are unique", () => {
  assert.deepEqual(normalizeSideViewSeparateCreatureIdsV1(undefined), []);
  assert.deepEqual(normalizeSideViewSeparateCreatureIdsV1(["a", "a", "b"]), ["a", "b"]);
  assert.throws(() => normalizeSideViewSeparateCreatureIdsV1("a"), TypeError);
});

test("the editor offers the mirror choice per creature, checked by default", async () => {
  const html = await readFile(new URL("../../examples/dom-demo/capture-editor-v2.html", import.meta.url), "utf8");
  assert.match(html, /data-creature-side-mirror checked/);
  assert.match(html, /\/ profil droit/);
  assert.match(html, /\/ profil gauche/);
});

test("an Adventure host showing the team face-on gets the side mirror without extra wiring", async () => {
  const source = await readFile(new URL("../../src/ui/demo-app.js", import.meta.url), "utf8");
  assert.match(source, /sideSpriteMirror = undefined/);
  assert.match(source, /slot\.dataset\?\.demoView === "opponent"/);
});
