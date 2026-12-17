#!/usr/bin/env node
// Builds the Nouns Money currency catalog: index, one page per currency, cast assignments.
// Facts come from currencies.json (filled by fetch-facts.mjs). Run: node scripts/nouns-money-currencies/build.mjs
import { readFile, writeFile, mkdir, rm, readdir } from 'node:fs/promises';
const DIR = new URL('../../public/nouns-money/currencies/', import.meta.url);
const BASE = 'https://pointcast.xyz/nouns-money/currencies/';
const data = JSON.parse(await readFile(new URL('currencies.json', DIR), 'utf8'));
const cast = JSON.parse(await readFile(new URL('./cast-tokens.json', import.meta.url), 'utf8'));
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const slugify = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const cur = data.currencies;
const byCode = new Map(cur.filter((c) => c.code).map((c) => [c.code, c]));
for (const c of cur) {
  const k = c.code || c.name;
  c.slug = c.code ? c.code.toLowerCase() : slugify(c.name);
  const td = cast.tezdozen.tokens[hash(k + 'tezdozen') % cast.tezdozen.tokens.length];
  c.cast = { froggo: cast.froggos.ids[hash(k + 'froggo') % cast.froggos.ids.length], tezdozen: { id: td[0], name: td[1] } };
}
const date = new Date(data.meta.retrieved + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const places = (c, n = 3) => c.places.length > n + 1 ? `${c.places.length} places, including ${c.places.slice(0, n).join(', ')}` : c.places.join(', ');
const sub = (c) => c.subunit ? (c.subunit.per ? `${c.subunit.name}, ${c.subunit.per.toLocaleString('en-US')} to one` : c.subunit.name) : null;
const pegLine = (c) => { if (!c.peg) return null; const a = byCode.get(c.peg.anchor); return `${a ? a.name : c.peg.anchor}, 1 ${c.peg.anchor} = ${c.peg.rate.toLocaleString('en-US', { maximumFractionDigits: 4 })} ${c.code || c.name}`; };
const mini = (c) => [sub(c), c.issuer?.[0], c.introduced && `since ${c.introduced}`, c.peg && `pegged to ${c.peg.anchor}`].filter(Boolean).join(' · ');
const noteData = (c) => esc(JSON.stringify({ code: c.code, name: c.name, symbol: c.symbol, noun: c.noun, subunit: c.subunit || null, introduced: c.introduced || null, cast: c.cast }));
const head = (title, desc, url) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#F3F0E7">
<link rel="canonical" href="${url}"><meta property="og:type" content="article"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="https://nounsmoney.xyz/unfurl/grand.jpg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@nounsmoneyxyz">
<link rel="stylesheet" href="${BASE.replace('https://pointcast.xyz', '')}currencies.css"></head><body>
<header class="top"><div class="wrap"><a href="https://nounsmoney.xyz/">Nouns Money</a><a href="https://nounsmoney.xyz/#index">All projects</a></div></header>`;
const foot = (extra = '') => `<footer>${extra}Facts: <a href="https://en.wikipedia.org/wiki/List_of_circulating_currencies">Wikipedia</a> (CC BY-SA 4.0) and <a href="https://www.wikidata.org/">Wikidata</a> (CC0), retrieved ${date}, parsed by script and not edited by hand; the linked article is the source of record. The Noun beside each currency is assigned by a hash of its code. It is our house teller, not an official pairing. Whole Nouns are CC0. Froggos and Tez Dozen are shown as their own minted tokens, cast by hash and credited; the artwork belongs to its creators and holders (Tez Dozen illustrations by Inca Pan, directed by Aluan Wang). These are independent art notes: no token, no claim, no cash value, and no tie to any central bank. Data: <a href="/nouns-money/currencies/currencies.json">currencies.json</a>.</footer>`;
const SCRIPT = '<script src="/nouns-money/currencies/notes.js" defer></script>';

// one page per currency
const keep = new Set(['currencies.json', 'currencies.css', 'notes.js', 'index.html']);
for (const e of await readdir(DIR, { withFileTypes: true })) if (e.isDirectory()) await rm(new URL(e.name + '/', DIR), { recursive: true });
for (let i = 0; i < cur.length; i++) {
  const c = cur[i], prev = cur[(i - 1 + cur.length) % cur.length], next = cur[(i + 1) % cur.length], url = `${BASE}${c.slug}/`;
  const rows = [
    ['ISO 4217', c.code ? `<code style="margin:0">${c.code}</code>` : 'No ISO code'],
    ['Symbol', c.symbol ? esc(c.symbol) : null],
    ['Used in', esc(c.places.join(', '))],
    ['Subunit', sub(c) && esc(sub(c))],
    ['Issuer', c.issuer && esc(c.issuer.join('; '))],
    ['Introduced', c.introduced],
    ['Replaced', c.replaced && esc(c.replaced)],
    ['Pegged to', pegLine(c) && esc(pegLine(c))],
    ['Banknotes', c.banknotes && esc(c.banknotes) + (c.banknotes_rare ? `<br><small>Rarely used: ${esc(c.banknotes_rare)}</small>` : '')],
    ['Coins', c.coins && esc(c.coins) + (c.coins_rare ? `<br><small>Rarely used: ${esc(c.coins_rare)}</small>` : '')],
    ['Printer', c.printer && esc(c.printer)],
    ['Mint', c.mint && esc(c.mint)],
    ['Design lead', c.design && esc(c.design)],
  ].filter((r) => r[1]);
  const desc = `${c.name}${c.code ? ` (${c.code})` : ''}: ${[`used in ${places(c)}`, mini(c)].filter(Boolean).join('. ')}. Facts, then six Nouns Money art notes.`;
  const wiki = c.article ? `https://en.wikipedia.org/wiki/${encodeURIComponent(c.article.replace(/ /g, '_'))}` : null;
  const html = `${head(`${c.name}${c.code ? ` (${c.code})` : ''} · Nouns Money currencies`, desc, url)}
<main><div class="wrap"><p class="kicker"><a href="../">Every currency in circulation</a> · ${i + 1} of ${cur.length}</p>
<div class="head"><img src="https://noun.pics/${c.noun}.svg" width="84" height="84" alt="House teller Noun ${c.noun}"><div><h1>${esc(c.name)}</h1><span class="bigsym">${[c.code, esc(c.symbol)].filter(Boolean).join(' · ')}</span></div></div>
<dl class="facts">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
<p class="src">Source: ${wiki ? `<a href="${wiki}">${esc(c.article)}, Wikipedia</a>` : '<a href="https://en.wikipedia.org/wiki/List_of_circulating_currencies">List of circulating currencies, Wikipedia</a>'}${c.wikidata ? ` · <a href="https://www.wikidata.org/wiki/${c.wikidata}">Wikidata ${c.wikidata}</a>` : ''} · retrieved ${date}. Something off? The article wins.</p></div>
<section class="band"><div class="wide"><h2>Six notes for the ${esc(c.name)}.</h2><p class="sub">Drawn from the code${c.code ? ` ${c.code}` : ''}. Same currency, six houses. None of them is money.</p>
<div class="notes" data-notes="${noteData(c)}"></div>
<a class="cta" href="/nouns-money/designers/">Draw the seventh · the brief</a><button class="cta" type="button" data-copy="${url}">Copy link</button></div></section>
<div class="wrap"><nav class="pager"><a href="../${prev.slug}/">← ${esc(prev.name)}</a><a href="../${next.slug}/">${esc(next.name)} →</a></nav>
${foot()}</div></main>${SCRIPT}
<script>document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){navigator.clipboard&&navigator.clipboard.writeText(b.dataset.copy).then(function(){b.textContent='Copied'})})})</script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['PointCast', 'https://pointcast.xyz'], ['Nouns Money', 'https://pointcast.xyz/nouns-money'], ['Every currency in circulation', BASE], [c.name, url]].map(([name, item], p) => ({ '@type': 'ListItem', position: p + 1, name, item })) })}</script></body></html>
`;
  await mkdir(new URL(c.slug + '/', DIR), { recursive: true });
  await writeFile(new URL(c.slug + '/index.html', DIR), html);
}

// index
const iso = cur.filter((c) => c.code).length, pegged = cur.filter((c) => c.peg).length;
const feature = ['jpy', 'brl', 'chf', 'kes', 'mxn', 'isk', 'inr'].map((s) => cur.find((c) => c.slug === s));
const li = cur.map((c) => `<li data-q="${esc([c.name, c.code, c.symbol, ...c.places, c.issuer?.join(' '), c.subunit?.name].filter(Boolean).join(' ').toLowerCase())}" data-f="${[c.peg && 'peg', !c.code && 'noiso', c.places.length > 1 && 'shared'].filter(Boolean).join(' ')}"><a class="row" href="${c.slug}/"><img src="https://noun.pics/${c.noun}.svg" width="44" height="44" loading="lazy" alt=""><span><b>${esc(c.name)}</b><code>${c.code || 'no ISO code'}</code><span class="sym">${esc(c.symbol)}</span><span class="pl">${esc(places(c))}</span>${mini(c) ? `<span class="fx">${esc(mini(c))}</span>` : ''}${c.design ? `<span class="des">${esc(c.design)}</span>` : ''}</span></a></li>`).join('\n');
const index = `${head('Every currency in circulation · Nouns Money', `A catalog of the ${cur.length} currencies in everyday use. Each has a page of sourced facts and six Nouns Money art notes drawn on top.`, BASE)}
<main><div class="wrap"><p class="kicker">Catalog · Series 2027 · ${date}</p>
<h1>Every currency <em>in circulation.</em></h1>
<p class="lede">${cur.length} currencies are in everyday use around the world. ${iso} have an ISO code. ${pegged} are pegged to another one.</p>
<p class="sub">Each has its own page now: the facts first, then six art notes drawn on top. Pick one you have held. <a href="/nouns-money/designers/">The brief is five lines.</a></p></div>
<section class="band" style="margin-top:34px"><div class="wide"><h2>Six houses, one currency each.</h2><p class="sub">Nouns Money paper, a Froggo pond note, one of a Tez Dozen, a KansasDAO Blue Note, ASCII Mist and Moody. Every currency gets all six.</p>
<div class="notes" id="show">${feature.slice(0, 6).map((c, i) => `<div data-notes="${noteData(c)}" data-houses="${['nouns', 'froggo', 'dozen', 'blue', 'mist', 'moody'][i]}" data-href="${c.slug}/" style="display:contents"></div>`).join('')}</div></div></section>
<div class="wrap"><h2>The catalog</h2>
<input id="q" type="search" placeholder="Search a currency, code, country or central bank" aria-label="Search currencies">
<div class="chips" role="group" aria-label="Filter"><button data-f="" aria-pressed="true">All ${cur.length}</button><button data-f="peg" aria-pressed="false">Pegged ${pegged}</button><button data-f="shared" aria-pressed="false">Shared ${cur.filter((c) => c.places.length > 1).length}</button><button data-f="noiso" aria-pressed="false">No ISO code ${cur.length - iso}</button></div>
<div id="n" aria-live="polite"></div>
<ul class="cur" id="list">
${li}
</ul>
${foot()}</div></main>${SCRIPT}
<script>const q=document.getElementById('q'),li=[...document.querySelectorAll('#list li')],n=document.getElementById('n'),chips=[...document.querySelectorAll('.chips button')];let flt='';function f(){const v=q.value.trim().toLowerCase();let c=0;for(const e of li){const s=(!v||e.dataset.q.includes(v))&&(!flt||e.dataset.f.split(' ').includes(flt));e.hidden=!s;if(s)c++}n.textContent=v||flt?c+' of '+li.length:''}q.addEventListener('input',f);chips.forEach(b=>b.addEventListener('click',()=>{flt=b.dataset.f;chips.forEach(x=>x.setAttribute('aria-pressed',x===b));f()}));
addEventListener('DOMContentLoaded',()=>document.querySelectorAll('#show [data-href]').forEach(d=>{const face=d.querySelector('.face');if(!face)return;const a=document.createElement('a');a.href=d.dataset.href;a.style.display='block';a.setAttribute('aria-label','Open this currency');face.parentNode.insertBefore(a,face);a.appendChild(face)}));</script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['PointCast', 'https://pointcast.xyz'], ['Nouns Money', 'https://pointcast.xyz/nouns-money'], ['Every currency in circulation', BASE]].map(([name, item], p) => ({ '@type': 'ListItem', position: p + 1, name, item })) })}</script></body></html>
`;
await writeFile(new URL('index.html', DIR), index);
data.meta.count = cur.length; data.meta.iso = iso;
data.meta.pages = `${BASE}{slug}/`;
data.meta.note = 'noun is a Noun id assigned by hashing the currency code; cast.froggo and cast.tezdozen are minted token ids assigned the same way. House conventions, not official pairings. Facts are machine-parsed from the listed sources; design notes come from search excerpts and are leads.';
await writeFile(new URL('currencies.json', DIR), JSON.stringify(data, null, 1) + '\n');
console.log(`built index + ${cur.length} pages`);
