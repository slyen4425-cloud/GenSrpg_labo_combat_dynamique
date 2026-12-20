// Réserve commune (initiative individuelle) : un membre change de banc entre places alliées,
// sans copie ; une place KO puise dans le banc d'une alliée. Ennemis jamais.
import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createCombatSession } from "../../src/core/combat/combat-session.js";
import { createRosterSession } from "../../src/core/combat/roster-session.js";
import { withFighterHp } from "../../src/core/combat/combat-state.js";

const maraileron = JSON.parse(await readFile("data/combat/fighters/maraileron.combat.json", "utf8"));
const braisombre = JSON.parse(await readFile("data/combat/fighters/braisombre.combat.json", "utf8"));
const m = (id, cfg) => ({ id, creatureId: cfg === "maraileron" ? "maraileron" : "braisombre", displayName: id, fighterConfigId: cfg });

function harness() {
  const session = createCombatSession({ distance: "medium", fighters: [
    { ...maraileron, id: "local-1" }, { ...braisombre, id: "local-2" }, { ...braisombre, id: "opponent-1" }
  ] });
  const roster = createRosterSession({
    combatSession: session,
    fighterConfigs: { maraileron, braisombre },
    battleFormat: { teamOf: id => id.startsWith("local") ? "local-team" : "opponent-team" },
    roster: { teams: {
      "local-1": { slotId: "local-1", activeMemberId: "a", members: [m("a", "maraileron")] },
      "local-2": { slotId: "local-2", activeMemberId: "b", members: [m("b", "braisombre"), m("c", "maraileron"), m("d", "braisombre")] },
      "opponent-1": { slotId: "opponent-1", activeMemberId: "x", members: [m("x", "braisombre"), m("y", "braisombre")] }
    } }
  });
  return { session, roster };
}

test("a living reserve member moves to an allied bench, then the normal switch uses it", () => {
  const { roster } = harness();
  assert.equal(roster.transferReserveMember("local-2", "local-1", "c").outcome, "transferred");
  let state = roster.snapshot();
  assert.deepEqual(state["local-1"].members.map(x => x.id), ["a", "c"]);
  assert.deepEqual(state["local-2"].members.map(x => x.id), ["b", "d"]);
  assert.equal(state["local-2"].selectedReserveMemberId, "d");
  assert.equal(roster.selectReserve("local-1", "c").ok, true);
  assert.equal(roster.switchMember("local-1").outcome, "switched");
  state = roster.snapshot();
  assert.equal(state["local-1"].activeMemberId, "c");
  // Total party is unchanged: 4 local members, each exactly once.
  assert.deepEqual([...state["local-1"].members, ...state["local-2"].members].map(x => x.id).sort(), ["a", "b", "c", "d"]);
});

test("active members, enemies and the same bench are refused", () => {
  const { roster } = harness();
  assert.equal(roster.transferReserveMember("local-2", "local-1", "b").outcome, "member_already_active");
  assert.equal(roster.transferReserveMember("opponent-1", "local-1", "y").outcome, "not_allied");
  assert.equal(roster.transferReserveMember("local-1", "local-1", "a").outcome, "same_team");
});

test("a KO slot borrows from an allied bench only when asked (shared reserve)", () => {
  for (const shared of [false, true]) {
    const { session, roster } = harness();
    session.replaceFighter("local-1", { ...withFighterHp(session.snapshot(), "local-1", 0).fighters["local-1"], initialHp: 0 });
    const result = roster.replaceKnockedOut("local-1", shared ? { borrowFromTeamIds: ["local-2", "opponent-1"] } : undefined);
    if (!shared) { assert.equal(result.outcome, "team_defeated"); continue; }
    assert.equal(result.outcome, "ko_replaced");
    assert.equal(result.replacementMemberId, "c");
    assert.deepEqual(roster.snapshot()["opponent-1"].members.map(x => x.id), ["x", "y"]);
  }
});
