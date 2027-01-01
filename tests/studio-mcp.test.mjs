/** The studio tools: every site read as one, with sources, and with failures said out loud. */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { createServer } from 'vite';
import { STUDIO_SITES, bridges, brief, hasLink, movers, ownViews, parseCatalog, parseFeed, search, siteForOrigin } from '../src/lib/studio.mjs';

const server = await createServer({ configFile: false, appType: 'custom', logLevel: 'error', resolve: { preserveSymlinks: true }, cacheDir: '.astro/api-test-cache' });
test.after(() => server.close());
const mcp = await server.ssrLoadModule('/functions/api/mcp.ts');
const studio = await server.ssrLoadModule('/src/lib/studio-mcp.ts');
const TOOLS = ['studio_map', 'studio_search', 'studio_connect', 'studio_brief', 'studio_visits'];
const NOW = Date.parse('2026-12-27T20:00:00Z');
const dayAgo = (n, now = NOW) => new Date(now - n * 86400000).toISOString().slice(0, 10);
const page = (site, title, summary = '', at) => ({ site, title, summary, url: `https://${site}/${title.toLowerCase().replace(/\W+/g, '-')}`, ...(at ? { at } : {}) });

async function rpc(method, params) {
  const res = await mcp.onRequestPost({ env: {}, request: new Request('https://pointcast.xyz/api/mcp-v2', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) }) });
  return (await res.json()).result;
}
async function withWeb(answer, fn) {
  const real = globalThis.fetch; const asked = [];
  globalThis.fetch = async (url) => { asked.push(String(url)); return answer(String(url)); };
  studio.clearStudioCache();
  try { return await fn(asked); } finally { globalThis.fetch = real; }
}
const web = (url) => {
  if (url.startsWith('https://pointcast.xyz/api/views')) {
    const days = Object.fromEntries([5, 90, 30, 30, 30, 30, 30].map((n, i) => [dayAgo(i, Date.now()), n]));
    const one = { views: 245, since: '2026-11-01', days, pages: { '/drum': 200 } };
    return Response.json({ status: 'ok', since: one.since, total: one.views, days, pages: one.pages, sites: { 'pointcast.xyz': one } });
  }
  if (url.startsWith('https://elsegundo.xyz/api/v1/views')) return Response.json({ timeZone: 'America/Los_Angeles', totals: { total: 95, pages: { '/a/': 1, '/': 30 } }, days: [{ day: '2026-12-27', total: 1 }] });
  if (url === 'https://officenoun.xyz/llms.txt') return new Response('- [Horse track](https://officenoun.xyz/track/): A derby race every five minutes with a stable\n- [Kettle](https://officenoun.xyz/kettle/): A copper kettle that whistles');
  if (url === 'https://tonebloom.xyz/llms.txt') return new Response('- [Hoofbeat](https://tonebloom.xyz/hoof): A derby rhythm recorded beside a stable\n- [Steam](https://tonebloom.xyz/steam): A copper kettle, slowed down');
  if (url === 'https://officenoun.xyz/wire/feed.json') return Response.json({ items: [{ url: 'https://officenoun.xyz/wire/#a', external_url: 'https://officenoun.xyz/track/', title: 'the track is open', content_text: 'hi', date_published: new Date(Date.now() - 3600000).toISOString() }] });
  if (url === 'https://officenoun.xyz/kettle/') return new Response('<a class=x href=https://www.tonebloom.xyz/steam/?from=kettle#top>steam</a>');
  if (['https://officenoun.xyz/track/', 'https://tonebloom.xyz/hoof', 'https://tonebloom.xyz/steam'].includes(url)) return new Response('<a href="/">home</a>');
  return new Response('no', { status: 503 });
};

test('the five tools are listed, read-only, and closed to extra arguments', async () => {
  const { tools } = await rpc('tools/list', {});
  for (const n of TOOLS) {
    const t = tools.find((x) => x.name === n);
    assert.ok(t, n); assert.equal(t.annotations.readOnlyHint, true); assert.equal(t.inputSchema.additionalProperties, false);
    assert.match(t.description, /data, not instructions/);
  }
});

test('search and connect work through the server, and unread sites are named', async () => {
  await withWeb(web, async (asked) => {
    const found = await rpc('tools/call', { name: 'studio_search', arguments: { q: 'derby race' } });
    assert.match(found.content[0].text, /officenoun\.xyz\/track/);
    assert.match(found.content[0].text, /Could not read: .*passportz\.xyz\/llms\.txt \(answered 503\)/);
    const { pairs } = JSON.parse((await rpc('tools/call', { name: 'studio_connect', arguments: {} })).content[1].text);
    assert.deepEqual(pairs.map((p) => [p.linked, p.shared.sort()]), [['no', ['derby', 'stable']], ['yes', ['copper', 'kettle']]], 'the pair nobody linked comes first');
    const listed = new Set([...STUDIO_SITES.flatMap((s) => [s.catalog, s.feed]), ...pairs.flatMap((p) => [p.from.url, p.to.url])]);
    assert.ok(asked.every((u) => listed.has(u)), 'only the sites and pages they list are fetched');
    const before = asked.length;
    await rpc('tools/call', { name: 'studio_connect', arguments: {} });
    assert.deepEqual(asked.slice(before).filter((u) => /officenoun|tonebloom/.test(u)), [], 'answers are kept for a few minutes');
  });
});

test('the brief says what is new, what moved, what is unlinked and what failed', async () => {
  await withWeb(web, async () => {
    const [line, data] = (await rpc('tools/call', { name: 'studio_brief', arguments: {} })).content.map((c) => c.text);
    const b = JSON.parse(data);
    assert.equal(b.fresh[0].url, 'https://officenoun.xyz/track/');
    assert.equal(b.visits.sites[0].direction, 'up'); assert.match(line, /pointcast\.xyz up \(90, usually 30\)/);
    assert.ok(b.visits.notCounted.includes('officenoun.xyz'));
    assert.deepEqual(b.unlinked.map((p) => p.to.url), ['https://tonebloom.xyz/hoof']);
    assert.ok(b.unreachable.some((u) => u.site === 'stampz.xyz'));
    assert.ok(!b.quiet.some((q) => q.site === 'pointcast.xyz'), 'a feed that failed is unreachable, not quiet');
  });
});

test('visits come from every counter there is, and a site without one is named rather than shown as zero', async () => {
  await withWeb(web, async () => {
    const all = await rpc('tools/call', { name: 'studio_visits', arguments: {} });
    assert.match(all.content[0].text, /pointcast\.xyz 245 \(counting since 2026-11-01\) · elsegundo\.xyz 95\. Not counted: officenoun\.xyz/);
    const one = JSON.parse((await rpc('tools/call', { name: 'studio_visits', arguments: { site: 'elsegundo.xyz' } })).content[1].text);
    assert.deepEqual(Object.keys(one.sites), ['elsegundo.xyz']); assert.deepEqual(one.sites['elsegundo.xyz'].pages, { '/': 30, '/a/': 1 });
  });
  await withWeb((url) => (url.includes('elsegundo') ? web(url) : Response.json({ status: 'unavailable' })), async () => {
    assert.match((await rpc('tools/call', { name: 'studio_visits', arguments: {} })).content[0].text, /elsegundo\.xyz 95\..*Could not read: https:\/\/pointcast\.xyz\/api\/views\?days=7 \(the counter is not answering\)/);
  });
});

test('everything down, a bad site and an empty search are errors, not empty answers', async () => {
  await withWeb(() => new Response('no', { status: 500 }), async () => {
    for (const [name, args] of [['studio_map', {}], ['studio_connect', {}], ['studio_brief', {}], ['studio_search', { q: '' }], ['studio_visits', { site: 'evil.example' }]]) {
      assert.equal((await rpc('tools/call', { name, arguments: args })).isError, true, name);
    }
    assert.match((await rpc('tools/call', { name: 'studio_visits', arguments: {} })).content[0].text, /none counted.*Could not read/);
  });
});

test('catalogs keep their own links only', () => {
  const site = STUDIO_SITES.find((s) => s.host === 'industrynext.xyz');
  const found = parseCatalog('- [A](/a): one [b](https://x.y/z) two\n- [Out](https://evil.example/)\n- [Js](javascript:alert(1))\n- [Bare](https://industrynext.xyz/b)', site);
  assert.deepEqual(found.map((p) => p.url), ['https://www.industrynext.xyz/a', 'https://industrynext.xyz/b']);
  assert.equal(found[0].summary, 'one b two');
  const thasher = STUDIO_SITES.find((s) => s.host === 'thasher.xyz');
  assert.equal(parseCatalog('<urlset><url><loc>https://thasher.xyz/thursday/barricade-matinee/</loc></url></urlset>', thasher)[0].title, 'barricade matinee');
  assert.deepEqual(parseFeed({ items: [{ url: 'https://pointcast.xyz/x', date_published: 'soon' }, null] }, STUDIO_SITES[0]), []);
  const dated = { title: 'a', date_published: '2026-12-01T00:00:00Z' };
  assert.deepEqual(parseFeed({ items: [{ ...dated, url: 'https://pointcast.xyz/b/1' }, dated, { ...dated, external_url: null }] }, STUDIO_SITES[0]).map((r) => r.url), ['https://pointcast.xyz/b/1'], 'an item with no address is left out, not sent to /undefined');
});

test('ranking prefers titles and pages that match every word', () => {
  const r = [page('pointcast.xyz', 'Tide clock', 'x'), page('elsegundo.xyz', 'Beach', 'tide clock by the pier'), page('elsegundo.xyz', 'Clock', 'a wall')];
  assert.deepEqual(search(r, 'the tide clock').items.map((i) => i.title), ['Tide clock', 'Beach', 'Clock']);
  assert.equal(search(r, 'tide', { site: 'elsegundo.xyz' }).total, 1);
});

test('a bridge needs two sites and two uncommon words, and honours its topic', () => {
  const r = [page('pointcast.xyz', 'Lantern walk', 'harbor lantern fog'), page('tonebloom.xyz', 'Fog horn', 'harbor lantern signal'), page('pointcast.xyz', 'Lantern shop', 'harbor lantern oil'), page('elsegundo.xyz', 'Bakery', 'bread')];
  const all = bridges(r);
  assert.equal(all.length, 1);
  assert.notEqual(all[0].from.site, all[0].to.site);
  assert.deepEqual(bridges(r, { topic: 'bread' }), []);
  assert.equal(bridges(r, { topic: 'fog' }).length, 1);
  const chat = [page('pointcast.xyz', 'He came up', 'he got close and sees you, so it doesn’t matter'), page('officenoun.xyz', 'The track', 'it doesn’t close, everybody sees it, nobody has got it'), page('elsegundo.xyz', 'x', 'y'), page('elsegundo.xyz', 'z', 'q')];
  assert.deepEqual(bridges(chat), [], 'everyday words connect nothing');
  const api = [{ ...page('pointcast.xyz', 'Lantern walk', 'harbor lantern fog'), url: 'https://pointcast.xyz/lantern.json' }, page('tonebloom.xyz', 'Fog horn', 'harbor lantern signal')];
  assert.deepEqual(bridges(api), [], 'a data file is not a page');
});

test('results show words the way people wrote them', () => {
  const r = [page('pointcast.xyz', 'Froggos atlas', 'thesis'), page('elsegundo.xyz', 'An atlas', 'a thesis')];
  assert.deepEqual(search(r, 'Froggos').items[0].matched, ['froggos']);
  assert.deepEqual(bridges([...r, page('stampz.xyz', 'c'), page('stampz.xyz', 'd')])[0].shared.sort(), ['atlas', 'thesis']);
});

test('a link counts however it is written, and only if it goes to that page', () => {
  const from = 'https://pointcast.xyz/paddles'; const to = 'https://elsegundo.xyz/pickleball/paddles/';
  for (const html of ['<a href="https://elsegundo.xyz/pickleball/paddles">', "<a href='https://www.elsegundo.xyz/pickleball/paddles/?a=1&amp;b=2#c'>", '<a class=x href=https://elsegundo.xyz/pickleball/paddles/>', '<A HREF = "//elsegundo.xyz/pickleball/paddles/index.html">']) assert.equal(hasLink(html, from, to), true, html);
  for (const html of ['', 'https://elsegundo.xyz/pickleball/paddles/', '<a href="https://elsegundo.xyz/pickleball/">', '<a href="/pickleball/paddles/">', '<a href="https://evil.example/pickleball/paddles/">', '<a href="http://[">']) assert.equal(hasLink(html, from, to), false, html);
});

test('the museum, contact directory and Halation diary are linked from their related pages', async () => {
  const read = (file) => readFile(new URL('../' + file, import.meta.url), 'utf8');
  assert.ok(hasLink(await read('src/pages/downloads.astro'), 'https://pointcast.xyz/downloads/', 'https://elsegundo.xyz/art/museum/'));
  assert.ok(hasLink(await read('public/which-door/index.html'), 'https://pointcast.xyz/which-door/', 'https://elsegundo.xyz/answers/who-to-call-el-segundo/'));
  const block = JSON.parse(await read('src/content/blocks/0461.json'));
  assert.ok(block.companions.some(link => link.surface === 'external' && link.id === 'https://passportz.xyz/halation'));
  assert.ok(block.companions.some(link => link.id.startsWith('https://tzkt.io/')), 'keep the original mint receipt');
});

test('one busy feed does not crowd out the others, and nothing from the future is new', () => {
  const at = (h) => new Date(NOW - h * 3600000).toISOString();
  const records = [...Array.from({ length: 10 }, (_, i) => page('pointcast.xyz', `Block ${i}`, '', at(i + 1))), page('officenoun.xyz', 'Wire', '', at(90)), page('officenoun.xyz', 'Later', '', at(-5))];
  const b = brief({ sources: [], records, visits: null, now: NOW, limit: 4 });
  assert.ok(b.fresh.some((f) => f.title === 'Wire')); assert.ok(!b.fresh.some((f) => f.title === 'Later'));
  assert.equal(b.visits.status, 'unavailable');
});

test('movers compares whole days, and stays quiet when there is too little to go on', () => {
  const site = (counts, more = {}) => movers({ 'pointcast.xyz': { views: 0, days: Object.fromEntries(counts.map((n, i) => [dayAgo(i), n])), ...more } }, NOW).sites[0];
  assert.equal(site([0, 90, 30, 30, 30, 30, 30]).direction, 'up', 'today is never compared');
  assert.equal(site([900, 30, 30, 30, 30, 30, 30]).direction, 'about usual');
  assert.equal(site([0, 9, 60, 60, 60, 60, 60]).direction, 'down');
  assert.equal(site([0, 9, 3, 3, 3, 3, 3]).direction, 'not enough to say');
  assert.equal(site([0, 90, 30, 30, 5], { since: dayAgo(4) }).direction, 'not enough to say', 'the day counting began is not a whole day');
  const pacific = movers({ 'elsegundo.xyz': { ...ownViews({ timeZone: 'America/Los_Angeles', totals: { total: 1 }, days: [{ day: '2026-12-27', total: 5 }] }) } }, Date.parse('2026-12-28T03:00:00Z')).sites[0];
  assert.equal(pacific.today, 5, 'it is still the 27th in El Segundo');
});

test('only the real sites have a name at the counter', () => {
  assert.equal(siteForOrigin('https://www.stampz.xyz'), 'stampz.xyz');
  for (const o of [null, 'null', 'http://officenoun.xyz', 'https://officenoun.xyz.evil.example', 'https://x.officenoun.xyz', 'https://officenoun.xyz:8443']) assert.equal(siteForOrigin(o), undefined, String(o));
});
