import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {GLOBAL_VISUAL_LIBRARY,globalVisualAssetUrl} from "../../src/assets/global-visual-library.js";
test("one canonical global-assets owner refreshes the Polocendre and Voltige media revision without breaking earlier published species",()=>{
 const src=readFileSync(new URL("../../src/assets/global-visual-library.js",import.meta.url),"utf8");
 assert.match(src,/2026-12-16-v77-polocendre-voltige-release-media/);
 assert.equal(GLOBAL_VISUAL_LIBRARY.branch,"global-assets");
 assert.equal(GLOBAL_VISUAL_LIBRARY.revision,"2026-12-16-v77-polocendre-voltige-release-media");
 assert.match(GLOBAL_VISUAL_LIBRARY.catalogUrl,/global-visual-assets\.v1\.json\?v=2026-12-16-v77-polocendre-voltige-release-media$/);
 const sprite=globalVisualAssetUrl("capture/creatures/vipfer/runtime/vipfer_face.png");
 assert.ok(sprite.endsWith("?v=2026-12-16-v77-polocendre-voltige-release-media"));
 assert.ok(sprite.includes("/global-assets/assets/library/"));
 const veuveIcon=globalVisualAssetUrl("capture/icons/skills/veuve_jaune/toile-paralysante.webp");
 assert.ok(veuveIcon.includes("/global-assets/assets/library/capture/icons/skills/veuve_jaune/"));
 assert.ok(veuveIcon.endsWith("?v="+GLOBAL_VISUAL_LIBRARY.revision));
 const veuveWall=globalVisualAssetUrl("capture/sprites/skills/veuve_jaune/toile-paralysante-mur-apparition.webp");
 assert.ok(veuveWall.includes("/global-assets/assets/library/capture/sprites/skills/veuve_jaune/"));
 assert.ok(veuveWall.endsWith("?v="+GLOBAL_VISUAL_LIBRARY.revision));
 const ephemusIcon=globalVisualAssetUrl("capture/icons/skills/ephemus/ephemus-poussiere-oubli.webp");
 assert.ok(ephemusIcon.includes("/global-assets/assets/library/capture/icons/skills/ephemus/"));
 assert.ok(ephemusIcon.endsWith("?v="+GLOBAL_VISUAL_LIBRARY.revision));
 // Only expressly Release-backed resources may use the official Hub transport.
 assert.doesNotMatch(GLOBAL_VISUAL_LIBRARY.catalogUrl,/Zombicide-40k|gh-pages/);
 assert.doesNotMatch(GLOBAL_VISUAL_LIBRARY.baseUrl,/Zombicide-40k|gh-pages/);
 const releasePath="capture/creatures/veldra/release-v2/idle-opponent.gif";
 assert.equal(globalVisualAssetUrl(releasePath),
   "https://slyen4425-cloud.github.io/Zombicide-40k/preview/capture-v2-pr225/vendor/exploration-lab/capture-assets/assets/library/"+releasePath);
 for(const legacy of [sprite,veuveIcon,veuveWall,ephemusIcon])
   assert.doesNotMatch(legacy,/Zombicide-40k|gh-pages/);
 assert.throws(()=>globalVisualAssetUrl("capture/creatures/veldra/release-v2/../legacy.webp"),/Invalid/);
});
