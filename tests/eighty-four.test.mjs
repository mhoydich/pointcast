// /pray/eighty-four/: the yoga book. Eighty-four poses, seven chapters of twelve, one frog.
// These checks hold its promises: the words are whole, nothing leaves the folder,
// one storage key, sound and speech only after a tap, and the page reads without scripts.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { isStandaloneStaticRoom } from '../src/lib/standalone-static-rooms.mjs';

const file = name => readFileSync(new URL('../' + name, import.meta.url));
const read = name => file(name).toString('utf8');
const root = 'public/pray/eighty-four/';
const url = 'https://pointcast.xyz/pray/eighty-four/';
const html = read(root + 'index.html');
const css = read(root + 'book.css');
const js = read(root + 'book.js');
const box = { window: {} };
runInNewContext(read(root + 'poses.js'), box, { timeout: 1000 });
const book = JSON.parse(JSON.stringify(box.window.BOOK));
const { poses, chapters, lines, eras, teachers, sets } = book;
const ids = poses.map(p => p.id);

test('The book is listed once in each prayer directory and in both discovery feeds', () => {
  for (const base of ['', 'rooms/']) {
    const links = [...read('public/pray/' + base + 'index.html').matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)]
      .filter(([, path]) => new URL(path, 'https://pointcast.xyz/pray/' + base).href === url);
    assert.equal(links.length, 1, base || 'door');
  }
  assert.equal(read('src/pages/sitemap-discovery.xml.ts').split("'" + url + "'").length, 2);
  assert.ok(read('public/llms.txt').includes('(' + url + ')'));
  assert.ok(html.includes('rel="canonical" href="' + url + '"'));
  assert.ok(html.includes('property="og:url" content="' + url + '"'));
  assert.ok(isStandaloneStaticRoom('/pray/eighty-four/'));
  assert.ok(read('functions/_middleware.ts').match(/const paperRooms = \[([^\]]*)\]/)?.[1].includes("'/pray/eighty-four/'"));
});

test('Eighty-four poses, each one whole, in seven chapters of twelve', () => {
  assert.equal(poses.length, 84);
  assert.equal(new Set(ids).size, 84);
  poses.forEach((p, i) => {
    assert.equal(p.n, i + 1);
    for (const key of ['id', 'en', 'sa', 'de', 'say', 'mean', 'a', 'b', 'c', 'feel', 'care', 'story', 'src', 'stay']) {
      assert.ok(typeof p[key] === 'string' && p[key].trim(), p.id + ' ' + key);
    }
    assert.match(p.de, /^[\u0900-\u097f ]+$/, p.id);
    assert.ok([1, 2, 3].includes(p.lv) && p.t >= 10 && p.k.length && p.ln.length, p.id);
    assert.doesNotMatch(JSON.stringify(p), /[\u2013\u2014]/, p.id);
  });
  assert.deepEqual(chapters.map(c => c.from), [1, 13, 25, 37, 49, 61, 73]);
  assert.deepEqual(JSON.parse(read(root + 'poses.json')).poses, poses);
});

test('Lines, centuries, teachers and sets only point at poses that exist', () => {
  assert.equal(lines.length, 12);
  assert.deepEqual([...lines.map(l => l.h)].sort((a, b) => a - b), [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23]);
  for (const l of lines) {
    assert.equal(lines.find(x => x.id === l.pair).pair, l.id);
    assert.ok(poses.filter(p => p.ln.includes(l.id)).length >= 4, l.id);
    assert.match(js, new RegExp('\\b' + l.id + ":'M"), l.id + ' is drawn on the frog');
  }
  assert.deepEqual(eras.flatMap(e => e.ids).sort((a, b) => a - b), poses.map(p => p.n));
  assert.equal(eras.find(e => e.name === '1900s').ids.length, 39, 'the heading says thirty-nine');
  for (const n of [...teachers.flatMap(t => t.ids), ...sets.flatMap(s => s.items.map(x => x[0]))]) assert.ok(poses[n - 1], String(n));
});

test('The page reads without scripts: every pose, line and teacher is in the HTML', () => {
  for (const p of poses) assert.ok(html.includes('<a class="p" href="#pose/' + p.id + '" data-n="' + p.n + '">'), p.id);
  for (const l of lines) assert.ok(html.includes(l.route), l.id);
  for (const t of teachers) assert.ok(html.includes(t.who), t.who);
  assert.match(html, /not a teacher, and it’s certainly not a doctor/);
  assert.match(html, /drawn with AI/);
  assert.doesNotMatch(html, /[\u2013\u2014]|&mdash;|&ndash;/);
});

test('It stays in its folder: no requests, no accounts, one storage key, no sound before a tap', () => {
  assert.doesNotThrow(() => new Function(js));
  assert.doesNotMatch(js, /\b(fetch|XMLHttpRequest|sendBeacon|WebSocket|EventSource|sessionStorage|indexedDB)\b|document\.cookie|innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\b/);
  assert.deepEqual([...js.matchAll(/localStorage\.(?:get|set)Item\((\w+)/g)].map(m => m[1]), ['KEY', 'KEY']);
  assert.equal((js.match(/new A\(\)/g) || []).length, 1);
  assert.doesNotMatch(html, /<iframe\b|\bautoplay\b|<script[^>]+src="https?:/i);
  const assets = [
    ...[...html.matchAll(/(?:src|href)="(\.\/[^"#]+)"/g)].map(m => m[1]),
    ...[...css.matchAll(/url\(([^)]+)\)/g)].map(m => m[1]),
    ...[...js.matchAll(/'(\.\/media\/[a-z0-9.-]+\.webp)'/g)].map(m => m[1]),
    ...[1, 2, 3, 4, 5, 6, 7].map(n => `media/c${n}.webp`),
  ];
  for (const name of new Set(assets)) assert.ok(existsSync(new URL('../' + root + name, import.meta.url)), name);
  for (const name of new Set(assets.filter(n => n.endsWith('.webp')))) assert.equal(file(root + name).toString('ascii', 8, 12), 'WEBP', name);
  assert.equal(file(root + 'media/share.jpg').readUInt16BE(0), 0xffd8);
  const weight = ['small', 'body', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7'].reduce((sum, n) => sum + statSync(new URL('../' + root + `media/${n}.webp`, import.meta.url)).size, 0);
  assert.ok(weight < 5 * 1024 * 1024, 'pictures: ' + weight);
});

test('The films: every clip is there, small enough, and points at real poses in order', () => {
  const reel = read(root + 'reel.js');
  const stage = { window: {} };
  runInNewContext(reel, stage, { timeout: 1000 });
  const films = JSON.parse(JSON.stringify(stage.window.REEL.films));
  assert.ok(films.length >= 1);
  assert.equal(new Set(films.map(f => f.id)).size, films.length);
  let all = 0;
  for (const f of films) {
    assert.match(f.id, /^[a-z-]+$/);
    const clip = file(root + 'media/film/' + f.id + '.mp4');
    assert.equal(clip.toString('ascii', 4, 8), 'ftyp', f.id);
    assert.ok(clip.length < 6 * 1024 * 1024, f.id + ' ' + clip.length);
    all += clip.length;
    assert.ok(f.w > 300 && f.h > 200 && f.g > .5 && f.g <= 1 && f.arc.length === 2, f.id);
    let before = -1;
    for (const [n, starts, arrives] of f.marks) {
      assert.ok(poses[n - 1], f.id + ' ' + n);
      assert.ok(starts >= before && arrives > starts, f.id + ' ' + n);
      before = arrives;
    }
  }
  assert.ok(all < 40 * 1024 * 1024, 'films: ' + all);
  assert.equal(file(root + 'media/film/' + films[0].id + '.webp').toString('ascii', 8, 12), 'WEBP');
  // the site is close to its host's limit on the number of files, so this folder stays small
  assert.ok(readdirSync(new URL('../' + root + 'media/film/', import.meta.url)).length <= films.length + 1);
  // one request, for a clip in this folder, and only when a film is asked for
  assert.doesNotThrow(() => new Function(reel));
  assert.equal((reel.match(/\bfetch\(/g) || []).length, 1);
  assert.match(reel, /fetch\('\.\/media\/film\/'\+f\.id\+'\.mp4'\)/);
  assert.doesNotMatch(reel, /XMLHttpRequest|sendBeacon|WebSocket|EventSource|localStorage|https?:/);
  assert.match(reel, /v\.muted=true/);
  // no script, no WebGL or no films: the section never shows
  assert.match(html, /<section class="watch" id="watch"[^>]* hidden>/);
  assert.match(js, /!still\.matches&&!lean/);
});
