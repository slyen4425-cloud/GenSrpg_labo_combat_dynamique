import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const root = new URL('../../', import.meta.url);
const catalog = JSON.parse(readFileSync(new URL('data/assets/catalog/global-visual-assets.v1.json', root)));

// The 19 October still-ball roll was retired on 2026-12-25 at the author's request.
test('Scarabacier roll: retired, replaced by the redrawn movement in both views', () => {
  assert.equal(catalog.assets.filter(a => a.id === 'pack:capture:creature-scarabacier-roll-01').length, 0);
  assert.equal(existsSync(new URL('assets/library/capture/creatures/scarabacier/animations/roll/atlases/scarabacier_roll_atlas.webp', root)), false);
  for (const view of ['opponent', 'player']) {
    const hit = catalog.assets.filter(a => a.id === 'pack:capture:creature-scarabacier-movement-' + view + '-v1');
    assert.equal(hit.length, 1);
    assert.equal(hit[0].resource.file, 'capture/creatures/scarabacier/release-v1/movement-' + view + '-strip.webp');
    assert.equal(hit[0].resource.playbackMode, 'stretch');
  }
  assert.equal(catalog.counts.assets, catalog.assets.length);
  assert.equal(new Set(catalog.assets.map(x => x.id)).size, catalog.assets.length);
});
