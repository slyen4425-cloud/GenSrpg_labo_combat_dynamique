// The standing model and the animated idle are two different drawings: the
// idle usually keeps a wider transparent margin, which its authored size
// compensates. The standing model must therefore be sized from the VISIBLE
// body of both pictures, never by copying the idle scale as is.

const ALPHA_FLOOR = 24;

/** Visible body inside the square creature frame (object-fit: contain).
 * size = geometric mean of the box sides, footX/footY = bottom centre,
 * all in fractions of the square, measured from its centre. */
export function visibleBodyInSquareV1(rgba, width, height) {
  let left = width, right = -1, top = height, bottom = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (rgba[(y * width + x) * 4 + 3] <= ALPHA_FLOOR) continue;
      if (x < left) left = x;
      if (x > right) right = x;
      if (y < top) top = y;
      bottom = y;
    }
  }
  if (right < 0) return null;
  const side = Math.max(width, height);
  return Object.freeze({
    size: Math.sqrt((right - left + 1) * (bottom - top + 1)) / side,
    footX: ((left + right + 1) / 2 - width / 2) / side,
    footY: (bottom + 1 - height / 2) / side
  });
}

/** Scale and shift (percent of the frame) that put the standing model exactly
 * where the idle body is, at the same visible size and on the same ground. */
export function matchRestPoseToIdleV1(idle, idleBody, modelBody) {
  const idleScale = Number(idle?.displayScale) > 0 ? Number(idle.displayScale) : 1;
  const offsetX = Number(idle?.offsetX) || 0, offsetY = Number(idle?.offsetY) || 0;
  if (!idleBody || !modelBody) return null;
  const displayScale = idleScale * (idleBody.size / modelBody.size);
  return Object.freeze({
    displayScale, offsetX, offsetY,
    shiftXPct: 100 * (idleScale * idleBody.footX - displayScale * modelBody.footX),
    shiftYPct: 100 * (idleScale * idleBody.footY - displayScale * modelBody.footY)
  });
}

/** First frame of an image, strip or animated picture, or null when the
 * browser cannot read it. */
export function measureCreatureBodyV1(documentRef, url, frameCount = 1) {
  return new Promise(resolve => {
    const source = documentRef.createElement("img");
    source.crossOrigin = "anonymous";
    let done = false;
    const read = () => {
      if (done) return;
      done = true;
      try {
        const count = Math.max(1, Math.floor(Number(frameCount) || 1));
        const frameWidth = Math.floor(source.naturalWidth / count), frameHeight = source.naturalHeight;
        const ratio = Math.min(1, 256 / Math.max(frameWidth, frameHeight));
        const canvas = documentRef.createElement("canvas");
        canvas.width = Math.max(1, Math.round(frameWidth * ratio));
        canvas.height = Math.max(1, Math.round(frameHeight * ratio));
        const context = canvas.getContext("2d", { willReadFrequently: true });
        context.drawImage(source, 0, 0, frameWidth, frameHeight, 0, 0, canvas.width, canvas.height);
        resolve(visibleBodyInSquareV1(
          context.getImageData(0, 0, canvas.width, canvas.height).data, canvas.width, canvas.height));
      } catch { resolve(null); }
    };
    source.onload = read;
    source.onerror = () => { done = true; resolve(null); };
    source.src = url;
    if (source.complete && source.naturalWidth > 0) read();
  });
}
