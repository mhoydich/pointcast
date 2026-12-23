import test from 'node:test';
import assert from 'node:assert/strict';
import { handleShortwave, normalizePost, writeStationPost } from '../functions/api/shortwave.ts';
import { PICTURE_HOSTS, SHORTWAVE_BRIEF, pictureUrl } from '../src/lib/shortwave.ts';
class Store {
  data = new Map(); writes = []; failWrite = false;
  async get(key, type) { const v = this.data.get(key); return v === undefined ? null : type === 'json' ? JSON.parse(v) : v; }
  async put(key, value, options) { if (this.failWrite) throw Error('offline'); this.data.set(key, value); this.writes.push({ key, options }); }
  async list({ prefix, limit, cursor }) { const names = [...this.data.keys()].filter((k) => k.startsWith(prefix)).sort(); const start = Number(cursor || 0), slice = names.slice(start, start + limit); return { keys: slice.map((name) => ({ name })), list_complete: start + limit >= names.length, cursor: String(start + limit) }; }
}
const env = () => ({ VISITS: new Store(), PC_RATES_KV: new Store() });
const URL_ = 'https://pointcast.xyz/api/shortwave';
const post = (b) => new Request(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '192.0.2.9' }, body: JSON.stringify(b) });
test('a post from the bar is saved for a year and read back newest first', async () => {
  const e = env(); await e.VISITS.put('unrelated:private', 'secret');
  const first = await handleShortwave(post({ text: 'first light 📍 33.92,-118.42', who: 'tz2FjJ…xdFw', noun: 233 }), e);
  assert.equal(first.status, 201);
  assert.equal(e.VISITS.writes.at(-1).options.expirationTtl, 31536000);
  await new Promise((r) => setTimeout(r, 3));
  await handleShortwave(post({ text: 'second' }), e);
  const feed = await (await handleShortwave(new Request(URL_), e)).json();
  assert.deepEqual(feed.posts.map((p) => p.text), ['second', 'first light 📍 33.92,-118.42']);
  assert.equal(feed.posts[1].noun, 233); assert.equal(feed.posts[0].who, 'visitor'); assert.equal(feed.posts[0].via, 'bar');
  assert.ok(!JSON.stringify(feed).includes('secret'));
});
test('bounds: 280 code points, plain text, known via, noun range', () => {
  assert.equal(Array.from(normalizePost({ text: '🎺'.repeat(280) }).text).length, 280);
  for (const bad of [{ text: '' }, { text: 'x'.repeat(281) }, { text: 5 }, { text: 'ok', who: 9 }, { text: 'ok', noun: 1200 }, { text: 'ok', noun: 1.5 }, { text: 'ok', via: 'system' }, { text: 'a' + String.fromCharCode(7) + 'b' }, []]) assert.throws(() => normalizePost(bad));
  assert.equal(normalizePost({ text: '  <b>hi</b>\n there ' }).text, '<b>hi</b> there');
});
test('quota, missing bindings and failed writes never report success', async () => {
  const e = env();
  for (let i = 0; i < 20; i++) assert.equal((await handleShortwave(post({ text: 'n' + i }), e)).status, 201);
  const blocked = await handleShortwave(post({ text: 'one more' }), e);
  assert.equal(blocked.status, 429); assert.ok(Number(blocked.headers.get('Retry-After')) > 0);
  assert.equal((await handleShortwave(post({ text: 'x' }), { VISITS: new Store() })).status, 503);
  const failed = env(); failed.VISITS.failWrite = true;
  assert.equal((await handleShortwave(post({ text: 'x' }), failed)).status, 503);
  assert.equal((await handleShortwave(new Request(URL_, { method: 'POST', body: '{}' }), env())).status, 400);
});
test('the list is cacheable for the bar poll, pages are not, CORS is open', async () => {
  const e = env();
  for (let i = 0; i < 45; i++) await e.VISITS.put('shortwave:post:v1:' + String(i).padStart(3, '0'), JSON.stringify({ id: String(i), text: 't' + i }));
  const one = await handleShortwave(new Request(URL_), e); const a = await one.json();
  assert.match(one.headers.get('Cache-Control'), /s-maxage=20/); assert.equal(a.posts.length, 40);
  const two = await handleShortwave(new Request(URL_ + '?cursor=' + a.nextCursor), e);
  assert.equal(two.headers.get('Cache-Control'), 'no-store'); assert.equal((await two.json()).posts.length, 5);
  const o = await handleShortwave(new Request(URL_, { method: 'OPTIONS' }), e);
  assert.equal(o.status, 204); assert.equal(o.headers.get('Access-Control-Allow-Origin'), '*');
});
test('a saved post is announced on the presence bus in two halves, and a quiet bus never fails the post', async () => {
  const sent = [];
  const PRESENCE = { idFromName: (n) => n, get: () => ({ fetch: async (req) => { sent.push({ url: req.url, body: await req.json() }); return new Response('{"ok":true}'); } }) };
  const e = { ...env(), PRESENCE };
  const long = 'x'.repeat(150) + ' tail';
  const res = await (await handleShortwave(post({ text: long, who: 'frog', noun: 779, clientId: 'abc-123' }), e)).json();
  assert.equal(res.live, true); assert.equal(sent.length, 1);
  assert.match(sent[0].url, /\/burst$/); assert.equal(sent[0].body.kind, 'cast');
  assert.deepEqual(sent[0].body.by, { handle: 'frog', noun: 779 });
  const m = sent[0].body.meta; assert.equal(m.shortwave, true); assert.equal(m.id, res.post.id); assert.equal(m.t1 + m.t2, long); assert.ok(m.t1.length <= 160); assert.equal(m.clientId, 'abc-123');
  const broken = { ...env(), PRESENCE: { idFromName: () => 'g', get: () => ({ fetch: async () => { throw Error('down'); } }) } };
  const quiet = await handleShortwave(post({ text: 'still saved', clientId: '<bad id>' }), broken);
  assert.equal(quiet.status, 201); assert.equal((await quiet.json()).live, false);
  assert.equal((await (await handleShortwave(post({ text: 'no bus bound' }), env())).json()).live, false);
});
test('station posts: only writeStationPost says via air, parked at the spot\'s frequency and updated in place', async () => {
  assert.throws(() => normalizePost({ text: 'x', via: 'air' }), 'the public POST cannot fake a station');
  const refused = await handleShortwave(post({ text: 'On the air from The courts: 5+ waiting', via: 'air' }), env());
  assert.equal(refused.status, 400);
  const sent = [];
  const PRESENCE = { idFromName: (n) => n, get: () => ({ fetch: async (req) => { sent.push(await req.json()); return new Response('{}'); } }) };
  const e = { VISITS: new Store(), PRESENCE };
  const station = { spot: 'courts', mhz: 7.5, color: '#3B6D11', noun: 0, who: 'The courts' };
  const { post: first, live } = await writeStationPost(e, { ...station, text: 'On the air from The courts: 1–4 waiting · 1 reporter · 7:36' });
  assert.equal(live, true);
  assert.equal(first.via, 'air'); assert.equal(first.attribution, 'station'); assert.equal(first.mhz, 7.5); assert.equal(first.spot, 'courts');
  assert.equal(e.VISITS.writes.at(-1).key, `shortwave:post:v1:${first.id}`);
  assert.equal(e.VISITS.writes.at(-1).options.expirationTtl, 31536000);
  const m = sent[0].meta;
  assert.deepEqual([m.shortwave, m.via, m.air, m.spot, m.mhz], [true, 'air', true, 'courts', 7.5]);
  assert.ok(Object.keys(m).length <= 10, 'the bus keeps ten meta keys');
  const crew = await writeStationPost(e, { ...station, id: first.id, text: 'On the air from The courts: 1–4 waiting · 3 agree · 7:39' });
  assert.equal(crew.post.id, first.id); assert.equal(crew.post.at, first.at);
  assert.equal(e.VISITS.data.size, 1, 'one key per window');
  const feed = await (await handleShortwave(new Request(URL_), e)).json();
  assert.equal(feed.posts[0].text, 'On the air from The courts: 1–4 waiting · 3 agree · 7:39');
  assert.equal(feed.posts[0].via, 'air');
  await assert.rejects(writeStationPost({}, { ...station, text: 'x' }), 'no KV, no post');
});

const TX = 'bc4cf6cc94cdf4bd5ecc8bfe7e3709792d334e6445de71d35a1bb5e3494aea5a';
const chain = { net: 'pointcast-devnet-2', block: 22473, tx: TX };
const picture = { image: 'https://officenoun.xyz/art/desk.png', alt: 'A desk with a lamp.' };
test('a picture and a stamp are saved, returned and flagged on the bus', async () => {
  const sent = [];
  const PRESENCE = { idFromName: (n) => n, get: () => ({ fetch: async (req) => { sent.push(await req.json()); return new Response('{}'); } }) };
  const e = { ...env(), PRESENCE };
  const res = await handleShortwave(post({ text: 'from the desk', via: 'agent', ...picture, chain: { ...chain, tx: TX.toUpperCase(), extra: 'dropped' } }), e);
  assert.equal(res.status, 201);
  const feed = await (await handleShortwave(new Request(URL_), e)).json();
  assert.equal(feed.posts[0].image, picture.image); assert.equal(feed.posts[0].alt, picture.alt); assert.deepEqual(feed.posts[0].chain, chain);
  assert.equal(sent[0].meta.more, true); assert.ok(Object.keys(sent[0].meta).length <= 10);
  for (const host of PICTURE_HOSTS) for (const ext of ['png', 'jpg', 'JPEG', 'webp', 'gif']) assert.ok(pictureUrl(`https://${host}/a/b.${ext}?v=2`), `${host} ${ext}`);
});
test('pictures: other hosts, http, other files and missing alt are refused and nothing is saved', async () => {
  const refused = [
    { image: 'https://example.com/a.png' }, { image: 'https://www.pointcast.xyz/a.png' }, { image: 'https://pointcast.xyz.example.com/a.png' },
    { image: 'https://example.com@pointcast.xyz/a.png' }, { image: 'https://pointcast.xyz:8443/a.png' }, { image: 'http://pointcast.xyz/a.png' },
    { image: 'https://pointcast.xyz/a.svg' }, { image: 'https://pointcast.xyz/a?f=.png' }, { image: 'data:image/png;base64,AAAA' },
    { image: 'https://pointcast.xyz/a b.png' }, { image: 7 }, { image: null },
    { alt: undefined }, { alt: '   ' }, { alt: 'x'.repeat(301) }, { alt: 5 }, { alt: 'a' + String.fromCharCode(0) },
  ];
  for (const bad of refused) {
    const e = env();
    const res = await handleShortwave(post({ text: 'x', ...picture, ...bad }), e);
    assert.equal(res.status, 400, JSON.stringify(bad)); assert.match((await res.json()).error, /image|alt/);
    assert.equal(e.VISITS.data.size, 0);
  }
  assert.throws(() => normalizePost({ text: 'x', alt: 'words and no picture' }), /alt goes with image/);
  assert.equal(Array.from(normalizePost({ text: 'x', ...picture, alt: '🎺'.repeat(300) }).alt).length, 300);
});
test('stamps: only agent posts, only the test chain, only the right shape', () => {
  assert.deepEqual(normalizePost({ text: 'x', via: 'agent', chain }).chain, chain);
  for (const bad of [null, [], 'x', {}, { ...chain, net: 'mainnet' }, { ...chain, block: 0 }, { ...chain, block: 1.5 }, { ...chain, block: '22473' }, { ...chain, tx: TX.slice(1) }, { ...chain, tx: 'z'.repeat(64) }]) {
    assert.throws(() => normalizePost({ text: 'x', via: 'agent', chain: bad }), /chain must be/, JSON.stringify(bad));
  }
  assert.throws(() => normalizePost({ text: 'x', chain }), /agent posts/);
});
test('plain posts are unchanged, text keeps its limits, and a fully escaped long post fits', async () => {
  assert.deepEqual(Object.keys(normalizePost({ text: 'hi' })), ['text', 'who', 'noun', 'via']);
  assert.throws(() => normalizePost({ text: '', ...picture }));
  assert.throws(() => normalizePost({ text: 'x'.repeat(281), ...picture }));
  const raw = JSON.stringify({ text: '🎺'.repeat(280), via: 'agent', chain, image: picture.image, alt: '🎺'.repeat(300) }).replace(/🎺/g, '\\ud83c\\udfba');
  const res = await handleShortwave(new Request(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: raw }), env());
  assert.equal(res.status, 201);
  const example = SHORTWAVE_BRIEF.api.example;
  assert.ok(normalizePost(example).image && normalizePost(example).chain, 'the documented example posts');
});

const idAt = (ms) => `${String(9999999999999 - ms).padStart(13, '0')}-00000000-0000-4000-8000-000000000000`;
async function seeded(rows) {
  const e = env();
  for (const [n, extra] of rows) await e.VISITS.put('shortwave:post:v1:' + idAt(n), JSON.stringify({ id: idAt(n), text: 't' + n, who: 'frog', ...extra }));
  return e;
}
const get = async (e, q) => { const r = await handleShortwave(new Request(URL_ + q), e); return { status: r.status, cache: r.headers.get('Cache-Control'), ...(await r.json()) }; };
test('one post by id, and a plain 404 that is not cached', async () => {
  const e = await seeded([[1000, {}]]); await e.VISITS.put('unrelated:private', '"secret"');
  assert.equal((await get(e, '?id=' + idAt(1000))).post.text, 't1000');
  for (const id of [idAt(5), 'unrelated:private', '../x', '']) {
    const r = await get(e, '?id=' + encodeURIComponent(id));
    assert.equal(r.status, 404, id); assert.equal(r.cache, 'no-store'); assert.match(r.error, /not here/);
  }
});
test('since gives only newer posts, at most 40, with a cursor when there are more', async () => {
  const e = await seeded(Array.from({ length: 100 }, (_, i) => [1000 + i, {}]));
  const few = await get(e, '?since=' + idAt(1096));
  assert.deepEqual(few.posts.map((p) => p.text), ['t1099', 't1098', 't1097']); assert.equal(few.nextCursor, null);
  assert.deepEqual((await get(e, '?since=' + idAt(1099))).posts, []);
  const first = await get(e, '?since=' + idAt(1049));
  assert.equal(first.posts.length, 40); assert.ok(first.nextCursor);
  const rest = await get(e, `?since=${idAt(1049)}&cursor=${first.nextCursor}`);
  assert.equal(rest.posts.length, 10); assert.equal(rest.posts.at(-1).text, 't1050'); assert.equal(rest.nextCursor, null);
  assert.equal((await get(e, '?since=yesterday')).status, 400);
});
test('tag and who filter without skipping a match across pages', async () => {
  const e = await seeded(Array.from({ length: 200 }, (_, i) => [1000 + i, {
    text: i % 3 === 0 ? `t${i} #RecPark` : `t${i} #recparking`,
    ...(i % 10 === 0 ? { who: 'Office Noun' } : {}), ...(i === 7 ? { handle: 'mike', who: 'Mike' } : {}),
  }]));
  const all = []; let cursor = null, calls = 0;
  do { const r = await get(e, `?tag=%23recpark${cursor ? '&cursor=' + cursor : ''}`); assert.ok(r.posts.length <= 40); all.push(...r.posts); cursor = r.nextCursor; calls++; } while (cursor && calls < 20);
  assert.equal(all.length, 67); assert.equal(new Set(all.map((p) => p.id)).size, 67);
  const nouns = await get(e, '?who=office%20noun&limit=5');
  assert.ok(nouns.posts.length <= 5 && nouns.posts.every((p) => p.who === 'Office Noun'));
  assert.equal((await get(e, '?who=office+noun&tag=recpark&since=' + idAt(1150))).posts.every((p) => /#RecPark/.test(p.text) && p.who === 'Office Noun'), true);
  let found = [], next = null;
  do { const r = await get(e, `?who=%40mike${next ? '&cursor=' + next : ''}`); found.push(...r.posts); next = r.nextCursor; } while (next);
  assert.deepEqual(found.map((p) => p.text), ['t7 #recparking']);
  for (const bad of ['?tag=two%20words', '?tag=a.b', '?who=', '?who=%40']) assert.equal((await get(e, bad)).status, 400, bad);
});
test('the new-since lines: where they go, and nothing on a first visit', async () => {
  const { sinceMarks, permalink, POST_ID } = await import('../src/scripts/shortwave-extras.ts');
  const ids = [idAt(5), '', idAt(4), idAt(3), idAt(2)];
  assert.deepEqual(sinceMarks(ids, idAt(3), idAt(5), false), { start: 0, end: 3, label: '2 new since you were here', endText: 'that’s everything.' });
  assert.deepEqual(sinceMarks(ids, idAt(3), idAt(4), false), { start: 2, end: 3, label: '1 new since you were here', endText: 'that’s everything.' });
  assert.deepEqual(sinceMarks(ids.slice(0, 3), idAt(1), idAt(5), true), { start: 0, end: -1, label: '2+ new since you were here', endText: 'that’s everything.' });
  assert.equal(sinceMarks(ids, '', idAt(5), false), null);
  assert.equal(sinceMarks(ids, idAt(5), idAt(5), false), null);
  assert.ok(POST_ID.test(idAt(5)) && permalink);
});

const say = async (e, b) => { await new Promise((r) => setTimeout(r, 2)); const r = await handleShortwave(post(b), e); return { status: r.status, ...(await r.json()) }; };
test('replies: one level under the first post, read in time order, with everything a post can do', async () => {
  const e = env();
  const root = (await say(e, { text: 'who is at the courts?' })).post;
  assert.ok(!('reply_to' in root) && !('root' in root));
  const a = (await say(e, { text: 'two of us', reply_to: root.id, via: 'agent', ...picture, chain })).post;
  assert.equal(a.reply_to, root.id); assert.equal(a.root, root.id); assert.equal(a.image, picture.image); assert.deepEqual(a.chain, chain);
  const b = (await say(e, { text: 'on my way', reply_to: a.id })).post;
  assert.equal(b.reply_to, a.id); assert.equal(b.root, root.id);
  await say(e, { text: 'unrelated' });
  for (const id of [root.id, a.id, b.id]) {
    const t = await get(e, '?thread=' + id);
    assert.equal(t.root, root.id); assert.equal(t.more, false);
    assert.deepEqual(t.posts.map((p) => p.text), ['who is at the courts?', 'two of us', 'on my way']);
  }
  assert.equal((await get(e, '')).posts.length, 4);
  e.VISITS.data.delete('shortwave:post:v1:' + root.id);
  assert.deepEqual((await get(e, '?thread=' + root.id)).posts.map((p) => p.text), ['two of us', 'on my way']);
});
test('replies: a missing or bad reply_to saves nothing and does not use the limit', async () => {
  const e = env();
  for (const bad of [idAt(5), 'abc', 7, null]) {
    const r = await say(e, { text: 'x', reply_to: bad });
    assert.equal(r.status, 400, String(bad)); assert.match(r.error, /reply_to/);
  }
  assert.equal(e.VISITS.data.size, 0); assert.equal(e.PC_RATES_KV.data.size, 0);
  for (const id of [idAt(5), 'nope']) assert.equal((await get(e, '?thread=' + id)).status, 404);
  const root = (await say(e, { text: 'root' })).post;
  for (let i = 0; i < 19; i++) assert.equal((await say(e, { text: 'r' + i, reply_to: root.id })).status, 201);
  assert.equal((await say(e, { text: 'over', reply_to: root.id })).status, 429, 'replies share the hourly limit');
});
test('a long thread stops at 100 and says there is more', async () => {
  const e = await seeded([[1000, {}]]);
  for (let i = 1; i <= 120; i++) await e.VISITS.put(`shortwave:thread:v1:${idAt(1000)}:${String(1000 + i).padStart(13, '0')}:x`.replace(/x$/, idAt(1000 + i)), JSON.stringify({ id: idAt(1000 + i), text: 'r' + i, root: idAt(1000) }));
  const t = await get(e, '?thread=' + idAt(1000));
  assert.equal(t.posts.length, 100); assert.equal(t.posts[1].text, 'r1'); assert.equal(t.more, true);
});
test('grouping and the new-since lines with replies', async () => {
  const { groupThreads, sinceMarks } = await import('../src/scripts/shortwave-extras.ts');
  const items = [{ key: 'bar:c', root: 'a', at: '3' }, { key: 'bar:b', at: '2' }, { key: 'bar:d', root: 'a', at: '2.5' }, { key: 'bar:a', at: '1' }, { key: 'bar:e', root: 'gone', at: '0' }];
  assert.deepEqual(groupThreads(items).map((g) => [g.item.key, g.replies.map((r) => r.key)]), [['bar:b', []], ['bar:a', ['bar:d', 'bar:c']], ['bar:e', []]]);
  const ids = [idAt(5), idAt(3)];
  assert.equal(sinceMarks(ids, idAt(3), idAt(5), false, { above: 1, below: 2 }).label, '4 new since you were here');
  assert.match(sinceMarks(ids, idAt(3), idAt(5), false, { above: 0, below: 2 }).endText, /2 new replies under older posts/);
  assert.equal(sinceMarks([idAt(3)], idAt(3), idAt(5), false, { above: 0, below: 1 }).label, '1 new reply under older posts since you were here');
});
