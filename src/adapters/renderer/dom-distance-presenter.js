import {ARENA_GROUND_ANCHOR_VARS_V1} from '../../assets/arena-ground-anchors-v1.js';
const ANCHOR_BY_SLOT_AND_DISTANCE = Object.freeze({
  player: Object.freeze({
    long: Object.freeze({ x: 0.16, y: 0.72 }),
    medium: Object.freeze({ x: 0.28, y: 0.64 }),
    short: Object.freeze({ x: 0.39, y: 0.56 })
  }),
  opponent: Object.freeze({
    short: Object.freeze({ x: 0.61, y: 0.40 }),
    medium: Object.freeze({ x: 0.72, y: 0.32 }),
    long: Object.freeze({ x: 0.84, y: 0.24 })
  })
});

const SCALE_BY_SLOT_AND_DISTANCE = Object.freeze({
  player: Object.freeze({
    long: 1.08,
    medium: 0.98,
    short: 0.88
  }),
  opponent: Object.freeze({
    long: 0.88,
    medium: 0.98,
    short: 1.08
  })
});

function anchorFor(slot, distance) {
  const anchor = ANCHOR_BY_SLOT_AND_DISTANCE[slot]?.[distance];
  if (
    !anchor ||
    !Number.isFinite(anchor.x) ||
    !Number.isFinite(anchor.y)
  ) {
    throw new RangeError(
      `Unsupported visual slot/distance: ${slot}/${distance}`
    );
  }
  return anchor;
}

function scaleFor(slot, distance) {
  const scale = SCALE_BY_SLOT_AND_DISTANCE[slot]?.[distance];
  if (!Number.isFinite(scale)) {
    throw new RangeError(
      `Unsupported visual slot/distance scale: ${slot}/${distance}`
    );
  }
  return scale;
}

export function createDomDistancePresenter({ fighters }) {
  if (!fighters?.player?.style || !fighters?.opponent?.style) {
    throw new TypeError(
      "fighters.player and fighters.opponent with style are required"
    );
  }

  // The scene override belongs to the existing arena; preserve the historical
  // distance curve when none is authored. No independent placement settings.
  function sceneAnchorFor(slot,distance){
    const base=anchorFor(slot,distance);
    const property=ARENA_GROUND_ANCHOR_VARS_V1[slot==='player'?'nearY':'farY'];
    const raw=fighters[slot].closest?.('[data-combat-arena]')?.style?.getPropertyValue?.(property);
    if(typeof raw!=='string'||!/^\d+(?:\.\d+)?%$/.test(raw))return base;
    const value=Number.parseFloat(raw)/100;
    if(value<0||value>1)return base;
    const y=distance==='medium'?value:Math.max(0,Math.min(1,value+base.y-anchorFor(slot,'medium').y));
    return {...base,y};
  }
  const anchors = {
    player: { ...sceneAnchorFor("player", "medium") },
    opponent: { ...sceneAnchorFor("opponent", "medium") }
  };

  const scales = {
    player: scaleFor("player", "medium"),
    opponent: scaleFor("opponent", "medium")
  };

  function apply(slot, durationMs = 260) {
    const duration = Number(durationMs);
    if (!Number.isFinite(duration) || duration <= 0) {
      throw new RangeError("movement duration must be greater than 0");
    }

    fighters[slot].style.setProperty?.(
      "--distance-move-duration",
      `${Math.round(duration)}ms`
    );
    fighters[slot].style.left =
      `${(anchors[slot].x * 100).toFixed(2)}%`;
    fighters[slot].style.top =
      `${(anchors[slot].y * 100).toFixed(2)}%`;
    fighters[slot].style.setProperty?.(
      "--distance-scale",
      scales[slot].toFixed(2)
    );
  }

  function reset() {
    anchors.player = { ...sceneAnchorFor("player", "medium") };
    anchors.opponent = { ...sceneAnchorFor("opponent", "medium") };
    scales.player = scaleFor("player", "medium");
    scales.opponent = scaleFor("opponent", "medium");
    apply("player");
    apply("opponent");
  }

  function presentMovement({
    result,
    actorSlot,
    durationMs = 260
  }) {
    if (!result?.ok || result.outcome !== "moved") {
      return Object.freeze({ status: "ignored" });
    }
    if (actorSlot !== "player" && actorSlot !== "opponent") {
      throw new RangeError(`Unknown actor slot: ${actorSlot}`);
    }

    const distanceEvent = result.events.find(
      (item) => item.type === "distance-changed"
    );
    if (!distanceEvent) {
      throw new Error("movement result has no distance-changed event");
    }

    const otherSlot =
      actorSlot === "player" ? "opponent" : "player";

    anchors[actorSlot] = {
      ...sceneAnchorFor(actorSlot, distanceEvent.to)
    };
    scales[actorSlot] = scaleFor(actorSlot, distanceEvent.to);
    apply(actorSlot, durationMs);

    return Object.freeze({
      status: "moved",
      actorSlot,
      from: distanceEvent.from,
      to: distanceEvent.to,
      x: anchors[actorSlot].x,
      y: anchors[actorSlot].y,
      scale: scales[actorSlot],
      stationarySlot: otherSlot,
      stationaryX: anchors[otherSlot].x,
      stationaryY: anchors[otherSlot].y,
      stationaryScale: scales[otherSlot],
      durationMs: Math.round(Number(durationMs))
    });
  }

  reset();

  return Object.freeze({
    presentMovement,
    reset,
    snapshot() {
      return Object.freeze({
        player: anchors.player.x,
        playerY: anchors.player.y,
        opponent: anchors.opponent.x,
        opponentY: anchors.opponent.y,
        playerScale: scales.player,
        opponentScale: scales.opponent
      });
    }
  });
}
