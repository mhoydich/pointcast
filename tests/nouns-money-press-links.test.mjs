import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = (relative) => readFileSync(new URL(relative, import.meta.url), 'utf8');
const base = '../public/nouns-money/manifesting-credits/';
test('the catalog points to one canonical Prosperity Press and the published art rooms', () => {
  const catalog = read('../src/pages/nouns-money.astro');
  const json = read('../src/pages/nouns-money.json.ts');
  for (const url of ['https://nounsmoney.xyz/fortune-press/', '/nouns-money/manifesting-credits/', '/nouns-money/home-2027/']) {
    assert.ok(catalog.includes(url));
    assert.ok(json.includes(url));
  }
  assert.match(read('../public/_redirects'), /\/nouns-money\/fortune-press\/\s+https:\/\/nounsmoney\.xyz\/fortune-press\/\s+302/);
});
test('Manifesting Credits can be hosted in a subdirectory and opens the Loom without a personal draft', () => {
  const html = read(base + 'index.html');
  const js = read(base + 'app.js');
  const css = read(base + 'style.css');
  assert.match(html, /href="\.\/style\.css"/);
  assert.match(html, /src="\.\/app\.js"/);
  assert.match(css, /url\("\.\/skins\/73\.webp"\)/);
  assert.match(js, /new URL\('assets\/image-data\.json',APP_ROOT\)/);
  assert.match(js, /const LOOM_ROOM='https:\/\/pointcast\.xyz\/loom\?to=%23manifesting-credits#thread'/);
  assert.doesNotMatch(js, /LOOM_COMPOSE|loomTxt|&text=/);
  assert.match(js, /new URL\('\?press='\+encodeURIComponent\(currentPress\.slug\),APP_ROOT\)/);
});
