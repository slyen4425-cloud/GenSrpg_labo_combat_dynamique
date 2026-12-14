import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {captureCreatureSpriteScaleForEditorV1 as toEditor,captureCreatureSpriteScaleFromEditorV1 as fromEditor} from "../../src/ui/capture-editor-human-v2.js";
const hero=JSON.parse(readFileSync(new URL("../../data/capture/showcase/carglasse.capture-creature-transfer-v1.json",import.meta.url),"utf8")).draft.presentation;
test("Carglasse exact six calibrated scales survive effective-size editor roundtrip",()=>{
 for(const [view,relative] of [["opponent",hero.visual.idle.front.displayScale],["player",hero.visual.idle.back.displayScale],["player",hero.visual.movementScaleByView.player],["opponent",hero.visual.movementScaleByView.opponent],["player",hero.visual.rangedAttackScaleByView.player],["opponent",hero.visual.rangedAttackScaleByView.opponent]]){
  const base=hero.viewOverrides[view].displayScale;
  assert.equal(fromEditor(toEditor(relative,base),base),relative);
 }
 assert.equal(toEditor(.75,1.5),1.125);
 assert.equal(toEditor(.8,.9),.72);
});
test("editing actual sprite size is independent of the hidden base multiplier",()=>{
 for(const base of [.5,.9,1,1.5,2])assert.ok(Math.abs(fromEditor(1.2,base)*base-1.2)<1e-12);
 assert.equal(toEditor(1,2,false),1);
 assert.equal(fromEditor(1,2,false),1);
 assert.throws(()=>fromEditor(1,0),/Taille de base/);
});
test("editor makes static fallback sizes inactive with active animated idle, keeps position and existing shadow fields",()=>{
 const source=readFileSync(new URL("../../src/ui/capture-editor-human-v2.js",import.meta.url),"utf8");
 assert.match(source,/scaleInput.disabled=custom\|\|idleActive/);
 assert.match(source,/axis==="scale"&&idleActive/);
 assert.match(source,/spriteScale\("\[data-creature-idle-front-scale\]","opponent","idle"\)/);
 assert.match(source,/spriteScale\("\[data-creature-ranged-attack-player-scale\]","player","attack"\)/);
});
