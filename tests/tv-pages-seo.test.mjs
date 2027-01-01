import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const stationPage = readFileSync(new URL('../src/pages/tv/[station].astro', import.meta.url), 'utf8');
const assetsPage = readFileSync(new URL('../src/pages/tv/assets.astro', import.meta.url), 'utf8');
const localSource = readFileSync(new URL('../src/lib/local.ts', import.meta.url), 'utf8');

test('TV station forwarding pages have unique station titles, noindex, and a visible link', () => {
  assert.match(stationPage, /props:\s*\{\s*station\s*\}/, 'getStaticPaths passes station props');
  assert.match(stationPage, /<meta name="robots" content="noindex" \/>/);
  assert.match(stationPage, /<title>\{name\} · PointCast TV<\/title>/);
  assert.match(stationPage, /<p><a href=\{target\}>Watch \{name\} on PointCast TV<\/a><\/p>/);

  const stationsBlock = localSource.slice(localSource.indexOf('export const STATIONS'));
  const names = [...stationsBlock.matchAll(/name:\s*'([^']+)'/g)].map((m) => m[1]);
  assert.ok(names.length >= 15, `expected at least 15 stations, found ${names.length}`);
  assert.equal(new Set(names).size, names.length, 'all station names are distinct');
});

test('/tv/assets/ caps server-rendered cards per group so HTML stays well under 1 MB and loads the rest from /tv/assets.json', () => {
  const limitMatch = assetsPage.match(/const PREVIEW_LIMIT\s*=\s*(\d+)/);
  assert.ok(limitMatch, 'PREVIEW_LIMIT constant is defined');
  const limit = Number(limitMatch[1]);
  assert.ok(limit >= 12 && limit <= 36, `expected reasonable preview limit, got ${limit}`);

  assert.match(assetsPage, /preview:\s*assets\.slice\(0,\s*PREVIEW_LIMIT\)/);
  assert.match(assetsPage, /\{group\.preview\.map\(/);
  assert.doesNotMatch(assetsPage, /\{group\.assets\.map\(/);
  assert.match(assetsPage, /data-manifest="\/tv\/assets\.json"/);
  assert.match(assetsPage, /data-load-group=\{group\.id\}/);
  assert.match(assetsPage, /url:\s*'https:\/\/pointcast\.xyz\/tv\/assets\/'/);

  // Even with 9 groups all full, 9 * PREVIEW_LIMIT cards (~520 bytes each) + layout (~50 KB) stays well under 1 MB.
  const worstCaseBytes = 9 * limit * 520 + 60_000;
  assert.ok(worstCaseBytes < 350_000, `expected worst-case HTML < 350 KB, estimated ${worstCaseBytes}`);
});

test('/tv/assets/ inline script parses cleanly and avoids innerHTML', () => {
  const scriptMatch = assetsPage.match(/<script is:inline>([\s\S]*?)<\/script>/);
  assert.ok(scriptMatch, 'inline script exists');
  const code = scriptMatch[1];
  assert.doesNotMatch(code, /innerHTML|outerHTML|insertAdjacentHTML/, 'uses DOM creation instead of HTML string injection');
  assert.doesNotThrow(() => new vm.Script(code), 'inline script is valid JavaScript');
});
