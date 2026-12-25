import {resolveCreatureKoAssetV1} from "../../../assets/creature-ko-visual-v1.js";
import {creatureIdleAssetIdForViewV1} from "../../../assets/creature-idle-preview-v1.js";
import {
  normalizeCaptureCombatExportV1
} from "../../../contracts/capture-combat-export-v1.js";
import {
  normalizeCreaturePresentationBinding
} from "../../../contracts/creature-presentation-binding.js";
import {
  creaturePresentationForViewV2
} from "../../../contracts/creature-presentation-binding-v2.js";
import {
  validateCreatureProfile
} from "../../../core/profiles/profile-registry.js";

function requiredFunction(value, field) {
  if (typeof value !== "function") {
    throw new TypeError(`${field} must be a function`);
  }
  return value;
}

function normalizePresentation(raw) {
  return normalizeCreaturePresentationBinding(
    raw
  );
}

function anchorMap(sockets, view) {
  return Object.freeze(
    Object.fromEntries(
      sockets.map((socket) => [
        socket.id,
        view === "player"
          ? socket.back ?? socket.front
          : socket.front
      ])
    )
  );
}

function safeBaseUrl(url) {
  try {
    return new URL(".", url).href;
  } catch {
    return "https://invalid.local/";
  }
}

export function adaptCaptureExportToNativeVisualSourceV1({
  exported,
  assetCatalog,
  profiles,
  assetUrlForFile
}) {
  const captureExport =
    normalizeCaptureCombatExportV1(exported);

  if (
    !assetCatalog ||
    typeof assetCatalog !== "object" ||
    Array.isArray(assetCatalog) ||
    !Array.isArray(assetCatalog.assets)
  ) {
    throw new TypeError(
      "assetCatalog.assets must be an array"
    );
  }

  if (!Array.isArray(profiles)) {
    throw new TypeError("profiles must be an array");
  }

  const resolveAssetFile = requiredFunction(
    assetUrlForFile,
    "assetUrlForFile"
  );

  const normalizedProfiles = profiles.map((profile) =>
    validateCreatureProfile(profile)
  );
  const profileIds = new Set(
    normalizedProfiles.map((profile) => profile.id)
  );

  const assetById = new Map(
    assetCatalog.assets.map((asset) => [
      asset?.id,
      asset
    ])
  );

  function assetUrl(assetId) {
    const asset = assetById.get(assetId);
    const runtimeUrl =
      asset?.resource?.runtimeUrl;
    if (
      typeof runtimeUrl === "string" &&
      runtimeUrl.trim() !== ""
    ) {
      return runtimeUrl;
    }

    const file = asset?.resource?.file;

    if (
      !asset ||
      typeof file !== "string" ||
      file.trim() === ""
    ) {
      throw new RangeError(
        `unknown asset: ${assetId}`
      );
    }

    const url = resolveAssetFile(file);
    if (typeof url !== "string" || url.trim() === "") {
      throw new TypeError(
        `assetUrlForFile returned no URL for: ${assetId}`
      );
    }

    return url;
  }

  function dodgeFxFor(binding) {
    const slot =
      binding.version >= 3
        ? binding.visual?.dodge ?? null
        : null;

    if (slot === null) {
      return null;
    }

    const asset = assetById.get(slot.assetId);
    if (!asset) {
      throw new RangeError(
        "unknown asset: " + slot.assetId
      );
    }

    const resource = asset.resource ?? {};
    // The existing Teleportation 1 asset is a sequence, not a strip.
    // Preserve its canonical ID and resolve its original eight SVG frames.
    if (slot.assetId === "pack:capture:sprite-teleportation-1" &&
        resource.format === "image-sequence" &&
        resource.manifest === "capture/sprites/skills/teleportation_1/sprite_skill_teleportation_1_sequence.json") {
      const base = resource.manifest.slice(0, resource.manifest.lastIndexOf("/") + 1);
      const frames = Object.freeze(["frames/sprite_skill_teleportation_1_01.svg","frames/sprite_skill_teleportation_1_02.svg","frames/sprite_skill_teleportation_1_03.svg","frames/sprite_skill_teleportation_1_04.svg","frames/sprite_skill_teleportation_1_05.svg","frames/sprite_skill_teleportation_1_06.svg","frames/sprite_skill_teleportation_1_07.svg","frames/sprite_skill_teleportation_1_08.svg"].map(file => resolveAssetFile(base + file)));
      if (frames.some(url => typeof url !== "string" || !url.trim())) {
        throw new TypeError("Invalid Teleportation 1 frame URL");
      }
      return Object.freeze({
        assetId: slot.assetId, url: frames[0], frames,
        frameCount: frames.length, frameMs: 42, format: resource.format,
        displayScale: slot.displayScale,
        ...(slot.durationMs === undefined ? {} : { durationMs: slot.durationMs }),
        offsetX: slot.offsetX, offsetY: slot.offsetY
      });
    }
    const frameCount = Math.max(
      1,
      Math.floor(
        Number(resource.frameCount) || 1
      )
    );
    const frameMs =
      Number.isFinite(Number(resource.frameMs)) &&
      Number(resource.frameMs) > 0
        ? Number(resource.frameMs)
        : null;

    return Object.freeze({
      assetId: slot.assetId,
      url: assetUrl(slot.assetId),
      frameCount,
      frameMs,
      format:
        typeof resource.format === "string"
          ? resource.format
          : null,
      displayScale: slot.displayScale,
      ...(slot.durationMs === undefined ? {} : { durationMs: slot.durationMs }),
      offsetX: slot.offsetX,
      offsetY: slot.offsetY
    });
  }

  function movementFxFor(binding, overrideSlot = undefined) {
    const slot = overrideSlot === undefined
      ? (binding.version >= 4 ? binding.visual?.movement ?? null : null)
      : overrideSlot;
    if (!slot) return null;
    const asset = assetById.get(slot.assetId);
    if (!asset) throw new RangeError("unknown creature movement asset: " + slot.assetId);
    const resource = asset.resource ?? {};
    return Object.freeze({
      ...slot,
      url: assetUrl(slot.assetId),
      frameCount: Math.max(slot.frameCount, Number(resource.frameCount) || 1),
      ...(resource.format === "sprite-strip" && Number(resource.frameMs)>0 ? {frameMs:Number(resource.frameMs)} : {}),
      ...(resource.format === "sprite-strip" && ["once","loop","stretch","hold-last"].includes(resource.playbackMode) ? {playbackMode:resource.playbackMode} : {}),
      ...(resource.format === "animated-image" && resource.mime === "image/gif" ? {animatedGif:true,frameSpeedMultiplier:1} : {})
    });
  }

  function movementFxForView(binding, view) {
    // V9 keeps front/opponent as the original movement slot and adds a
    // player/back pose. Older bindings retain their one-sprite fallback.
    const viewSlot = view === "player" && binding.version >= 9
      ? binding.visual?.movementBack ?? binding.visual?.movement ?? null
      : binding.visual?.movement ?? null;
    const base = movementFxFor(binding, viewSlot);
    if (!base || binding.version < 8) return base;
    const scale = binding.visual?.movementScaleByView?.[view];
    const playback = binding.visual?.movementPlayback;
    if (scale === undefined && playback == null) return base;
    return Object.freeze({
      ...base,
      ...(scale === undefined ? {} : { displayScale: scale }),
      ...(playback == null ? {} : {
        ...(playback.frameMs > 0 ? { frameMs: playback.frameMs } : {}),
        playbackMode: playback.mode
      })
    });
  }

  function idleFxForView(binding,view) {
    const idle=binding.version >= 11 ? binding.visual?.idle : null;
    const id=creatureIdleAssetIdForViewV1(idle,view);
    if (!id) return null;
    const asset=assetById.get(id);
    if (!asset || asset.mediaType !== "image") throw new RangeError("unknown idle image: "+id);
    const resource=asset.resource ?? {};
    const count=Math.max(1,Number(resource.frameCount) || 1);
    const settings=view==="player" ? idle.back : idle.front;
    return Object.freeze({
      assetId:id,url:assetUrl(id),mode:"sprite",
      frameCount:count,
      frameMs:Math.max(20,Number(resource.frameMs) || 83),
      playbackMode:"loop",
      animatedGif:resource.mime==="image/gif",
      ...(resource.format==="animated-image" && resource.mime==="image/webp" ? {animatedImageMime:"image/webp"} : {}),
      displayScale:settings?.displayScale ?? 1,
      offsetX:settings?.offsetX ?? 0,offsetY:settings?.offsetY ?? 0,
      frameSpeedMultiplier:settings?.frameSpeedMultiplier ?? 1,
      rotationTurns:0,transitionMs:0
    });
  }

  // A KO belongs to the selected canonical model and camera view. No new
  // creature registry, no use of editor-only historical KO assets.
  function koFxForView(binding,view) {
    const asset=resolveCreatureKoAssetV1(binding,view,assetCatalog.assets);
    if(!asset)return null;
    const r=asset.resource;
    const settings=binding.visual?.ko?.[view==="player"?"back":"front"];
    const idle=idleFxForView(binding,view);
    // Keep the existing authored KO lifecycle, including the final held pose.
    const frameMs=Math.min(30000/r.frameCount,r.frameMs/(settings?.frameSpeedMultiplier??1));
    return Object.freeze({assetId:asset.id,url:assetUrl(asset.id),mode:"sprite",frameCount:r.frameCount,frameMs,playbackMode:"hold-last",equalFrameIntervals:true,displayScale:settings?.displayScale??idle?.displayScale??1,rotationTurns:0,transitionMs:0,offsetX:idle?.offsetX??0,offsetY:idle?.offsetY??0});
  }

  function rangedAttackFxFor(binding, view = "front") {
    const slot = view === "back"
      ? (binding.version >= 6 ? binding.visual?.rangedAttackBack ?? null : null)
      : (binding.version >= 5 ? binding.visual?.rangedAttack ?? null : null);
    if (!slot) return null;
    // Both camera poses resolve through the ONE existing asset catalog.
    const source = movementFxFor({ version: 4, visual: { movement: slot } });
    const placement = binding.version >= 7
      ? binding.visual?.rangedAttackPlacement?.[view] ?? null
      : null;
    const scale = binding.version >= 8
      ? binding.visual?.rangedAttackScaleByView?.[view === "back" ? "player" : "opponent"]
      : undefined;
    return Object.freeze({
      ...source,
      ...(placement === null ? {} : { offsetX: placement.x, offsetY: placement.y }),
      ...(scale === undefined ? {} : { displayScale: scale })
    });
  }

  // The ultimate has its own appearance. Size and offsets follow the attack
  // ones unless the author gave this view its own.
  function specialAttackFxFor(binding, view = "front") {
    if (binding.version < 12) return null;
    const slot = view === "back"
      ? binding.visual?.specialAttackBack ?? null
      : binding.visual?.specialAttack ?? null;
    if (!slot) return null;
    const camera = view === "back" ? "player" : "opponent";
    const source = movementFxFor({ version: 4, visual: { movement: slot } });
    const placement = binding.visual?.specialAttackPlacement?.[view] ??
      binding.visual?.rangedAttackPlacement?.[view] ?? null;
    const scale = binding.visual?.specialAttackScaleByView?.[camera] ??
      binding.visual?.rangedAttackScaleByView?.[camera];
    return Object.freeze({
      ...source,
      ...(placement === null ? {} : { offsetX: placement.x, offsetY: placement.y }),
      ...(scale === undefined ? {} : { displayScale: scale })
    });
  }

  // Looping while a skill is channeled, then once at the end. Size and offsets
  // follow the attack ones unless the author gave the channel its own.
  function channelFxFor(binding, key, view = "front") {
    if (binding.version < 13) return null;
    const slot = binding.visual?.[view === "back" ? key + "Back" : key] ?? null;
    if (!slot) return null;
    const camera = view === "back" ? "player" : "opponent";
    const source = movementFxFor({ version: 4, visual: { movement: slot } });
    const placement = binding.visual?.channelPlacement?.[view] ??
      binding.visual?.rangedAttackPlacement?.[view] ?? null;
    const scale = binding.visual?.channelScaleByView?.[camera] ??
      binding.visual?.rangedAttackScaleByView?.[camera];
    return Object.freeze({
      ...source,
      ...(placement === null ? {} : { offsetX: placement.x, offsetY: placement.y }),
      ...(scale === undefined ? {} : { displayScale: scale })
    });
  }

  const creatureById = new Map(
    captureExport.creatures.map((creature) => [
      creature.id,
      creature
    ])
  );
  const presentations =
    captureExport.presentation?.creatures ?? {};

  const usedCreatureIds = [
    ...new Set(
      [
        ...captureExport.actors.map(actor => actor.creatureId),
        ...captureExport.rosters.flatMap(roster => roster.members.map(member => member.creatureId))
      ]
    )
  ];

  const creatureMetas = usedCreatureIds.map((creatureId) => {
    const creature = creatureById.get(creatureId);
    const presentationId = creature?.presentationId;

    if (!presentationId) {
      if (!profileIds.has("biped")) throw new RangeError("unknown profile: biped");
      const marker = "data:image/svg+xml," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180"><rect x="10" y="30" width="160" height="130" rx="24" fill="#233b46" stroke="#769aa8" stroke-width="3"/><text x="90" y="102" text-anchor="middle" fill="#d7e8ed" font-family="sans-serif" font-size="17">SANS IMAGE</text></svg>'
      );
      return Object.freeze({
        id: creature.id, name: creature.displayName, profile: "biped",
        presentationFallback: "missing-creature-image",
        views: Object.freeze({ player: marker, opponent: marker, icon: marker }),
        runtimePreview: Object.freeze({ player: marker, opponent: marker, icon: marker }),
        assetBaseUrl: new URL(".", import.meta.url).href, displayScale: Object.freeze({ player: 1, opponent: 1 }),
        fxAnchors: Object.freeze({ player: {}, opponent: {} }),
        dodgeFx: null,
        movementFx: null,
        idleMode: "engine",idleFxByView:Object.freeze({player:null,opponent:null}),
        rangedAttackFx: null,
        rangedAttackBackFx: null,
        specialAttackFx: null,
        specialAttackBackFx: null,
        channelFx: null,
        channelBackFx: null,
        channelEndFx: null,
        channelEndBackFx: null
      });
    }

    const rawBinding = presentations[presentationId];
    if (!rawBinding) {
      throw new RangeError(
        `missing presentation for creature: ${creatureId}`
      );
    }

    const binding = normalizePresentation(rawBinding);

    if (binding.subjectId !== creatureId) {
      throw new RangeError(
        `presentation subject does not match creature: ${creatureId}`
      );
    }

    if (!profileIds.has(binding.profileId)) {
      throw new RangeError(
        `unknown profile: ${binding.profileId}`
      );
    }

    const frontUrl = assetUrl(
      binding.visual.front.assetId
    );
    const backUrl =
      binding.visual.back === null
        ? frontUrl
        : assetUrl(
            binding.visual.back.assetId
          );
    const iconUrl =
      binding.visual.icon === null
        ? frontUrl
        : assetUrl(
            binding.visual.icon.assetId
          );

    const viewSettings = Object.fromEntries(["player", "opponent"].map(view => [view,
      binding.version >= 2 ? creaturePresentationForViewV2(binding, view)
        : { displayScale: 1, position: { x: 0, y: 0 } }
    ]));

    return Object.freeze({
      id: creature.id,
      name: creature.displayName,
      profile: binding.profileId,
      // Authored offsets pass through the existing visual-source contract.
      shadowOffset: binding.version >= 10 ? binding.shadowOffset ?? null : null,
      views: Object.freeze({
        player: backUrl,
        opponent: frontUrl,
        icon: iconUrl
      }),
      runtimePreview: Object.freeze({
        player: backUrl,
        opponent: frontUrl,
        icon: iconUrl
      }),
      assetBaseUrl: safeBaseUrl(frontUrl),
      displayScale: Object.freeze({
        player: viewSettings.player.displayScale,
        opponent: viewSettings.opponent.displayScale
      }),
      offsetByView: Object.freeze({
        player: viewSettings.player.position,
        opponent: viewSettings.opponent.position
      }),
      offset: Object.freeze(
        binding.version >= 2
          ? {
              x: binding.position.x,
              y: binding.position.y
            }
          : { x: 0, y: 0 }
      ),
      transformOrigin: Object.freeze(
        binding.version >= 2
          ? {
              x: binding.transformOrigin.x,
              y: binding.transformOrigin.y
            }
          : {
              x: "50%",
              y: "50%"
            }
      ),
      fxAnchors: Object.freeze({
        player: anchorMap(
          binding.sockets,
          "player"
        ),
        opponent: anchorMap(
          binding.sockets,
          "opponent"
        )
      }),
      audio: binding.audio,
      dodgeFx: dodgeFxFor(binding),
      idleMode: binding.version >= 11 ? binding.visual?.idle?.mode ?? "engine" : "engine",
      idleFxByView:Object.freeze({
        player:idleFxForView(binding,"player"),
        opponent:idleFxForView(binding,"opponent")
      }),
      koFxByView:Object.freeze({player:koFxForView(binding,"player"),opponent:koFxForView(binding,"opponent")}),
      movementFx: movementFxFor(binding),
      movementFxByView: Object.freeze({
        player: movementFxForView(binding, "player"),
        opponent: movementFxForView(binding, "opponent")
      }),
      rangedAttackFx: rangedAttackFxFor(binding),
      rangedAttackBackFx: rangedAttackFxFor(binding, "back"),
      specialAttackFx: specialAttackFxFor(binding),
      specialAttackBackFx: specialAttackFxFor(binding, "back"),
      channelFx: channelFxFor(binding, "channel"),
      channelBackFx: channelFxFor(binding, "channel", "back"),
      channelEndFx: channelFxFor(binding, "channelEnd"),
      channelEndBackFx: channelFxFor(binding, "channelEnd", "back")
    });
  });

  const arenaId =
    captureExport.presentation?.arenaId == null
      ? null
      : String(
          captureExport.presentation.arenaId
        ).trim();

  if (arenaId === "") {
    throw new TypeError(
      "presentation.arenaId must be a non-empty string"
    );
  }

  return Object.freeze({
    arenaId,
    profiles: Object.freeze([
      ...normalizedProfiles
    ]),
    creatureMetas: Object.freeze(creatureMetas)
  });
}
