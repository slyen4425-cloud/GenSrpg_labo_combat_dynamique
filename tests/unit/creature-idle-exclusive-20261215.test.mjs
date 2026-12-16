import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {creatureIdleAssetIdForViewV1,isNativeCreatureIdlePreviewV1} from "../../src/assets/creature-idle-preview-v1.js";
const idle={mode:"both",frontAssetId:"face",backAssetId:"dos"};
test("idle selection has one authority and is camera-side aware",()=>{
  assert.equal(creatureIdleAssetIdForViewV1(idle,"opponent"),"face");
  assert.equal(creatureIdleAssetIdForViewV1(idle,"player"),"dos");
  assert.equal(creatureIdleAssetIdForViewV1({...idle,mode:"engine"},"player"),null);
  assert.equal(creatureIdleAssetIdForViewV1({...idle,mode:"gif",backAssetId:""},"player"),"face");
  assert.equal(creatureIdleAssetIdForViewV1({...idle,frontAssetId:null},"opponent"),"dos");
  assert.equal(creatureIdleAssetIdForViewV1(null,"player"),null);
});
test("only native animation is displayed as an image, strips are never displayed as an image atlas",()=>{
  for(const mime of ["image/webp","image/gif"])
    assert.equal(isNativeCreatureIdlePreviewV1({mediaType:"image",resource:{mime,format:"animated-image",frameCount:1}}),true);
  assert.equal(isNativeCreatureIdlePreviewV1({mediaType:"image",resource:{mime:"image/webp",format:"sprite-strip",frameCount:9}}),false);
  assert.equal(isNativeCreatureIdlePreviewV1({mediaType:"image",resource:{mime:"image/webp",frameCount:1}}),false);
  assert.equal(isNativeCreatureIdlePreviewV1(null),false);
});
test("real editor and bestiary consumers use one idle source, preserve fixed fallback and do not display a sprite atlas",()=>{
  const read=p=>readFileSync(new URL("../../"+p,import.meta.url),"utf8");
  const editor=read("src/ui/capture-editor-human-v2.js");
  assert.match(editor,/fixed\.disabled=active/);
  assert.match(editor,/previewAsset\(active&&!failed\?idleId:fixed\.value,image\)/);
  assert.match(editor,/image\.removeAttribute\("src"\);\s*image\.style\.display="none"/);
  assert.match(editor,/playCreatureIdleStripV1\(canvas,source,/);
  assert.match(editor,/stopStripPreview\(image\);\s*previewAsset/);
  assert.match(editor,/failedIdleByImage\.set\(image,idleId\)/);
  const cards=read("src/ui/capture-bestiary-cards-v1.js");
  assert.match(cards,/creatureIdleAssetIdForViewV1\(visual\?\.idle,"opponent"\)/);
  const page=read("examples/dom-demo/bestiary.js");
  assert.match(page,/picture\(card\.idlePortrait\?\?card\.portrait/);
  assert.match(page,/img\.src=globalVisualAssetUrl\(card\.portrait\.file\)/);
  const adapter=read("src/adapters/input/capture/capture-export-to-native-visual-source-v1.js");
  assert.match(adapter,/creatureIdleAssetIdForViewV1\(idle,view\)/);
});
