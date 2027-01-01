// Things to send somebody that Astra made. Each has a page for whoever makes it and one for whoever gets it, and /hi/ leads to all of them.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { createHash } from 'node:crypto';
import { isStandaloneStaticRoom } from '../src/lib/standalone-static-rooms.mjs';
const read = (p) => readFile(new URL(`../public/${p}`, import.meta.url), 'utf8');
const GIFTS = ['sparkler', 'fortune', 'clink', 'fireworks', 'twelve', 'coupon', 'scratch', 'folded', 'snap', 'knit', 'notyet', 'noodles', 'clover', 'goodmorning', 'goodnight', 'tape', 'plane', 'candles', 'drawers', 'squeeze', 'ovation', 'snowglobe', 'story', 'flowers', 'dial', 'wordsearch', 'bottle', 'cootie', 'maze', 'puppets', 'jigsaw', 'napkin', 'recipe', 'itemized', 'pact', 'invite', 'greetings', 'arrivals', 'pack', 'porchlight', 'sleeps', 'overdue', 'hunt', 'rps', 'dog', 'smallparty', 'truths', 'straws', 'extra', 'weatherman', 'lunchbox', 'fridge', 'windows', 'jar', 'slip', 'glass', 'jam', 'handshake', 'howareyou', 'pressone', 'crayon', 'doorframe', 'one', 'museum', 'snowman', 'putt', 'claw', 'crossword', 'exam', 'trick', 'awards', 'karaoke', 'fruit', 'lost', 'platform', 'stars', 'firstfoot', 'bingo', 'calendar', 'telegram', 'appraisal', 'caption', 'contraption', 'elevator', 'fort', 'seat', 'awake', 'auction', 'grapes', 'suitcase', 'allday', 'slice', 'shoe', 'snooze', 'menu', 'early', 'photo', 'resolved', 'forehead', 'nengajo', 'textme', 'late', 'when', 'sitter', 'decorations', 'milk', 'potluck', 'onmyway', 'rabbit', 'bracket', 'newhome', 'outofoffice', 'friday', 'samemoon', 'thankyou', 'hearts', 'myname', 'ducks', 'squares', 'visiting', 'envelope', 'beans', 'bicycle', 'overhere', 'guestroom', 'check', 'truce', 'goldstar', 'yourchair', 'elephant', 'leftbehind', 'callme', 'vase', 'guesswhat', 'swaps', 'fieldguide', 'staffpick', 'snowday', 'waitingroom', 'helpmemove', 'violin', 'portrait', 'thekey', 'tooth', 'comehere', 'pressplay', 'groundhog', 'blanks', 'knockknock', 'lightswitch', 'bigday', 'orchestra', 'snailrace', 'accused', 'gothere', 'sandwich', 'greetingsfrom', 'permission', 'telephone', 'vending', 'country', 'petition', 'backseat', 'afteryou', 'howwemet', 'tablefortwo', 'onemoresong', 'signhere', 'welcomehome', 'houserules', 'parrot', 'pop', 'birds', 'raincheck', 'heist', 'nameit', 'dish', 'kettle', 'goodbit', 'walk', 'sweater', 'pocket', 'dots', 'shadows', 'pigeons', 'umbrella', 'iremember', 'tincan', 'noreply', 'youwereright', 'holdthis', 'hug', 'string', 'dream', 'firstlight'];

test('each has a preview, one page for whoever makes it and one for whoever gets it', async () => {
  for (const path of [...GIFTS.flatMap((g) => [`${g}/`, `${g}/you/`]), 'newyear/', 'midnights/', 'painted/', 'everybody/', 'hi/', 'answers/', 'ourstreet/', 'ourstreet/you/']) {
    const html = await read(`${path}index.html`), of = (k) => html.match(new RegExp(`(?:property|name)="${k}" content="([^"]+)"`))?.[1]; assert.equal(of('og:url'), `https://pointcast.xyz/${path}`); assert.ok(of('og:title') && of('og:description') && of('og:image:alt'), path); assert.equal(html.includes('noindex'), path.endsWith('/you/'), path); assert.doesNotMatch(html, /<script(?![^>]*src=)/, 'nothing inline'); assert.ok(isStandaloneStaticRoom(`/${path}`));
    const card = await readFile(new URL(`../public${new URL(of('og:image')).pathname}`, import.meta.url)); assert.ok(card.length > 2e4 && card.length < 2e5, path);
  }
});
// The walk keeps a copy of itself for a street with no signal. That part runs beside the page, as a worker, and has a test of its own; the rest is held to the same as everybody else.
const WORKER = /if\(typeof document==='undefined'\)\{\n[\s\S]*?\n return\n\}\n/, noWorker = (s) => s.replace(WORKER, '');
test('what they write never leaves in a request', async () => {
  for (const file of [...GIFTS.map((g) => `${g}/${g}.js`), 'newyear/midnight.js', 'everybody/everybody.js', 'hi/hi.js', 'hi/care.js', 'hi/gift.js', 'hi/pictures.js', 'ourstreet/ourstreet.js']) assert.doesNotMatch(noWorker(await read(file)), /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|document\.cookie|https?:\/\/(?!pointcast\.xyz|findahelpline\.com\/?'|www\.w3\.org\/2000\/svg')/, file);
  for (const g of GIFTS) assert.match(await read(`${g}/${g}.js`), new RegExp(`location\\.origin\\+'/${g}/(you/#)?'`));
});
test('the walk still opens with no signal: it keeps its own pages in each language, and asks for nothing else', async () => {
  for (const [home, shared] of [['/walk/', '/hi/gift.js'], ['/es/walk/', '/es/gift.js']]) {
    const [worker] = (await read(`${home.slice(1)}walk.js`)).match(WORKER), on = {}, kept = new Map(), keep = async (r) => { kept.set(new URL(r.url).pathname, r); };
    const cache = { addAll: (a) => Promise.all([...a].map(keep)), add: keep, match: async (p) => kept.get(p) }, self = { location: new URL(`https://pointcast.xyz${home}walk.js`), addEventListener: (k, f) => { on[k] = f; } };
    vm.runInNewContext(`(()=>{${worker}})()`, { self, caches: { open: async () => cache }, URL, Request, Response, Promise, fetch: async () => { throw Error('no signal'); } });
    let done; on.install({ waitUntil: (p) => { done = p; } }); await done; assert.deepEqual([...kept.keys()], [home, `${home}you/`, shared, `${home}walk.js`]);
    const ask = async (path, method = 'GET') => { let got; on.fetch({ request: { url: `https://pointcast.xyz${path}`, method }, respondWith: (p) => { got = p; } }); return got && new URL((await got).url).pathname; };
    for (const p of [home, `${home}you/`]) for (const q of [p, `${p}index.html`]) assert.equal(await ask(q), p); assert.equal(await ask(shared), shared);
    for (const p of ['/', '/awake/', '/hi/', `${home}card.jpg`, `${home}?words=x`]) assert.equal(await ask(p), undefined, p); assert.equal(await ask(home, 'POST'), undefined);
  }
});
test('eighty fortunes, all different, and every one fits on the paper', async () => {
  const all = (await read('fortune/fortune.js')).match(/const fortunes=`([^`]+)`/)[1].split('\n'); assert.equal(all.length, 80); assert.equal(new Set(all).size, 80); for (const f of all) assert.ok(f.length <= 90 && f === f.toLowerCase() && f.endsWith('.'), f);
});
test('the front door leads to all of them, in two languages, and every picture is there', async () => {
  const html = await read('hi/index.html'), pic = '<i class="t"><img (src="/hi/sheet/[^"]+" width="1200" height="\\d+" style="--x:[^"]+") alt="" loading="lazy" decoding="async"></i>', two = (l) => `<div lang="${l}"><b>([^<]+)</b><span>([^<]+)</span></div>`;
  const links = [...html.matchAll(new RegExp(`<li data-for="([^";]+);([^"]*)" data-see="([^"]+)"(?: data-at="[^"]+")?><a href="([^"]+)">${pic}${two('en')}${two('es')}</a>`, 'g'))];
  const paths = links.map((l) => l[4]), id = (p) => p.slice(1, -1).replaceAll('/', '-'); assert.equal(links.length, html.split('<li ').length - 1); assert.equal(new Set(paths).size, links.length); assert.equal(new Set(links.map((l) => l[6])).size, links.length, 'no two have the same name'); assert.equal(new Set(links.map((l) => l[5])).size, links.length, 'and each has its own place on a sheet');
  for (const [, words, near, see, href, small, name, line, nombre, frase] of links) {
    assert.ok(isStandaloneStaticRoom(href), href); assert.ok(words.split(' ').length >= 3 && see.length > 2, href); for (const t of [name, line, nombre, frase]) assert.ok(t.trim(), href);
    for (const n of near.split(' ')) assert.ok(paths.some((p) => id(p) === n && p !== href), `${href} says ${n} is close to it`);
    const [big, tiny, sheet] = await Promise.all([`hi/pic/${id(href)}.jpg`, `hi/s/${id(href)}.jpg`, small.match(/hi\/sheet\/[a-z0-9]+\.webp/)[0]].map((p) => readFile(new URL(`../public/${p}`, import.meta.url)))); assert.ok(sheet.length < 4e5, small); assert.ok(big.length > 1e4 && big.length < 1.2e5, href); assert.ok(tiny.length > 3e3 && tiny.length < 4e4, href);
  }
  const shelves = [...html.matchAll(/<summary><span lang="en">[^<]+, (\d+) things<\/span><span lang="es">[^<]+, (\d+) cosas<\/span><span class="strip" aria-hidden="true">(.*?)<\/span><\/summary><ul>([\s\S]*?)<\/ul>/g)]; assert.equal(shelves.length, 7);
  for (const [, en, es, strip, list] of shelves) { const n = list.split('<li ').length - 1; assert.equal(+en, n); assert.equal(+es, n); assert.equal(strip.split('<img ').length - 1, 5); }
  const at = [...html.match(/data-at="([^"]+)"><a href="\/painted\/">/)[1].matchAll(/(\d+):/g)].map((m) => +m[1]); assert.deepEqual(at, Array.from({ length: 24 }, (_, i) => i + 1)); for (const n of at) for (const f of [`${n}.mp4`, `${n}.m4a`, `${n}.jpg`, `s/${n}.jpg`]) assert.ok((await readFile(new URL(`../public/painted/${f}`, import.meta.url))).length > 2e3, f);
  // what do i even say opens on the moment somebody typed, and every one of those is a page
  const moments = [...html.match(/data-at="([^"]+)"><a href="\/say\/">/)[1].matchAll(/(?:^|;)([a-z-]+)\/:/g)].map((m) => m[1]); assert.ok(moments.length >= 40); for (const m of moments) for (const l of ['', 'es/']) assert.ok((await read(`${l}say/${m}/index.html`)).includes('<h1'), m);
  // two were made again under a new name: the old pages and every link to them stay up, the door shows the new ones
  const AGAIN = { greetings: 'greetingsfrom', slip: 'permission' };
  for (const path of [...GIFTS.map((g) => `/${AGAIN[g] || g}/`), '/newyear/', '/midnights/', '/painted/', '/everybody/', '/clips/', '/clips/for/', '/for/', '/cards/', '/sign/', '/pass/', '/icebreakers/', '/answers/']) assert.ok(paths.includes(path), path);
});
test('what somebody wrote survives being texted: a period stuck on the end, a link that lost its end, and links sent before', async () => {
  const location = { hash: '' }, box = vm.createContext({ location, document: { querySelector() {}, addEventListener() {} }, addEventListener() {}, performance, TextEncoder, TextDecoder, btoa, atob, Intl }); vm.runInContext(`${await read('hi/gift.js')}; globalThis.GIFT = GIFT`, box); const { GIFT } = box, open = (hash) => { location.hash = `#${hash}`; return JSON.parse(JSON.stringify(GIFT.read())); };
  for (const note of [['to the neighbor’s good ladder (and whoever holds it).', 'juniper', 3], ['it’ll be fine. “soon”', '👨‍👩‍👧'], ['שנה טובה!', 'ג׳וני'], ['كل عام وأنتم بخير', ''], ['100% [sure]? {yes}', '#1']]) {
    const link = GIFT.write(note), before = encodeURIComponent(JSON.stringify(note)); assert.match(link, /^v2_[\w-]+_end$/);
    for (const stuck of ['', '.', ',', '!', ').', '”', '…', '%E2%80%9D', ' ', '»', '」。', '؟', '）']) { assert.deepEqual(open(link + stuck), note, stuck); assert.deepEqual(open(before + stuck), note, stuck); }
    assert.deepEqual(open(link.replaceAll('_', '%5F')), note, 'underscores written another way');
    for (const lost of [1, 4, 12]) assert.throws(() => open(link.slice(0, -lost)));
  }
  location.hash = '#v2_AcAMhxsAbW9t_end”.'; assert.equal(GIFT.payload(70000), 'AcAMhxsAbW9t'); location.hash = '#AcAMhxsAbW9t.'; assert.equal(GIFT.payload(70000), 'AcAMhxsAbW9t');
});
test('every one of them loads the shared file first, and the ones that need a first tap have one', async () => {
  for (const name of GIFTS) for (const page of ['', 'you/']) { const html = await read(`${name}/${page}index.html`); assert.ok(html.indexOf('/hi/gift.js') > 0 && html.indexOf('/hi/gift.js') < html.indexOf(`/${name}/${name}.js`), name); assert.ok(html.indexOf('/hi/gift.css') < html.indexOf(`/${name}/${name}.css`), name); if (['sparkler', 'fortune', 'clink'].includes(name)) assert.match(html, /id="startHere" type="button" hidden>[\s\S]*id="silentStart" type="button" hidden>/); }
});
test('sixty toasts, all different, each to something small', async () => {
  const all = (await read('clink/clink.js')).match(/const toasts=`([^`]+)`/)[1].split('\n'); assert.equal(all.length, 60); assert.equal(new Set(all).size, 60); for (const t of all) assert.ok(`to ${t}`.length <= 80 && t === t.toLowerCase() && t.endsWith('.'), t);
});
test('midnight is right in every place on the list, worked out a second way', async () => {
  const js = await read('newyear/midnight.js'), table = js.match(/for \(const line of `([^`]+)`/)[1].split('\n').map((l) => l.split('|')), known = js.match(/const lately=(\{.*\})\n/)[1], lately = JSON.parse(known.replaceAll("'", '"')), midnight = new Function(`const local = 'here', cache = new Map(), lately = ${known}; ${js.match(/function midnight\(zone,year\) \{[\s\S]*?\n\}\n/)[0]} return midnight;`)(); assert.ok(table.reduce((n, [, ...p]) => n + p.length, 0) > 270);
  // places that changed their clocks in 2026, and a few before: whatever this computer or a phone still believes. tzdata 2026f
  for (const [zone, hours] of [['America/Vancouver', -7], ['America/Edmonton', -6], ['America/Winnipeg', -5], ['America/Havana', -4], ['Africa/Casablanca', 0]]) assert.equal(midnight(zone, 2027), Date.UTC(2027, 0, 1, -hours), zone);
  for (const year of [2027, 2028]) for (const [zone] of table) {
    if (year === 2027 && zone in lately) continue;
    const t = midnight(zone, year), offset = new Intl.DateTimeFormat('en-US', { timeZone: zone, timeZoneName: 'longOffset' }).formatToParts(t).find((p) => p.type === 'timeZoneName').value.match(/GMT(?:([+-])(\d\d):(\d\d))?/), minutes = offset[1] ? (offset[1] === '-' ? -1 : 1) * (offset[2] * 60 + +offset[3]) : 0; assert.equal(t, Date.UTC(year, 0, 1) - minutes * 60000, zone);
  }
  const la = (zone) => new Date(midnight(zone, 2027)).toLocaleString('en-US', { timeZone: 'America/Los_Angeles', weekday: 'short', hour: 'numeric', minute: '2-digit' }).replace(/\s+/g, ' '); assert.deepEqual(['America/New_York', 'Pacific/Auckland', 'Pacific/Honolulu', 'Asia/Kathmandu'].map(la), ['Thu 9:00 PM', 'Thu 3:00 AM', 'Fri 2:00 AM', 'Thu 10:15 AM']);
});
test('more than a hundred things, and our street has a door for every one of them', async () => {
  const html = await read('hi/index.html'), front = [...html.matchAll(/<li data-for=[^>]+><a href="([^"]+)"/g)].map((m) => m[1]), js = await read('ourstreet/ourstreet.js'); assert.ok(front.length > 100); assert.equal(new Set(front).size, front.length); assert.match(html, /href="\/ourstreet\/"/); assert.ok(front.length <= 3 * Number(js.match(/many=(\d+)/)[1]), 'the street needs another house');
  const doors = js.match(/`([^`]*answers little answers[^`]*)`/)[1].split('|').map((l) => `/${l.trim().split(' ')[0]}/`).filter((l) => l.length > 2); assert.deepEqual([...new Set(doors)].sort(), [...front].sort());
});
test('the wall of little painted films: each is there in every language it says, small enough to text, and starts before all of it has arrived', async () => {
  const ids = {}; assert.ok(isStandaloneStaticRoom('/films/') && isStandaloneStaticRoom('/es/films/'));
  for (const [lang, page] of [['en', 'films/'], ['es', 'es/films/']]) {
    const html = await read(`${page}index.html`), wall = [...html.matchAll(/<a [^>]*href="\/films\/([a-z-]+)" data-id="([a-z-]+)"(?: data-langs="([a-z -]+)")? aria-label="([^"]+)"><img src="([^"]+)"/g)]; assert.ok(wall.length >= 21); assert.equal(wall.length, html.match(/<li[ >]/g).length); ids[lang] = wall.map((w) => w[2]);
    const names = JSON.parse(html.match(/data-names="([^"]+)"/)[1].replaceAll('&quot;', '"')); assert.ok(html.includes(`<html lang="${lang}">`) && html.includes(`hreflang="${lang === 'en' ? 'es' : 'en'}"`)); JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
    for (const [, file, id, langs, says, still] of wall) {
      assert.equal(file, lang === 'es' ? `${id}-es` : id); assert.match(says, /^.+?[.?] .+[.]$/); assert.equal(says, says.toLowerCase()); const all = langs?.split(' ') || [lang]; assert.equal(all[0], lang, id); for (const l of all) assert.ok(names[l], l);
      for (const l of all) { const film = await readFile(new URL(`../public/films/${id}-${l}.mp4`, import.meta.url)); assert.ok(film.length > 2e5 && film.length < 2 ** 21, `${id}-${l}`); assert.equal(film.toString('latin1', 4, 8), 'ftyp'); assert.ok(film.indexOf('moov') < film.indexOf('mdat'), `${id}-${l}`); }
      assert.ok((await readFile(new URL(`../public${still}`, import.meta.url))).length < 1.2e5, still);
    }
  }
  assert.deepEqual(ids.en, ids.es); const at = [...(await read('hi/index.html')).match(/data-at="([^"]+)"><a href="\/films\/">/)[1].matchAll(/(?:^|;)([a-z-]+):/g)].map((m) => m[1]); assert.ok(at.length >= 20); assert.equal(new Set(at).size, at.length); for (const id of at) assert.ok(ids.en.includes(id), id);
});
test('nothing funny for anybody who has lost somebody, in eight languages, and nobody is taken for sad who only sounds it', async () => {
  const sad = new RegExp((await read('hi/hi.js')).match(/let SAD=\/(.+)\/\n/)[1]), clean = (s) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\p{L}\d]+/gu, ' ').trim();
  for (const s of ['just had to put our old dog to sleep', 'our ivf didnt work again', 'she should have been due tomorrow', 'ayer tuvimos que dormir a la perrita', 'pour papa on a enterré son ami hier', 'wir mussten heute seinen hund einschläfern lassen', 'mia sorella sta divorziando', 'a vó dela faleceu', 'mormor dog igår', 'papà è morto ieri', 'opa is overleden', 'die oma ist tot']) assert.match(clean(s), sad, s);
  for (const s of ['trying to put the baby to sleep', 'i put him down for a table of four', 'the pup needs putting down on the list for daycare', 'mort de rire', 'morto dal ridere', 'tot straks', 'ich bin tot müde', 'jag har en dog', 'dad is 70 on friday', 'my dog is so funny']) assert.doesNotMatch(clean(s), sad, s);
});
test('sixty small pictures, and every month that comes filled in has its own', async () => {
  const box = vm.createContext({ Path2D: class { constructor(d) { this.d = d; } } }); vm.runInContext(`${await read('hi/pictures.js')}; globalThis.PICTURES = PICTURES`, box); const all = box.PICTURES; assert.equal(all.length, 60); assert.equal(new Set(all.map((p) => p[0])).size, 60);
  for (const [name, words, red, ink] of all) { assert.ok(words.test(name), name); for (const part of [red, ink]) assert.match(part.d, /^M[-\d. MLHVCSQTAZ]+$/, name); }
  const year = (await read('twelve/twelve.js')).match(/sample=(\[[^\]]+\])/)[1].replaceAll("'", '"'), sample = JSON.parse(year); assert.equal(sample.length, 12); for (const line of sample) assert.ok(line.length <= 28 && all.some((p) => p[1].test(line)), line);
});
test('sixty promises and forty pieces of news, all different, and each one fits', async () => {
  for (const [file, count] of [['coupon/coupon.js', 60], ['scratch/scratch.js', 40]]) { const all = (await read(file)).match(/\nideas=`([^`]+)`/)[1].split('\n'); assert.equal(all.length, count, file); assert.equal(new Set(all).size, count, file); for (const line of all) assert.ok(line.length <= 60 && line === line.toLowerCase(), line); }
  const used = await read('coupon/used/index.html'); assert.ok(used.includes('noindex') && used.includes('/coupon/coupon.js') && isStandaloneStaticRoom('/coupon/used/'));
});
test('a hundred pairs for snap: two different pictures each, no pair twice, and links from today keep their numbers', async () => {
  const list = (await read('snap/snap.js')).match(/pairs=`([^`]+)`/)[1].split('\n'); assert.equal(list.length, 100); assert.equal(new Set(list).size, 100); assert.equal(list[0], '0dog/2cat'); assert.equal(list[99], '51warm glow/59fairy lights');
  for (const line of list) { const [a, b] = line.split('/').map((s) => s.match(/^(\d+)(.+)$/)); assert.ok(a && b && a[1] !== b[1] && +a[1] < 60 && +b[1] < 60 && a[2].length < 22 && b[2].length < 22, line); }
});
test('the letter that waits: it says the lock is a paper one, midnight is theirs and not the sender\'s, and nothing reads the words out early', async () => {
  const js = await read('notyet/notyet.js'); assert.match(await read('notyet/index.html'), /it's a paper lock\. anyone determined can get in\./);
  assert.match(js, /year\+'-01-01T00:00'/); assert.doesNotMatch(js, /01-01T00:00(:00)?(Z|[+-]\d\d)/); assert.match(js, /aria-label',mode===3\?data\.slice\(0,3\)/); assert.match(js, /the video opens straight away\./);
});
test('the birthday cake: the microphone says what it does before it asks, keeps nothing and is switched off with the last candle', async () => {
  const js = await read('candles/candles.js'); assert.match(js, /only its loudness, nothing recorded, nothing sent\./);
  assert.doesNotMatch(js, /MediaRecorder|fetch\(|XMLHttpRequest|sendBeacon|WebSocket/); assert.match(js, /getTracks\(\)\.forEach\(\w+=>\w+\.stop\(\)\)/); assert.match(js, /getFloatTimeDomainData/); assert.doesNotMatch(js, /getUserMedia[^\n]*\n?[^\n]*(video|camera)/);
});
test('the sky is the real one: a thousand stars, where an almanac puts them, and it never asks where the phone is', async () => {
  const source = await read('hi/sky.js'), w = {}; vm.runInNewContext(source, { window: w, Intl, Date, Math }); const S = w.SKY, place = (n) => S.places.find((p) => p.name === n), star = (n) => S.stars.find((s) => s.name === n);
  const up = (n, when, p) => S.altaz(star(n).ra, star(n).dec, when, p.lat, p.lon).alt, la = place('los angeles'), sydney = place('sydney'), nine = new Date(Date.UTC(2026, 11, 27, 5)), noon = new Date(Date.UTC(2026, 11, 26, 20));
  assert.equal(S.stars.length, 1018); assert.ok(S.places.length > 100); assert.ok(Math.abs(up('Polaris', nine, la) - la.lat) < 1.1); assert.ok(Math.abs(up('Sirius', nine, la) - 21) < 1.5);
  for (let h = 0; h < 24; h++) assert.ok(up('Polaris', new Date(+nine + h * 36e5), sydney) < 0);
  assert.ok(S.dark(nine, la.lat, la.lon)); assert.ok(!S.dark(noon, la.lat, la.lon)); assert.doesNotMatch(source, /geolocation|fetch\(/);
  for (const page of ['', 'you/']) { const html = await read(`stars/${page}index.html`); assert.ok(html.indexOf('/hi/sky.js') > 0 && html.indexOf('/hi/sky.js') < html.indexOf('/stars/stars.js')); }
});
test('the calendar has its twelve paintings, one size for a phone and one for paper', async () => {
  for (let m = 1; m <= 12; m++) for (const [dir, least, most] of [['', 4e5, 9e5], ['s/', 1e5, 3e5]]) { const { length } = await readFile(new URL(`../public/calendar/${dir}${String(m).padStart(2, '0')}.jpg`, import.meta.url)); assert.ok(length > least && length < most, `${dir}${m} ${length}`); }
});
test('the Spanish ones: a page for every present, the same script underneath, and each language leads to the other', async (t) => {
  const raw = (p) => readFile(new URL(`../${p}`, import.meta.url), 'utf8'), words = JSON.parse(await raw('scripts/es-presents/words.json')), made = JSON.parse(await read('es/made-from.json')), ALONE = { painted: 'painted', midnights: 'midnights', newyear: 'midnight', everybody: 'everybody', answers: 'answers' }, all = [...GIFTS, 'ourstreet', ...Object.keys(ALONE)], ids = (s) => [...s.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]), count = (s, c) => s.split(c).length;
  assert.deepEqual(Object.keys(words.pages).sort(), all.toSorted()); assert.ok(isStandaloneStaticRoom('/es/noodles/you/'));
  for (const g of all) {
    const file = ALONE[g] || g, [en, enYou, enJs, es, esYou, esJs] = await Promise.all([`${g}/index.html`, `${g}/you/index.html`, `${g}/${file}.js`, `es/${g}/index.html`, `es/${g}/you/index.html`, `es/${g}/${file}.js`].map((f) => (ALONE[g] && f.includes('/you/') ? '' : read(f))));
    assert.ok(en.includes(`hreflang="es" href="https://pointcast.xyz/es/${g}/"`) && es.includes(`hreflang="en" href="https://pointcast.xyz/${g}/"`) && es.includes(`rel="canonical" href="https://pointcast.xyz/es/${g}/"`), g);
    for (const [a, b] of ALONE[g] ? [[en, es]] : [[en, es], [enYou, esYou]]) { assert.match(b, /<html lang="es"/); assert.deepEqual(ids(b), ids(a), g); assert.ok(b.includes('href="/es/hi/"') && b.includes(`href="/${g}/${file}.css"`), g); assert.ok(b.includes(`src="/es/${g}/${file}.js"`) && (g === 'newyear' || b.indexOf('/es/gift.js') > 0 && b.indexOf('/es/gift.js') < b.indexOf(`/es/${g}/${file}.js`)), g); }
    if (!ALONE[g]) assert.match(esYou, /noindex/); assert.doesNotMatch(es, /noindex/);
    // only the words are different: as many lines and as many semicolons as the English one, a way back to its own address, and still nothing leaves
    for (const c of ['\n', ';']) assert.equal(count(esJs, c), count(enJs, c), g); assert.ok(esJs.includes(`location.origin+'/es/${g}/`) || g === 'drawers' || ALONE[g], g); const sends = /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|document\.cookie/g; assert.deepEqual(esJs.match(sends), enJs.match(sends), g); if (!ALONE[g]) assert.doesNotMatch(noWorker(esJs), sends, g);
    const now = createHash('sha256').update(en + enYou + enJs).digest('hex').slice(0, 16); if (now !== made[g]) t.diagnostic(`/${g}/ has changed since its Spanish copy was made. node scripts/es-presents/build.mjs ${g} makes it again.`);
  }
  // the shared file does the same in both
  const names = (s) => [...s.matchAll(/^\s*(?:window\.)?GIFT\.(\w+)\s*=|^\s{2}(\w+)[:(]/gm)].map((m) => m[1] || m[2]).filter((x) => x !== 'AT'); assert.deepEqual(names(await read('es/gift.js')), names(await read('hi/gift.js')));
});
