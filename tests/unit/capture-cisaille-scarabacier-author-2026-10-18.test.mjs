import {beforeRefaitesTextV1} from "../helpers/showcase-refaites-20261225.mjs";
import {beforeBestiaryIdleActivationV1,beforeBestiaryIdleActivationBytesV1} from "../helpers/bestiary-idle-activation-archive-v1.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import {CAPTURE_SHOWCASE_SKILL_PRESET_FILES_V1 as skills} from "../../src/catalogs/capture-showcase-skill-presets-v1.js";
import {CAPTURE_SHOWCASE_CREATURE_PRESET_FILES_V1 as creatures} from "../../src/catalogs/capture-showcase-creature-presets-v1.js";
import {importCaptureTransferJsonV1,planCaptureTransferImportV1} from "../../src/adapters/input/capture/capture-entity-transfer-v1.js";
import {buildCaptureEditorDatabaseV1,applyCaptureTransferPlanToEditorStateV1} from "../../src/ui/capture-editor-file-transfer-v1.js";
import {normalizeCaptureStatRegistryV1} from "../../src/contracts/capture-stat-registry-v1.js";
import {normalizeCaptureProgressionRulesV1} from "../../src/contracts/capture-progression-rules-v1.js";
import {capturePortableNativeSkillDraftsV1} from "../../src/catalogs/capture-portable-native-skill-catalog-v1.js";
import {captureComplexNativeSkillDraftsV1} from "../../src/catalogs/capture-complex-native-skill-catalog-v1.js";
import {importMonsterCaptureCreatureRecordV1} from "../../src/adapters/input/capture/monster-capture-creature-import-v1.js";
import {importMonsterCaptureStatValuesV1} from "../../src/adapters/input/capture/monster-capture-stat-values-v1.js";
const read = async p => beforeRefaitesTextV1(await readFile(new URL("../../"+p, import.meta.url),"utf8"));
const skillPath="data/capture/showcase/cisaille.capture-skill-transfer-v1.json";
const creaturePath="data/capture/showcase/crea_scar_2.capture-creature-transfer-v1.json";
const archiveSkill="data/capture/source-exports/gensrpg-capture-skill-cisaille-2026-10-18.json";
const archiveCreature="data/capture/source-exports/gensrpg-capture-creature-crea_scar_2-2026-10-18-r2.json";
const previousArchiveCreature="data/capture/source-exports/gensrpg-capture-creature-crea_scar_2-2026-10-19-v7.json";
const currentArchiveCreature="data/capture/source-exports/gensrpg-capture-creature-crea_scar_2-2026-10-19-v8.json";
const latestArchiveCreature="data/capture/source-exports/gensrpg-capture-creature-crea_scar_2-2026-10-21.json";
const author = [
  {id:"cisaille",path:skillPath,archive:archiveSkill,sha:"ee715faf21ace2fb14f2bbfce1c363574a1f257f0be3403f34c17b632becb417"},
  {id:"crea_scar_2",path:creaturePath,archive:archiveCreature,sha:"cb075e8e4133611f0e915af34ec55d0c53494215c9cee275415f851bb99c17c4"}
];
const reg=async()=>normalizeCaptureStatRegistryV1(JSON.parse(await read("data/capture/monster-capture-stat-registry.v1.json")));
test("Cisaille and Scarabacier are exact author bytes, safely archived and uniquely active",async()=>{
 const registry=await reg();
 for(const f of author){
  const cat=f.id==="cisaille"?skills:creatures;
  assert.equal(cat.filter(x=>x===f.path).length,1);
  assert.equal(new Set(cat).size,cat.length);
  const raw=await read(f.path);
  if(f.id==="crea_scar_2") {
   const historical=await read(f.archive);
   assert.equal(createHash("sha256").update(historical).digest("hex"),f.sha,
     "historical author export remains immutable");
   assert.equal(beforeBestiaryIdleActivationBytesV1(raw).toString("utf8"),await read(latestArchiveCreature),
     "active Scarabacier must preserve the exact 21 October author extraction");
   const priorV8=JSON.parse(await read(currentArchiveCreature));
   assert.equal(priorV8.draft.presentation.version,8,"19 October V8 archive stays immutable");
   assert.deepEqual(priorV8.draft.skillIds,["cisaille","cap_water_atk_1"],"19 October author archive is untouched");
   const previous=JSON.parse(await read(previousArchiveCreature));
   assert.equal(previous.draft.presentation.version,7,"previous V7 author export is immutable");
   assert.equal(JSON.parse(raw).draft.presentation.version,11,"new author Scarabacier remains presentation V8");
   assert.notEqual(raw,await read(currentArchiveCreature),"21 October source replaces old active preset without altering historical archive");
   assert.notEqual(raw,historical,"new export must not be silently replaced by old template");
   assert.notEqual(raw,await read(previousArchiveCreature),"V8 must replace the previous V7");
  } else {
   assert.equal(raw,await read(f.archive));
   assert.equal(createHash("sha256").update(raw).digest("hex"),f.sha);
  }
  const transfer=importCaptureTransferJsonV1(raw, f.id==="cisaille"?{}:{statRegistry:registry});
  assert.equal(transfer.value.draft.id,f.id);
 }
 assert.equal(registry.stats.filter(s=>s.id==="acier").length,1);
});
test("Cisaille retains precise attack effects and author VFX/audio",async()=>{
 const {draft} = JSON.parse(await read(skillPath));
 assert.equal(draft.definition.element,"steel");
 assert.equal(draft.definition.effects.length,2);
 assert.deepEqual(draft.definition.effects.map(x=>x.kind),["damage","energy_drain"]);
 assert.equal(draft.definition.effects[0].amount,12);
 assert.equal(draft.definition.effects[0].channel,null);
 assert.equal(draft.definition.effects[1].amount,2);
 assert.equal(draft.definition.energyCost,3);
 assert.equal(draft.presentation.visual.impact.assetId,"pack:capture:sprite-impact-blade-01");
 assert.equal(draft.presentation.audio.impact.assetId,"gensrpg:sound:effect-ff9cee8c");
});
test("Scarabacier and Cisaille travel the canonical configured owner path, leaving others intact",async()=>{
 const statRegistry=await reg();
 const progressionRules=normalizeCaptureProgressionRulesV1(JSON.parse(await read("data/capture/monster-capture-progression-rules.v1.json")));
 const natives=JSON.parse(await read("data/capture/monster-capture-creatures.v1.json")).entries;
 const lookup=id=>natives.find(x=>x.id===id);
 const scar=lookup("crea_scar_2"),other=lookup("crea_scar_1");
 assert.ok(scar&&other);
 const configuredCreatures=new Map([scar,other].map(x=>[x.id,{...importMonsterCaptureCreatureRecordV1(x),statValues:importMonsterCaptureStatValuesV1(x,statRegistry)}]));
 const savedOther=configuredCreatures.get("crea_scar_1");
 const configuredSkills=new Map(capturePortableNativeSkillDraftsV1().map(x=>[x.id,x]));
 for(const x of captureComplexNativeSkillDraftsV1())if(!configuredSkills.has(x.id))configuredSkills.set(x.id,x);
 const originalOtherSkill=configuredSkills.get("lib_lifesteal_strike");
 // Seed every required author skill through canonical transfer, not a test-only bypass.
 for(const source of [
   skillPath,
   "data/capture/showcase/carapce_acier.capture-skill-transfer-v1.json",
   "data/capture/showcase/Tempete_metallique.capture-skill-transfer-v1.json",
   "data/capture/showcase/sangsue.capture-skill-transfer-v1.json",
   "data/capture/showcase/tempete_rouille.capture-skill-transfer-v1.json",
   creaturePath
 ]){
  const transfer=importCaptureTransferJsonV1(await read(source),{statRegistry});
  const alreadyDefined=transfer.kind==="skill"&&configuredSkills.has(transfer.value.draft.id);
  const plan=planCaptureTransferImportV1({
   currentDatabase:buildCaptureEditorDatabaseV1({statRegistry,progressionRules,configuredCreatures,configuredSkills}),
   transfer,mode:"replace"
  });
  assert.equal(plan.action,transfer.kind==="skill"?(alreadyDefined?"replace-skill":"insert-skill"):"replace-creature");
  applyCaptureTransferPlanToEditorStateV1({plan,configuredCreatures,configuredSkills,statRegistry,progressionRules});
 }
 assert.equal(configuredCreatures.size,2);
 assert.equal(configuredCreatures.get("crea_scar_1"),savedOther);
 assert.equal(configuredSkills.get("lib_lifesteal_strike"),originalOtherSkill);
 assert.equal(configuredSkills.get("cisaille").definition.effects[1].amount,2);
 const actual=configuredCreatures.get("crea_scar_2");
 assert.equal(actual.draft.presentation.version,11);
 assert.equal(actual.draft.presentation.visual.idle.mode,"both");
 assert.equal(actual.draft.presentation.visual.dodge.assetId,"pack:capture:sprite-steel-carapace-hold-01");
 assert.equal(actual.draft.presentation.visual.dodge.displayScale,1);
 assert.deepEqual(actual.draft.presentation.visual.movementScaleByView,{player:1,opponent:1.2});
 assert.deepEqual(actual.draft.presentation.visual.rangedAttackScaleByView,{player:.8,opponent:1});
 assert.deepEqual(actual.draft.presentation.visual.movementPlayback,{frameMs:0,mode:"loop"});
 assert.deepEqual(actual.draft.presentation.visual.rangedAttackPlacement.back,{x:-20,y:-20});
 assert.equal(actual.draft.presentation.visual.rangedAttackBack.assetId,"pack:capture:creature-scarabacier-attack-dos-v5");
 assert.equal(actual.draft.presentation.viewOverrides.player.displayScale,1.7);
 assert.deepEqual(actual.draft.presentation.viewOverrides.opponent.position,{x:0,y:50});
 assert.deepEqual(actual.draft.presentation.sockets[0].front,{x:0.27319587565407266,y:0.6008679866790771});
 assert.deepEqual(actual.draft.presentation.sockets[0].back,{x:0.7020618446705927,y:0.4013020197550456});
 assert.equal(actual.draft.presentation.audio.movement.assetId,"gensrpg:sound:effect-ad54aecf");
 assert.equal(actual.draft.combat.reaction.type,"defense");
 assert.equal(actual.draft.combat.reaction.damageReductionPct,80);
 assert.equal(actual.draft.combat.reaction.activeWindowMs,500);
 assert.equal(actual.statValues.values.acier,15);
 assert.equal(actual.statValues.values.defense,20);
 assert.deepEqual(actual.loadout.slots.map(x=>x.skillId),["cisaille","carapce_acier","Tempete_metallique","sangsue","tempete_rouille"]);
 assert.equal(actual.statValues.values.nature,0);
 assert.ok(actual.draft.skillIds.includes("cisaille"));
});
