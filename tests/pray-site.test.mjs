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
const PAGES = ['public/pray/index.html', 'public/pray/fire/index.html', 'public/pray/bell/index.html', 'public/pray/sit/index.html', 'public/pray/good-fortune/index.html', collectionDir + 'index.html', 'public/pray/rooms/index.html', 'public/pray/year/index.html'];
const YEAR = 'public/pray/year/index.html';
// Cited calendars on /pray/year/, and only inside its sources section.
const SOURCE_HOSTS = new Set(['aa.usno.navy.mil', 'www.usccb.org', 'www.goarch.org', 'www.hebcal.com', 'bahaicanada.bahai.ca', 'www.hko.gov.hk', 'www.drikpanchang.com', 'panchang.org', 'www.timeanddate.com', 'ask.un.org']);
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
    // src/href: relative inside the folder, data:, or an absolute pointcast.xyz room link.
    // /pray/year/ may also cite the calendars in its sources section.
    let body = html, sources = '';
    if (p === YEAR) {
      const start = html.indexOf('<section class="sources" id="sources">');
      const end = html.indexOf('</section>', start);
      assert.ok(start > 0 && end > start, 'sources section');
      sources = html.slice(start, end);
      body = html.slice(0, start) + html.slice(end);
    }
    for (const v of [...body.matchAll(/\s(?:src|href)="([^"]*)"/g)].map((m) => m[1])) {
      // Inline SVG <use> elements must refer to a symbol in this document.
      if (/^#[a-z][a-z0-9-]*$/i.test(v)) {
        assert.ok(html.includes('<symbol id="' + v.slice(1) + '"'), p + ': missing symbol ' + v);
        continue;
      }
      assert.ok(/^(\.\/|\.\.\/|media\/|data:|https:\/\/pointcast\.xyz\/)/.test(v), `${p}: ${v}`);
      if (v.startsWith('https://pointcast.xyz/')) assert.ok(p.endsWith('public/pray/index.html') || p.endsWith('public/pray/rooms/index.html') || p === YEAR, `${p} links out: ${v}`);
    }
    for (const v of [...sources.matchAll(/\shref="([^"]*)"/g)].map((m) => m[1])) {
      const u = new URL(v.replace(/&amp;/g, '&'));
      assert.equal(u.protocol, 'https:', v);
      assert.ok(SOURCE_HOSTS.has(u.hostname), `${p} source: ${u.hostname}`);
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
  const rooms = [...d.matchAll(/<a\b[^>]*\s(href="https:\/\/pointcast\.xyz\/[^"]+")/g)].map((m) => m[1]);
  assert.ok(rooms.length > 0 && rooms.length <= 8);
  for (const r of rooms) {
    const slug = r.slice('href="https://pointcast.xyz/'.length, -1);
    assert.ok(existsSync(new URL(`src/pages/${slug}.astro`, root)) || existsSync(new URL(`public/${slug}`, root)), slug);
  }
  assert.ok(d.includes('Made by Mike Hoydich and Claude'));
  for (const [p, html] of Object.entries(pages)) if (p !== 'public/pray/index.html') assert.ok(!html.includes('Mike Hoydich'), p);
});

test('front page: one day in four hours, each with its picture, and it opens on the hour it is', () => {
  const d = pages['public/pray/index.html'];
  const css = read('public/pray/door.css');
  for (const hour of ['dawn', 'day', 'dusk', 'night']) {
    assert.equal(d.split(`data-h="${hour}"`).length, 2, hour);
    assert.ok(existsSync(new URL(`public/pray/media/sky-${hour}.webp`, root)), hour);
  }
  assert.equal((d.match(/<i style="--x:[0-3];--y:[0-3]"><\/i>/g) || []).length, 16, 'sixteen room pictures');
  for (const m of css.matchAll(/url\(([^)]+)\)/g)) assert.ok(existsSync(new URL('public/pray/' + m[1], root)), m[1]);
  // every room that has its own folder here can be reached from the front page
  const dirs = readdirSync(new URL('public/pray/', root)).filter((n) => existsSync(new URL(`public/pray/${n}/index.html`, root)));
  for (const n of dirs) assert.ok(d.includes(`href="./${n}/"`), n);
  const hrefs = [...d.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(hrefs).size, hrefs.length, 'no room listed twice');
});

test('front page: the pond only moves when it may, and asks nothing of anyone', () => {
  const pond = read('public/pray/door.js');
  assert.doesNotThrow(() => new Function(pond));
  assert.match(pond, /prefers-reduced-motion: reduce/);
  assert.match(pond, /saveData/);
  assert.match(pond, /IntersectionObserver/);
  assert.doesNotMatch(pond, /\b(fetch|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage)\b|innerHTML|document\.cookie/);
  assert.ok(pages['public/pray/index.html'].includes('<script src="./door.js" defer></script>'));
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

test('weight: original rooms, individual experiences and the collection stay within their own budgets', () => {
  const walk = (dir) => readdirSync(dir).flatMap((n) => {
    const f = new URL(n, dir);
    return statSync(f).isDirectory() ? walk(new URL(`${n}/`, dir)) : [f];
  });
  const files = walk(new URL('public/pray/', root)).filter((f) => !f.pathname.includes('/media/'));
  const prefix = new URL(collectionDir, root).pathname;
  const openPrefix = new URL('public/pray/open/', root).pathname;
  const buddhaRooms = ['bright', 'drops', 'bakes', 'stretch'].map(slug => ({
    prefix: new URL(`public/pray/${slug}/`, root).pathname, bytes: 0,
  }));
  const gardenPrefix = new URL('public/pray/garden/', root).pathname;
  let garden = 0;
  const glassPrefix = new URL('public/pray/sea-glass/', root).pathname;
  let glass = 0, glassArt = 0;
  const lotusPrefix = new URL('public/pray/lotus/', root).pathname;
  const vaporsPrefix = new URL('public/pray/vapors/', root).pathname;
  const townPrefix = new URL('public/pray/town-blessings/', root).pathname;
  const pocketPrefix = new URL('public/pray/pocket-prayers/', root).pathname;
  const listPrefix = new URL('public/pray/rooms/', root).pathname;
  const yearPrefix = new URL('public/pray/year/', root).pathname;
  // The four shared sound rooms and their lobby (Dec 2026) carry one cover image each.
  const soundPrefixes = ['gong', 'lanterns', 'drum-line', 'hum', 'lobby', 'breath', 'chimes', 'flame', 'sun-chimes'].map(s => new URL(`public/pray/${s}/`, root).pathname);
  // The yoga book: one page of words, its data twice (script and JSON), and the code that runs it.
  const bookPrefix = new URL('public/pray/eighty-four/', root).pathname;
  let book = 0;
  // The tune-up: seven flowers to tune by ear. It draws its own picture and makes its own sound.
  const tunePrefix = new URL('public/pray/tune-up/', root).pathname;
  let tune = 0;
  // Say it to the moon: ten lines out loud. It also draws and sounds itself.
  const moonPrefix = new URL('public/pray/moon/', root).pathname;
  let moon = 0;
  // 108 bells: the list of things to put down is the page, and the code draws and sounds itself.
  const bellsPrefix = new URL('public/pray/108/', root).pathname;
  let bells = 0;
  // 108 good mornings: the list is the page again, plus twelve animals, 108 flowers and a sunrise to draw.
  const sunPrefix = new URL('public/pray/sun/', root).pathname;
  let sun = 0;
  // Places on you: the twelve and how to find them are the page, and the code draws, times and sounds itself.
  const placesPrefix = new URL('public/pray/places/', root).pathname;
  let places = 0;
  // Seven shrines: seven rooms drawn by their own shaders. tests/pray-seven.test.mjs weighs each room.
  const sevenPrefix = new URL('public/pray/seven/', root).pathname;
  let seven = 0;
  // Float: a beach, a furnace, a night sky and the sea, all worked out on the phone. tests/pray-float.test.mjs weighs what travels.
  const floatPrefix = new URL('public/pray/float/', root).pathname;
  let float = 0;
  // Quiet films: some play from here, some from YouTube, and only when somebody picks one.
  const filmsPrefix = new URL('public/pray/films/', root).pathname;
  let films = 0;
  // Candles and Beads are newer shared rooms, not part of the original set.
  const altarPrefixes = ['candles', 'beads'].map(s => new URL(`public/pray/${s}/`, root).pathname);
  let altars = 0;
  // The front page lists every room, so it grows with them and has its own line.
  const doorPaths = ['index.html', 'door.css', 'door.js'].map(f => new URL('public/pray/' + f, root).pathname);
  let door = 0;
  const soundClient = new URL('public/pray/sound-rooms.js', root).pathname;
  let sound = 0;
  let sky = 0, open = 0, pocket = 0, rooms = 0, machines = 0, directory = 0, lotus = 0, vapors = 0, town = 0, year = 0;
  for (const file of files) {
    if (file.pathname.startsWith(bookPrefix)) {
      book += statSync(file).size;
      continue;
    }
    if (file.pathname.startsWith(filmsPrefix)) {
      films += statSync(file).size;
      continue;
    }
    if (file.pathname.startsWith(moonPrefix)) {
      moon += statSync(file).size;
      continue;
    }
    if (file.pathname.startsWith(bellsPrefix)) {
      bells += statSync(file).size;
      continue;
    }
    if (file.pathname.startsWith(sunPrefix)) {
      sun += statSync(file).size;
      continue;
    }
    if (file.pathname.startsWith(placesPrefix)) {
      places += statSync(file).size;
      continue;
    }
    if (file.pathname.startsWith(sevenPrefix)) {
      seven += statSync(file).size;
      continue;
    }
    if (file.pathname.startsWith(floatPrefix)) {
      float += statSync(file).size;
      continue;
    }
    if (file.pathname.startsWith(tunePrefix)) {
      tune += statSync(file).size;
      continue;
    }
    if (doorPaths.includes(file.pathname)) {
      door += statSync(file).size;
      continue;
    }
    if (altarPrefixes.some(p => file.pathname.startsWith(p))) {
      altars += statSync(file).size;
      continue;
    }
    if (file.pathname.startsWith(gardenPrefix)) {
      garden += statSync(file).size;
      continue;
    }
    if (file.pathname === soundClient || soundPrefixes.some(p => file.pathname.startsWith(p))) {
      sound += statSync(file).size;
      continue;
    }
    const wrapper = buddhaRooms.find(room => file.pathname.startsWith(room.prefix));
    if (wrapper) {
      wrapper.bytes += statSync(file).size;
      continue;
    }
    // Sea Glass keeps its WebP artwork alongside the game, outside media/.
    if (file.pathname.startsWith(glassPrefix)) {
      if (file.pathname.endsWith('.webp')) glassArt += statSync(file).size;
      else glass += statSync(file).size;
      continue;
    }
    // the directory page is a plain list with its own small budget.
    // the year page and its calendar file are a separate list, not part of the original rooms.
    if (file.pathname.startsWith(yearPrefix)) year += statSync(file).size;
    else if (file.pathname.startsWith(listPrefix)) directory += statSync(file).size;
    else if (file.pathname.startsWith(new URL('public/pray/sky-mint/', root).pathname)) sky += statSync(file).size;
    else if (file.pathname.startsWith(openPrefix)) open += statSync(file).size;
    else if (file.pathname.startsWith(lotusPrefix)) lotus += statSync(file).size;
    else if (file.pathname.startsWith(vaporsPrefix)) vapors += statSync(file).size;
    else if (file.pathname.startsWith(pocketPrefix)) pocket += statSync(file).size;
    else if (file.pathname.startsWith(townPrefix)) town += statSync(file).size;
    else if (file.pathname.startsWith(prefix)) machines += statSync(file).size;
    else rooms += statSync(file).size;
  }
  for (const { prefix, bytes } of buddhaRooms) {
    assert.ok(bytes > 0 && bytes < 2 * 1024, `${prefix}: ${bytes} bytes`);
  }
  // Six garden pages including their shared gift handler.
  assert.ok(garden > 0 && garden < 13 * 1024, `Buddha Garden: ${garden} bytes`);
  assert.ok(glass > 0 && glass < 96 * 1024, `Sea Glass: ${glass} bytes`);
  assert.ok(glassArt > 0 && glassArt < 12 * 1024 * 1024, `Sea Glass artwork: ${glassArt} bytes`);
  assert.ok(rooms < 150 * 1024, `original rooms: ${rooms} bytes`);
  assert.ok(book > 0 && book < 288 * 1024, `Eighty-Four: ${book} bytes`);
  assert.ok(tune > 0 && tune < 56 * 1024, `The tune-up: ${tune} bytes`);
  assert.ok(moon > 0 && moon < 56 * 1024, `Say it to the moon: ${moon} bytes`);
  assert.ok(bells > 0 && bells < 72 * 1024, `108 bells: ${bells} bytes`);
  assert.ok(sun > 0 && sun < 88 * 1024, `108 good mornings: ${sun} bytes`);
  assert.ok(places > 0 && places < 56 * 1024, `Places on you: ${places} bytes`);
  assert.ok(seven > 0 && seven < 520 * 1024, `Seven shrines: ${seven} bytes`);
  assert.ok(float > 0 && float < 144 * 1024, `Float: ${float} bytes`);
  assert.ok(films > 0 && films < 38 * 1024, `Quiet films: ${films} bytes`);
  // Pages takes files up to 25 MiB, and a film the page plays itself has to be there.
  for (const [, film] of readFileSync(new URL('public/pray/films/films.js', root), 'utf8').matchAll(/src:'\.\/(media\/[\w-]+\.mp4)'/g)) {
    const { size } = statSync(new URL(`public/pray/films/${film}`, root));
    assert.ok(size > 1024 * 1024 && size < 25 * 1024 * 1024, `${film}: ${size} bytes`);
  }
  assert.ok(altars < 96 * 1024, `Candles and Beads: ${altars} bytes`);
  assert.ok(door > 0 && door < 48 * 1024, `front page: ${door} bytes`);
  // covers plus one animated share card (GIF, under 3 MB) per room
  assert.ok(sound > 0 && sound < 12 * 1024 * 1024, `sound rooms and lobby: ${sound} bytes`);
  assert.ok(sky > 0 && sky < 26 * 1024, `Sky Mint: ${sky} bytes`);
  assert.ok(open > 0 && open < 64 * 1024, `Open: ${open} bytes`);
  assert.ok(pocket > 0 && pocket < 55 * 1024, `Pocket Prayers: ${pocket} bytes`);
  assert.ok(lotus < 2 * 1024, `Night Lotus: ${lotus} bytes`);
  assert.ok(town < 40 * 1024, `Town Blessings: ${town} bytes`);
  assert.ok(vapors < 60 * 1024, `Vapors: ${vapors} bytes`);
  assert.ok(machines < 85 * 1024, `collection: ${machines} bytes`);
  assert.ok(directory < 16 * 1024, `directory: ${directory} bytes`);
  assert.ok(year > 0 && year < 48 * 1024, `year: ${year} bytes`);
});

test('dates to keep: every date is labelled and sourced, and the calendar file matches', () => {
  const html = pages[YEAR];
  const ics = read('public/pray/year/pray-2027.ics');
  assert.ok(html.includes('Any hour is fine.'));
  assert.ok(html.includes('href="./pray-2027.ics"'));
  assert.ok(html.includes('>Back to the door.</a>'));
  assert.ok(pages['public/pray/index.html'].includes('href="./year/"'));
  assert.ok(pages['public/pray/rooms/index.html'].includes('href="../year/"'));
  assert.ok(read('src/pages/sitemap-discovery.xml.ts').includes("'https://pointcast.xyz/pray/year/'"));
  assert.doesNotMatch(html + ics, /\u2014|&mdash;|\u2013|&ndash;/);
  assert.doesNotMatch(inline(html), /innerHTML|fetch\(|document\.cookie|localStorage/);
  assert.match(inline(html), /textContent/);

  const lis = [...html.matchAll(/<li class="day" data-date="(\d{4}-\d{2}-\d{2})" data-t="([a-z]+)" data-label="(fact|expected|reported)" data-source="([a-z]+)" data-slug="([a-z0-9-]+)">([\s\S]*?)<\/li>/g)];
  assert.ok(lis.length >= 28 && lis.length <= 40, String(lis.length));
  const dates = lis.map((m) => {
    const [, date, trad, label, source, slug, block] = m;
    assert.ok(date >= '2026-12-01' && date <= '2027-12-31', date);
    assert.match(block, new RegExp(`<span class="label">${label}</span>`), date);
    assert.match(block, /<p class="note">[^<]+<\/p>/, date);
    assert.match(block, /As of December 13, 2026/, date);
    assert.ok(html.includes(`id="src-${source}"`), source);
    assert.match(block, /<a [^>]*href="[^"]+"[^>]*>[^<]+<\/a>/, date);
    assert.ok(html.includes(`data-t="${trad}">`), trad);
    const name = block.match(/<p class="name">([^<]+)<\/p>/)[1];
    return { date, trad, label, source, slug, name };
  });
  assert.deepEqual(dates.map((d) => d.date), [...dates.map((d) => d.date)].sort());
  assert.equal(new Set(dates.map((d) => `${d.date}:${d.slug}`)).size, dates.length);

  for (const m of html.matchAll(/href="(https:\/\/pointcast\.xyz\/[^"]+)"/g)) {
    const slug = m[1].slice('https://pointcast.xyz/'.length);
    const found = ['src/pages/' + slug + '.astro', 'src/pages/' + slug + '/index.astro', 'public/' + slug, 'public/' + slug + '/index.html'].some((f) => existsSync(new URL(f, root)));
    assert.ok(found, slug);
  }

  assert.match(ics, /\r\n/);
  assert.doesNotMatch(ics, /[^\r]\n/);
  const unfolded = ics.replace(/\r\n[ \t]/g, '');
  assert.match(unfolded, /^BEGIN:VCALENDAR\r\n/);
  assert.match(unfolded, /\r\nEND:VCALENDAR\r\n$/);
  const events = [...unfolded.matchAll(/BEGIN:VEVENT\r\n([\s\S]*?)\r\nEND:VEVENT/g)].map((m) => m[1]);
  assert.equal(events.length, dates.length);
  const uids = events.map((body, i) => {
    const line = (key) => {
      const found = body.split('\r\n').find((l) => l.startsWith(key));
      assert.ok(found, key);
      return found.slice(key.length);
    };
    const date = dates[i].date;
    const uid = line('UID:');
    assert.equal(uid, `pray-${date}-${dates[i].slug}@pointcast.xyz`);
    assert.equal(line('DTSTART;VALUE=DATE:'), date.replaceAll('-', ''));
    const [y, mo, d] = date.split('-').map(Number);
    const end = new Date(Date.UTC(y, mo - 1, d + 1));
    const pad = (n) => String(n).padStart(2, '0');
    assert.equal(line('DTEND;VALUE=DATE:'), `${end.getUTCFullYear()}${pad(end.getUTCMonth() + 1)}${pad(end.getUTCDate())}`);
    assert.equal(line('SUMMARY:'), dates[i].name);
    assert.equal(line('URL:'), 'https://pointcast.xyz/pray/year/');
    assert.match(line('DESCRIPTION:'), new RegExp(`${dates[i].label}\\.`));
    return uid;
  });
  assert.equal(new Set(uids).size, uids.length);
});

test('108 bells: 108 notes, 107 things to put down, and the last one at midnight', () => {
  const page = read('public/pray/108/index.html');
  const code = read('public/pray/108/bells.js');
  assert.doesNotThrow(() => new Function(code));
  const things = [...page.matchAll(/<li>(.+?)<\/li>/g)].map((m) => m[1]);
  assert.equal(things.length, 107);
  assert.equal(new Set(things).size, 107, 'nothing is on there twice');
  for (const t of things) for (const row of t.split('<br>')) assert.ok(row.trim().length <= 26, row);
  // the tune: 54 notes, twice through, ending where it should
  const half = /HALF='([^']+)'/.exec(code)[1];
  const round = new Function('HALF', 'return ' + /var ROUND=(.+?);/.exec(code)[1])(half);
  assert.equal(round.length, 54);
  assert.equal(round.reduce((n, x) => n + Number(x.slice(1)), 0), 64, 'sixteen bars of four');
  assert.equal(round.at(-1)[0], '1');
  // the short way uses real entries from the list, in order
  const brief = JSON.parse(/var BRIEF=(\[[^\]]+\])/.exec(code)[1]);
  assert.equal(brief.length, 15);
  assert.ok(brief.every((n, i) => n >= 1 && n <= 107 && (!i || n > brief[i - 1])));
  // 107 gaps of eleven seconds is under twenty minutes, so 11:40 is early enough
  const gap = Number(/GAP=(\d+)/.exec(code)[1]);
  assert.ok(107 * gap < 20 * 60 && 107 * gap > 19 * 60);
  assert.doesNotMatch(code, /\b(fetch|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage)\b|document\.cookie/, 'what you write stays here');
  const ics = read('public/pray/108/108-bells.ics');
  assert.match(ics, /DTSTART:20261231T233500\r\n/);
  assert.ok(ics.split('\r\n').every((l) => l.length <= 75));
});

test('108 good mornings: twelve names, twelve neighbors, eighty-four other things, and a count that adds up', () => {
  const page = read('public/pray/sun/index.html');
  const code = read('public/pray/sun/sun.js');
  assert.doesNotThrow(() => new Function(code));
  const list = page.slice(page.indexOf('id="all"'));
  const lines = [...list.matchAll(/<li( data-sun="\w+")?>(.+?)<\/li>/g)].map((m) => ({ sun: !!m[1], text: m[2] }));
  assert.equal(lines.length, 108);
  assert.equal(new Set(lines.map((l) => l.text)).size, 108, 'nobody is greeted twice');
  for (const l of lines) for (const row of l.text.split('<br>')) assert.ok(row.trim().length <= 24, row);
  const names = lines.flatMap((l, i) => (l.sun ? [i] : []));
  assert.deepEqual(names, Array.from({ length: 12 }, (_, i) => i * 9), 'every nine starts with a name of the sun');
  assert.equal(lines[53].text, 'sun', 'the sun is halfway, when it comes up');
  assert.equal(lines[107].text, 'you');
  // the arithmetic: where you are after so many moves
  const maths = code.slice(code.indexOf('function when(i)'), code.indexOf('/* M: n how many'));
  const run = new Function('NAMES', 'var LEAD=4,REST=12;' + maths + ';return{line:line,start:start,total:total,where:where,far:far};')(names);
  for (const n of [1, 12, 27, 108]) {
    for (let r = 0; r < n; r++) {
      const w = run.where(run.start(n, r) + 5.5, n);
      assert.ok(w.ph === 'go' && w.r === r && Math.abs(w.b - 5.5) < 1e-9, `${n}: round ${r + 1}`);
      assert.ok(run.line(n, r) >= 0 && run.line(n, r) < 108);
    }
    assert.equal(run.where(run.total(n) + 0.1, n).ph, 'over');
    assert.equal(new Set(Array.from({ length: n }, (_, r) => run.line(n, r))).size, n);
  }
  for (const r of [27, 54, 81]) assert.equal(run.where(run.start(108, r) - 6, 108).ph, 'rest', `water after ${r}`);
  assert.equal(run.line(27, 26), 107, 'the last of twenty-seven is you, too');
  const minutes = (n) => (run.total(n) * 3.25) / 60;
  for (const [n, says] of [[12, 8], [27, 18], [108, 72]]) {
    assert.equal(Math.round(minutes(n)), says);
    assert.match(page, new RegExp(`<b>${n}</b><span>${says} minutes</span>`));
  }
  // An iPhone won't play a clip straight off this server, so the page fetches it whole and plays it from memory. That's the only thing it fetches.
  assert.deepEqual([...code.matchAll(/fetch\(([^)]*)\)/g)].map((m) => m[1]), ["'./media/round.mp4'"]);
  assert.match(code, /createObjectURL\(b\)/);
  assert.doesNotMatch(code, /\b(XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage)\b|document\.cookie/, 'names and places stay on the phone');
});

test('places on you: twelve real points, a dot for each, and nothing leaves the page', () => {
  const page = read('public/pray/places/index.html');
  const code = read('public/pray/places/places.js');
  assert.doesNotThrow(() => new Function(code));
  const list = [...page.matchAll(/<li id="([\w-]+)" data-again="([^"]+)" data-lore2="([^"]+)"><h3><a href="#([\w-]+)">([^<]+)<\/a> <span lang="zh-Hant">([^<]+)<\/span><\/h3><p class="code">([^<]+)<\/p><p class="where">([^<]+)<\/p><p class="find">([^<]+)<\/p><p class="lore">([^<]+)<\/p><\/li>/g)];
  assert.equal(list.length, 12);
  // top of the head to the sole of the foot, by their standard codes. The temple point is an extra one and has none.
  assert.deepEqual(list.map((m) => m[7].split(', ')[1] ?? ''), ['GV20', '', 'LI20', 'GB20', 'LU2', 'LI11', 'PC6', 'PC8', 'ST36', 'BL57', 'KI6', 'KI1']);
  assert.deepEqual(list.map((m) => m[6]).join(' '), '百會 太陽 迎香 風池 雲門 曲池 内關 勞宮 足三里 承山 照海 涌泉');
  const dots = [...page.matchAll(/<a href="#([\w-]+)" data-i="(\d+)" aria-label="([^"]+)">/g)];
  assert.deepEqual(dots.map((m) => [m[1], m[3]]), list.map((m) => [m[1], m[5]]), 'every dot on the chart has a place');
  for (const m of list) {
    assert.equal(m[1], m[4]);
    assert.equal(m[1], m[5].replaceAll(' ', '-'));
  }
  // the code has a drawing for each place, and every light falls inside its drawing
  const data = JSON.parse(code.match(/var D=(\[\[.*?\]\]);/s)[1]);
  assert.equal(data.length, 12);
  data.forEach(([x, y, w, h, points, water], i) => {
    const n = String(i + 1).padStart(2, '0');
    for (const kind of ['p', 'f']) assert.ok(statSync(new URL(`public/pray/places/media/${kind}${n}.webp`, root)).size < 200 * 1024);
    for (const [a, b] of points) assert.ok(a > x && a < x + w && b > y && b < y + h, list[i][5]);
    assert.ok(water > 0.6 && water < 0.7);
  });
  // the timing: four presses, about eight minutes for one side
  const lines = (name) => code.slice(code.indexOf(`function ${name}(`)).split('\n')[0];
  const run = new Function('CY', 'LET', 'PRESSES', `${lines('ss')}${lines('lead')}${lines('press')}${lines('count')}${lines('long')}return{press:press,count:count,long:long,lead:lead};`)(6, 2.55, 4);
  const p = { walk: {} };
  assert.equal(Math.round((run.long(p) * 12) / 60), 8);
  assert.equal(Math.round((run.long(p) * 24) / 60), 15);
  assert.equal(run.press(p, run.lead(p)), 0);
  for (let j = 0; j < 4; j++) {
    assert.ok(run.press(p, run.lead(p) + j * 6 + 2) > 0.999, 'pressed in');
    assert.ok(run.press(p, run.lead(p) + j * 6 + 5) < 0.001, 'let go');
    assert.equal(run.count(p, run.lead(p) + j * 6 + 5), j + 1);
  }
  assert.equal(run.press(p, run.lead(p) + 26), 0, 'four is plenty');
  assert.ok(run.press({ walk: null }, run.lead({ walk: null }) + 26) > 0.999, 'one place on its own keeps going');
  assert.match(page, /isn’t medicine/);
  assert.match(page, /pregnant/);
  assert.doesNotMatch(page + code, /\u2014|\u2013/);
  assert.doesNotMatch(code, /\b(fetch|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage)\b|document\.cookie|innerHTML/, 'nothing is kept or sent');
});
