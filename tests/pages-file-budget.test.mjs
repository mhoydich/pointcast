import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  loadConfig, resolveLimits, countFiles, assess, report, markdown, runBudget, staticDelta,
} from '../scripts/pages-file-budget.mjs';

const base = () => ({ limit: 20000, failAt: 19500, warnAt: 18000, override: null });
const today = new Date('2026-12-18T12:00:00Z');

function makeDist(spec) {
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'budget-'));
  for (const [dir, count] of Object.entries(spec)) {
    fs.mkdirSync(path.join(dist, dir), { recursive: true });
    for (let i = 0; i < count; i += 1) fs.writeFileSync(path.join(dist, dir, `f${i}.txt`), '');
  }
  return dist;
}

test('the repo limits: warn at 18,000, stop at 19,500, Pages refuses above 20,000', () => {
  const real = loadConfig();
  assert.equal(real.limit, 20000);
  assert.equal(real.failAt, 19500);
  assert.equal(real.warnAt, 18000);
  assert.doesNotThrow(() => resolveLimits(real, new Date()));
});

test('status follows the thresholds', () => {
  const limits = resolveLimits(base(), today);
  assert.deepEqual(assess(17999, limits), { status: 'ok', total: 17999, headroom: 2001, untilFail: 1501 });
  assert.equal(assess(18000, limits).status, 'warn');
  assert.equal(assess(19499, limits).status, 'warn');
  assert.equal(assess(19500, limits).status, 'fail');
  assert.equal(assess(20046, limits).status, 'fail');
  assert.equal(assess(20046, limits).headroom, -46);
});

test('limits that make no sense are rejected', () => {
  assert.throws(() => resolveLimits({ ...base(), warnAt: 19500 }, today), /warnAt < failAt <= limit/);
  assert.throws(() => resolveLimits({ ...base(), failAt: 20001 }, today), /warnAt < failAt <= limit/);
  assert.throws(() => resolveLimits({ ...base(), limit: '20000' }, today), /positive whole number/);
});

test('a reviewed, dated override raises the stop line and says so', () => {
  const override = { failAt: 19900, until: '2026-12-24', reason: 'Recovery while the reel archive moves out' };
  const limits = resolveLimits({ ...base(), override }, today);
  assert.equal(limits.failAt, 19900);
  assert.equal(limits.warnAt, 18000);
  assert.equal(assess(19700, limits).status, 'warn');
  assert.equal(assess(19900, limits).status, 'fail');
  assert.match(limits.notes[0], /Override in force until 2026-12-24/);
  // It is still good on its last day.
  assert.equal(resolveLimits({ ...base(), override }, new Date('2026-12-24T22:00:00Z')).failAt, 19900);
});

for (const [name, override, pattern] of [
  ['expired', { failAt: 19900, until: '2026-12-17', reason: 'Recovery while the reel archive moves out' }, /ran out on 2026-12-17/],
  ['open-ended', { failAt: 19900, until: '2027-06-01', reason: 'Recovery while the reel archive moves out' }, /at most 14 days/],
  ['above the Pages limit', { failAt: 25000, until: '2026-12-24', reason: 'Recovery while the reel archive moves out' }, /above the Pages limit of 20000/],
  ['without a date', { failAt: 19900, reason: 'Recovery while the reel archive moves out' }, /needs "until"/],
  ['without a reason', { failAt: 19900, until: '2026-12-24', reason: 'because' }, /needs a "reason"/],
  ['not actually higher', { failAt: 19000, until: '2026-12-24', reason: 'Recovery while the reel archive moves out' }, /above 19500/],
]) {
  test(`an override that is ${name} is ignored, with a note`, () => {
    const limits = resolveLimits({ ...base(), override }, today);
    assert.equal(limits.failAt, 19500);
    assert.equal(limits.override, null);
    assert.match(limits.notes[0], pattern);
  });
}

test('files are counted and ranked by folder', () => {
  const dist = makeDist({ '.': 2, images: 1, 'images/og': 5, 'images/worlds/2026': 7, _astro: 4, 'blocks/0001': 1 });
  const counts = countFiles(dist);
  assert.equal(counts.total, 20);
  assert.deepEqual(counts.top, [['images/', 13], ['_astro/', 4], ['(files at the top level)', 2], ['blocks/', 1]]);
  assert.deepEqual(counts.second, [['images/worlds/', 7], ['images/og/', 5], ['blocks/0001/', 1]]);
});

test('the report names the count, the room left and the largest folders', () => {
  const dist = makeDist({ images: 3, 'images/og': 2, pages: 1 });
  const { counts, limits, result } = runBudget({ dist, config: { limit: 10, failAt: 8, warnAt: 5, override: null }, today, log: () => {} });
  assert.equal(result.status, 'warn');
  const text = report(counts, limits, result);
  assert.match(text, /Files in the upload: 6 of 10 allowed \(4 to spare\)/);
  assert.match(text, /^\s+5 {2}images\/$/m);
  const md = markdown(counts, limits, result);
  assert.match(md, /## Pages file budget: getting close to the limit/);
  assert.match(md, /\| `images\/` \| 5 \|/);
  assert.match(md, /\| `images\/og\/` \| 2 \|/);
});

test('a missing dist is an error', () => {
  assert.throws(() => runBudget({ dist: path.join(os.tmpdir(), 'no-such-dist-here'), config: base(), log: () => {} }), /Build first/);
});

test('the change delta counts static files and leaves offloaded folders out', () => {
  const answers = {
    A: 'public/images/og/a.png\npublic/images/og/b.png\npublic/images/art-v2/v2/new.webp\npublic/games/x/index.html\n',
    D: 'public/old/gone.png\n',
  };
  const exec = (cmd, args) => answers[args.find((arg) => arg.startsWith('--diff-filter=')).split('=')[1]];
  const delta = staticDelta('base', 'head', { exec, offloaded: ['/images/art-v2/'] });
  assert.equal(delta.added, 3);
  assert.equal(delta.removed, 1);
  assert.deepEqual(delta.folders, [['public/images/og', 2], ['public/games/x', 1]]);
});
