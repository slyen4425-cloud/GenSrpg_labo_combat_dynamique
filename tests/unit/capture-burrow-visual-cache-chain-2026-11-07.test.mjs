import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../../"+p,import.meta.url),"utf8");
test("RED: public burrow editor and all shared ESM owners carry one cache revision",()=>{
 const html=read("examples/dom-demo/capture-editor-v2.html");
 const rev=html.match(/src="\.\/capture-editor-v2\.js\?v=([^"]+)"/)?.[1];
 assert.ok(rev?.includes("burrow-visual-fields-20261107") && rev?.endsWith("sylvorne-fx-size-20261111-recolor-20261113-recolor-sliders-20261113-carglasse-20261206-feralune-20261213-idle-exclusive-20261215-manteor-20261218-balance-clash-20261219-personal-visuals-20261219-atb-side-20261219-balance-20261220-combat-resource-20261220-stat-effects-20261220-initiative-20261220-start-full-stat-icons-20261221-combat-test-20261222-side-profiles-20261222-team-max-20261222-published-list-adventure-mirror-20261222-reglages-univers-20261222-roles-20261222-hero-look-20261222-published-retry-20261222-regles-univers-20261223-univers-mots-20261223-side-placement-20261223-stat-save-20261223-personnages-20261223-placements-20261223-summon-20261223-team-left-20261223-turns-20261223-rest-size-20261223-sons-20261223-sons2-20261223-golems-20261223-visuels-20261223-speciale-20261223-reglages-20261223-ephemus-20261224-canalisation-20261225-rework-v3-20261226"));
 const owners={
  "examples/dom-demo/capture-editor-v2.js":["capture-editor-human-v2.js","capture-editor-preview-runtime-loader-v1.js","global-visual-library.js"],
  "src/ui/capture-editor-human-v2.js":["capture-showcase-skill-presets-v1.js","global-visual-library.js"],
  "src/ui/capture-editor-preview-runtime-loader-v1.js":["capture-combat-preview-v1.js"],
  "src/ui/capture-combat-preview-v1.js":["combat-2v2-test-ui.js"],
  "src/ui/combat-2v2-test-ui.js":["capture-combat-preview-v1.js"]
 };
 for(const [file,required] of Object.entries(owners)){
  const code=read(file);
  for(const script of required){
   const marker=script+"?v="+rev;
   if(code.includes(script+"?v="))
     assert.ok(code.includes(marker),"mixed release for "+script+" in "+file);
  }
 }
});
