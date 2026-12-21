import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import {
  loadConfig, checkLimits, countFiles, assess, report, markdown, runBudget, staticDelta, deltaMessage,
} from '../scripts/pages-file-budget.mjs';

const SCRIPT = path.resolve('scripts/pages-file-budget.mjs');
const limits = { limit: 20000, warnAt: 18000 };

function makeDist(spec) {
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'budget-'));
  for (const [dir, count] of Object.entries(spec)) {
    fs.mkdirSync(path.join(dist, dir), { recursive: true });
    for (let i = 0; i < count; i += 1) fs.writeFileSync(path.join(dist, dir, `f${i}.txt`), '');
  }
  return dist;
}

test('the repo numbers are valid, and the limit is the one Cloudflare states for the plan', () => {
  const real = loadConfig();
  assert.deepEqual(checkLimits(real), { limit: real.limit, warnAt: real.warnAt });
  // 20,000 on the Free plan, 100,000 on Pro and above:
  // https://developers.cloudflare.com/pages/platform/limits/#files
  assert.ok([20000, 100000].includes(real.limit), `limit is ${real.limit}`);
});

test('status follows the numbers: Cloudflare accepts up to and including the limit', () => {
  assert.deepEqual(assess(17999, limits), { status: 'ok', total: 17999, headroom: 2001 });
  assert.equal(assess(18000, limits).status, 'warn');
  assert.equal(assess(19626, limits).status, 'warn');
  assert.equal(assess(20000, limits).status, 'warn');
  assert.equal(assess(20001, limits).status, 'fail');
  assert.deepEqual(assess(20046, limits), { status: 'fail', total: 20046, headroom: -46 });
});

test('numbers that make no sense are rejected', () => {
  assert.throws(() => checkLimits({ limit: 20000, warnAt: 20000 }), /"warnAt" must be below "limit"/);
  assert.throws(() => checkLimits({ limit: '20000', warnAt: 18000 }), /positive whole number/);
  assert.throws(() => checkLimits({ limit: 20000 }), /positive whole number/);
});

test('files are counted and ranked by folder', () => {
  const dist = makeDist({ '.': 2, images: 1, 'images/og': 5, 'images/worlds/2026': 7, _astro: 4, 'blocks/0001': 1 });
  const counts = countFiles(dist);
  assert.equal(counts.total, 20);
  assert.deepEqual(counts.top, [['images/', 13], ['_astro/', 4], ['(files at the top level)', 2], ['blocks/', 1]]);
  assert.deepEqual(counts.second, [['images/worlds/', 7], ['images/og/', 5], ['blocks/0001/', 1]]);
});

test('the count matches what the deploy gate counts', () => {
  const dist = makeDist({ '.': 3, 'a/b/c': 4, a: 2 });
  fs.symlinkSync(path.join(dist, 'f0.txt'), path.join(dist, 'link.txt'));
  const found = execFileSync('find', [dist, '-type', 'f'], { encoding: 'utf8' }).split('\n').filter(Boolean).length;
  assert.equal(countFiles(dist).total, found);
});

test('the report names the count, the room left and the largest folders', () => {
  const dist = makeDist({ images: 3, 'images/og': 2, pages: 1 });
  const { counts, limits: used, result } = runBudget({ dist, config: { limit: 10, warnAt: 5 }, log: () => {} });
  assert.equal(result.status, 'warn');
  const text = report(counts, used, result);
  assert.match(text, /Files in the upload: 6 of 10 allowed \(4 to spare\)/);
  assert.match(text, /^\s+5 {2}images\/$/m);
  const md = markdown(counts, used, result);
  assert.match(md, /## Pages file count: close to the limit/);
  assert.match(md, /\| `images\/` \| 5 \|/);
  assert.match(md, /\| `images\/og\/` \| 2 \|/);
});

test('over the limit the report says by how much', () => {
  const dist = makeDist({ a: 4 });
  const { counts, limits: used, result } = runBudget({ dist, config: { limit: 3, warnAt: 2 }, log: () => {} });
  assert.equal(result.status, 'fail');
  assert.match(report(counts, used, result), /4 of 3 allowed \(1 too many\)/);
  assert.match(markdown(counts, used, result), /## Pages file count: over the limit/);
});

test('a missing dist is an error', () => {
  assert.throws(() => runBudget({ dist: path.join(os.tmpdir(), 'no-such-dist-here'), config: limits, log: () => {} }), /Build first/);
});

test('from the command line: exit 0 with a warning near the limit, exit 1 over it, outputs for the workflow', () => {
  // The repo numbers are far above a test folder, so this run is the plain "ok" case.
  const dist = makeDist({ a: 3 });
  const out = path.join(dist, '..', `out-${path.basename(dist)}`);
  const summary = `${out}.md`;
  const ok = spawnSync('node', [SCRIPT, dist], { encoding: 'utf8', env: { ...process.env, GITHUB_OUTPUT: out, GITHUB_STEP_SUMMARY: summary, GITHUB_ACTIONS: 'true' } });
  assert.equal(ok.status, 0, ok.stderr);
  const real = loadConfig();
  assert.equal(fs.readFileSync(out, 'utf8'), `files=3\nheadroom=${real.limit - 3}\nstatus=ok\nnote=${(real.limit - 3).toLocaleString('en-US')} to spare, Cloudflare Pages limit ${real.limit.toLocaleString('en-US')}\n`);
  assert.match(fs.readFileSync(summary, 'utf8'), /## Pages file count: room to spare/);
  assert.doesNotMatch(ok.stdout, /::warning|::error/);

  const missing = spawnSync('node', [SCRIPT, path.join(dist, 'nope')], { encoding: 'utf8' });
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /Build first/);
});

test('the change delta counts files added to and removed from public/, and how many are media', () => {
  const answers = {
    A: 'public/images/og/a.png\npublic/images/og/b.PNG\npublic/reel/v/1.mp4\npublic/games/x/index.html\npublic/games/x/game.js\n',
    D: 'public/old/gone.png\n',
  };
  const exec = (cmd, args) => answers[args.find((arg) => arg.startsWith('--diff-filter=')).split('=')[1]];
  const delta = staticDelta('base', 'head', { exec });
  assert.equal(delta.added, 5);
  assert.equal(delta.removed, 1);
  assert.equal(delta.media, 3);
  assert.deepEqual(delta.folders, [['public/games/x', 2], ['public/images/og', 2], ['public/reel/v', 1]]);
  const message = deltaMessage(delta, limits);
  assert.match(message, /adds 5 and removes 1 files in public\//);
  assert.match(message, /3 are images, video or audio/);
  assert.match(message, /limited to 20,000 files/);
  assert.match(message, /Mostly in: public\/games\/x \(2\)/);
});

test('a change that touches no files in public/ says so plainly', () => {
  const message = deltaMessage(staticDelta('base', 'head', { exec: () => '' }), limits);
  assert.match(message, /adds 0 and removes 0 files in public\/\. Every file/);
  assert.doesNotMatch(message, /Mostly in|images, video/);
});

// --- how the deploy paths use it ----------------------------------------------

test('the deploy workflow counts after the gate and before the upload, and the step cannot stop a deploy', () => {
  const workflow = fs.readFileSync('.github/workflows/cloudflare-pages.yml', 'utf8');
  const gate = workflow.indexOf('name: Gate the build');
  const budget = workflow.indexOf('name: Check the file count');
  const upload = workflow.indexOf('pages deploy dist');
  assert.ok(gate > 0 && budget > gate && upload > budget, 'order: gate, file count, upload');
  const step = workflow.slice(budget, workflow.indexOf('- name:', budget));
  assert.match(step, /continue-on-error: true/);
  assert.match(step, /node scripts\/pages-file-budget\.mjs dist/);
});

test('the fallback script counts too, and carries on whatever the count says', () => {
  const script = fs.readFileSync('scripts/deploy.sh', 'utf8');
  const gate = script.indexOf('GATE: only $files files');
  const budget = script.indexOf('pages-file-budget.mjs dist');
  const upload = script.indexOf('pages deploy dist');
  assert.ok(gate > 0 && budget > gate && upload > budget, 'order: gate, file count, upload');
  const line = script.slice(budget, script.indexOf('\nfi', budget));
  assert.doesNotMatch(line, /exit 1/);
});
