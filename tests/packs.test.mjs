// Packs (src/lib/packs.mjs, scripts/pack-dist.mjs): fewer files in the upload, same addresses.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { build } from 'esbuild';
import { PACKS, nameFrom, packUrl, packable, readShard, redirectRule, shardOf, shardPath, writeShard } from '../src/lib/packs.mjs';
import { checkLive, foldPresents, inlineOnePageStyles, packDist, packOne, staysAFile } from '../scripts/pack-dist.mjs';

const root = new URL('..', import.meta.url).pathname;
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const quiet = (fn) => { const log = console.log; console.log = () => {}; try { return fn(); } finally { console.log = log; } };

/** A tiny build: { 'path': 'text' } on disk. */
function dist(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'packs-'));
  for (const [name, text] of Object.entries(files)) { const f = path.join(dir, name); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); }
  return dir;
}
const has = (dir, name) => fs.existsSync(path.join(dir, name));
const page = (head, body = '') => `<!doctype html><head><meta property="og:image" content="/x.png">${head}</head><body>${body}</body>`;

/** The real functions, run against a build on disk. `next` is the file itself, as on Pages. */
async function server(dir) {
  const load = async (entry) => {
    const out = await build({ entryPoints: [path.join(root, entry)], bundle: true, format: 'esm', write: false, logLevel: 'silent' });
    return import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].contents).toString('base64')}`);
  };
  const [pic, blocks] = await Promise.all([load('functions/api/pack/[set]/[[path]].ts'), load('functions/b/[file].ts')]);
  const file = async (url) => { const f = path.join(dir, new URL(url).pathname); return fs.existsSync(f) && fs.statSync(f).isFile() ? new Response(fs.readFileSync(f)) : new Response('', { status: 404 }); };
  return (address, init) => {
    const request = new Request(`https://pointcast.xyz${address}`, init), { pathname } = new URL(request.url), ctx = { request, env: { ASSETS: { fetch: file } }, next: () => file(request.url) };
    const set = pathname.match(/^\/api\/pack\/([^/]+)\//)?.[1];
    return set ? pic.onRequest({ ...ctx, params: { set, path: [] } }) : pathname.startsWith('/b/') ? blocks.onRequest({ ...ctx, params: {} }) : ctx.next();
  };
}

test('a packed build answers every old address with the same bytes', async () => {
  const pictures = Object.fromEntries(Array.from({ length: 60 }, (_, i) => [`nouns-money/nouns-100/portraits/${i % 2 ? 'backgrounds/' : ''}noun-${i}.${i % 3 ? 'png' : 'svg'}`, `picture ${i} \u00e9`]));
  const blocks = Object.fromEntries(Array.from({ length: 40 }, (_, i) => [`b/${i}.json`, `{"id":${i}}`]));
  const dir = dist({ ...pictures, ...blocks, 'b/7/index.html': 'a page', 'b/index.html': 'the list', _redirects: '/rss  /feed.xml  302\n' });
  const { index } = quiet(() => packDist(dir)), ask = await server(dir);
  assert.deepEqual(Object.keys(index), ['nouns-100-portraits', 'blocks-json']);
  const rules = fs.readFileSync(path.join(dir, '_redirects'), 'utf8').split('\n').filter((l) => l.includes('/api/pack/'));
  assert.equal(rules.length, 1); const [from, to, code] = rules[0].split(' '); assert.equal(code, '302');
  for (const [name, text] of Object.entries(pictures)) {
    assert.equal(has(dir, name), false);
    const res = await ask(to.replace(':splat', `/${name}`.slice(from.length - 1)));
    assert.equal(res.status, 200, name); assert.equal(await res.text(), text); assert.equal(res.headers.get('content-type'), name.endsWith('png') ? 'image/png' : 'image/svg+xml');
    assert.match(res.headers.get('cache-control'), /immutable/);
  }
  for (const [name, text] of Object.entries(blocks)) {
    assert.equal(has(dir, name), false);
    const res = await ask(`/${name}`); assert.equal(res.status, 200); assert.equal(await res.text(), text); assert.equal(res.headers.get('content-type'), 'application/json'); assert.equal(res.headers.get('access-control-allow-origin'), '*');
  }
  assert.ok(has(dir, 'b/7/index.html') && has(dir, 'b/index.html'), 'pages stay files');
  assert.equal((await ask('/b/999.json')).status, 404); assert.equal((await ask('/b/constructor.json')).status, 404);
  const one = await ask('/b/3.json'); assert.equal((await ask('/b/3.json', { headers: { 'If-None-Match': one.headers.get('etag') } })).status, 304);
  const head = await ask('/b/3.json', { method: 'HEAD' }); assert.equal(head.status, 200); assert.equal(await head.text(), '');
  assert.equal((await ask(to.replace(':splat', 'nope.png'))).status, 404); assert.equal((await ask(to.replace(':splat', 'noun-0.svg'), { method: 'POST' })).status, 405);

  // The check after a deploy sees a pack that answers, and says so when one doesn't.
  const live = (url) => { const { pathname } = new URL(url); return ask(pathname.startsWith(from.slice(0, -1)) ? to.replace(':splat', pathname.slice(from.length - 1)) : pathname); };
  assert.deepEqual(await checkLive('https://pointcast.xyz', index, { get: live, tries: 1 }), []);
  const broken = await checkLive('https://pointcast.xyz', index, { get: (url) => (url.includes('/b/') ? live(url) : live('https://pointcast.xyz/b/3.json')), tries: 1 });
  assert.equal(broken.length, 2); assert.match(broken[0], /is not the file that was packed/);
});

test('a build that was never packed answers too', async () => {
  const ask = await server(dist({ 'b/3.json': '{"id":3}', 'b/3/index.html': 'x' }));
  assert.equal(await (await ask('/b/3.json')).text(), '{"id":3}'); assert.equal((await ask('/b/4.json')).status, 404);
});

test('a set with anything odd in it is left alone', () => {
  const from = PACKS['collected-gallery'].from.slice(1);
  let dir = dist({ [`${from}a.webp`]: 'a', [`${from}index.html`]: 'page' });
  assert.match(packOne(dir, 'collected-gallery', []).skipped, /index\.html can't be packed/); assert.ok(has(dir, `${from}a.webp`) && !has(dir, '_pack'));
  dir = dist({ [`${from}a.webp`]: 'a' });
  assert.match(packOne(dir, 'collected-gallery', [['/nouns-money/collected/*', '/x', '302']]).skipped, /already sends/);
  assert.match(packOne(dir, 'collected-gallery', Array.from({ length: 100 }, (_, i) => [`/r${i}/*`, '/x', '302'])).skipped, /full/);
  assert.ok(has(dir, `${from}a.webp`)); assert.equal(packOne(dist({}), 'collected-gallery', []).skipped, 'nothing there');
});

test('a stylesheet moves only into the one page that uses it', () => {
  const link = (n, more = '') => `<link rel="stylesheet" href="/_astro/${n}"${more}>`;
  const dir = dist({
    '_astro/one@_@astro.a1.css': '.a{color:red;background:url(/_astro/p.png)}', '_astro/shared.b2.css': '.b{}', '_astro/named.c3.css': '.c{}', '_astro/near.d4.css': '.d{background:url(p.png)}',
    '_astro/big.e5.css': `.e{}${'/*x*/'.repeat(2000)}`, '_astro/print.f6.css': '.f{}', '_astro/csp.g7.css': '.g{}', '_astro/guard.h8.css': '.h{}', '_astro/[id].i9.css': '.i{}',
    '_astro/app.js': 'const deps=["_astro/named.c3.css"]', _headers: '/locked/*\n  Content-Security-Policy: style-src \'self\'\n',
    'one/index.html': page(`${link('one@_@astro.a1.css')}${link('shared.b2.css')}`), 'two/index.html': page(link('shared.b2.css') + link('named.c3.css')), 'near/index.html': page(link('near.d4.css')),
    'big/index.html': `<head>${link('big.e5.css')}<meta property="og:image" content="/x.png"></head>`, 'print/index.html': page(link('print.f6.css', ' media="print"')),
    'csp/index.html': page(`<meta http-equiv="Content-Security-Policy" content="style-src 'self'">${link('csp.g7.css')}`), 'locked/x/index.html': page(link('guard.h8.css')), 'id/index.html': page(link('%5Bid%5D.i9.css')),
  });
  assert.deepEqual(inlineOnePageStyles(dir), { moved: 2, kept: 7 });
  const one = fs.readFileSync(path.join(dir, 'one/index.html'), 'utf8');
  assert.ok(one.includes(`<style>.a{color:red;background:url(/_astro/p.png)}</style>${link('shared.b2.css')}`), 'same place, same order');
  assert.ok(fs.readFileSync(path.join(dir, 'id/index.html'), 'utf8').includes('<style>.i{}</style>'));
  assert.deepEqual(fs.readdirSync(path.join(dir, '_astro')).filter((n) => n.endsWith('.css')).sort(), ['big.e5.css', 'csp.g7.css', 'guard.h8.css', 'named.c3.css', 'near.d4.css', 'print.f6.css', 'shared.b2.css']);
});

test('a present carries its own stylesheet and script', () => {
  const sheet = (n) => `<link rel="stylesheet" href="/${n}.css">`, script = (n) => `<script src="/${n}.js"></script>`;
  const present = (css, js, lang = 'hi') => page(sheet('hi/gift') + sheet(css), script(`${lang}/gift`) + script(js));
  const four = (n) => ({ [`${n}/index.html`]: present(`${n}/${n}`, `${n}/${n}`), [`${n}/you/index.html`]: present(`${n}/${n}`, `${n}/${n}`), [`es/${n}/index.html`]: present(`${n}/${n}`, `es/${n}/${n}`, 'es'), [`es/${n}/you/index.html`]: present(`${n}/${n}`, `es/${n}/${n}`, 'es') });
  const files = {
    ...four('pop'), 'pop/pop.css': '@charset "utf-8";.a{background:url(/pop/a.webp)}', 'pop/pop.js': "(()=>{'use strict';'$& $1 $`'.length})() // the end", 'es/pop/pop.js': "document.title='hola'",
    ...four('walk'), 'walk/walk.css': '.w{}', 'walk/walk.js': "navigator.serviceWorker.register('/walk/walk.js')", 'es/walk/walk.js': "navigator.serviceWorker.register('/es/walk/walk.js')",
    ...four('coupon'), 'coupon/used/index.html': present('coupon/coupon', 'coupon/coupon'), 'coupon/coupon.css': '.c{background:url(a.png)}', 'coupon/coupon.js': 'let c', 'es/coupon/coupon.js': 'let d',
    ...four('swaps'), 'swaps/swaps.css': '.s{}', 'swaps/swaps.js': 'let s', 'es/swaps/swaps.js': 'let e', 'swaps/stamp.js': 'let stamp', 'fieldguide/index.html': page('', script('hi/gift') + script('swaps/stamp')),
    'plain/index.html': page(sheet('plain/plain'), script('plain/plain')), 'plain/plain.css': '.p{}', 'plain/plain.js': 'let p', 'hi/gift.css': '.g{}', 'hi/gift.js': 'let g', 'es/gift.js': 'let g',
  };
  const dir = dist(files), read = (n) => fs.readFileSync(path.join(dir, n), 'utf8');
  assert.deepEqual(foldPresents(dir), { moved: 9, pages: 17 });
  const you = read('es/pop/you/index.html'), first = read('pop/index.html');
  assert.equal(you, page(`${sheet('hi/gift')}<style>.a{background:url(/pop/a.webp)}</style>`, `${script('es/gift')}<script>document.title='hola'</script>`), 'same place, same order');
  assert.ok(first.includes("<script>(()=>{'use strict';'$& $1 $`'.length})() // the end</script>"), 'word for word');
  assert.deepEqual(['pop/pop.css', 'pop/pop.js', 'es/pop/pop.js', 'walk/walk.css', 'walk/walk.js', 'es/walk/walk.js', 'coupon/coupon.css', 'coupon/coupon.js', 'swaps/swaps.js', 'swaps/stamp.js', 'plain/plain.css', 'plain/plain.js', 'hi/gift.css'].filter((n) => has(dir, n)),
    ['walk/walk.js', 'es/walk/walk.js', 'coupon/coupon.css', 'swaps/stamp.js', 'plain/plain.css', 'plain/plain.js', 'hi/gift.css']);
  assert.equal(read('plain/index.html'), files['plain/index.html']); assert.ok(read('fieldguide/index.html').includes(script('swaps/stamp')));
  assert.deepEqual(foldPresents(dir), { moved: 0, pages: 0 }, 'a second time changes nothing');
  for (const [name, text] of [['a/a.js', 'document.currentScript.src'], ['a/a.js', "import('./b.js')"], ['a/a.js', "new Worker('b.js')"], ['a/a.js', "x='</script>'"], ['a/a.css', 'a{background:url(b.png)}'], ['a/a.css', '@import "b.css"']]) assert.ok(staysAFile(name, text), text);
  for (const [name, text] of [['a/a.js', "import('/b/b.js');new Worker(URL.createObjectURL(b))"], ['a/a.css', "a{background:url('/b.png')}b{mask:url(#c)}"]]) assert.equal(staysAFile(name, text), '', text);
});

test('nothing outside a present loads its own files, apart from the ones that stay files', () => {
  const walk = (dir) => fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(`${dir}/${d.name}`) : /\.(?:html|m?js|tsx?|astro)$/.test(d.name) ? [`${dir}/${d.name}`] : []));
  const rooms = new Set(fs.readdirSync(path.join(root, 'public'), { withFileTypes: true }).filter((d) => d.isDirectory() && /^[a-z]+$/.test(d.name) && fs.existsSync(path.join(root, 'public', d.name, 'index.html')) && read(`public/${d.name}/index.html`).includes('<script src="/hi/gift.js">')).map((d) => d.name));
  assert.ok(rooms.size > 150);
  for (const file of ['public', 'functions', 'src'].flatMap(walk)) {
    const text = read(file); if (!/\.(?:css|js)\b/.test(text)) continue;
    const home = file.match(/^public\/(?:es\/)?([a-z]+)\//)?.[1];
    for (const [, lang = '', room, name] of text.matchAll(/["'`(=/]\/?(es\/)?([a-z]+)\/([a-z0-9-]+\.(?:css|js))\b/g)) {
      const own = `public/${lang}${room}/${name}`;
      if (room !== home && rooms.has(room) && fs.existsSync(path.join(root, own))) assert.ok(staysAFile(`${lang}${room}/${name}`, read(own)), `${file} loads /${lang}${room}/${name}, which moves into the pages of /${room}/`);
    }
  }
});

// On December 22, 2026 the first rules put :splat in a query (?f=:splat). Wrangler's local server filled it in. The live
// site sent the word ":splat" itself, and 1,079 pictures went missing for eleven minutes.
test('the file name travels in the path, and the address does not end like a static file', () => {
  const excluded = JSON.parse(read('public/_routes.json')).exclude.map((r) => new RegExp(`^${r.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`));
  for (const [set, { from, only, shards }] of Object.entries(PACKS)) {
    assert.match(from, /^\/.+\/$/); assert.ok(shards > 0 && shards <= 100);
    if (only) { assert.ok(!excluded.some((r) => r.test(`${from}a.${only}`)), `${from}a.${only} would never reach the function`); assert.ok(read(`functions${from}[file].ts`).includes(`packedJson('${set}')`)); continue; }
    const to = redirectRule(set, '0123456789').split(' ')[1];
    assert.ok(to.includes('/:splat/') && !to.includes('?'), to);
    for (const name of ['a.webp', 'back/b-1.svg', 'c.jpg']) {
      const url = to.replace(':splat', name);
      assert.equal(url, packUrl(set, '0123456789', name)); assert.equal(nameFrom(set, url), name);
      assert.ok(!excluded.some((r) => r.test(url)), `${url} would never reach the function`);
    }
  }
  for (const odd of ['/api/pack/notes-barter/pic', '/api/pack/notes-barter/0123456789/pic', '/api/pack/other/0123456789/a.webp/pic', '/api/pack/notes-barter/0123456789/%E0%A4%A/pic']) assert.equal(nameFrom('notes-barter', odd), '');
});

test('odd names and damaged packs give nothing, not an error', () => {
  for (const name of ['', '../secret.png', 'a/../b.png', '/a.png', '.env', 'a.html', 'a.png?x', 'a b.png', 'a//b.png', 'a.png/', 'a\\b.png']) assert.equal(packable(name), false, name);
  for (const name of ['a.webp', 'backgrounds/noun-0001.png', 'NB-ES-0001-front.webp', '0771.json']) assert.equal(packable(name), true, name);
  const shard = writeShard([{ name: 'a.png', bytes: new Uint8Array([1, 2, 3]), tag: 't' }]);
  assert.deepEqual([...readShard(shard, 'a.png').bytes], [1, 2, 3]); assert.equal(readShard(shard, 'constructor'), null);
  assert.equal(readShard(shard.subarray(0, 20), 'a.png'), null); assert.equal(readShard(shard.subarray(0, shard.length - 1), 'a.png'), null, 'cut short'); assert.equal(readShard(new Uint8Array([1, 2]), 'a.png'), null);
  assert.ok(shardOf('a.png', 7) < 7); assert.equal(shardPath('x', 3), '/_pack/x/03.bin');
});

test('both ways to deploy pack the build, and neither can be stopped by it', () => {
  const flow = read('.github/workflows/cloudflare-pages.yml'), step = flow.slice(flow.indexOf('- name: Pack small files'), flow.indexOf('- name: Check the file count'));
  assert.match(step, /continue-on-error: true\s+run: node scripts\/pack-dist\.mjs dist/); assert.match(flow, /run: node scripts\/pack-dist\.mjs --live https:\/\/pointcast\.xyz/);
  assert.ok(flow.indexOf('- name: Gate the build') < flow.indexOf('- name: Pack small files') && flow.indexOf('- name: Check the file count') < flow.indexOf('- name: Deploy to Cloudflare Pages'));
  assert.match(read('scripts/deploy.sh'), /node scripts\/pack-dist\.mjs dist >>"\$LOG\.build" 2>&1 \\\n\s+\|\| say/);
});
