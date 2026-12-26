import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {
  coverWindowV1, groundDepthV1, imagePointToWorldV1, shiftedWindowV1, DIORAMA_OVERSCAN_V1,
  mountArenaDioramaV1, mountUniverseArenaReliefV1
} from "../../src/adapters/renderer/dom-arena-diorama-v1.js";
import {ARENA_DIORAMAS_V1,arenaDioramaForAssetV1} from "../../src/assets/arena-dioramas-v1.js";

import {arenaReliefKeyV1,readArenaReliefV1,writeArenaReliefV1} from "../../src/contracts/arena-relief-setting-v1.js";

const forest = arenaDioramaForAssetV1("core:arena-forest-01");

test("cover window matches CSS background-size: cover", () => {
  assert.deepEqual(coverWindowV1(1536, 864, 768, 432), {u0: 0, v0: 0, u1: 1536, v1: 864});
  const tall = coverWindowV1(1536, 864, 432, 432);
  assert.equal(tall.u0, 336); assert.equal(tall.u1, 1200);
  assert.equal(coverWindowV1(1536, 864, 432, 432, "0% 50%").u0, 0);
  assert.throws(() => coverWindowV1(1536, 864, 0, 432), RangeError);
});

test("a ground point projects back onto its painted pixel", () => {
  const depth = groundDepthV1(forest, 600), [x, y, z] = imagePointToWorldV1(forest, 400, 600, depth);
  assert.ok(Math.abs(y + forest.cameraHeight) < 1e-9);
  assert.ok(Math.abs(forest.width / 2 - x * forest.focalPx / z - 400) < 1e-9);
  assert.ok(Math.abs(forest.horizonY + y * forest.focalPx / z - 600) < 1e-9);
  assert.throws(() => groundDepthV1(forest, forest.horizonY), RangeError);
});

test("the fighters' plane stays still while the camera moves", () => {
  const view = coverWindowV1(1536, 864, 1280, 720), rest = shiftedWindowV1(forest, view, 0, 0);
  const moved = shiftedWindowV1(forest, view, 0.2, 0);
  const depth = groundDepthV1(forest, forest.pivotY);
  const screen = (window_, dx, x) => forest.width / 2 + forest.focalPx * (x - dx) / depth - window_.u0;
  assert.ok(Math.abs(screen(rest, 0, 1) - screen(moved, 0.2, 1)) < 1e-9);
  assert.ok(Math.abs((rest.u1 - rest.u0) - (view.u1 - view.u0) * DIORAMA_OVERSCAN_V1) < 1e-9);
});

test("cut-outs are declared far to near and only reuse the painting", () => {
  for (const config of Object.values(ARENA_DIORAMAS_V1)) {
    let previous = 0;
    for (const layer of config.layers) {
      assert.ok(layer.points.length >= 3, layer.id);
      assert.ok(layer.footY >= previous && layer.footY > config.groundTopY, layer.id);
      previous = layer.footY;
    }
  }
  assert.equal(arenaDioramaForAssetV1("core:arena-inconnue-01"), null);
});

test("mounting requires an arena, a painting and its cut-out", async () => {
  await assert.rejects(mountArenaDioramaV1({arena: null, imageUrl: "x", config: forest}), TypeError);
});

test("the universe setting is off by default and only stores the enabled choice", async () => {
  const data = new Map(), storage = {getItem: k => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), removeItem: k => data.delete(k)};
  assert.equal(readArenaReliefV1("unv_a", storage), false);
  writeArenaReliefV1("unv_a", true, storage);
  assert.equal(readArenaReliefV1("unv_a", storage), true);
  assert.equal(readArenaReliefV1("unv_b", storage), false);
  assert.equal(arenaReliefKeyV1(null), "gensrpg.combat.universe-arena-relief.v1:monster-invoc");
  writeArenaReliefV1("unv_a", false, storage);
  assert.equal(data.size, 0);
  assert.equal(await mountUniverseArenaReliefV1({arena: null, background: {assetId: "core:arena-forest-01", url: "x"}, storage, universeId: "unv_a"}), null);
  writeArenaReliefV1("unv_a", true, storage);
  assert.equal(await mountUniverseArenaReliefV1({arena: null, background: {assetId: "core:arena-inconnue-01", url: "x"}, storage, universeId: "unv_a"}), null);
});

test("the editor reads and writes the universe setting", () => {
  const html = readFileSync(new URL("../../examples/dom-demo/capture-editor-v2.html", import.meta.url), "utf8");
  const script = readFileSync(new URL("../../examples/dom-demo/capture-editor-v2.js", import.meta.url), "utf8");
  assert.match(html, /<input type="checkbox" data-test-arena-3d>/);
  assert.match(script, /writeArenaReliefV1\(universeId,/);
});

test("every official arena has a cut-out, with effects the renderer can hold", async () => {
  const {OFFICIAL_ARENA_PACK_20261208} = await import("../../src/assets/official-arena-pack-20261208.js");
  const legacy = ["forest", "cave", "snow", "city", "lava"].map(name => `core:arena-${name}-01`);
  const ids = [...OFFICIAL_ARENA_PACK_20261208.map(a => a.assetId), ...legacy];
  for (const id of ids) assert.notEqual(arenaDioramaForAssetV1(id), null, id);
  assert.equal(Object.keys(ARENA_DIORAMAS_V1).length, 30);
  for (const [id, config] of Object.entries(ARENA_DIORAMAS_V1)) {
    assert.ok(config.horizonY < config.groundTopY, id);
    assert.ok(config.water.falls.length <= 4 && config.water.lakes.length <= 6, id);
    assert.ok([null, "lava", "crystal", "violet"].includes(config.glow), id);
    assert.ok(config.particles === null || ["snow", "ember", "sand", "spark"].includes(config.particles.kind), id);
  }
});

test("guardian temples use the replaced paintings the PWA publishes", async () => {
  const {globalVisualAssetUrl} = await import("../../src/assets/global-visual-library.js");
  assert.equal(globalVisualAssetUrl("core/arenas/champion/feu/arena_champion_feu_01.webp"),
    "https://slyen4425-cloud.github.io/gensrpg-media/assets/library/core/arenas/champion/feu/arena_champion_feu_01.webp?v=temples-v2");
  assert.match(globalVisualAssetUrl("core/arenas/forest/arena_forest_02.webp"), /global-assets/);
});
