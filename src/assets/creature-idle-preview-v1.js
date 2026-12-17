// Shared visual selection: same camera-side fallback for combat and previews.
export function creatureIdleAssetIdForViewV1(idle, view) {
  if (!idle || !["gif", "both"].includes(idle.mode)) return null;
  const [preferred, alternate] = view === "player"
    ? [idle.backAssetId, idle.frontAssetId]
    : [idle.frontAssetId, idle.backAssetId];
  return preferred || alternate || null;
}

// A plain image element can play native animation, never a horizontal atlas.
// Strips are played by the already-existing combat appearance owner.
export function isNativeCreatureIdlePreviewV1(asset) {
  const r = asset?.resource;
  return Boolean(asset?.mediaType === "image" && r &&
    Number(r.frameCount ?? 1) === 1 &&
    (r.mime === "image/gif" ||
      (r.mime === "image/webp" && r.format === "animated-image")));
}

/** A strip is sampled into a frame-sized CPU canvas, never painted as a huge
 * CSS texture. Both the appearance editor and combat use this exact clock. */
export function playCreatureIdleStripV1(canvas, source, resource) {
  const count = Math.floor(Number(resource.frameCount));
  const width = source.naturalWidth / count, height = source.naturalHeight;
  if (!Number.isInteger(count) || count < 2 || !Number.isInteger(width) || width < 1 || height < 1)
    throw new Error("Invalid idle strip geometry");
  const ctx = canvas.getContext("2d", {willReadFrequently:true});
  if (!ctx) throw new Error("Idle canvas unavailable");
  canvas.width = width;
  canvas.height = height;
  const win = canvas.ownerDocument.defaultView;
  const frameMs = (Number(resource.frameMs) > 0 ? Number(resource.frameMs) : 100) /
    Math.max(0.25, Math.min(4, Number(resource.frameSpeedMultiplier) || 1));
  let start = null, previous = -1, request = null, stopped = false;
  function paint(index) {
    if (previous === index) return;
    ctx.globalCompositeOperation = "copy";
    ctx.drawImage(source, index * width, 0, width, height, 0, 0, width, height);
    previous = index;
  }
  function tick(now) {
    if (stopped || !canvas.isConnected) return;
    if (start === null) start = now;
    const frame=Math.floor((now-start)/frameMs);
    const hold=resource.holdLast===true;
    paint(hold?Math.min(frame,count-1):frame%count);
    if(!hold || frame<count-1)request = win.requestAnimationFrame(tick);
  }
  paint(0);
  request = win.requestAnimationFrame(tick);
  return Object.freeze({cancel() {
    stopped = true;
    if (request !== null) win.cancelAnimationFrame(request);
  }});
}
