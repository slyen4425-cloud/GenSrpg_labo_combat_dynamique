#!/usr/bin/env python3
"""Verify author ZIP and optionally extract exact GIFs and decoded PNG reference frames."""
import argparse, hashlib, io, json, zipfile
from pathlib import Path
from PIL import Image
HERE = Path(__file__).resolve().parent
REPO = next(p for p in HERE.parents if (p / ".git").exists())
def git_blob(data):
    return hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest()
def run(output=None):
    info = json.loads((HERE / "manifest.json").read_text())
    raw = (REPO / info["archive"]["path"]).read_bytes()
    assert git_blob(raw) == info["archive"]["gitBlob"]
    if output is not None:
        if output.exists() and any(output.iterdir()):
            raise ValueError("Output must be empty")
        output.mkdir(parents=True, exist_ok=True)
    total = 0
    with zipfile.ZipFile(io.BytesIO(raw)) as z:
        assert len(z.namelist()) == len(set(z.namelist())) == 8
        assert set(z.namelist()) == {s["file"] for s in info["sources"]}
        assert z.testzip() is None
        for spec in info["sources"]:
            name = spec["file"]
            assert Path(name).name == name
            archived = z.read(name)
            replacement = spec.get("replacement")
            if replacement is not None:
                assert git_blob(archived) == replacement["archivedGitBlob"]
                assert Path(replacement["path"]).name == replacement["path"] == name
                data = (REPO / replacement["path"]).read_bytes()
            else:
                data = archived
            assert git_blob(data) == spec["gitBlob"]
            target = output / Path(name).stem if output is not None else None
            if target is not None:
                target.mkdir()
                (target / name).write_bytes(data)
            durations = []
            with Image.open(io.BytesIO(data)) as im:
                assert im.format == "GIF" and im.size == tuple(spec["canvas"])
                assert im.n_frames == spec["frameCount"]
                for i in range(im.n_frames):
                    im.seek(i)
                    rgba = im.convert("RGBA")
                    alpha = rgba.getchannel("A")
                    assert alpha.getbbox() and alpha.getextrema()[0] == 0, (name, i)
                    duration = im.info["duration"]
                    assert duration > 0
                    durations.append(duration)
                    if target is not None:
                        rgba.save(target / f"{i:02d}.png")
            assert sum(durations) == spec["totalDurationMs"], name
            if target is not None:
                (target / "frames.json").write_text(json.dumps({**spec, "durationsMs": durations}, indent=2) + "\n")
            total += len(durations)
            print("PASS", name, len(durations), sum(durations))
    assert total == 195
if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--output", type=Path)
    run(p.parse_args().output)
