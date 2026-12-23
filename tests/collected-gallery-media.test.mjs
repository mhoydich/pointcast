// The collected gallery's 779 previews live in media/, off the Pages build
// (Cloudflare Pages takes at most 20,000 files). Their addresses did not change:
// public/_redirects sends them to jsDelivr at the commit that holds them.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const at = (p) => new URL(`../${p}`, import.meta.url);
const PREFIX = '/nouns-money/collected/gallery/';
const manifest = JSON.parse(readFileSync(at('public/nouns-money/collected/manifest.json'), 'utf8'));
const rules = readFileSync(at('public/_redirects'), 'utf8').split('\n').filter((l) => l.startsWith('/')).map((l) => l.trim().split(/\s+/));

test('every preview the manifest names is in media/, and none is left in public/', () => {
  const have = new Set(readdirSync(at('media/nouns-money/collected/gallery')));
  const named = JSON.stringify(manifest).match(/\/nouns-money\/collected\/gallery\/[A-Za-z0-9_.-]+/g).map((u) => u.slice(PREFIX.length));
  assert.ok(new Set(named).size >= 779);
  assert.deepEqual([...new Set(named)].filter((n) => !have.has(n)), []);
  // A file left in public/ would never be served: redirects win over files.
  assert.equal(existsSync(at('public/nouns-money/collected/gallery')), false);
});

test('one rule sends the old addresses to a pinned commit of this repo', () => {
  const mine = rules.filter(([from]) => from.startsWith(PREFIX));
  assert.equal(mine.length, 1);
  const [from, to, code] = mine[0];
  assert.equal(from, `${PREFIX}*`);
  assert.match(to, /^https:\/\/cdn\.jsdelivr\.net\/gh\/mhoydich\/pointcast@[0-9a-f]{40}\/media\/nouns-money\/collected\/gallery\/:splat$/);
  assert.equal(code, '302');
});

test('no earlier rule catches the gallery first, and the file stays inside Cloudflare\'s rule limits', () => {
  const first = rules.findIndex(([from]) => from.startsWith(PREFIX));
  for (const [from] of rules.slice(0, first)) if (from.endsWith('*')) assert.ok(!PREFIX.startsWith(from.slice(0, -1)), from);
  assert.ok(rules.filter(([from]) => from.includes('*') || from.includes(':')).length <= 100);
  assert.ok(rules.length <= 2000);
});
