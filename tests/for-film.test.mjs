import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { FRIEND, NAME_MAX, SAYS, cardSvg, castOf, cleanName, isDuet, page, readFilm, slug, stillFor } from '../functions/_lib/for-film/film.mjs';
import { isStandaloneStaticRoom } from '../src/lib/standalone-static-rooms.mjs';

const read = (p) => readFile(new URL(`../${p}`, import.meta.url), 'utf8');
const at = (path) => readFilm(`https://pointcast.xyz${path}`);

test('the link is the whole film', () => {
  assert.deepEqual(at('/for/juniper?say=christmas&from=alex'), { name: 'juniper', from: 'alex', say: 'christmas', deep: false });
  assert.equal(at('/for/mom_%26_dad').name, 'mom & dad');
  assert.equal(at('/for/JOS%C3%89').name, 'josé');
  assert.equal(at('/og/for/mom_%26_dad.png?from=Sam').name, 'mom & dad');
  assert.equal(at('/og/for/mom_%26_dad.png?from=Sam').from, 'sam');
  assert.equal(at('/for').name, ''); assert.equal(at('/for/').name, '');
  assert.equal(at('/for/a/b').deep, true);
  for (const name of ['juniper', 'mom & dad', "o'connor", 'zoë', '美咲', 'محمد', 'st. john-smith']) assert.equal(at(`/for/${slug(name)}`).name, name);
});
test('only names get through', () => {
  assert.equal(at('/for/%3Cscript%3Ealert(1)%3C%2Fscript%3E').name, 'scriptalert1script');
  assert.equal(at('/for/%E0%A4%A').name, '', 'a broken escape is no name at all');
  assert.equal(at('/for/%F0%9F%8E%84').name, '', 'an emoji alone has no letters to sing');
  assert.equal(at('/for/---').name, '');
  assert.equal(at('/for/jo?say=anything+else').say, 'night');
  assert.ok([...at(`/for/${'w'.repeat(90)}`).name].length <= NAME_MAX);
  assert.equal(at(`/for/${encodeURIComponent('retard')}`).name, 'someone');
  assert.equal(at(`/for/jo?from=${encodeURIComponent('retard')}`).from, '');
  assert.equal(at('/for/www.example.com').name, 'someone');
});
test('the film cleans names exactly as the page does, and knows the same endings', async () => {
  const film = await read('public/weightless/film.js');
  const line = /const cleanName = \(raw\) => .+;/.exec(film)[0], max = Number(/const NAME_MAX = (\d+);/.exec(film)[1]);
  const theirs = new Function('NAME_MAX', `${line} return cleanName;`)(max);
  for (const raw of ['Juniper', '  Mom  &  Dad ', 'JOSÉ', 'a\u0301\u0301\u0301\u0301b', 'ﬁn', '<b>jo</b>', "O’Connor", 'x'.repeat(60), '𠮷'.repeat(40), '', null]) assert.equal(theirs(raw), cleanName(raw), String(raw));
  for (const say of SAYS) assert.match(film, new RegExp(`\\b${say}: '`));
  assert.doesNotMatch(film, /__test|__film|__preview/);
  assert.doesNotMatch(film, /fetch\(|XMLHttpRequest|sendBeacon|localStorage|document\.cookie|indexedDB/, 'the page says nobody keeps a list');
});
test('two to four names sing, each with a tune of its own', async () => {
  const film = await read('public/weightless/film.js');
  const theirs = new Function(`${/const castOf = \(name\) => .+;/.exec(film)[0]} return castOf;`)();
  for (const [name, cast] of [['mom & dad', ['mom', 'dad']], ['jo + sam', ['jo', 'sam']], ['mom and dad', ['mom', 'dad']], ['a&b&c', ['a', 'b', 'c']], ['sandy', ['sandy']], ['anders', ['anders']], ['& jo', ['& jo']], ['a&b&c&d&e', ['a&b&c&d&e']], ['', ['']]]) { assert.deepEqual(castOf(name), cast, name); assert.deepEqual(theirs(name), cast, `film.js: ${name}`); }
  // run the music itself, with plain chords standing in for the rooms
  const at = film.indexOf('/* ---- letters to notes'), music = film.slice(at, film.indexOf('/* ---- layers ---- */', at));
  const ROOMS = ['crickets', 'bells', 'campfire', 'bowls', 'office-noun', 'sunbreak'].map((id) => ({ id, voice: id, chords: Array(4).fill([48, 55, 60, 64]) }));
  const { compose, singers, ACTS, END } = new Function('ROOMS', 'B', `${music} return { compose, singers, ACTS, END };`)(ROOMS, 60 / 66);
  const beat = (e) => (e.t - ACTS[e.a].from) / (60 / 66);
  for (const name of ['jo', 'mom & dad', 'grandma and grandpa', 'a & b & c', 'a+b+c+d', 'zoë & 美咲', 'w'.repeat(24), "st. john-smith & o'connor"]) {
    const score = compose(name), sung = score.filter((e) => e.p !== undefined), cast = singers(name), letters = cast.reduce((n, T) => n + T.notes.length, 0);
    for (const e of score) { assert.ok(Number.isFinite(e.t) && e.t >= 0 && e.t < END + 1, `${name}: a note at ${e.t}`); if (e.k === 'n') assert.ok(e.m >= 36 && e.m <= 96 && e.vel > 0 && e.vel < 1 && Math.abs(e.pan) <= 1, `${name}: ${JSON.stringify(e)}`); }
    assert.equal(new Set(sung.filter((e) => e.a === 5 && e.i >= 0).map((e) => e.i)).size, letters, `${name}: every letter is lit at the end`);
    cast.forEach((_, p) => { assert.ok(sung.some((e) => e.p === p && e.a === 5), `${name}: name ${p + 1} sings at sunrise`); if (cast.length > 1) assert.deepEqual([...new Set(sung.filter((e) => e.a === p).map((e) => e.p))], [p], `${name}: name ${p + 1} has a room alone`); });
    for (const e of sung) assert.ok(beat(e) > .999 && beat(e) < ACTS[e.a].beats + .3, `${name}: sung inside its room`);
  }
});
test('the ending picks who floats beside him', async () => {
  const film = await read('public/weightless/film.js'), friends = /const FRIENDS = \{([\s\S]*?)\n    \};/.exec(film)[1];
  assert.deepEqual([...friends.matchAll(/^      (\w+): nounFrom/gm)].map((m) => m[1]), SAYS); assert.deepEqual(Object.keys(FRIEND), SAYS);
  for (const say of SAYS) { assert.equal(stillFor({ name: 'mom & dad', say }), `/weightless/card-${say}.jpg`); assert.ok((await readFile(new URL(`../public/weightless/card-${say}.jpg`, import.meta.url))).length > 9000); }
  assert.equal(stillFor({ name: 'jo', say: 'christmas' }), '/weightless/card.jpg'); assert.equal(isDuet(''), false);
  assert.match(page(at('/for/mom_%26_dad?say=christmas')), /og\/for\/mom_%26_dad\.png\?say=christmas"/); assert.match(page(at('/for/mom_%26_dad?say=christmas')), /beside a snowman/);
  assert.match(page(at('/for/jo?say=christmas')), /og\/for\/jo\.png"/);
});
test('a named page stays out of search, and the maker does not', () => {
  const named = page(at('/for/juniper?say=christmas&from=alex')), maker = page(at('/for/'));
  assert.match(named, /name="robots" content="noindex"/); assert.doesNotMatch(maker, /noindex/);
  assert.match(named, /<title>a small film for juniper<\/title>/); assert.match(maker, /<title>a small film for someone<\/title>/);
  assert.match(named, /data-mode="open" data-for="juniper" data-by="alex" data-say="christmas"/); assert.match(maker, /data-mode="make" data-for="" data-by="" data-say="night"/);
  assert.match(named, /og:image" content="https:\/\/pointcast\.xyz\/og\/for\/juniper\.png\?from=alex"/);
  assert.match(page(at("/for/o'connor")), /data-for="o&#39;connor"/);
  for (const html of [named, maker]) { assert.doesNotMatch(html, /undefined|null|NaN/); for (const id of ['play', 'who', 'make', 'send', 'send-now', 'again', 'another', 'mute', 'stage', 'noun', 'noun2', 'glow', 'glow2', 'glStage', 'fxStage']) assert.equal(html.split(`id="${id}"`).length, 2, id); }
});
test('the picture is lettered with the name, or says you when it has no letters for it', () => {
  assert.match(cardSvg(at('/for/zo%C3%AB?from=alex')), />zoë<.*>from alex</);
  assert.match(cardSvg(at('/for/%E7%BE%8E%E5%92%B2')), />you</);
  assert.match(cardSvg(at('/for/')), />someone</);
  assert.match(cardSvg(at('/for/mom_%26_dad')), />mom &amp; dad</);
  for (const path of ['/for/jo', '/for/grandma_%26_grandpa?from=sam', `/for/${'w'.repeat(24)}`]) assert.doesNotMatch(cardSvg(at(path)), /NaN|undefined|Infinity/);
});
test('it is listed, and carries no wallet script', async () => {
  assert.equal(isStandaloneStaticRoom('/for/juniper'), true); assert.equal(isStandaloneStaticRoom('/for'), true); assert.equal(isStandaloneStaticRoom('/for-agents'), false); assert.equal(isStandaloneStaticRoom('/forecast'), false);
  assert.match(await read('src/pages/sitemap-discovery.xml.ts'), /pointcast\.xyz\/for\/'/); assert.match(await read('public/llms.txt'), /pointcast\.xyz\/for\/\)/); assert.match(await read('src/pages/index.astro'), /path: '\/for\/'/);
});
