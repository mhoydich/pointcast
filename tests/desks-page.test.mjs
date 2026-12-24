import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { onRequestGet as route } from '../functions/d/[[path]].ts';
import { cardSvg, nameOnCard } from '../functions/_lib/desk-card.mjs';
import { pixels } from '../functions/_lib/desk-staff.mjs';
import { cardHash, facts, pageHtml, words } from '../functions/_lib/desks.mjs';

const json = (name) => JSON.parse(readFileSync(new URL(`../functions/_lib/${name}`, import.meta.url)));
const art = json('desk-staff-data.json'), things = json('desk-things.json');
const desk = (name = 'Sam', thing = 0) => ({ name, thing });
const of = (n, d = null, left = null, right = null) => facts(n, { desk: d, left, right });
const say = (...a) => { const w = words(of(...a)); return [w.title, w.description]; };

test('the words for taken and empty', () => {
  assert.deepEqual(say(8675309, desk()), ["desk 8,675,309 is Sam's.", 'floor 8, row 675, seat 309. the desk next to it is empty.']);
  assert.deepEqual(say(8675309, desk(), desk('Bo'), desk('Cy'))[1], 'floor 8, row 675, seat 309. both desks next to it are taken.');
  assert.equal(say(8675309, desk(), desk('Bo'))[1], 'floor 8, row 675, seat 309. the desk next to it is empty.');
  assert.equal(say(2000, desk(), null, desk('Bo'))[1], 'floor 0, row 2, seat 0. the desk next to it is taken.');
  assert.equal(say(8675309, desk('James'))[0], "desk 8,675,309 is James's.");
  assert.deepEqual(say(8675310, null, desk()), ['desk 8,675,310 is empty.', "it's next to Sam. somebody should sit there."]);
  assert.equal(say(8675310, null, null, desk('Bo'))[1], "it's next to Bo. somebody should sit there.");
  assert.equal(say(8675310)[1], 'floor 8, row 675, seat 310. nobody has ever sat there.');
});

test('kept, the front desk and the roof', () => {
  assert.deepEqual(say(123), ['desk 123 is kept.', "it's for whoever had holiday special no. 123."]);
  assert.deepEqual(say(5, desk('VanExile', 10)), ["desk 5 is VanExile's.", 'floor 0, row 0, seat 5. it came with holiday special no. 5.']);
  assert.deepEqual([of(5, desk(), null, desk('Bo')).right.state, of(5, desk()).left.state], ['lit', 'kept']);
  assert.equal(of(1000, null, null, null).left.state, 'none');
  assert.deepEqual(say(0), ['the front desk.', 'ring the bell.']);
  assert.deepEqual(say(1_000_000_000), ['desk 1,000,000,000 is empty.', "floor 1,000 is the roof. there's one desk on it."]);
  assert.equal(say(1_000_000_000, desk())[1], "floor 1,000 is the roof. there's one desk on it.");
});

test('a name with markup in it stays words', () => {
  const name = `<b a="1">&'x`;
  for (const f of [of(5000, desk(name)), of(5001, null, desk(name))]) {
    const html = pageHtml(f);
    assert.ok(!html.includes('<b '), 'no tag got in');
    assert.ok(html.includes('&lt;b a=&quot;1&quot;&gt;&amp;&#39;x'));
    xml(cardSvg(art, things, f));
  }
});

test('the page sends people on and keeps their query', () => {
  const html = pageHtml(of(8675309, desk()));
  assert.ok(html.includes('<meta http-equiv="refresh" content="0;url=https://officenoun.xyz/desks/#8675309">'));
  assert.ok(html.includes(`location.replace("https://officenoun.xyz/desks/"+location.search+'#8675309')`));
  assert.ok(html.includes('<a id="go" href="https://officenoun.xyz/desks/#8675309">'));
  assert.ok(html.includes('content="noindex"') && html.includes('name="twitter:site" content="@officenoun"') && html.includes('summary_large_image'));
  assert.ok(html.includes(`https://pointcast.xyz/og/desk.png?n=8675309&amp;v=${cardHash(of(8675309, desk()))}`));
});

test('the card gets a new address when what is on it changes', () => {
  const base = cardHash(of(5001, desk()));
  assert.equal(base, cardHash(of(5001, desk())));
  for (const f of [of(5001, desk('Bo')), of(5001, desk('Sam', 1)), of(5001, desk(), desk()), of(5001)]) assert.notEqual(cardHash(f), base);
});

test('the route', async () => {
  const sqlite = new DatabaseSync(':memory:');
  const AUTH_DB = { prepare: (sql) => ({ args: [], bind(...a) { this.args = a; return this; }, async first() { return sqlite.prepare(sql).get(...this.args) ?? null; }, async all() { return { results: sqlite.prepare(sql).all(...this.args) }; }, async run() { sqlite.prepare(sql).run(...this.args); } }) };
  const get = (path, env = { AUTH_DB }) => route({ request: new Request(`https://pointcast.xyz${path}`), env });
  const { io, forgetHidden } = await import('../functions/_lib/desks-store.mjs');
  const real = io.fetch;
  io.fetch = async () => new Response('{"hidden":[5001]}');
  forgetHidden();
  try {
    const empty = await get('/d/5000');
    assert.equal(empty.headers.get('cache-control'), 'public, max-age=60');
    assert.match(await empty.text(), /desk 5,000 is empty\./);
    sqlite.exec("INSERT INTO desks (n, name, line, thing, kind, at, seen, key_hash) VALUES (5001, 'Rude', '', 0, 'person', 1, 1, 'h')");
    assert.match(await (await get('/d/5001/')).text(), /desk 5,001 is somebody&#39;s\./);
    for (const path of ['/d/', '/d/abc', '/d/1000000001', '/d/5/6', '/d']) {
      const r = await get(path);
      assert.deepEqual([r.status, r.headers.get('location')], [302, 'https://officenoun.xyz/desks/'], path);
    }
    assert.equal((await get('/d/5000', {})).headers.get('location'), 'https://officenoun.xyz/desks/#5000');
  } finally { io.fetch = real; }
  assert.match(readFileSync(new URL('../functions/_middleware.ts', import.meta.url), 'utf8'), /startsWith\('\/d\/'\)\) return next\(\);/);
});

/** Enough of an XML parser to catch a stray tag, quote or ampersand. xmllint too, where there is one. */
function xml(svg) {
  const open = [];
  const rest = svg.replace(/<(\/?)([a-zA-Z]+)((?:\s+[\w:-]+="[^<"]*")*)\s*(\/?)>/g, (_, close, tag, __, self) => {
    if (close) assert.equal(open.pop(), tag);
    else if (!self) open.push(tag);
    return '';
  });
  assert.deepEqual(open, []);
  assert.ok(!/[<>]/.test(rest), 'a tag that does not parse');
  assert.ok(!/&(?!(amp|lt|gt|quot|#39);)/.test(svg), 'a bare ampersand');
  if (existsSync('/usr/bin/xmllint')) execFileSync('/usr/bin/xmllint', ['--noout', '-'], { input: svg });
}
const texts = (svg) => [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);

test('the card parses, and says only what it should', () => {
  const cases = [of(8675309, desk(), desk('Bo', 23)), of(8675310, null, desk()), of(1_000_000_000), of(0), of(123), of(5000, desk('小明', 5))];
  for (const f of cases) {
    const svg = cardSvg(art, things, f);
    xml(svg);
    assert.match(svg, /width="1200" height="630"/);
    for (const t of texts(svg)) assert.ok(!/\$|0x|tz[123]|KT1|coin|price|eth\b|tez/i.test(t), t);
  }
  assert.deepEqual(texts(cardSvg(art, things, of(5000, desk('小明')))), ['empty', '5,000', 'somebody&#39;s desk.', 'a billion desks.', '@officenoun']);
  assert.deepEqual(texts(cardSvg(art, things, of(8675310, null, desk()))), ['empty', 'empty', '8,675,310', 'is empty.', 'a billion desks.', '@officenoun']);
  assert.deepEqual(['Zoë', 'O’Brien', 'Ω', 'Łukasz'].map(nameOnCard), ['Zoë', 'O’Brien', 'somebody', 'somebody']);
});

test('nothing is drawn over a Noun', () => {
  const svg = cardSvg(art, things, of(8675309, desk(), desk(), desk()));
  assert.equal((svg.match(/id="noun-/g) ?? []).length, 3);
  // Each Noun's box against every rect drawn after it.
  for (const m of svg.matchAll(/<g id="noun-(\d+)">.*?<\/g><\/g>/g)) {
    const cells = [...m[0].matchAll(/x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)].map((r) => r.slice(1).map(Number));
    const x0 = Math.min(...cells.map((c) => c[0])), x1 = Math.max(...cells.map((c) => c[0] + c[2])), y0 = Math.min(...cells.map((c) => c[1]));
    for (const r of svg.slice(m.index + m[0].length).matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)) {
      const [x, y, w, h] = r.slice(1).map(Number);
      assert.ok(x >= x1 || x + w <= x0 || y + h <= y0 || y >= 520, `rect at ${x},${y} covers noun ${m[1]}`);
    }
  }
});

test("desk n's Noun is employee n's", () => {
  // From officenoun's /billion/staff.js.
  const want = { 1: 'e02a7aca3011c176', 2: 'ae14d883ebf639f1', 1000: '94472f94e8e217cf', 8675309: '6cff6edbc8ca15ef', 8675310: 'cc067f8fc1c6b6c1', 999999999: 'a812eb40797fc8be', 1000000000: 'daa0b62c57ea4818' };
  for (const [n, hash] of Object.entries(want)) assert.equal(createHash('sha256').update(pixels(art, Number(n))).digest('hex').slice(0, 16), hash, n);
});

test('twenty-four things, sixteen by sixteen', () => {
  assert.equal(things.things.length, 24);
  for (const t of things.things) {
    assert.equal(t.px.length, 256, t.name);
    for (const c of t.px) assert.ok(c === '.' || t.pal[parseInt(c, 36)], t.name);
  }
});

const waiting = (name, by = 'jo', left = null) => facts(412009003, { desk: { ...desk(name, 3), kind: 'lamp' }, left, right: null, lamp: { by, because: 0, got: 0 } });

test("a lamp's link says who it's for, in the language it was left in, and keeps its pass", () => {
  const f = waiting('maria');
  assert.deepEqual([f.state, f.name, f.by], ['lamp', 'maria', 'jo']);
  assert.equal(words(f).title, "there's a lamp on for maria.");
  assert.equal(words(f).description, 'jo left it on, on floor 412. it stays on.');
  assert.equal(words(waiting('maria', '')).description, 'somebody left it on, on floor 412. it stays on.');
  assert.equal(words(f, 'es').title, 'hay una lámpara encendida para maria.');
  assert.equal(words(f, 'toString').title, words(f).title);
  assert.deepEqual(['ゆき', 'おばあちゃん', 'お母さん'].map((x) => words(waiting(x), 'ja').title), ['ゆき さんのために、灯りがついています。', 'おばあちゃんのために、灯りがついています。', 'お母さんのために、灯りがついています。']);
  const html = pageHtml(f, { pass: 'abcDEF12345', l: 'ja' });
  assert.match(html, /<html lang="ja">/);
  assert.match(html, /og:url" content="https:\/\/pointcast\.xyz\/d\/412009003\?for=abcDEF12345&amp;l=ja"/);
  assert.match(html, /url=https:\/\/officenoun\.xyz\/desks\/\?for=abcDEF12345&amp;l=ja#412009003/);
  assert.match(html, /og\/desk\.png\?n=412009003&amp;v=[0-9a-f]{8}&amp;l=ja/);
  const odd = pageHtml(f, { pass: '"><script>', l: '"><b>' });
  assert.ok(!odd.includes('"><script>') && !odd.includes('"><b>'));
  assert.ok(!pageHtml(of(8675309, desk()), { pass: 'abcDEF12345', l: 'es' }).includes('abcDEF12345'), "only a lamp's link has one");
  assert.notEqual(cardHash(f), cardHash({ ...f, state: 'taken' }));
});

test("the lamp's card: an empty chair, a note, and no Noun until somebody's in it", () => {
  const svg = cardSvg(art, things, waiting('maria'));
  assert.ok(svg.includes('>for maria.<') && svg.includes('the lamp\u2019s on.') && !svg.includes('noun-412009003'));
  assert.ok(cardSvg(art, things, waiting('maria'), 'pt').includes('>pra maria.<'));
  const zh = cardSvg(art, things, waiting('小明'), 'zh');
  assert.ok(!zh.includes('小明') && zh.includes('desk 412,009,003.'), "a name the lettering can't draw is left off");
  const next = cardSvg(art, things, of(8675309, desk(), { ...desk('maria', 3), kind: 'lamp' }));
  assert.ok(next.includes('noun-8675309') && !next.includes('noun-8675308'));
});
