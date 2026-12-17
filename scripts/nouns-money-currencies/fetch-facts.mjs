#!/usr/bin/env node
// Enrich public/nouns-money/currencies/currencies.json with sourced facts.
// Sources: Wikipedia "List of circulating currencies" (subunit, article title),
// Wikipedia "List of circulating fixed exchange rate currencies" (pegs),
// Wikidata (issuer, inception, predecessor). Nothing here is hand-typed.
// Run: node scripts/nouns-money-currencies/fetch-facts.mjs
import { readFile, writeFile } from 'node:fs/promises';
const FILE = new URL('../../public/nouns-money/currencies/currencies.json', import.meta.url);
const UA = { 'user-agent': 'PointCastCurrencyCatalog/1.0 (https://pointcast.xyz; mh@pointcast.xyz)' };
const raw = async (t) => (await fetch(`https://en.wikipedia.org/wiki/${encodeURIComponent(t)}?action=raw`, { headers: UA })).text();
const clean = (s) => s.replace(/<ref[^>]*\/>/g, '').replace(/<ref[\s\S]*?<\/ref>/g, '').replace(/\{\{[Ee]fn[^{}]*(\{\{[^{}]*\}\}[^{}]*)*\}\}/g, '')
  .replace(/\{\{[^{}]*\}\}/g, '').replace(/'''?/g, '').replace(/<[^>]+>/g, '').replace(/[\u200e\u200f]/g, '').trim();
const link = (s) => { const m = s.match(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/); return m ? { target: m[1].trim(), text: (m[2] || m[1]).trim() } : null; };
const text = (s) => clean(s.replace(/\[\[(?:[^\]|]+\|)?([^\]]+)\]\]/g, '$1'));

const data = JSON.parse(await readFile(FILE, 'utf8'));
const byCode = new Map(data.currencies.filter((c) => c.code).map((c) => [c.code, c]));
const byName = new Map(data.currencies.map((c) => [c.name.toLowerCase(), c]));

// 1. subunits + article titles from the main list
const list = await raw('List_of_circulating_currencies');
const table = list.slice(list.indexOf('{| class="wikitable sortable sticky-header"'), list.indexOf('== Currencies by number'));
for (const row of table.split(/\n\|-/)) {
  const cells = row.split(/\n\|(?!-)/).slice(1).map((c) => c.replace(/^[^|\[\{]*\|(?!\|)(?=\s*[\[\w(€£$'])/, '').trim());
  const iCode = cells.findLastIndex((c) => /^(?:[A-Z]{3}|\(none\))$/.test(clean(c)));
  if (iCode > 2 && clean(cells[iCode]) === '(none)' && clean(cells[iCode - 1]) === '(none)' && clean(cells[iCode - 2]) === '(none)') cells.splice(iCode - 1, 2); // code, subunit, number all none
  if (iCode < 2) continue;
  const cur = link(cells[iCode - 2]); if (!cur) continue;
  const code = clean(cells[iCode]);
  const rec = /^[A-Z]{3}$/.test(code) ? byCode.get(code) : byName.get(cur.text.toLowerCase()) || byName.get(cur.target.toLowerCase());
  if (!rec || rec._seen) continue;
  rec._seen = true; rec.article = cur.target;
  const sub = text(cells[iCode + 1] || ''), num = clean(cells[iCode + 2] || '');
  if (sub && !/none/i.test(sub)) rec.subunit = { name: sub.split(/\s*\(/)[0], per: /^\d+$/.test(num) ? +num : null };
  else rec.subunit = null;
}

// 2. pegs. The list still carries official rates for CUP and LBP that both countries have since abandoned
// (flagged in the 2026-12-16 fact check), so those two rows are skipped.
const STALE_PEGS = new Set(['CUP', 'LBP']);
for (const c of data.currencies) delete c.peg;
const pegs = await raw('List_of_circulating_fixed_exchange_rate_currencies');
let anchor = null, span = 0;
for (const row of pegs.slice(pegs.indexOf('{|'), pegs.indexOf('|}')).split(/\n\|-/).slice(1)) {
  const cells = row.split(/\n\|/).slice(1);
  const fixed = link(cells[0] || ''); if (!fixed) continue;
  let rateCell;
  if (span > 0) { rateCell = cells[1]; span--; }
  else { const m = (cells[1] || '').match(/rowspan="?(\d+)/); anchor = link(cells[1] || ''); span = m ? +m[1] - 1 : 0; rateCell = cells[2]; }
  const rec = byName.get(fixed.target.toLowerCase()) || byName.get(fixed.text.toLowerCase()) || byName.get(fixed.target.toLowerCase().replace('turkmenistan manat', 'turkmenistani manat'));
  const a = anchor && (byName.get(anchor.target.toLowerCase()) || (anchor.target === 'Pound sterling' ? byCode.get('GBP') : null));
  const rate = parseFloat(clean(rateCell || '').replace(/,/g, ''));
  if (rec && a && rate && !STALE_PEGS.has(rec.code)) rec.peg = { anchor: a.code || a.name, rate };
}

// 3. Wikidata by enwiki article title
const titles = data.currencies.filter((c) => c.article).map((c) => c.article);
const wd = new Map();
for (let i = 0; i < titles.length; i += 40) {
  const vals = titles.slice(i, i + 40).map((t) => `"${t.replace(/"/g, '\\"')}"@en`).join(' ');
  const q = `SELECT ?t ?c ?inc ?issuerLabel ?prevLabel WHERE { VALUES ?t { ${vals} } ?a schema:about ?c; schema:isPartOf <https://en.wikipedia.org/>; schema:name ?t.
    OPTIONAL { ?c wdt:P571 ?inc } OPTIONAL { ?c wdt:P562 ?issuer } OPTIONAL { ?c wdt:P1365 ?prev }
    SERVICE wikibase:label { bd:serviceParam wikibase:language "en" } }`;
  const r = await fetch('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(q), { headers: UA });
  for (const b of (await r.json()).results.bindings) {
    const e = wd.get(b.t.value) || { qid: b.c.value.split('/').pop(), inc: new Set(), issuer: new Set(), prev: new Set() };
    if (b.inc) e.inc.add(b.inc.value.slice(0, 4)); if (b.issuerLabel) e.issuer.add(b.issuerLabel.value); if (b.prevLabel) e.prev.add(b.prevLabel.value);
    wd.set(b.t.value, e);
  }
}
for (const c of data.currencies) {
  delete c._seen;
  const e = c.article && wd.get(c.article); if (!e) continue;
  c.wikidata = e.qid;
  const ok = (s) => !/^Q\d+$/.test(s);
  if (e.inc.size) c.introduced = Math.min(...[...e.inc].map(Number).filter((n) => n > 0));
  if ([...e.issuer].filter(ok).length) c.issuer = [...e.issuer].filter(ok);
}

// 4. Infobox currency on each article: denominations, printer, mint, introduction
const wt = (v) => {
  let s = v.replace(/<!--[\s\S]*?-->/g, '').replace(/<ref[^>]*\/>/g, '').replace(/<ref[\s\S]*?<\/ref>/g, '').replace(/&nbsp;|&thinsp;/g, ' ').replace(/<br\s*\/?>/gi, '; ');
  for (let i = 0; i < 8; i++) s = s.replace(/\{\{([^{}]*)\}\}/g, (_, body) => {
    const parts = body.split('|'); const rawName = parts[0].trim(); const name = rawName.toLowerCase(); const named = Object.fromEntries(parts.slice(1).filter((a) => /^\s*[a-z]+\s*=/.test(a)).map((a) => a.split('=').map((x) => x.trim()))); const args = parts.slice(1).filter((a) => !/^\s*[a-z_ ]+\s*=/.test(a)).map((a) => a.trim());
    if (/^(nowrap|nobr|nobreak|small|smaller|big|nihongo|flag|flagu|flagcountry|currency|abbr)$/.test(name)) return args[0] || '';
    if (/^(lang|langx|native name)$/.test(name)) return args[1] || '';
    if (/^(hlist|plainlist|plain list|unbulleted list|ubl|ublist|collapsible list|flatlist|bulleted list)$/.test(name)) return args.join(', ');
    if (/^(start date|start date and age|date|dts)/.test(name)) return args.slice(0, 3).join('-');
    if (/^(frac|sfrac|fraction)$/.test(name)) return args.length === 3 ? `${args[0]} ${args[1]}/${args[2]}` : args.join('/');
    if (name === 'val') return (named.p || '') + (args[0] || '') + (named.s || named.u ? ' ' + (named.s || named.u) : '');
    if (/^[A-Z]{3}$/.test(rawName) && args[0]) return args[0] + ' ' + rawName;
    if (/^(efn|refn|sfn|notelist|url|cite|citation|flagicon|flagdeco|update|as of|cn|citation needed|dubious|circa|c\.|snd|spaced ndash|clarify|better source|fact|when|who|sup|ref)/.test(name)) return '';
    return args.join(' ');
  });
  return s.replace(/\[\[(?:File|Image):[^\]]*\]\]/gi, '').replace(/\[\[(?:[^\]|]+\|)?([^\]]+)\]\]/g, '$1').replace(/\[https?:\S+\s+([^\]]+)\]/g, '$1').replace(/\[https?:\S+\]/g, '').replace(/'{2,3}/g, '').replace(/<[^>]+>/g, '')
    .replace(/\n\s*\*+\s*/g, ', ').replace(/\s+/g, ' ').replace(/\(\s*\)/g, '').replace(/ ([,;])/g, '$1').replace(/:\s*;/g, ':').replace(/,\s*;/g, ';').replace(/;[;, ]+/g, '; ').replace(/,[, ]+/g, ', ').replace(/\s*\(SWIFT\)/g, '').replace(/^\*+\s*/, '').replace(/\s*\((?:web\s?site|see below)\)/gi, '').replace(/^[,; ]+|[,; ]+$/g, '').trim();
};
const infobox = (src) => {
  const at = src.search(/\{\{\s*[Ii]nfobox currency/); if (at < 0) return {};
  let depth = 0, end = src.length; for (let i = at; i < src.length - 1; i++) { const two = src.substr(i, 2); if (two === '{{') { depth++; i++; } else if (two === '}}') { depth--; i++; if (!depth) { end = i; break; } } }
  const out = {}; let d = 0, key = null, buf = ''; const body = src.slice(at + 2, end - 1);
  const flush = () => { if (key) out[key] = buf.trim(); };
  for (let i = 0; i < body.length; i++) {
    const two = body.substr(i, 2);
    if (two === '{{' || two === '[[') { d++; buf += two; i++; continue; }
    if (two === '}}' || two === ']]') { d--; buf += two; i++; continue; }
    if (body[i] === '|' && d === 0) { const m = body.slice(i + 1).match(/^\s*([A-Za-z_0-9]+)\s*=/); if (m) { flush(); key = m[1].toLowerCase(); buf = ''; i += m[0].length; continue; } }
    buf += body[i];
  }
  flush(); return out;
};
const pool = data.currencies.filter((c) => c.article); let k = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (k < pool.length) {
    const c = pool[k++]; let src = '';
    for (let t = 0; t < 3 && !src; t++) { try { src = await raw(c.article.replace(/ /g, '_')); if (/^#REDIRECT/i.test(src)) { const m = src.match(/\[\[([^\]#|]+)/); src = m ? await raw(m[1].replace(/ /g, '_')) : ''; } } catch { await new Promise((r) => setTimeout(r, 1500)); } }
    const ib = infobox(src); const pick = (...ks) => { for (const x of ks) { const v = ib[x] && wt(ib[x]); if (v) return v.length > 220 || /^(see\b|list of|various|none$|n\/a|not |[-–—]$)/i.test(v) ? null : v; } return null; };
    delete c.introduced; // infobox only: Wikidata inception dates often describe an ancestor of the currency
    const years = ib.date_of_introduction && !/circa/i.test(ib.date_of_introduction) ? wt(ib.date_of_introduction).match(/\b(1[0-9]{3}|20[0-2][0-9])\b/g) : null;
    if (years) c.introduced = +years[years.length - 1];
    if (!c.subunit && ib.subunit_name_1 && /100/.test(ib.subunit_ratio_1 || '')) { const sn = wt(ib.subunit_name_1).split(/[;(,]/)[0].trim(); if (sn && sn.length < 20) c.subunit = { name: sn[0].toUpperCase() + sn.slice(1), per: 100 }; }
    c.banknotes = pick('frequently_used_banknotes', 'used_banknotes'); c.banknotes_rare = pick('rarely_used_banknotes');
    c.coins = pick('frequently_used_coins', 'used_coins'); c.coins_rare = pick('rarely_used_coins');
    c.printer = pick('printer'); c.mint = pick('mint');
    const auth = pick('issuing_authority'); const wdIssuer = c.issuer; if (auth && auth.length < 110) { const chain = auth.split(/;\s*/); const now = chain.find((x) => /since|present|\d{4}\s*[-–]\s*\)/i.test(x)) || (chain.length > 1 && chain.every((x, j) => j === chain.length - 1 || /\d{4}/.test(x)) ? chain[chain.length - 1] : null); c.issuer = [(now || auth).replace(/\s*\((?:since\s*)?\d{4}\s*(?:[-–]\s*(?:present)?\s*)?\)/i, '').trim()]; } // the article's infobox outranks Wikidata
    if (c.issuer && /^[A-Z]{2,5}$/.test(c.issuer[0]) && wdIssuer) c.issuer = wdIssuer; // an acronym alone is no use to a reader
    const prev = pick('replaced_currency'); if (prev && prev.length < 140) c.replaced = prev; else delete c.replaced;
    for (const f of ['banknotes', 'banknotes_rare', 'coins', 'coins_rare', 'printer', 'mint']) if (!c[f]) delete c[f];
  }
}));
data.meta.retrieved = new Date().toISOString().slice(0, 10);
data.meta.sources = [
  { fields: ['name', 'symbol', 'code', 'places', 'subunit', 'article'], name: 'Wikipedia, List of circulating currencies', url: 'https://en.wikipedia.org/wiki/List_of_circulating_currencies', license: 'CC BY-SA 4.0' },
  { fields: ['peg'], name: 'Wikipedia, List of circulating fixed exchange rate currencies', url: 'https://en.wikipedia.org/wiki/List_of_circulating_fixed_exchange_rate_currencies', license: 'CC BY-SA 4.0' },
  { fields: ['introduced', 'issuer', 'replaced', 'banknotes', 'banknotes_rare', 'coins', 'coins_rare', 'printer', 'mint'], name: 'Wikipedia, the infobox of each currency article', url: 'https://en.wikipedia.org/wiki/Template:Infobox_currency', license: 'CC BY-SA 4.0' },
  { fields: ['issuer (fallback)', 'introduced (fallback)', 'wikidata'], name: 'Wikidata', url: 'https://www.wikidata.org/', license: 'CC0 1.0' },
];
await writeFile(FILE, JSON.stringify(data, null, 1) + '\n');
const n = (k) => data.currencies.filter((c) => c[k] != null).length;
console.log({ banknotes: n('banknotes'), coins: n('coins'), printer: n('printer'), mint: n('mint'), total: data.currencies.length, article: n('article'), subunit: n('subunit'), peg: n('peg'), wikidata: n('wikidata'), introduced: n('introduced'), issuer: n('issuer'), replaced: n('replaced') });
