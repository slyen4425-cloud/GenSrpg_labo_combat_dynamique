import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {normalizeCreaturePresentationBinding} from "../../src/contracts/creature-presentation-binding.js";
import {globalVisualAssetUrl} from "../../src/assets/global-visual-library.js";
import {reworkWiringV3} from "../helpers/showcase-rework-v3.mjs";
test("V3: ten creatures retain editable presentation bindings and native KO",()=>{
 for(const [id,fields] of Object.entries(reworkWiringV3)){
  const p=JSON.parse(readFileSync(new URL("../../data/capture/showcase/"+id+".capture-creature-transfer-v1.json",import.meta.url))).draft.presentation;
  assert.doesNotThrow(()=>normalizeCreaturePresentationBinding(p),id);
  for(const [key,[,after]] of Object.entries(fields))assert.deepEqual(p.visual[key],after,id+" "+key);
  assert.equal(p.visual.ko.front.mode,"sprite"); assert.equal(p.visual.ko.back.mode,"sprite");
 }
});
test("V3: new paths resolve to official media site",()=>{
 for(const slug of ["carglasse","ephemus","feralune","guepe-cybernetique","renard-lunaire","pieuvre","loup-volcanique","lupacier","raiiven","vipfer"]){
  const file="capture/creatures/"+slug+"/release-v10/ko-player-strip.webp";
  assert.equal(globalVisualAssetUrl(file),"https://slyen4425-cloud.github.io/gensrpg-media/assets/library/"+file);
 }
});
