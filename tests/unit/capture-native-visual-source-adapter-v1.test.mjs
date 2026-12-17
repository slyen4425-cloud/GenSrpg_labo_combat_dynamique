import test from "node:test";
import assert from "node:assert/strict";

import {
  adaptCaptureExportToNativeVisualSourceV1
} from "../../src/adapters/input/capture/capture-export-to-native-visual-source-v1.js";

function baseExport() {
  return {
    schema: "capture-combat-export-v1",
    battle: {
      id: "preview",
      localActorId: "local-1"
    },
    teams: {
      "local-team": ["local-1"],
      "enemy-team": ["enemy-1"]
    },
    actors: [
      {
        actorId: "local-1",
        teamId: "local-team",
        creatureId: "crea-local",
        displayName: "Locale",
        controllerId: "human-local"
      },
      {
        actorId: "enemy-1",
        teamId: "enemy-team",
        creatureId: "crea-enemy",
        displayName: "Ennemie",
        controllerId: "ai-enemy"
      }
    ],
    creatures: [
      {
        id: "crea-local",
        displayName: "Locale",
        combat: {
          maxHp: 10,
          initialHp: 10,
          maxEnergy: 5,
          initialEnergy: 5,
          energyChargeAmount: 0,
          energyChargeIntervalMs: 1000,
          movementEnergyPerStep: 1,
          chargeTimeModifierPct: 0
        },
        skillIds: [],
        presentationId: "creature:crea-local",
        metadata: {}
      },
      {
        id: "crea-enemy",
        displayName: "Ennemie",
        combat: {
          maxHp: 10,
          initialHp: 10,
          maxEnergy: 5,
          initialEnergy: 5,
          energyChargeAmount: 0,
          energyChargeIntervalMs: 1000,
          movementEnergyPerStep: 1,
          chargeTimeModifierPct: 0
        },
        skillIds: [],
        presentationId: "creature:crea-enemy",
        metadata: {}
      }
    ],
    skills: [],
    rosters: [],
    presentation: {
      creatures: {
        "creature:crea-local": {
          id: "creature:crea-local",
          version: 2,
          subjectType: "creature",
          subjectId: "crea-local",
          profileId: "quadruped",
          displayScale: 1.4,
          visual: {
            front: { assetId: "pack:local-front" },
            back: { assetId: "pack:local-back" },
            icon: { assetId: "pack:local-icon" }
          },
          sockets: [
            {
              id: "projectile",
              label: "Projectile",
              front: { x: 0.7, y: 0.2 },
              back: { x: 0.3, y: 0.25 }
            }
          ],
          audio: {}
        },
        "creature:crea-enemy": {
          id: "creature:crea-enemy",
          version: 1,
          subjectType: "creature",
          subjectId: "crea-enemy",
          profileId: "biped",
          visual: {
            front: { assetId: "pack:enemy-front" },
            back: null,
            icon: null
          },
          sockets: [],
          audio: {}
        }
      }
    },
    metadata: {}
  };
}

function assetCatalog() {
  return {
    version: 1,
    assets: [
      ["pack:local-front", "capture/local-front.png"],
      ["pack:local-back", "capture/local-back.png"],
      ["pack:local-icon", "capture/local-icon.png"],
      ["pack:enemy-front", "capture/enemy-front.png"]
    ].map(([id, file]) => ({
      id,
      resource: { file }
    }))
  };
}

function profiles() {
  return [
    { id: "quadruped", idle: {}, attack: {}, hit: {}, ko: {} },
    { id: "biped", idle: {}, attack: {}, hit: {}, ko: {} }
  ];
}

test("native preview prepares canonical reserve presentations before any summon", () => {
  const exported = baseExport();
  exported.creatures.push({ ...exported.creatures[1], id: "crea-reserve", presentationId: "creature:crea-reserve" });
  exported.presentation.creatures["creature:crea-reserve"] = { ...exported.presentation.creatures["creature:crea-enemy"], id: "creature:crea-reserve", subjectId: "crea-reserve" };
  exported.rosters = [{ slotId: "local-1", activeMemberId: "local-active", members: [{ id: "local-active", creatureId: "crea-local", displayName: "Local" }, { id: "local-reserve", creatureId: "crea-reserve", displayName: "Reserve" }] }];
  const source = adaptCaptureExportToNativeVisualSourceV1({ exported, assetCatalog: assetCatalog(), profiles: profiles(), assetUrlForFile: file => "https://example.test/" + file });
  assert.ok(source.creatureMetas.some(meta => meta.id === "crea-reserve"), "reserve missing from native visual source");
});

test("unillustrated library creatures stay testable with an explicit no-image marker and unchanged definitions", () => {
  const exported = baseExport();
  exported.creatures[1].presentationId = null;
  const before = JSON.stringify(exported);
  const source = adaptCaptureExportToNativeVisualSourceV1({ exported, assetCatalog: assetCatalog(), profiles: profiles(), assetUrlForFile: file => "https://example.test/" + file });
  const meta = source.creatureMetas.find(m => m.id === "crea-enemy");
  assert.equal(meta.presentationFallback, "missing-creature-image");
  assert.match(decodeURIComponent(meta.views.player), /SANS IMAGE/);
  assert.equal(JSON.stringify(exported), before);
});

test("Capture visual adapter resolves actor creature presentations without changing asset ids", () => {
  const source = adaptCaptureExportToNativeVisualSourceV1({
    exported: baseExport(),
    assetCatalog: assetCatalog(),
    profiles: profiles(),
    assetUrlForFile(file) {
      return "https://assets.example/" + file;
    }
  });

  assert.equal(source.profiles.length, 2);
  assert.equal(source.creatureMetas.length, 2);

  const local = source.creatureMetas.find(
    (item) => item.id === "crea-local"
  );
  assert.equal(local.profile, "quadruped");
  assert.equal(local.displayScale.player, 1.4);
  assert.equal(local.displayScale.opponent, 1.4);
  assert.equal(
    local.runtimePreview.player,
    "https://assets.example/capture/local-back.png"
  );
  assert.equal(
    local.runtimePreview.opponent,
    "https://assets.example/capture/local-front.png"
  );
  assert.equal(
    local.runtimePreview.icon,
    "https://assets.example/capture/local-icon.png"
  );
  assert.deepEqual(
    local.fxAnchors.player.projectile,
    { x: 0.3, y: 0.25 }
  );
  assert.deepEqual(
    local.fxAnchors.opponent.projectile,
    { x: 0.7, y: 0.2 }
  );

  const enemy = source.creatureMetas.find(
    (item) => item.id === "crea-enemy"
  );
  assert.equal(enemy.profile, "biped");
  assert.equal(enemy.displayScale.player, 1);
  assert.equal(
    enemy.runtimePreview.player,
    "https://assets.example/capture/enemy-front.png"
  );
  assert.equal(
    enemy.runtimePreview.icon,
    "https://assets.example/capture/enemy-front.png"
  );
});

test("Capture visual adapter resolves creator user assets from Asset Input runtime URLs", () => {
  const catalog = assetCatalog();
  for (const asset of catalog.assets) {
    if (asset.id === "pack:local-front") {
      asset.id = "user:front";
      asset.resource = {
        runtimeUrl: "blob:https://editor.test/front"
      };
    }
    if (asset.id === "pack:local-back") {
      asset.id = "user:back";
      asset.resource = {
        runtimeUrl: "blob:https://editor.test/back"
      };
    }
    if (asset.id === "pack:local-icon") {
      asset.id = "user:icon";
      asset.resource = {
        runtimeUrl: "blob:https://editor.test/icon"
      };
    }
  }

  const exported = baseExport();
  const binding =
    exported.presentation.creatures[
      "creature:crea-local"
    ];
  binding.visual.front.assetId = "user:front";
  binding.visual.back.assetId = "user:back";
  binding.visual.icon.assetId = "user:icon";

  let physicalResolverCalls = 0;
  const source =
    adaptCaptureExportToNativeVisualSourceV1({
      exported,
      assetCatalog: catalog,
      profiles: profiles(),
      assetUrlForFile() {
        physicalResolverCalls += 1;
        return "https://should-not-be-used.test/";
      }
    });

  const local = source.creatureMetas.find(
    (item) => item.id === "crea-local"
  );
  assert.equal(
    local.runtimePreview.player,
    "blob:https://editor.test/back"
  );
  assert.equal(
    local.runtimePreview.opponent,
    "blob:https://editor.test/front"
  );
  assert.equal(
    local.runtimePreview.icon,
    "blob:https://editor.test/icon"
  );
  assert.equal(
    physicalResolverCalls,
    1,
    "only the unchanged enemy library asset should use the physical catalog resolver"
  );
});

test("Capture visual adapter rejects missing presentation, asset or profile explicitly", () => {
  const missingPresentation = baseExport();
  delete missingPresentation.presentation.creatures[
    "creature:crea-enemy"
  ];

  assert.throws(
    () =>
      adaptCaptureExportToNativeVisualSourceV1({
        exported: missingPresentation,
        assetCatalog: assetCatalog(),
        profiles: profiles(),
        assetUrlForFile: (file) => file
      }),
    /presentation.*crea-enemy|crea-enemy.*presentation/i
  );

  const missingAsset = assetCatalog();
  missingAsset.assets = missingAsset.assets.filter(
    (asset) => asset.id !== "pack:local-front"
  );

  assert.throws(
    () =>
      adaptCaptureExportToNativeVisualSourceV1({
        exported: baseExport(),
        assetCatalog: missingAsset,
        profiles: profiles(),
        assetUrlForFile: (file) => file
      }),
    /unknown asset.*pack:local-front|pack:local-front.*unknown/i
  );

  assert.throws(
    () =>
      adaptCaptureExportToNativeVisualSourceV1({
        exported: baseExport(),
        assetCatalog: assetCatalog(),
        profiles: [profiles()[0]],
        assetUrlForFile: (file) => file
      }),
    /unknown profile.*biped|biped.*unknown/i
  );
});

test("creature views: Capture export retains independent scales and positions into the native visual source", () => {
  const exported = baseExport();
  const binding = exported.presentation.creatures["creature:crea-local"];
  binding.viewOverrides = {
    player: { displayScale: 1.6, position: { x: 12, y: -10 } },
    opponent: { displayScale: 0.7, position: { x: -18, y: 8 } }
  };
  const source = adaptCaptureExportToNativeVisualSourceV1({
    exported: JSON.parse(JSON.stringify(exported)), assetCatalog: assetCatalog(),
    profiles: profiles(), assetUrlForFile: file => "https://assets.example/" + file
  });
  const meta = source.creatureMetas.find(item => item.id === "crea-local");
  assert.deepEqual(meta.displayScale, { player: 1.6, opponent: 0.7 });
  assert.deepEqual(meta.offsetByView, { player: { x: 12, y: -10 }, opponent: { x: -18, y: 8 } });
  assert.equal(meta.fxAnchors.player.projectile.x, 0.3);
  assert.equal(meta.fxAnchors.opponent.projectile.x, 0.7);
});

test("Voltige certified KO is visible automatically on both sides; author overrides use the same native resolver",()=>{
  const exported=baseExport(),catalog=assetCatalog();
  const binding=exported.presentation.creatures["creature:crea-local"];
  for(const [side,view,id] of [["front","opponent","pack:local-front"],["back","player","pack:local-back"]]){
    catalog.assets.find(a=>a.id===id).resource.file="capture/creatures/voltige/release-v3/model-"+view+".webp";
    catalog.assets.push({
      id:"pack:capture:creature-voltige-ko-"+view+"-release-v2",label:"Voltige V3 KO "+view,
      assetType:"sprite",mediaType:"image",category:"creature",
      tags:["capture","creature","voltige","ko","animated",view],compatibility:{uses:["combat","capture"]},
      resource:{file:"capture/creatures/voltige/release-v3/ko-"+view+"-strip.webp",mime:"image/webp",format:"sprite-strip",frameCount:32,frameMs:50,playbackMode:"hold-last"}
    });
  }
  const native=()=>adaptCaptureExportToNativeVisualSourceV1({exported,assetCatalog:catalog,profiles:profiles(),assetUrlForFile:f=>"https://example.test/"+f}).creatureMetas.find(m=>m.id==="crea-local");
  for(const view of ["player","opponent"]){
    const ko=native().koFxByView[view];
    assert.equal(ko.assetId,"pack:capture:creature-voltige-ko-"+view+"-release-v2");
    assert.equal(ko.frameCount*ko.frameMs,1600);
    assert.equal(ko.playbackMode,"hold-last");
    assert.equal(ko.equalFrameIntervals,true);
  }
  binding.version=11;
  binding.visual.idle={mode:"engine"};
  binding.visual.ko={front:{mode:"sprite",assetId:"pack:capture:creature-voltige-ko-opponent-release-v2",displayScale:1.75,frameSpeedMultiplier:2},back:{mode:"engine"}};
  const m=native();
  assert.equal(m.koFxByView.opponent.displayScale,1.75);
  assert.equal(m.koFxByView.opponent.frameMs,25);
  assert.equal(m.koFxByView.player,null);
  assert.equal(m.displayScale.opponent,1.4);
  // An incorrect direction never silently plays the other view.
  binding.visual.ko.front.assetId="pack:capture:creature-voltige-ko-player-release-v2";
  assert.equal(native().koFxByView.opponent,null);
});
