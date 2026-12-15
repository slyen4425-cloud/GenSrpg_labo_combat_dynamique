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
