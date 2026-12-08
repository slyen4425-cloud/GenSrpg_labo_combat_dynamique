#!/usr/bin/env python3
"""Materialise only the approved quadrupede reference ZIP, preserving original bytes."""
from pathlib import Path
import hashlib, json, zipfile, io, sys
from PIL import Image, ImageChops, ImageOps

root = Path("atelier-animations/styles/quadrupede")
archive = root / "GensRPG_reference_quadrupede_mouton (1).zip"
target = root / "references/mouton"
counts = dict(N=5, NE=5, E=5, SE=5, S=5, SO=5, O=5, NO=5)
mirrors = dict(O="E", SO="SE")
def check(condition, message):
    if not condition:
        raise ValueError(message)
def visible_equal(a, b):
    a, b = a.convert("RGBA"), b.convert("RGBA")
    if a.size != b.size or ImageChops.difference(a.getchannel("A"),b.getchannel("A")).getbbox():
        return False
    bg=Image.new("RGBA",a.size,"black")
    return ImageChops.difference(Image.alpha_composite(bg,a).convert("RGB"),Image.alpha_composite(bg,b).convert("RGB")).getbbox() is None

check(hashlib.sha256(archive.read_bytes()).hexdigest()=="52a4138a5c1cba9a42e228661be2f6ed7fcc8dedcc4cec95e7ab01b5b372fc8d", "Wrong author ZIP")
with zipfile.ZipFile(archive) as z:
    prefix = "quadrupede/references/mouton/"
    names = {f"{d}/{i:02}.png" for d,n in counts.items() for i in range(1,n+1)}
    names |= {f"{d}/{k}.webp" for d in counts for k in ("atlas","preview")}
    names |= {"manifest.json","planche_controle.png"}
    check(len(z.namelist()) == 60 and len(set(z.namelist())) == 60, "Unexpected ZIP entry count")
    check(set(z.namelist()) == {prefix+n for n in names} | {"quadrupede/README.md",prefix+"README.md"}, "Unexpected ZIP members")
    manifest = json.loads(z.read(prefix+"manifest.json"))
    check(manifest["artisticApproval"] == "2026-12-07" and manifest["totalFrames"] == 40 and manifest["frameMs"] == 125, "Wrong approved source")
    hashes = {a["file"]:a["sha256"] for a in manifest["assets"]}
    check(set(hashes) == names-{"manifest.json","planche_controle.png"}, "Manifest inventory mismatch")
    images={}
    for d,n in counts.items():
        check(manifest["directions"][d]["count"] == n, "Count "+d)
        frames=[]
        for i in range(1,n+1):
            name=f"{d}/{i:02}.png"
            im=Image.open(io.BytesIO(z.read(prefix+name)))
            check(im.mode=="RGBA" and im.size==(512,512),name)
            bbox=im.getchannel("A").getbbox()
            check(bbox and min(bbox[0],bbox[1],512-bbox[2],512-bbox[3])>=42,"Margin "+name)
            frames.append(im.copy())
        images[d]=frames
        atlas=Image.open(io.BytesIO(z.read(prefix+d+"/atlas.webp")))
        preview=Image.open(io.BytesIO(z.read(prefix+d+"/preview.webp")))
        check(atlas.size==(512*n,512) and preview.size==(512,512) and preview.n_frames==n and preview.info["loop"]==0, "Atlas/preview "+d)
        for i,frame in enumerate(frames):
            preview.seek(i)
            check(visible_equal(atlas.crop((512*i,0,512*(i+1),512)),frame), "Atlas pixels "+d)
            check(visible_equal(preview,frame), "Preview pixels "+d)
    for d,source in mirrors.items():
        for a,b in zip(images[d],images[source]):
            check(visible_equal(a,ImageOps.mirror(b)),"Mirror "+d)
    for name in sorted(names):
        data=z.read(prefix+name)
        if name in hashes:
            check(hashlib.sha256(data).hexdigest()==hashes[name],"SHA "+name)
        path=target/name
        path.parent.mkdir(parents=True,exist_ok=True)
        if path.exists():
            check(path.read_bytes()==data,"Refusing to overwrite "+name)
        else:
            check('--verify-only' not in sys.argv,'Missing committed file '+name)
            path.write_bytes(data)
print("PASS: 40 transparent PNG, 8 exact visible atlases, 8 previews, 2 mirror directions, source hashes and 42px margins.")
