// pointcast.xyz/say/: forty-eight moments and what to send. The words are the page, so this reads the pages.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { build, SLOT } from '../scripts/say/build.mjs';
import { ALSO, GROUPS } from '../scripts/say/pages.mjs';

const root = new URL('../', import.meta.url), read = (p) => readFileSync(new URL(p, root), 'utf8'), has = (p) => existsSync(new URL(p, root));
const { out, text, order } = build();

test('the pages in public are the ones the words make', () => {
  for (const [p, s] of Object.entries(out)) assert.equal(read(p), s, `${p}: run node scripts/say/build.mjs`);
});

test('every moment has enough to choose from, in both languages', () => {
  assert.equal(order.length, new Set(order).size);
  for (const lang of ['en', 'es']) for (const slug of order) {
    const p = text[lang][slug], lines = p.parts.flatMap((x) => x.lines);
    assert.ok(lines.length >= 7, `${lang} ${slug} has ${lines.length}`);
    assert.equal(new Set(lines).size, lines.length, `${lang} ${slug} says something twice`);
    assert.ok(p.title && p.first && p.not.length && p.find.length >= 4 && p.send.length === 3, `${lang} ${slug}`);
    for (const l of lines) {
      assert.ok(l.length <= 160, `${lang} ${slug}: too long for a text: ${l}`);
      assert.equal(l.split('[').length, l.split(']').length, l);
      assert.doesNotMatch(l, lang === 'en' ? /\[(nombre|tu nombre)\]/ : /\[(name|your name)\]/, l);
    }
    assert.equal(!!p.help, ['low', 'not-okay'].includes(slug), `${lang} ${slug}`);
  }
});

test('nothing in the Spanish guesses who anybody is', () => {
  // the words that would have to pick a gender for whoever is sending or getting it
  const guess = /\b(estoy|estás|quedarme|quedarte|sentirte|sentirme) (muy |tan |bien )?(solo|sola|list[oa]|cansad[oa]|preocupad[oa]|content[oa]|orgullos[oa]|segur[oa]|agotad[oa])\b|\b(querid[oa]|amigo mío|amiga mía|bienvenid[oa])\b/i;
  for (const slug of order) for (const l of text.es[slug].parts.flatMap((x) => x.lines)) assert.doesNotMatch(l, guess, `${slug}: ${l}`);
});

test('the numbers are there where somebody may need them', () => {
  for (const [dir, words] of [['public/say/', ['call 988', 'text 988', '911']], ['public/es/say/', ['llama al 988', 'AYUDA', '911']]]) for (const slug of ['low', 'not-okay']) {
    const page = out[`${dir}${slug}/index.html`], lines = page.indexOf('<ul class="lines">', page.indexOf('</section>'));
    for (const w of [...words, 'href="tel:988"', 'href="sms:988', 'https://findahelpline.com']) assert.ok(page.includes(w), `${dir}${slug} has no ${w}`);
    assert.ok(page.indexOf('tel:988') < lines, `${dir}${slug}: the numbers come before the lines`);
  }
  for (const p of ['public/say/index.html', 'public/es/say/index.html']) for (const id of ['calls', 'aid', 'gone', 'danger']) assert.ok(out[p].includes(`<template id="${id}">`), `${p} can't show the notice`);
});

test('nothing typed is sent or kept', () => {
  const js = read('public/say/say.js');
  for (const bad of ['fetch(', 'XMLHttpRequest', 'sendBeacon', 'WebSocket', 'localStorage', 'sessionStorage', 'indexedDB', 'document.cookie', 'geolocation', 'getUserMedia', 'location.hash', 'history.']) assert.ok(!js.includes(bad), `say.js has ${bad}`);
  for (const [p, s] of Object.entries(out)) if (p.endsWith('.html')) assert.match(s, /nothing you type here is sent or kept\.|nada de lo que escribas aquí se envía ni se guarda\./, p);
});

test('every link and picture on the pages is there', () => {
  for (const [p, s] of Object.entries(out)) if (p.endsWith('.html')) {
    for (const [, path] of s.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) if (!['/', '/favicon.svg'].includes(path)) assert.ok(has(`public${path}${path.endsWith('/') ? 'index.html' : ''}`) || has(`functions${path}`), `${p} points at ${path}`);
    const card = p.replace('index.html', 'card.jpg'); assert.ok(has(card), `${card} is missing: python3 scripts/say/pictures.py`); assert.ok(statSync(new URL(card, root)).size < 95000, card);
    assert.equal((s.match(/<h1>/g) ?? []).length, 1, p); JSON.parse(s.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
  }
});

test('every moment is on the front page and in a group once', () => {
  assert.deepEqual(GROUPS.flatMap((g) => g[2]).toSorted(), Object.keys(text.en).toSorted()); assert.deepEqual(Object.keys(ALSO).toSorted(), order.toSorted());
  for (const lang of ['en', 'es']) for (const slug of order) assert.ok(out[lang === 'es' ? 'public/es/say/index.html' : 'public/say/index.html'].includes(`href="${lang === 'es' ? '/es' : ''}/say/${slug}/"`), `${lang} ${slug}`);
  assert.ok(SLOT.test('[name]') && SLOT.test('[tu nombre]') && !SLOT.test('[the lake]'));
});
