// pointcast.xyz/offduty/: thirty-two paintings in two rooms, a page for each, and what somebody writes on the back stays in the link
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import test from 'node:test';
import { PAINTINGS, WORDS } from '../scripts/offduty/paintings.mjs';

const at = (p) => new URL(`../public/${p}`, import.meta.url), read = (p) => readFile(at(p), 'utf8'), size = async (p) => (await stat(at(p))).size;
const html = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

test('thirty-two of them, each with a page in English and one in Spanish that say what the painting is', async () => {
  assert.equal(PAINTINGS.length, 32); assert.equal(new Set(PAINTINGS.map((p) => p.id)).size, 32);
  for (const [l, root] of [['en', ''], ['es', 'es/']]) {
    assert.equal(new Set(PAINTINGS.map((p) => p.line[l])).size, 32, 'no two have the same thing to say');
    const wall = await read(`${root}offduty/index.html`); assert.equal(wall.match(/<li[ >]/g).length, 32);
    for (const p of PAINTINGS) {
      for (const t of [p.name[l], p.place[l], p.line[l], p.alt[l]]) assert.ok(t.trim(), `${p.id} ${l}`); assert.ok(p.line[l].length <= 76, `${p.id}: ${p.line[l]}`); assert.ok(p.alt[l].length <= 420, p.id);
      assert.ok(wall.includes(`href="/${root}offduty/${p.id}/"`)); assert.ok(wall.includes(html(p.line[l])), p.id);
      const page = await read(`${root}offduty/${p.id}/index.html`); assert.match(page, new RegExp(`<html lang="${WORDS[l].lang}">`)); assert.ok(page.includes(`data-name="${p.id}"`)); assert.ok(page.includes(`alt="${html(p.alt[l])}"`)); assert.ok(page.includes(`<h1>${html(p.name[l])}</h1>`));
      assert.ok(page.includes(`hreflang="${l === 'en' ? 'es' : 'en'}"`)); assert.ok(page.indexOf('/hi/gift.js') < page.indexOf('/offduty/offduty.js')); assert.ok(page.includes(`og:image" content="https://pointcast.xyz/offduty/${p.id}/card.jpg"`));
      const words = JSON.parse(page.match(/<script type="application\/json" id="words">([\s\S]*?)<\/script>/)[1]); assert.equal(words.name, p.name[l]); assert.equal(words.sound.ticks.length, p.sound.ticks.length);
      if (p.job) assert.ok(await size(`${page.match(/id="job"><a href="\/([^"]+)"/)[1]}index.html`) > 500, `${p.id} has work to go back to`);
    }
  }
});
test('the pictures are there, and light enough for a phone', async () => {
  for (const { id } of PAINTINGS) { assert.ok(await size(`offduty/pic/${id}.jpg`) > 6e4, id); assert.ok(await size(`offduty/pic/${id}.jpg`) < 4.5e5, id); assert.ok(await size(`offduty/pic/${id}-s.jpg`) < 1.6e5, id); assert.ok(await size(`offduty/${id}/card.jpg`) < 2e5, id); }
  assert.ok(await size('offduty/card.jpg') < 2e5); assert.ok(await size('offduty/pic/snail-parts.png') < 2e5);
});
test('nothing written on the back leaves the phone except in the link', async () => {
  const js = await read('offduty/offduty.js'); for (const no of ['fetch(', 'XMLHttpRequest', 'sendBeacon', 'localStorage', 'sessionStorage', 'getUserMedia', 'geolocation']) assert.ok(!js.includes(no), no);
  assert.ok(!/https?:\/\/(?!pointcast\.xyz)/.test(js.replaceAll('http://www.w3.org', '')), 'nobody else is asked for anything');
});
