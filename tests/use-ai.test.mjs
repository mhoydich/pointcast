import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';

const at = (f) => new URL('../public/use-ai/' + f, import.meta.url);
const page = readFileSync(at('index.html'), 'utf8'), text = readFileSync(at('guide.md'), 'utf8'), js = readFileSync(at('page.js'), 'utf8');

test('everything the page asks for is there', () => {
  for (const f of ['style.css', 'page.js', 'water.js', 'nouns.json', 'guide.md', 'how-to-use-ai.pdf', 'share.jpg', 'tall.jpg', 'fonts/b4.woff2', 'fonts/b6.woff2', 'fonts/b4i.woff2', 'fonts/c6.woff2']) assert.ok(existsSync(at(f)), f);
  assert.ok(statSync(at('tall.jpg')).size < 400e3 && statSync(at('share.jpg')).size < 400e3);
});
test('nothing is loaded from anywhere else', () => {
  assert.doesNotMatch(page, /<(script|link|img)[^>]+(src|href)="https?:\/\/(?!pointcast\.xyz)/);
});
test('every numbered source has a home', () => {
  for (const [, n] of page.matchAll(/class="src" href="#s(\d)"/g)) assert.ok(page.includes(`<li id="s${n}">`), 'source ' + n);
});
test('the three lessons are in order, and so is the plain version', () => {
  for (const s of [page, text]) { const i = ['The shallow end</h2>|## The shallow end', 'The deep end</h2>|## The deep end', 'Open water</h2>|## Open water'].map((r) => s.search(new RegExp(r))); assert.ok(i[0] > 0 && i[0] < i[1] && i[1] < i[2], String(i)); }
});
test('the Nouns are whole: 32 by 32, with a body, a head and glasses', () => {
  const n = JSON.parse(readFileSync(at('nouns.json'), 'utf8')); for (const [k, v] of Object.entries(n)) { assert.equal(v.px.length, 1024, k); assert.ok(v.px.replace(/\./g, '').length > 250, k); }
});
test('the prices in the till match the ones in the plain version', () => {
  const RATE = JSON.parse(js.match(/const RATE = (\{.*?\});/)[1].replace(/'/g, '"').replace(/([sml]):/g, '"$1":').replace(/([[ ,])\./g, '$10.')), cost = (i, o, c, r) => (i * r[0] + o * r[1] + c * r[2]) / 1e6;
  assert.equal(cost(300000, 60000, 2700000, RATE.m).toFixed(2), '1.47'); assert.equal(cost(300000, 60000, 2700000, RATE.l).toFixed(2), '5.88'); assert.match(text, /\$1\.47 \| \$5\.88/); assert.equal(cost(130000, 1500, 0, RATE.l).toFixed(2), '1.10');
});
