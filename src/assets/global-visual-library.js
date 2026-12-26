const REPOSITORY = "slyen4425-cloud/GenSrpg_labo_combat_dynamique";
const BRANCH = "global-assets";
// Cache revision for the one canonical global-assets catalog and its image URLs.
// Delivery must wait until the authoritative branch has propagated; the REAL
// browser test now checks its metadata rather than inventing directional assets.
const REVISION = "2026-12-26-v84-rework-v3";

export const GLOBAL_VISUAL_LIBRARY = Object.freeze({
  repository: REPOSITORY,
  branch: BRANCH,
  revision: REVISION,
  baseUrl:
    `https://raw.githubusercontent.com/${REPOSITORY}/${BRANCH}/assets/library/`,
  catalogUrl:
    `https://raw.githubusercontent.com/${REPOSITORY}/${BRANCH}/data/assets/catalog/global-visual-assets.v1.json?v=${REVISION}`
});

export function globalVisualAssetUrl(relativePath) {
  if (typeof relativePath !== "string" || relativePath.trim() === "") {
    throw new TypeError("relativePath must be a non-empty string");
  }
  // A Release-backed file is physically staged exactly once by the canonical
  // Pages publisher; the catalogue still owns its stable ID and logical path.
  // Never try raw Git for these new media (no binaries committed there).
  if (/^capture\/creatures\/(?:(?:carglasse|ephemus|feralune|guepe-cybernetique|renard-lunaire|pieuvre|loup-volcanique|lupacier|raiiven|vipfer)\/release-v10|(?:veldra|braisombre|golem-moussu)\/release-v2|voltige\/release-v3|cheval-de-feu\/release-v8|manteor\/release-v1|(?:ailevent|heriplante|maraileron|chat-mystique|cheval-de-feu|venombre|pourpre)\/release-v9|(?:gravok|fonderak|astrolithe|ephemus|gemmor|gorice|lumilo|scarabacier|selachombre|sylvorne|veuve-jaune|heriplante|pourpre)\/release-v1)\//.test(relativePath)) {
    if (!/^capture\/creatures\/(?:(?:carglasse|ephemus|feralune|guepe-cybernetique|renard-lunaire|pieuvre|loup-volcanique|lupacier|raiiven|vipfer)\/release-v10|(?:veldra|braisombre|golem-moussu)\/release-v2|voltige\/release-v3|cheval-de-feu\/release-v8|manteor\/release-v1|(?:ailevent|heriplante|maraileron|chat-mystique|cheval-de-feu|venombre|pourpre)\/release-v9|(?:gravok|fonderak|astrolithe|ephemus|gemmor|gorice|lumilo|scarabacier|selachombre|sylvorne|veuve-jaune|heriplante|pourpre)\/release-v1)\/[a-z0-9.-]+$/.test(relativePath))
      throw new TypeError("Invalid creature release media path");
    return new URL(relativePath,"https://slyen4425-cloud.github.io/gensrpg-media/assets/library/").href;
  }
  const url = new URL(relativePath, GLOBAL_VISUAL_LIBRARY.baseUrl);
  url.searchParams.set("v", GLOBAL_VISUAL_LIBRARY.revision);
  return url.href;
}
