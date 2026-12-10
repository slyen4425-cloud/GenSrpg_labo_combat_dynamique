#!/usr/bin/env python3
"""Verify the approved source archive; optionally extract all eight WebP and RGBA frames."""
import argparse, hashlib, io, json, zipfile
from pathlib import Path
from PIL import Image
HERE = Path(__file__).resolve().parent
REPO = next(p for p in HERE.parents if (p/".git").exists())

def git_sha(raw):
    return hashlib.sha1(f"blob {len(raw)}\0".encode()+raw).hexdigest()

def run(output=None):
    info=json.loads((HERE/"manifest.json").read_text())
    raw=(REPO/info["archive"]["path"]).read_bytes()
    assert git_sha(raw)==info["archive"]["gitBlob"]
    assert len(info["sources"])==8
    seen=set()
    if output is not None:
        if output.exists() and any(output.iterdir()):
            raise ValueError("Output must be empty")
        output.mkdir(parents=True,exist_ok=True)
    with zipfile.ZipFile(io.BytesIO(raw)) as z:
        assert len(z.namelist())==len(set(z.namelist()))
        assert {n for n in z.namelist() if n.endswith(".webp")}=={s["file"] for s in info["sources"]}
        for spec in info["sources"]:
            name=spec["file"]
            assert name not in seen and Path(name).name==name
            seen.add(name)
            data=z.read(name)
            assert git_sha(data)==spec["gitBlob"],name
            durations=[]
            target=output/Path(name).stem if output is not None else None
            if target is not None:
                target.mkdir()
                (target/name).write_bytes(data)
            with Image.open(io.BytesIO(data)) as image:
                assert image.format=="WEBP" and image.size==tuple(spec["canvas"]),name
                assert image.n_frames==spec["frameCount"],name
                for i in range(image.n_frames):
                    image.seek(i)
                    rgba=image.convert("RGBA")
                    image.load()
                    duration=image.info["duration"]
                    alpha=rgba.getchannel("A")
                    assert alpha.getextrema()[0]==0 and alpha.getbbox() and duration>0,(name,i)
                    durations.append(duration)
                    if target is not None: rgba.save(target/f"{i:02d}.png")
            assert sum(durations)==spec["totalDurationMs"],name
            if target is not None:
                (target/"frames.json").write_text(json.dumps({**spec,"durationsMs":durations},indent=2)+"\n")
            print("PASS",name,len(durations),sum(durations))
if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("--output",type=Path)
    run(p.parse_args().output)
