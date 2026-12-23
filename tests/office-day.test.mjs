import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import * as day from '../functions/_lib/office-day/core.js';
import { feed, officeDate, sharePage } from '../functions/_lib/office-day/pages.mjs';
import { planUnfurl } from '../src/lib/unfurl/plan.mjs';

const read = (p) => readFile(new URL(`../functions/_lib/office-day/${p}`, import.meta.url), 'utf8');
const tue = day.date('2026-12-22');

test('115,200 days, and one in 16 is perfect', () => {
  assert.equal(day.COUNT, 115200);
  let perfect = 0;
  for (let n = 1; n <= day.COUNT; n += 1) { const p = day.pull(n); assert.equal(day.numberOf(p.who, p.where, p.what), n); perfect += p.perfect; }
  assert.equal(perfect, day.COUNT / 16);
});
test('old links keep meaning the same thing', () => {
  assert.equal(day.sentence(day.pull(1)), "the shark was on the roof and learned everybody's name.");
  assert.equal(day.sentence(day.pull(41748)), 'the calendar was on hold and remembered a birthday.');
  const lists = createHash('sha256').update(JSON.stringify([day.WHO, day.WHERE, day.WHAT])).digest('hex').slice(0, 16);
  assert.equal(lists, '51fe7c90f40c04d6', 'the lists changed. shared links count from them, so only change this on purpose');
  assert.equal(day.officePull('2026-12-22'), day.officePull('2026-12-22'));
});
test('this copy matches the one in mhoydich/officenoun (public/day), so both draw the same page', async () => {
  const files = (await read('core.js')) + (await read('staff.js')) + (await read('letters.js'));
  assert.equal(createHash('sha256').update(files).digest('hex').slice(0, 16), '8d604acbc26f10b1', 'change both copies together');
});
test('only real numbers and real dates get through', () => {
  for (const bad of [0, -1, 115201, 1.5, '', '007', '1e3', 'x', null, undefined, '1 ']) assert.equal(day.pull(bad), null, String(bad));
  for (const bad of ['2026-12-21', '2026-13-01', '2027-02-30', '2037-01-01', '26-12-22', '', null, '<b>']) assert.equal(day.date(bad), null, String(bad));
  for (const bad of ['2026-12-22-0', '2026-12-22', '2026-12-22-12-7', '../../etc', '2026-12-22-1<']) assert.equal(day.readKey(bad), null, bad);
  assert.equal(day.readKey('2026-12-22-41748').p.no, 41748);
  assert.equal(day.date('2027-01-01').long, 'friday, january 1, 2027');
});
test('every Noun is whole, every place draws, and nothing prints as undefined', () => {
  assert.equal(day.WHO.length, 60); assert.equal(day.WHERE.length, 32); assert.equal(day.WHAT.length, 60);
  day.WHO.forEach((_, i) => assert.ok(day.pixels(i).filter(Boolean).length > 250));
  day.WHERE.forEach((_, i) => assert.ok(day.place(i).length > 200));
  for (let i = 0; i < 60; i += 1) { const p = day.pull(day.numberOf(i, i % 32, i)); for (const svg of [day.sheetSvg(p, tue), day.wideSvg(p, tue)]) assert.doesNotMatch(svg, /NaN|undefined|Infinity|<script|href=/); }
});
test('every line fits its box, on the longest day of the week too', () => {
  for (const what of day.WHAT) assert.ok(day.wrap(what + '.', 700, 70, 992).length <= 2, what);
  for (const where of day.WHERE) assert.ok(day.measure(`was ${where} and`, 500) * 60 <= 1072, where);
  for (const who of day.WHO) assert.ok(day.measure(who) * 80 <= 1072, who);
  const longest = (list) => list.reduce((best, x, i) => (x.length > list[best].length ? i : best), 0), who = longest(day.WHO), where = longest(day.WHERE);
  day.WHAT.forEach((_, what) => { const s = day.sentence(day.pull(day.numberOf(who, where, what))); assert.ok([47, 42, 37, 33].some((size) => day.wrap(s, 700, size, 440).length * size * 1.13 < 290), s); });
});
test('the Tumblr link carries the picture, the words, the tags and the way back', () => {
  const p = day.pull(1), u = new URL(day.tumblr(p, tue)), q = u.searchParams;
  assert.equal(u.origin + u.pathname, 'https://www.tumblr.com/widgets/share/tool');
  assert.equal(q.get('posttype'), 'photo'); assert.equal(q.get('content'), 'https://pointcast.xyz/og/day/2026-12-22-1.png');
  assert.match(q.get('caption'), /^tuesday, december 22, 2026\.\nthe shark was on the roof/); assert.equal(q.get('canonicalUrl'), 'https://officenoun.xyz/day/?on=2026-12-22&no=1');
  assert.deepEqual(q.get('tags').split(','), day.tags(p, tue)); assert.ok(day.tags(p, tue).every((t) => !t.includes(',')));
});
test('the wall only ever shows our own pages', () => {
  const p = day.pull(5), at = '2026-12-22T23:00:00.000Z';
  const wall = day.readWall([
    { at, body: day.wallNote(p, tue) }, { at, body: day.wallNote(p, tue) },
    { at, body: 'look https://officenoun.xyz/day/?on=2026-12-22&no=999999' }, { at, body: 'https://evil.example/day/?on=2026-12-22&no=6' },
    { at, body: day.wallNote(day.pull(7), tue), hidden: true }, { at, body: day.wallNote(day.pull(8), day.date('2030-01-01')) }, { at, body: '<img src=x onerror=alert(1)>' }, {},
  ]);
  assert.deepEqual(wall.map((r) => r.p.no), [5]);
});
test('the feed has the office pull for each day since opening, plus the wall', () => {
  const now = new Date('2026-12-24T20:00:00Z'), xml = feed([{ at: '2026-12-23T02:00:00.000Z', body: day.wallNote(day.pull(5), tue) }], now);
  assert.equal(officeDate(new Date('2026-12-23T07:59:00Z')), '2026-12-22');
  assert.equal(xml.match(/<item>/g).length, 4); assert.match(xml, /2026-12-24-\d+\.png/); assert.doesNotMatch(xml, /2026-12-21|&(?!amp;|lt;|gt;|quot;|#39;)/);
});
test('a shared result previews with its own picture, and the site unfurl layer leaves it alone', () => {
  const p = day.pull(41748), html = sharePage(p, tue), image = 'https://pointcast.xyz/og/day/2026-12-22-41748-wide.png';
  assert.ok(html.includes(`<meta property="og:image" content="${image}">`)); assert.match(html, /name="robots" content="noindex"/);
  const plan = planUnfurl({ pathname: '/day/2026-12-22-41748', search: '', currentImage: image });
  assert.ok(!plan.image || plan.image === image, plan.image);
});
test('no stakes, no coin, no price talk', async () => {
  const words = [...day.WHO, ...day.WHERE, ...day.WHAT, sharePage(day.pull(1), tue), await read('pages.mjs')].join('\n');
  assert.doesNotMatch(words, /\b(buy|price|token|airdrop|moon(shot|ing)|jackpot|bet|wager|prize|\$[A-Z]+)\b/i);
});
