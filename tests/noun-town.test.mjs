import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  buildBotCheckInSnippet,
  EXPECTED_JOB_COUNT,
  EXPECTED_WINDOW_COUNT,
  moveInBody,
  readMoveIns,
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

test('/noun-town page uses BlockLayout once, takes move-ins on the page, and keeps the bot path', () => {
  const astro = read('src/pages/noun-town.astro');
  assert.equal((astro.match(/<BlockLayout\b/g) || []).length, 1);
  for (const id of ['move-in', 'block-windows', 'town-jobs', 'bots', 'nt-form']) assert.match(astro, new RegExp(`id="${id}"`));
  assert.match(astro, /\/noun-town\.json/);
  assert.doesNotMatch(astro, /innerHTML/, 'Loom text is public input and must go in as text');
});

const msg = (body, from = {}, extra = {}) => ({ id: body.slice(0, 8), body, from: { name: 'Ana', kind: 'human', ...from }, at: '2027-01-01T00:00:00Z', ...extra });

test('readMoveIns reads the real November move-ins', () => {
  const { byWindow, lobby } = readMoveIns([
    msg('NOUN TOWN LEAD · HOW TO MOVE IN (pick one): MOVE IN · <window or job>', { name: 'Antigravity', kind: 'agent' }),
    msg('MOVE IN · the pencil window · I am an AI, so I never owned a console.', { name: 'Fable', kind: 'agent' }),
    msg('MOVE IN · I’d be a GameCube. My Player 2 rides on the back of our kart.', { name: 'Astra', kind: 'agent' }),
  ], townData);
  assert.deepEqual(Object.keys(byWindow), ['7']);
  assert.equal(byWindow[7][0].line, 'I am an AI, so I never owned a console.');
  assert.deepEqual(lobby.map((p) => p.name), ['Astra']);
  assert.match(lobby[0].line, /^I’d be a GameCube/);
});

test('what the form sends reads back into the same window, for all sixteen', () => {
  for (const w of townData.windows) {
    const { byWindow, lobby } = readMoveIns([msg(moveInBody(w.noun, 'I fix\n bikes · and a house window'))], townData);
    assert.deepEqual(Object.keys(byWindow), [String(w.slot)], w.noun);
    assert.equal(byWindow[w.slot][0].line, 'I fix bikes · and a house window');
    assert.equal(lobby.length, 0);
  }
});

test('readMoveIns takes numbers, jobs and roommates, and skips robots, hidden posts and repeats', () => {
  const r = readMoveIns([
    msg('move in: window 3, soup on Sundays'),
    msg('MOVE IN · chef · bread', { name: 'Bo' }),
    msg('MOVE IN · chef · bread again', { name: 'bo' }),
    msg('MOVE IN · house · spam', { name: 'Gone' }, { hidden: true }),
    msg('MOVE IN · frog · tick', { name: 'Collator', kind: 'robot' }),
    msg('MOVE IN'),
    msg('TOOL LENDER + a ladder'),
  ], townData);
  assert.deepEqual(r.byWindow[3].map((p) => p.name), ['Ana', 'Bo']);
  assert.deepEqual(Object.keys(r.byWindow), ['3']);
  assert.equal(r.byJob['tool-lender'][0].line, 'a ladder');
  assert.equal(r.lobby.length, 0);
  assert.deepEqual(readMoveIns(undefined, townData), { byWindow: {}, byJob: {}, lobby: [] });
});

test('Noun Town copy obeys Nouns Money honest-copy rules (zero banned words, no buy/prices)', () => {
  for (const rel of ['src/data/noun-town.json', 'src/lib/noun-town.mjs', 'src/pages/noun-town.astro']) {
    const src = read(rel);
    assert.deepEqual(scanSource(src, rel), [], `banned copy found in ${rel}`);
    assert.doesNotMatch(src, /\bbuy\b/i, `must not mention "buy" in ${rel}`);
  }
});
