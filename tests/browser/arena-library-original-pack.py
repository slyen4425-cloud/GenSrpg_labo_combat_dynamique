"""Real Chromium gate for the exact author arena pack and native ZIP/IndexedDB flow."""
import hashlib
import json
import re
import shutil
import tempfile
import threading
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
    with urllib.request.urlopen(REPO + sha + "/" + path, timeout=60) as response:
        return response.read()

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
              if(!binding.url.startsWith(GLOBAL_VISUAL_LIBRARY.baseUrl+entry.file+'?v='))throw Error('Non-canonical path '+binding.url);
              const image=new Image();
              image.src=root+entry.file;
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
        page.locator("details").filter(has=page.locator("#temple")).locator("summary").click()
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
        browser.close()
finally:
    server.shutdown()
    server.server_close()
