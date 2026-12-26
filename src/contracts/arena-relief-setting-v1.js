// Réglage d'univers « arènes de combat en relief ». Désactivé par défaut : seul
// le choix « activé » est enregistré, les univers existants ne changent pas.
export const arenaReliefKeyV1 = universeId =>
  "gensrpg.combat.universe-arena-relief.v1:" + (universeId ?? "monster-invoc");

// Le stockage de l'appareil est pris ici, pour que les pages d'édition n'y touchent pas.
export function readArenaReliefV1(universeId, storage = globalThis.localStorage) {
  try { return storage?.getItem(arenaReliefKeyV1(universeId)) === "on"; } catch { return false; }
}

export function writeArenaReliefV1(universeId, enabled, storage = globalThis.localStorage) {
  if (enabled === true) storage.setItem(arenaReliefKeyV1(universeId), "on");
  else storage.removeItem(arenaReliefKeyV1(universeId));
  return enabled === true;
}
