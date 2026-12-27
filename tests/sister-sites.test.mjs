import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { WRANGLER, check, fileFor, filesIn, lookOver, mainScript, mistakes, names, pathFor, plain, read, ready, same, which } from '../scripts/sister-sites.mjs';

const site = (more = {}) => ({ name: 'A', address: 'https://a.example', repo: 'mhoydich/a', commit: 'a'.repeat(40), folder: '.', build: 'x', settings: {}, output: 'dist', project: 'a', atLeast: 2, pages: { '/': 'hello' }, ...more });
function folder(files) {
  const at = mkdtempSync(join(tmpdir(), 'sister-test-'));
  for (const [name, text] of Object.entries(files)) { mkdirSync(join(at, name, '..'), { recursive: true }); writeFileSync(join(at, name), text); }
  return at;
}

test('every site in the list can be used, and no two share an address or a project', () => {
  const sites = names().map((name) => read(name));
  assert.ok(sites.length >= 3);
  for (const key of ['address', 'project']) assert.equal(new Set(sites.map((s) => s[key])).size, sites.length);
});

test('a site can\'t name a branch, someone else\'s repository, a folder outside, or a secret', () => {
  assert.deepEqual(mistakes(site()), []);
  for (const more of [{ commit: 'main' }, { commit: 'abc1234' }, { repo: 'someone/else' }, { folder: '../x' }, { output: '/etc' }, { address: 'http://a.example' }, { pages: {} }, { settings: { API_KEY: 'x' } }]) {
    assert.equal(mistakes(site(more)).length, 1, JSON.stringify(more));
  }
});

test('only the sites whose file changed are done', () => {
  const all = ['a', 'b', 'c'];
  const changed = (files) => () => files;
  assert.deepEqual(which({ before: 'x', all, changed: changed(['sister-sites/b.json', 'src/a.json']) }), ['b']);
  assert.deepEqual(which({ before: 'x', all, changed: changed(['sister-sites/README.md']) }), []);
  assert.deepEqual(which({ before: 'x', all, changed: changed(null) }), all, 'no history to compare with');
  assert.deepEqual(which({ only: 'c', all }), ['c']);
  assert.deepEqual(which({ only: 'all', all }), all);
  assert.throws(() => which({ only: 'd', all }), /No site called d/);
  // A change to the machinery tries every site on a pull request, and touches none of the live ones on main.
  assert.deepEqual(which({ before: 'x', pull: true, all, changed: changed(['scripts/sister-sites.mjs']) }), all);
  assert.deepEqual(which({ before: 'x', all, changed: changed(['scripts/sister-sites.mjs']) }), []);
});

test('files and addresses match both ways', () => {
  for (const [file, path] of [['index.html', '/'], ['a/index.html', '/a/'], ['a/b.js', '/a/b.js']]) {
    assert.equal(pathFor(file), path);
    assert.equal(fileFor(path), file);
  }
  assert.equal(pathFor('about.html'), '/about');
  assert.equal(pathFor('a b.png'), '/a%20b.png');
});

test('a finished site is looked over before it can go up', () => {
  const html = '<p>hello</p><script src="https://other.example/x.js"></script><script type="module" src="/assets/i.js"></script>';
  assert.equal(mainScript(html), 'assets/i.js');
  const script = { says: ['mainnet'], never: ['testnet'] };
  assert.deepEqual(lookOver(site({ script }), folder({ 'index.html': html, 'assets/i.js': 'mainnet' })), []);
  assert.match(lookOver(site({ script }), folder({ 'index.html': html, 'assets/i.js': 'testnet' })).join(), /doesn't have mainnet.*has testnet/);
  assert.match(lookOver(site({ atLeast: 9 }), folder({ 'index.html': html })).join(), /only 1 files/);
  assert.match(lookOver(site(), folder({ 'index.html': '<p>bye</p>', 'b.js': '' })).join(), /doesn't say "hello"/);
  assert.match(lookOver(site({ wrangler: {} }), folder({ 'index.html': html, 'b.js': '' })).join(), /server side is missing/);
});

test('a link never goes near the key, and neither does anything beside public/', () => {
  const linked = folder({ 'index.html': 'hello' });
  symlinkSync('/etc/hostname', join(linked, 'x.txt'));
  assert.throws(() => filesIn(linked), /x\.txt is a link/);
  const list = folder({ 'a.json': JSON.stringify(site({ wrangler: { name: 'a', kv: 1 } })) });
  const good = folder({ 'public/index.html': 'hello', 'public/b.js': '', 'public/_worker.js': '' });
  ready('a', good, list);
  assert.deepEqual(JSON.parse(readFileSync(join(good, 'wrangler.json'), 'utf8')), { name: 'a', kv: 1 }, 'the settings come from our list');
  assert.throws(() => ready('a', folder({ 'public/index.html': 'hello', 'public/b.js': '', 'public/_worker.js': '', 'wrangler.toml': 'x' }), list), /also wrangler\.toml/);
});

test('a site\'s own Cloudflare settings are read with their comments, and compared whatever the order', () => {
  const own = plain('{\n  // a note\n  "$schema": "https://x.example/y", /* and another */\n  "a": "http://not-a-comment",\n  "b": [1, 2,],\n}');
  assert.equal(own.a, 'http://not-a-comment');
  assert.ok(same(own, { b: [1, 2], a: 'http://not-a-comment' }));
  assert.ok(!same(own, { b: [2, 1], a: 'http://not-a-comment' }));
});

test('an address is right only when every file and every answer is', async () => {
  const at = folder({ 'index.html': 'new', 'a/index.html': 'page', _headers: 'x' });
  const see = (pages, more = {}) => check(site({ answers: [{ path: '/api', status: 405 }] }), at, 'https://t.example', {
    get: async (url) => { const [status, body] = pages[new URL(url).pathname] || [200, 'home again']; return new Response(body, { status }); },
    wait: async () => {}, ...more,
  });
  assert.deepEqual(await see({ '/': [200, 'new'], '/a/': [200, 'page'], '/api': [405, 'no'] }), { files: 2, wrong: [] });
  // A site that answers 200 to everything doesn't get past this.
  assert.deepEqual((await see({ '/': [200, 'new'] })).wrong, ['/a/ is not the file we built', '/api answered 200, not 405']);
  // While the old version is still up, the home page is asked again and nothing else is.
  let asked = 0;
  assert.deepEqual((await see({ '/': [200, 'old'] }, { tries: 3, wait: async () => { asked += 1; } })).wrong, ['/ is not the file we built']);
  assert.equal(asked, 2);
});

test('the key is only in the steps that need it, never where a site is built', () => {
  const flow = readFileSync(new URL('../.github/workflows/sister-sites.yml', import.meta.url), 'utf8');
  const [, building, live] = flow.split(/\n  (?=build:|live:)/);
  assert.ok(!building.includes('secrets.'), 'no secret in the build job');
  const steps = live.split(/\n      - /).filter((step) => step.includes('secrets.'));
  assert.equal(steps.length, 3);
  for (const step of steps) assert.doesNotMatch(step, /npm |npx |sister-sites\.mjs (build|check)/);
  const other = readFileSync(new URL('../.github/workflows/cloudflare-pages.yml', import.meta.url), 'utf8');
  assert.ok(flow.includes(WRANGLER) && other.includes(WRANGLER), 'one version of wrangler everywhere');
});
