import {SIDE_SPRITE_MIRROR_VAR_V1,sideSpriteFacingV1,sideSpriteMirroredMaskV1} from "../adapters/renderer/side-sprite-mirror-v1.js";
import { normalizeCombatVisualEvent } from "../contracts/combat-visual-event.js";
import { normalizeVisualActor } from "../contracts/visual-actor.js";
import { planAnimation,planAuthoredCreatureKoV1 } from "../core/animation/plan-animation.js?v=ground-approach-steps-20261105";
import { createProfileRegistry } from "../core/profiles/profile-registry.js";
import { createDomActorRenderer } from "../adapters/renderer/dom-actor-renderer.js";
import { createDomCreatureMovementVisualV1 } from "../adapters/renderer/dom-creature-movement-visual-v1.js?v=idle-exclusive-20261215-manteor-20261218-rest-size-20261223-sons-20261223-sons2-20261223-golems-20261223-visuels-20261223-speciale-20261223-reglages-20261223-ephemus-20261224-canalisation-20261225";
import {
  groundShadowLayoutFromOpaqueMaskV2,projectGroundShadowAppearanceV1
} from "../adapters/renderer/dom-ground-shadow-v2.js";
import {
  normalizeArenaShadowLightV1,
  projectArenaShadowLightV1,
  shadowSilhouetteUrlFromOpaqueMaskV1
} from "../adapters/renderer/dom-shadow-light-v1.js";
import {
  createDomVisibleModelCollisionModel,
  visibleModelOpaqueRect,
  watchVisibleModelContact
} from "../adapters/renderer/dom-visible-model-contact.js?v=wall-ground-stop-20261101";
import { createDomCameraFxRenderer } from "../adapters/renderer/dom-camera-fx.js";
import {
  playDomCreatureDodgeFxV1
} from "../adapters/renderer/dom-creature-dodge-fx-v1.js";
import { planLocomotionCueFx } from "../core/fx/locomotion-fx-plan.js";
import { playDomBurrowTerrainFxV2 } from "../adapters/renderer/dom-burrow-terrain-fx-v2.js";
import {defaultBurrowSpritesV1} from "../assets/burrow-terrain-builtins-v1.js";
import { globalVisualAssetUrl } from "../assets/global-visual-library.js?v=rework-v3-20261226";
import {fxAuthorPixelsV1} from "../adapters/renderer/dom-skill-fx.js";

// All authored visual settings use one reference: a 400 CSS-px high arena.
// PC, smartphone, 1v1 and 2v2 share the same size and offset projection.
// Save/export values stay unchanged; only presentation changes.
export const CAPTURE_PHONE_REFERENCE_ARENA_HEIGHT_PX = 400;
export const CAPTURE_ARENA_AUTHOR_OFFSET_CSS_VAR = "--combat-arena-author-offset-scale";

export function captureArenaAuthorPositionScaleV1(arena) {
  const height=Number(arena?.getBoundingClientRect?.()?.height ?? arena?.clientHeight ?? 0);
  return Number.isFinite(height) && height > 0
    ? height / CAPTURE_PHONE_REFERENCE_ARENA_HEIGHT_PX : 1;
}

// Pure presentation choice: slot "player" sees the creature's back,
// slot "opponent" sees its front. V5 single-sprite authors retain fallback.
export function creatureMovementAppearanceForViewV1(meta, view) {
  if (!["player","opponent"].includes(view)) throw new RangeError("unknown creature view");
  return meta?.movementFxByView?.[view] ?? meta?.movementFx ?? null;
}

// Aerial and ground approaches share the existing movement-sprite owner.
export function creatureMovementAppearanceForApproachV1(meta, view, approachMode) {
  return approachMode === "ground" || approachMode === "aerial"
    ? creatureMovementAppearanceForViewV1(meta, view)
    : null;
}

export function creatureRangedAppearanceForViewV1(meta, view) {
  if (view === "player") return meta?.rangedAttackBackFx ?? meta?.rangedAttackFx ?? null;
  if (view === "opponent") return meta?.rangedAttackFx ?? null;
  throw new RangeError("unknown creature view");
}

// Only the special attack sprite itself; null when the creature has none.
export function creatureSpecialOnlyAppearanceForViewV1(meta, view) {
  if (view === "player") return meta?.specialAttackBackFx ?? meta?.specialAttackFx ?? null;
  if (view === "opponent") return meta?.specialAttackFx ?? null;
  throw new RangeError("unknown creature view");
}

// Ultimate: special attack, else attack, else the still model (null).
export function creatureSpecialAppearanceForViewV1(meta, view) {
  return creatureSpecialOnlyAppearanceForViewV1(meta, view) ??
    creatureRangedAppearanceForViewV1(meta, view);
}

// Channel loop ("channel") and release ("channelEnd"); null without one.
export function creatureChannelAppearanceForViewV1(meta, view, key = "channel") {
  if (view === "player") return meta?.[key + "BackFx"] ?? meta?.[key + "Fx"] ?? null;
  if (view === "opponent") return meta?.[key + "Fx"] ?? null;
  throw new RangeError("unknown creature view");
}

// An ultimate strip keeps its own length, inside readable bounds, instead of
// being cut by the short engine lunge.
export function creatureSpecialAttackDurationMsV1(visual) {
  const frames = Number(visual?.frameCount) || 1;
  const frameMs = Number(visual?.frameMs) || 80;
  return frames > 1 ? Math.min(2400, Math.max(600, Math.round(frames * frameMs))) : 600;
}

// Generic aerial presentation policy: only the view/phase decides which
// author-configured creature sprite is shown. No creature-ID special case.
export function creatureAerialAppearanceForPhaseV1(meta, view, phase) {
  if (phase === "aerial-arc-impact") {
    return creatureRangedAppearanceForViewV1(meta, view);
  }
  if (phase === "aerial-arc-apex" || phase === "aerial-home") {
    return creatureMovementAppearanceForViewV1(meta, view);
  }
  return null;
}

const DATA_URLS = Object.freeze({
  profiles: Object.freeze({
    serpentine: new URL(
      "../../data/profiles/serpentine.profile.json",
      import.meta.url
    ),
    flying: new URL(
      "../../data/profiles/flying.profile.json",
      import.meta.url
    )
  }),
  creatures: Object.freeze({
    maraileron: globalVisualAssetUrl(
      "capture/creatures/maraileron/maraileron.meta.json"
    ),
    braisombre: globalVisualAssetUrl(
      "capture/creatures/braisombre/braisombre.meta.json"
    ),
    loupVolcanique: globalVisualAssetUrl(
      "capture/creatures/loup_volcanique/loup_volcanique.meta.json"
    ),
    golemMoussu: globalVisualAssetUrl(
      "capture/creatures/golem_moussu/golem_moussu.meta.json"
    )
  })
});

async function fetchJson(url, fetchImpl) {
  const response = await fetchImpl(url);
  if (!response.ok) {
    throw new Error(`Unable to load ${url}: HTTP ${response.status}`);
  }
  return response.json();
}

async function fetchCreatureMeta(url, fetchImpl) {
  const meta = await fetchJson(url, fetchImpl);
  return Object.freeze({
    ...meta,
    assetBaseUrl: new URL(".", url).href
  });
}


export async function loadCombatDemoVisualSource({
  nativeVisualSource = null,
  fetchImpl = fetch
} = {}) {
  if (nativeVisualSource !== null) {
    if (
      !nativeVisualSource ||
      typeof nativeVisualSource !== "object" ||
      Array.isArray(nativeVisualSource)
    ) {
      throw new TypeError(
        "nativeVisualSource must be an object"
      );
    }
    if (!Array.isArray(nativeVisualSource.profiles)) {
      throw new TypeError(
        "nativeVisualSource.profiles must be an array"
      );
    }
    if (!Array.isArray(nativeVisualSource.creatureMetas)) {
      throw new TypeError(
        "nativeVisualSource.creatureMetas must be an array"
      );
    }

    return Object.freeze({
      profiles: Object.freeze([
        ...nativeVisualSource.profiles
      ]),
      creatureMetas: Object.freeze([
        ...nativeVisualSource.creatureMetas
      ])
    });
  }

  const [
    serpentine,
    flying,
    maraileron,
    braisombre,
    loupVolcanique,
    golemMoussu
  ] = await Promise.all([
    fetchJson(DATA_URLS.profiles.serpentine, fetchImpl),
    fetchJson(DATA_URLS.profiles.flying, fetchImpl),
    fetchCreatureMeta(DATA_URLS.creatures.maraileron, fetchImpl),
    fetchCreatureMeta(DATA_URLS.creatures.braisombre, fetchImpl),
    fetchCreatureMeta(DATA_URLS.creatures.loupVolcanique, fetchImpl),
    fetchCreatureMeta(DATA_URLS.creatures.golemMoussu, fetchImpl)
  ]);

  return Object.freeze({
    profiles: Object.freeze([
      serpentine,
      flying
    ]),
    creatureMetas: Object.freeze([
      maraileron,
      braisombre,
      loupVolcanique,
      golemMoussu
    ])
  });
}

function creatureAssetUrl(meta, relativePath) {
  const url = new URL(relativePath, meta.assetBaseUrl);
  if (meta.visualRevision) {
    url.searchParams.set("v", meta.visualRevision);
  }
  return url.href;
}

function requiredElement(root, selector) {
  const element = root.querySelector(selector);
  if (!element) {
    throw new Error(`Demo element not found: ${selector}`);
  }
  return element;
}

// Stable ground-facing aim for a target whose model is temporarily flying.
// This is a visual geometry helper, not a second combat reach or damage owner.
export function restingTargetCenterForApproachV1(targetSlot) {
  const container = targetSlot.container;
  const rect = container.getBoundingClientRect();
  const nativeWidth = Number(container.offsetWidth);
  const scale =
    Number.isFinite(nativeWidth) && nativeWidth > 0
      ? rect.width / nativeWidth
      : 1;
  const authoredScale = targetSlot.actor?.positionScaleVar
    ? captureArenaAuthorPositionScaleV1(container.closest?.("[data-combat-arena]"))
    : 1;
  return Object.freeze({
    x: rect.left + rect.width / 2 +
      (Number(targetSlot.actor?.position?.x) || 0) * authoredScale * scale,
    y: rect.top + rect.height / 2 +
      (Number(targetSlot.actor?.position?.y) || 0) * authoredScale * scale
  });
}


/**
 * Burrow travels through the terrain at the target's resting camp, never
 * toward a temporarily airborne model. Reuse the established resting-slot
 * projection (including authored offsets and mobile scaling); combat reach
 * and damage stay exclusively in Combat Runtime.
 */
export function burrowGroundPointForApproachV1(targetSlot, arenaRect) {
  const center = restingTargetCenterForApproachV1(targetSlot);
  const rect = targetSlot.container.getBoundingClientRect();
  return Object.freeze({
    x: center.x - arenaRect.left,
    y: Math.max(8, Math.min(arenaRect.height - 8,
      center.y - arenaRect.top + rect.height / 2 -
      Math.min(25, rect.height * .12)))
  });
}

export async function mountCombatDemo({
  root,
  fetchImpl = fetch,
  nativeVisualSource = null,
  initialArenaLight = null,
  sideSpriteMirror = undefined,
  sideViewSeparateCreatureIds = []
}) {
  if (!root || typeof root.querySelector !== "function") {
    throw new TypeError("root must provide querySelector()");
  }
  if (typeof fetchImpl !== "function") {
    throw new TypeError("fetchImpl must be a function");
  }

  const visualSource =
    await loadCombatDemoVisualSource({
      nativeVisualSource,
      fetchImpl
    });

  const profiles = createProfileRegistry(
    visualSource.profiles
  );
  const creatureMetas = new Map(
    visualSource.creatureMetas.map((meta) => [
      meta.id,
      meta
    ])
  );

  if (creatureMetas.size === 0) {
    throw new RangeError(
      "combat visual source must contain at least one creature"
    );
  }

  const creatureIds = [...creatureMetas.keys()];
  const preferredCreatureId = (
    preferredId,
    fallbackIndex = 0
  ) =>
    creatureMetas.has(preferredId)
      ? preferredId
      : creatureIds[
          Math.min(
            fallbackIndex,
            creatureIds.length - 1
          )
        ];

  let disposed = false;
  const arena = requiredElement(root, "[data-combat-arena]");
  // Every combat preview owns its arena visual unit, not only mobile.
  let refreshSideFacing=()=>{};
  const applyArenaPositionScale = () => {
    arena.style?.setProperty?.(
      CAPTURE_ARENA_AUTHOR_OFFSET_CSS_VAR,
      String(captureArenaAuthorPositionScaleV1(arena))
    );
    refreshSideFacing();
  };
  // First paint + each resize: the one actual arena owns this scale.
  // CSS-var-based body and shadow timelines automatically follow it.
  applyArenaPositionScale();
  const authorOffsetResizeObserver =
    typeof globalThis.ResizeObserver === "function"
      ? new globalThis.ResizeObserver(applyArenaPositionScale) : null;
  authorOffsetResizeObserver?.observe(arena);
  const cameraFx = createDomCameraFxRenderer({
    element: arena
  });
  const movementCueTimers = new Set();

  // One lighting state for the whole arena; each existing shadow slot
  // projects it using the collision-owned alpha of its current sprite.
  const lightControls = arena.querySelector?.("[data-shadow-light-controls]") ?? null;
  function readLightControls() {
    // The Capture Combat tab supplies its lighting at preview mount time.
    // Keep embedded controls for standalone lab fixtures and old integrations.
    if (!lightControls) return normalizeArenaShadowLightV1(initialArenaLight ?? {});
    const field = (name, fallback) =>
      lightControls?.querySelector?.("[data-shadow-light-" + name + "]")?.value ?? fallback;
    return normalizeArenaShadowLightV1({
      mode: field("mode", "silhouette"),
      azimuthDeg: field("azimuth", 50),
      elevationDeg: field("elevation", 48),
      softness: Number(field("softness", 50)) / 100,
      intensity: Number(field("intensity", 60)) / 100,
      flightHeightPx: field("flight-height", 38)
    });
  }
  let arenaLight = readLightControls();

  const slotElements =
    typeof root.querySelectorAll === "function"
      ? [...root.querySelectorAll("[data-demo-slot]")]
      : [
          requiredElement(root, '[data-demo-slot="player"]'),
          requiredElement(root, '[data-demo-slot="opponent"]')
        ];

  if (slotElements.length < 2) {
    throw new Error("Combat demo requires at least two visual slots");
  }

  // A host (Adventure) that shows the team with the face-on art without saying
  // so explicitly is in side view: mirror it like the editor preview does.
  if (sideSpriteMirror === undefined) {
    const sideTeam = slotElements.filter(slot =>
      /^(player|ally|local-)/.test(slot.dataset?.demoSlot ?? "") && slot.dataset?.demoView === "opponent");
    sideSpriteMirror = sideTeam.length > 0;
    for (const slot of sideTeam) slot.dataset.demoSide = "local";
  }

  const slots = Object.fromEntries(
    slotElements.map((container) => {
      const key = container.dataset?.demoSlot;
      if (!key) {
        throw new Error("data-demo-slot must define a slot key");
      }

      const view =
        container.dataset?.demoView ??
        (key.startsWith("opponent") ? "opponent" : "player");
      if (!["player", "opponent"].includes(view)) {
        throw new RangeError(`Unsupported demo view: ${view}`);
      }

      const defaultCreatureId =
        key === "player"
          ? preferredCreatureId("maraileron", 0)
          : key === "opponent"
            ? preferredCreatureId("braisombre", 1)
            : view === "player"
              ? preferredCreatureId("loup_volcanique", 0)
              : preferredCreatureId("golem_moussu", 1);
      const initialCreatureId =
        container.dataset?.demoCreature ?? defaultCreatureId;
      const initialMeta = creatureMetas.get(initialCreatureId);
      if (!initialMeta) {
        throw new RangeError(
          `Unknown initial demo creature: ${initialCreatureId}`
        );
      }

      return [
        key,
        createSlot({
          key,
          initialMeta,
          view,
          root,
          profiles,
          container,
          initialVisible: container.hidden !== true,
          getArenaLight: () => arenaLight,
          usePhoneArenaAuthorOffsets: true,
          sideSpriteMirror,
          sideViewSeparateCreatureIds
        })
      ];
    })
  );
  const onLightControlInput = () => {
    arenaLight = readLightControls();
    for (const slot of Object.values(slots)) slot.applyShadowLight(arenaLight);
  };
  lightControls?.addEventListener?.("input", onLightControlInput);
  lightControls?.addEventListener?.("change", onLightControlInput);

  const activeApproachBySlot = new Map();
  // Visual State owns ONE retained attack pose per slot; Runtime owns its lifetime.
  const heldAttackBySlot = new Map();
  // Bumped by every new gesture: a long ultimate animation that was replaced
  // must not restart the idle pose over its successor.
  const gestureBySlot = new Map();
  const nextGesture = slotKey => {
    const next = (gestureBySlot.get(slotKey) ?? 0) + 1;
    gestureBySlot.set(slotKey, next);
    return next;
  };
  const activeDodgeFxBySlot = new Map();
  const activeBurrowTerrainFxBySlot = new Map();

  function cancelBurrowTerrainFxFor(slotKey) {
    const handle = activeBurrowTerrainFxBySlot.get(slotKey);
    activeBurrowTerrainFxBySlot.delete(slotKey);
    handle?.cancel();
  }

  function slotOf(slotKey) {
    const slot = slots[slotKey];
    if (!slot) {
      throw new RangeError(`Unknown demo slot: ${slotKey}`);
    }
    return slot;
  }

  function defaultTargetFor(slot) {
    if(sideSpriteMirror) {
      const side=slot.container.dataset.demoSide??"enemy";
      return Object.values(slots).find(candidate=>candidate.key!==slot.key && candidate.visible && (candidate.container.dataset.demoSide??"enemy")!==side)??null;
    }
    if (slot.key === "player" && slots.opponent) {
      return slots.opponent;
    }
    if (slot.key === "opponent" && slots.player) {
      return slots.player;
    }

    return (
      Object.values(slots).find(
        (candidate) =>
          candidate.key !== slot.key &&
          candidate.visible &&
          candidate.view !== slot.view
      ) ?? null
    );
  }

  function targetFor(slot, targetSlot = null) {
    if (targetSlot !== null) {
      return slotOf(targetSlot);
    }
    return defaultTargetFor(slot);
  }

  // Target selection and action presentation share the same facing owner.
  const facingTargets=new Map();
  function faceTargetFor(slotKey,targetSlot) {
    if (!sideSpriteMirror || targetSlot===slotKey || !targetSlot) return false;
    const slot=slotOf(slotKey), target=slotOf(targetSlot);
    facingTargets.set(slotKey,targetSlot);
    if (!slot.visible || !target.visible) return false;
    return slot.setFacing(sideSpriteFacingV1(slot.motion.getBoundingClientRect(),
      target.motion.getBoundingClientRect(),slot.facing));
  }

  refreshSideFacing=()=>{
    for(const [key,target] of facingTargets)if(!activeApproachBySlot.has(key)&&!heldAttackBySlot.has(key))faceTargetFor(key,target);
  };

  function cancelDodgeAppearanceFx(
    slotKey
  ) {
    const active =
      activeDodgeFxBySlot.get(slotKey) ??
      null;
    if (!active) {
      return false;
    }
    activeDodgeFxBySlot.delete(slotKey);
    active.cancel?.();
    return true;
  }

  function playDodgeAppearanceFx(
    slotKey,
    durationMs
  ) {
    const slot = slotOf(slotKey);
    const visual =
      slot.meta?.dodgeFx ?? null;

    cancelDodgeAppearanceFx(slotKey);

    if (
      visual === null ||
      !slot.visible
    ) {
      return Object.freeze({
        status: "ignored",
        finished: Promise.resolve({
          status: "ignored"
        }),
        cancel() {}
      });
    }

    const handle =
      playDomCreatureDodgeFxV1({
        arena,
        anchor: slot.motion,
        visual,
        durationMs,
        ...(sideSpriteMirror ? {facing:slot.facing} : {})
      });

    if (handle.status !== "running") {
      return handle;
    }

    activeDodgeFxBySlot.set(
      slotKey,
      handle
    );

    Promise.resolve(
      handle.finished
    )
      .finally(() => {
        if (
          activeDodgeFxBySlot.get(
            slotKey
          ) === handle
        ) {
          activeDodgeFxBySlot.delete(
            slotKey
          );
        }
      })
      .catch(() => {});

    return handle;
  }

  function startIdleFor(slotKey) {
    if (disposed) {
      return null;
    }

    const slot = slotOf(slotKey);
    if (!slot.visible || heldAttackBySlot.has(slotKey)) {
      return null;
    }

    const idleMode=slot.meta?.idleMode ?? "engine";
    const idleVisual=slot.meta?.idleFxByView?.[slot.view] ?? null;
    const useSprite=(idleMode==="gif" || idleMode==="both") && Boolean(idleVisual?.url);
    if(useSprite) {
      slot.playMovementAppearance(idleVisual,1200,1,true);
    } else {
      slot.cancelMovementAppearance();
    }
    if(idleMode==="gif" && useSprite) {
      slot.renderer.cancel();
      return Object.freeze({status:"idle-gif"});
    }
    const event = normalizeCombatVisualEvent({
      type: "idle",
      actorId: slot.actor.id,
      intensity: 1
    });
    const plan = planAnimation({
      event,
      actor: slot.actor,
      profile: profiles.get(slot.actor.profile)
    });
    return slot.renderer.play(plan);
  }

  function schedulePlanCues({
    slot,
    profile,
    plan,
    finalBoundaryMs,
    onCue = null
  }) {
    const emitCue = (cue) => {
      if (disposed || !slot.visible) {
        return;
      }
      for (const fxPlan of planLocomotionCueFx({
        profile,
        cue
      })) {
        cameraFx.play(fxPlan);
      }
      // The same Animation Core contact cue drives optional attack-step audio.
      // No second timing sequence is created.
      try { onCue?.(cue); } catch {}
    };

    const finalCues = [];
    const localTimers = [];

    for (const cue of plan.cues ?? []) {
      if (cue.atMs >= finalBoundaryMs) {
        finalCues.push(cue);
        continue;
      }

      const timerId = globalThis.setTimeout(() => {
        movementCueTimers.delete(timerId);
        emitCue(cue);
      }, cue.atMs);
      movementCueTimers.add(timerId);
      localTimers.push(timerId);
    }

    return Object.freeze({
      flushFinal() {
        for (const cue of finalCues) {
          emitCue(cue);
        }
      },
      clear() {
        for (const timerId of localTimers) {
          globalThis.clearTimeout(timerId);
          movementCueTimers.delete(timerId);
        }
      }
    });
  }

  function playMovementFor(slotKey) {
    if (disposed) {
      const durationMs = 0;
      return Object.freeze({
        status: "disposed",
        durationMs,
        finished: Promise.resolve({ status: "disposed" })
      });
    }

    const slot = slotOf(slotKey);
    if (!slot.visible) {
      const durationMs = 0;
      return Object.freeze({
        status: "hidden",
        durationMs,
        finished: Promise.resolve({ status: "hidden" })
      });
    }

    const profile = profiles.get(slot.actor.profile);
    const event = normalizeCombatVisualEvent({
      type: "move",
      actorId: slot.actor.id,
      intensity: 1
    });
    const plan = planAnimation({
      event,
      actor: slot.actor,
      profile
    });
    const durationMs = plan.segments.reduce(
      (sum, segment) => sum + segment.durationMs,
      0
    );

    const cueSchedule = schedulePlanCues({
      slot,
      profile,
      plan,
      finalBoundaryMs: durationMs
    });

    // End previous idle artwork before a real travel animation takes ownership.
    slot.cancelMovementAppearance();
    nextGesture(slotKey);
    const movementAppearance = slot.playMovementAppearance(
      creatureMovementAppearanceForViewV1(slot.meta, slot.view),
      durationMs,
      sideSpriteMirror ? slot.sideDirection : (slot.view === "player" ? 1 : -1)
    );
    const handle = slot.renderer.play(plan);
    const finished = handle.finished
      .then((result) => {
        if (
          result?.status === "finished" &&
          !disposed &&
          slot.visible
        ) {
          cueSchedule.flushFinal();
          startIdleFor(slotKey);
        }
        return result;
      })
      .finally(() => {
        cueSchedule.clear();
        movementAppearance?.cancel?.();
      });

    return Object.freeze({
      status: "moving",
      durationMs,
      finished
    });
  }

  function playEventFor(
    slotKey,
    type,
    { targetSlot = null, metadata = {} } = {}
  ) {
    if (disposed) {
      return Promise.resolve({ status: "disposed" });
    }

    const slot = slotOf(slotKey);
    if (!slot.visible) {
      return Promise.resolve({ status: "hidden" });
    }

    if (type === "idle") {
      // Public idle event uses the same mode selector as startup/recovery.
      return Promise.resolve(startIdleFor(slotKey));
    }
    const gesture = nextGesture(slotKey);
    if (type === "defense") {
      slot.cancelMovementAppearance();
      // Defense is presentation-only, but the authored GIF must resume after it.
      return Promise.resolve(playDodgeAppearanceFx(slotKey,metadata?.durationMs).finished)
        .then(result=>{
          if(!disposed && slot.visible) startIdleFor(slotKey);
          return result;
        });
    }

    const heldAttack = heldAttackBySlot.get(slotKey);
    if (type === "hit" && heldAttack) {
      // A non-lethal hit cannot restart idle over an unbroken channel pose.
      return Promise.resolve({ status: "held" });
    }
    // A charged cast holds its attack pose until the channel itself starts.
    const channelTakesOver = heldAttack && !heldAttack.channel &&
      metadata?.useChannelAppearance === true &&
      Boolean(creatureChannelAppearanceForViewV1(slot.meta, slot.view)?.url);
    if (type === "attack" && metadata?.holdAttackPose === true && heldAttack && !channelTakesOver) {
      return Promise.resolve({ status: "held" });
    }
    if (heldAttack && type !== "defense" && type !== "hit") {
      releaseHeldAttackPoseFor(slotKey);
    }

    const activeApproach = activeApproachBySlot.get(slotKey);
    if (type === "hit" && activeApproach) {
      return Promise.resolve(activeApproach.finished).then(
        (approachResult) => {
          if (
            disposed ||
            !slot.visible ||
            approachResult?.status !== "finished"
          ) {
            return approachResult ?? { status: "cancelled" };
          }
          return playEventFor(slotKey, type, { targetSlot });
        }
      );
    }

    const target =
      type === "attack"
        ? targetFor(slot, targetSlot)
        : null;

    if (target?.visible) faceTargetFor(slotKey,target.key);
    try {
      if (type !== "idle") slot.cancelMovementAppearance();
      const event = normalizeCombatVisualEvent({
        type,
        actorId: slot.actor.id,
        targetId:
          type === "attack" && target?.visible
            ? target.actor.id
            : null,
        intensity: 1,
        metadata
      });

      const plan = planAnimation({
        event,
        actor: slot.actor,
        profile: profiles.get(slot.actor.profile)
      });

      // The existing KO lifecycle waits for the authored sprite to be ready,
      // then runs its exact duration instead of the procedural paper fall.
      const koVisual=type==="ko"?slot.meta.koFxByView?.[slot.view]:null;
      if(koVisual?.url){
        const authored=planAuthoredCreatureKoV1({actor:slot.actor,visual:koVisual});
        const duration=authored.segments[0].durationMs;
        const appearance=slot.playMovementAppearance(koVisual,duration,sideSpriteMirror?slot.sideDirection:(slot.view==="player"?1:-1));
        let timer;
        const timeout=new Promise(resolve=>{timer=setTimeout(()=>resolve(false),1500);});
        return Promise.race([appearance?.ready??Promise.resolve(false),timeout]).then(ready=>{
          clearTimeout(timer);
          if(disposed||!slot.visible){appearance?.cancel?.();return {status:"cancelled"};}
          if(!ready){appearance?.cancel?.();return slot.renderer.play(plan).finished;}
          return slot.renderer.play(authored).finished.then(result=>{
            if(result?.status!=="finished")appearance?.cancel?.();
            return result;
          });
        }).catch(error=>{clearTimeout(timer);appearance?.cancel?.();throw error;});
      }

      // The slot's real camera view chooses the pose. A V5 single-sprite
      // creature continues using its original rangedAttackFx for both sides.
      const useSpecial = metadata?.useSpecialAppearance === true;
      const holdAttackPose = type === "attack" && metadata?.holdAttackPose === true;
      const channelVisual = holdAttackPose && metadata?.useChannelAppearance === true
        ? creatureChannelAppearanceForViewV1(slot.meta, slot.view) : null;
      const rangedVisual = channelVisual?.url ? channelVisual : useSpecial
        ? creatureSpecialAppearanceForViewV1(slot.meta, slot.view)
        : creatureRangedAppearanceForViewV1(slot.meta, slot.view);
      const planMs = plan.segments.reduce((sum, segment) => sum + segment.durationMs, 0);
      // Only a real special sprite gets the longer, whole-strip playback.
      const specialMs = useSpecial && !holdAttackPose &&
        creatureSpecialOnlyAppearanceForViewV1(slot.meta, slot.view)?.url
          ? Math.max(planMs, creatureSpecialAttackDurationMsV1(rangedVisual))
          : 0;
      const rangedAppearance =
        type === "attack" &&
        metadata?.useRangedAppearance === true &&
        rangedVisual?.url
          ? slot.playMovementAppearance(
              holdAttackPose ? (channelVisual?.url ? { ...rangedVisual, playbackMode: "loop" }
                : { ...rangedVisual, playbackMode: "hold-last" })
                : specialMs ? { ...rangedVisual, playbackMode: "stretch" } : rangedVisual,
              specialMs || planMs,
              sideSpriteMirror ? slot.sideDirection : (slot.view === "player" ? 1 : -1)
            )
          : null;

      const dodgeAppearance =
        type === "dodge"
          ? playDodgeAppearanceFx(
              slotKey,
              metadata?.durationMs
            )
          : null;

      let handle;
      try {
        handle = slot.renderer.play(plan);
      } catch (error) {
        dodgeAppearance?.cancel?.();
        rangedAppearance?.cancel?.();
        throw error;
      }

      if (holdAttackPose) {
        heldAttackBySlot.set(slotKey, { appearance: rangedAppearance, channel: Boolean(channelVisual?.url) });
      }
      const finished = specialMs && rangedAppearance
        ? Promise.all([handle.finished,
            new Promise(resolve => globalThis.setTimeout(resolve, specialMs))])
            .then(([result]) => gestureBySlot.get(slotKey) === gesture
              ? result : { status: "cancelled" })
        : handle.finished;
      return finished.then((result) => {
        if (
          result?.status === "finished" &&
          !disposed &&
          !holdAttackPose &&
          !["idle", "ko", "recall"].includes(type) &&
          slot.visible
        ) {
          startIdleFor(slotKey);
        }
        return result;
      }).finally(() => {
        if (!holdAttackPose || !heldAttackBySlot.has(slotKey)) {
          rangedAppearance?.cancel?.();
        }
      });
    } catch (error) {
      return Promise.reject(error);
    }
  }

  function playApproachFor(
    slotKey,
    approachMode,
    {
      travelMs,
      targetSlot = null,
      onPhase = null,
      onContact = null,
      obstacleRectsFor = null,
      onFootfall = null,
      holdOnContact = false,
      burrowTerrainSprites = null,
      useSpecialAppearance = false
    } = {}
  ) {
    if (disposed) {
      return Promise.resolve({ status: "disposed" });
    }

    if (!["ground", "teleport", "aerial", "burrow"].includes(approachMode)) {
      return playEventFor(slotKey, "attack", {
        targetSlot
      });
    }

    if (
      onContact !== null &&
      typeof onContact !== "function"
    ) {
      throw new TypeError(
        "onContact must be a function when supplied"
      );
    }

    if (onFootfall !== null && typeof onFootfall !== "function") {
      throw new TypeError("onFootfall must be a function when supplied");
    }

    const slot = slotOf(slotKey);
    const target = targetFor(slot, targetSlot);
    if (!slot.visible || !target?.visible) {
      return Promise.resolve({ status: "hidden" });
    }

    faceTargetFor(slotKey,target.key);
    nextGesture(slotKey);
    slot.cancelMovementAppearance();
    const actorRect = slot.motion.getBoundingClientRect();
    const targetRect = target.motion.getBoundingClientRect();
    const arenaRect = arena.getBoundingClientRect();

    const actorCenterX = actorRect.left + actorRect.width / 2;
    const actorCenterY = actorRect.top + actorRect.height / 2;
    // Approaches targeting the ground must not chase a model in flight.
    // Burrow always targets the resting camp; Runtime alone owns hits.
    const airborneTarget =
      approachMode === "ground" &&
      activeApproachBySlot.get(targetSlot)?.approachMode === "aerial";
    const targetAim = approachMode === "aerial" || airborneTarget ||
      approachMode === "burrow"
      ? restingTargetCenterForApproachV1(target)
      : {
          x: targetRect.left + targetRect.width / 2,
          y: targetRect.top + targetRect.height / 2
        };
    const targetCenterX = targetAim.x;
    const targetCenterY = targetAim.y;
    const approachDepth =
      actorCenterY >= targetCenterY ? "front" : "behind";

    const visualType =
      approachMode === "ground"
        ? "ground-attack"
        : approachMode === "teleport"
          ? "teleport-attack"
          : approachMode === "aerial"
            ? "aerial-attack"
            : "burrow-attack";

    const arenaExitTranslateY =
      -(actorRect.bottom - arenaRect.top + 24);

    const event = normalizeCombatVisualEvent({
      type: visualType,
      actorId: slot.actor.id,
      targetId: target.actor.id,
      intensity: 1,
      metadata: {
        targetTranslateX: targetCenterX - actorCenterX,
        targetTranslateY: targetCenterY - actorCenterY,
        arenaHeight: arenaRect.height,
        arenaExitTranslateY,
        travelMs
      }
    });

    const profile = profiles.get(slot.actor.profile);
    const plan = planAnimation({
      event,
      actor: slot.actor,
      profile
    });
    const planDurationMs = plan.segments.reduce(
      (sum, segment) => sum + segment.durationMs,
      0
    );
    const cueSchedule = schedulePlanCues({
      slot,
      profile,
      plan,
      finalBoundaryMs: planDurationMs,
      onCue: onFootfall ? cue => {
        if (cue.type === "footfall") onFootfall(cue);
      } : null
    });

    slot.setApproachActive(true, approachDepth);

    const approachAppearance = creatureMovementAppearanceForApproachV1(
      slot.meta, slot.view, approachMode
    );
    // A contact ultimate with its own sprite shows it for the whole approach;
    // without one the authored movement pose stays, as for any approach.
    const specialApproach = useSpecialAppearance
      ? creatureSpecialOnlyAppearanceForViewV1(slot.meta, slot.view) : null;
    const flightSpecial = approachMode === "aerial";
    const firstAppearance = specialApproach?.url && !flightSpecial
      ? { ...specialApproach, playbackMode: "stretch" } : approachAppearance;
    let activeAppearance = firstAppearance
      ? slot.playMovementAppearance(
          firstAppearance,
          specialApproach?.url ? planDurationMs : approachMode === "aerial" ? planDurationMs : travelMs,
          sideSpriteMirror ? slot.sideDirection : (targetCenterX >= actorCenterX ? 1 : -1)
        )
      : null;
    // This is the same sprite/collision owner as locomotion, not a second
    // animation system. During a flight, the authored attack pose is shown
    // for the dive; outside that phase the movement pose remains active.
    const aerialAttackAppearance = approachMode === "aerial"
      ? specialApproach ??
        creatureAerialAppearanceForPhaseV1(slot.meta, slot.view, "aerial-arc-impact")
      : null;
    const appearanceDirection = sideSpriteMirror ? slot.sideDirection : (targetCenterX >= actorCenterX ? 1 : -1);
    const handle = slot.renderer.play(plan);
    // Burrow FX follows the same visual travelMs/geometry as Animation Core.
    // It never owns collisions, gameplay presence or impact timing.
    cancelBurrowTerrainFxFor(slotKey);
    let burrowTerrainFx = null;
    if (approachMode === "burrow") {
      const toGround = (rect) => ({
        x: rect.left - arenaRect.left + rect.width / 2,
        y: Math.max(8,Math.min(arenaRect.height - 8,
          rect.bottom - arenaRect.top - Math.min(25,rect.height * .12)))
      });
      try {
        burrowTerrainFx = playDomBurrowTerrainFxV2({
          arena,
          from: toGround(actorRect),
          to: burrowGroundPointForApproachV1(target, arenaRect),
          travelMs,
          sprites: burrowTerrainSprites ?? defaultBurrowSpritesV1()
        });
        activeBurrowTerrainFxBySlot.set(slotKey,burrowTerrainFx);
      } catch (error) {
        // A missing animation API may suppress decoration, never combat.
        console.warn("Burrow terrain FX unavailable",error);
      }
    }
    // Flight/gliding/teleport have no footfalls: one travel sound at takeoff.
    if (onFootfall && !(plan.cues ?? []).some(cue => cue.type === "footfall")) {
      try { onFootfall({ type: "movement", atMs: 0, intensity: 1 }); } catch {}
    }
    const phaseTimers = [];
    let contactReturnHandle = null;
    let contactStoppedOutbound = false;
    let heldAtContact = false;

    const contactWatcher =
      approachMode !== "burrow" &&
      typeof onContact === "function"
        ? watchVisibleModelContact({
            sourceModel: slot.collisionModel,
            targetModel: target.collisionModel,
            continuous: approachMode !== "teleport",
            // The same actor-body watcher checks live CombatEntityOverlay
            // wall bounds, not a second RAF or an inferred hit at timeout.
            obstacleRectsFor: approachMode === "ground" ? obstacleRectsFor : null,
            sourceRectFor: () => slot.motion.getBoundingClientRect(),
            onContact(contact) {
              // Aerial contact resolves damage once through CombatRuntime,
              // but the creature must complete its planned dive and normal
              // home phase. Only ground contact can stop outbound travel.
              if (approachMode === "aerial") {
                onContact();
                return;
              }
              if (
                !contactStoppedOutbound &&
                approachMode !== "teleport" &&
                typeof slot.renderer.returnActiveToBaseFromCurrent === "function"
              ) {
                contactStoppedOutbound = true;
                cueSchedule.clear();
                for (const timerId of phaseTimers) {
                  globalThis.clearTimeout(timerId);
                }
                phaseTimers.length = 0;

                const paused = holdOnContact === true &&
                  typeof slot.renderer.pauseActive === "function" &&
                  slot.renderer.pauseActive();
                const contactResult = onContact(contact);
                if (paused && contactResult?.outcome === "contact_held") {
                  heldAtContact = true;
                  contactWatcher?.cancel();
                } else {
                  contactReturnHandle =
                    slot.renderer.returnActiveToBaseFromCurrent();
                }
                return;
              }

              onContact(contact);
            }
          })
        : null;

    const finished = handle.finished.then(async (result) => {
      if (contactReturnHandle) {
        return contactReturnHandle.finished;
      }
      return result;
    });

    const approachRecord = Object.freeze({
      handle,
      finished,
      contactWatcher,
      approachMode,
      releaseHold() {
        if (!heldAtContact || contactReturnHandle) return false;
        heldAtContact = false;
        contactReturnHandle =
          slot.renderer.returnActiveToBaseFromCurrent();
        return true;
      }
    });
    activeApproachBySlot.set(slotKey, approachRecord);

    let phaseAtMs = 0;

    if (typeof onPhase === "function" || aerialAttackAppearance?.url) {
      for (const segment of plan.segments) {
        const payload = Object.freeze({
          label: segment.label,
          phaseDurationMs: segment.durationMs,
          atMs: phaseAtMs
        });

        // Reuse the existing AnimationPlan phase scheduler and the single
        // creature-appearance owner. No independent timer or gameplay clock.
        const presentPhase = () => {
          if (approachMode === "aerial" && aerialAttackAppearance?.url &&
              ["aerial-arc-impact", "aerial-home"].includes(payload.label)) {
            const phaseAppearance = payload.label === "aerial-arc-impact"
              ? aerialAttackAppearance
              : creatureAerialAppearanceForPhaseV1(slot.meta, slot.view, payload.label);
            activeAppearance?.cancel?.();
            activeAppearance = phaseAppearance?.url
              ? slot.playMovementAppearance(
                  payload.label === "aerial-arc-impact"
                    ? { ...phaseAppearance, playbackMode: "stretch" }
                    : phaseAppearance,
                  payload.phaseDurationMs,
                  appearanceDirection
                )
              : null;
          }
          if (typeof onPhase === "function") {
            try { onPhase(payload); } catch {}
          }
        };

        if (phaseAtMs === 0) {
          presentPhase();
        } else {
          const timerId = globalThis.setTimeout(() => {
            if (disposed || !slot.visible) return;
            presentPhase();
          }, phaseAtMs);
          phaseTimers.push(timerId);
        }

        phaseAtMs += segment.durationMs;
      }
    }

    return finished
      .then((result) => {
        if (activeApproachBySlot.get(slotKey) === approachRecord) {
          activeApproachBySlot.delete(slotKey);
        }
        if (
          result?.status === "finished" &&
          !disposed &&
          slot.visible
        ) {
          cueSchedule.flushFinal();
          startIdleFor(slotKey);
        }
        return result;
      })
      .finally(() => {
        contactWatcher?.cancel();
        cueSchedule.clear();
        if (activeApproachBySlot.get(slotKey) === approachRecord) {
          activeApproachBySlot.delete(slotKey);
        }
        activeAppearance?.cancel?.();
        if (activeBurrowTerrainFxBySlot.get(slotKey) === burrowTerrainFx) {
          cancelBurrowTerrainFxFor(slotKey);
        }
        slot.setApproachActive(false);
        for (const timerId of phaseTimers) {
          globalThis.clearTimeout(timerId);
        }
      });
  }

  function releaseHeldApproachFor(slotKey) {
    const active = activeApproachBySlot.get(slotKey);
    return active?.releaseHold?.() === true;
  }

  function hasHeldAttackPoseFor(slotKey) {
    return heldAttackBySlot.has(slotKey);
  }

  function releaseHeldAttackPoseFor(slotKey, { playChannelEnd = false } = {}) {
    const held = heldAttackBySlot.get(slotKey);
    if (!held) return false;
    heldAttackBySlot.delete(slotKey);
    held.appearance?.cancel?.();
    const slot = slotOf(slotKey);
    if (!slot.visible) return true;
    const end = playChannelEnd && held.channel
      ? creatureChannelAppearanceForViewV1(slot.meta, slot.view, "channelEnd") : null;
    if (!end?.url) {
      startIdleFor(slotKey);
      return true;
    }
    // Any later gesture replaces the release and keeps ownership of the pose.
    const gesture = nextGesture(slotKey);
    const durationMs = creatureSpecialAttackDurationMsV1(end);
    const appearance = slot.playMovementAppearance(
      { ...end, playbackMode: "stretch" }, durationMs,
      sideSpriteMirror ? slot.sideDirection : (slot.view === "player" ? 1 : -1));
    globalThis.setTimeout(() => {
      if (disposed || gestureBySlot.get(slotKey) !== gesture) return;
      appearance?.cancel?.();
      if (slot.visible) startIdleFor(slotKey);
    }, durationMs);
    return true;
  }

  function cancelFor(slotKey) {
    const slot = slotOf(slotKey);
    nextGesture(slotKey);
    heldAttackBySlot.delete(slotKey);
    const activeApproach =
      activeApproachBySlot.get(slotKey) ?? null;
    activeApproach?.contactWatcher?.cancel();
    activeApproachBySlot.delete(slotKey);
    cancelBurrowTerrainFxFor(slotKey);
    cancelDodgeAppearanceFx(slotKey);
    slot.setApproachActive(false);
    slot.cancelMovementAppearance();
    slot.renderer.cancel();
    if (slot.visible) {
      startIdleFor(slotKey);
    }
  }

  function setCreatureFor(
    slotKey,
    creatureId,
    { displayName = null } = {}
  ) {
    if (disposed) {
      throw new Error("combat visual controller has been disposed");
    }

    const meta = creatureMetas.get(creatureId);
    if (!meta) {
      throw new RangeError(`Unknown demo creature: ${creatureId}`);
    }

    const slot = slotOf(slotKey);
    heldAttackBySlot.delete(slotKey);
    cancelDodgeAppearanceFx(slotKey);
    cancelBurrowTerrainFxFor(slotKey);
    slot.setCreature(meta, displayName);
    slot.setVisible(true);
    startIdleFor(slotKey);

    return Object.freeze({
      slotKey,
      creatureId,
      displayName: displayName ?? meta.name,
      profile: meta.profile
    });
  }

  function setSlotVisible(slotKey, visible) {
    const slot = slotOf(slotKey);
    if (!visible) {
      heldAttackBySlot.delete(slotKey);
      cancelDodgeAppearanceFx(slotKey);
      cancelBurrowTerrainFxFor(slotKey);
    }
    slot.setVisible(Boolean(visible));
    if (slot.visible) {
      refreshSideFacing();
      startIdleFor(slotKey);
    }
  }

  function getCreatureDescriptor(creatureId) {
    const meta = creatureMetas.get(creatureId);
    if (!meta) {
      throw new RangeError(`Unknown demo creature: ${creatureId}`);
    }
    const iconAsset =
      meta.runtimePreview?.icon ?? meta.views.icon;
    return Object.freeze({
      id: meta.id,
      name: meta.name,
      profile: meta.profile,
      iconUrl: creatureAssetUrl(meta, iconAsset)
    });
  }

  for (const slotKey of Object.keys(slots)) {
    startIdleFor(slotKey);
  }

  return Object.freeze({
    playEventFor,
    faceTargetFor(slotKey,targetSlot) {
      if (activeApproachBySlot.has(slotKey) || heldAttackBySlot.has(slotKey)) return false;
      return faceTargetFor(slotKey,targetSlot);
    },
    playMovementFor,
    playApproachFor,
    releaseHeldApproachFor,
    releaseHeldAttackPoseFor,
    hasHeldAttackPoseFor,
    cancelFor,
    startIdleFor,
    setCreatureFor,
    setSlotVisible,
    getCreatureDescriptor,
    getMovementAppearanceFor(slotKey) {
      const slot=slotOf(slotKey);
      return creatureMovementAppearanceForViewV1(slot.meta,slot.view);
    },
    getAttackAppearanceFor(slotKey) {
      const slot=slotOf(slotKey);
      return creatureRangedAppearanceForViewV1(slot.meta,slot.view);
    },
    playCameraFx(plan) {
      return cameraFx.play(plan);
    },
    getFxAnchorFor(slotKey, anchorName = "head") {
      return slotOf(slotKey).getFxAnchor(anchorName);
    },
    getCollisionModelFor(slotKey) {
      return slotOf(slotKey).collisionModel;
    },
    getVisibleTargetRectFor(slotKey) {
      const frame =
        slotOf(slotKey).collisionModel.snapshot();
      return visibleModelOpaqueRect(frame);
    },
    // Actor profile alone owns its base placement. The FX renderer uses
    // this resting offset without following transient flight/burrow motion.
    getRestingOffsetFor(slotKey) {
      const actor = slotOf(slotKey).actor;
      const position = actor?.position;
      const factor = actor?.positionScaleVar
        ? captureArenaAuthorPositionScaleV1(arena) : 1;
      return Object.freeze({
        x: (Number(position?.x) || 0) * factor,
        y: (Number(position?.y) || 0) * factor
      });
    },
    getStatusPresentationTargetFor(slotKey) {
      const slot = slotOf(slotKey);
      const tinted = slot.getMovementTintTarget();
      return Object.freeze({
        motion: slot.motion,
        image: slot.image,
        tintHost: tinted.host,
        tintMaskUrl: tinted.maskUrl
      });
    },
    getCreatureFor(slotKey) {
      return slotOf(slotKey).meta.id;
    },
    getCreatureAudioFor(slotKey) {
      return slotOf(slotKey).meta.audio ?? null;
    },
    get slotKeys() {
      return Object.freeze(Object.keys(slots));
    },
    dispose() {
      if (disposed) {
        return;
      }
      disposed = true;
      lightControls?.removeEventListener?.("input", onLightControlInput);
      lightControls?.removeEventListener?.("change", onLightControlInput);
      activeApproachBySlot.clear();
      facingTargets.clear();
      for (const key of activeBurrowTerrainFxBySlot.keys()) {
        cancelBurrowTerrainFxFor(key);
      }
      for (
        const handle of
        activeDodgeFxBySlot.values()
      ) {
        handle.cancel?.();
      }
      activeDodgeFxBySlot.clear();
      for (const timerId of movementCueTimers) {
        globalThis.clearTimeout(timerId);
      }
      movementCueTimers.clear();
      cameraFx.dispose();
      authorOffsetResizeObserver?.disconnect();
      arena.style?.removeProperty?.(CAPTURE_ARENA_AUTHOR_OFFSET_CSS_VAR);
      heldAttackBySlot.clear();
      for (const slot of Object.values(slots)) {
        slot.dispose();
      }
    }
  });
}

function createSlot({
  key,
  initialMeta,
  view,
  root,
  profiles,
  container = null,
  initialVisible = true,
  getArenaLight = () => normalizeArenaShadowLightV1(),
  usePhoneArenaAuthorOffsets = false,
  sideSpriteMirror = false,
  sideViewSeparateCreatureIds = []
}) {
  const slotContainer =
    container ??
    requiredElement(root, `[data-demo-slot="${key}"]`);

  const shadowElement =
    requiredElement(
      slotContainer,
      "[data-demo-shadow]"
    );
  const motion = requiredElement(slotContainer, "[data-demo-motion]");
  const image = requiredElement(slotContainer, "[data-demo-image]");
  const label = requiredElement(slotContainer, "[data-demo-label]");
  const profileLabel = slotContainer.querySelector("[data-demo-profile]");
  const collisionModel =
    createDomVisibleModelCollisionModel({
      motion,
      image
    });
  const movementAppearance = createDomCreatureMovementVisualV1({
    motion, image, collisionModel,onAppearanceChange:syncAppearanceShadow
  });

  // A team creature with its own left profile shows its DOS art, unmirrored.
  const declaredView = view;
  let separateProfile = false;
  let facing = 1;
  let meta = null;
  let actor = null;
  let renderer = null;
  let visible = Boolean(initialVisible);
  let assetReady = false;
  let imageLoadToken = 0;
  let lastShadowLayout = null;
  let silhouetteMaskUrl = null;
  let restingShadow=null,activeShadow=null,shadowByMask=new WeakMap();

  // Cache only presentation geometry for each collision-owned first-frame
  // mask. No new image loader, collision model, or per-frame timer.
  function setFacing(next) {
    if (!sideSpriteMirror || separateProfile || next===facing) return false;
    facing=next;
    motion.style.setProperty(SIDE_SPRITE_MIRROR_VAR_V1,String(facing));
    applyShadowLight();
    return true;
  }
  function shadowShapeFor(mask) {
    const actual=facing<0 ? sideSpriteMirroredMaskV1(mask) : mask;
    let shape=shadowByMask.get(actual);
    if(!shape){
      const profileShadow={
        ...(profiles.get(actor.profile).presentation?.shadow??{}),
        offsetXPct:(meta.shadowOffset?.x??0)*facing,offsetYPct:meta.shadowOffset?.y??0
      };
      shape={layout:groundShadowLayoutFromOpaqueMaskV2(actual,profileShadow),
        url:shadowSilhouetteUrlFromOpaqueMaskV1(actual)};
      shadowByMask.set(actual,shape);
    }
    return shape;
  }
  function syncAppearanceShadow(appearance) {
    if(!restingShadow)return;
    if(appearance===null)activeShadow=null;
    else {
      activeShadow={mask:appearance.mask,visual:appearance.visual};
    }
    applyShadowLight();
  }

  function applyShadowLight(light = getArenaLight()) {
    if (!restingShadow) return;
    if(activeShadow){
      const arena=motion.closest?.("[data-combat-arena]")??null;
      const width=motion.clientWidth||motion.offsetWidth||0;
      const height=motion.clientHeight||motion.offsetHeight||0;
      const shape=shadowShapeFor(activeShadow.mask);
      lastShadowLayout=projectGroundShadowAppearanceV1(shape.layout,{
        scale:Number(activeShadow.visual.displayScale)||1,
        xPct:width?100*fxAuthorPixelsV1(arena,activeShadow.visual.offsetX)*facing/width:0,
        yPct:height?100*fxAuthorPixelsV1(arena,activeShadow.visual.offsetY)/height:0
      });
      silhouetteMaskUrl=shape.url;
    }else{
      const shape=shadowShapeFor(restingShadow.mask);
      const rest=movementAppearance.restShadowPose();
      const width=motion.clientWidth||motion.offsetWidth||0;
      const height=motion.clientHeight||motion.offsetHeight||0;
      const arena=motion.closest?.("[data-combat-arena]")??null;
      lastShadowLayout=rest?projectGroundShadowAppearanceV1(shape.layout,{
        scale:rest.displayScale,
        xPct:((rest.shiftXPct||0)+(width?100*fxAuthorPixelsV1(arena,rest.offsetX)/width:0))*facing,
        yPct:(rest.shiftYPct||0)+(height?100*fxAuthorPixelsV1(arena,rest.offsetY)/height:0)
      }):shape.layout;
      silhouetteMaskUrl=shape.url;
    }
    shadowElement.dataset.shadowFootprint=lastShadowLayout.opaqueWidthRatio.toFixed(3);
    shadowElement.dataset.shadowAppearance=activeShadow?"sprite":"base";
    const settings = normalizeArenaShadowLightV1(light);
    const profile = profiles.get(actor.profile);
    // Morphology is defined only by the active profile, never inferred again
    // from the actor profile ID (which is only a registry lookup key).
    const flying = profile?.locomotion?.style === "flight";
    const projection = projectArenaShadowLightV1(settings, { flying });
    const projected = settings.mode === "silhouette" && silhouetteMaskUrl !== null;
    const resolvedMode = projected ? "silhouette" : settings.mode === "silhouette" ? "soft" : settings.mode;
    shadowElement.dataset.shadowMode = resolvedMode;
    shadowElement.style.width = projected ? "100%" : lastShadowLayout.widthPct.toFixed(2) + "%";
    // The model paints into the motion's square image frame. An absolute
    // 100% HEIGHT shadow instead measures the taller fighter container,
    // detaching the shadow from scaled player sprites (e.g. 1.7x).
    // In projected mode CSS aspect-ratio copies the same square image frame.
    shadowElement.style.height = projected ? "auto" : lastShadowLayout.heightPct.toFixed(2) + "%";
    shadowElement.style.filter = projected ? "none" : "blur(" + projection.blurPx.toFixed(2) + "px)";
    slotContainer.style?.setProperty?.("--creature-shadow-left", (projected ? 50 : lastShadowLayout.centerXPct).toFixed(2) + "%");
    // The small ellipse's bottom offset is not the full alpha canvas origin.
    // Preserve the real sprite-frame alignment and pivot on its ground contact.
    slotContainer.style?.setProperty?.("--creature-shadow-bottom", (projected ? 0 : lastShadowLayout.bottomPct).toFixed(2) + "%");
    slotContainer.style?.setProperty?.("--shadow-light-foot-x", lastShadowLayout.contactXPct.toFixed(2) + "%");
    slotContainer.style?.setProperty?.("--shadow-light-foot-y", (lastShadowLayout.contactYPct ?? (100 - lastShadowLayout.bottomPct - lastShadowLayout.heightPct / 2)).toFixed(2) + "%");
    slotContainer.style?.setProperty?.("--creature-shadow-offset-x", lastShadowLayout.offsetXPct.toFixed(2) + "%");
    slotContainer.style?.setProperty?.("--creature-shadow-offset-y", lastShadowLayout.offsetYPct.toFixed(2) + "%");
    slotContainer.style?.setProperty?.("--creature-shadow-opacity", String(settings.mode === "contact" ? lastShadowLayout.opacity : projection.opacity));
    slotContainer.style?.setProperty?.("--shadow-light-cast-x", projection.castXPct.toFixed(2) + "%");
    slotContainer.style?.setProperty?.("--shadow-light-cast-y", projection.castYPct.toFixed(2) + "%");
    slotContainer.style?.setProperty?.("--shadow-light-skew", projection.skewDeg.toFixed(2) + "deg");
    slotContainer.style?.setProperty?.("--shadow-light-flatten", String(projection.flatten));
    slotContainer.style?.setProperty?.("--shadow-light-blur", projection.blurPx.toFixed(2) + "px");
    slotContainer.style?.setProperty?.("--shadow-light-mask", silhouetteMaskUrl ?? "none");
    slotContainer.style?.setProperty?.("--shadow-appearance-scale",String(lastShadowLayout.appearanceScale??1));
  }

  function rebuildActor(asset) {
    renderer?.dispose();

    const normalizedActor = normalizeVisualActor({
      id: `${meta.id}-${key}`,
      creatureId: meta.id,
      profile: meta.profile,
      asset,
      view,
      scale: meta.displayScale?.[view] ?? meta.scale ?? 1,
      position: meta.offsetByView?.[view] ?? meta.offset ?? { x: 0, y: 0 },
      transformOrigin:
        meta.transformOrigin ?? { x: "50%", y: "50%" }
    });
    // Renderer-only option; authored data and VisualActor canonical schema
    // remain untouched, including the wolf's opponent Y=+60.
    actor = usePhoneArenaAuthorOffsets
      ? Object.freeze({
          ...normalizedActor,
          positionScaleVar: CAPTURE_ARENA_AUTHOR_OFFSET_CSS_VAR,
          ...(sideSpriteMirror ? {sideSpriteMirror:true} : {}),
          get facing(){return !sideSpriteMirror?normalizedActor.facing:(separateProfile||facing<0?"left":"right");}
        })
      : normalizedActor;

    slotContainer.style?.setProperty?.(
      "--creature-display-scale",
      String(actor.scale)
    );

    // Ground shadow layout is set once, from the accepted resting image.
    // The profile must not independently overwrite contact position.

    renderer = createDomActorRenderer({
      element: motion,
      shadowElement,
      actor
    });
  }

  function loadRuntimeAsset(runtimeUrl) {
    const token = ++imageLoadToken;
    assetReady = false;
    collisionModel.clear();
    lastShadowLayout = null;
    silhouetteMaskUrl = null;
    restingShadow=null;activeShadow=null;shadowByMask=new WeakMap();
    image.hidden = true;
    shadowElement.style.visibility = "hidden";
    slotContainer.dataset.visibleCollisionReady = "false";
    image.removeAttribute("src");
    image.crossOrigin = "anonymous";

    let settled = false;
    const markReady = () => {
      if (token !== imageLoadToken || settled) {
        return;
      }

      const collisionReady =
        collisionModel.refreshFromImage();
      if (!collisionReady) {
        // A decoded creature image is still a valid combat appearance even
        // when its optional pixel-alpha collision mask cannot be read (e.g.
        // cross-origin canvas restrictions). Combat Rules keep hit authority;
        // the existing geometry fallback handles unavailable masks.
        settled = true;
        assetReady = true;
        slotContainer.dataset.visibleCollisionReady = "false";
        image.hidden = !visible;
        return;
      }

      // The collision mask is already available after refreshFromImage().
      // A DOM snapshot can still be null when this arena is initially
      // hidden: ground-shadow layout must not depend on screen geometry.
      const opaqueMask = collisionModel.opaqueMask;
      if (!opaqueMask) return;
      const profileShadow = {
        ...(profiles.get(actor.profile).presentation?.shadow ?? {}),
        offsetXPct: meta.shadowOffset?.x ?? 0,
        offsetYPct: meta.shadowOffset?.y ?? 0
      };
      const layout = groundShadowLayoutFromOpaqueMaskV2(
        opaqueMask, profileShadow
      );
      lastShadowLayout = layout;
      silhouetteMaskUrl = shadowSilhouetteUrlFromOpaqueMaskV1(opaqueMask);
      restingShadow={mask:opaqueMask};
      shadowByMask.set(opaqueMask,{layout,url:silhouetteMaskUrl});
      shadowElement.dataset.shadowFootprint = layout.opaqueWidthRatio.toFixed(3);
      applyShadowLight();
      settled = true;
      shadowElement.style.visibility = "visible";
      assetReady = true;
      slotContainer.dataset.visibleCollisionReady = "true";
      image.hidden = !visible;
    };

    image.addEventListener("load", markReady, {
      once: true
    });
    image.src = runtimeUrl;

    if (image.complete && image.naturalWidth > 0) {
      markReady();
    }
  }

  function setCreature(nextMeta, displayName = null) {
    if (!profiles.has(nextMeta.profile)) {
      throw new Error(
        `Unknown profile ${nextMeta.profile} for ${nextMeta.id}`
      );
    }

    meta = nextMeta;
    // Only the camp facing left (the enemies, on the right of the screen) needs
    // an authored left profile; the team faces right with its right profile.
    separateProfile = sideSpriteMirror && slotContainer.dataset?.demoSide !== "local" &&
      sideViewSeparateCreatureIds.includes(meta.id);
    view = separateProfile ? "player" : declaredView;
    if (separateProfile && facing !== 1) {
      facing = 1;
      motion.style.setProperty(SIDE_SPRITE_MIRROR_VAR_V1, "1");
    }
    label.textContent = displayName ?? meta.name;
    if (profileLabel) {
      profileLabel.textContent = meta.profile;
    }

    const runtimeAsset =
      meta.runtimePreview?.[view] ?? meta.views[view];
    const runtimeUrl = creatureAssetUrl(
      meta,
      runtimeAsset
    );

    movementAppearance.prepare(
      creatureMovementAppearanceForViewV1(meta, view),
      runtimeUrl,
      meta.rangedAttackFx ?? null,
      meta.rangedAttackBackFx ?? null,
      meta.specialAttackFx ?? null,
      meta.specialAttackBackFx ?? null,
      meta.channelFx ?? null,
      meta.channelBackFx ?? null,
      meta.channelEndFx ?? null,
      meta.channelEndBackFx ?? null,
      meta.idleFxByView?.[view] ?? null,
      meta.koFxByView?.[view] ?? null
    );
    // Fixed model at the authored idle size whenever an animated idle is shown.
    const idleMode=meta.idleMode ?? "engine";
    const restIdle=meta.idleFxByView?.[view] ?? null;
    movementAppearance.setRestPose(
      (idleMode==="gif" || idleMode==="both") && restIdle?.url ? restIdle : null
    );
    // The actor/profile must exist before a cached image may fire onload.
    // A late callback from an older sprite cannot become a second owner.
    rebuildActor(runtimeUrl);
    loadRuntimeAsset(runtimeUrl);
  }

  function setVisible(nextVisible) {
    visible = Boolean(nextVisible);
    slotContainer.hidden = !visible;
    image.hidden = !visible || !assetReady;
    if (!visible) {
      movementAppearance.cancel();
      slotContainer.removeAttribute("data-approach-active");
      slotContainer.removeAttribute("data-approach-depth");
      renderer?.cancel();
    }
  }

  function setApproachActive(active, depth = null) {
    if (active) {
      slotContainer.dataset.approachActive = "true";
      slotContainer.dataset.approachDepth =
        depth === "front" ? "front" : "behind";
    } else {
      slotContainer.removeAttribute("data-approach-active");
      slotContainer.removeAttribute("data-approach-depth");
    }
  }

  function getFxAnchor(anchorName = "head") {
    const anchorsForView = meta.fxAnchors?.[view] ?? {};
    const point =
      anchorsForView[anchorName] ??
      anchorsForView.head ??
      { x: 0.5, y: 0.5 };

    const rect = motion.getBoundingClientRect();
    const sourceX = Math.min(1, Math.max(0, Number(point.x) || 0));
    const x = facing<0 ? 1-sourceX : sourceX;
    const y = Math.min(1, Math.max(0, Number(point.y) || 0));

    return Object.freeze({
      left: rect.left + rect.width * x,
      top: rect.top + rect.height * y,
      width: 0,
      height: 0
    });
  }

  setCreature(initialMeta);
  setVisible(initialVisible);

  return {
    key,
    get view(){return view;},
    // Side view: authored motion is mirrored with the sprite (1); an
    // unmirrored left profile moves leftwards (-1).
    get sideDirection(){return separateProfile?-1:1;},
    image,
    motion,
    shadowElement,
    container: slotContainer,
    setCreature,
    setFacing,
    get facing(){return facing;},
    setVisible,
    setApproachActive,
    applyShadowLight,
    playMovementAppearance: movementAppearance.play,
    cancelMovementAppearance: movementAppearance.cancel,
    getMovementTintTarget: movementAppearance.tintTarget,
    getFxAnchor,
    collisionModel,
    get meta() {
      return meta;
    },
    get actor() {
      return actor;
    },
    get renderer() {
      return renderer;
    },
    get visible() {
      return visible;
    },
    dispose() {
      slotContainer.removeAttribute("data-approach-active");
      slotContainer.removeAttribute("data-approach-depth");
      motion.style?.removeProperty?.(SIDE_SPRITE_MIRROR_VAR_V1);
      renderer?.dispose();
      movementAppearance.dispose();
      collisionModel.dispose();
      image.removeAttribute("src");
    }
  };
}
