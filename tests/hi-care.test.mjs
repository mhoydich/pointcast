// The front door asks who a present is for. If what somebody types says that they, or somebody they love, may not be safe, it shows who to call and nothing else.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
const read = (p) => readFile(new URL(`../public/hi/${p}`, import.meta.url), 'utf8');
const box = vm.createContext({ window: {} }); vm.runInContext(await read('care.js'), box); const care = (s) => box.window.CARE(s);

test('it notices, in eight languages and with a typo or two', () => {
  for (const s of ['i want to die', 'I just want to die.', 'wanna die', 'my friend wants to kill herself', 'kil myself', 'i want to hurt myself', 'my daughter keeps hurting herself', 'self-harm', 'my best friend is suicidal', 'i wish i was dead', 'i don’t want to live anymore',
    'I don\'t want to be here anymore', 'i dont want to wake up tomorrow', 'end my life', 'no reason to live', 'i wish i was never born', 'tired of living', 'i can\'t go on',
    'no me quiero morir pero no quiero seguir viviendo', 'quiero morir', 'ya no quiero vivir', 'mi amiga quiere suicidarse', 'je veux mourir', 'plus envie de vivre', 'ich will nicht mehr leben', 'ik wil dood', 'voglio morire', 'não quero mais viver', 'jag vill dö']) {
    const r = care(s); assert.ok(r?.lang && !r.after, s);
  }
  assert.equal(care('quiero morir').lang, 'es'); assert.equal(care('je veux mourir').lang, 'fr'); assert.equal(care('i want to die').lang, 'en');
});
test('a number comes up for the ones that only hint at it, and present danger wins over an earlier loss', () => {
  for (const s of ['everyone would be better off without me', 'nobody would notice if i was gone', 'i cant do this anymore', 'can\'t take it anymore', 'she said goodbye to everyone', 'nadie se daria cuenta', 'niemand würde mich vermissen']) assert.ok(care(s), s);
  for (const s of ['i cant keep myself safe', 'my child says she might die by suicide tonight', 'my brother died by suicide and now i want to die too', 'i don\'t want to die but i don\'t know if i can stop myself', 'meu amigo falou que vai se matar hoje']) assert.equal(care(s)?.after, false, s);
  for (const s of ['ich will leben', 'i want to live']) assert.equal(care(s), null, s);
});
test('and it leaves everybody else alone', () => {
  for (const s of ['my dad is 70 on friday', 'not delivered', 'she wants to dye her hair', 'tack för att du är i mitt liv', 'dying to see you', 'you killed it', 'he hurt himself skiing', 'her dog died', 'her mom is dying', 'i want to die laughing', 'she doesn\'t want to live in that apartment',
    'he doesn\'t want to wake up early', 'the love of my life', 'can\'t live without you', 'tired of living with roommates', 'done with school', 'wish you were here', 'ran 42 kms', 'cookies to die for', 'my plant died', 'me muero de risa', 'quiero morir de risa', 'ich will dich sehen', 'vill du gifta dig med mig', 'i don\'t want her to die', 'proud of myself', '']) assert.equal(care(s), null, s);
});
test('for somebody who lost somebody that way there are presents, and a number under them', () => {
  for (const s of ['her brother killed himself', 'he died by suicide', 'she lost her son to suicide']) assert.equal(care(s)?.after, true, s);
});
test('it gives 988 to call and to text and a page for everywhere else, and shows no presents beside it', async () => {
  const js = await read('hi.js'), html = await read('index.html'), part = (id) => html.match(new RegExp(`<template id="${id}">([\\s\\S]*?)</template>`))[1];
  assert.deepEqual([...part('calls').matchAll(/href="([^"]+)"/g)].map((m) => m[1]), ['tel:988', 'sms:988', 'https://findahelpline.com']);
  for (const kind of ['aid', 'gone']) {
    const said = [...part(kind).matchAll(/<div lang="(\w\w)" data-call="([^"]+)" data-text="([^"]+)">([^<]+)<\/div>/g)]; assert.deepEqual(said.map((m) => m[1]).sort(), ['de', 'en', 'es', 'fr', 'it', 'nl', 'pt', 'sv'], kind);
    for (const [, lang, call, text, words] of said) { const [open, tel, sms, , web, ...more] = words.split('¦'); assert.ok(call.includes('988') && text.includes('988') && open.trim() && !more.length, lang); for (const row of [tel, sms, web]) assert.equal(row.split('#').length, 2, `${kind} ${lang}`); }
  }
  assert.match(js, /for\(let a of \[w,b,m,l,h,\$\('#all'\),\$\('#intro'\),\$\('footer'\),\$\('#safe'\)\]\)a\.hidden=!!on/); assert.match(js, /if\(on\)b\.replaceChildren\(\)/); assert.match(js, /try\{r=window\.CARE\?\.\(q\.value\)\}catch\{r=\{lang:t\}\}/);
  assert.ok(html.indexOf('/hi/care.js') > 0 && html.indexOf('/hi/care.js') < html.indexOf('/hi/hi.js')); assert.doesNotMatch(html, /id="q"[^>]*maxlength/, 'nothing somebody types is cut off before it is read');
  assert.doesNotMatch(await read('care.js'), /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|localStorage|https?:/);
});
