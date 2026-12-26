"""Real Chromium gate for the exact author arena pack and native ZIP/IndexedDB flow."""
import hashlib
import json
import re
import shutil
import tempfile
import threading
import time
import urllib.error
import urllib.request
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[2]
REPO = "https://raw.githubusercontent.com/slyen4425-cloud/GenSrpg_labo_combat_dynamique/"
ASSET_SHA = "5faa3921d250e648643d9f99dbd4896b70e95050"
MANIFEST = "assets/library/core/arenas/arena-pack-20261208.manifest.json"

def read_remote(sha, path):
    # GitHub répond parfois 503 quand plusieurs contrôles téléchargent en même temps.
    for attempt in range(5):
        try:
            with urllib.request.urlopen(REPO + sha + "/" + path, timeout=60) as response:
                return response.read()
        except urllib.error.HTTPError as error:
            if error.code not in (429, 500, 502, 503, 504) or attempt == 4:
                raise
        time.sleep(5 * (attempt + 1))

manifest = json.loads(read_remote(ASSET_SHA, MANIFEST))
assert len(manifest["added"]) == 25
assert (manifest["width"], manifest["height"]) == (1536, 864)
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT)))
threading.Thread(target=server.serve_forever, daemon=True).start()
origin = "http://127.0.0.1:" + str(server.server_port)
try:
    with tempfile.TemporaryDirectory() as temp, sync_playwright() as pw:
        archives = []
        for path in manifest["sourceArchives"]:
            local = Path(temp) / Path(path).name
            local.write_bytes(read_remote(manifest["sourceCommit"], path))
            archives.append(local)
        chrome = next((shutil.which(x) for x in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser") if shutil.which(x)), None)
        assert chrome, "System Chromium required"
        browser = pw.chromium.launch(executable_path=chrome, args=["--no-sandbox"])
        context = browser.new_context(viewport={"width": 1280, "height": 720})
        page = context.new_page()
        page.set_default_timeout(90000)
        page.goto(origin + "/examples/dom-demo/arena-library-v1.html", wait_until="domcontentloaded")
        expect(page.locator("#natural-count")).to_have_text("(20)")
        expect(page.locator("#temple-count")).to_have_text("(10)")
        # Decode the real immutable candidate images, not mocks. Also assert each
        # presentation refers to the same canonical global-assets path.
        decoded = page.evaluate("""async ({entries, root}) => {
          const {demoPresentationAssets}=await import('/examples/dom-demo/demo-assets.js');
          const {GLOBAL_VISUAL_LIBRARY}=await import('/src/assets/global-visual-library.js');
          const results=[];
          for(let offset=0;offset<entries.length;offset+=4){
            results.push(...await Promise.all(entries.slice(offset,offset+4).map(async entry=>{
              const option=demoPresentationAssets.arenaOptions().find(o=>'core:arena-'+o.id===entry.id);
              if(!option)throw Error('Missing option '+entry.id);
              const binding=demoPresentationAssets.presentationForArena(option.id).background;
              // Les temples v2 sont publiés sur le site des médias, aux mêmes chemins.
              const temple=entry.id.startsWith('core:arena-champion-');
              const expected=temple?'https://slyen4425-cloud.github.io/gensrpg-media/assets/library/'+entry.file+'?v=temples-v2'
                :GLOBAL_VISUAL_LIBRARY.baseUrl+entry.file+'?v=';
              if(!binding.url.startsWith(expected))throw Error('Non-canonical path '+binding.url);
              const image=new Image();
              image.src=temple?binding.url:root+entry.file;
              if(temple)image.crossOrigin='anonymous';
              await image.decode();
              return [entry.id,image.naturalWidth,image.naturalHeight];
            })));
          }
          return results;
        }""", {"entries": manifest["added"], "root": REPO + ASSET_SHA + "/assets/library/"})
        assert len(decoded) == 25 and all(row[1:] == [1536,864] for row in decoded), decoded
        # Exercise the real UI, original archives, native decoder and IndexedDB.
        page.locator("#files").set_input_files(archives)
        page.locator("#import").click()
        expect(page.locator("#status")).to_have_text("25 ajoutée(s), 0 déjà présente(s).")
        expect(page.locator("#personal-count")).to_have_text("(25)")
        records = page.evaluate("""async () => {
          const {createPersonalArenaLibraryV1}=await import('/src/assets/personal-arena-library-v1.js');
          const records=await createPersonalArenaLibraryV1().list();
          return Promise.all(records.map(async r=>{
            const bytes=new Uint8Array(await r.blob.arrayBuffer());
            const header=new TextEncoder().encode('blob '+bytes.length+'\\0');
            const full=new Uint8Array(header.length+bytes.length);
            full.set(header);full.set(bytes,header.length);
            const sha=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-1',full)),n=>n.toString(16).padStart(2,'0')).join('');
            return {id:r.id,sha,width:r.width,height:r.height,bytes:r.bytes};
          }));
        }""")
        assert {r["sha"] for r in records} == {entry["blobSha"] for entry in manifest["added"]}
        assert all(r["width"] == 1536 and r["height"] == 864 for r in records)
        page.locator("#files").set_input_files(archives[0])
        page.locator("#import").click()
        expect(page.locator("#status")).to_have_text(re.compile(r"^0 ajoutée\(s\), [1-9][0-9]* déjà présente\(s\)\.$"))
        tile=page.locator("#personal .tile").first
        tile.get_by_role("textbox", name=re.compile(r"^Nom de ")).fill("Recette arène")
        tile.get_by_text("Position des créatures (%)", exact=True).click()
        tile.get_by_label("Joueur 1v1", exact=True).fill("71.5")
        tile.get_by_label("Adversaire 1v1", exact=True).fill("43")
        tile.locator("select").select_option("temple")
        tile.get_by_role("button", name="Enregistrer").click()
        expect(page.locator("#status")).to_have_text("Classement enregistré.")
        page.reload(wait_until="domcontentloaded")
        expect(page.locator("#personal-count")).to_have_text("(24)")
        expect(page.locator("#temple-count")).to_have_text("(11)")
        page.get_by_text("Temples (11)", exact=True).click()
        tile=page.locator("#temple .tile").filter(has=page.get_by_role("textbox", name="Nom de Recette arène"))
        assert tile.get_by_role("textbox", name="Nom de Recette arène").input_value() == "Recette arène"
        anchors=page.evaluate("""async () => {
          const {createPersonalArenaLibraryV1}=await import("/src/assets/personal-arena-library-v1.js");
          const {createPersonalArenaCatalogV1}=await import("/src/assets/personal-arena-catalog-v1.js");
          const {applyArenaGroundAnchorsV1}=await import("/src/assets/arena-ground-anchors-v1.js");
          const library=createPersonalArenaLibraryV1();const row=(await library.list()).find(r=>r.label==="Recette arène");
          const catalog=createPersonalArenaCatalogV1({library});await catalog.refresh();
          const arena=document.createElement("div");applyArenaGroundAnchorsV1(arena,catalog.presentationForArena(row.id).groundAnchors);
          const result=[row.groundAnchors,arena.style.getPropertyValue("--arena-near-y"),arena.style.getPropertyValue("--arena-far-y")];
          applyArenaGroundAnchorsV1(arena,null);result.push(arena.style.getPropertyValue("--arena-near-y"));catalog.dispose();return result;
        }""")
        assert anchors == [{"nearY":71.5,"farY":43},"71.5%","43%",""], anchors
        print("25 official images decoded; three original ZIPs imported byte-identically; deduplication and persistent classification passed.")

        # Native author preview, with real roster sprites and the exact selected
        # background. Compare the previous certified catalog to this candidate
        # without modifying the saved editor state or the runtime geometry.
        before_source = read_remote("311e2db3a5db558fae443c3b17a46f37feb086bd",
                                    "src/assets/official-arena-pack-20261208.js").decode("utf-8")
        evidence = ROOT / "artifacts" / "arena-ground-anchors"
        evidence.mkdir(parents=True, exist_ok=True)
        for arena_id, count, viewport in [
            ("forest-02", 1, {"width": 1280, "height": 720}),
            ("champion-glace-01", 1, {"width": 1280, "height": 720}),
            ("sea-03", 2, {"width": 915, "height": 412}),
        ]:
            preview_context = browser.new_context(viewport=viewport)
            try:
                preview = preview_context.new_page()
                preview.set_default_timeout(60000)
                preview.goto(origin + "/examples/dom-demo/capture-editor-v2.html?tab=creature", wait_until="domcontentloaded")
                preview.wait_for_function("""() => [...document.querySelector('[data-creature-library-select]').options].some(o=>o.value==='crea_sylvorne')""")
                # Use the editor's existing select/change handlers for setup,
                # independently of collapsed authoring sections.
                preview.evaluate("""({arenaId,count}) => {
                    const q=s=>document.querySelector(s);
                    const choose=(node,value)=>{
                        if(!node || ![...node.options].some(o=>o.value===value))
                            throw Error('Missing native author option '+value);
                        node.value=value;
                        node.dispatchEvent(new Event('input',{bubbles:true}));
                        node.dispatchEvent(new Event('change',{bubbles:true}));
                    };
                    q('[data-editor-tab="creature"]').click();
                    choose(q('[data-creature-library-select]'),'crea_sylvorne');
                    q('[data-editor-tab="combat"]').click();
                    choose(q('[data-test-arena]'),arenaId);
                    if(count===2){
                        choose(q('[data-test-local-team-size]'),'2');
                        choose(q('[data-test-opponent-team-size]'),'2');
                    }
                    choose(q('[data-active-per-team]'),String(count));
                    if(count===2)choose(q('[data-test-local-creature]'),'crea_sylvorne');
                    const opponents=[...document.querySelectorAll('[data-test-opponent-creature]')];
                    for(let i=0;i<count;i++)choose(opponents[i],'crea_sylvorne');
                }""", {"arenaId": arena_id, "count": count})
                expect(preview.locator("[data-editor-test-combat]")).to_be_enabled()
                # Start the real paused HUD author preview; not a simulated fight.
                preview.evaluate("""() => {
                    const button=document.querySelector('[data-hud-layout-preview]');
                    if(!button || button.disabled)throw Error('Native HUD preview unavailable');
                    button.click();
                }""")
                arena = preview.locator("[data-capture-preview-host] [data-combat-arena]")
                expect(arena).to_be_visible()
                expect(arena).to_have_attribute("data-arena-theme", arena_id)
                expect(arena).to_have_attribute("data-combat-active-count", str(count))
                # Keep the native paused author preview but fold its toolbar so
                # all fighters are visible in the landscape phone screenshots.
                collapse = preview.locator("[data-hud-author-collapse]")
                expect(collapse).to_be_visible()
                if collapse.get_attribute("aria-expanded") == "true":
                    collapse.click()
                expect(collapse).to_have_attribute("aria-expanded", "false")
                slots = ["local-1", "opponent-1"] if count == 1 else ["local-1", "local-2", "opponent-1", "opponent-2"]
                # Wait for the actual native actor images and actual selected background.
                preview.wait_for_function("""slots => {
                    const arena=document.querySelector('[data-capture-preview-host] [data-combat-arena]');
                    return slots.every(id=>{
                        const img=arena?.querySelector('[data-demo-slot="'+id+'"] [data-demo-image]');
                        return img?.complete && img.naturalWidth>0;
                    });
                }""", arg=slots)
                current = preview.evaluate("""async ({id, source, slots}) => {
                    const {demoPresentationAssets}=await import('/examples/dom-demo/demo-assets.js');
                    const {applyArenaGroundAnchorsV1}=await import('/src/assets/arena-ground-anchors-v1.js');
                    const arena=document.querySelector('[data-capture-preview-host] [data-combat-arena]');
                    const presentation=demoPresentationAssets.presentationForArena(id);
                    const background=new Image();background.src=presentation.background.url;await background.decode();
                    const blob=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
                    let prior;
                    try{prior=(await import(blob)).OFFICIAL_ARENA_PACK_20261208.find(a=>a.id===id).groundAnchors;}
                    finally{URL.revokeObjectURL(blob);}
                    const now=presentation.groundAnchors;
                    const keys=slots.length===2?['nearY','farY']:['coopNearPrimaryY','coopNearSecondaryY','coopFarPrimaryY','coopFarSecondaryY'];
                    const measure=()=>slots.map(slot=>{
                        const node=arena.querySelector('[data-demo-slot="'+slot+'"]');
                        node.style.transition='none';
                        return parseFloat(getComputedStyle(node).top)/arena.clientHeight*100;
                    });
                    const after=measure();
                    applyArenaGroundAnchorsV1(arena,prior);
                    const before=measure();
                    window.__arenaAnchorEvidenceRestore=()=>applyArenaGroundAnchorsV1(arena,now);
                    return {before,after,expectedBefore:keys.map(k=>prior[k]),expectedAfter:keys.map(k=>now[k])};
                }""", {"id": arena_id, "source": before_source, "slots": slots})
                prefix = evidence / f"{arena_id}-{count}v{count}-{viewport['width']}x{viewport['height']}"
                arena.screenshot(path=str(prefix) + "-before.png", animations="disabled")
                preview.evaluate("window.__arenaAnchorEvidenceRestore()")
                arena.screenshot(path=str(prefix) + "-after.png", animations="disabled")
                for i, slot in enumerate(slots):
                    assert abs(current["before"][i] - current["expectedBefore"][i]) < 1.2, current
                    assert abs(current["after"][i] - current["expectedAfter"][i]) < 1.2, current
                    expected_delta = 5 if slot.startswith("opponent") else 0
                    assert abs(current["after"][i] - current["before"][i] - expected_delta) < 0.6, current
                print(f"Native arena visual evidence {arena_id} {count}v{count}: {current}")
            finally:
                preview_context.close()
        browser.close()
finally:
    server.shutdown()
    server.server_close()
