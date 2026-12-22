import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { normalizeTeamMaxMembersV1 } from "../../src/contracts/team-max-v1.js";

const source = path => readFile(new URL("../../" + path, import.meta.url), "utf8");

test("team max accepts 1 to 7 members and keeps the historical rule when absent", () => {
  assert.equal(normalizeTeamMaxMembersV1(undefined), null);
  assert.equal(normalizeTeamMaxMembersV1(null), null);
  assert.equal(normalizeTeamMaxMembersV1(1), 1);
  assert.equal(normalizeTeamMaxMembersV1(7), 7);
  for (const bad of [0, 8, 2.5, "3"]) assert.throws(() => normalizeTeamMaxMembersV1(bad), RangeError);
});

test("team max is authored, validated and forwarded to Adventure", async () => {
  const [html, editor, database, encounter] = await Promise.all([
    source("examples/dom-demo/capture-editor-v2.html"),
    source("src/ui/capture-editor-human-v2.js"),
    source("src/contracts/capture-database-v1.js"),
    source("src/adapters/input/capture/capture-universe-encounter-source-v1.js")
  ]);
  assert.match(html, /data-team-max-members/);
  assert.match(editor, /teamMaxMembers!==null\?\{teamMaxMembersV1:teamMaxMembers\}/);
  assert.match(editor, /transfer\.value\.metadata\?\.teamMaxMembersV1/);
  assert.match(database, /normalizeTeamMaxMembersV1\(rawMetadata\.teamMaxMembersV1\)/);
  assert.match(encounter, /\{teamMaxMembers:max\}/);
});
