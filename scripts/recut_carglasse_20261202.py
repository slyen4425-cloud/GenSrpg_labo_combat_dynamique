"""Recut original Carglasse artwork; no drawing or runtime changes."""
import hashlib, io, json, sys, zipfile
from pathlib import Path
from PIL import Image, ImageDraw

root = Path("assets/library/capture/creatures/carglasse")
archive = Path(sys.argv[1])
digest = lambda b: hashlib.sha256(b).hexdigest()
assert digest(archive.read_bytes()) == "7bffffffd5f98330c5f1d1ec0a48618fac1989dfe0f46d518f34a5af56767d66"
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None
    sheet_bytes = z.read("source_planche/carglasse_face_dos_icone_validee.png")
sheet = Image.open(io.BytesIO(sheet_bytes)).convert("RGBA")
assert sheet.size == (2172, 724)
# Boundaries in the actual 2172x724 original, not equal thirds.
# Transparent gaps between face/back and back/icon.
cuts = {"face": (0,0,827,724), "dos": (827,0,1635,724), "icone": (1635,0,2172,724)}
for x in (827,1635):
    gap = sheet.getchannel("A").crop((x-2,0,x+2,724))
    assert gap.getextrema()[1] <= 16, (x, gap.getextrema())
parts = {}
for role, box in cuts.items():
    part = sheet.crop(box)
    bounds = part.getchannel("A").getbbox()
    assert bounds is not None
    parts[role] = part.crop(bounds)
scale = 416 / max(max(parts[k].size) for k in ("face","dos"))
meta_path = root / "carglasse.meta.json"
meta = json.loads(meta_path.read_text())
meta["recut20261202"] = {"sourceSheetSha256":digest(sheet_bytes),"sourceSheetSize":list(sheet.size),"cuts":{k:list(v) for k,v in cuts.items()},"originalRuntimeVerification":meta["verification"],"method":"Recrop original approved artwork using unequal widths; same scale for both combat views; no redraw."}
# Deep copy to keep historical verification separate.
meta["verification"] = json.loads(json.dumps(meta["verification"]))
preview = Image.new("RGB",(1536,550),(239,240,242))
draw = ImageDraw.Draw(preview)
for i,(role,part) in enumerate(parts.items()):
    factor = 416 / max(part.size) if role == "icone" else scale
    resized = part.resize(tuple(round(n*factor) for n in part.size),Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA",(512,512))
    xy = ((512-resized.width)//2, (512-resized.height)//2 if role=="icone" else 464-resized.height)
    canvas.alpha_composite(resized,xy)
    bbox = canvas.getchannel("A").getbbox()
    assert canvas.mode=="RGBA" and min(bbox[0],bbox[1],512-bbox[2],512-bbox[3])>=48
    output = root / "runtime" / f"carglasse_{role}.png"
    canvas.save(output,optimize=True)
    check = Image.open(output)
    assert check.size==(512,512) and check.mode=="RGBA"
    assert check.getchannel("A").getextrema()==(0,255)
    meta["verification"][role].update(runtimeAlphaBox=list(bbox),runtimeSha256=digest(output.read_bytes()),runtimeDerivativeForMargin42=True)
    meta["recut20261202"][role]={"sourceCropSize":list(part.size),"runtimeAlphaBox":list(bbox),"runtimeSha256":digest(output.read_bytes())}
    preview.paste(canvas,(512*i,20),canvas)
    draw.text((512*i+16,535),role,fill=(10,20,30))
    print(role,part.size,bbox,meta["verification"][role]["runtimeSha256"])
meta_path.write_text(json.dumps(meta,ensure_ascii=False,indent=2)+"\n")
preview.save(root/"previews/carglasse_face_dos_icone.png")
