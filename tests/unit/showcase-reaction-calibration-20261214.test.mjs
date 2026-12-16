import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,readdirSync} from "node:fs";
import {reactionCalibrationBaselineV1} from "../helpers/showcase-reaction-calibration-20261214.mjs";
import {normalizeCaptureCreatureDefensiveReactionV1} from "../../src/contracts/capture-creature-defensive-reaction-v1.js";
const dir=new URL("../../data/capture/showcase/",import.meta.url);
test("all configured Showcase creatures own one 500ms reaction and a real existing FX",()=>{
 const names=readdirSync(dir).filter(x=>x.endsWith(".capture-creature-transfer-v1.json"));
 assert.equal(names.length,reactionCalibrationBaselineV1.length);
 for(const [id,,added,sha] of reactionCalibrationBaselineV1){
  const filename=id+".capture-creature-transfer-v1.json";
  assert.ok(names.includes(filename));
  const raw=readFileSync(new URL(filename,dir),"utf8"),record=JSON.parse(raw);
  assert.equal(normalizeCaptureCreatureDefensiveReactionV1(record.draft.combat.reaction).activeWindowMs,500,id);
  assert.ok(record.draft.presentation.visual.dodge.assetId,id);
 }
});
