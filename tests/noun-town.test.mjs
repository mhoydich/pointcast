import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  buildBotCheckInSnippet,
  EXPECTED_JOB_COUNT,
  EXPECTED_WINDOW_COUNT,
  summarizeNounTown,
} from '../src/lib/noun-town.mjs';
import { scanSource } from '../src/lib/nouns-money/honest-copy.mjs';

const root = new URL('../', import.meta.url);
const read = (rel) => readFileSync(new URL(rel, root), 'utf8');
const townData = JSON.parse(read('src/data/noun-town.json'));

test('noun-town.json seeds 16 Le Corbusier windows and 6 neighborhood jobs', () => {
  assert.equal(townData.town.xHandle, '@elsegundotoday');
  assert.equal(townData.town.loomRoom, '#noun-town');
  assert.equal(townData.windows.length, EXPECTED_WINDOW_COUNT);
  assert.equal(townData.jobs.length, EXPECTED_JOB_COUNT);
  assert.deepEqual(
    townData.windows.map((w) => w.noun),
    ['plane', 'whale', 'chef', 'cactus', 'cloud', 'sunset', 'pencil', 'sailboat', 'taxi', 'shark', 'burger', 'wave', 'mailbox', 'frog', 'factory', 'house'],
  );
});

test('summarizeNounTown and bot check-in snippet work with zero auth headers', () => {
  const summary = summarizeNounTown(townData);
  assert.equal(summary.totalWindows, 16);
  assert.equal(summary.litWindows, 2);
  assert.equal(summary.openWindows, 14);
  assert.equal(summary.openJobs, 6);

  const snippet = buildBotCheckInSnippet();
  assert.match(snippet, /https:\/\/pointcast\.xyz\/api\/loom/);
  assert.match(snippet, /#noun-town/);
  assert.doesNotMatch(snippet, /Authorization|Bearer|API_KEY/i, 'zero auth gate for moving in');
});

test('/noun-town page uses BlockLayout once, exposes both zero-gate paths, and reads noun-town.json', () => {
  const astro = read('src/pages/noun-town.astro');
  assert.equal((astro.match(/<BlockLayout\b/g) || []).length, 1);
  assert.match(astro, /import townData from '\.\.\/data\/noun-town\.json'/);
  assert.match(astro, /id="move-in"/);
  assert.match(astro, /id="block-windows"/);
  assert.match(astro, /id="town-jobs"/);
  assert.match(astro, /\/noun-town\.json/);
});

test('Noun Town copy obeys Nouns Money honest-copy rules (zero banned words, no buy/prices)', () => {
  for (const rel of ['src/data/noun-town.json', 'src/lib/noun-town.mjs', 'src/pages/noun-town.astro']) {
    const src = read(rel);
    assert.deepEqual(scanSource(src, rel), [], `banned copy found in ${rel}`);
    assert.doesNotMatch(src, /\bbuy\b/i, `must not mention "buy" in ${rel}`);
  }
});
