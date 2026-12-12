"""Materialize Carglasse's reviewed WebPs into the one canonical visual catalog."""
import hashlib, io, json, sys, zipfile
from pathlib import Path
from PIL import Image

root=Path(__file__).resolve().parents[1]
src=Path(sys.argv[1]).resolve()
manifest=json.loads((src/"atelier-animations/styles/tortue/references/carglasse/manifest.json").read_text())
def blob(b):
    return hashlib.sha1(f"blob {len(b)}\0".encode()+b).hexdigest()
raw=(src/manifest["archive"]["path"]).read_bytes()
assert blob(raw)==manifest["archive"]["gitBlob"]=="6fef67fd466cf87c4548a00e8cfbe93737d9ccd5"
assert len(manifest["sources"])==8
catalog_path=root/"data/assets/catalog/global-visual-assets.v1.json"
catalog=json.loads(catalog_path.read_text())
prior=list(catalog["assets"])
records=[]
with zipfile.ZipFile(io.BytesIO(raw)) as z:
    assert {s["file"] for s in manifest["sources"]}=={n for n in z.namelist() if n.endswith(".webp")}
    for spec in manifest["sources"]:
        original=z.read(spec["file"])
        assert blob(original)==spec["gitBlob"]
        side={"face":"opponent","dos":"player"}[spec["view"]]
        action={"attaque":"attack","mouvement":"movement","idle":"idle","ko":"ko"}[spec["action"]]
        ko=action=="ko"
        suffix="webp" if ko else "strip"
        asset_id=f"pack:capture:creature-carglasse-{action}-{side}-{suffix}-v1"
        rel=f"capture/creatures/carglasse/animations/{action}/{side}/carglasse-{action}-{side}."+("webp" if ko else "png")
        dest=root/"assets/library"/rel
        assert not dest.exists() and not any(a["id"]==asset_id for a in catalog["assets"])
        dest.parent.mkdir(parents=True,exist_ok=True)
        durations=[]
        frames=[]
        with Image.open(io.BytesIO(original)) as im:
            assert im.format=="WEBP" and list(im.size)==spec["canvas"] and im.n_frames==spec["frameCount"]
            for i in range(im.n_frames):
                im.seek(i)
                rgba=im.convert("RGBA")
                rgba.load()
                assert rgba.getchannel("A").getbbox() and rgba.getchannel("A").getextrema()[0]==0
                durations.append(im.info["duration"])
                frames.append(rgba)
        assert sum(durations)==spec["totalDurationMs"]
        assert all(t>0 for t in durations)
        if ko:
            dest.write_bytes(original)
            resource={"file":rel,"format":"animated-image","mime":"image/webp","frameCount":1}
        else:
            cell=384
            # One proportional transform per sequence. No per-frame recentering.
            w,h=frames[0].size
            factor=min(cell/w,cell/h)
            size=(round(w*factor),round(h*factor))
            canvas=Image.new("RGBA",(cell*len(frames),cell))
            for i,frame in enumerate(frames):
                scaled=frame.resize(size,Image.Resampling.LANCZOS)
                canvas.paste(scaled,(i*cell+(cell-size[0])//2,(cell-size[1])//2))
            canvas.save(dest,optimize=True)
            with Image.open(dest) as check:
                assert check.mode=="RGBA" and check.size==(cell*len(frames),cell)
                for i in range(len(frames)):
                    assert check.crop((i*cell,0,(i+1)*cell,cell)).getchannel("A").getbbox()
            resource={"file":rel,"format":"sprite-strip","mime":"image/png","frameCount":len(frames),"frameMs":round(sum(durations)/len(durations)),"playbackMode":"once" if action=="attack" else "loop"}
        catalog["assets"].append({
            "id":asset_id,"label":f"Carglasse — {spec['action']} {spec['view'].upper()}",
            "assetType":"sprite","mediaType":"image","category":"creature",
            "tags":["capture","creature","carglasse",action,"animated",side,"author-upload","ice"],
            "source":{"scope":"pack","packId":"capture","author":"GenSRPG / archive auteur Carglasse validée","license":"project-internal"},
            "resource":resource,"compatibility":{"uses":["editor"] if ko else ["combat","capture","editor"]}
        })
        records.append({"id":asset_id,"file":rel,"gitBlob":blob(dest.read_bytes()),"sourceGitBlob":spec["gitBlob"],"frameCount":len(frames),"durationsMs":durations,"runtime":not ko})
        print("PASS",asset_id,len(frames),dest.stat().st_size)
assert catalog["assets"][:len(prior)]==prior and len(records)==8
catalog["counts"]["assets"]+=len(records)
catalog["counts"]["sprites"]+=len(records)
assert len(catalog["assets"])==catalog["counts"]["assets"]
assert len({a["id"] for a in catalog["assets"]})==len(catalog["assets"])
catalog_path.write_text(json.dumps(catalog,ensure_ascii=False,indent=2)+"\n")
(root/"assets/library/capture/creatures/carglasse/animations/runtime.manifest.json").write_text(json.dumps({"schema":"carglasse-runtime-animations-v1","source":manifest["archive"],"animations":records},indent=2)+"\n")
