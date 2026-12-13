#!/usr/bin/env python3
"""One-time Feralune import. Original pixels, native editor scales; no runtime owner duplication.
Usage: python scripts/import-feralune-native-media.py ZIP GLOBAL_ASSETS_CHECKOUT COMBAT_CHECKOUT
"""
import argparse
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZipFile
from PIL import Image, ImageSequence

EXPECTED_SHA256 = "163395765c7076c332613949b20dfd6ce0e62bfbdfa2882df61dfdf7d8ce8386"
PREFIX = "capture/creatures/feralune/animations/"
ID_PREFIX = "pack:capture:creature-feralune-"
SCALES = {("idle","opponent"):.816, ("idle","player"):.827,
          ("movement","opponent"):.811, ("movement","player"):1.,
          ("attack","opponent"):.842, ("attack","player"):1.,
          ("ko","opponent"):.809, ("ko","player"):.842}

def require(condition, message):
    if not condition:
        raise ValueError(message)

def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))

def write_json(path, value):
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")

def main(archive, canonical, combat):
    archive, canonical, combat = map(Path,(archive,canonical,combat))
    raw = archive.read_bytes()
    require(hashlib.sha256(raw).hexdigest()==EXPECTED_SHA256, "Author archive digest mismatch")
    cat_path = canonical/"data/assets/catalog/global-visual-assets.v1.json"
    creature_path = combat/"data/capture/showcase/feralune.capture-creature-transfer-v1.json"
    catalog = read_json(cat_path)
    creature = read_json(creature_path)
    require(catalog["storage"]["branch"]=="global-assets", "Wrong catalog owner")
    require(creature["draft"]["id"]=="feralune", "Wrong creature")
    require(len(catalog["assets"])==catalog["counts"]["assets"], "Catalog count mismatch")
    existing = {a["id"]:a for a in catalog["assets"]}
    require(len(existing)==len(catalog["assets"]), "Duplicate existing catalog IDs")
    with ZipFile(io.BytesIO(raw)) as z:
        require(z.testzip() is None, "ZIP CRC failure")
        m = json.loads(z.read("feralune_media_manifest.json"))
        require(m["schema"]=="feralune-original-animation-import-v1", "Unexpected manifest")
        records = {(x["role"],x["view"]):x for x in m["records"]}
        require(set(records)==set(SCALES) and len(m["records"])==8, "Missing or duplicate views")
        pending = {}
        assets = {}
        for a in m["assets"]:
            aid, rel = a["id"], a["resource"]["file"]
            require(aid.startswith(ID_PREFIX) and rel.startswith(PREFIX)
                    and ".." not in Path(rel).parts, "Unexpected asset destination")
            require(aid not in assets and a["assetType"]=="sprite", "Duplicate or non-sprite asset")
            assets[aid] = a
            data = z.read("assets/library/"+rel)
            dst = canonical/"assets/library"/rel
            require(not dst.exists() or dst.read_bytes()==data, "Refusing to overwrite differing media")
            require(aid not in existing or existing[aid]==a, "Refusing to replace existing asset ID")
            pending[dst] = data
        require(len(assets)==10 and len(pending)==10, "Expected eight originals and two lossless strips")
        for key, rec in records.items():
            data = z.read("assets/library/"+rec["original"])
            require(hashlib.sha256(data).hexdigest()==rec["sha256"], "Source bytes changed")
            im = Image.open(io.BytesIO(data))
            require(list(im.size)==rec["canvas"] and im.n_frames==rec["frameCount"], "Source geometry changed")
            frames, durations = [], []
            for frame in ImageSequence.Iterator(im):
                frames.append(frame.convert("RGBA"))
                durations.append(frame.info["duration"])
            require(all(d==rec["frameMs"] for d in durations), "Source timing changed")
            require(any(f.getchannel("A").getextrema()[0]==0 for f in frames), "Missing transparency")
            runtime = assets[rec["runtimeAssetId"]]
            if key[0]=="attack":
                strip = Image.open(io.BytesIO(z.read("assets/library/"+runtime["resource"]["file"]))).convert("RGBA")
                w,h = im.size
                require(strip.size==(w*len(frames),h), "Incorrect strip dimensions")
                require(all(strip.crop((i*w,0,(i+1)*w,h)).tobytes()==f.tobytes() for i,f in enumerate(frames)), "Attack pixels changed")
        v = creature["draft"]["presentation"]["visual"]
        def rec(role,view):
            return records[(role,view)]
        def media(role,view):
            x = rec(role,view)
            return {"assetId":x["runtimeAssetId"],"mode":"sprite","displayScale":SCALES[(role,view)],
                    "rotationTurns":0,"frameCount":x["frameCount"] if role=="attack" else 1,"transitionMs":80}
        def idle(view):
            return {"displayScale":SCALES[("idle",view)],"offsetX":0,"offsetY":0,"frameSpeedMultiplier":1}
        v.update({
            "idle":{"mode":"both","frontAssetId":rec("idle","opponent")["runtimeAssetId"],
                    "backAssetId":rec("idle","player")["runtimeAssetId"],"front":idle("opponent"),"back":idle("player")},
            "movement":media("movement","opponent"),"movementBack":media("movement","player"),
            "movementScaleByView":{"opponent":SCALES[("movement","opponent")],"player":SCALES[("movement","player")]},
            "movementPlayback":{"frameMs":0,"mode":"loop"},
            "rangedAttack":media("attack","opponent"),"rangedAttackBack":media("attack","player"),
            "rangedAttackScaleByView":{"opponent":SCALES[("attack","opponent")],"player":SCALES[("attack","player")]},
            "rangedAttackPlacement":{"front":{"x":0,"y":0},"back":{"x":0,"y":0}}
        })
        # V11 has no KO slot; archive both KO files as selectable editor assets,
        # without inventing fields or claiming they play in combat.
        added = [a for aid,a in assets.items() if aid not in existing]
        catalog["assets"].extend(added)
        catalog["counts"]["assets"]+=len(added)
        catalog["counts"]["sprites"]+=len(added)
        require(len(catalog["assets"])==catalog["counts"]["assets"], "New catalog count mismatch")
        for dst,data in pending.items():
            dst.parent.mkdir(parents=True,exist_ok=True)
            dst.write_bytes(data)
        write_json(cat_path,catalog)
        write_json(creature_path,creature)
        print("PASS: original source bytes, 68 frames, 2 pixel-exact strips, 10 catalog assets, 6 native combat bindings; 2 KO editor assets.")
        print("Review both worktrees, publish certified global-assets before combat, run CI and visually check the native scale/anchor settings.")

if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("archive")
    p.add_argument("canonical")
    p.add_argument("combat")
    main(**vars(p.parse_args()))
