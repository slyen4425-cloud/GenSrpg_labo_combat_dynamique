import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { normalizeCreaturePresentationBinding } from "../../src/contracts/creature-presentation-binding.js";
import { createCombatResolutionPresenter } from "../../src/adapters/renderer/combat-resolution-presenter.js";
import {
  creatureSpecialAppearanceForViewV1, creatureSpecialOnlyAppearanceForViewV1,
  creatureSpecialAttackDurationMsV1
} from "../../src/ui/demo-app.js";

const gravok = JSON.parse(readFileSync(new URL(
  "../../data/capture/showcase/crea_gravok.capture-creature-transfer-v1.json", import.meta.url), "utf8")).draft.presentation;
const sprite = assetId => ({ assetId, mode: "sprite", displayScale: 1, rotationTurns: 0, frameCount: 28, transitionMs: 80 });

test("V12 adds the special attack views and leaves the rest of the fiche unchanged", () => {
  const parsed = normalizeCreaturePresentationBinding({ ...gravok, version: 12, visual: {
    ...gravok.visual,
    specialAttack: sprite("pack:capture:x-special-opponent"),
    specialAttackBack: sprite("pack:capture:x-special-player"),
    specialAttackScaleByView: { player: 2 }
  } });
  const before = normalizeCreaturePresentationBinding(gravok);
  assert.equal(before.visual.specialAttack.assetId, "pack:capture:creature-gravok-special-attack-opponent-v1");
  assert.equal(parsed.version, 12);
  assert.equal(parsed.visual.specialAttack.assetId, "pack:capture:x-special-opponent");
  assert.equal(parsed.visual.specialAttackBack.assetId, "pack:capture:x-special-player");
  assert.deepEqual(parsed.visual.specialAttackScaleByView, { player: 2 });
  assert.deepEqual(parsed.visual.rangedAttack, before.visual.rangedAttack);
  assert.deepEqual(parsed.visual.idle, before.visual.idle);
  assert.deepEqual(parsed.visual.ko, before.visual.ko);
  // Still valid without idle/KO, and settings alone are refused.
  const { idle, ko, specialAttack, specialAttackBack, ...plain } = gravok.visual;
  assert.equal(normalizeCreaturePresentationBinding({ ...gravok, version: 12,
    visual: { ...plain, specialAttack: sprite("pack:capture:x-special-opponent") } }).visual.idle, undefined);
  assert.throws(() => normalizeCreaturePresentationBinding({ ...gravok, version: 12,
    visual: { ...plain, specialAttackScaleByView: { player: 2 } } }), /require a special attack/);
});

test("ultimate appearance falls back to the attack sprite, then to the still model", () => {
  const front = { url: "special-face" }, attack = { url: "attack-face" }, attackBack = { url: "attack-back" };
  const meta = { specialAttackFx: front, rangedAttackFx: attack, rangedAttackBackFx: attackBack };
  assert.equal(creatureSpecialAppearanceForViewV1(meta, "opponent"), front);
  assert.equal(creatureSpecialAppearanceForViewV1(meta, "player"), front);
  assert.equal(creatureSpecialAppearanceForViewV1({ rangedAttackFx: attack, rangedAttackBackFx: attackBack }, "player"), attackBack);
  assert.equal(creatureSpecialAppearanceForViewV1({}, "player"), null);
  assert.equal(creatureSpecialOnlyAppearanceForViewV1({ rangedAttackFx: attack }, "opponent"), null);
  assert.equal(creatureSpecialAttackDurationMsV1({ frameCount: 28, frameMs: 63 }), 1764);
});

test("only the ultimate asks for the special animation, whatever its form", async () => {
  const calls = [], timers = [];
  const presenter = createCombatResolutionPresenter({
    visuals: {
      playEventFor(actor, type, options) { calls.push(options.metadata); return Promise.resolve({}); },
      cancelFor() {}, playApproachFor(actor, mode, options) { calls.push(options); return Promise.resolve({}); }
    },
    setTimer(callback, delay) { timers.push({ callback, delay }); return timers.length; },
    clearTimer() {}
  });
  const skill = extra => ({ id: "s", form: "self", approachMode: "none", element: null, ...extra });
  const action = extra => ({ actionType: "skill", travelMs: 0, preparationMs: 2000, releaseAtMs: 2000, skill: skill(extra) });

  presenter.presentPreparation({ action: action({ loadoutSlot: "ultimate" }) });
  assert.equal(timers.at(-1).delay, 1100);
  timers.at(-1).callback();
  assert.equal(calls.at(-1).useSpecialAppearance, true);
  presenter.presentRelease({ action: action({ loadoutSlot: "ultimate" }) });
  assert.equal(calls.length, 1, "the prepared gesture is not replayed at release");

  presenter.presentRelease({ action: action({ loadoutSlot: "standard" }) });
  assert.equal(calls.at(-1).useSpecialAppearance, undefined);
  assert.equal(calls.at(-1).useRangedAppearance, false);

  presenter.presentRelease({ action: { actionType: "skill", travelMs: 900,
    skill: skill({ form: "contact", approachMode: "ground", loadoutSlot: "ultimate" }) } });
  assert.equal(calls.at(-1).useSpecialAppearance, true);
  presenter.dispose();
});
