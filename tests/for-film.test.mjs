import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { boxPage, boxSvg, drawNoun, rackPage, readCards } from '../functions/_lib/for-film/box.mjs';
import { CAST, COLORS, PARTS } from '../functions/_lib/for-film/cast.mjs';
import { DECK, IDS, KINDS, SETS, said } from '../functions/_lib/for-film/deck.mjs';
import { NAME_MAX, SAYS, boxPath, cardSvg, castOf, cleanName, filmPath, inkOn, isDuet, nounOf, page, readBox, readFilm, slug, stillFor } from '../functions/_lib/for-film/film.mjs';
import { isStandaloneStaticRoom } from '../src/lib/standalone-static-rooms.mjs';

const read = (p) => readFile(new URL(`../${p}`, import.meta.url), 'utf8');
const at = (path) => readFilm(`https://pointcast.xyz${path}`), cards = (path) => readCards(`https://pointcast.xyz${path}`);
const handed = (html) => JSON.parse(/<script type="application\/json" id="cards">(.*?)<\/script>/s.exec(html)[1]);
/** the film's own music and scenery code, run with plain chords standing in for the rooms */
async function filmParts(id) {
  const film = await read('public/weightless/film.js'), from = film.indexOf('/* ---- letters to notes'), music = film.slice(from, film.indexOf('/* ---- layers ---- */', from)), names = ['crickets', 'bells', 'campfire', 'bowls', 'rain', 'nouns-money', 'subway', 'kitchen', 'ferry', 'record-shop', 'office-noun', 'sunbreak'];
  const ROOMS = names.map((id) => ({ id, voice: id, chords: Array(4).fill([48, 55, 60, 64]) }));
  return new Function('ROOMS', 'B', 'cardOf', 'document', `${music} return { compose, singers, readTune, TOUR, LOUD, get ACTS() { return ACTS }, get CARD() { return CARD }, get R() { return R } };`)(ROOMS, 60 / 66, () => DECK[id], { body: { dataset: { say: id } } });
}

test('the link is the whole film', () => {
  assert.deepEqual(at('/for/juniper?say=christmas&from=alex'), { name: 'juniper', from: 'alex', say: 'christmas', box: null, deep: false });
  assert.equal(at('/for/mom_%26_dad').name, 'mom & dad');
  assert.equal(at('/for/JOS%C3%89').name, 'josé');
  assert.equal(at('/og/for/mom_%26_dad.png?from=Sam').name, 'mom & dad');
  assert.equal(at('/og/for/mom_%26_dad.png?from=Sam').from, 'sam');
  assert.equal(at('/for').name, ''); assert.equal(at('/for/').name, '');
  assert.equal(at('/for/a/b').deep, true);
  for (const name of ['juniper', 'mom & dad', "o'connor", 'zoë', '美咲', 'محمد', 'st. john-smith']) assert.equal(at(`/for/${slug(name)}`).name, name);
  for (const say of IDS) { const link = filmPath({ name: 'mom & dad', from: 'alex', say, box: readBox('brother') }); assert.deepEqual(at(link), { name: 'mom & dad', from: 'alex', say, box: readBox('brother'), deep: false }); }
});
test('only names get through', () => {
  assert.equal(at('/for/%3Cscript%3Ealert(1)%3C%2Fscript%3E').name, 'scriptalert1script');
  assert.equal(at('/for/%E0%A4%A').name, '', 'a broken escape is no name at all');
  assert.equal(at('/for/%F0%9F%8E%84').name, '', 'an emoji alone has no letters to sing');
  assert.equal(at('/for/---').name, '');
  for (const say of ['anything+else', '__proto__', 'constructor', 'toString', '']) assert.equal(at(`/for/jo?say=${say}`).say, 'night', say);
  assert.ok([...at(`/for/${'w'.repeat(90)}`).name].length <= NAME_MAX);
  assert.equal(at(`/for/${encodeURIComponent('retard')}`).name, 'someone');
  assert.equal(at(`/for/jo?from=${encodeURIComponent('retard')}`).from, '');
  assert.equal(at('/for/www.example.com').name, 'someone');
});
test('the film cleans names exactly as the page does, and keeps no list', async () => {
  const film = await read('public/weightless/film.js'), rack = await read('public/weightless/cards.js');
  for (const [file, js] of [['film.js', film], ['cards.js', rack]]) {
    const line = /const cleanName = \(raw\) => .+;/.exec(js)[0], max = Number(/NAME_MAX = (\d+);/.exec(js)[1]), theirs = new Function('NAME_MAX', `${line} return cleanName;`)(max);
    for (const raw of ['Juniper', '  Mom  &  Dad ', 'JOSÉ', 'a\u0301\u0301\u0301\u0301b', 'ﬁn', '<b>jo</b>', "O’Connor", 'x'.repeat(60), '𠮷'.repeat(40), '', null]) assert.equal(theirs(raw), cleanName(raw), `${file}: ${raw}`);
    assert.doesNotMatch(js, /__test|__film|__preview/, file);
    assert.doesNotMatch(js, /fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|document\.cookie|indexedDB/, `${file}: the page says nobody keeps a list`);
  }
});

test('the deck is 52 cards and two jokers', () => {
  assert.equal(IDS.length, 54); assert.deepEqual(IDS.filter((id) => DECK[id].kind === 'joker'), ['brother', 'sister']); assert.deepEqual(SAYS, IDS);
  for (const id of IDS) { const c = DECK[id]; assert.match(id, /^[a-z]+$/); assert.ok(c.kind in KINDS, id); assert.ok(c.words && c.when && c.who, id); assert.match(c.paper, /^#[0-9a-f]{6}$/, id); assert.ok(said(c).length < 30, id); assert.equal(c.words, c.words.toLowerCase(), id); assert.equal(Boolean(c.song), Boolean(c.tune), id); assert.equal(c.seed.length, 4, id); }
  assert.equal(new Set(IDS.map((id) => said(DECK[id]))).size, 54, 'no two say the same thing');
  for (const [key, set] of Object.entries(SETS)) { assert.ok(set.cards.length > 10 && set.cards.every((id) => id in DECK), key); assert.equal(new Set(set.cards).size, set.cards.length, key); assert.ok(!(key in DECK) || set.cards[0] === key, `${key}: a set that shares a card's name starts with it`); }
});
test('every card has a whole Noun, drawn the same way in the film and on the card', () => {
  for (const id of IDS) {
    assert.equal(CAST[id].length, 4, id); const [palette, parts] = nounOf(id); assert.equal(parts.length, 4); for (const p of parts) for (let i = 14; i < p.length; i += 4) { const c = parseInt(p.slice(i, i + 2), 16); assert.ok(!c || palette[c], `${id}: a color is missing`); }
    const art = drawNoun(id); assert.match(art, /^(<path fill="#[0-9a-f]{6}" d="(M\d+ \d+h\d+v\d+h-\d+z)+"\/>)+$/, id); assert.ok((art.match(/<path/g) || []).length > 3, id);
  }
  assert.ok(PARTS.length > 100 && COLORS.length > 200); assert.equal(inkOn('#ffffff'), '#2a2036'); assert.equal(inkOn('#1f2a44'), '#fff8e8');
});
test('every old tune can be read, fits its chords, and stays where it can be heard', async () => {
  const film = await read('public/weightless/film.js'), sky = /const SKIES = \{(.+?)\};/s.exec(film)[1], air = /const WEATHERS = \{([\s\S]+?)\n\};/.exec(film)[1];
  for (const id of IDS) {
    const c = DECK[id], f = await filmParts(id);
    assert.ok([2, 4].includes(c.way.length) && c.way.every((r) => r in f.TOUR) && new Set(c.way).size === c.way.length, `${id}: rooms`); assert.match(sky, new RegExp(`\\b${c.sky}: \\[`), `${id}: sky`); if (!['none', 'fireworks'].includes(c.weather)) assert.match(air, new RegExp(`\\b${c.weather}: \\[`), `${id}: weather`);
    if (c.tune) {
      assert.ok(c.tune.v in f.LOUD, `${id}: voice`); const U = f.readTune(c.tune), beats = (s) => s.split(/\s+/).filter((w) => w !== '|').reduce((n, w) => n + Number(/:([\d.]+)/.exec(w)?.[1] ?? 1), 0);
      assert.ok(Math.abs(beats(c.tune.n) - beats(c.tune.c)) < .011, `${id}: ${beats(c.tune.n)} beats of tune, ${beats(c.tune.c)} of chords`);
      assert.ok(U.len > 2.5 && U.len < 14, `${id}: ${U.len.toFixed(1)} seconds`); for (const q of U.notes) for (const m of q.m) assert.ok(c.tune.k + m >= 43 && c.tune.k + m <= 96, `${id}: ${c.tune.k + m}`);
    }
    f.compose('juniper'); assert.ok(f.CARD > (c.way.length < 4 ? 28 : 45) && f.CARD < 64, `${id}: ${f.CARD.toFixed(1)} seconds long`);
  }
});
test('two to four names sing, each with a tune of its own', async () => {
  const film = await read('public/weightless/film.js');
  const theirs = new Function(`${/const castOf = \(name\) => .+;/.exec(film)[0]} return castOf;`)();
  for (const [name, cast] of [['mom & dad', ['mom', 'dad']], ['jo + sam', ['jo', 'sam']], ['mom and dad', ['mom', 'dad']], ['a&b&c', ['a', 'b', 'c']], ['sandy', ['sandy']], ['anders', ['anders']], ['& jo', ['& jo']], ['a&b&c&d&e', ['a&b&c&d&e']], ['', ['']]]) { assert.deepEqual(castOf(name), cast, name); assert.deepEqual(theirs(name), cast, `film.js: ${name}`); }
  for (const id of ['night', 'half', 'brother', 'eid', 'coffee']) {
    const f = await filmParts(id), beat = (e) => (e.t - f.ACTS[e.a].from) / (60 / 66);
    for (const name of ['jo', 'mom & dad', 'grandma and grandpa', 'a & b & c', 'a+b+c+d', 'zoë & 美咲', 'w'.repeat(24), "st. john-smith & o'connor"]) {
      const score = f.compose(name), sung = score.filter((e) => e.p !== undefined && e.i !== undefined), cast = f.singers(name), letters = cast.reduce((n, T) => n + T.notes.length, 0), last = f.R + 1;
      for (const e of score) { assert.ok(Number.isFinite(e.t) && e.t >= 0 && e.t < f.CARD + 1, `${id}, ${name}: a note at ${e.t}`); if (e.k === 'n') assert.ok(e.m >= 24 && e.m <= 100 && e.vel > 0 && e.vel < 1 && Math.abs(e.pan) <= 1, `${id}, ${name}: ${JSON.stringify(e)}`); }
      assert.equal(new Set(sung.filter((e) => e.a === last && e.i >= 0).map((e) => e.i)).size, letters, `${id}, ${name}: every letter is lit at the end`);
      cast.forEach((_, p) => { assert.ok(sung.some((e) => e.p === p && e.a === last), `${id}, ${name}: name ${p + 1} sings at sunrise`); if (cast.length > 1 && p < f.R) assert.deepEqual([...new Set(sung.filter((e) => e.a === p).map((e) => e.p))], [p], `${id}, ${name}: name ${p + 1} has a room alone`); });
      for (const e of sung) assert.ok(beat(e) > .999 && beat(e) < 8.4, `${id}, ${name}: sung inside its room`);
      const words = score.filter((e) => e.msg); assert.ok(Math.abs(words.at(-1).msg - 1) < 1e-9 && words.every((e, i) => !i || e.msg >= words[i - 1].msg), `${id}, ${name}: the last note lights the last letter`);
    }
  }
});
test('the card picks who floats beside him, in the film and in its picture', async () => {
  for (const say of SAYS) { assert.equal(stillFor({ name: 'jo', say }), `/weightless/cards/${say}.jpg`); const jpg = await readFile(new URL(`../public/weightless/cards/${say}.jpg`, import.meta.url)); assert.ok(jpg.length > 9000 && jpg.length < 120000, `${say}: ${jpg.length}`); }
  assert.equal(stillFor({ name: '', say: 'christmas' }), '/weightless/card.jpg'); assert.equal(isDuet(''), false);
  const film = page(at('/for/jo?say=slice')); assert.match(film, /og\/for\/jo\.png\?say=slice"/); assert.match(film, /beside a slice of pizza/); assert.ok(handed(film).slice.words === 'you can have|the last slice');
  // "make one for someone" opens the maker on the same page, so the page has to carry every ending the maker offers
  const offered = (html) => [...html.matchAll(/name="say" value="(\w+)"/g)].map((m) => m[1]);
  for (const path of ['/for/', '/for/?say=slice', '/for/jo', '/for/jo?say=parking']) { const html = page(at(path)); assert.ok(offered(html).length > 4 && offered(html).every((id) => handed(html)[id]), path); assert.ok(html.includes(`value="${at(path).say}" checked`), path); }
  assert.deepEqual(Object.keys(handed(page(at('/for/jo?say=slice&box=brother')))), ['slice']);
});
test('a named page stays out of search, and the maker does not', () => {
  const named = page(at('/for/juniper?say=christmas&from=alex')), maker = page(at('/for/'));
  assert.match(named, /name="robots" content="noindex"/); assert.doesNotMatch(maker, /noindex/);
  assert.match(named, /<title>a small film for juniper<\/title>/); assert.match(maker, /<title>a small film for someone<\/title>/);
  assert.match(named, /data-mode="open" data-for="juniper" data-by="alex" data-say="christmas"/); assert.match(maker, /data-mode="make" data-for="" data-by="" data-say="night"/);
  assert.match(named, /og:image" content="https:\/\/pointcast\.xyz\/og\/for\/juniper\.png\?say=christmas&amp;from=alex"/);
  assert.match(page(at("/for/o'connor")), /data-for="o&#39;connor"/);
  for (const html of [named, maker]) { assert.doesNotMatch(html.replace(/<script type[\s\S]*?<\/script>/, ''), /undefined|null|NaN/); for (const id of ['play', 'who', 'make', 'send', 'send-now', 'again', 'another', 'mute', 'stage', 'noun', 'noun2', 'glow', 'glow2', 'glStage', 'fxStage', 'wx', 'cards', 'tune']) assert.equal(html.split(`id="${id}"`).length, 2, id); }
});

test('a box is one link, and every card in it leads back', () => {
  const box = cards('/cards/juniper?set=brother&from=alex'); assert.deepEqual([box.name, box.from, box.box.key, box.deep], ['juniper', 'alex', 'brother', false]);
  assert.equal(boxPath(box), '/cards/juniper?set=brother&from=alex'); assert.equal(cards('/cards').name, ''); assert.equal(cards('/cards/').name, ''); assert.equal(cards('/cards/a/b').deep, true); assert.equal(cards('/og/cards/juniper.png?set=big').box.key, 'big');
  assert.deepEqual(cards('/cards/jo?set=slice.nope.coffee.slice.%3Cb%3E').box.cards, ['slice', 'coffee']); for (const set of ['', 'nope', '__proto__', '<script>']) assert.equal(cards(`/cards/jo?set=${encodeURIComponent(set)}`).box.key, 'nobody', set);
  assert.equal(cards(`/cards/jo?set=${IDS.join('.')}`).box.cards.length, 54, 'a box can hold the whole deck, one by one');
  for (const [key, set] of Object.entries(SETS)) {
    const html = boxPage(cards(`/cards/mom_%26_dad?set=${key}&from=alex`)), links = [...html.matchAll(/<a class="card" href="([^"]+)"/g)].map((m) => at(m[1].replace(/&amp;/g, '&')));
    assert.deepEqual(links.map((l) => l.say), set.cards, key); assert.ok(links.every((l) => l.name === 'mom & dad' && l.from === 'alex' && l.box.key === key), key); assert.match(html, /noindex/); assert.doesNotMatch(html, /undefined|null|NaN/, key);
  }
  const html = boxPage(box); assert.match(html, /<title>a box of small films for juniper<\/title>/); assert.match(html, /13 of them/); assert.match(boxPage(cards('/cards/jo?set=cat')), /just the one/); assert.match(html, /og\/cards\/juniper\.png\?set=brother&amp;from=alex"/); assert.doesNotMatch(html, /you can have/, 'the box does not give the words away');
  assert.match(page(at('/for/juniper?say=slice&from=alex&box=brother')), /data-box="\/cards\/juniper\?set=brother&amp;from=alex"/); assert.match(page(at('/for/juniper?say=slice&box=brother')), /open when there&#39;s one slice left/); assert.doesNotMatch(page(at('/for/juniper?say=slice')), /data-box=/);
  assert.doesNotMatch(boxPage(cards('/cards/%3Cimg%20src=x%3E?set=big&from=%22%3E%3Cscript%3E')), /<img|"><script>/);
});
test('the rack shows every card and what it says, and works as plain links', async () => {
  const html = rackPage(), css = await read('public/weightless/cards.css'); assert.doesNotMatch(html, /noindex|undefined|NaN/); assert.match(html, /rel="canonical" href="https:\/\/pointcast\.xyz\/cards\/"/);
  const links = [...html.matchAll(/<a class="card" href="([^"]+)"/g)].map((m) => at(m[1])); assert.equal(links.length, 54); assert.ok(links.every((l) => l.name === '')); assert.deepEqual([...links.map((l) => l.say)].sort(), [...IDS].sort());
  for (const id of IDS) assert.ok(html.includes(`>${said(DECK[id]).replace(/'/g, '&#39;')}<small>`), id);
  assert.deepEqual(JSON.parse(/id="sets">(.*?)<\/script>/.exec(html)[1]), Object.fromEntries(Object.entries(SETS).map(([k, s]) => [k, s.cards]))); assert.match(css, /prefers-reduced-motion/);
});
test('the pictures are lettered with the name, or say you when they have no letters for it', () => {
  assert.match(cardSvg(at('/for/zo%C3%AB?from=alex')), />zoë<.*>from alex</);
  assert.match(cardSvg(at('/for/%E7%BE%8E%E5%92%B2')), />you</);
  assert.match(cardSvg(at('/for/')), />someone</);
  assert.match(cardSvg(at('/for/mom_%26_dad')), />mom &amp; dad</);
  assert.match(cardSvg(at('/for/jo?say=birthday')), /fill="#2a2036">jo</); assert.match(cardSvg(at('/for/jo?say=night')), /fill="#fff8e8">jo</);
  assert.match(boxSvg(cards('/cards/zo%C3%AB?set=brother&from=alex')), />a box of small films for<.*>zoë<.*>from alex</); assert.match(boxSvg({ ...cards('/cards/'), name: '' }), />a full deck</);
  for (const path of ['/for/jo', '/for/grandma_%26_grandpa?from=sam', `/for/${'w'.repeat(24)}`]) assert.doesNotMatch(cardSvg(at(path)), /NaN|undefined|Infinity/);
  for (const set of ['slice', 'slice.cat', 'slice.cat.rain', 'slice.cat.rain.half', 'slice.cat.rain.half.luck', 'slice.cat.rain.half.luck.home', ...Object.keys(SETS)]) { const svg = boxSvg(cards(`/cards/jo?set=${set}`)); assert.doesNotMatch(svg, /NaN|undefined|Infinity/, set); assert.equal((svg.match(/scale\(/g) || []).length, Math.min(6, readBox(set).cards.length), set); }
});
test('both are listed, and carry no wallet script', async () => {
  for (const path of ['/for', '/for/juniper', '/cards', '/cards/juniper']) assert.equal(isStandaloneStaticRoom(path), true, path); for (const path of ['/for-agents', '/forecast', '/cardsharp']) assert.equal(isStandaloneStaticRoom(path), false, path);
  const [map, llms, home] = await Promise.all(['src/pages/sitemap-discovery.xml.ts', 'public/llms.txt', 'src/pages/index.astro'].map(read));
  for (const p of ['for', 'cards']) { assert.ok(map.includes(`https://pointcast.xyz/${p}/'`), p); assert.ok(llms.includes(`(https://pointcast.xyz/${p}/)`), p); assert.ok(home.includes(`path: '/${p}/'`), p); }
});
