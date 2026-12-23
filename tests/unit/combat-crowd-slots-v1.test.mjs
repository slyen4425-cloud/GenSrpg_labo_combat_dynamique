import test from "node:test";
import assert from "node:assert/strict";
import { combatCrowdFormationV1, COMBAT_CROWD_MAX_PER_SIDE_V1 } from "../../src/ui/combat-crowd-slots-v1.js";

test("crowd formation places up to 7 fighters per side on the floor", () => {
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
  assert.ok(Math.max(...local.map((p) => p.left)) + 25 < Math.min(...enemy.map((p) => p.left)),
    "my side stays on the left, well apart from the enemies");
  assert.throws(() => combatCrowdFormationV1({ count: 8, side: "local" }), RangeError);
});

test("cloned life cards are labelled with their own fighter", async () => {
  const { readFile } = await import("node:fs/promises");
  const crowd = await readFile(new URL("../../src/ui/combat-crowd-slots-v1.js", import.meta.url), "utf8");
  assert.match(crowd, /displayNameByActor\?\.\[actorId\]/);
  const preview = await readFile(new URL("../../src/ui/capture-combat-preview-v1.js", import.meta.url), "utf8");
  assert.match(preview, /displayNameByActor: Object\.fromEntries/);
});

test("side view: a crowded team (3 to 7) stands on the left with compact ally cards", async () => {
  const { readFile } = await import("node:fs/promises");
  const { applyCombatCrowdLayoutV1 } = await import("../../src/ui/combat-crowd-slots-v1.js");
  const attrs = new Map();
  const arena = { setAttribute: (k, v) => attrs.set(k, v), removeAttribute: (k) => attrs.delete(k) };
  const root = { querySelector: (sel) => (sel === "[data-combat-arena]" ? arena : null), querySelectorAll: () => [] };
  applyCombatCrowdLayoutV1({ root, localActorIds: ["a", "b", "c"], enemyActorIds: ["x"] });
  assert.equal(attrs.get("data-crowd-local"), "true");
  applyCombatCrowdLayoutV1({ root, localActorIds: ["a", "b"], enemyActorIds: ["x"] });
  assert.equal(attrs.has("data-crowd-local"), false, "1-2 fighters keep the authored side view");
  const css = await readFile(new URL("../../examples/dom-demo/demo.css", import.meta.url), "utf8");
  assert.doesNotMatch(css, /var\(--crowd-left\) \+/, "one owner of the horizontal place: the formation");
  for (let count = 3; count <= 7; count += 1) {
    const local = combatCrowdFormationV1({ count, side: "local" });
    const enemy = combatCrowdFormationV1({ count, side: "enemy" });
    assert.ok(Math.max(...local.map((p) => p.left)) < 40, "the team is left of the middle");
    assert.ok(Math.max(...enemy.map((p) => p.left + p.width / 2)) <= 88, "clear of the compact ally cards");
    assert.ok(Math.min(...enemy.map((p) => p.left)) > 60, "enemies stay on the right");
    assert.equal(new Set(local.map((p) => p.left)).size, count, "no fighter stands right behind another");
    assert.ok(local.every((p) => p.top >= 44), "feet on the floor, not on the back wall");
  }
  assert.match(css, /\[data-crowd-local="true"\] \.coop-command-stack \.squad-card--command-ally \{[^}]*width: clamp\(7\.5rem, 15vw, 9\.5rem\)/);
  const editor = await readFile(new URL("../../examples/dom-demo/capture-editor-v2.html", import.meta.url), "utf8");
  assert.match(editor, /demo\.css\?v=team-right-20261220-/);
});
