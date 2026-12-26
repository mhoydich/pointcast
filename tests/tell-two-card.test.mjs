import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { STOPS, cardSvg, clean, keyOf, pageHtml, parse, picks, shown, stopFor, traitsFor, words } from '../public/two/core.mjs';

const read = (p) => readFile(new URL(`../${p}`, import.meta.url), 'utf8');
const art = JSON.parse(await read('public/nouns-money/workshop/assets/image-data.json'));
const KEY = '2.mike.ann_nnng.fafo_lab.drum';

test('a name gets the Noun officenoun.xyz/two gives it', async () => {
  // The same four examples as officenoun's own test/two.test.mjs.
  const want = { mike: [5, 141, 101, 21], cupseyy: [10, 87, 20, 6], officenoun: [15, 108, 44, 13], ana: [25, 17, 181, 16] };
  const kinds = [art.images.bodies, art.images.accessories, art.images.heads, art.images.glasses];
  for (const [name, parts] of Object.entries(want)) {
    assert.deepEqual(picks(createHash('sha256').update(name).digest().readUInt32BE(0), kinds.map((k) => k.length)), parts, name);
    assert.deepEqual((await traitsFor(art, `@${name.toUpperCase()}`)).map((x, i) => kinds[i].indexOf(x)), parts, name);
  }
});
test('nobody is drawn as the dotted outline', async () => {
  for (let i = 0; i < 1500; i += 1) assert.notEqual((await traitsFor(art, `person ${i}`))[2].filename, 'head-void');
});
test('a key survives the round trip, odd names included', () => {
  for (const k of [KEY, '12..a%2Eb.Dr%2E%20Chris%20O%27Neil.note', '3.%E6%A0%97%E6%A9%8B.ann.bob.gong']) assert.equal(keyOf(parse(k)), k);
  assert.equal(parse('2.mike.ann.bob.nonsense').stop[0], 'network');
  assert.equal(parse('2.mike.ann.bob.map').stop[0], 'network'); // what the page called it for its first half hour
});
test('anything that is not three people and a round is turned away', () => {
  for (const k of ['', '2', '2.mike', '2.mike.ann', 'x.mike.ann.bob.drum', '0.mike.ann.bob', '2.mike.%E0%A4%A.bob', '2.mike.%3C%3E.bob', '999.a.b.c']) assert.equal(parse(k), null, k);
  assert.equal(pageHtml('2.mike.ann'), null);
});
test('names cannot carry markup into the page or the picture', async () => {
  const bad = `2.${['"><script>alert(1)</script>', "a' onload='x", '<svg onload=1>'].map((x) => encodeURIComponent(x).replace(/\./g, '%2E')).join('.')}.drum`;
  const html = pageHtml(bad), svg = await cardSvg(art, parse(bad));
  assert.equal((html.match(/<script>/g) ?? []).length, 1); assert.doesNotMatch(html, /onload=|alert\(1\)/); assert.doesNotMatch(svg, /<script|onload=/);
  assert.equal(shown('\u202Ehi\u200b'), 'hi'); assert.ok(clean('x'.repeat(90)).length <= 24);
});
test('the page names both people, points at its own picture, and hands over to officenoun.xyz', () => {
  const html = pageHtml(KEY);
  assert.match(html, /<title>mike told ann_nnng and fafo_lab<\/title>/); assert.match(html, /og:image" content="https:\/\/pointcast\.xyz\/og\/two\.png\?k=2\.mike\.ann_nnng\.fafo_lab\.drum"/);
  assert.match(html, /href="https:\/\/officenoun\.xyz\/two\/#2\.mike\.ann_nnng\.fafo_lab\.drum"/); assert.match(html, /summary_large_image/);
});
test('every stop fits the picture in two lines, and none of it is about a coin', async () => {
  for (const s of STOPS) {
    const svg = await cardSvg(art, { round: 2, from: 'x'.repeat(24), name: 'a'.repeat(15), other: 'b'.repeat(15), stop: s });
    assert.ok((svg.match(/fill="#13204d" text-anchor="start"/g) ?? []).length <= 2, s[0]); assert.doesNotMatch(s.join(' '), /\$|\b(coin|token|price|buy it|profit)\b/i);
  }
  assert.equal(stopFor('constructor'), null);
});
test('nothing is written in the bottom left corner, where X puts the title', async () => {
  const svg = await cardSvg(art, parse(KEY));
  for (const [, x, y] of svg.matchAll(/<text x="([\d.]+)" y="([\d.]+)"/g)) assert.ok(!(Number(x) < 560 && Number(y) > 500), `${x},${y}`);
  assert.match(svg, />mike:<\/text>/);
});
test('a link never ends in something Pages would treat as a static file', async () => {
  const skip = JSON.parse(await read('public/_routes.json')).exclude.filter((x) => x.startsWith('/*.')).map((x) => x.slice(3));
  for (const [k] of STOPS) assert.ok(!skip.includes(k), k);
});
test('the middleware leaves these links alone, so names are not logged as visits', async () => {
  assert.match(await read('functions/_middleware.ts'), /startsWith\('\/two\/'\)\) return next\(\)/);
});
test('words read like a sentence even when nobody signed it', () => {
  assert.equal(words(parse('2..ann.bob.dice')).title, 'somebody told ann and bob');
});
