import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { WRANGLER, check, fileFor, filesIn, leaveOut, lookOver, mainScript, mistakes, names, pathFor, plain, read, ready, same, still, which } from '../scripts/sister-sites.mjs';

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
  assert.match(lookOver(site(), folder({ 'index.html': html, 'b.js': '', '_worker.js': 'x' })).join(), /a server side nobody asked for/);
  assert.match(lookOver(site({ wrangler: {} }), folder({ 'index.html': html, 'b.js': '', '_worker.js/index.js': 'x' })).join(), /a folder, not one file/);
});

test('a page that is merged but not okayed stays off the site and off its sitemap', () => {
  const loc = (path) => `<url>\n<loc>https://a.example${path}</loc></url>`;
  const at = folder({ 'index.html': 'hello', 'b/index.html': '', 'c/new/index.html': '', 'c/new/x.js': '', 'c/index.html': '', 'sitemap.xml': `<urlset>\n${loc('/')}\n${loc('/c/new/')}\n${loc('/c/')}\n</urlset>` });
  const one = site({ leaveOut: { '/c/new/': 'not okayed yet' } });
  assert.deepEqual(mistakes(one), []);
  assert.match(lookOver(one, at).join(), /\/c\/new\/ should have been left out/);
  leaveOut(one, at);
  assert.deepEqual(filesIn(at), ['_redirects', 'b/index.html', 'c/index.html', 'index.html', 'sitemap.xml']);
  assert.equal(readFileSync(join(at, '_redirects'), 'utf8'), '/c/new /c/ 302\n/c/new/* /c/ 302\n', 'old copies can\'t be reached either');
  assert.equal(readFileSync(join(at, 'sitemap.xml'), 'utf8'), `<urlset>\n${loc('/')}\n${loc('/c/')}\n</urlset>`);
  assert.deepEqual(lookOver(one, at), []);
  assert.throws(() => leaveOut(one, at), /no such folder/, 'a stale line has to go');
  assert.match(lookOver(site(), folder({ 'index.html': 'hello', 'b.js': '', 'sitemap.xml': loc('/gone/') })).join(), /sitemap names \/gone\//);
  assert.equal(mistakes(site({ leaveOut: { 'c/new': 'x' } })).length, 1);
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
  const see = async (pages, more = {}) => {
    const asked = [];
    const result = await check(site({ answers: [{ path: '/api', status: 405 }] }), at, 'https://t.example', {
      get: async (url) => { const { pathname } = new URL(url); asked.push(pathname); const [status, body] = pages[pathname] || [200, 'home again']; return new Response(body, { status }); },
      wait: async () => {}, tries: 3, ...more,
    });
    return { ...result, asked: asked.length };
  };
  const right = { '/': [200, 'new'], '/a/': [200, 'page'], '/api': [405, 'no'] };
  assert.deepEqual(await see(right), { files: 2, wrong: [], asked: 3 });
  // A site that answers 200 to everything doesn't get past this.
  assert.deepEqual((await see({ '/': [200, 'new'] })).wrong, ['/a/ is not the file we built', '/api answered 200, not 405']);
  // One page is slow to arrive. It is asked again, and nothing else is.
  const slow = { ...right, '/a/': [200, 'old page'] };
  let waits = 0;
  assert.deepEqual(await see(slow, { tries: 12, wait: async () => { waits += 1; if (waits === 5) slow['/a/'] = [200, 'page']; } }), { files: 2, wrong: [], asked: 8 });
});

test('an older change stops when main says something newer, whatever the change was', () => {
  still('a', site(), { ...site() });
  assert.throws(() => still('a', site(), site({ commit: 'b'.repeat(40) })), /something newer/);
  assert.throws(() => still('a', site(), site({ settings: { NETWORK: 'x' } })), /something newer/);
});

test('the key is only in the steps that need it, never where a site is built', () => {
  const flow = readFileSync(new URL('../.github/workflows/sister-sites.yml', import.meta.url), 'utf8');
  const [, building, live] = flow.split(/\n  (?=build:|live:)/);
  assert.ok(!building.includes('secrets.'), 'no secret in the build job');
  const steps = live.split(/\n      - /).filter((step) => step.includes('secrets.'));
  assert.equal(steps.length, 3);
  for (const step of steps) {
    assert.doesNotMatch(step, /npm |npx |sister-sites\.mjs (build|check)/);
    // Wrangler never works on the site's code in a step that has the key.
    if (step.includes('pages deploy')) assert.match(step, /--no-bundle/);
  }
  assert.match(flow, /^cache-mode: none$/m, 'a build can\'t leave anything for the job that deploys PointCast');
  assert.ok(live.indexOf('sister-sites.mjs still') < live.indexOf('--branch=main') && live.indexOf('sister-sites.mjs still') > live.indexOf('--branch=test'), 'a last look at main, right before it goes live');
  const other = readFileSync(new URL('../.github/workflows/cloudflare-pages.yml', import.meta.url), 'utf8');
  assert.ok(flow.includes(WRANGLER) && other.includes(WRANGLER), 'one version of wrangler everywhere');
  assert.match(other, /paths-ignore:\n\s+- 'sister-sites\/\*\*'/, 'a sister site never restarts PointCast\'s own deploy');
});
