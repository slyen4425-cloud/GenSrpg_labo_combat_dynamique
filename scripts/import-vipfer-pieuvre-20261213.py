import hashlib, io, json, sys, zipfile
from pathlib import Path
from PIL import Image
ROOT = Path(__file__).resolve().parents[1]
AUTHOR = Path(sys.argv[1])
SPEC = json.loads((ROOT / "scripts/vipfer-pieuvre-source-20261213.json").read_text())
CAT = ROOT / "data/assets/catalog/global-visual-assets.v1.json"
LIB = ROOT / "assets/library"
catalog = json.loads(CAT.read_text())
def blob(data):
    return hashlib.sha1(f"blob {len(data)}\0".encode()+data).hexdigest()
def save_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2)+"\n")
by_id = {a["id"]:a for a in catalog["assets"]}
assert len(by_id) == len(catalog["assets"])
manifest = {}
for spec in SPEC:
    raw = (AUTHOR / spec["archive"]).read_bytes()
    assert blob(raw) == spec["sha"] and len(raw)<20_000_000
    slug,view = spec["slug"],spec["view"]
    side = "opponent" if view=="face" else "player"
    with zipfile.ZipFile(io.BytesIO(raw)) as z:
        assert z.testzip() is None
        assert sorted(z.namelist()) == sorted(e["file"] for e in spec["entries"])
        for e in spec["entries"]:
            data = z.read(e["file"])
            assert blob(data) == e["sha"]
            action = {"attaque":"attack","mouvement":"movement","idle":"idle","ko":"ko"}[e["action"]]
            base = f"capture/creatures/{slug}/animations/{action}/{side}"
            frames=[]
            with Image.open(io.BytesIO(data)) as im:
                assert im.n_frames == e["frames"]
                width,height=im.size
                # Uniform fit on a 512 square, preserving all author pixels in the original ZIP.
                factor=min(512/width,512/height,1)
                dims=(round(width*factor),round(height*factor))
                for i in range(im.n_frames):
                    im.seek(i);im.load()
                    assert im.info["duration"] == e["ms"],e["file"]
                    rgba=im.convert("RGBA")
                    alpha=rgba.getchannel("A")
                    assert alpha.getbbox() and alpha.getextrema()[0]==0
                    frame=Image.new("RGBA",(512,512))
                    frame.paste(rgba.resize(dims,Image.Resampling.LANCZOS),((512-dims[0])//2,(512-dims[1])//2))
                    frames.append(frame)
            if action=="ko":
                path=f"{base}/{slug}-ko-{side}.webp"
                target=LIB/path;target.parent.mkdir(parents=True,exist_ok=True);target.write_bytes(data)
                suffix="webp";resource={"file":path,"format":"animated-image","mime":"image/webp","frameCount":1,"playbackMode":"once"};uses=["editor"]
            else:
                path=f"{base}/{slug}-{action}-{side}.png"
                target=LIB/path;target.parent.mkdir(parents=True,exist_ok=True)
                strip=Image.new("RGBA",(512*len(frames),512))
                for i,frame in enumerate(frames):strip.paste(frame,(512*i,0))
                strip.save(target,optimize=True)
                with Image.open(target) as check:assert check.size==(512*len(frames),512)
                suffix="strip";resource={"file":path,"format":"sprite-strip","mime":"image/png","frameCount":len(frames),"frameMs":e["ms"],"playbackMode":"once" if action=="attack" else "loop"};uses=["combat","capture","editor"]
            aid=f"pack:capture:creature-{slug}-{action}-{side}-{suffix}-v1"
            if aid in by_id:raise ValueError("Existing asset ID, refusing overwrite: "+aid)
            label="Vipfer" if slug=="vipfer" else "Krakenor"
            asset={"id":aid,"label":f"{label} — {e['action']} {view.upper()}","assetType":"sprite","mediaType":"image","category":"creature","tags":["capture","creature",slug,action,"animated",side,"author-upload"],"source":{"scope":"pack","packId":"capture","author":"GenSRPG / archive auteur 2026-12-13","license":"project-internal"},"resource":resource,"compatibility":{"uses":uses}}
            catalog["assets"].append(asset);by_id[aid]=asset
            manifest.setdefault(slug,[]).append({**e,"archive":spec["archive"],"archiveBlob":spec["sha"],"view":view,"canvas":[width,height],"assetId":aid,"runtime":resource,"runtimeGitBlob":blob(target.read_bytes()),"firstFrameAlphaHeight":frames[0].getchannel("A").getbbox()[3]-frames[0].getchannel("A").getbbox()[1]})
            print("PASS",e["file"],aid)
assert sum(map(len,manifest.values()))==16
for slug,entries in manifest.items():save_json(LIB/f"capture/creatures/{slug}/animations/author-20261213.manifest.json",{"schema":"animation-author-source-v1","entries":entries})
catalog["counts"]["assets"] = len(catalog["assets"])
for key,kind in [("icons","icon"),("sprites","sprite"),("fx","fx"),("portraits","portrait"),("backgrounds","background")]:
    catalog["counts"][key] = sum(a["assetType"] == kind for a in catalog["assets"])
save_json(CAT,catalog)
