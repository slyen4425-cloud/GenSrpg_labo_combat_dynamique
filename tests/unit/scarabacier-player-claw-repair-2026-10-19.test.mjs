import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

// The repaired 19 October rear model was superseded by the redrawn one on 2026-12-25.
test('Scarabacier player model: redrawn Release model keeps the stable ID, old one retired', () => {
  const root = new URL('../../', import.meta.url);
  const catalog = JSON.parse(readFileSync(new URL('data/assets/catalog/global-visual-assets.v1.json', root)));
  const hit = catalog.assets.filter(a => a.id === 'pack:capture:creature-scarabacier-player-01');
  assert.equal(hit.length, 1);
  assert.equal(hit[0].resource.file, 'capture/creatures/scarabacier/release-v1/model-player.webp');
  assert.equal(existsSync(new URL('assets/library/capture/creatures/scarabacier/runtime/scarabacier_player.webp', root)), false);
});
