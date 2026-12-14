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
  let restored=JSON.stringify(old,null,2)+(raw.endsWith("\n")?"\n":"");
  // Feralune's immutable pre-calibration blob used four literal 1.0
  // numbers. JSON.stringify normalizes these to 1; restore only their
  // original lexical representation before the exact Git hash check.
  if(id==="feralune"){
    for(const [from,to] of [
      ['"assetId": "pack:capture:creature-feralune-movement-player-webp-v1",\n          "mode": "sprite",\n          "displayScale": 1,','"assetId": "pack:capture:creature-feralune-movement-player-webp-v1",\n          "mode": "sprite",\n          "displayScale": 1.0,'],
      ['"opponent": 0.811,\n          "player": 1\n','"opponent": 0.811,\n          "player": 1.0\n'],
      ['"assetId": "pack:capture:creature-feralune-attack-player-strip-v1",\n          "mode": "sprite",\n          "displayScale": 1,','"assetId": "pack:capture:creature-feralune-attack-player-strip-v1",\n          "mode": "sprite",\n          "displayScale": 1.0,'],
      ['"opponent": 0.842,\n          "player": 1\n','"opponent": 0.842,\n          "player": 1.0\n']
    ]){
      assert.equal(restored.split(from).length,2,"exact historical number location");
      restored=restored.replace(from,to);
    }
    assert.deepEqual(JSON.parse(restored),old);
  }
  const bytes=Buffer.from(restored,"utf8");
  assert.equal(createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex"),sha,id+" unrelated author fields changed");
 }
});
