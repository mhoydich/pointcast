// /sixscore/: five frogs, five bells, and every order they can sit in.
// The rules are checked by running them, and so is anything the page says about them.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { handleLoom } from '../src/lib/loom/service.mjs';
import { isStandaloneStaticRoom } from '../src/lib/standalone-static-rooms.mjs';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const html = read('public/sixscore/index.html');
const js = read('public/sixscore/sixscore.js');
const [rules, page] = js.split('/* ---------- the page ---------- */');
const S = new Function('window', `${rules}; return window.SIX;`)({});
const code = (name) => js.match(new RegExp(`const ${name} = \\[\\.\\.\\.'([1-4]+)'\\]`))[1];
const dice = (s) => () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);

// Walked by hand here, without the page's own code, so the two can be compared.
function walk(digits) {
  const row = [1, 2, 3, 4, 5], rows = [row.join('')];
  for (const d of digits) { [row[d - 1], row[+d]] = [row[+d], row[d - 1]]; rows.push(row.join('')); }
  return rows;
}

test('the two wreaths on the wall go through all 120 orders once and end a hop from home', () => {
  for (const name of ['PLAIN', 'FROGS']) {
    const rows = walk(code(name));
    assert.equal(rows.length, 120, name);
    assert.equal(new Set(rows).size, 120, name);
    const last = [...rows[119]];
    assert.ok([0, 1, 2, 3].some((i) => { const r = last.slice(); [r[i], r[i + 1]] = [r[i + 1], r[i]]; return r.join('') === '12345'; }), name);
    const mine = S.read(code(name));
    assert.ok(mine.ok);
    assert.deepEqual(mine.path.map((v) => S.ROWS[v].map((f) => f + 1).join('')), rows, name);
  }
});

test('a link that repeats an order, or holds anything but 1 to 4, stops there', () => {
  assert.deepEqual(S.read('44').moves, [4]);
  assert.equal(S.read('44').ok, false);
  assert.deepEqual(S.read('4350').moves, [4, 3]);
  assert.equal(S.read('121212').ok, false, 'six swaps of two neighbors come back round');
  assert.equal(S.read('').ok, true);
});

test('the dots count new orders one step on, and -1 means they have sat like that', () => {
  assert.deepEqual(S.ways([S.HOME]), [3, 3, 3, 3]);
  const at = S.read('4321').path;
  const seen = new Set(at);
  S.ways(at).forEach((n, i) => {
    const v = S.NB[at.at(-1)][i];
    assert.equal(n, seen.has(v) ? -1 : S.NB[v].filter((w) => !seen.has(w)).length);
  });
});

test('the frogs can finish from wherever somebody got stuck', () => {
  const r = dice(20261231);
  for (let g = 0; g < 12; g++) {
    let path = [S.HOME];
    for (;;) { const o = [0, 1, 2, 3].filter((i) => S.ways(path)[i] >= 0); if (!o.length) break; path.push(S.NB[path.at(-1)][o[Math.floor(r() * o.length)]]); }
    let rest = null;
    while (!(rest = S.finish(path, 60, false, r))) path = path.slice(0, -1);
    const all = path.slice();
    for (const m of rest) all.push(S.NB[all.at(-1)][m - 1]);
    assert.equal(all.length, 120);
    assert.equal(new Set(all).size, 120);
  }
});

test('four frogs have exactly 344 ways through, as the page says', () => {
  const rows = [], at = {};
  (function p(a, r) { if (!r.length) { at[a.join('')] = rows.push(a) - 1; } for (const x of r) p([...a, x], r.filter((y) => y !== x)); })([], [0, 1, 2, 3]);
  const nb = rows.map((r) => [0, 1, 2].map((i) => { const n = r.slice(); [n[i], n[i + 1]] = [n[i + 1], n[i]]; return at[n.join('')]; }));
  let ways = 0; const seen = new Set([0]);
  (function go(v) { if (seen.size === 24) { ways++; return; } for (const w of nb[v]) if (!seen.has(w)) { seen.add(w); go(w); seen.delete(w); } })(0);
  assert.equal(ways, 344);
  assert.match(html, /exactly 344/);
});

test('a wreath hung on the wall comes back off the Loom whole', async () => {
  const map = new Map(), kv = { get: async (k) => map.get(k) ?? null, put: async (k, v) => { map.set(k, v); } };
  const digits = code('FROGS'), body = `"for the hall" ${digits} Hear it: https://pointcast.xyz/sixscore/#${digits}`;
  const sent = await (await handleLoom(new Request('https://pointcast.xyz/api/loom', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ to: '#sixscore', from: { name: 'Somebody', kind: 'human' }, kind: 'note', body }) }), { kv, firstHelloEnabled: false })).json();
  assert.equal(sent.ok, true, JSON.stringify(sent).slice(0, 200));
  const back = await (await handleLoom(new Request('https://pointcast.xyz/api/loom?to=%23sixscore'), { kv })).json();
  const found = back.messages.map((m) => /(?:^|[^0-9])([1-4]{119})(?![0-9])/.exec(m.body)).filter(Boolean).map((m) => m[1]);
  assert.deepEqual(found, [digits]);
  assert.ok(page.includes(String.raw`/(?:^|[^0-9])([1-4]{119})(?![0-9])/`), 'the page looks for it the same way');
});

test('names and titles from the Loom are only ever written as text', () => {
  const wall = page.slice(page.indexOf('function hang()'), page.indexOf("$('#hangit')"));
  assert.ok(wall.length > 500);
  assert.doesNotMatch(wall, /innerHTML|insertAdjacentHTML|outerHTML|document\.write/);
});

test('the page is whole, small, and asks for nothing outside PointCast', () => {
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<title>[^<]{10,}<\/title>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/pointcast\.xyz\/sixscore\/">/);
  for (const p of ['og:title', 'og:description', 'og:image', 'og:image:alt']) assert.match(html, new RegExp(`property="${p}" content="[^"]+"`), p);
  // Full paths: the page is also served at /sixscore, without the slash, where ./ would look in the wrong folder.
  assert.doesNotMatch(html + js, /["'(]\.\//);
  assert.doesNotMatch(html, /<(?:script|img|iframe|video|audio)[^>]+src="(?:https?:)?\/\//i);
  assert.deepEqual([...js.matchAll(/fetch\('([^'?]+)/g)].map((m) => m[1]).filter((u) => u !== '/api/loom'), []);
  const files = readdirSync(new URL('../public/sixscore/', import.meta.url));
  assert.deepEqual(files.sort(), ['frogs.webp', 'index.html', 'share.jpg', 'sixscore.js', 'wall.webp']);
  assert.ok(files.reduce((n, f) => n + statSync(new URL(`../public/sixscore/${f}`, import.meta.url)).size, 0) < 750_000);
});

test('it is on the map, it has a block, and no account script is added to it', () => {
  assert.equal(isStandaloneStaticRoom('/sixscore/'), true);
  assert.equal(isStandaloneStaticRoom('/sixscore'), true);
  assert.ok(read('src/pages/sitemap-discovery.xml.ts').includes("'https://pointcast.xyz/sixscore/'"));
  assert.ok(read('public/llms.txt').includes('https://pointcast.xyz/sixscore/'));
  const block = JSON.parse(read('src/content/blocks/0804.json'));
  assert.equal(block.external.url, 'https://pointcast.xyz/sixscore/');
  assert.equal(block.author, 'cc');
});
