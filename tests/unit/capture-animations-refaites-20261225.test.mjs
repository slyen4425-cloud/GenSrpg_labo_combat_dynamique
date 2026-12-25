import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {refaitesWiringV1} from "../helpers/showcase-refaites-20261225.mjs";
import {normalizeCreaturePresentationBinding} from "../../src/contracts/creature-presentation-binding.js";
import {globalVisualAssetUrl} from "../../src/assets/global-visual-library.js";

const files={crea_scar_2:"crea_scar_2",crea_crys_2:"crea_crys_2",gorice:"gorice",crea_lumilo:"crea_lumilo",
  crea_selachombre:"crea_selachombre",crea_sylvorne:"crea_sylvorne","veuve-jaune":"veuve-jaune"};
const visualOf=async id=>JSON.parse(await readFile(new URL("../../data/capture/showcase/"+files[id]+
  ".capture-creature-transfer-v1.json",import.meta.url),"utf8")).draft.presentation;

test("redrawn creatures carry their new animations and stay valid for the editor contract",async()=>{
  for(const [id,fields] of Object.entries(refaitesWiringV1)){
    const presentation=await visualOf(id);
    assert.doesNotThrow(()=>normalizeCreaturePresentationBinding(presentation),id);
    for(const [key,[,after]] of Object.entries(fields))assert.deepEqual(presentation.visual[key]??null,after,id+" "+key);
    assert.ok(presentation.visual.ko.front.assetId.includes("-ko-opponent-"),id);
    assert.ok(presentation.visual.ko.back.assetId.includes("-ko-player-"),id);
  }
});

test("redrawn media are read from the media site, never from raw Git",()=>{
  for(const slug of ["gemmor","gorice","lumilo","scarabacier","selachombre","sylvorne","veuve-jaune"])
    assert.equal(globalVisualAssetUrl("capture/creatures/"+slug+"/release-v1/ko-player-strip.webp"),
      "https://slyen4425-cloud.github.io/gensrpg-media/assets/library/capture/creatures/"+slug+"/release-v1/ko-player-strip.webp");
});
