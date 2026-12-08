import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import {
  BROADSHEET_SHARE_EDITIONS,
  BROADSHEET_SHARE_CANONICAL,
  BROADSHEET_SHARE_WIDTH,
  BROADSHEET_SHARE_HEIGHT,
  findBroadsheetShareEdition,
} from '../src/lib/home-share-broadsheet.mjs';

function readPngDimensions(bytes) {
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'valid PNG signature');
  assert.equal(bytes.subarray(12, 16).toString('ascii'), 'IHDR', 'IHDR chunk first');
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  };
}

test('all six December 2026 Broadsheet share editions have explicit production canonicals and absolute image URLs', () => {
  assert.equal(BROADSHEET_SHARE_CANONICAL, 'https://pointcast.xyz/');
  assert.equal(BROADSHEET_SHARE_EDITIONS.length, 6);
  assert.equal(new Set(BROADSHEET_SHARE_EDITIONS.map((e) => e.url)).size, 6);
  assert.equal(new Set(BROADSHEET_SHARE_EDITIONS.map((e) => e.imageUrl)).size, 6);

  for (const edition of BROADSHEET_SHARE_EDITIONS) {
    assert.equal(findBroadsheetShareEdition(edition.id), edition);
    assert.ok(edition.path.startsWith('/share/broadsheet/2026-12-'));
    assert.equal(new URL(edition.url).origin, 'https://pointcast.xyz');
    assert.equal(new URL(edition.url).pathname, edition.path);
    assert.equal(new URL(edition.imageUrl).origin, 'https://pointcast.xyz');
    assert.ok(edition.alt.length > 40);
    assert.ok(edition.description.length > 30);
  }
  assert.equal(findBroadsheetShareEdition('missing'), null);
  assert.match(BROADSHEET_SHARE_EDITIONS[0].alt, /Rainy Sunday/);
});

test('all six December 2026 Broadsheet PNGs are distinct 1200x630 PNG files below 5 MB', async () => {
  const hashes = new Set();
  for (const edition of BROADSHEET_SHARE_EDITIONS) {
    const bytes = await readFile(new URL(`../public${edition.imagePath}`, import.meta.url));
    assert.ok(bytes.length < 5_000_000, `${edition.id}: image below 5 MB`);
    const dims = readPngDimensions(bytes);
    assert.equal(dims.width, BROADSHEET_SHARE_WIDTH, edition.id);
    assert.equal(dims.height, BROADSHEET_SHARE_HEIGHT, edition.id);
    hashes.add(createHash('sha256').update(bytes).digest('hex'));
  }
  assert.equal(hashes.size, 6, 'all six Broadsheet share PNGs are distinct');
});

test('HomeNowDashboard quick search includes The Loom and keeps full-catalog search fallback on partial matches', async () => {
  const src = await readFile(new URL('../src/components/HomeNowDashboard.astro', import.meta.url), 'utf8');
  assert.match(src, /href:\s*'\/loom'/);
  assert.match(src, /Search the whole catalog for/);
});

test('Broadsheet share card Astro route emits standard OG/Twitter cards without native fc:frame', async () => {
  const route = await readFile(new URL('../src/pages/share/broadsheet/[edition].astro', import.meta.url), 'utf8');
  assert.match(route, /image=\{edition\.imageUrl\}/);
  assert.doesNotMatch(route, /\bframe=/);
});

test('index.astro mounts Winter Light cover + Broadsheet layout while keeping Rainy Sunday showcase and legacy vault intact', async () => {
  const index = await readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
  assert.match(index, /<HomeWinterCover\b/);
  assert.match(index, /<HomeProjectShowcase\s*\/>/);
  assert.match(index, /<HomeBroadsheetRooms\b/);
  assert.match(index, /<HomeBroadsheetWorlds\s*\/>/);
  assert.match(index, /class="broadsheet-vault"/);
  assert.match(index, /<HomeVisitWindow\s*\/>/);
  assert.match(index, /<HomeLatestProjects\s*\/>/);
  assert.doesNotMatch(index, /<HomeHoydichPlay\b/);
});
