import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

test('le tuto vidéo a sa vidéo, son aperçu et ses sous-titres', () => {
  const html = readFileSync(new URL('../site/index.html', import.meta.url), 'utf8');
  const m = html.match(/data-tuto="([^"]+)"/);
  assert.ok(m, 'bouton du tuto présent');
  for (const ext of ['mp4', 'jpg', 'vtt']) assert.ok(existsSync(new URL(`../site/${m[1]}.${ext}`, import.meta.url)), ext);
  assert.match(html, /js\/tuto-video\.js/);
});
