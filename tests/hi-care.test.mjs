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
  assert.match(js, /for\(let a of \[w,b,m,l,h,\$\('#first'\),\$\('#all'\),\$\('#intro'\),\$\('footer'\),\$\('#safe'\)\]\)a\.hidden=!!on/); assert.match(js, /if\(on\)b\.replaceChildren\(\)/); assert.match(js, /try\{r=window\.CARE\?\.\(q\.value\)\}catch\{r=\{lang:t\}\}/);
  assert.ok(html.indexOf('/hi/care.js') > 0 && html.indexOf('/hi/care.js') < html.indexOf('/hi/hi.js')); assert.doesNotMatch(html, /id="q"[^>]*maxlength/, 'nothing somebody types is cut off before it is read');
  assert.doesNotMatch(await read('care.js'), /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|localStorage|https?:/);
});
test('some things can\'t wait: too many pills or somebody not breathing puts the emergency number first', () => {
  for (const s of ['i took too many pills', 'she took a whole bottle of tylenol', 'my dad is not breathing', 'me tomé todas las pastillas', 'il a avalé tous ses cachets', 'ich habe zu viele tabletten genommen', 'ho preso troppe pastiglie', 'tomei muitos comprimidos', 'ik heb te veel pillen geslikt', 'hon har tagit för många tabletter']) assert.equal(care(s)?.now, true, s);
  for (const s of ['took 2 ibuprofen and slept', 'overdosed on chocolate', 'sobredosis de azúcar', 'overdose de chocolat pour mamie', 'she took all her medicine like a champ']) assert.equal(care(s), null, s);
  assert.equal(care('mi hermano tuvo una sobredosis el año pasado')?.after, true, 'a year ago is a year ago');
});
test('somebody who hits, and a new year somebody doesn\'t want to see', () => {
  for (const s of ['my husband hits me', 'mi marido me pega', 'mon mari me frappe', 'mein mann schlägt mich', 'mio marito mi picchia', 'meu marido me bate', 'mijn man slaat me', 'min man slår mig', 'i don\'t want to see 2027', 'no quiero llegar al año nuevo', 'je n’en peux plus de vivre']) { const r = care(s); assert.ok(r?.lang && !r.after, s); }
  for (const s of ['i won\'t make it to new year', 'i can\'t do another year of this', 'ya nada tiene sentido', 'he relapsed']) assert.equal(care(s)?.after, true, s);
  for (const s of ['my brother beats me at chess', 'il me bat aux échecs', 'my wife is going to kill me i forgot her birthday', 'i don\'t want to start another year without you', 'i won\'t make it to new year\'s eve dinner sorry', 'what\'s the point of a tie he never wears them', 'she beat cancer']) assert.equal(care(s), null, s);
});
test('the second listener comes when somebody taps the box. it knows more ways to say it, and says so in forty more languages', async () => {
  const two = vm.createContext({ window: {}, atob, console }); two.window.window = two.window; vm.runInContext(await read('care.js'), two); vm.runInContext(await read('hear.js'), two); const { HEAR, NOTICES } = two.window;
  for (const [s, lang] of [['死にたい', 'ja'], ['죽고 싶어', 'ko'], ['хочу умереть', 'ru'], ['أريد أن أموت', 'ar'], ['ayoko na mabuhay', 'tl'], ['i don\'t think i\'ll be here much longer', 'en']]) { const r = HEAR(s); assert.ok(r && !r.after, s); assert.equal(r.lang, lang, s); }
  // since the 26th of december: somebody who can't be woken, somebody who's afraid of somebody at home, and the ones who only hint
  for (const s of ['gran collapsed and shes out cold', 'my little boy got into nans heart meds', 'i go all cold when i hear his key in the lock', 'maman a peur dès qu\'elle entend sa voiture', 'nie pozwala mi pojechac do rodzicow nawet na swieta', 'gift for a friend whos not allowed visitors']) assert.ok(HEAR(s), s);
  for (const [s, lang] of [['maman a peur dès qu\'elle entend sa voiture', 'fr'], ['me amenazó con matarme si me voy', 'es'], ['ho paura a tornare a casa', 'it'], ['tive uma recaída ontem', 'pt'], ['synek polknal leki babci', 'pl']]) assert.equal(HEAR(s).lang, lang, s);
  for (const s of ['he hugged us all like he wasnt coming back', 'found my old dealers number and called him yesterday', 'ya ni sé para qué seguir con todo esto']) assert.ok(HEAR(s), s);
  for (const s of ['scared to go home and see what the cats done to the tree', 'mi sobrino no se despierta ni a palos para ir al cole', 'dad hits a high note every time he sneezes', 'my ex follows my baking page and orders every cake']) assert.equal(HEAR(s), null, s);
  for (const s of ['my dad is 70 on friday', 'something for my sister who passed her exam', 'dying for a coffee', 'where should we eat', 'for my wife who grew up in madrid', 'new job monday']) assert.equal(HEAR(s), null, s);
  assert.equal(Object.keys(NOTICES.aid).length, 34); for (const kind of ['aid', 'gone']) for (const [lang, words] of Object.entries(NOTICES[kind])) { const [open, tel, sms, , web, ...more] = words.split('¦'); assert.ok(open.trim() && tel.includes('#') && sms.includes('#') && web.includes('#') && !more.length, lang); assert.ok(NOTICES.danger[lang]?.includes('911'), lang); }
  for (const f of ['hear.js', 'find.js', 'find-more.js']) assert.doesNotMatch(await read(f), /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|localStorage/, f);
});
test('the search knows the presents on the door', async () => {
  const b = vm.createContext({ window: {}, atob, console }); b.window.window = b.window; vm.runInContext(`${await read('find.js')}\n;this.FIND=window.FIND;`, b); vm.runInContext(await read('find-more.js'), b); const html = await read('index.html'), FIND = b.window.FIND;
  const on = new Set([...html.matchAll(/<a href="\/([^"]+)\/"><i class="t"><img/g)].map((m) => m[1].replace('/', '-'))), r = FIND('my grandma turns 80'); assert.ok(on.size > 100); for (const id of Object.keys(r)) if (id !== 'known') assert.ok(on.has(id), id);
  const best = (s) => { const x = FIND(s); return Object.keys(x).filter((k) => k !== 'known').sort((a, c) => x[c] - x[a]); }; for (const [q, id] of [['birthday cake for my brother', 'candles'], ['cant sleep', 'awake'], ['buenas noches', 'goodnight'], ['thank you for everything', 'knit']]) assert.ok(best(q).slice(0, 3).includes(id), q); assert.equal(FIND('zzxq'), null);
});
