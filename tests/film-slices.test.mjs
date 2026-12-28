// Pages hands a file over whole, and an iPhone only takes a film in slices, so the middleware cuts them.
// Every slice has to match the file byte for byte.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { createServer } from 'vite';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const play = '/pray/films/play/six-moons';
const file = readFileSync(new URL('public/pray/films/media/six-moons.mp4', root));
const size = file.length;

test('films come in slices', async (t) => {
  const server = await createServer({configFile:false,appType:'custom',logLevel:'error',optimizeDeps:{noDiscovery:true,entries:[],include:[]},server:{middlewareMode:true,hmr:false,ws:false}});
  try {
    const { FILMS, sizeOf } = await server.ssrLoadModule('/src/lib/server/film-slices.ts');
    const { onRequest } = await server.ssrLoadModule('/functions/_middleware.ts');
    // Like Pages: the whole file, whatever was asked for, and no length told yet.
    const ask = async (headers = {}, { method = 'GET', whole } = {}) => {
      const asked = [];
      const response = await onRequest({
        request: new Request('https://pointcast.xyz' + play, { method, headers }), waitUntil: () => {},
        next: () => assert.fail('a film comes from the assets, not from next()'),
        env: { ASSETS: { fetch: async (request) => { asked.push(new URL(request.url).pathname); return whole ?? new Response(method === 'HEAD' ? null : file, { headers: { 'content-type': 'video/mp4', etag: '"now"', 'cache-control': 'no-cache' } }); } } },
      });
      assert.deepEqual(asked, ['/pray/films/media/six-moons.mp4']);
      return { status: response.status, headers: response.headers, body: Buffer.from(await response.arrayBuffer()) };
    };

    await t.test('every film the page plays is on record, at its exact size', () => {
      const played = [...read('public/pray/films/films.js').matchAll(/src:'\.\/media\/([\w-]+)\.mp4'/g)].map(([, name]) => name);
      assert.ok(played.length);
      assert.deepEqual([...FILMS.keys()].sort(), played.map((name) => `/pray/films/play/${name}`).sort());
      for (const [address, { file: path, bytes }] of FILMS) {
        assert.equal(path, address.replace('/play/', '/media/') + '.mp4');
        assert.equal(statSync(new URL(`public${path}`, root)).size, bytes, path);
      }
    });

    // _routes.json keeps some addresses away from Functions. Then nothing here would run, and nobody would say so.
    await t.test('the address a film plays from reaches the middleware', () => {
      const { include, exclude } = JSON.parse(read('public/_routes.json'));
      const hits = (rules, path) => rules.some((rule) => new RegExp(`^${rule.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`).test(path));
      for (const address of FILMS.keys()) {
        assert.ok(hits(include, address), address);
        assert.ok(!hits(exclude, address), `${address} never gets to a Function`);
      }
      for (const plain of ['/pray/films/media/six-moons.mp4', '/one-breath/breath.m4a', '/pray/giant-flame/media/hearth.mp3']) assert.ok(!hits(exclude, plain), `${plain} never gets to a Function`);
    });

    await t.test('each slice matches the file', async () => {
      for (const [range, from, to] of [
        ['bytes=0-1', 0, 1], [`bytes=0-${size - 1}`, 0, size - 1], ['bytes=0-', 0, size - 1],
        ['bytes=12000000-', 12_000_000, size - 1], ['bytes=9000001-10048576', 9_000_001, 10_048_576],
        [`bytes=${size - 1}-`, size - 1, size - 1], ['bytes=-5000', size - 5000, size - 1], ['bytes=24000000-99999999', 24_000_000, size - 1],
      ]) {
        const { status, headers, body } = await ask({ range });
        assert.equal(status, 206, range);
        assert.equal(headers.get('content-range'), `bytes ${from}-${to}/${size}`);
        assert.equal(headers.get('content-length'), String(to - from + 1));
        assert.equal(headers.get('accept-ranges'), 'bytes');
        assert.equal(headers.get('content-type'), 'video/mp4');
        assert.ok(body.equals(file.subarray(from, to + 1)), `${range}: wrong bytes`);
      }
    });

    await t.test('a film at its own address comes in slices too', async () => {
      const path = '/third-shot/film.mp4', plain = readFileSync(new URL(`public${path}`, root));
      assert.equal(sizeOf(path), plain.length);
      const get = async (headers, method = 'GET') => {
        const response = await onRequest({ request: new Request('https://pointcast.xyz' + path, { method, headers }), waitUntil: () => {}, env: {},
          next: async () => new Response(method === 'HEAD' ? null : plain, { headers: { 'content-type': 'video/mp4', etag: '"now"' } }) });
        return { status: response.status, range: response.headers.get('content-range'), ready: response.headers.get('accept-ranges'), body: Buffer.from(await response.arrayBuffer()) };
      };
      const first = await get({ range: 'bytes=0-1' });
      assert.equal(first.status, 206); assert.equal(first.range, `bytes 0-1/${plain.length}`); assert.ok(first.body.equals(plain.subarray(0, 2)));
      const later = await get({ range: 'bytes=1000000-1999999' });
      assert.equal(later.status, 206); assert.ok(later.body.equals(plain.subarray(1_000_000, 2_000_000)));
      const all = await get({});
      assert.equal(all.status, 200); assert.equal(all.ready, 'bytes'); assert.ok(all.body.equals(plain));
      assert.equal((await get({}, 'HEAD')).status, 200);
    });

    await t.test('the sizes are read from the files, and leave the others to static-audio-range.ts', async () => {
      const { mediaSizes, written } = await import('../scripts/media-sizes.mjs');
      const sizes = mediaSizes();
      assert.equal(sizes['/third-shot/film.mp4'], statSync(new URL('public/third-shot/film.mp4', root)).size);
      assert.deepEqual(JSON.parse(written(sizes)), sizes);
      for (const path of ['/audio/starjam/welcome.m4a', '/chime/chime-demo.wav', '/pray/open/media/open.m4a', '/no-such-film.mp4', '/constructor']) assert.equal(sizeOf(path), undefined, path);
      for (const script of ['build', 'build:bare', 'build:pages']) assert.match(JSON.parse(read('package.json')).scripts[script], /media-sizes\.mjs && .*astro\.mjs build/, script);
    });

    await t.test('a slice past the end is refused, with the size', async () => {
      const { status, headers, body } = await ask({ range: `bytes=${size}-` });
      assert.equal(status, 416); assert.equal(headers.get('content-range'), `bytes */${size}`); assert.equal(body.length, 0);
    });

    await t.test('anything else gets the whole film', async () => {
      for (const headers of [{}, { range: 'bytes=0-1,5-6' }, { range: 'bytes=-' }, { range: 'pages=1-2' }, { range: 'bytes=0-1', 'if-range': '"before"' }]) {
        const { status, body } = await ask(headers);
        assert.equal(status, 200); assert.equal(body.length, size);
      }
      assert.equal((await ask({ range: 'bytes=0-1', 'if-range': '"now"' })).status, 206);
      assert.equal((await ask({ range: 'bytes=0-1' }, { method: 'HEAD' })).status, 200);
    });

    await t.test('a file that is not the one on record is left alone', async () => {
      const other = new Response('short', { headers: { 'content-type': 'video/mp4', 'content-length': '5' } });
      assert.equal((await ask({ range: 'bytes=0-1' }, { whole: other })).body.toString(), 'short');
      assert.equal((await ask({ range: 'bytes=0-1' }, { whole: new Response(null, { status: 304 }) })).status, 304);
      assert.equal((await ask({ range: 'bytes=0-1' }, { whole: new Response('gone', { status: 404 }) })).status, 404);
    });
  } finally {
    await server.close();
  }
});
