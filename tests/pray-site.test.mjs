// /pray/: a standalone, liftable prayer site in one static folder (public/pray/).
// These checks hold its promises: nothing outside the folder, relative links inside it,
// names checked and shown as text only, one storage key, no network, sound after a touch.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const collectionDir = 'public/pray/good-fortune/collection/';
const PAGES = ['public/pray/index.html', 'public/pray/fire/index.html', 'public/pray/bell/index.html', 'public/pray/sit/index.html', 'public/pray/good-fortune/index.html', collectionDir + 'index.html', 'public/pray/rooms/index.html'];
const js = read('public/pray/pray.js');
const collection = Object.fromEntries(['ten-words.js', 'ten-atmosphere.js', 'ten-music.js', 'collection.js'].map(file => [file, read(collectionDir + file)]));
const fortune = ['fortunes.js', 'sound.js', 'machine.js'].map(file => read('public/pray/good-fortune/' + file));
fortune.push(...Object.values(collection));
const pages = Object.fromEntries(PAGES.map((p) => [p, read(p)]));
const inline = (html) => [...html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n');

test('every page and pray.js parses', () => {
  assert.doesNotThrow(() => new Function(js));
  for (const script of fortune) assert.doesNotThrow(() => new Function(script));
  for (const [p, html] of Object.entries(pages)) assert.doesNotThrow(() => new Function(inline(html)), p);
});

test('each page is whole: lang, title, referrer, og tags, no outside files', () => {
  for (const [p, html] of Object.entries(pages)) {
    assert.match(html, /<html lang="en">/, p);
    assert.match(html, /<title>[^<]+<\/title>/, p);
    assert.ok(html.includes('<meta name="referrer" content="strict-origin">'), p);
    assert.match(html, /<meta property="og:title" content="[^"]+">/, p);
    assert.match(html, /<meta property="og:description" content="[^"]+">/, p);
    // src/href: relative inside the folder, data:, or an absolute pointcast.xyz room link
    for (const m of html.matchAll(/\s(?:src|href)="([^"]*)"/g)) {
      const v = m[1];
      // Inline SVG <use> elements must refer to a symbol in this document.
      if (/^#[a-z][a-z0-9-]*$/i.test(v)) {
        assert.ok(html.includes('<symbol id="' + v.slice(1) + '"'), p + ': missing symbol ' + v);
        continue;
      }
      assert.ok(/^(\.\/|\.\.\/|media\/|data:|https:\/\/pointcast\.xyz\/)/.test(v), `${p}: ${v}`);
      if (v.startsWith('https://pointcast.xyz/')) assert.ok(p.endsWith('public/pray/index.html') || p.endsWith('public/pray/rooms/index.html'), `${p} links out: ${v}`);
    }
    assert.doesNotMatch(html, /fonts\.googleapis|<script[^>]+src="https?:/i, p);
  }
});

test('relative files resolve inside public/pray/', () => {
  for (const [p, html] of Object.entries(pages)) {
    const dir = new URL(p.replace(/[^/]+$/, ''), root);
    for (const m of html.matchAll(/\s(?:src|href|poster)="((?:\.\.?\/|media\/)[^"?#]*)/g)) {
      const target = new URL(m[1], dir);
      assert.ok(target.pathname.includes('/public/pray/'), `${p}: ${m[1]} leaves the folder`);
      const file = target.pathname.endsWith('/') ? new URL('index.html', target) : target;
      assert.ok(existsSync(file), `${p}: ${m[1]} exists`);
    }
  }
});

test('nothing sent, one storage key', () => {
  const all = js + fortune.join('\n') + Object.values(pages).map(inline).join('\n');
  assert.doesNotMatch(all, /XMLHttpRequest|sendBeacon|WebSocket|EventSource|import\(|sessionStorage|document\.cookie|indexedDB/);
  // the only fetch is the fire loading its own sounds from media/
  assert.deepEqual([...all.matchAll(/fetch\(([^)]*)\)/g)].map((m) => m[1]), ["'media/'+name+'.mp3'"]);
  assert.match(js, /var KEY='pray-days-v1'/);
  const sets = [...all.matchAll(/localStorage\.setItem\(([^,]+),/g)].map((m) => m[1]);
  assert.deepEqual(sets, ['KEY']);
  for (const m of all.matchAll(/localStorage\.(getItem|setItem)/g)) {
    const before = all.slice(Math.max(0, m.index - 80), m.index);
    assert.match(before, /try\{/, 'storage is guarded');
  }
});

test('names: one rule, text only, never in the title', () => {
  assert.match(js, /P\.cleanName=function/);
  assert.match(js, /v\.length<=24/);
  const all = Object.values(pages).map(inline).join('\n');
  assert.doesNotMatch(all.replace(/breathEl\.innerHTML='&nbsp;'/g, ''), /innerHTML|outerHTML|insertAdjacentHTML|document\.write/);
  assert.doesNotMatch(all + js, /document\.title\s*=/);
  assert.match(pages['public/pray/bell/index.html'], /textContent='A bell is rung for '\+who\+'\.'/);
  assert.match(pages['public/pray/fire/index.html'], /textContent='A fire is lit for '\+arrivedFor\+'\.'/);
});

test('sound waits for a touch; the bell is synthesized', () => {
  assert.equal((js.match(/new AC\(/g) || []).length, 1);
  assert.match(js, /P\.audio=function\(\)\{ \/\* call only from a click, tap or key handler/);
  assert.match(js, /PARTIALS=\[\[0\.5,/);
  for (const p of ['public/pray/bell/index.html', 'public/pray/sit/index.html']) {
    // strike() is only reached from listeners
    const code = inline(pages[p]);
    assert.doesNotMatch(code.replace(/function [a-z]+\(\)\{[\s\S]*?\n\}/g, ''), /^P\.strike\(/m, p);
  }
  for (const html of Object.values(pages)) assert.doesNotMatch(html, /\bautoplay\b/);
});

test('door: prayer links, four intentions, day marks, at most eight rooms, signature', () => {
  const d = pages['public/pray/index.html'];
  for (const h of ['./fire/', './bell/', './sit/', './good-fortune/', './good-fortune/collection/']) assert.ok(d.includes(`href="${h}"`), h);
  assert.ok(pages['public/pray/good-fortune/index.html'].includes('href="./collection/"'));
  for (const i of ['thanks', 'asking', 'someone', 'remembering']) assert.ok(d.includes(`data-i="${i}"`), i);
  const rooms = d.match(/href="https:\/\/pointcast\.xyz\/[^"]+"/g) || [];
  assert.ok(rooms.length > 0 && rooms.length <= 8);
  for (const r of rooms) {
    const slug = r.slice('href="https://pointcast.xyz/'.length, -1);
    assert.ok(existsSync(new URL(`src/pages/${slug}.astro`, root)) || existsSync(new URL(`public/${slug}`, root)), slug);
  }
  assert.ok(d.includes('Made by Mike Hoydich and Claude'));
  for (const [p, html] of Object.entries(pages)) if (p !== 'public/pray/index.html') assert.ok(!html.includes('Mike Hoydich'), p);
});

test('every room: the full list lives on its own page, and each room exists', () => {
  const door = pages['public/pray/index.html'];
  const list = pages['public/pray/rooms/index.html'];
  assert.ok(door.includes('href="./rooms/"'));
  assert.ok(door.includes('href="https://pointcast.xyz/thursday-pull"'));
  assert.ok(list.includes('href="../"'));
  const rooms = [...list.matchAll(/href="https:\/\/pointcast\.xyz\/([^"]+)"/g)].map((m) => m[1]).filter((r) => !r.startsWith('images/'));
  assert.ok(rooms.length >= 25, String(rooms.length));
  assert.equal(new Set(rooms).size, rooms.length, 'no room listed twice');
  for (const slug of rooms) {
    const found = ['src/pages/' + slug + '.astro', 'src/pages/' + slug + '/index.astro', 'public/' + slug, 'public/' + slug + '/index.html'].some((f) => existsSync(new URL(f, root)));
    assert.ok(found, slug);
  }
  const total = (list.match(/<li>/g) || []).length;
  assert.ok(list.includes(total + ' places to pray') && door.includes(total + ' places to pray'), 'the count on both pages is the real count');
});

test('Good Fortune collection: ten illustrated machines, eight distinct readings each', () => {
  const html = pages[collectionDir + 'index.html'];
  const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="\.\/([^"?#]+)/g)].map(m => m[1]);
  for (const file of Object.keys(collection)) assert.ok(scripts.includes(file), file);
  const slugs = ['sea-glass', 'rose-garden', 'night-train', 'hearth-song', 'rain-temple', 'honey-light', 'wild-wings', 'aurora', 'cloud-nine', 'paper-moon'];
  const window = {};
  runInNewContext(collection['ten-words.js'], { window }, { timeout: 1000 });
  const groups = window.CollectionPrayers;
  assert.equal(groups.length, slugs.length);
  for (const [i, slug] of slugs.entries()) {
    assert.ok((html + collection['collection.js']).includes(slug), slug);
    assert.match(read(collectionDir + `media/${slug}.svg`), /<svg\b/, slug);
    assert.equal(groups[i].length, 8, slug);
    for (const row of groups[i]) {
      assert.equal(row.length, 3, slug);
      assert.ok(row.every(s => typeof s === 'string' && s.trim()), slug);
    }
  }
  for (const [i, name] of ['title', 'prayer', 'gesture'].entries()) {
    assert.equal(new Set(groups.flat().map(row => row[i].trim())).size, 80, name);
  }
});

test('weight: original rooms, Night Lotus, Vapors, Town Blessings and the separately loaded collection stay within their own budgets', () => {
  const walk = (dir) => readdirSync(dir).flatMap((n) => {
    const f = new URL(n, dir);
    return statSync(f).isDirectory() ? walk(new URL(`${n}/`, dir)) : [f];
  });
  const files = walk(new URL('public/pray/', root)).filter((f) => !f.pathname.includes('/media/'));
  const prefix = new URL(collectionDir, root).pathname;
  const lotusPrefix = new URL('public/pray/lotus/', root).pathname;
  const vaporsPrefix = new URL('public/pray/vapors/', root).pathname;
  const townPrefix = new URL('public/pray/town-blessings/', root).pathname;
  const pocketPrefix = new URL('public/pray/pocket-prayers/', root).pathname;
  let pocket = 0, rooms = 0, machines = 0, directory = 0, lotus = 0, vapors = 0, town = 0;
  const listPrefix = new URL('public/pray/rooms/', root).pathname;
  for (const file of files) {
    // the directory page is a plain list with its own small budget
    if (file.pathname.startsWith(listPrefix)) directory += statSync(file).size;
    else if (file.pathname.startsWith(lotusPrefix)) lotus += statSync(file).size;
    else if (file.pathname.startsWith(vaporsPrefix)) vapors += statSync(file).size;
    else if (file.pathname.startsWith(pocketPrefix)) pocket += statSync(file).size;
    else if (file.pathname.startsWith(townPrefix)) town += statSync(file).size;
    else if (file.pathname.startsWith(prefix)) machines += statSync(file).size;
    else rooms += statSync(file).size;
  }
  assert.ok(rooms < 150 * 1024, `original rooms: ${rooms} bytes`);
  assert.ok(pocket > 0 && pocket < 55 * 1024, `Pocket Prayers: ${pocket} bytes`);
  assert.ok(lotus < 2 * 1024, `Night Lotus: ${lotus} bytes`);
  assert.ok(town < 40 * 1024, `Town Blessings: ${town} bytes`);
  assert.ok(vapors < 60 * 1024, `Vapors: ${vapors} bytes`);
  assert.ok(machines < 85 * 1024, `collection: ${machines} bytes`);
  assert.ok(directory < 12 * 1024, `directory: ${directory} bytes`);
});
