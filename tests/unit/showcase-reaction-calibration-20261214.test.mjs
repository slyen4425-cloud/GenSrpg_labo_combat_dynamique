import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,readdirSync} from "node:fs";
import {createHash} from "node:crypto";
import {reactionCalibrationBaselineV1,beforeReactionCalibrationV1} from "../helpers/showcase-reaction-calibration-20261214.mjs";
import {normalizeCaptureCreatureDefensiveReactionV1} from "../../src/contracts/capture-creature-defensive-reaction-v1.js";
const dir=new URL("../../data/capture/showcase/",import.meta.url);
test("all configured Showcase creatures own one 500ms reaction and a real existing FX; every other field preserves its exact prior Git blob",()=>{
 const names=readdirSync(dir).filter(x=>x.endsWith(".capture-creature-transfer-v1.json"));
 assert.equal(names.length,reactionCalibrationBaselineV1.length);
 for(const [id,,added,sha] of reactionCalibrationBaselineV1){
  const filename=id+".capture-creature-transfer-v1.json";
  assert.ok(names.includes(filename));
  const raw=readFileSync(new URL(filename,dir),"utf8"),record=JSON.parse(raw);
  assert.equal(normalizeCaptureCreatureDefensiveReactionV1(record.draft.combat.reaction).activeWindowMs,500,id);
  assert.ok(record.draft.presentation.visual.dodge.assetId,id);
  const old=beforeReactionCalibrationV1(record);
  const bytes=Buffer.from(JSON.stringify(old,null,2)+(raw.endsWith("\n")?"\n":""),"utf8");
  assert.equal(createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex"),sha,id+" unrelated author fields changed");
 }
});
