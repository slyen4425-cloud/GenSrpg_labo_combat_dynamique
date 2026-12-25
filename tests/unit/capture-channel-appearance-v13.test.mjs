import test from "node:test";
import assert from "node:assert/strict";
import { normalizeCreaturePresentationBinding } from "../../src/contracts/creature-presentation-binding.js";
import { creatureChannelAppearanceForViewV1 } from "../../src/ui/demo-app.js";
import { createCombatResolutionPresenter } from "../../src/adapters/renderer/combat-resolution-presenter.js";

const sprite = id => ({ assetId: id, mode: "sprite", displayScale: 1, rotationTurns: 0, frameCount: 1, transitionMs: 80 });
const binding = visual => ({ id: "p", version: 13, subjectType: "creature", subjectId: "c", profileId: "biped",
  displayScale: 1, position: { x: 0, y: 0 }, viewOverrides: {}, transformOrigin: { x: "50%", y: "50%" },
  visual: { front: { assetId: "pack:t:f" }, back: { assetId: "pack:t:b" }, icon: { assetId: "pack:t:i" }, ...visual }, sockets: [], audio: {} });

test("V13 keeps the channel loop and end of each view", () => {
  const out = normalizeCreaturePresentationBinding(binding({ channel: sprite("pack:t:loop"), channelBack: sprite("pack:t:loop-back"),
    channelEnd: sprite("pack:t:end"), channelScaleByView: { player: 1.5 } }));
  assert.equal(out.visual.channel.assetId, "pack:t:loop");
  assert.equal(out.visual.channelBack.assetId, "pack:t:loop-back");
  assert.equal(out.visual.channelEnd.assetId, "pack:t:end");
  assert.equal(out.visual.channelScaleByView.player, 1.5);
});

test("V13 refuses a channel end without a loop", () => {
  assert.throws(() => normalizeCreaturePresentationBinding(binding({ channelEnd: sprite("pack:t:end") })), /channel/);
});

test("each view picks its own channel strip, else the face one, else none", () => {
  const meta = { channelFx: { url: "face" }, channelBackFx: null };
  assert.equal(creatureChannelAppearanceForViewV1(meta, "player").url, "face");
  assert.equal(creatureChannelAppearanceForViewV1(meta, "opponent").url, "face");
  assert.equal(creatureChannelAppearanceForViewV1({}, "player"), null);
});

test("a channel asks for its appearance and only its native end plays the release", () => {
  const calls = [], releases = [];
  let held = false;
  const presenter = createCombatResolutionPresenter({
    visuals: {
      playEventFor(actor, type, options) { held = true; calls.push(options.metadata); return Promise.resolve({}); },
      hasHeldAttackPoseFor: () => held,
      releaseHeldAttackPoseFor(actor, options) { held = false; releases.push(options); return true; },
      cancelFor() {}, playApproachFor() { return Promise.resolve({}); }
    },
    setTimer() { return 1; }, clearTimer() {}
  });
  presenter.presentChannelStart({ actorSlot: "player", targetSlot: "opponent" });
  assert.equal(calls.at(-1).useChannelAppearance, true);
  assert.equal(calls.at(-1).holdAttackPose, true);
  presenter.endChannelPose({ actorSlot: "player" });
  assert.equal(releases.at(-1).playChannelEnd, true);
  presenter.presentChannelStart({ actorSlot: "player", targetSlot: "opponent" });
  presenter.dispose();
  assert.notEqual(releases.at(-1)?.playChannelEnd, true);
});
