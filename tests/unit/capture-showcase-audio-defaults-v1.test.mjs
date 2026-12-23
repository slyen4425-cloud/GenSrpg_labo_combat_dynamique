import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {importCaptureTransferJsonV1} from "../../src/adapters/input/capture/capture-entity-transfer-v1.js";
import {normalizeCaptureStatRegistryV1} from "../../src/contracts/capture-stat-registry-v1.js";
import {PRIVATE_AUDIO_RUNTIME_ASSET_IDS_V1} from "../../src/assets/private-audio-runtime-library-v1.js";
import {CAPTURE_SHOWCASE_CREATURE_PRESET_FILES_V1} from "../../src/catalogs/capture-showcase-creature-presets-v1.js";
import {CAPTURE_SHOWCASE_SKILL_PRESET_FILES_V1} from "../../src/catalogs/capture-showcase-skill-presets-v1.js";
import {applyCaptureShowcaseCreatureMovementAudioV1} from "../../src/catalogs/capture-showcase-creature-movement-audio-v1.js";
import {
  applyCaptureShowcaseAudioV1,
  captureShowcaseCreatureSoundsV1,
  captureShowcaseSkillSoundsV1
} from "../../src/catalogs/capture-showcase-audio-v1.js";

const read = path => readFileSync(new URL("../../" + path, import.meta.url), "utf8");
const statRegistry = normalizeCaptureStatRegistryV1(JSON.parse(read("data/capture/monster-capture-stat-registry.v1.json")));
const load = path => importCaptureTransferJsonV1(read(path), {statRegistry});
const known = slot => assert.ok(PRIVATE_AUDIO_RUNTIME_ASSET_IDS_V1.includes(slot.assetId), slot.assetId);

test("every official creature moves, dodges and defends with a packaged sound", () => {
  const ids = new Set();
  for (const file of CAPTURE_SHOWCASE_CREATURE_PRESET_FILES_V1) {
    const original = load(file);
    const applied = applyCaptureShowcaseAudioV1(original, statRegistry);
    const audio = applied.value.draft.presentation.audio;
    ids.add(applied.value.draft.id);
    for (const role of ["movement", "dodge", "defense"]) {
      assert.ok(audio[role], file + " " + role);
      known(audio[role]);
    }
    // The approved movement preset stays the authority over the archived file.
    const approved = applyCaptureShowcaseCreatureMovementAudioV1(original, statRegistry);
    for (const [role, sound] of Object.entries(approved.value.draft.presentation.audio)) {
      assert.deepEqual(audio[role], sound, file + ": author sound kept");
    }
    assert.deepEqual(applyCaptureShowcaseAudioV1(applied, statRegistry), applied);
  }
  for (const id of Object.keys(captureShowcaseCreatureSoundsV1())) assert.ok(ids.has(id), id);
});

test("every official skill has a packaged sound and author sounds are never replaced", () => {
  const ids = new Set();
  for (const file of CAPTURE_SHOWCASE_SKILL_PRESET_FILES_V1) {
    const original = load(file);
    const applied = applyCaptureShowcaseAudioV1(original, statRegistry);
    const draft = applied.value.draft;
    const audio = draft.presentation.audio;
    ids.add(draft.id);
    assert.ok(Object.keys(audio).length > 0, file);
    Object.values(audio).forEach(known);
    for (const [role, sound] of Object.entries(original.value.draft.presentation?.audio ?? {})) {
      assert.deepEqual(audio[role], sound, file + ": author sound kept");
    }
    assert.deepEqual(draft.definition, original.value.draft.definition, file);
    assert.deepEqual(applyCaptureShowcaseAudioV1(applied, statRegistry), applied);
  }
  for (const id of Object.keys(captureShowcaseSkillSoundsV1())) assert.ok(ids.has(id), id);
});
