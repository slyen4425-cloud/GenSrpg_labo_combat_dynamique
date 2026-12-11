import {normalizeArenaGroundAnchorsV1} from '../../src/assets/arena-ground-anchors-v1.js';
import {OFFICIAL_ARENA_PACK_20261208} from '../../src/assets/official-arena-pack-20261208.js';
import {
  GLOBAL_VISUAL_LIBRARY,
  globalVisualAssetUrl
} from "../../src/assets/global-visual-library.js";

const CAPTURE_ROOT = new URL(
  "capture/",
  GLOBAL_VISUAL_LIBRARY.baseUrl
);

const CORE_ROOT = new URL(
  "core/",
  GLOBAL_VISUAL_LIBRARY.baseUrl
);

const RUNTIME_AUDIO_ROOT = new URL(
  "../../assets/runtime/audio-test/",
  import.meta.url
);


function globalCaptureStripAsset({
  assetId,
  family,
  name,
  prefix,
  frameMs,
  playbackMode = family === "projectiles" ? "stretch" : family === "statuses" ? "loop" : "once",
  displayScale = 1,
  headingRad = null,
  coreAnchor = null
}) {
  return Object.freeze({
    assetId,
    url: globalVisualAssetUrl(
      `capture/sprites/${family}/${name}/atlases/sprite_${prefix}_${name}_atlas_01.webp`
    ),
    frameCount: 8,
    frameMs,
    displayScale,
    playbackMode,
    ...(headingRad == null ? {} : { headingRad }),
    ...(coreAnchor == null ? {} : { coreAnchor: Object.freeze({ ...coreAnchor }) })
  });
}

function captureSequenceAsset({
  assetId,
  folder,
  stem = null,
  extension = null,
  frameCount = 0,
  frameFiles = null,
  frameMs,
  displayScale,
  playbackMode = "once"
}) {
  const files = Array.isArray(frameFiles)
    ? frameFiles
    : Array.from({ length: frameCount }, (_, index) => {
        const frame = String(index + 1).padStart(2, "0");
        return `${stem}_${frame}.${extension}`;
      });

  return Object.freeze({
    assetId,
    frames: Object.freeze(
      files.map((file) =>
        new URL(
          `sprites/skills/${folder}/frames/${file}`,
          CAPTURE_ROOT
        ).href
      )
    ),
    frameMs,
    displayScale,
    playbackMode
  });
}

const ASSETS = Object.freeze({
  ...Object.fromEntries(OFFICIAL_ARENA_PACK_20261208.map(entry=>[entry.assetId,Object.freeze({assetId:entry.assetId,url:globalVisualAssetUrl(entry.file)})])),
  "pack:capture:sprite-status-healing-aura-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-status-healing-aura-01",
    family: "statuses",
    name: "healing_aura",
    prefix: "status",
    frameMs: 90
  }),
  "pack:capture:sprite-status-energy-shield-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-status-energy-shield-01",
    family: "statuses",
    name: "energy_shield",
    prefix: "status",
    frameMs: 90
  }),
  "pack:capture:sprite-status-stone-shell-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-status-stone-shell-01",
    family: "statuses",
    name: "stone_shell",
    prefix: "status",
    frameMs: 90
  }),
  "pack:capture:sprite-status-poison-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-status-poison-01",
    family: "statuses",
    name: "poison",
    prefix: "status",
    frameMs: 90
  }),
  "pack:capture:sprite-status-regeneration-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-status-regeneration-01",
    family: "statuses",
    name: "regeneration",
    prefix: "status",
    frameMs: 90
  }),
  "pack:capture:sprite-status-purification-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-status-purification-01",
    family: "statuses",
    name: "purification",
    prefix: "status",
    frameMs: 90
  }),
  "pack:capture:sprite-status-curse-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-status-curse-01",
    family: "statuses",
    name: "curse",
    prefix: "status",
    frameMs: 90
  }),
  "pack:capture:sprite-cast-blade-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-cast-blade-01",
    family: "casts",
    name: "blade",
    prefix: "cast",
    frameMs: 60
  }),
  "pack:capture:sprite-cast-electric-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-cast-electric-01",
    family: "casts",
    name: "electric",
    prefix: "cast",
    frameMs: 60
  }),
  "pack:capture:sprite-cast-nature-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-cast-nature-01",
    family: "casts",
    name: "nature",
    prefix: "cast",
    frameMs: 60
  }),
  "pack:capture:sprite-cast-physical-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-cast-physical-01",
    family: "casts",
    name: "physical",
    prefix: "cast",
    frameMs: 60
  }),
  "pack:capture:sprite-cast-water-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-cast-water-01",
    family: "casts",
    name: "water",
    prefix: "cast",
    frameMs: 60
  }),
  "pack:capture:sprite-impact-blade-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-impact-blade-01",
    family: "impacts",
    name: "blade",
    prefix: "impact",
    frameMs: 45
  }),
  "pack:capture:sprite-impact-electric-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-impact-electric-01",
    family: "impacts",
    name: "electric",
    prefix: "impact",
    frameMs: 45
  }),
  "pack:capture:sprite-impact-nature-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-impact-nature-01",
    family: "impacts",
    name: "nature",
    prefix: "impact",
    frameMs: 45
  }),
  "pack:capture:sprite-impact-physical-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-impact-physical-01",
    family: "impacts",
    name: "physical",
    prefix: "impact",
    frameMs: 45
  }),
  "pack:capture:sprite-impact-water-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-impact-water-01",
    family: "impacts",
    name: "water",
    prefix: "impact",
    frameMs: 45
  }),
  "pack:capture:sprite-projectile-earth-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-projectile-earth-01",
    family: "projectiles",
    name: "earth",
    prefix: "projectile",
    frameMs: 45,
    headingRad: -0.47808703860357205,
    coreAnchor: {"x":0.6484375,"y":0.42578125}
  }),
  "pack:capture:sprite-projectile-electric-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-projectile-electric-01",
    family: "projectiles",
    name: "electric",
    prefix: "projectile",
    frameMs: 45,
    headingRad: -0.4417075564088436,
    coreAnchor: {"x":0.72265625,"y":0.39453125}
  }),
  "pack:capture:sprite-projectile-fire-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-projectile-fire-01",
    family: "projectiles",
    name: "fire",
    prefix: "projectile",
    frameMs: 45,
    headingRad: -0.4969686048790533,
    coreAnchor: {"x":0.6796875,"y":0.40234375}
  }),
  "pack:capture:sprite-projectile-ice-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-projectile-ice-01",
    family: "projectiles",
    name: "ice",
    prefix: "projectile",
    frameMs: 45,
    headingRad: -0.5102610491934162,
    coreAnchor: {"x":0.7421875,"y":0.34375}
  }),
  "pack:capture:sprite-projectile-light-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-projectile-light-01",
    family: "projectiles",
    name: "light",
    prefix: "projectile",
    frameMs: 45,
    headingRad: -0.4860319293400963,
    coreAnchor: {"x":0.6328125,"y":0.40234375}
  }),
  "pack:capture:sprite-projectile-shadow-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-projectile-shadow-01",
    family: "projectiles",
    name: "shadow",
    prefix: "projectile",
    frameMs: 45,
    headingRad: -0.4492601126118805,
    coreAnchor: {"x":0.65625,"y":0.41796875}
  }),
  "pack:capture:sprite-projectile-thorn-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-projectile-thorn-01",
    family: "projectiles",
    name: "thorn",
    prefix: "projectile",
    frameMs: 45,
    headingRad: -0.5317240672588056,
    coreAnchor: {"x":0.75,"y":0.3359375}
  }),
  "pack:capture:sprite-projectile-water-01": globalCaptureStripAsset({
    assetId: "pack:capture:sprite-projectile-water-01",
    family: "projectiles",
    name: "water",
    prefix: "projectile",
    frameMs: 45,
    headingRad: -0.5024973098693629,
    coreAnchor: {"x":0.65234375,"y":0.41015625}
  }),
  "pack:capture:sprite-pressurized-jet-cast-01": Object.freeze({
    assetId: "pack:capture:sprite-pressurized-jet-cast-01",
    url: globalVisualAssetUrl(
      "capture/sprites/skills/pressurized_jet/atlases/sprite_skill_pressurized_jet_cast_atlas_01.webp"
    ),
    frameCount: 20,
    frameMs: 60,
    playbackMode: "once",
    displayScale: 1
  }),
  "pack:capture:sprite-pressurized-jet-beam-start-01": Object.freeze({
    assetId: "pack:capture:sprite-pressurized-jet-beam-start-01",
    url: globalVisualAssetUrl(
      "capture/sprites/skills/pressurized_jet/atlases/sprite_skill_pressurized_jet_beam_start_atlas_01.webp"
    ),
    frameCount: 12,
    frameMs: 45,
    playbackMode: "once",
    displayScale: 1
  }),
  "pack:capture:sprite-pressurized-jet-beam-body-01": Object.freeze({
    assetId: "pack:capture:sprite-pressurized-jet-beam-body-01",
    url: globalVisualAssetUrl(
      "capture/sprites/skills/pressurized_jet/atlases/sprite_skill_pressurized_jet_beam_body_atlas_01.webp"
    ),
    frameCount: 12,
    frameMs: 45,
    playbackMode: "loop",
    headingRad: 0,
    displayScale: 1
  }),
  "pack:capture:sprite-pressurized-jet-impact-01": Object.freeze({
    assetId: "pack:capture:sprite-pressurized-jet-impact-01",
    url: globalVisualAssetUrl(
      "capture/sprites/skills/pressurized_jet/atlases/sprite_skill_pressurized_jet_impact_atlas_01.webp"
    ),
    frameCount: 12,
    frameMs: 45,
    playbackMode: "once",
    displayScale: 1
  }),
  "core:arena-forest-01": Object.freeze({
    assetId: "core:arena-forest-01",
    url: globalVisualAssetUrl(
      "core/arenas/forest/arena_forest_01.png"
    )
  }),
  "core:arena-cave-01": Object.freeze({
    assetId: "core:arena-cave-01",
    url: globalVisualAssetUrl(
      "core/arenas/cave/arena_cave_01.webp"
    )
  }),
  "core:arena-snow-01": Object.freeze({
    assetId: "core:arena-snow-01",
    url: globalVisualAssetUrl(
      "core/arenas/snow/arena_snow_01.webp"
    )
  }),
  "core:arena-city-01": Object.freeze({
    assetId: "core:arena-city-01",
    url: globalVisualAssetUrl(
      "core/arenas/city/arena_city_01.webp"
    )
  }),
  "core:arena-lava-01": Object.freeze({
    assetId: "core:arena-lava-01",
    url: globalVisualAssetUrl(
      "core/arenas/lava/arena_lava_01.webp"
    )
  }),
  "core:icon-skill-claw-01": Object.freeze({
    assetId: "core:icon-skill-claw-01",
    url: new URL(
      "icons/skills/icon_skill_claw_01.webp",
      CORE_ROOT
    ).href
  }),
  "core:icon-skill-aerial-dive-01": Object.freeze({
    assetId: "core:icon-skill-aerial-dive-01",
    url: new URL(
      "icons/skills/icon_skill_aerial_dive_01.webp",
      CORE_ROOT
    ).href
  }),
  "core:icon-skill-teleport-strike-01": Object.freeze({
    assetId: "core:icon-skill-teleport-strike-01",
    url: new URL(
      "icons/skills/icon_skill_teleport_strike_01.webp",
      CORE_ROOT
    ).href
  }),
  "pack:capture:sprite-fire-zone-loop-01": Object.freeze({
    assetId: "pack:capture:sprite-fire-zone-loop-01",
    url: globalVisualAssetUrl(
      "capture/sprites/skills/fire_zone_loop/atlases/sprite_skill_fire_zone_loop_01_atlas.webp"
    ),
    frameCount: 16,
    frameMs: 80,
    displayScale: 1,
    playbackMode: "loop"
  }),
  "pack:capture:sprite-claw-impact-01": captureSequenceAsset({
    assetId: "pack:capture:sprite-claw-impact-01",
    folder: "claw_impact",
    frameFiles: Object.freeze([
      "sprite_skill_claw_impact_01.png",
      "sprite_skill_claw_impact_02.png",
      "sprite_skill_claw_impact_03.svg",
      "sprite_skill_claw_impact_04.svg",
      "sprite_skill_claw_impact_05.svg",
      "sprite_skill_claw_impact_06.svg",
      "sprite_skill_claw_impact_07.svg",
      "sprite_skill_claw_impact_08.svg"
    ]),
    frameMs: 55,
    displayScale: 2.2
  }),
  "pack:capture:sprite-teleportation-1": captureSequenceAsset({
    assetId: "pack:capture:sprite-teleportation-1",
    folder: "teleportation_1",
    stem: "sprite_skill_teleportation_1",
    extension: "svg",
    frameCount: 8,
    frameMs: 42,
    displayScale: 3.0
  }),
  "pack:capture:sprite-teleportation-2": captureSequenceAsset({
    assetId: "pack:capture:sprite-teleportation-2",
    folder: "teleportation_2",
    stem: "sprite_skill_teleportation_2",
    extension: "svg",
    frameCount: 8,
    frameMs: 38,
    displayScale: 2.1
  }),
  "pack:capture:icon-skill-fireball-01": Object.freeze({
    assetId: "pack:capture:icon-skill-fireball-01",
    url: new URL(
      "icons/skills/icon_skill_fireball_01.webp",
      CAPTURE_ROOT
    ).href
  }),
  "pack:capture:sprite-fireball-cast-01": Object.freeze({
    assetId: "pack:capture:sprite-fireball-cast-01",
    url: new URL(
      "fx/skills/fireball/fx_skill_fireball_cast_orb_01.svg",
      CAPTURE_ROOT
    ).href,
    frameCount: 1,
    displayScale: 1.45
  }),
  "pack:capture:sprite-fireball-travel-01": Object.freeze({
    assetId: "pack:capture:sprite-fireball-travel-01",
    url: new URL(
      "sprites/skills/fireball/atlases/sprite_skill_fireball_travel_rl_atlas_01.png",
      CAPTURE_ROOT
    ).href,
    frameCount: 8,
    coreAnchor: Object.freeze({ x: 0.29, y: 0.5 }),
    headingRad: Math.PI,
    displayScale: 2.8
  }),
  "pack:capture:sprite-fireball-impact-01": Object.freeze({
    assetId: "pack:capture:sprite-fireball-impact-01",
    url: new URL(
      "fx/skills/fireball/fx_skill_fireball_impact_burst_01.svg",
      CAPTURE_ROOT
    ).href,
    frameCount: 1,
    displayScale: 1.7
  }),
  "gensrpg:sound:fire-cast-01": Object.freeze({
    assetId: "gensrpg:sound:fire-cast-01",
    mediaType: "audio",
    url: new URL("fire_cast.mp3", RUNTIME_AUDIO_ROOT).href,
    volume: 0.72
  }),
  "gensrpg:sound:melee-impact-01": Object.freeze({
    assetId: "gensrpg:sound:melee-impact-01",
    mediaType: "audio",
    url: new URL("melee_impact.mp3", RUNTIME_AUDIO_ROOT).href,
    volume: 0.82
  }),
  "gensrpg:sound:teleport-01": Object.freeze({
    assetId: "gensrpg:sound:teleport-01",
    mediaType: "audio",
    url: new URL("teleport.mp3", RUNTIME_AUDIO_ROOT).href,
    volume: 0.76
  })
});

const ARENA_BINDINGS = Object.freeze({
  ...Object.fromEntries(OFFICIAL_ARENA_PACK_20261208.map(entry=>[entry.id,Object.freeze({label:entry.label,background:entry.assetId,category:entry.category,...(entry.groundAnchors?{groundAnchors:normalizeArenaGroundAnchorsV1(entry.groundAnchors)}:{})})])),
  forest: Object.freeze({
    label: "Forêt",
    background: "core:arena-forest-01"
  }),
  cave: Object.freeze({
    label: "Grotte",
    background: "core:arena-cave-01"
  }),
  snow: Object.freeze({
    label: "Neige",
    background: "core:arena-snow-01"
  }),
  city: Object.freeze({
    label: "Ville",
    background: "core:arena-city-01",
    backgroundPosition: "center bottom",
    backgroundSize: "auto 100%"
  }),
  lava: Object.freeze({
    label: "Lave",
    background: "core:arena-lava-01"
  })
});

const SKILL_BINDINGS = Object.freeze({
  fireball: Object.freeze({
    icon: "pack:capture:icon-skill-fireball-01",
    castFx: "pack:capture:sprite-fireball-cast-01",
    castAnchor: "mouth",
    castLayerBySourceView: Object.freeze({
      player: "behind",
      opponent: "front"
    }),
    travelFx: "pack:capture:sprite-fireball-travel-01",
    travelSourceAnchor: "mouth",
    impactFx: "pack:capture:sprite-fireball-impact-01",
    castSound: "gensrpg:sound:fire-cast-01",
    impactSound: "gensrpg:sound:melee-impact-01"
  }),
  claw: Object.freeze({
    icon: "core:icon-skill-claw-01",
    impactFx: "pack:capture:sprite-claw-impact-01",
    impactSound: "gensrpg:sound:melee-impact-01"
  }),
  "aerial-dive": Object.freeze({
    icon: "core:icon-skill-aerial-dive-01",
    castFx: "pack:capture:sprite-teleportation-1",
    castLayer: "front",
    castOptions: Object.freeze({
      playbackMode: "loop"
    }),
    impactFx: "pack:capture:sprite-claw-impact-01",
    castSound: "gensrpg:sound:teleport-01",
    impactSound: "gensrpg:sound:melee-impact-01"
  }),
  "teleport-strike": Object.freeze({
    icon: "core:icon-skill-teleport-strike-01",
    phaseFxByLabel: Object.freeze({
      "teleport-vanish": "pack:capture:sprite-teleportation-2",
      "teleport-return-vanish": "pack:capture:sprite-teleportation-2"
    }),
    phaseSoundByLabel: Object.freeze({
      "teleport-vanish": "gensrpg:sound:teleport-01",
      "teleport-return-vanish": "gensrpg:sound:teleport-01"
    }),
    impactSound: "gensrpg:sound:melee-impact-01"
  })
});

function resolveAsset(assetId) {
  return ASSETS[assetId] ?? null;
}

function resolvePresentationAsset(assetId, options = null) {
  const asset = resolveAsset(assetId);
  if (!asset || !options) {
    return asset;
  }

  return Object.freeze({
    ...asset,
    ...options
  });
}

function resolveAssetMap(bindings = {}, optionsByKey = {}) {
  return Object.freeze(
    Object.fromEntries(
      Object.entries(bindings).map(([key, assetId]) => [
        key,
        resolvePresentationAsset(
          assetId,
          optionsByKey?.[key] ?? null
        )
      ])
    )
  );
}

export const demoPresentationAssets = Object.freeze({
  globalLibrary: GLOBAL_VISUAL_LIBRARY,
  asset(assetId) {
    return resolveAsset(assetId);
  },
  arenaOptions() {
    return Object.freeze(
      Object.entries(ARENA_BINDINGS).map(
        ([id, binding]) =>
          Object.freeze({
            id,
            label: binding.label,
            ...(binding.category ? {category:binding.category} : {})
          })
      )
    );
  },
  presentationForArena(arenaId) {
    const binding = ARENA_BINDINGS[arenaId];
    if (!binding) {
      return null;
    }

    return Object.freeze({
      background: resolveAsset(binding.background),
      backgroundPosition: binding.backgroundPosition ?? "center",
      backgroundSize: binding.backgroundSize ?? "cover",
      ...(binding.groundAnchors?{groundAnchors:binding.groundAnchors}:{})
    });
  },
  presentationForSkill(skillId, { sourceView = null } = {}) {
    const binding = SKILL_BINDINGS[skillId];
    if (!binding) {
      return null;
    }

    return Object.freeze({
      icon: resolveAsset(binding.icon),
      cast: resolvePresentationAsset(
        binding.castFx,
        binding.castOptions ?? null
      ),
      castAnchor: binding.castAnchor ?? null,
      castLayer:
        binding.castLayerBySourceView?.[sourceView] ??
        binding.castLayer ??
        "front",
      travel: resolveAsset(binding.travelFx),
      travelSourceAnchor: binding.travelSourceAnchor ?? null,
      impact: resolveAsset(binding.impactFx),
      phaseFx: resolveAssetMap(
        binding.phaseFxByLabel,
        binding.phaseOptionsByLabel
      ),
      castSound: resolveAsset(binding.castSound),
      releaseSound: resolveAsset(binding.releaseSound),
      impactSound: resolveAsset(binding.impactSound),
      phaseSound: resolveAssetMap(binding.phaseSoundByLabel)
    });
  },
  audioAsset(assetId) {
    const asset = resolveAsset(assetId);
    return asset?.mediaType === "audio" ? asset : null;
  }
});
