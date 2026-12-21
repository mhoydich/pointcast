import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import {
  loadConfig, checkLimits, countFiles, assess, report, markdown, runBudget, staticDelta, deltaMessage,
} from '../scripts/pages-file-budget.mjs';

const limits = { limit: 20000, warnAt: 18000 };

function makeDist(spec) {
  const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'budget-'));
  for (const [dir, count] of Object.entries(spec)) {
    fs.mkdirSync(path.join(dist, dir), { recursive: true });
    for (let i = 0; i < count; i += 1) fs.writeFileSync(path.join(dist, dir, `f${i}.txt`), '');
  }
  return dist;
}

// A copy of the script beside its own numbers, so the command line can be run
// against small folders. The script reads the json next to it.
function makeRepo(numbers, distSpec) {
  const repo = fs.mkdtempSync(path.join(os.tmpdir(), 'budget-repo-'));
  fs.mkdirSync(path.join(repo, 'scripts'));
  fs.copyFileSync('scripts/pages-file-budget.mjs', path.join(repo, 'scripts/pages-file-budget.mjs'));
  fs.writeFileSync(path.join(repo, 'scripts/pages-file-budget.json'), JSON.stringify(numbers));
  fs.renameSync(makeDist(distSpec), path.join(repo, 'dist'));
  return repo;
}

function runCli(repo) {
  const out = path.join(repo, 'github-output');
  const summary = path.join(repo, 'github-summary.md');
  const run = spawnSync('node', ['scripts/pages-file-budget.mjs', 'dist'], {
    cwd: repo, encoding: 'utf8', env: { ...process.env, GITHUB_OUTPUT: out, GITHUB_STEP_SUMMARY: summary, GITHUB_ACTIONS: 'true' },
  });
  return { ...run, output: fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '', summary: fs.existsSync(summary) ? fs.readFileSync(summary, 'utf8') : '' };
}

test('the repo numbers are valid, and the limit is one Cloudflare states for a plan', () => {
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
  assert.deepEqual(counts.skipped, []);
});

test('the count leaves out exactly what Cloudflare\'s uploader leaves out', () => {
  const dist = makeDist({ '.': 2, a: 3, functions: 2, '.wrangler': 1, 'a/node_modules/x': 4, 'a/.git': 1 });
  for (const name of ['_headers', '_redirects', '_routes.json', '_worker.js', '.DS_Store']) fs.writeFileSync(path.join(dist, name), '');
  fs.writeFileSync(path.join(dist, 'a/.DS_Store'), '');
  // The same names below the top are ordinary files, and are counted.
  fs.writeFileSync(path.join(dist, 'a/_headers'), '');
  fs.mkdirSync(path.join(dist, 'a/functions'));
  fs.writeFileSync(path.join(dist, 'a/functions/api.js'), '');
  // wrangler follows links: a link to a file is a file, a link to nothing is skipped.
  fs.symlinkSync(path.join(dist, 'f0.txt'), path.join(dist, 'link.txt'));
  fs.symlinkSync(path.join(dist, 'nowhere'), path.join(dist, 'broken.txt'));
  const counts = countFiles(dist);
  assert.equal(counts.total, 2 + 3 + 1 + 1 + 1); // top, a/, a/_headers, a/functions/api.js, link.txt
  assert.deepEqual(counts.skipped, ['.DS_Store', '.wrangler', '_headers', '_redirects', '_routes.json', '_worker.js', 'a/.DS_Store', 'a/.git', 'a/node_modules', 'functions']);
});

test('the report names the count, the room left, the largest folders and what was left out', () => {
  const dist = makeDist({ images: 3, 'images/og': 2, pages: 1 });
  fs.writeFileSync(path.join(dist, '_redirects'), '');
  const { counts, limits: used, result } = runBudget({ dist, config: { limit: 10, warnAt: 5 }, log: () => {} });
  assert.equal(result.status, 'warn');
  const text = report(counts, used, result);
  assert.match(text, /Files in the upload: 6 of 10 allowed \(4 to spare\)/);
  assert.match(text, /Not counted, because Cloudflare's uploader leaves them out: _redirects\./);
  assert.match(text, /^\s+5 {2}images\/$/m);
  const md = markdown(counts, used, result);
  assert.match(md, /## Pages file count: close to the limit/);
  assert.match(md, /\| `images\/` \| 5 \|/);
  assert.match(md, /\| `images\/og\/` \| 2 \|/);
});

test('a missing dist is an error', () => {
  assert.throws(() => runBudget({ dist: path.join(os.tmpdir(), 'no-such-dist-here'), config: limits, log: () => {} }), /Build first/);
});

// --- from the command line, as the deploy runs it ------------------------------

test('command line, room to spare: exit 0, no annotation', () => {
  const run = runCli(makeRepo({ limit: 10, warnAt: 5 }, { a: 3 }));
  assert.equal(run.status, 0, run.stderr);
  assert.equal(run.output, 'files=3\nheadroom=7\nstatus=ok\nnote=3 of 10 (7 to spare)\n');
  assert.match(run.summary, /## Pages file count: room to spare/);
  assert.doesNotMatch(run.stdout, /::warning|::error/);
});

test('command line, close to the limit: exit 0 with a warning', () => {
  const run = runCli(makeRepo({ limit: 10, warnAt: 5 }, { a: 4, 'b/c': 6 }));
  assert.equal(run.status, 0, run.stderr);
  assert.equal(run.output, 'files=10\nheadroom=0\nstatus=warn\nnote=10 of 10 (0 to spare)\n');
  assert.match(run.stdout, /^::warning title=Pages file count::10 files in dist: 0 below the Cloudflare Pages limit of 10\./m);
  assert.doesNotMatch(run.stdout, /::error/);
  assert.match(run.summary, /## Pages file count: close to the limit/);
});

test('command line, over the limit: exit 1 with an error that says by how much', () => {
  const run = runCli(makeRepo({ limit: 10, warnAt: 5 }, { a: 4, 'b/c': 8 }));
  assert.equal(run.status, 1);
  assert.equal(run.output, 'files=12\nheadroom=-2\nstatus=fail\nnote=12 of 10 (2 too many)\n');
  assert.match(run.stdout, /^::error title=Pages file count::12 files in dist: 2 over the Cloudflare Pages limit of 10\. Cloudflare will refuse this upload/m);
  assert.match(run.stdout, /12 of 10 allowed \(2 too many\)/);
  assert.match(run.summary, /## Pages file count: over the limit/);
});

test('command line, no dist: exit 1 and says to build first', () => {
  const repo = makeRepo({ limit: 10, warnAt: 5 }, { a: 1 });
  fs.rmSync(path.join(repo, 'dist'), { recursive: true });
  const run = runCli(repo);
  assert.equal(run.status, 1);
  assert.match(run.stderr, /Build first/);
  assert.equal(run.output, '');
});

// --- what a pull request adds --------------------------------------------------

test('the change delta counts files added to and removed from public/, and how many are media', () => {
  const answers = {
    A: ['public/images/og/a.png', 'public/images/og/b.PNG', 'public/reel/v/1.mp4', 'public/art/café.png', 'public/art/mark.svg', 'public/games/x/index.html', 'public/games/x/game.js'],
    D: ['public/old/gone.png'],
  };
  const calls = [];
  const exec = (cmd, args) => { calls.push(args); return answers[args.find((arg) => arg.startsWith('--diff-filter=')).split('=')[1]].join('\0') + '\0'; };
  const delta = staticDelta('base', 'head', { exec });
  assert.ok(calls.every((args) => args.includes('-z')), 'git is asked for NUL-separated names');
  assert.equal(delta.added, 7);
  assert.equal(delta.removed, 1);
  assert.equal(delta.media, 5);
  assert.deepEqual(delta.folders, [['public/art/café.png', 1], ['public/art/mark.svg', 1], ['public/games/x', 2], ['public/images/og', 2], ['public/reel/v', 1]].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])));
  const message = deltaMessage(delta, limits);
  assert.match(message, /adds 7 and removes 1 files in public\//);
  assert.match(message, /5 are images, video or audio/);
  assert.match(message, /limited to 20,000 files/);
  assert.match(message, /Mostly in: public\/games\/x \(2\)/);
});

test('a name git would otherwise quote is counted as the image it is, in a real repository', () => {
  const repo = fs.mkdtempSync(path.join(os.tmpdir(), 'budget-git-'));
  const git = (...args) => spawnSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@example.invalid', '-c', 'commit.gpgsign=false', ...args], { cwd: repo, encoding: 'utf8' });
  git('init', '-q');
  fs.mkdirSync(path.join(repo, 'public/art'), { recursive: true });
  fs.writeFileSync(path.join(repo, 'public/keep.txt'), 'a');
  git('add', '-A'); git('commit', '-q', '-m', 'one');
  fs.writeFileSync(path.join(repo, 'public/art/café.png'), 'b');
  fs.writeFileSync(path.join(repo, 'outside.png'), 'c');
  git('add', '-A'); git('commit', '-q', '-m', 'two');
  const delta = staticDelta('HEAD^1', 'HEAD', { cwd: repo });
  assert.deepEqual(delta, { added: 1, removed: 0, media: 1, folders: [['public/art/café.png', 1]] });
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
  assert.match(step, /^ {8}continue-on-error: true$/m);
  assert.match(step, /^ {8}run: node scripts\/pages-file-budget\.mjs dist$/m);
  // No later step may be made to depend on the count having passed.
  assert.doesNotMatch(workflow, /steps\.budget\.(outcome|conclusion)/);
});

// The block from scripts/deploy.sh itself, run under the script's own shell
// options against a folder that is over the limit.
function runFallbackBlock(repo) {
  const script = fs.readFileSync('scripts/deploy.sh', 'utf8');
  assert.match(script, /^set -euo pipefail$/m);
  const block = script.match(/^if \[ -f scripts\/pages-file-budget\.mjs \]; then\n[\s\S]*?\nfi$/m);
  assert.ok(block, 'the file count block is in scripts/deploy.sh');
  const shell = `set -euo pipefail\nsay() { echo "[say] $*"; }\nLOG="$PWD/deploy"\n: > "$LOG.build"\n${block[0]}\necho "carried on to the upload"\n`;
  return spawnSync('bash', ['-c', shell], { cwd: repo, encoding: 'utf8' });
}

test('the fallback script counts after its gate and before the upload', () => {
  const script = fs.readFileSync('scripts/deploy.sh', 'utf8');
  const gate = script.indexOf('GATE: only $files files');
  const budget = script.indexOf('pages-file-budget.mjs dist');
  const upload = script.indexOf('pages deploy dist');
  assert.ok(gate > 0 && budget > gate && upload > budget, 'order: gate, file count, upload');
});

test('the fallback script says so when over the limit, and carries on', () => {
  const run = runFallbackBlock(makeRepo({ limit: 10, warnAt: 5 }, { a: 12 }));
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /\[say\] FILE COUNT: over the Cloudflare Pages limit/);
  assert.match(run.stdout, /\[say\] Files in the upload: 12 of 10 allowed \(2 too many\)\./);
  assert.match(run.stdout, /carried on to the upload$/m);
});

test('the fallback script carries on when the count itself breaks', () => {
  const repo = makeRepo({ limit: 10, warnAt: 5 }, { a: 2 });
  fs.writeFileSync(path.join(repo, 'scripts/pages-file-budget.mjs'), 'throw new Error("broken");\n');
  const run = runFallbackBlock(repo);
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /\[say\] FILE COUNT:/);
  assert.match(run.stdout, /carried on to the upload$/m);
});

test('the fallback script skips the count on a release from before the script existed', () => {
  const repo = makeRepo({ limit: 10, warnAt: 5 }, { a: 2 });
  fs.rmSync(path.join(repo, 'scripts'), { recursive: true });
  const run = runFallbackBlock(repo);
  assert.equal(run.status, 0, run.stderr);
  assert.equal(run.stdout, 'carried on to the upload\n');
});
