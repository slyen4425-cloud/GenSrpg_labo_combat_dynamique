import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {createCapturePublishedFetchV1} from "../../src/ui/capture-published-fetch-v1.js";

const noWait = async () => {};
const reply = (status, body = "ok") => new Response(body, { status });

test("a transient 503 or a network cut is retried until the file arrives", async () => {
  const outcomes = [() => reply(503), () => { throw new TypeError("network"); }, () => reply(200, "file")];
  const load = createCapturePublishedFetchV1({ fetchImpl: async () => outcomes.shift()(), wait: noWait });
  const response = await load("a.json");
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "file");
});

test("when the server stays down, the browser's last good copy is used", async () => {
  const load = createCapturePublishedFetchV1({ wait: noWait,
    fetchImpl: async (_, { cache }) => cache === "force-cache" ? reply(200, "cached") : reply(503) });
  assert.equal(await (await load("a.json")).text(), "cached");
});

test("a missing file is not retried and a dead server still reports its status", async () => {
  let calls = 0;
  const missing = createCapturePublishedFetchV1({ wait: noWait, fetchImpl: async () => { calls += 1; return reply(404); } });
  assert.equal((await missing("a.json")).status, 404);
  assert.equal(calls, 1);
  const down = createCapturePublishedFetchV1({ wait: noWait, fetchImpl: async () => reply(503) });
  assert.equal((await down("a.json")).status, 503);
});

test("parallel downloads are bounded and all complete", async () => {
  let active = 0, peak = 0;
  const load = createCapturePublishedFetchV1({ concurrency: 3, fetchImpl: async () => {
    active += 1; peak = Math.max(peak, active);
    await new Promise(resolve => setImmediate(resolve));
    active -= 1; return reply(200);
  } });
  const all = await Promise.all(Array.from({ length: 20 }, (_, i) => load(i + ".json")));
  assert.equal(all.length, 20);
  assert.equal(peak, 3);
});

test("the editor never leaves the creature list empty when published files fail", async () => {
  const source = await readFile(new URL("../../src/ui/capture-editor-human-v2.js", import.meta.url), "utf8");
  assert.match(source, /catch \(presetError\) \{[\s\S]{0,200}unpublishedCreatureIds\.clear\(\);\s*refreshCreatureLibraryOptions/);
});
