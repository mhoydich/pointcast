// The prayer site plays some films itself. Pages hands a file over whole, and an iPhone only takes a
// film in slices, so the middleware cuts them. Every slice has to match the file byte for byte.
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
    const { FILMS } = await server.ssrLoadModule('/src/lib/server/film-slices.ts');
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
      assert.ok(hits(exclude, '/pray/films/media/six-moons.mp4'), 'the plain file does not need one');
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
