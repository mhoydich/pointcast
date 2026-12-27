import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import test from 'node:test';

const read = (p) => readFile(new URL(`../${p}`, import.meta.url), 'utf8');

test('every little painted film has an address of its own, and what it points at is there', async () => {
  const { FILMS, NAMES } = await import('../functions/_lib/for-film/film-list.mjs'), { filmAt, filmPage, filmPaths, pathOf } = await import('../functions/_lib/for-film/film-page.mjs');
  const list = JSON.parse(await read('public/films/list.json')); assert.deepEqual(list.map((f) => f.slice(0, 6)), FILMS.map((f) => f.slice(0, 6)), 'the wall, the list and the pages agree');
  const wall = await read('public/films/index.html'), pared = await read('public/es/films/index.html');
  for (const [id, en, does, es, , tall, langs] of FILMS) {
    assert.ok(wall.includes(`href="/films/${id}" data-id="${id}"`), id); assert.ok(pared.includes(`href="/films/${id}-es" data-id="${id}"`), id);
    for (const lang of langs) {
      const file = await stat(new URL(`../public/films/${id}-${lang}.mp4`, import.meta.url)); assert.ok(file.size > 200_000 && file.size < 2_097_152, `${id}-${lang} is ${file.size}`); // one of the browsers it's tried in won't play a bigger one from memory
      if (lang === 'all') continue; await stat(new URL(`../public/films/${id}-${lang}.webp`, import.meta.url)); assert.ok(NAMES[lang], lang);
      const html = filmPage(pathOf(id, lang).slice(7)); assert.ok(html.includes(`og:video" content="https://pointcast.xyz/films/${id}-${lang}.mp4"`), `${id}-${lang}`); assert.ok(html.includes(`og:image" content="https://pointcast.xyz/films/${id}-${lang}.webp"`)); assert.ok(html.includes(`<link rel="canonical" href="https://pointcast.xyz${pathOf(id, lang)}">`));
      assert.match(html, lang === 'es' ? /<html lang="es">/ : /<html lang="en">/); assert.ok(html.includes(`<h1>${lang === 'es' ? es : en}</h1>`), `${id}-${lang}`); assert.equal((html.match(/<li><a href="\/films\//g) || []).length, 6);
    }
  }
  assert.equal(filmAt('happy-new-year-zh-hans').lang, 'zh-hans'); assert.equal(filmAt('birthday').lang, 'en'); assert.equal(filmAt('birthday-ja'), null); assert.equal(filmAt('happy-new-year-all'), null); assert.equal(filmPage('%3Cscript%3E'), null); assert.equal(new Set(filmPaths()).size, filmPaths().length);
  assert.doesNotMatch(filmPage('birthday'), /sendBeacon|localStorage|sessionStorage|document\.cookie|indexedDB/); assert.match(await read('functions/films/[id].ts'), /slug\.includes\('\.'\)\) return next\(\)/);
});
