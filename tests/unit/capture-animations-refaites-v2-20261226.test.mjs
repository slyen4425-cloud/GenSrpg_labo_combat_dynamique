import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {refaitesWiringV2} from "../helpers/showcase-refaites-v2-20261226.mjs";
import {normalizeCreaturePresentationBinding} from "../../src/contracts/creature-presentation-binding.js";
import {globalVisualAssetUrl} from "../../src/assets/global-visual-library.js";

const files={crea_ailevent:"crea_ailevent",crea_nat_1:"crea_nat_1",crea_maraileron:"crea_maraileron",
  crea_ombre_2:"crea_ombre_2",polocendre:"polocendre",crea_tox_2:"crea_tox_2",crea_vyrame:"crea_vyrame"};
const visualOf=async id=>JSON.parse(await readFile(new URL("../../data/capture/showcase/"+files[id]+
  ".capture-creature-transfer-v1.json",import.meta.url),"utf8")).draft.presentation;

test("second redrawn set: creatures carry their new animations and stay valid for the editor contract",async()=>{
  for(const [id,fields] of Object.entries(refaitesWiringV2)){
    const presentation=await visualOf(id);
    assert.doesNotThrow(()=>normalizeCreaturePresentationBinding(presentation),id);
    for(const [key,[,after]] of Object.entries(fields))assert.deepEqual(presentation.visual[key]??null,after,id+" "+key);
    assert.ok(presentation.visual.ko.front.assetId.includes("-ko-opponent-"),id);
    assert.ok(presentation.visual.ko.back.assetId.includes("-ko-player-"),id);
  }
});

test("second redrawn set: media are read from the media site, never from raw Git",()=>{
  for(const slug of ["ailevent","heriplante","maraileron","chat-mystique","cheval-de-feu","venombre","pourpre"])
    assert.equal(globalVisualAssetUrl("capture/creatures/"+slug+"/release-v9/ko-player-strip.webp"),
      "https://slyen4425-cloud.github.io/gensrpg-media/assets/library/capture/creatures/"+slug+"/release-v9/ko-player-strip.webp");
});
