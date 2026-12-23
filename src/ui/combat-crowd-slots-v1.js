import { combatPlacementForV1 } from "../contracts/combat-placements-v1.js";
// More than two fighters on one side (up to 7, as in old school side-view RPGs).
// The page template only carries two slots per side; each extra actor gets a
// clone of the last templated actor of its team (arena slot + HUD card), with
// every per-actor attribute renamed. Then each crowded side is laid out in two
// staggered columns. Sides with 1 or 2 fighters keep their authored layout.

export const COMBAT_CROWD_MAX_PER_SIDE_V1 = 7;

const ACTOR_ATTRIBUTES = Object.freeze([
  "data-demo-slot", "data-target-actor", "data-preview-actor-ui",
  "data-combat-hp", "data-combat-hp-value", "data-combat-status-icons",
  "data-combat-action", "data-combat-actor-charge"
]);

function renameActor(element, fromId, toId) {
  for (const node of [element, ...element.querySelectorAll("*")]) {
    for (const name of ACTOR_ATTRIBUTES) {
      if (node.getAttribute?.(name) === fromId) node.setAttribute(name, toId);
    }
    // A single extra icon per page: the clone never takes the ally icon role.
    node.removeAttribute?.("data-ally-creature-icon");
  }
  element.setAttribute("data-crowd-clone", toId);
  return element;
}

// Creates the missing DOM of every actor whose slot is absent. Returns the
// created actor ids (empty for the authored 1v1 / 2v2 pages).
export function ensureCombatCrowdSlotsV1({ root, teams, displayNameByActor = null }) {
  const created = [];
  for (const actorIds of teams) {
    if (actorIds.length > COMBAT_CROWD_MAX_PER_SIDE_V1) {
      throw new RangeError("Au plus " + COMBAT_CROWD_MAX_PER_SIDE_V1 + " combattants par camp");
    }
    let source = null;
    for (const actorId of actorIds) {
      if (root.querySelector(`[data-demo-slot="${actorId}"]`)) { source = actorId; continue; }
      if (source === null) throw new Error("Aucun emplacement modèle pour " + actorId);
      const previous = actorIds[actorIds.indexOf(actorId) - 1];
      for (const original of root.querySelectorAll(`[data-preview-actor-ui="${source}"]`)) {
        const isSlot = original.matches("[data-demo-slot]");
        // Keep the team order in the page: after the previous actor's element.
        const anchor = [...root.querySelectorAll(`[data-preview-actor-ui="${previous}"]`)]
          .find(node => node.matches("[data-demo-slot]") === isSlot) ?? original;
        const clone = renameActor(original.cloneNode(true), source, actorId);
        // A clone starts with its model's name: label it with its own fighter.
        const name = displayNameByActor?.[actorId];
        if (typeof name === "string" && name) {
          for (const title of clone.querySelectorAll("[data-demo-label], strong")) title.textContent = name;
        }
        anchor.after(clone);
      }
      created.push(actorId);
    }
  }
  return Object.freeze(created);
}

// Fighters standing on the arena floor, mirrored around the middle: two rows
// (three from 5 fighters), every fighter keeps its own horizontal place.
// Percentages of the arena; « top » is the centre of the fighter box.
export function combatCrowdFormationV1({ count, side }) {
  if (!Number.isInteger(count) || count < 1 || count > COMBAT_CROWD_MAX_PER_SIDE_V1) {
    throw new RangeError("Nombre de combattants invalide");
  }
  if (!["local", "enemy"].includes(side)) throw new RangeError("Camp invalide");
  const tops = count > 4 ? [57, 50.5, 44] : [56, 46];
  const rows = tops.length, columns = Math.ceil(count / rows);
  const width = count <= 2 ? 17 : count <= 4 ? 13 : 11;
  // The player's team stands on the left, enemies on the right; both camps stay
  // well apart and no fighter centre goes beyond 19 % / 81 % (HUD cards).
  const step = Math.min(12, 16 / Math.max(columns - 1 / rows, 1));
  return Object.freeze(Array.from({ length: count }, (_, index) => {
    const row = index % rows, column = Math.floor(index / rows);
    const fromMiddle = 15 + (column + row / rows) * step;
    return Object.freeze({
      left: Math.round((side === "local" ? 50 - fromMiddle : 50 + fromMiddle) * 10) / 10,
      top: tops[row],
      width,
      zIndex: 10 + (rows - row) * 5 + column
    });
  }));
}

export function applyCombatCrowdLayoutV1({ root, localActorIds, enemyActorIds }) {
  for (const [ids, side] of [[localActorIds, "local"], [enemyActorIds, "enemy"]]) {
    const crowded = ids.length > 2;
    const formation = crowded ? combatCrowdFormationV1({ count: ids.length, side }) : [];
    ids.forEach((actorId, index) => {
      const slot = root.querySelector(`[data-demo-slot="${actorId}"]`);
      if (!slot) return;
      if (!crowded) {
        slot.removeAttribute("data-crowd");
        return;
      }
      const place = formation[index];
      slot.setAttribute("data-crowd", side);
      slot.style.setProperty("--crowd-left", place.left + "%");
      slot.style.setProperty("--crowd-top", place.top + "%");
      slot.style.setProperty("--crowd-width", place.width + "%");
      slot.style.setProperty("--crowd-z", String(place.zIndex));
    });
  }
  // The arena knows when the player's side is crowded: the side view (ATB)
  // then moves the team to the right and narrows the ally cards (CSS only).
  const arena = root.querySelector?.("[data-combat-arena]");
  if (arena) {
    if (localActorIds.length > 2) arena.setAttribute("data-crowd-local", "true");
    else arena.removeAttribute("data-crowd-local");
  }
  // With more than two enemies, their life cards form a compact grid along the top.
  const enemyCrowded = enemyActorIds.length > 2;
  enemyActorIds.forEach((actorId, index) => {
    const card = root.querySelector(`button.squad-card[data-preview-actor-ui="${actorId}"]`);
    if (!card) return;
    if (!enemyCrowded) {
      card.removeAttribute("data-crowd-card");
      return;
    }
    card.setAttribute("data-crowd-card", "enemy");
    // Three columns on wide screens, two on phones (chosen in demo.css).
    card.style.setProperty("--crowd-card-col", String(index % 3));
    card.style.setProperty("--crowd-card-row", String(Math.floor(index / 3)));
    card.style.setProperty("--crowd-card-col2", String(index % 2));
    card.style.setProperty("--crowd-card-row2", String(Math.floor(index / 2)));
    card.style.setProperty("--crowd-card-col4", String(index % 4));
    card.style.setProperty("--crowd-card-row4", String(Math.floor(index / 4)));
  });
}

// Positions authored for this arena replace the automatic ones (any style and
// head count). Inline « important » wins over every layout rule of demo.css.
export function applyCombatPlacementsV1({ root, localActorIds, enemyActorIds, placements, arenaId }) {
  for (const [ids, side] of [[localActorIds, "local"], [enemyActorIds, "enemy"]]) {
    const places = combatPlacementForV1(placements, { arenaId, side, count: ids.length });
    ids.forEach((actorId, index) => {
      const slot = root.querySelector(`[data-demo-slot="${actorId}"]`);
      if (!slot) return;
      if (!places) {
        if (slot.hasAttribute?.("data-placed")) {
          slot.removeAttribute("data-placed");
          slot.style.removeProperty("left");
          slot.style.removeProperty("top");
        }
        return;
      }
      slot.setAttribute("data-placed", side);
      slot.style.setProperty("left", places[index].x + "%", "important");
      slot.style.setProperty("top", places[index].y + "%", "important");
    });
  }
}
