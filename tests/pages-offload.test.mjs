import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  loadConfig, validateConfig, redirectLine, stage, status, verify, readManifest, MANIFEST,
} from '../scripts/pages-offload.mjs';

const config = () => validateConfig({
  host: 'https://archive.example.test',
  project: 'site-archive',
  branch: 'main',
  prefixes: ['/images/worlds/2026/', '/images/art/'],
  extra: [{ from: 'media/reel', to: '/reel/v/' }],
});

function put(root, rel, body) {
  const file = path.join(root, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, body);
}

// A small repo: dist/ as built, media/ outside the build, and an empty archive path.
function makeRepo() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'offload-'));
  const dist = path.join(root, 'dist');
  put(dist, 'index.html', '<p>home</p>');
  put(dist, '_redirects', '/rss  /feed.xml  302\n/old/*  /new/:splat  301\n');
  put(dist, 'images/worlds/2026/a.webp', 'AAAA');
  put(dist, 'images/worlds/2026/b.webp', 'BBBBBB');
  put(dist, 'images/worlds/2026/manifest.json', '{"n":2}');
  put(dist, 'images/worlds/keep.webp', 'KEEP');
  put(dist, 'images/art/source/one.webp', 'ONE');
  put(dist, 'images/logo.png', 'LOGO');
  put(root, 'media/reel/01.mp4', 'MOVIE');
  put(root, 'media/reel/01.jpg', 'POSTER');
  return { root, dist, archive: path.join(root, 'out', 'archive') };
}

// A host that serves a folder the way the archive project would.
function fakeHost(folder, { missing = [], wrongSize = [], wrongType = [], wrongBytes = [], down = false } = {}) {
  const types = { '.webp': 'image/webp', '.json': 'application/json', '.png': 'image/png', '.mp4': 'video/mp4', '.jpg': 'image/jpeg' };
  const calls = [];
  const fetchImpl = async (url, init = {}) => {
    const rel = decodeURIComponent(new URL(url).pathname);
    calls.push(`${init.method || 'GET'} ${rel}`);
    if (down) throw Object.assign(new Error('fetch failed'), { cause: { code: 'ENOTFOUND' } });
    const file = path.join(folder, rel);
    if (missing.includes(rel) || !fs.existsSync(file)) return new Response(null, { status: 404 });
    const body = wrongBytes.includes(rel) ? Buffer.from('x'.repeat(fs.statSync(file).size)) : fs.readFileSync(file);
    const headers = {
      'content-type': wrongType.includes(rel) ? 'text/html' : types[path.extname(rel)],
      'content-length': String(wrongSize.includes(rel) ? body.length + 1 : body.length),
    };
    return new Response(init.method === 'HEAD' ? null : body, { status: 200, headers });
  };
  return { fetchImpl, calls };
}

const quiet = () => {};
const once = { tries: 1, wait: 0 };
const staged = () => {
  const repo = makeRepo();
  const result = stage({ ...repo, config: config(), log: quiet });
  return { ...repo, result };
};

test('config: a real host, a separate project, narrow folders', () => {
  const good = config();
  assert.equal(good.host, 'https://archive.example.test');
  const bad = (change, pattern) => assert.throws(() => validateConfig({ ...config(), ...change }), pattern, JSON.stringify(change));
  bad({ host: 'http://archive.example.test' }, /https origin/);
  bad({ host: 'https://archive.example.test/' }, /https origin/);
  bad({ host: 'https://archive.example.test/files' }, /https origin/);
  bad({ project: 'pointcast' }, /must not be the main site/);
  bad({ project: 'Bad Name' }, /"project"/);
  bad({ branch: '' }, /"branch"/);
  for (const prefix of ['/images/', '/', 'images/art/', '/images/art', '/images/../secret/', '/images//art/', '/*/art/']) {
    bad({ prefixes: [prefix] }, /must look like/);
  }
  bad({ prefixes: ['/images/art/', '/images/art/source/'] }, /is inside/);
  bad({ prefixes: ['/images/art/', '/images/art/'] }, /listed twice/);
  bad({ extra: [{ from: '../elsewhere', to: '/reel/v/' }] }, /must be a folder in the repo/);
  bad({ extra: [{ from: 'public/reel/v', to: '/reel/v/' }] }, /under "prefixes" instead/);
  bad({ extra: [{ from: 'media/reel', to: '/images/art/' }] }, /listed twice/);
  assert.deepEqual(validateConfig({ ...config(), extra: undefined }).extra, []);
});

test('each old URL redirects to the same path on the archive', () => {
  assert.equal(redirectLine(config(), '/images/art/'), '/images/art/*  https://archive.example.test/images/art/:splat  302');
});

test('stage: listed folders leave dist, extras are copied, everything else stays', () => {
  const { root, dist, archive, result } = staged();

  assert.equal(result.moved, 4);
  assert.equal(result.copied, 2);
  assert.equal(result.count, 6);
  assert.deepEqual(result.samples, ['/images/worlds/2026/a.webp', '/images/art/source/one.webp']);

  assert.ok(!fs.existsSync(path.join(dist, 'images/worlds/2026')), 'emptied folder is removed');
  assert.ok(!fs.existsSync(path.join(dist, 'images/art')), 'emptied folder is removed');
  assert.ok(fs.existsSync(path.join(dist, 'images/worlds/keep.webp')), 'a sibling outside the list stays');
  assert.ok(fs.existsSync(path.join(dist, 'images/logo.png')));
  assert.ok(fs.existsSync(path.join(dist, 'index.html')));
  assert.ok(fs.existsSync(path.join(root, 'media/reel/01.mp4')), 'extras are copied, not moved');

  assert.equal(fs.readFileSync(path.join(archive, 'images/worlds/2026/b.webp'), 'utf8'), 'BBBBBB');
  assert.equal(fs.readFileSync(path.join(archive, 'images/art/source/one.webp'), 'utf8'), 'ONE');
  assert.equal(fs.readFileSync(path.join(archive, 'reel/v/01.mp4'), 'utf8'), 'MOVIE');
  assert.match(fs.readFileSync(path.join(archive, '_headers'), 'utf8'), /^\/\*\n {2}Cache-Control: public, max-age=86400/m);
  assert.match(fs.readFileSync(path.join(archive, 'index.html'), 'utf8'), /noindex/);
  assert.ok(fs.existsSync(path.join(archive, '404.html')), 'so a missing file answers 404, not 200 with the index page');

  const manifest = readManifest(archive);
  assert.equal(manifest.count, 6);
  assert.deepEqual(manifest.files.map((f) => f.path), [
    '/images/art/source/one.webp', '/images/worlds/2026/a.webp', '/images/worlds/2026/b.webp',
    '/images/worlds/2026/manifest.json', '/reel/v/01.jpg', '/reel/v/01.mp4',
  ]);
  assert.equal(manifest.files[1].size, 4);
  assert.match(manifest.files[1].sha256, /^[0-9a-f]{64}$/);
});

test('stage: redirects for the moved folders go after the existing rules; extras get none', () => {
  const { dist } = staged();
  const lines = fs.readFileSync(path.join(dist, '_redirects'), 'utf8').trimEnd().split('\n');
  assert.equal(lines[0], '/rss  /feed.xml  302');
  assert.equal(lines[1], '/old/*  /new/:splat  301');
  assert.deepEqual(lines.slice(-2), ['/images/worlds/2026/', '/images/art/'].map((prefix) => redirectLine(config(), prefix)));
  assert.ok(!lines.some((line) => line.startsWith('/reel/')));
});

test('stage: the same files give the same digest, a changed file gives another', () => {
  const first = staged();
  const second = staged();
  assert.equal(first.result.digest, second.result.digest);
  const third = makeRepo();
  put(third.dist, 'images/worlds/2026/a.webp', 'AAAB');
  assert.notEqual(stage({ ...third, config: config(), log: quiet }).digest, first.result.digest);
});

test('stage: a listed folder with no files stops the run before anything moves', () => {
  const repo = makeRepo();
  fs.rmSync(path.join(repo.dist, 'images/art'), { recursive: true });
  assert.throws(() => stage({ ...repo, config: config(), log: quiet }), /\/images\/art\/ is listed .* holds no files there.*must stay in public/s);
  assert.ok(fs.existsSync(path.join(repo.dist, 'images/worlds/2026/a.webp')), 'dist is as it was');
  assert.ok(!fs.existsSync(repo.archive));
});

test('stage: refuses a missing dist, a used archive folder, an archive inside dist and an oversized file', () => {
  const repo = makeRepo();
  assert.throws(() => stage({ ...repo, dist: path.join(repo.root, 'nope'), config: config(), log: quiet }), /Build first/);
  assert.throws(() => stage({ ...repo, archive: path.join(repo.dist, 'archive'), config: config(), log: quiet }), /outside dist/);
  put(repo.archive, 'stale.txt', 'old');
  assert.throws(() => stage({ ...repo, config: config(), log: quiet }), /is not empty/);
  fs.rmSync(repo.archive, { recursive: true });
  const big = path.join(repo.dist, 'images/art/source/big.webp');
  fs.closeSync(fs.openSync(big, 'w'));
  fs.truncateSync(big, 25 * 1024 * 1024 + 1);
  assert.throws(() => stage({ ...repo, config: config(), log: quiet }), /big\.webp is 25\.0 MB/);
  assert.ok(fs.existsSync(path.join(repo.dist, 'images/worlds/2026/a.webp')), 'dist is as it was');
});

test('status: current when the live archive has this exact set, stale otherwise', async () => {
  const { archive } = staged();
  assert.equal(await status({ archive, config: config(), fetchImpl: fakeHost(archive).fetchImpl, log: quiet, ...once }), 'current');

  const older = staged();
  put(older.archive, MANIFEST, JSON.stringify({ digest: 'something-else', count: 0, files: [] }));
  assert.equal(await status({ archive, config: config(), fetchImpl: fakeHost(older.archive).fetchImpl, log: quiet, ...once }), 'stale');
  assert.equal(await status({ archive, config: config(), fetchImpl: fakeHost(archive, { missing: [`/${MANIFEST}`] }).fetchImpl, log: quiet, ...once }), 'stale');
  assert.equal(await status({ archive, config: config(), fetchImpl: fakeHost(archive, { down: true }).fetchImpl, log: quiet, ...once }), 'stale');
});

test('verify: passes when every file is served; checks each by HEAD and one per folder in full', async () => {
  const { archive } = staged();
  const { fetchImpl, calls } = fakeHost(archive);
  const result = await verify({ archive, config: config(), fetchImpl, log: quiet, ...once });
  assert.equal(result.count, 6);
  assert.equal(calls.filter((call) => call.startsWith('HEAD ')).length, 6);
  assert.deepEqual(calls.filter((call) => call.startsWith('GET ')).sort(), [`GET /${MANIFEST}`, 'GET /images/art/source/one.webp', 'GET /images/worlds/2026/a.webp', 'GET /reel/v/01.jpg'].sort());
});

for (const [name, fault, pattern] of [
  ['missing', { missing: ['/images/worlds/2026/b.webp'] }, /b\.webp: HTTP 404/],
  ['a different size', { wrongSize: ['/reel/v/01.mp4'] }, /01\.mp4: size 6 on the archive, 5 in this build/],
  ['the wrong content type', { wrongType: ['/images/worlds/2026/a.webp'] }, /content type text\/html, expected image\/webp/],
  ['different bytes of the same size', { wrongBytes: ['/images/worlds/2026/a.webp'] }, /differs from this build, byte for byte/],
]) {
  test(`verify: fails when one file is ${name}`, async () => {
    const { archive } = staged();
    await assert.rejects(
      verify({ archive, config: config(), fetchImpl: fakeHost(archive, fault).fetchImpl, log: quiet, ...once }),
      (error) => pattern.test(error.message) && /The main site was not deployed/.test(error.message),
    );
  });
}

test('verify: fails when the live archive is an older set, or cannot be reached', async () => {
  const { archive } = staged();
  const older = staged();
  put(older.archive, MANIFEST, JSON.stringify({ digest: 'something-else', count: 0, files: [] }));
  await assert.rejects(verify({ archive, config: config(), fetchImpl: fakeHost(older.archive).fetchImpl, log: quiet, ...once }), /older set of files/);
  await assert.rejects(verify({ archive, config: config(), fetchImpl: fakeHost(archive, { down: true }).fetchImpl, log: quiet, ...once }), /ENOTFOUND/);
});

// --- the real configuration ---------------------------------------------------

test('the repo configuration is valid and names folders that exist', () => {
  const real = loadConfig();
  assert.notEqual(real.project, 'pointcast');
  for (const prefix of real.prefixes) {
    const dir = path.join('public', prefix);
    assert.ok(fs.existsSync(dir) && fs.readdirSync(dir).length > 0, `${dir} is listed in scripts/pages-offload.json but is not in the repo`);
    assert.ok(redirectLine(real, prefix).length < 1000, 'Pages allows 1,000 characters per redirect');
  }
  for (const entry of real.extra) {
    assert.ok(fs.existsSync(entry.from) && fs.readdirSync(entry.from).length > 0, `${entry.from} is listed under "extra" but is not in the repo`);
    assert.ok(!fs.existsSync(path.join('public', entry.to)), `${entry.to} must not also exist in public/`);
  }
});

test('public/_redirects leaves the archived folders alone and stays within the Pages limits', () => {
  const real = loadConfig();
  const rules = fs.readFileSync('public/_redirects', 'utf8').split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('#'));
  const dynamic = rules.filter((rule) => /[*]|\/:/.test(rule.split(/\s+/)[0]));
  assert.ok(dynamic.length + real.prefixes.length <= 100, 'Pages allows 100 dynamic redirects');
  assert.ok(rules.length + real.prefixes.length <= 2100, 'Pages allows 2,100 redirects');
  for (const rule of rules) {
    const source = rule.split(/\s+/)[0].replace(/\*$/, '');
    for (const folder of [...real.prefixes, ...real.extra.map((entry) => entry.to)]) {
      assert.ok(!folder.startsWith(source) && !source.startsWith(folder), `${rule} overlaps the archived folder ${folder}`);
    }
  }
});

test('the reel loads its media from the archive host named in the configuration', () => {
  const real = loadConfig();
  const reel = real.extra.find((entry) => entry.from === 'media/reel/v');
  assert.ok(reel, 'media/reel/v is archived');
  const page = fs.readFileSync('public/reel/index.html', 'utf8');
  const base = page.match(/const M="([^"]+)"/)?.[1];
  assert.equal(base, `${real.host}${reel.to}`);
  assert.ok(!page.includes('cdn.jsdelivr.net/gh/'), 'jsDelivr refuses files from a repo this large (403, "Package size exceeded")');
});

// --- the deploy paths use it in the right order -------------------------------

function inOrder(text, marks, where) {
  let at = -1;
  for (const mark of marks) {
    const found = text.indexOf(mark, at + 1);
    assert.ok(found > at, `${where}: "${mark}" is missing or out of order`);
    at = found;
  }
}

test('the deploy workflow checks the archive before it uploads the main site', () => {
  const workflow = fs.readFileSync('.github/workflows/cloudflare-pages.yml', 'utf8');
  inOrder(workflow, [
    'name: Gate the build',
    'pages-offload.mjs stage dist',
    'pages-file-budget.mjs dist',
    'pages-offload.mjs status',
    'pages deploy pages-archive',
    'pages-offload.mjs verify',
    'pages deploy dist',
    'name: Smoke test pointcast.xyz',
  ], 'cloudflare-pages.yml');
});

test('the fallback script takes the same steps in the same order', () => {
  const script = fs.readFileSync('scripts/deploy.sh', 'utf8');
  inOrder(script, [
    'GATE: only $files files',
    'pages-offload.mjs stage dist',
    'pages-file-budget.mjs dist',
    'dry run, stopping before deploy',
    'pages-offload.mjs status',
    'pages deploy pages-archive',
    'pages-offload.mjs verify',
    'pages deploy dist',
    '# --- smoke',
  ], 'deploy.sh');
});
