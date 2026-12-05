import test from 'node:test';
import assert from 'node:assert/strict';
import {SOUNDTRACK_STARTER_CATALOG_V1 as catalog,SOUNDTRACK_STARTER_CAPTURE_PROJECT_V1 as project,SOUNDTRACK_STARTER_EXPLORATION_IDS_V1 as ids} from '../../src/assets/soundtrack-starter-catalog-v1.js';
import {normalizeSoundtrackCatalogV1} from '../../src/contracts/soundtrack-project-v1.js';
test('both authorized Ronso variants are selectable without changing the default map playlist',()=>{
 const normalized=normalizeSoundtrackCatalogV1(catalog);
 assert.equal(ids.length,13);
 assert.deepEqual(normalized.assets.filter(a=>ids.slice(-2).includes(a.assetId)).map(a=>a.title),['Le peuple Ronso chante (Mashup)','Le peuple Ronso chante (Mashup) (1)']);
 assert.deepEqual(project.scenes['capture:exploration:map'].music.tracks,ids.slice(0,7));
 assert.equal(new Set(ids).size,ids.length);
});
