import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../../" + path, import.meta.url), "utf8");

test("initiative universes are not offered more than 4 fighters, and the editor says why", async () => {
  const editor = await read("src/ui/capture-editor-human-v2.js");
  assert.match(editor, /opt\.disabled=opt\.hidden=active&&Number\(opt\.value\)>4/);
  assert.match(editor, /getMaxActive: \(\) => combatStyle==="atb-side"&&initiative\?4:Infinity/);
  assert.match(await read("examples/dom-demo/capture-editor-v2.html"), /data-active-slots-limit hidden/);
});

test("a universe without the form default creature still launches the test", async () => {
  const controls = await read("src/ui/capture-editor-combat-test-v1.js");
  assert.match(controls, /configuredCreatures\.has\(current\) \? current/);
});

test("arranging the screen of a side-view universe keeps the team on the right", async () => {
  const preview = await read("src/ui/capture-combat-preview-v1.js");
  assert.match(preview, /hudAuthoring && combatStyle === "atb-side"\)\s*root\.querySelector\?\.\("\[data-combat-arena\]"\)\?\.classList\.add\("arena--atb-side"\)/);
});

test("the mirror choice sits with the creature images, which name both profiles", async () => {
  const html = await read("examples/dom-demo/capture-editor-v2.html");
  const views = html.slice(html.indexOf('data-creature-appearance-group="views"'), html.indexOf('data-creature-appearance-group="animations"'));
  assert.match(views, /data-creature-side-mirror checked/);
  assert.ok(views.indexOf("data-creature-side-mirror") < views.indexOf("data-creature-front-select"));
  assert.match(views, /Image de face \/ profil droit/);
  assert.match(views, /Image de dos \/ profil gauche/);
});

test("with the automatic mirror the back card previews the flipped left profile", async () => {
  assert.match(await read("examples/dom-demo/capture-editor-v2.html"), /data-preview-mirror/);
  assert.match(await read("examples/dom-demo/capture-editor-v2.css"), /img\[data-preview-mirror\] \{ transform: scaleX\(-1\); \}/);
  assert.match(await read("src/ui/capture-editor-human-v2.js"), /Profil gauche \(miroir automatique\)/);
});
