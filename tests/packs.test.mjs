// Packs (src/lib/packs.mjs): folders of small pictures in a few files, at the same addresses as before.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { build } from 'esbuild';
import { PACKS, nameFrom, openShard, packUrl, packable, readShard, redirectRule, shardOf, shardPath, writeShard } from '../src/lib/packs.mjs';
import { buildPack, originals } from '../scripts/pack-folder.mjs';

const at = (p) => new URL(`../${p}`, import.meta.url);
const rules = readFileSync(at('public/_redirects'), 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));

for (const [set, { from, shards }] of Object.entries(PACKS)) {
  test(`${set}: every original comes back out of its pack, byte for byte`, () => {
    const files = originals(set);
    assert.ok(files.length > shards * 4, 'a pack should save places');
    const packs = Array.from({ length: shards }, (_, i) => new Uint8Array(readFileSync(at(`public${shardPath(set, i)}`))));
    for (const { name, file } of files) {
      const got = readShard(packs[shardOf(name, shards)], name);
      assert.ok(got, `${name} is missing. Run node scripts/pack-folder.mjs ${set}`);
      assert.equal(Buffer.compare(Buffer.from(got.bytes), readFileSync(file)), 0, name);
    }
    assert.equal(packs.reduce((n, p) => n + Object.keys(openShard(p).list).length, 0), files.length, 'nothing extra');
    assert.equal(readdirSync(at(`public/_pack/${set}`)).length, shards);
    for (const { file, bytes } of buildPack(set)) assert.equal(Buffer.compare(readFileSync(file), Buffer.from(bytes)), 0, file);
  });

  test(`${set}: the old addresses lead to the pack, and nothing is left behind in public/`, () => {
    assert.ok(rules.includes(redirectRule(set)), `public/_redirects needs: ${redirectRule(set)}`);
    // Redirects win over files on Cloudflare, so a file left there would never be served.
    assert.equal(existsSync(at(`public${from}`)), false);
    const mine = rules.indexOf(redirectRule(set));
    for (const rule of rules.slice(0, mine)) {
      const first = rule.split(/\s+/)[0];
      if (first.endsWith('*')) assert.ok(!from.startsWith(first.slice(0, -1)), `${first} catches it first`);
    }
  });
}

test('the lists that name packed pictures name pictures that exist', () => {
  const have = (set) => new Set(originals(set).map((f) => f.name));
  const gallery = have('collected-gallery'), portraits = have('nouns-100-portraits');
  const collected = readFileSync(at('public/nouns-money/collected/manifest.json'), 'utf8').matchAll(/\/nouns-money\/collected\/gallery\/([^"]+)/g);
  const cast = readFileSync(at('public/nouns-money/nouns-100/manifest.json'), 'utf8').matchAll(/"portraits\/([^"]+)"/g);
  let n = 0;
  for (const [, name] of collected) { n += 1; assert.ok(gallery.has(name), name); }
  for (const [, name] of cast) { n += 1; assert.ok(portraits.has(name), name); }
  assert.ok(n >= 1079, `${n} names checked`);
});

test('odd names and damaged packs give nothing, not an error', () => {
  for (const name of ['', '../secret.png', 'a/../b.png', '/a.png', '.env', 'a.html', 'a.png?x', 'a b.png', 'a//b.png', 'a.png/', 'a\\b.png']) assert.equal(packable(name), false, name);
  for (const name of ['a.webp', 'backgrounds/noun-0001.png', 'NB-ES-0001-front.webp']) assert.equal(packable(name), true, name);
  const shard = writeShard([{ name: 'a.png', bytes: new Uint8Array([1, 2, 3]), tag: 't' }]);
  assert.deepEqual([...readShard(shard, 'a.png').bytes], [1, 2, 3]);
  assert.equal(readShard(shard, 'constructor'), null);
  assert.equal(readShard(shard.subarray(0, 20), 'a.png'), null);
  assert.equal(readShard(shard.subarray(0, shard.length - 1), 'a.png'), null, 'cut short');
  assert.equal(readShard(new Uint8Array([1, 2]), 'a.png'), null);
});

test('the function returns the picture, its type and a tag, and says no politely', async () => {
  const out = await build({ entryPoints: [at('functions/api/pack/[set]/[[path]].ts').pathname], bundle: true, format: 'esm', write: false, logLevel: 'silent' });
  const { onRequest } = await import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].contents).toString('base64')}`);
  const env = { ASSETS: { fetch: async (url) => { const f = at(`public${new URL(url).pathname}`); return existsSync(f) ? new Response(readFileSync(f)) : new Response('', { status: 404 }); } } };
  const ask = (set, name, init) => onRequest({ request: new Request(`https://pointcast.xyz${packUrl(set, name)}`, init), params: { set, path: [] }, env });
  const want = originals('nouns-100-portraits').find((f) => f.name === 'backgrounds/noun-0001.png');
  const got = await ask('nouns-100-portraits', want.name);
  assert.equal(got.status, 200); assert.equal(got.headers.get('content-type'), 'image/png');
  assert.equal(got.headers.get('content-disposition'), 'inline; filename="noun-0001.png"');
  assert.equal(Buffer.compare(Buffer.from(await got.arrayBuffer()), readFileSync(want.file)), 0);
  assert.equal((await ask('nouns-100-portraits', 'noun-0001.svg')).headers.get('content-type'), 'image/svg+xml');
  assert.equal((await ask('nouns-100-portraits', want.name, { headers: { 'If-None-Match': got.headers.get('etag') } })).status, 304);
  const head = await ask('nouns-100-portraits', want.name, { method: 'HEAD' });
  assert.equal(head.status, 200); assert.equal((await head.arrayBuffer()).byteLength, 0);
  assert.equal((await ask('nouns-100-portraits', 'noun-9999.png')).status, 404);
  assert.equal((await ask('nouns-100-portraits', '../../blocks.json')).status, 404);
  assert.equal((await ask('constructor', 'a.png')).status, 404);
  assert.equal((await ask('collected-gallery', 'x.webp', { method: 'POST' })).status, 405);
});

// On December 22, 2026 the first rules put :splat in a query (?f=:splat). It worked in wrangler's local server and not on
// the live site, which sent the word ":splat" itself, and 1,079 pictures went missing until this changed.
test('the file name travels in the path, and the address does not end like a static file', () => {
  for (const set of Object.keys(PACKS)) {
    const to = redirectRule(set).split(' ')[1];
    assert.ok(to.includes('/:splat/') && !to.includes('?'), to);
    const excluded = JSON.parse(readFileSync(at('public/_routes.json'), 'utf8')).exclude.map((r) => new RegExp(`^${r.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`));
    for (const name of originals(set).slice(0, 5).map((f) => f.name)) {
      const url = to.replace(':splat', name);
      assert.equal(url, packUrl(set, name)); assert.equal(nameFrom(set, url), name);
      assert.ok(!excluded.some((r) => r.test(url)), `${url} would never reach the function`);
    }
  }
  assert.equal(nameFrom('collected-gallery', '/api/pack/collected-gallery/pic'), '');
  assert.equal(nameFrom('collected-gallery', '/api/pack/other/a.webp/pic'), '');
  assert.equal(nameFrom('collected-gallery', '/api/pack/collected-gallery/%E0%A4%A/pic'), '');
});
