import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { ASKS, REACTS, answering } from '../functions/_lib/for-film/asks.mjs';
import { askPage, boxPage, boxSvg, drawNoun, rackPage, readCards } from '../functions/_lib/for-film/box.mjs';
import { CAST, COLORS, PARTS } from '../functions/_lib/for-film/cast.mjs';
import { BYTES, FOR_THEM, PEOPLE, SHELVES, clipIds, clipNamed, clipOf, madeOut, slugOf } from '../functions/_lib/for-film/clip-files.mjs';
import { clipPage, clipsPage, line } from '../functions/_lib/for-film/clips.mjs';
import { fileName, makerPage, makerPath, readMaker } from '../functions/_lib/for-film/maker.mjs';
import { usual } from '../functions/_lib/for-film/season.mjs';
import { DECK, IDS, KINDS, SETS, front, said } from '../functions/_lib/for-film/deck.mjs';
import { NAME_MAX, SAYS, askPath, boxPath, cardSvg, castOf, cleanName, filmPath, inkOn, isDuet, nounOf, page, readAsk, readBox, readFilm, slug, stillFor, titleOf, viewOf } from '../functions/_lib/for-film/film.mjs';
import { FULL, POOL, passPage, passPath, passSvg, passTitle, readPass, seats } from '../functions/_lib/for-film/pass.mjs';
import { WEEK, after, altOf, dayThere, feed, questionOn, weekdayOf } from '../functions/_lib/for-film/today.mjs';
import { OFFER, ROOM, readSign, signPage, signPath, signSvg, signTitle } from '../functions/_lib/for-film/sign.mjs';
import { isStandaloneStaticRoom } from '../src/lib/standalone-static-rooms.mjs';

const read = (p) => readFile(new URL(`../${p}`, import.meta.url), 'utf8');
const at = (path) => readFilm(`https://pointcast.xyz${path}`), cards = (path) => readCards(`https://pointcast.xyz${path}`), asked = (path) => readAsk(`https://pointcast.xyz${path}`);
const handed = (html) => JSON.parse(/<script type="application\/json" id="cards">(.*?)<\/script>/s.exec(html)[1]);
/** the film's own music and scenery code, run with plain chords standing in for the rooms */
async function filmParts(id, a, chain = null, signedFor = '') {
  const film = await read('public/weightless/film.js'), from = film.indexOf('/* ---- letters to notes'), music = film.slice(from, film.indexOf('/* ---- layers ---- */', from)), names = ['crickets', 'bells', 'campfire', 'bowls', 'rain', 'nouns-money', 'subway', 'kitchen', 'ferry', 'record-shop', 'office-noun', 'sunbreak'];
  const ROOMS = names.map((id) => ({ id, voice: id, chords: Array(4).fill([48, 55, 60, 64]) }));
  return new Function('ROOMS', 'B', 'cl', 'cardOf', 'document', 'PASS', 'SIGN', 'night', 'chain', `const reel = null; ${music} return { compose, singers, readTune, TOUR, LOUD, get ACTS() { return ACTS }, get CARD() { return CARD }, get R() { return R }, get SUN() { return SUN } };`)(ROOMS, 60 / 66, (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), () => viewOf({ say: id, a }), { body: { dataset: { say: id } } }, chain && { full: FULL }, signedFor ? { sealed: false } : null, { name: signedFor }, chain);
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
  for (const [file, js] of [['film.js', film], ['cards.js', rack], ['ask.js', (await read('public/weightless/ask.js')).replace("fetch($('clip').href)", '')]]) { // the one thing it may fetch is a video somebody asked for
    const line = /const cleanName = \(raw\) => .+;/.exec(js)[0], max = Number(/NAME_MAX = (\d+)[,;]/.exec(js)[1]), theirs = new Function('NAME_MAX', `${line} return cleanName;`)(max);
    for (const raw of ['Juniper', '  Mom  &  Dad ', 'JOSÉ', 'a\u0301\u0301\u0301\u0301b', 'ﬁn', '<b>jo</b>', "O’Connor", 'x'.repeat(60), '𠮷'.repeat(40), '', null]) assert.equal(theirs(raw), cleanName(raw), `${file}: ${raw}`);
    assert.doesNotMatch(js, /__test|__film|__preview/, file);
    assert.doesNotMatch(js, /fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|document\.cookie|indexedDB/, `${file}: the page says nobody keeps a list`);
  }
});

test('there are a hundred and some cards, and every one is whole', () => {
  assert.equal(IDS.length, 115); assert.deepEqual(IDS.filter((id) => DECK[id].kind === 'joker'), ['brother', 'sister']); assert.deepEqual(SAYS, IDS);
  for (const id of IDS) { const c = DECK[id]; assert.match(id, /^[a-z]+$/); assert.ok(c.kind in KINDS, id); assert.ok(c.words && c.who && (c.ask || c.when), id); assert.ok(front(c).length > 5, id); assert.match(c.paper, /^#[0-9a-f]{6}$/, id); assert.ok(said(c).length < 46 && c.words.split('|').every((row) => row.length < 27), id); assert.equal(c.words, c.words.toLowerCase(), id); assert.equal(Boolean(c.song), Boolean(c.tune), id); assert.equal(c.seed.length, 4, id); }
  assert.equal(new Set(IDS.map((id) => said(DECK[id]))).size, IDS.length, 'no two say the same thing');
  for (const [key, set] of Object.entries(SETS)) { assert.ok(set.cards.length > 7 && set.cards.every((id) => id in DECK), key); assert.equal(new Set(set.cards).size, set.cards.length, key); assert.ok(!(key in DECK) || set.cards[0] === key, `${key}: a set that shares a card's name starts with it`); }
});
test('every card has a whole Noun, drawn the same way in the film and on the card', () => {
  for (const id of [...IDS, ...Object.entries(ASKS).flatMap(([id, q]) => q.answers.filter(([, , , seed]) => seed).map(([key]) => `${id}-${key}`)), 'host']) {
    assert.equal(CAST[id].length, 4, id); const [palette, parts] = nounOf(id); assert.equal(parts.length, 4); for (const p of parts) for (let i = 14; i < p.length; i += 4) { const c = parseInt(p.slice(i, i + 2), 16); assert.ok(!c || palette[c], `${id}: a color is missing`); }
    const art = drawNoun(id); assert.match(art, /^(<path fill="#[0-9a-f]{6}" d="(M\d+ \d+h\d+v\d+h-\d+z)+"\/>)+$/, id); assert.ok((art.match(/<path/g) || []).length > 3, id);
  }
  assert.ok(PARTS.length > 100 && COLORS.length > 200); assert.equal(inkOn('#ffffff'), '#2a2036'); assert.equal(inkOn('#1f2a44'), '#fff8e8');
});
test('every old tune can be read, fits its chords, and stays where it can be heard', async () => {
  const film = await read('public/weightless/film.js'), sky = /const SKIES = \{(.+?)\};/s.exec(film)[1], air = /const WEATHERS = \{([\s\S]+?)\n\};/.exec(film)[1];
  for (const id of IDS) {
    const c = DECK[id], f = await filmParts(id);
    assert.ok([1, 2, 4].includes(c.way.length) && c.way.every((r) => r in f.TOUR) && new Set(c.way).size === c.way.length, `${id}: rooms`); assert.match(sky, new RegExp(`\\b${c.sky}: \\[`), `${id}: sky`); if (!['none', 'fireworks'].includes(c.weather)) assert.match(air, new RegExp(`\\b${c.weather}: \\[`), `${id}: weather`);
    if (c.tune) {
      assert.ok(c.tune.v in f.LOUD, `${id}: voice`); const U = f.readTune(c.tune), beats = (s) => s.split(/\s+/).filter((w) => w !== '|').reduce((n, w) => n + Number(/:([\d.]+)/.exec(w)?.[1] ?? 1), 0);
      assert.ok(Math.abs(beats(c.tune.n) - beats(c.tune.c)) < .011, `${id}: ${beats(c.tune.n)} beats of tune, ${beats(c.tune.c)} of chords`);
      assert.ok(U.len > 2.5 && U.len < 14, `${id}: ${U.len.toFixed(1)} seconds`); for (const q of U.notes) for (const m of q.m) assert.ok(c.tune.k + m >= 43 && c.tune.k + m <= 96, `${id}: ${c.tune.k + m}`);
    }
    f.compose('juniper'); const [least, most] = { 1: [12, 18], 2: [36, 47], 4: [48, 64] }[c.way.length]; assert.ok(f.CARD > least && f.CARD < most, `${id}: ${f.CARD.toFixed(1)} seconds long`);
  }
});
test('two to four names sing, each with a tune of its own', async () => {
  const film = await read('public/weightless/film.js');
  const theirs = new Function(`${/const castOf = \(name\) => .+;/.exec(film)[0]} return castOf;`)();
  for (const [name, cast] of [['mom & dad', ['mom', 'dad']], ['jo + sam', ['jo', 'sam']], ['mom and dad', ['mom', 'dad']], ['a&b&c', ['a', 'b', 'c']], ['sandy', ['sandy']], ['anders', ['anders']], ['& jo', ['& jo']], ['a&b&c&d&e', ['a&b&c&d&e']], ['', ['']]]) { assert.deepEqual(castOf(name), cast, name); assert.deepEqual(theirs(name), cast, `film.js: ${name}`); }
  for (const id of ['night', 'half', 'brother', 'eid', 'coffee']) {
    const f = await filmParts(id), beat = (e) => (e.t - f.ACTS[e.a].from) / (60 / 66);
    for (const name of ['jo', 'mom & dad', 'grandma and grandpa', 'a & b & c', 'a+b+c+d', 'zoë & 美咲', 'w'.repeat(24), "st. john-smith & o'connor"]) {
      const score = f.compose(name), sung = score.filter((e) => e.p !== undefined && e.i !== undefined), cast = f.singers(name), letters = cast.reduce((n, T) => n + T.notes.length, 0), last = f.SUN;
      for (const e of score) { assert.ok(Number.isFinite(e.t) && e.t >= 0 && e.t < f.CARD + 1, `${id}, ${name}: a note at ${e.t}`); if (e.k === 'n') assert.ok(e.m >= 24 && e.m <= 100 && e.vel > 0 && e.vel < 1 && Math.abs(e.pan) <= 1, `${id}, ${name}: ${JSON.stringify(e)}`); }
      assert.equal(new Set(sung.filter((e) => e.a === last && e.i >= 0).map((e) => e.i)).size, letters, `${id}, ${name}: every letter is lit at the end`);
      cast.forEach((_, p) => { assert.ok(sung.some((e) => e.p === p && e.a === last), `${id}, ${name}: name ${p + 1} sings at sunrise`); if (cast.length > 1 && p < f.R) assert.deepEqual([...new Set(sung.filter((e) => e.a === p).map((e) => e.p))], [p], `${id}, ${name}: name ${p + 1} has a room alone`); });
      for (const e of sung) assert.ok(beat(e) > .999 && beat(e) < 8.4, `${id}, ${name}: sung inside its room`);
      const words = score.filter((e) => e.msg); assert.ok(Math.abs(words.at(-1).msg - 1) < 1e-9 && words.every((e, i) => !i || e.msg >= words[i - 1].msg), `${id}, ${name}: the last note lights the last letter`);
    }
  }
});
test('a question goes up at the end, and the answer sings both names and comes home', async () => {
  for (const [id, q] of Object.entries(ASKS)) {
    assert.ok(q.answers.length === 0 || (q.answers.length >= 2 && q.answers.length <= 3), id); assert.equal(new Set(q.answers.map(([key]) => key)).size, q.answers.length, id); if (q.sides) assert.equal(q.answers.length, 2, id);
    for (const [key, say] of q.answers) { assert.match(key, /^[a-z]+$/, id); assert.ok(say.length < 22 && say === say.toLowerCase(), say); }
    for (const [a, name, tail] of [[undefined, 'juniper', [7, 14]], ...q.answers.map(([key]) => [key, 'sam & alex', [14, 12]])]) {
      const f = await filmParts(id, a), score = f.compose(name), tune = score.filter((e) => e.msg), room = score.filter((e) => e.a === 0 && e.i >= 0), names = name.split(' & ').length;
      assert.deepEqual(tune.slice(-2).map((e) => e.m - 72), tail, `${id} ${a || ''}`); assert.ok(f.CARD > 12 && f.CARD < 18, `${id}: ${f.CARD}`); assert.equal(new Set(room.map((e) => e.i)).size, name.replace(/[^a-z]/g, '').length, `${id}: every letter is lit`); assert.equal(new Set(room.map((e) => e.p)).size, names, id);
      for (const e of score) if (e.k === 'n') assert.ok(e.t < f.CARD && e.m >= 24 && e.m <= 100 && e.vel > 0 && e.vel < 1, `${id}: ${JSON.stringify(e)}`);
    }
  }
  for (const reacts of Object.values(REACTS)) for (const id of reacts) assert.ok(id in DECK, id); assert.equal(answering('cake', 'nope'), null); assert.equal(answering('night', 'yes'), null); assert.equal(answering('cake', '__proto__'), null);
});
test('a question, its answer, and what you say to that', () => {
  const q = at('/for/sam?say=cake&from=alex'), a = at('/for/alex?say=cake&a=pie&from=sam'), r = at('/for/sam?say=friends&from=alex');
  assert.deepEqual([q, a, r].map(titleOf), ['cake or pie, sam?', 'pie, alex', 'we can still be friends, sam']); assert.equal(at('/for/alex?say=cake&a=soup&from=sam').a, undefined); assert.equal(at('/for/alex?say=night&a=pie').a, undefined);
  assert.equal(filmPath(a), '/for/alex?say=cake&a=pie&from=sam'); assert.deepEqual(handed(page(q)).cake.answers, [['cake', 'cake'], ['pie', 'pie']]); assert.ok(handed(page(q)).cake.host, 'both sides float through it');
  assert.deepEqual(handed(page(a)).cake.answers, [['same', 'same'], ['friends', 'we can still be friends']]); assert.equal(handed(page(a)).cake.both, true); assert.match(page(a), /an answer for/); assert.match(page(q), /a question for/); assert.match(page(q), /one goes back to alex/); assert.match(page(q), /noindex/);
  assert.equal(titleOf(at('/for/jo?say=toolong&a=lunch')), 'lunch? jo'); assert.equal(titleOf(at('/for/jo?say=mugs')), 'show me your mug, jo.');
  const open = page(at('/for/sam?say=job&from=alex')); assert.match(open, /then go tell alex/); assert.deepEqual(handed(open).job.answers, []);
});
test('a question can be for nobody in particular, and has an address you can read', () => {
  const slugs = IDS.filter((id) => DECK[id].ask).map((id) => DECK[id].slug); assert.equal(slugs.length, 39); assert.equal(new Set(slugs).size, 39); assert.ok(slugs.includes('is-a-hot-dog-a-sandwich') && slugs.includes('whats-out-your-window')); for (const s of slugs) assert.match(s, /^[a-z0-9]+(-[a-z0-9]+)*$/);
  for (const id of IDS.filter((id) => DECK[id].ask)) { const film = asked(askPath({ say: id })); assert.deepEqual([film.say, film.solo, film.deep], [id, true, false]); const html = page(film); assert.doesNotMatch(html, /noindex/); assert.ok(html.includes(`rel="canonical" href="https://pointcast.xyz/icebreakers/${DECK[id].slug}"`), id); assert.match(html, /data-mode="open" data-for=""/); assert.equal(titleOf(film), front(DECK[id])); }
  const back = asked('/icebreakers/cake-or-pie?a=pie&from=Sam'); assert.deepEqual([back.a, back.from, titleOf(back)], ['pie', 'sam', 'pie']); assert.match(page(back), /noindex/); assert.equal(asked('/icebreakers/nope').deep, true); assert.equal(asked('/icebreakers/__proto__').deep, true); assert.equal(asked('/icebreakers/').deep, false); assert.equal(asked('/og/icebreakers/cake-or-pie.png?a=pie').a, 'pie');
  const html = askPage(asked('/icebreakers/?for=Alex&from=%22%3E%3Cscript%3E')); assert.match(html, /id="name" value="alex"/); assert.doesNotMatch(html, /"><script>|undefined|NaN/); assert.match(html, /noindex/); assert.doesNotMatch(askPage(asked('/icebreakers/')), /noindex/);
  assert.equal([...askPage(asked('/icebreakers/')).matchAll(/<li><a class="card/g)].length, 39); assert.match(askPage(asked('/icebreakers/')), /to get talking.*to make a plan.*to check in/s); assert.equal((askPage(asked('/icebreakers/')).match(/"clip":1/g) || []).length, clipIds().filter((id) => DECK[id]?.ask).length);
});
test('one question a day, the same for everybody, and a tuesday can be tacos', () => {
  const all = Object.values(WEEK).flat(); assert.equal(new Set(all).size, 35); assert.ok(all.every((id) => id in ASKS)); assert.ok(Object.values(WEEK).every((list) => list.length === 5));
  assert.equal(dayThere(new Date('2026-12-27T07:59:00Z')), '2026-12-26', 'it is still yesterday in el segundo'); assert.equal(dayThere(new Date('2026-12-27T08:01:00Z')), '2026-12-27'); assert.equal(dayThere(new Date('2027-07-05T06:59:00Z')), '2027-07-04');
  assert.deepEqual(['2026-12-26', '2026-12-29', '2027-01-01', '2027-02-28'].map(weekdayOf), ['saturday', 'tuesday', 'friday', 'sunday']); assert.equal(questionOn('2026-12-29'), 'tacos'); assert.equal(after('2026-12-31', 1), '2027-01-01');
  const run = Array.from({ length: 70 }, (_, i) => questionOn(after('2026-12-20', i))); for (let i = 0; i + 35 <= run.length; i++) assert.equal(new Set(run.slice(i, i + 35)).size, 35, 'five weeks before one comes round again');
  const week = feed('2026-12-31'); assert.equal(week.next.length, 6); assert.deepEqual([week.today.date, week.next[0].date, week.next[5].date], ['2026-12-31', '2027-01-01', '2027-01-06']); for (const d of [week.today, ...week.next]) { assert.ok(asked(new URL(d.link).pathname).say, d.link); assert.ok(d.video.endsWith('.mp4') && d.bytes > 1e6, d.question); assert.ok(d.alt.includes(d.question)); assert.doesNotMatch(d.alt, /undefined|null/); }
  assert.equal(altOf('window'), 'Two little pixel characters in square glasses float through a changing sky. One is a cloud, the other is a roll of toilet paper. At the end, the words “window or aisle?”'); assert.match(altOf('mugs'), /At the end another mug in square glasses turns up/);
  const html = askPage(asked('/icebreakers/'), 'tacos'); assert.match(html, /id="today" class="fine" data-id="tacos">/); assert.match(html, /<div id="big"><a class="card asks" href="\/icebreakers\/tacos"/);
});
test('the card picks who floats beside him, in the film and in its picture', async () => {
  for (const say of SAYS) { assert.equal(stillFor({ name: 'jo', say }), `/weightless/cards/${say}.jpg`); for (const still of new Set([say, ...(ASKS[say]?.answers || []).map(([a]) => stillFor({ name: 'jo', say, a }).slice(18, -4))])) { const jpg = await readFile(new URL(`../public/weightless/cards/${still}.jpg`, import.meta.url)); assert.ok(jpg.length > 9000 && jpg.length < 120000, `${still}: ${jpg.length}`); } }
  assert.equal(stillFor(at('/for/jo?say=cake&a=pie')), '/weightless/cards/cake-pie.jpg'); assert.equal(stillFor(at('/for/jo?say=how&a=good')), '/weightless/cards/how.jpg'); assert.equal(stillFor(asked('/icebreakers/cake-or-pie')), '/weightless/cards/cake.jpg');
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
  for (const html of [named, maker]) { assert.doesNotMatch(html.replace(/<script type[\s\S]*?<\/script>/, ''), /undefined|null|NaN/); for (const id of ['play', 'who', 'make', 'send', 'send-now', 'again', 'another', 'mute', 'stage', 'noun', 'noun2', 'glow', 'glow2', 'glStage', 'fxStage', 'wx', 'cards', 'tune', 'answers']) assert.equal(html.split(`id="${id}"`).length, 2, id); }
});

test('a box is one link, and every card in it leads back', () => {
  const box = cards('/cards/juniper?set=brother&from=alex'); assert.deepEqual([box.name, box.from, box.box.key, box.deep], ['juniper', 'alex', 'brother', false]);
  assert.equal(boxPath(box), '/cards/juniper?set=brother&from=alex'); assert.equal(cards('/cards').name, ''); assert.equal(cards('/cards/').name, ''); assert.equal(cards('/cards/a/b').deep, true); assert.equal(cards('/og/cards/juniper.png?set=big').box.key, 'big');
  assert.deepEqual(cards('/cards/jo?set=slice.nope.coffee.slice.%3Cb%3E').box.cards, ['slice', 'coffee']); for (const set of ['', 'nope', '__proto__', '<script>']) assert.equal(cards(`/cards/jo?set=${encodeURIComponent(set)}`).box.key, 'nobody', set);
  assert.equal(cards(`/cards/jo?set=${IDS.join('.')}`).box.cards.length, IDS.length, 'a box can hold all of them, one by one');
  for (const [key, set] of Object.entries(SETS)) {
    const html = boxPage(cards(`/cards/mom_%26_dad?set=${key}&from=alex`)), links = [...html.matchAll(/<a class="card[a-z ]*" href="([^"]+)"/g)].map((m) => at(m[1].replace(/&amp;/g, '&')));
    assert.deepEqual(links.map((l) => l.say), set.cards, key); assert.ok(links.every((l) => l.name === 'mom & dad' && l.from === 'alex' && l.box.key === key), key); assert.match(html, /noindex/); assert.doesNotMatch(html, /undefined|null|NaN/, key);
  }
  const html = boxPage(box); assert.match(html, /<title>a box of small films for juniper<\/title>/); assert.match(html, /13 of them/); assert.match(boxPage(cards('/cards/jo?set=cat')), /just the one/); assert.match(html, /og\/cards\/juniper\.png\?set=brother&amp;from=alex"/); assert.doesNotMatch(html, /you can have/, 'the box does not give the words away');
  assert.match(page(at('/for/juniper?say=slice&from=alex&box=brother')), /data-box="\/cards\/juniper\?set=brother&amp;from=alex"/); assert.match(page(at('/for/juniper?say=slice&box=brother')), /open when there&#39;s one slice left/); assert.doesNotMatch(page(at('/for/juniper?say=slice')), /data-box=/);
  assert.doesNotMatch(boxPage(cards('/cards/%3Cimg%20src=x%3E?set=big&from=%22%3E%3Cscript%3E')), /<img|"><script>/);
});
test('the rack shows every card and what it says, and works as plain links', async () => {
  const html = rackPage(), css = await read('public/weightless/cards.css'); assert.doesNotMatch(html, /noindex|undefined|NaN/); assert.match(html, /rel="canonical" href="https:\/\/pointcast\.xyz\/cards\/"/);
  const links = [...html.matchAll(/<a class="card[a-z ]*" href="([^"]+)"/g)].map((m) => (m[1].startsWith('/icebreakers/') ? asked(m[1]) : at(m[1]))); assert.equal(links.length, IDS.length); assert.ok(links.every((l) => l.name === '')); assert.deepEqual([...links.map((l) => l.say)].sort(), [...IDS].sort());
  for (const id of IDS) assert.ok(html.includes(`${(DECK[id].ask ? front : said)(DECK[id]).replace(/'/g, '&#39;')}<${DECK[id].ask ? '/span' : 'small'}>`), id);
  assert.deepEqual(JSON.parse(/id="sets">(.*?)<\/script>/.exec(html)[1]), Object.fromEntries(Object.entries(SETS).map(([k, s]) => [k, s.cards]))); assert.match(css, /prefers-reduced-motion/);
});
test('the pictures are lettered with the name, or say you when they have no letters for it', () => {
  assert.match(cardSvg(at('/for/zo%C3%AB?from=alex')), />zoë<.*>from alex</);
  assert.match(cardSvg(at('/for/%E7%BE%8E%E5%92%B2')), />you</);
  assert.match(cardSvg(at('/for/')), />someone</);
  assert.match(cardSvg(at('/for/mom_%26_dad')), />mom &amp; dad</);
  assert.match(cardSvg(at('/for/jo?say=birthday')), /fill="#2a2036">jo</); assert.match(cardSvg(at('/for/jo?say=night')), /fill="#fff8e8">jo</);
  assert.match(boxSvg(cards('/cards/zo%C3%AB?set=brother&from=alex')), />a box of small films for<.*>zoë<.*>from alex</); assert.ok(boxSvg({ ...cards('/cards/'), name: '' }).includes(`>${IDS.length} cards<`));
  const lettered = (film) => [...cardSvg(film).matchAll(/<text[^>]*>([^<]*)/g)].map((m) => m[1]).join(' '); assert.equal(lettered(at('/for/sam?say=cake&from=alex')), 'cake or pie, sam? from alex'); assert.equal(lettered(at('/for/%E7%BE%8E%E5%92%B2?say=cake')), 'cake or pie?'); assert.equal(lettered(asked('/icebreakers/how-are-you?a=there&from=sam')), 'getting there from sam');
  for (const id of Object.keys(ASKS)) for (const path of [`/for/${'w'.repeat(24)}?say=${id}&from=${'m'.repeat(24)}`, `/for/jo?say=${id}`]) for (const [, y, size] of cardSvg(at(path)).matchAll(/<text x="\d+" y="([\d.-]+)"[^>]*font-size="([\d.]+)"/g)) assert.ok(+y - size * .8 > 0 && +y + size * .3 < 630, `${path}: lettering at ${y}`);
  for (const path of ['/for/jo', '/for/grandma_%26_grandpa?from=sam', `/for/${'w'.repeat(24)}`]) assert.doesNotMatch(cardSvg(at(path)), /NaN|undefined|Infinity/);
  for (const set of ['slice', 'slice.cat', 'slice.cat.rain', 'slice.cat.rain.half', 'slice.cat.rain.half.luck', 'slice.cat.rain.half.luck.home', ...Object.keys(SETS)]) { const svg = boxSvg(cards(`/cards/jo?set=${set}`)); assert.doesNotMatch(svg, /NaN|undefined|Infinity/, set); assert.ok((svg.match(/scale\(/g) || []).length >= Math.min(6, readBox(set).cards.length), set); }
});
test('when there are more cards the picture of all of them gets a new address, because the old one is kept for a day', () => {
  assert.ok(rackPage().includes(`/og/cards/rack.png?n=${IDS.length}"`)); assert.ok(askPage(asked('/icebreakers/')).includes(`/og/icebreakers/all.png?n=${Object.keys(ASKS).length}"`));
});
test('both are listed, and carry no wallet script', async () => {
  for (const path of ['/for', '/for/juniper', '/cards', '/cards/juniper', '/icebreakers', '/icebreakers/cake-or-pie']) assert.equal(isStandaloneStaticRoom(path), true, path); for (const path of ['/for-agents', '/forecast', '/cardsharp']) assert.equal(isStandaloneStaticRoom(path), false, path);
  const [map, llms, home] = await Promise.all(['src/pages/sitemap-discovery.xml.ts', 'public/llms.txt', 'src/pages/index.astro'].map(read));
  for (const path of ['/clips', '/clips/get-well-soon', '/pass', '/pass/alex/sam']) assert.equal(isStandaloneStaticRoom(path), true, path); for (const path of ['/sign', '/sign/juniper/alex/sam']) assert.equal(isStandaloneStaticRoom(path), true, path); for (const path of ['/passport', '/signature', '/signal-garden']) assert.equal(isStandaloneStaticRoom(path), false, path);
  for (const p of ['for', 'cards', 'icebreakers', 'clips', 'pass', 'sign']) { assert.ok(map.includes(`https://pointcast.xyz/${p}/'`), p); assert.ok(llms.includes(`(https://pointcast.xyz/${p}/)`), p); assert.ok(home.includes(`path: '/${p}/'`), p); }
});

test('a song that gets passed on: the whole of it is in the link', () => {
  const song = (path) => readPass(`https://pointcast.xyz${path}`); assert.deepEqual(song('/pass/alex/sam/juniper'), { names: ['alex', 'sam', 'juniper'], tidy: true }); assert.deepEqual(song('/pass/'), { names: [], tidy: true }); assert.deepEqual(song('/og/pass/Mom_%26_Dad/jo.png').names, ['mom & dad', 'jo']);
  assert.deepEqual(song('/pass/%3Cscript%3E/---/%E0%A4%A/jo'), { names: ['script', 'jo'], tidy: false }); assert.deepEqual(song('/pass/a/b/c/d/e/f/g/h/i'), { names: [...'abcdefgh'], tidy: false }); assert.deepEqual(song('/pass/www.example.com').names, ['someone']);
  for (const names of [['alex'], ['mom & dad', "o'connor", '美咲'], [...'abcdefgh']]) assert.deepEqual(song(passPath(names)).names, names);
  assert.deepEqual([[], ['alex'], ['alex', 'sam'], ['alex', 'sam', 'jo'], ['alex', 'sam', 'jo', 'kit', 'robin'], [...'abcdefgh']].map(passTitle), ['pass it on', 'alex passed you a song', 'alex and sam passed you a song', 'alex, sam and jo passed you a song', 'alex, sam and 3 others passed you a song', 'a song by a, b and 6 others']);
  const start = passPage(song('/pass/')), three = passPage(song('/pass/alex/sam/juniper')), done = passPage(song(`/pass/${[...'abcdefgh'].join('/')}`)); assert.doesNotMatch(start, /noindex/); assert.match(start, /data-mode="make"/); assert.match(three, /noindex/); assert.match(three, /data-mode="open"/); assert.match(three, /og\/pass\/alex\/sam\/juniper\.png"/); assert.match(done, /finished it/);
  for (const html of [start, three, done]) { assert.doesNotMatch(html.replace(/<script type[\s\S]*?<\/script>/g, ''), /undefined|null|NaN/); for (const id of ['play', 'make', 'first', 'told', 'join', 'mine', 'which', 'again', 'on', 'sent', 'anew', 'crowd', 'mute', 'stage', 'spells', 'wx', 'noun', 'noun2', 'glow', 'glow2', 'glStage', 'fxStage', 'cards', 'pass', 'said-it']) assert.equal(html.split(`id="${id}"`).length, 2, id); }
  assert.doesNotMatch(passPage(song('/pass/%22%3E%3Cimg%20src=x%3E')), /"><img/); assert.match(passSvg(song('/pass/alex/sam')), />alex<.*>sam<.*>you\?</); assert.doesNotMatch(passSvg(song(`/pass/${[...'abcdefgh'].join('/')}`)), /you\?|NaN|undefined/); assert.doesNotMatch(passSvg(song('/pass/%E7%BE%8E%E5%92%B2')), /美咲/);
});
test('a finger can reach the name box and the links after the film, not only the buttons', async () => {
  const css = await read('public/weightless/film.css'); assert.match(css, /main\{position:fixed;inset:0;pointer-events:none\}/); assert.match(css, /\[data-mode=after\] \.after :is\(button,input,a\)\{pointer-events:auto\}/, 'the film lets touches through to the music, so anything you can tap has to ask for them back');
});
test('everybody on it is somebody different, and the page and the film agree who', async () => {
  const film = await read('public/weightless/film.js'), theirs = new Function(`${/function seats\(names, size, skip = -1\) \{.+\}/.exec(film)[0]} return seats;`)(); assert.equal(new Set(POOL).size, POOL.length);
  for (const names of [['alex'], ['sam', 'sam', 'sam'], ['alex', 'sam', 'juniper', 'mom & dad', 'jo', 'bartholomew', 'taylor', 'robin'], ['zoë', '美咲', 'محمد'], Array(FULL).fill('jo')]) { const at = seats(names); assert.deepEqual(theirs(names, POOL.length), at); assert.equal(new Set(at).size, names.length); assert.ok(at.every((i) => i >= 0 && i < POOL.length)); }
  assert.deepEqual(seats(['sam', 'alex']).slice(0, 1), seats(['sam']), 'nobody changes when somebody joins'); const who = JSON.parse(/id="pass">(.*?)<\/script>/s.exec(passPage({ names: [] }))[1]); assert.equal(who.cast.length, POOL.length); assert.equal(who.full, FULL);
  who.cast.forEach((cast, i) => { assert.equal(cast.length, 4); assert.match(who.who[i], /^[a-z]/, POOL[i]); for (const p of cast.map((k) => who.parts[k])) for (let k = 14; k < p.length; k += 4) { const c = parseInt(p.slice(k, k + 2), 16); assert.ok(!c || who.colors[c], `${POOL[i]}: a color is missing`); } });
});
test('each name sings alone, then they all do, and it only comes home at eight', async () => {
  const eight = ['alex', 'sam', 'juniper', 'mom & dad', 'jo', 'w'.repeat(24), '美咲', "o'connor"];
  for (let n = 1; n <= FULL; n++) {
    const names = eight.slice(0, n), f = await filmParts('night', undefined, names), score = f.compose(''), sung = score.filter((e) => e.i >= 0 && e.p >= 0); assert.equal(f.ACTS.length, n + 1); assert.equal(f.SUN, n); assert.ok(f.CARD > 12 && f.CARD < 41, `${n}: ${f.CARD}`);
    names.forEach((_, p) => { assert.deepEqual([...new Set(sung.filter((e) => e.a === p).map((e) => e.p))], [p], `${n}: name ${p + 1} has a room alone`); assert.ok(sung.some((e) => e.a === n && e.p === p), `${n}: name ${p + 1} sings at the end`); });
    const lit = sung.filter((e) => e.a === n).map((e) => e.i); assert.deepEqual([...lit].sort((a, b) => a - b), lit.map((_, i) => i), `${n}: every letter lights once`); assert.deepEqual(score.filter((e) => e.v === 'bell' && !e.soft && e.a === n).slice(-2).map((e) => e.m - 72), n < FULL ? [7, 14] : [14, 12], `${n}: ${n < FULL ? 'it wants another name' : 'it comes home'}`);
    for (const e of score) { assert.ok(Number.isFinite(e.t) && e.t >= 0 && e.t < f.CARD, `${n}: ${e.t}`); if (e.k === 'n') assert.ok(e.m >= 24 && e.m <= 100 && e.vel > 0 && e.vel < 1 && Math.abs(e.pan) <= 1, `${n}: ${JSON.stringify(e)}`); }
  }
});
const sign = (path) => readSign(`https://pointcast.xyz${path}`), TWELVE = ['alex', 'sam', 'jo', 'mom & dad', 'robin', 'taylor', 'w'.repeat(24), 'kit', '美咲', "o'connor", 'ada', 'noor'];
test('a card everybody signs: who it is for, who signed it and what it says are all in the link', () => {
  assert.deepEqual(sign('/sign/juniper/alex/sam?say=getwell'), { to: 'juniper', names: ['alex', 'sam'], say: 'getwell', sealed: false, tidy: true }); assert.deepEqual(sign('/sign/'), { to: '', names: [], say: 'birthday', sealed: false, tidy: true }); assert.deepEqual(sign('/og/sign/Mom_%26_Dad/jo.png?say=anniversary&sealed=1'), { to: 'mom & dad', names: ['jo'], say: 'anniversary', sealed: true, tidy: true });
  for (const say of ['cake', 'how', 'tacos', 'nope', '__proto__', '<script>', '']) assert.equal(sign(`/sign/jo/sam?say=${encodeURIComponent(say)}`).say, 'birthday', `${say} isn't something you can sign`); assert.equal(sign('/sign/jo?sealed=1').sealed, false, 'nobody has signed it, so it can not be finished');
  assert.equal(ROOM, 12); assert.deepEqual(sign(`/sign/jo/${[...'abcdefghijklmn'].join('/')}`).names, [...'abcdefghijkl']); assert.deepEqual(sign('/sign/%3Cscript%3E/---/%E0%A4%A/jo'), { to: 'script', names: ['jo'], say: 'birthday', sealed: false, tidy: false });
  for (const card of [{ to: 'juniper', names: ['alex'], say: 'birthday', sealed: false }, { to: "o'connor", names: TWELVE, say: 'thanks', sealed: true }, { to: '美咲', names: [], say: 'luck', sealed: false }]) assert.deepEqual(sign(signPath(card)), { ...card, tidy: true });
  assert.deepEqual([{ to: '' }, { to: 'juniper', names: ['alex'] }, { to: 'juniper', names: ['alex', 'sam'], sealed: true }].map(signTitle), ['a card everybody signs', 'sign juniper’s card', 'a card for juniper, from alex and sam']); for (const id of OFFER) assert.ok(id in DECK && !DECK[id].ask && !DECK[id].both, id);
});
test('the page for signing it, the one for whoever it is for, and the picture', () => {
  const start = signPage(sign('/sign/')), open = signPage(sign('/sign/juniper/alex/sam?say=getwell')), done = signPage(sign('/sign/juniper/alex/sam?say=getwell&sealed=1')), once = (html, ids) => { for (const id of ids) assert.equal(html.split(`id="${id}"`).length, 2, id); }, none = (html, ids) => { for (const id of ids) assert.ok(!html.includes(`id="${id}"`), id); };
  for (const html of [start, open, done]) { assert.doesNotMatch(html.replace(/<script type[\s\S]*?<\/script>/g, ''), /undefined|null|NaN/); once(html, ['by', 'again', 'sent', 'crowd', 'mute', 'stage', 'spells', 'wx', 'noun', 'noun2', 'glow', 'glow2', 'glStage', 'fxStage', 'cards', 'pass', 'said-it']); }
  once(start, ['make', 'who', 'from', 'told', 'join', 'mine', 'on', 'give']); none(start, ['play']); once(open, ['play', 'join', 'mine', 'which', 'on', 'give']); none(open, ['make', 'who']); once(done, ['play']); none(done, ['make', 'join', 'mine', 'on', 'give']);
  assert.doesNotMatch(start, /noindex/); assert.match(start, /rel="canonical" href="https:\/\/pointcast\.xyz\/sign\/"/); assert.match(open, /noindex/); assert.match(open, /<title>sign juniper’s card<\/title>/); assert.match(open, /og:image" content="https:\/\/pointcast\.xyz\/og\/sign\/juniper\/alex\/sam\.png\?say=getwell"/); assert.match(done, /href="\/for\/everybody\?say=thanks&amp;from=juniper"/); assert.match(done, /<title>a card for juniper, from alex and sam<\/title>/);
  assert.deepEqual(Object.keys(handed(start)).sort(), [...OFFER].sort(), 'whatever it can say, the page has'); assert.deepEqual(Object.keys(handed(open)), ['getwell']); assert.doesNotMatch(signPage(sign('/sign/%22%3E%3Cimg%20src=x%3E/%22%3E%3Cscript%3E')), /"><(img|script)/);
  const lettered = (path) => [...signSvg(sign(path)).matchAll(/<text[^>]*>([^<]*)/g)].map((m) => m[1]); assert.deepEqual(lettered('/sign/juniper/alex/sam'), ['a card for juniper', 'sign it and pass it on', 'alex', 'sam', 'you?']); assert.deepEqual(lettered('/sign/juniper/alex?sealed=1'), ['a card for juniper', 'everybody signed it', 'alex']); assert.deepEqual(lettered('/sign/%E7%BE%8E%E5%92%B2/%E7%BE%8E?sealed=1'), ['a card for you', 'everybody signed it']);
  for (let n = 0; n <= ROOM; n++) for (const sealed of [false, true]) { const svg = signSvg({ to: 'grandma and grandpa', names: TWELVE.slice(0, n), say: 'thanks', sealed }); assert.doesNotMatch(svg, /NaN|undefined|Infinity/, String(n)); for (const [, x, y] of svg.matchAll(/translate\((-?[\d.]+) (-?[\d.]+)\)"/g)) assert.ok(+x >= 0 && +x < 1200 && +y > 200 && +y < 630, `${n}: somebody stands at ${x}, ${y}`); }
});
test('everybody who signed gets a room, then they sing her name and hand the tune along', async () => {
  for (const id of ['birthday', 'getwell', 'thanks', 'newyear', 'night']) for (const n of [1, 2, 5, 6, 7, ROOM]) {
    const names = TWELVE.slice(0, n), f = await filmParts(id, undefined, names, 'juniper'), score = f.compose(''), sung = score.filter((e) => e.i >= 0 && e.p >= 0), tune = score.filter((e) => e.msg); assert.equal(f.ACTS.length, n + 1); assert.ok(f.CARD > 14 && f.CARD < 62, `${id}, ${n}: ${f.CARD.toFixed(1)} seconds`);
    names.forEach((name, p) => assert.deepEqual([...new Set(sung.filter((e) => e.a === p).map((e) => e.p))], [p], `${n}: ${name} has a room alone`)); assert.deepEqual(sung.filter((e) => e.a === n).map((e) => e.i), [...'juniper'].map((_, i) => i), 'every letter of her name lights once');
    assert.equal(new Set(score.filter((e) => e.a === n && e.p >= 0 && !e.msg && e.t < f.ACTS[n].to).map((e) => e.p)).size, Math.min(n, 6), `${n}: they sing it together`); assert.equal(new Set(tune.map((e) => e.p)).size, Math.min(n, tune.length), `${id}, ${n}: everybody has a piece of the tune`); assert.ok(Math.abs(tune.at(-1).msg - 1) < 1e-9);
    for (const e of score) { assert.ok(Number.isFinite(e.t) && e.t >= 0 && e.t < f.CARD + 1, `${id}, ${n}: ${e.t}`); if (e.k === 'n') assert.ok(e.m >= 24 && e.m <= 100 && e.vel > 0 && e.vel < 1 && Math.abs(e.pan) <= 1, `${id}, ${n}: ${JSON.stringify(e)}`); }
  }
  assert.ok(!seats(TWELVE, POOL.length, 3).includes(3), 'nobody who signs is the one the card brings'); assert.equal(new Set(seats(TWELVE, POOL.length, 3)).size, ROOM);
});
test('every one of them is also a video, and every file is what the list says', async () => {
  const total = IDS.length + PEOPLE.length * FOR_THEM.length; assert.equal(total, 157); assert.deepEqual([...clipIds()].sort(), [...IDS, ...madeOut].sort()); assert.deepEqual(Object.values(SHELVES).flatMap(([, ids]) => ids).sort(), [...IDS].sort(), 'each is on one shelf'); assert.equal(Object.keys(BYTES).length, total); assert.equal(new Set(clipIds().map((id) => clipOf(id).slug)).size, total);
  assert.deepEqual([line('birthday.mom'), clipOf('birthday.mom').page, line('cake')], ['happy birthday, mom.', '/clips/happy-birthday-mom', 'cake or pie?']); assert.match(clipPage('getwell.grandma'), /<title>get well soon, grandma · a video/); assert.match(clipPage('getwell.grandma'), /href="\/for\/grandma\?say=getwell">the long one/); assert.equal(new Set([...IDS, ...madeOut].map(slugOf)).size, IDS.length + PEOPLE.length * FOR_THEM.length);
  for (const id of clipIds()) {
    const c = clipOf(id), mp4 = await readFile(new URL(`../public${c.file}`, import.meta.url)), jpg = await readFile(new URL(`../public${c.still}`, import.meta.url)); assert.equal(mp4.length, c.bytes, `${id}: its size is on the list, and pieces are cut by it`); assert.ok(mp4.length < 3e6 && jpg.length > 9000 && jpg.length < 9e4, id); assert.match(c.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/); assert.notEqual(c.slug, 'play'); assert.equal(clipNamed(c.slug), id);
    assert.equal(mp4.toString('latin1', 4, 8), 'ftyp'); const moov = mp4.indexOf('moov'), mdat = mp4.indexOf('mdat'); assert.ok(moov > 0 && moov < mdat, `${id}: it can start before it has all arrived`);
    const html = clipPage(id); assert.ok(html.includes(`property="og:video" content="https://pointcast.xyz${c.file}"`), id); assert.ok(html.includes(`property="og:image" content="https://pointcast.xyz${c.still}"`), id); assert.match(html, /og:image:width" content="720".*og:image:height" content="900".*og:video:width" content="720".*og:video:height" content="900"/s); assert.ok(html.includes(`src="${c.play}"`) && html.includes(`/og/clips/${c.slug}.png`), id); assert.doesNotMatch(html, /undefined|NaN|noindex/);
  }
  const all = clipsPage(); assert.equal([...all.matchAll(/class="clip" href="\/clips\/([a-z0-9-]+)"/g)].filter(([, slug]) => clipNamed(slug)).length, total); assert.ok(all.includes(`${total} to text somebody`));
  for (const key of [...Object.keys(SHELVES), 'name']) { assert.ok(all.includes(`href="#k-${key}"`), key); assert.equal(all.split(`id="k-${key}"`).length, 2, key); } const found = (word) => [...all.matchAll(/<li data-find="([^"]+)"(?: data-for="[a-z]+")?><a class="clip" href="\/clips\/([a-z0-9-]+)"/g)].filter(([, words]) => words.split(' ').some((w) => w.startsWith(word))).map(([, , slug]) => slug);
  assert.deepEqual(['dentist', 'xmas', 'parking'].map((w) => found(w)[0]), ['its-only-the-dentist', 'merry-christmas', 'what-a-parking-spot']); assert.equal(found('mom').length, 7, 'six with her name on them, and her day'); assert.ok(found('birthday').length >= 10); for (const name of PEOPLE) assert.ok(all.includes(`data-name="${name}"`), name); assert.deepEqual(found('zzz'), []); assert.doesNotMatch(all, /undefined|NaN|noindex/); assert.equal(clipNamed('nope'), ''); assert.equal(clipOf('__proto__'), null);
  for (const [, href] of all.matchAll(/<a href="([^"]+)" aria-label="with/g)) assert.ok(href.startsWith('/icebreakers/') ? asked(href).say : isMakerLink(href), href); for (const [, href] of all.matchAll(/<a href="([^"]+)" aria-label="the long one/g)) assert.ok(PEOPLE.includes(at(href).name) && FOR_THEM.includes(at(href).say), href);
  const js = await read('public/weightless/clips.js'); assert.doesNotMatch(js.replace('fetch(a.href)', ''), /fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|document\.cookie|indexedDB/, 'the one thing it fetches is a video somebody asked for');
});
const isMakerLink = (href) => { const m = readMaker(`https://pointcast.xyz${href}`); return href === `/clips/for/?say=${m.say}` && !m.name; };
test('a question for nobody in particular plays in the message, and one with a name on it shows the name', () => {
  const plain = page(asked('/icebreakers/cake-or-pie')); assert.match(plain, /og:video" content="https:\/\/pointcast\.xyz\/weightless\/clips\/cake-or-pie\.mp4"/); assert.match(plain, /og:image" content="https:\/\/pointcast\.xyz\/weightless\/clips\/cake-or-pie\.jpg"/); assert.match(plain, /twitter:image" content="https:\/\/pointcast\.xyz\/og\/icebreakers\/cake-or-pie\.png"/);
  for (const html of [page(asked('/icebreakers/cake-or-pie?from=sam')), page(asked('/icebreakers/cake-or-pie?a=pie')), page(at('/for/sam?say=cake&from=alex')), page(at('/for/jo?say=getwell'))]) { assert.doesNotMatch(html, /og:video/); assert.match(html, /og:image:width" content="1200"/); }
});
test('any name can be a video, and the link is all there is to it', () => {
  const m = (path, now) => readMaker(`https://pointcast.xyz${path}`, now), xmas = new Date('2026-12-27T20:00:00Z'), june = new Date('2027-06-01T20:00:00Z');
  assert.deepEqual(m('/clips/for/juniper?say=birthday'), { name: 'juniper', say: 'birthday', typed: false, deep: false }); assert.equal(usual(xmas), 'newyear'); assert.equal(usual(new Date('2027-01-02T20:00:00Z')), 'newyear'); assert.equal(usual(june), 'birthday'); assert.equal(m('/clips/for/sam?say=nope', june).say, 'birthday');
  const typed = m('/clips/for/?to=Sam+%26+Alex&say=thanks'); assert.equal(typed.typed, true); assert.equal(makerPath(typed), '/clips/for/sam_%26_alex?say=thanks'); assert.deepEqual({ ...m(makerPath(typed)) }, { ...typed, typed: false });
  assert.equal(fileName({ name: 'josé', say: 'birthday' }), 'happy-birthday-jose.mp4'); assert.equal(fileName({ name: 'さくら', say: 'newyear' }), 'happy-new-year.mp4'); assert.equal(m('/clips/for/%3Cscript%3E').name, 'script');
  const page = makerPage(m('/clips/for/juniper?say=birthday')), empty = makerPage(m('/clips/for/', june)); assert.match(page, /data-film="\/for\/juniper\?say=birthday"/); assert.match(page, /name="robots" content="noindex"/); assert.doesNotMatch(empty, /data-film|noindex/); assert.match(empty, /value="birthday" checked/);
  for (const html of [page, empty]) { assert.doesNotMatch(html, /<script(?![^>]*src=)/); assert.match(html, /name="to" maxlength="24"/); }
  assert.ok(clipsPage().includes('/clips/for/?say=dentist')); assert.ok(isStandaloneStaticRoom('/sparkler/you/'));
});
test('a video goes through one room, and the film only changes when one is being made', async () => {
  const reel = readFilm('https://pointcast.xyz/for/juniper?say=birthday&reel'), html = page(reel), cards = JSON.parse(html.match(/id="cards">(.*?)<\/script>/s)[1]); assert.equal(cards.birthday.way.length, 1); assert.ok(DECK.birthday.way.includes(cards.birthday.way[0])); assert.ok(html.indexOf('/weightless/reel.js') < html.indexOf('/weightless/film.js') && html.includes('/weightless/reel.js'));
  const plain = page(readFilm('https://pointcast.xyz/for/juniper?say=birthday')); assert.ok(!plain.includes('reel.js')); assert.deepEqual(JSON.parse(plain.match(/id="cards">(.*?)<\/script>/s)[1]).birthday.way, DECK.birthday.way);
  const js = await readFile(new URL('../public/weightless/film.js', import.meta.url), 'utf8'), maker = await readFile(new URL('../public/weightless/reel.js', import.meta.url), 'utf8'); assert.match(js, /reel\?\.ready\(/); for (const src of [maker, await readFile(new URL('../public/weightless/maker.js', import.meta.url), 'utf8'), await readFile(new URL('../public/weightless/movie.js', import.meta.url), 'utf8'), await readFile(new URL('../public/sparkler/sparkler.js', import.meta.url), 'utf8')]) assert.doesNotMatch(src, /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|localStorage/);
});
test('new year is a week in the season, and the pages point at the clock only then', () => {
  const link = 'href="/newyear/"'; assert.ok(clipsPage(new Date('2026-12-31T20:00:00Z')).includes(link)); assert.ok(!clipsPage(new Date('2027-03-01T20:00:00Z')).includes(link)); const maker = (say) => makerPage(readMaker(`https://pointcast.xyz/clips/for/sam?say=${say}`)); assert.ok(maker('newyear').includes(link)); assert.ok(!maker('birthday').includes(link));
});
