#!/usr/bin/env python3
"""Extract the actual deposited KO preview, without inventing frames."""
import argparse, hashlib, json
from pathlib import Path
from PIL import Image, ImageSequence

HERE = Path(__file__).resolve().parent
def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    meta = json.loads((HERE / "manifest.json").read_text())["sources"][0]
    source = HERE / meta["file"]
    raw = source.read_bytes()
    blob = hashlib.sha1(f"blob {len(raw)}\0".encode() + raw).hexdigest()
    if blob != meta["gitBlob"]:
        raise ValueError("Unexpected source blob")
    if args.output.exists() and any(args.output.iterdir()):
        raise ValueError("Output directory must be empty")
    args.output.mkdir(parents=True, exist_ok=True)
    with Image.open(source) as im:
        if im.size != tuple(meta["canvas"]) or im.n_frames != meta["frameCount"]:
            raise ValueError("Unexpected preview geometry")
        frames = []
        for i, frame in enumerate(ImageSequence.Iterator(im)):
            rgba = frame.convert("RGBA")
            duration = frame.info.get("duration", im.info.get("duration"))
            if duration != meta["durationsMs"][i] or not rgba.getchannel("A").getbbox():
                raise ValueError(f"Invalid frame {i}")
            frames.append(rgba.copy())
        for i, frame in enumerate(frames):
            frame.save(args.output / f"{i:02d}.png")
    (args.output / "frames.json").write_text(json.dumps({"source":meta["file"],"sourceBlob":blob,"frames":[{"file":f"{i:02d}.png","durationMs":d} for i,d in enumerate(meta["durationsMs"])]},indent=2)+"\n")
    print("PASS: 7 decoded KO frames")
if __name__ == "__main__":
    main()
