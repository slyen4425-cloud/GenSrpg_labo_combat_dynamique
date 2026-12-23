// Author request of 21 December 2026: (1) a universe can start every fight
// with the skill resource at its maximum (Final Fantasy style), in every
// combat style; (2) every stat, new ones included, can carry an icon edited
// in the stat editor; (3) custom stats (e.g. « Ki » giving mana) count in
// the balance evaluation. Defaults keep the historical behaviour.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  normalizeCombatResourceV1, isDefaultCombatResourceV1, serializeCombatResourceV1,
  combatStartEnergyV1, applyCombatResourceStartV1
} from "../../src/contracts/combat-resource-v1.js";
import {normalizeCaptureDatabaseV1} from "../../src/contracts/capture-database-v1.js";
import {normalizeCaptureStatRegistryV1} from "../../src/contracts/capture-stat-registry-v1.js";
import {captureStatIconV1} from "../../src/assets/capture-ui-stat-icon-bindings-v1.js";
import {createCombatSession} from "../../src/core/combat/combat-session.js";
import {
  buildCaptureBalanceReferenceV1, evaluateCaptureCreatureBalanceV1, simulateCaptureCreatureBalanceV1
} from "../../src/core/balance/capture-balance-evaluator-v1.js";
import {CAPTURE_SHOWCASE_CREATURE_PRESET_FILES_V1} from "../../src/catalogs/capture-showcase-creature-presets-v1.js";

const root = path.resolve(import.meta.dirname, "../..");
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));

test("start-at-max is off by default and keeps older universes unchanged", () => {
  assert.equal(normalizeCombatResourceV1(undefined).startFull, undefined);
  assert.equal(isDefaultCombatResourceV1({label:"Énergie",icon:"⚡",startFull:false}), true);
  assert.equal(serializeCombatResourceV1(undefined), undefined);
  assert.deepEqual(serializeCombatResourceV1({label:"Mana",icon:"🔮"}), {label:"Mana",icon:"🔮"});
  assert.equal(combatStartEnergyV1(undefined, {initialEnergy:2, maxEnergy:12}), 2);
  const configs = {a:{id:"a",maxEnergy:12,initialEnergy:2}};
  assert.equal(applyCombatResourceStartV1(undefined, configs), configs);
});

test("a universe can start every fight with a full bar, saved with the catalogue", () => {
  const ff = normalizeCombatResourceV1({label:"Mana",icon:"🔮",startFull:true});
  assert.deepEqual({...ff}, {label:"Mana",icon:"🔮",startFull:true});
  assert.equal(isDefaultCombatResourceV1({startFull:true}), false);
  // Only the tick: historical words and icon are kept.
  assert.deepEqual(serializeCombatResourceV1({startFull:true}), {label:"Énergie",icon:"⚡",startFull:true});
  assert.throws(() => normalizeCombatResourceV1({startFull:"oui"}), /vrai ou faux/);
  assert.equal(combatStartEnergyV1(ff, {initialEnergy:2, maxEnergy:15}), 15);
  const fighters = applyCombatResourceStartV1(ff, [
    {id:"a",maxEnergy:12,initialEnergy:2}, {id:"b",maxEnergy:7}
  ]);
  assert.deepEqual(fighters.map(f => f.initialEnergy), [12, 7]);
  const reserve = applyCombatResourceStartV1(ff, {wolf:{maxEnergy:9,initialEnergy:0}});
  assert.equal(reserve.wolf.initialEnergy, 9);
  const base = {
    schema:"capture-database-v1", version:1,
    statRegistry:{schema:"capture-stat-registry-v1",stats:[]},
    progressionRules:{schema:"capture-progression-rules-v1",maxActiveSkills:5,
      slotUnlockSchedule:[{level:1,slots:3}]},
    creatures:[], skills:[]
  };
  const saved = normalizeCaptureDatabaseV1({...base,metadata:{combatResourceV1:serializeCombatResourceV1(ff)}});
  assert.equal(normalizeCombatResourceV1(saved.metadata.combatResourceV1).startFull, true);
});

test("the real combat session starts the fighters at their maximum", () => {
  const fighters = [read("data/combat/fighters/maraileron.combat.json"),
    read("data/combat/fighters/braisombre.combat.json")].map(f => ({...f, initialEnergy:0}));
  const plain = createCombatSession({distance:"medium", fighters});
  const full = createCombatSession({distance:"medium",
    fighters:applyCombatResourceStartV1({startFull:true}, fighters)});
  for (const f of fighters) {
    assert.equal(plain.snapshot().fighters[f.id].energy, 0);
    assert.equal(full.snapshot().fighters[f.id].energy, f.maxEnergy);
    assert.ok(f.maxEnergy > 0);
  }
});

test("every combat style reads the rule before the single session and roster", () => {
  const ui = fs.readFileSync(path.join(root, "src/ui/combat-2v2-test-ui.js"), "utf8");
  const loader = ui.indexOf("export async function loadCoop2v2CombatSource");
  const wrap = ui.indexOf("withCombatResourceStartV1(normalizedInjectedCombatSource(", loader);
  const mount = ui.indexOf("combatResource: resource", ui.indexOf("export async function mountCoop2v2Test"));
  const session = ui.indexOf("createCombatSession({", mount);
  assert.ok(loader > 0 && wrap > loader && mount > 0 && session > mount);
  assert.match(ui, /applyCombatResourceStartV1\(combatResource, source\.fighterConfigs\)/);
  const html = fs.readFileSync(path.join(root, "examples/dom-demo/capture-editor-v2.html"), "utf8");
  assert.match(html, /<option value="startFull">/);
  assert.match(html, /<option value="carryOver">/);
});

test("a stat keeps its editor icon; absent icon keeps the registry shape", () => {
  const registry = normalizeCaptureStatRegistryV1({schema:"capture-stat-registry-v1", stats:[
    {id:"ki", label:"Ki", icon:" 🔮 ", maxEnergyPerPoint:0.5},
    {id:"force", label:"Force", iconAssetId:"core:ui-stat-physical-01"},
    {id:"vide", label:"Vide", icon:"", iconAssetId:""}
  ]});
  assert.equal(registry.stats[0].icon, "🔮");
  assert.equal(registry.stats[1].iconAssetId, "core:ui-stat-physical-01");
  assert.equal("icon" in registry.stats[2], false);
  assert.equal("iconAssetId" in registry.stats[2], false);
  assert.throws(() => normalizeCaptureStatRegistryV1({schema:"capture-stat-registry-v1",
    stats:[{id:"x",label:"X",icon:"🔮🔮🔮🔮🔮🔮🔮🔮🔮"}]}), /too long/);
  const shipped = read("data/capture/monster-capture-stat-registry.v1.json");
  assert.deepEqual(JSON.parse(JSON.stringify(normalizeCaptureStatRegistryV1(shipped))).stats.map(s => s.icon), shipped.stats.map(() => undefined));
});

test("stat icon display order: catalog icon, then emoji, then published default", () => {
  const assets = [
    {id:"core:ui-stat-health-01", assetType:"icon", mediaType:"image",
      resource:{file:"core/icons/ui/stat/icon_ui_health_128.webp"}},
    {id:"user:ki", assetType:"icon", mediaType:"image", resource:{file:"user/icons/ki.png"}}
  ];
  assert.deepEqual({...captureStatIconV1(assets, {id:"ki", icon:"🔮", iconAssetId:"user:ki"})},
    {assetId:"user:ki", file:"user/icons/ki.png"});
  assert.deepEqual({...captureStatIconV1(assets, {id:"ki", icon:"🔮"})}, {emoji:"🔮"});
  assert.deepEqual({...captureStatIconV1(assets, {id:"health", icon:"❤️"})}, {emoji:"❤️"});
  assert.equal(captureStatIconV1(assets, {id:"health"}).assetId, "core:ui-stat-health-01");
  assert.equal(captureStatIconV1(assets, {id:"ki"}), null, "a new stat never gets an invented icon");
});

// Balance evaluator: custom stats count through their generic per-point
// effects, never by name, and the full-start rule is simulated.
const config = read("data/capture/capture-balance-config.v1.json");
const baseRegistry = read("data/capture/monster-capture-stat-registry.v1.json");
const statRegistry = {...baseRegistry, stats:[...baseRegistry.stats,
  {id:"ki", label:"Ki", icon:"🔮", damageChannel:null, resistanceChannel:null,
    damagePctPerPoint:0, resistancePctPerPoint:0, chargeTimeReductionPctPerPoint:0,
    maxEnergyPerPoint:0.5, energyRegenPerPoint:0.05}]};
const showcase = path.join(root, "data/capture/showcase");
const skillsById = {};
for (const f of fs.readdirSync(showcase).filter(f => f.endsWith("skill-transfer-v1.json"))) {
  const d = JSON.parse(fs.readFileSync(path.join(showcase, f), "utf8")).draft.definition;
  skillsById[d.id] = d;
}
skillsById.claw = read("data/combat/skills/claw.skill.json");
const markersById = Object.fromEntries(read("data/capture/showcase/markers.capture-markers-v1.json").markers.map(m => [m.id, m]));
const records = CAPTURE_SHOWCASE_CREATURE_PRESET_FILES_V1.map(f => read(f));
const combatRules = {maxEnergy:12, initialEnergy:2, energyChargeAmount:1, energyChargeIntervalMs:1800};
const withKi = (record, ki) => ({...record, statValues:{...record.statValues,
  values:{...record.statValues.values, ki}}});

test("a custom « Ki » stat giving mana raises the balance score", () => {
  const ctx = {skillsById, markersById, statRegistry, config};
  const reference = buildCaptureBalanceReferenceV1({records, combatRules, ...ctx});
  const record = records.find(r => r.draft.displayName === "Venombre");
  const plain = evaluateCaptureCreatureBalanceV1({record:withKi(record, 0), reference, ...ctx});
  const ki = evaluateCaptureCreatureBalanceV1({record:withKi(record, 40), reference, ...ctx});
  assert.ok(ki.score > plain.score, "Ki " + ki.score + " > " + plain.score);
  const args = {skillsById, markersById, statRegistry, config, energyRules:reference.energyRules, incomingDps:reference.incomingDps};
  const a = simulateCaptureCreatureBalanceV1({creature:withKi(record, 0), ...args}).results.duel.at(-1).detail;
  const b = simulateCaptureCreatureBalanceV1({creature:withKi(record, 40), ...args}).results.duel.at(-1).detail;
  assert.ok(b.energyAvailable > a.energyAvailable);
});

test("the balance follows the universe's full-start rule", () => {
  const ctx = {skillsById, markersById, statRegistry, config};
  const normal = buildCaptureBalanceReferenceV1({records, combatRules, ...ctx});
  const full = buildCaptureBalanceReferenceV1({records, combatRules:{...combatRules, startFull:true}, ...ctx});
  assert.equal(normal.energyRules.initial, 2);
  assert.equal(full.energyRules.initial, 12);
  const record = withKi(records.find(r => r.draft.displayName === "Venombre"), 10);
  const sim = simulateCaptureCreatureBalanceV1({creature:record, skillsById, markersById, statRegistry, config,
    energyRules:full.energyRules, incomingDps:full.incomingDps});
  // Full start fills the stat-boosted bar (12 + 10 × 0.5).
  const detail = sim.results.duel[0].detail;
  assert.ok(detail.energyAvailable >= 17, String(detail.energyAvailable));
});
