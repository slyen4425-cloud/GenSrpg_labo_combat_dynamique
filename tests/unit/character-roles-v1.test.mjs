import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { normalizeNonRecruitableIdsV1 } from "../../src/contracts/character-roles-v1.js";

const source = path => readFile(new URL("../../" + path, import.meta.url), "utf8");

test("non recruitable sheets are a plain list of ids, empty when absent", () => {
  assert.deepEqual(normalizeNonRecruitableIdsV1(undefined), []);
  assert.deepEqual(normalizeNonRecruitableIdsV1(["a", "a", "b"]), ["a", "b"]);
  for (const bad of ["a", [""], [3]]) assert.throws(() => normalizeNonRecruitableIdsV1(bad), TypeError);
});

test("character roles are authored, saved and forwarded to Adventure", async () => {
  const [html, editor, database, encounter] = await Promise.all([
    source("examples/dom-demo/capture-editor-v2.html"),
    source("src/ui/capture-editor-human-v2.js"),
    source("src/contracts/capture-database-v1.js"),
    source("src/adapters/input/capture/capture-universe-encounter-source-v1.js")
  ]);
  assert.match(html, /data-creature-recruitable checked/);
  assert.match(html, /Peut apparaître en rencontre aléatoire/);
  assert.match(editor, /nonRecruitableCreatureIdsV1:nonRecruitable\}/);
  assert.match(database, /normalizeNonRecruitableIdsV1\(rawMetadata\.nonRecruitableCreatureIdsV1\)/);
  assert.match(encounter, /nonRecruitableCreatureIds:/);
});

test('an AI ally acts on its own only in an allied place other than the first',async()=>{
  const {isAiAllyPlaceV1}=await import('../../src/ui/combat-2v2-test-ui.js');
  const format={localActorId:'p1',teamOf:id=>id[0],actor:()=>({controllerId:'human-local'})};
  const aiAllies=new Set(['wolf']);
  assert.equal(isAiAllyPlaceV1({format,actorId:'p2',creatureId:'wolf',aiAllies}),true);
  assert.equal(isAiAllyPlaceV1({format,actorId:'p1',creatureId:'wolf',aiAllies}),false);
  assert.equal(isAiAllyPlaceV1({format,actorId:'e1',creatureId:'wolf',aiAllies}),false);
  assert.equal(isAiAllyPlaceV1({format,actorId:'p2',creatureId:'cat',aiAllies}),false);
});
