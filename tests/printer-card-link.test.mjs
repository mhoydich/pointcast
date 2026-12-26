import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import test from 'node:test';
import { STOCKS, keyOf, make } from '../public/printer/cards.mjs';
import { PLAIN, cardFor, latin, pageHtml, pictureSvg, typeFor } from '../public/printer/link.mjs';

const read = (p) => readFile(new URL(`../${p}`, import.meta.url), 'utf8');
const art = JSON.parse(await read('public/nouns-money/workshop/assets/image-data.json'));
const KEY = 'Christina%20S%2E.-.-.1';

test('a key comes back as the same card', () => {
  const c = cardFor(KEY);
  assert.equal(c.name, 'Christina S.'); assert.equal(c.stock, 'lobby'); assert.equal(keyOf(c), KEY); assert.match(c.line, /^ext\. \d+$/);
  for (const bad of ['', 'ana', 'ana.-.-', 'ana.-.-.x', '%E2%80%8B.-.-.1', '-.-.-.1']) assert.equal(cardFor(bad), null, bad);
});
test('the page points at the card\'s own picture and hands over to officenoun.xyz', () => {
  const html = pageHtml(KEY);
  assert.match(html, /<title>Christina S\.&#39;s card<\/title>/); assert.match(html, /og:image" content="https:\/\/pointcast\.xyz\/og\/printer\.png\?k=Christina%2520S%252E\.-\.-\.1"/);
  assert.match(html, /href="https:\/\/officenoun\.xyz\/printer\/#Christina%20S%2E\.-\.-\.1"/); assert.match(html, /summary_large_image/); assert.equal(pageHtml('nope'), null);
});
test('names cannot carry markup into the page or the picture', async () => {
  const bad = `${encodeURIComponent('"><script>alert(1)</script>').replace(/\./g, '%2E')}.${encodeURIComponent("' onload='x")}.-.2`, html = pageHtml(bad), svg = await pictureSvg(art, cardFor(bad));
  assert.equal((html.match(/<script>/g) ?? []).length, 1); assert.doesNotMatch(html, /' onload=|"><script/); assert.doesNotMatch(svg, /<script|onload="/);
  assert.equal(cardFor(`${encodeURIComponent('\u202Eana\u200b')}.-.-.0`).name, 'ana');
});
test('every stock draws, and every typeface it asks for is there', async () => {
  for (const [id] of STOCKS) {
    const svg = await pictureSvg(art, make({ name: 'Ana', stock: id })), type = typeFor(svg);
    assert.match(svg, /^<svg [^>]+><defs>.+<\/svg>$/s); assert.doesNotMatch(svg, /NaN|undefined/); assert.ok(type.length > 0, id);
    const used = new Set([...svg.matchAll(/font-family="([^"]+)"/g)].map((m) => m[1])); assert.ok(type.length >= used.size, id);
    for (const p of type) await access(new URL(`../public${p}`, import.meta.url));
  }
});
test('the card stops above the corner where X puts the title', async () => {
  const [, y, k] = (await pictureSvg(art, make({ name: 'Ana' }))).match(/translate\([\d.]+ ([\d.]+)\) scale\(([\d.]+)\)/); assert.ok(Number(y) + 600 * Number(k) < 562);
});
test('a name in another script gets the picture of all nine, not boxes', () => {
  const c = make({ name: '中村 ひかり' }); assert.equal(latin(c), false); assert.ok(pageHtml(keyOf(c)).includes(`og:image" content="${PLAIN}"`)); assert.equal(latin(make({ name: 'Zoë Müller' })), true);
});
test('a link never looks like a static file, and names are not logged as visits', async () => {
  const skip = JSON.parse(await read('public/_routes.json')).exclude;
  for (const [id] of STOCKS) assert.match(keyOf(make({ name: 'a.js', stock: id })), /\.\d$/); for (const x of ['/*.ttf', '/*.mjs']) assert.ok(skip.includes(x), x);
  assert.match(await read('functions/_middleware.ts'), /startsWith\('\/printer\/'\)\) return next\(\)/);
});
test('no coin on it', async () => { assert.doesNotMatch(await read('public/printer/cards.mjs') + await read('public/printer/link.mjs'), /\$OFFICENOUN|memecoin|pump\.fun/i); });
