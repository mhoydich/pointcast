/**
 * "a small film for somebody", pointcast.xyz/for/: the page around the film, and the picture a text message shows.
 * The film itself is public/weightless/film.js, which turns the letters of a name into the tune.
 * The name lives in the link and nowhere else. Nothing here, or in the film, writes it down.
 */
import { badWords, esc } from '../desks.mjs';
import { WHO, noun } from '../office-day/core.js';
import { CAST, COLORS, PARTS } from './cast.mjs';
import { DECK, IDS, SETS, isCard, isSet, said } from './deck.mjs';

export const SITE = 'https://pointcast.xyz';
export const SAYS = IDS;
/** the endings the maker offers first. The rest are on the rack at /cards/ */
const QUICK = ['night', 'christmas', 'birthday', 'thanks', 'thinking'];
export const NAME_MAX = 24;
export const stillFor = ({ name, say }) => `/weightless/card${name ? `s/${say}` : ''}.jpg`;
/** a Noun's pixels, the way film.js and the rack read them: its colors, then body, accessory, head and glasses */
export function nounOf(id) {
  const parts = CAST[id].map((i) => PARTS[i]), used = new Set();
  for (const p of parts) for (let i = 14; i < p.length; i += 4) used.add(parseInt(p.slice(i, i + 2), 16));
  return [Object.fromEntries([...used].filter(Boolean).map((i) => [i, `#${COLORS[i]}`])), parts];
}
const forFilm = (id) => { const { words, song, tune, way, sky, weather } = DECK[id]; return { id, words, song, tune, way, sky, weather, noun: nounOf(id) }; };
/** JSON that is safe inside a script tag */
export const inScript = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

/** Letters, numbers and . ' & + - only, in lower case. film.js cleans names the same way. */
export const cleanName = (raw) => [...String(raw ?? '').normalize('NFKC').replace(/[^\p{L}\p{M}\p{N} .'’&+-]/gu, '').replace(/(\p{M}{2})\p{M}+/gu, '$1').replace(/\s+/g, ' ').trimStart()].slice(0, NAME_MAX).join('').toLowerCase();
/** "mom & dad", "jo + sam", "mom and dad": two to four names each get a tune of their own. film.js splits them the same way. */
export const castOf = (name) => { const each = name.split(/\s*[&+]\s*|\s+and\s+/).filter((s) => /[\p{L}\p{N}]/u.test(s)); return each.length > 1 && each.length < 5 ? each : [name]; };
export const isDuet = (name) => castOf(name).length > 1;
const nameOr = (raw, other) => { const n = cleanName(raw).trim(); return !/[\p{L}\p{N}]/u.test(n) ? '' : badWords(n) ? other : n; };
const plain = (s) => { try { return decodeURIComponent(s); } catch { return ''; } };

/** /for/mom_&_dad?say=christmas&from=alex, and the same for its picture at /og/for/mom_&_dad.png?from=alex */
export function readFilm(href) {
  const url = new URL(href), parts = url.pathname.replace(/^(\/og)?\/for(?=\/|$)/, '').replace(/\.png$/, '').split('/').filter(Boolean);
  const say = url.searchParams.get('say');
  return { name: nameOr(plain(parts[0] ?? '').replace(/_/g, ' '), 'someone'), from: nameOr(url.searchParams.get('from'), ''), say: isCard(say) ? say : 'night', box: readBox(url.searchParams.get('box')), deep: parts.length > 1 };
}
export const slug = (name) => encodeURIComponent(name.replace(/ /g, '_'));

/** A box is a ready-made set ("brother") or a list of cards ("birthday.night.slice"). Anything else is no box. */
export function readBox(raw) {
  if (!raw) return null; if (isSet(raw)) return { key: raw, name: SETS[raw].name, cards: SETS[raw].cards };
  const cards = [...new Set(String(raw).slice(0, 700).split('.'))].filter(isCard); return cards.length ? { key: cards.join('.'), name: '', cards } : null;
}
/** /cards/juniper?set=brother&from=alex */
export const boxPath = ({ name, from, box }) => `/cards/${slug(name)}?${new URLSearchParams({ set: box.key, ...(from && { from }) })}`;
export const filmPath = ({ name, from, say, box }) => { const q = new URLSearchParams({ ...(say !== 'night' && { say }), ...(from && { from }), ...(box && { box: box.key }) }).toString(); return `/for/${name ? slug(name) + (q && `?${q}`) : say !== 'night' ? `?say=${say}` : ''}`; };

const chip = (id, on) => `<label><input type="radio" name="say" value="${id}"${on ? ' checked' : ''}><span>${esc(said(DECK[id]))}</span></label>`;
const body = ({ say, box }) => { const offer = QUICK.includes(say) ? QUICK : [say, ...QUICK]; return `<canvas id="glStage" aria-hidden="true"></canvas><canvas id="fxStage" aria-hidden="true"></canvas><div id="glow2" class="glow" aria-hidden="true" hidden></div><canvas id="noun2" class="noun" aria-hidden="true" hidden></canvas><div id="glow" class="glow" aria-hidden="true"></div><canvas id="noun" class="noun" aria-hidden="true"></canvas><canvas id="wx" aria-hidden="true"></canvas><div id="spells"></div><div id="stage"></div>
<p id="title" aria-hidden="true">weightless<small>for <span data-name></span></small></p>
<main>
<section class="open"><p class="small">a small film for</p><h1 data-name></h1><p class="from" data-from></p>${box ? `<p class="fine when">open ${esc(DECK[say].when)}</p>` : ''}<button id="play" class="go" type="button">play</button><p class="fine">${DECK[say].way.length < 4 ? 'half a minute' : 'one minute'}, with sound</p></section>
<section class="make"><form id="make" novalidate>
<label class="small" for="who">a small film for</label><input id="who" maxlength="24" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="a name, or two">
<fieldset><legend class="sr">what it says at the end</legend>${offer.map((id) => chip(id, id === say)).join('')}<a href="/cards/">${IDS.length - offer.length} more</a></fieldset>
<div class="by"><label for="from">from</label><input id="from" maxlength="24" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="you, if you like"></div>
<div class="row"><button class="go" type="submit">watch it</button><button id="send" class="ghost" type="button">send it</button></div>
<p id="told" class="fine" role="status"></p><p class="fine">the letters become the tune. two names, like mom &amp; dad, sing together. they stay in the link, and nobody keeps a list.</p></form></section>
<section class="after"><p class="from" data-from></p><div class="row"><button id="again" class="ghost" type="button">again</button><button id="another" class="go" type="button">make one for someone</button><button id="send-now" class="go" type="button">send it</button></div><p id="sent" class="fine" role="status"></p><p id="tune" class="fine"></p></section>
</main><button id="mute" type="button" aria-pressed="false">sound on</button><p id="said-it" class="sr" role="status"></p>
<noscript><p style="position:fixed;inset:auto 0 12%;text-align:center">this film needs javascript switched on.</p></noscript>`; };

export function page({ name, from, say, box = null }) {
  const duet = isDuet(name), title = `a small film for ${name || 'someone'}`, long = DECK[say].way.length < 4 ? 'half a minute' : 'one minute';
  const about = duet ? `${long}, with sound. each name is a tune, and they end up singing together.` : name ? `${long}, with sound. the letters of the name are the tune.` : 'type a name, or two. the letters become the tune of a one-minute film, and you text them the link.';
  const link = SITE + filmPath({ name, from, say }), picture = `${SITE}/og/for/${slug(name || 'someone')}.png${name ? `?${new URLSearchParams({ say, ...(from && { from }) })}` : ''}`; // the card picks who floats beside him, so the picture needs it
  const tag = (key, value) => `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${esc(value)}">`, cards = Object.fromEntries((name && box ? [say] : [...new Set([say, ...QUICK])]).map((id) => [id, forFilm(id)]));
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>${tag('description', about)}${tag('theme-color', '#141b2c')}${tag('referrer', 'no-referrer')}${name ? tag('robots', 'noindex') : `<link rel="canonical" href="${SITE}/for/">`}
${tag('og:type', 'website')}${tag('og:site_name', 'PointCast')}${tag('og:title', title)}${tag('og:description', about)}${tag('og:url', link)}${tag('og:image', picture)}${tag('og:image:width', '1200')}${tag('og:image:height', '630')}${tag('og:image:alt', `${title}. A little Noun with a coffee mug for a head floats in the night${name ? ` beside ${DECK[say].who}` : ''}.`)}${tag('twitter:card', 'summary_large_image')}${tag('twitter:image', picture)}
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/weightless/jost.css"><link rel="stylesheet" href="/weightless/film.css"></head>
<body data-mode="${name ? 'open' : 'make'}" data-for="${esc(name)}" data-by="${esc(from)}" data-say="${say}"${name && box ? ` data-box="${esc(boxPath({ name, from, box }))}"` : ''}>
${body({ say, box: name && box })}<script type="application/json" id="cards">${inScript(cards)}</script><script src="/weightless/film.js"></script></body></html>`;
}

/* ---- the picture. Jost has Latin and Cyrillic letters; a name in any other alphabet is spelled right in the film, and the picture says "you" ---- */
const WIDE = { ' ': 30, '&': 68, "'": 26, '’': 26, '+': 59, '-': 21, '.': 28, 1: 43, a: 46, c: 48, e: 51, f: 28, i: 23, j: 22, k: 41, l: 21, m: 74, r: 32, s: 40, t: 22, v: 43, w: 66, x: 40, y: 43, z: 45 };
const widthOf = (s) => [...s.normalize('NFD').replace(/\p{M}/gu, '')].reduce((n, c) => n + (WIDE[c] ?? 56), 0) / 100;
const drawable = (s) => /^[\p{Script=Latin}\p{Script=Cyrillic}0-9 .'’&+-]+$/u.test(s.normalize('NFC'));
/** dark ink on light paper, cream on dark */
export const inkOn = (paper) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(paper.slice(i, i + 2), 16)); return r * .3 + g * .59 + b * .11 < 122 ? '#fff8e8' : '#2a2036'; };
/** the name, lettered on the right of a 1200 by 630 picture, with a line above it and who it's from below */
export function words({ name, from, line = 'a small film for', x = 836, room = 590, ink = '#fff8e8' }) {
  const who = (name && drawable(name) ? name : name ? 'you' : 'someone').normalize('NFC'), by = from && drawable(from) ? `from ${from.normalize('NFC')}` : '';
  const size = Math.round(Math.min(188, room / widthOf(who))), mid = by ? 332 : 352, row = (y, s, t, face) => `<text x="${x}" y="${y}" font-family="${face}" font-size="${s}" text-anchor="middle" fill="${ink}">${esc(t)}</text>`;
  return `${row(mid - Math.max(92, size * 0.78), 46, line, 'Jost Small')}${row(mid + size * 0.24, size, who, 'Jost Film')}${by ? row(mid + Math.max(92, size * 0.78), 42, by, 'Jost Small') : ''}`;
}
/** the front of the card: its own paper, him and whoever turns up (public/weightless/cards), and the name */
export function cardSvg({ name, from, say = 'night' }, still = '') {
  const paper = name ? DECK[say].paper : '#22394c', back = still ? `<image href="${still}" width="1200" height="630"/>` : `<rect width="1200" height="630" fill="${paper}"/>${noun(WHO.indexOf('the mug'), 90, 130, 12)}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${back}${words({ name, from, ink: inkOn(paper), ...(name ? { x: 848, room: 580 } : { x: 800, room: 640 }) })}</svg>`;
}
