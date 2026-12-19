import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {normalizeHeroCreatureIdsV1} from '../../src/contracts/hero-combatants-v1.js';
test('playable heroes are unique existing creature sheets',()=>{
 assert.deepEqual(normalizeHeroCreatureIdsV1(undefined),[]);
 assert.deepEqual(normalizeHeroCreatureIdsV1(['a'],{creatureIds:new Set(['a','b'])}),['a']);
 assert.throws(()=>normalizeHeroCreatureIdsV1(['a','a']),/double/);
 assert.throws(()=>normalizeHeroCreatureIdsV1(['z'],{creatureIds:new Set(['a'])}),/inconnu/);
 assert.throws(()=>normalizeHeroCreatureIdsV1('a'),/array/);
});
test('the editor saves the « Héros jouable » tick in the universe metadata',()=>{
 const editor=readFileSync(new URL('../../src/ui/capture-editor-human-v2.js',import.meta.url),'utf8');
 const html=readFileSync(new URL('../../examples/dom-demo/capture-editor-v2.html',import.meta.url),'utf8');
 assert.match(html,/data-creature-hero/);
 assert.match(editor,/heroCreatureIdsV1:heroIds/);
 assert.match(editor,/heroCheckbox\(\)\.checked=heroCreatureIds\.has\(creatureId\)/);
});
test('an adventure team may hold the hero plus six allies',()=>{
 const src=readFileSync(new URL('../../src/ui/capture-encounter-combat-source-v1.js',import.meta.url),'utf8');
 assert.match(src,/players\.length>7\|\|rivals\.length>6/);
});
