// The Thursday Pull (2026-12-10): a prayer on three reels at /thursday-pull.
import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import { SYMBOLS, FOR_LINES, MAY_LINES, CLOSE_LINES } from '../src/lib/thursday-pull.mjs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('nine things on each reel, one line each, art for each', () => {
  assert.equal(SYMBOLS.length, 9);
  for (const reel of [FOR_LINES, MAY_LINES, CLOSE_LINES]) {
    assert.equal(reel.length, 9);
    assert.equal(new Set(reel).size, 9);
  }
  for (const line of FOR_LINES) assert.match(line, /^For /);
  for (const line of MAY_LINES) assert.match(line, /^may /);
  for (const line of CLOSE_LINES) assert.match(line, /^and may .*\.$/);
  for (const s of SYMBOLS) assert.ok(existsSync(new URL(`../public/images/thursday-pull/${s.id}.jpg`, import.meta.url)), s.id);
  // every one of the 729 prayers fits a text message and reads as one sentence plus Amen
  for (const a of FOR_LINES) for (const b of MAY_LINES) for (const c of CLOSE_LINES) assert.ok(`${a}, ${b}, ${c} Amen.`.length < 200);
});

test('the page, the counter, the block and the strip agree', () => {
  const page = read('src/pages/thursday-pull.astro');
  assert.match(page, /A Mike Hoydich creation/);
  assert.match(page, /station: 'thursday-pull'/);
  assert.match(page, /\^\[0-8\]\{3\}\$/, 'shared links are three digits, nothing else');
  assert.match(page, /prefers-reduced-motion/);
  assert.doesNotMatch(page, /requestAnimationFrame/);
  const api = read('functions/api/prayer.ts');
  assert.match(api, /'thursday-pull',/);
  assert.match(api, /station === 'thursday-pull'/, 'kept out of the other rooms’ feeds');
  const block = JSON.parse(read('src/content/blocks/0788.json'));
  assert.equal(block.channel, 'FD');
  assert.ok(block.dek.length <= 200);
  assert.ok(existsSync(new URL('../public/images/og/b/0788.png', import.meta.url)));
  const strip = JSON.parse(read('src/data/new-today.json'));
  const item = strip.find((x) => x.block === '0788');
  assert.ok(item && item.link === '/thursday-pull' && item.title.length <= 28 && item.kicker.length <= 21);
});
