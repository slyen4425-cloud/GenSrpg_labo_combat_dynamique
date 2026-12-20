import test from "node:test";
import assert from "node:assert/strict";
import { combatCrowdFormationV1, COMBAT_CROWD_MAX_PER_SIDE_V1 } from "../../src/ui/combat-crowd-slots-v1.js";

test("crowd formation places up to 7 fighters per side in two columns", () => {
  assert.equal(COMBAT_CROWD_MAX_PER_SIDE_V1, 7);
  for (const side of ["local", "enemy"]) {
    for (let count = 1; count <= 7; count += 1) {
      const places = combatCrowdFormationV1({ count, side });
      assert.equal(places.length, count);
      const keys = new Set(places.map((p) => p.left + ":" + p.top));
      assert.equal(keys.size, count, "no two fighters share a spot");
    }
  }
  const local = combatCrowdFormationV1({ count: 4, side: "local" });
  const enemy = combatCrowdFormationV1({ count: 4, side: "enemy" });
  assert.ok(Math.min(...local.map((p) => p.left)) > Math.max(...enemy.map((p) => p.left + p.width)),
    "my side stays right of the enemies");
  assert.throws(() => combatCrowdFormationV1({ count: 8, side: "local" }), RangeError);
});

test("cloned life cards are labelled with their own fighter", async () => {
  const { readFile } = await import("node:fs/promises");
  const crowd = await readFile(new URL("../../src/ui/combat-crowd-slots-v1.js", import.meta.url), "utf8");
  assert.match(crowd, /displayNameByActor\?\.\[actorId\]/);
  const preview = await readFile(new URL("../../src/ui/capture-combat-preview-v1.js", import.meta.url), "utf8");
  assert.match(preview, /displayNameByActor: Object\.fromEntries/);
});
