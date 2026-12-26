import test from "node:test";
import {readFileSync} from "node:fs";
import {assertReworkV3} from "../helpers/rework-v3-catalog.mjs";
test("V3: 50 certified resource entries, stable IDs and exact metadata",()=>assertReworkV3(JSON.parse(readFileSync(new URL("../../data/assets/catalog/global-visual-assets.v1.json",import.meta.url)))));
