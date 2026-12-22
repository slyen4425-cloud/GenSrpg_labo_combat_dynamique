import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import {
  normalizeCaptureBattleSetupEditorDraftV1
} from "../../src/contracts/capture-battle-setup-editor-draft-v1.js";

function slot(actorId, creatureId, roster = null) {
  return {
    actorId,
    creatureId,
    displayName: actorId,
    controllerId: actorId === "player" ? "human-local" : "ai",
    roster
  };
}

function setup(playerCount = 1, enemyCount = playerCount) {
  return {
    schema: "capture-battle-setup-editor-draft-v1",
    id: "format-test",
    localActorId: "player",
    teams: [
      {
        id: "players",
        slots: Array.from({ length: playerCount }, (_, index) =>
          slot(
            index === 0 ? "player" : "ally-" + index,
            "creature-player-" + index,
            index === 0
              ? {
                  activeMemberId: "member-active",
                  members: [
                    {
                      id: "member-active",
                      creatureId: "creature-player-0",
                      displayName: "Active"
                    },
                    {
                      id: "reserve-1",
                      creatureId: "reserve-creature-1",
                      displayName: "Reserve 1"
                    },
                    {
                      id: "reserve-2",
                      creatureId: "reserve-creature-2",
                      displayName: "Reserve 2"
                    },
                    {
                      id: "reserve-3",
                      creatureId: "reserve-creature-3",
                      displayName: "Reserve 3"
                    }
                  ]
                }
              : null
          )
        )
      },
      {
        id: "enemies",
        slots: Array.from({ length: enemyCount }, (_, index) =>
          slot(
            index === 0 ? "opponent" : "opponent-" + index,
            "creature-enemy-" + index
          )
        )
      }
    ]
  };
}

test("Capture battle active format accepts 1 to 7 fighters per side, sides may differ", () => {
  assert.equal(
    normalizeCaptureBattleSetupEditorDraftV1(setup(1)).teams[0].slots.length,
    1
  );
  assert.equal(
    normalizeCaptureBattleSetupEditorDraftV1(setup(2)).teams[0].slots.length,
    2
  );

  assert.equal(
    normalizeCaptureBattleSetupEditorDraftV1(setup(7)).teams[1].slots.length,
    7
  );
  const fourAgainstOne = normalizeCaptureBattleSetupEditorDraftV1(setup(4, 1));
  assert.equal(fourAgainstOne.teams[0].slots.length, 4);
  assert.equal(fourAgainstOne.teams[1].slots.length, 1);

  assert.throws(
    () => normalizeCaptureBattleSetupEditorDraftV1(setup(8)),
    /1 to 7 active slots/i
  );
});

test("Capture battle active format has exactly two teams", () => {
  const input = setup(1);
  input.teams.push({
    id: "third",
    slots: [slot("third-actor", "third-creature")]
  });

  assert.throws(
    () => normalizeCaptureBattleSetupEditorDraftV1(input),
    /exactly two teams|two teams/i
  );
});

test("roster size is independent from simultaneous active format", () => {
  const value = normalizeCaptureBattleSetupEditorDraftV1(setup(1));
  assert.equal(value.teams[0].slots.length, 1);
  assert.equal(
    value.teams[0].slots[0].roster.members.length,
    4,
    "1v1 must not cap the player roster at one or two creatures"
  );
});

test("Capture editor exposes 1 to 6 fighters per side in the tester", async () => {
  const html = await readFile(
    new URL(
      "../../examples/dom-demo/capture-editor-v2.html",
      import.meta.url
    ),
    "utf8"
  );

  const select = html.match(
    /<select data-active-per-team>[\s\S]*?<\/select>/
  )?.[0] ?? "";

  // Default = the universe's own « fighters on screen » rule (1 in real time).
  assert.match(select, /<option value="" selected>Comme l’univers<\/option>/);
  assert.match(select, /<option value="1">1 par camp<\/option>/);
  assert.match(select, /<option value="4">4 par camp<\/option>/);
  assert.match(select, /<option value="6">6 par camp<\/option>/);
  assert.doesNotMatch(select, /value="8"/);
  assert.doesNotMatch(
    html,
    /1v1, 2v2, 3v3 ou 4v4/i
  );
});
