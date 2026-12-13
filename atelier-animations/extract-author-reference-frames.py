import argparse, hashlib, io, json, zipfile
from pathlib import Path
from PIL import Image
ROOT=Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser();p.add_argument("style",choices=["serpent","cephalopode"]);p.add_argument("creature",choices=["vipfer","pieuvre"]);p.add_argument("--output",type=Path);args=p.parse_args()
manifest=json.loads((ROOT/"atelier-animations/styles"/args.style/"references"/args.creature/"manifest.json").read_text())
def blob(data):return hashlib.sha1(f"blob {len(data)}\0".encode()+data).hexdigest()
if args.output:
    assert not args.output.exists() or not any(args.output.iterdir()),"Output must be empty"
    args.output.mkdir(parents=True,exist_ok=True)
assert len(manifest["sources"])==8
for e in manifest["sources"]:
    raw=(ROOT/e["archive"]).read_bytes();assert blob(raw)==e["archiveBlob"]
    with zipfile.ZipFile(io.BytesIO(raw)) as z:
        assert z.testzip() is None
        data=z.read(e["file"]);assert blob(data)==e["gitBlob"]
    target=args.output/Path(e["file"]).stem if args.output else None
    if target:target.mkdir();(target/e["file"]).write_bytes(data)
    with Image.open(io.BytesIO(data)) as im:
        assert list(im.size)==e["canvas"] and im.n_frames==e["frameCount"]
        for i in range(im.n_frames):
            im.seek(i);im.load();assert im.info["duration"]==e["frameMs"]
            rgba=im.convert("RGBA");alpha=rgba.getchannel("A");assert alpha.getbbox() and alpha.getextrema()[0]==0
            if target:rgba.save(target/f"{i:02d}.png")
    if target:(target/"frames.json").write_text(json.dumps(e,indent=2)+"\n")
    print("PASS",e["file"],e["frameCount"],e["frameMs"])
