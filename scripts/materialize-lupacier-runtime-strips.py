import hashlib, json
from pathlib import Path
from PIL import Image, ImageSequence

root=Path("assets/library")
folder=root/"capture/creatures/lupacier/animations"
manifest=json.loads((folder/"source.manifest.json").read_text())
catpath=Path("data/assets/catalog/global-visual-assets.v1.json")
cat=json.loads(catpath.read_text())
meta_path=folder.parent/"lupacier.meta.json"
meta=json.loads(meta_path.read_text())
items=[]
for row in manifest["animations"]:
    event,view=row["event"],row["view"]
    if event not in ("attack","movement","ko"): continue
    source=root/row["file"]
    raw=source.read_bytes()
    assert hashlib.sha1(f"blob {len(raw)}\\0".replace("\\0","\0").encode()+raw).hexdigest()==row["sha"]
    with Image.open(source) as gif:
        assert gif.n_frames==row["frames"] and list(gif.size)==row["canvas"]
        frames=[im.convert("RGBA") for im in ImageSequence.Iterator(gif)]
    # Uniform square cells, preserve proportions, entire canvas, no frame selection.
    size=384
    strip=Image.new("RGBA",(size*len(frames),size))
    assert strip.width<16384
    for i,im in enumerate(frames):
        assert im.getchannel("A").getextrema()[0]<255, (source,i,"opaque input needs author review")
        im.thumbnail((size,size),Image.Resampling.LANCZOS)
        strip.paste(im,(size*i+(size-im.width)//2,(size-im.height)//2))
    rel=f"capture/creatures/lupacier/animations/{event}/{view}/lupacier-{event}-{view}-strip.webp"
    dst=root/rel
    assert not dst.exists()
    strip.save(dst,"WEBP",lossless=True,method=4)
    with Image.open(dst) as verify:
        assert verify.size==strip.size and verify.convert("RGBA").tobytes()==strip.tobytes()
    aid=f"pack:capture:creature-lupacier-{event}-{view}-strip-v1"
    assert not any(a["id"]==aid for a in cat["assets"])
    old=next(a for a in cat["assets"] if a["id"]==row["id"])
    ms=round(row["durationMs"]/row["frames"])
    asset={**old,"id":aid,"label":old["label"]+" — sprite runtime","resource":{"file":rel,"mime":"image/webp","format":"sprite-strip","frameCount":len(frames),"frameMs":ms,"playbackMode":"loop" if event=="movement" else "once"},"compatibility":{"uses":["editor"] if event=="ko" else ["combat","capture","editor"]}}
    cat["assets"].append(asset)
    meta.setdefault("assetIds",{})[event+view.capitalize()]=aid
    items.append({"id":aid,"file":rel,"sourceId":row["id"],"sourceGitBlob":row["sha"],"frames":len(frames),"frameMs":ms,"cell":[size,size],"sha256":hashlib.sha256(dst.read_bytes()).hexdigest()})
    print(aid,strip.size,flush=True)
assert len(items)==6
cat["counts"]["assets"]+=6
cat["counts"]["sprites"]+=6
assert len(cat["assets"])==cat["counts"]["assets"]
assert sum(a["assetType"]=="sprite" for a in cat["assets"])==cat["counts"]["sprites"]
catpath.write_text(json.dumps(cat,ensure_ascii=False,indent=2)+"\n")
meta["runtimeAnimationProvenance"]="animations/runtime.manifest.json"
meta_path.write_text(json.dumps(meta,ensure_ascii=False,indent=2)+"\n")
(folder/"runtime.manifest.json").write_text(json.dumps({"schema":"lupacier-runtime-strips-v1","note":"Uniform frame timing approximates GIF timing; original GIFs preserved. KO editor only until native binding exists.","animations":items},ensure_ascii=False,indent=2)+"\n")
