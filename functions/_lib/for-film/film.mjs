/**
 * "a small film for somebody", pointcast.xyz/for/: the page around the film, and the picture a text message shows.
 * The film itself is public/weightless/film.js, which turns the letters of a name into the tune.
 * The name lives in the link and nowhere else. Nothing here, or in the film, writes it down.
 */
import { badWords, esc } from '../desks.mjs';
import { WHO, noun } from '../office-day/core.js';
import { answering } from './asks.mjs';
import { CAST, COLORS, PARTS } from './cast.mjs';
import { DECK, IDS, SETS, front, isCard, isSet, said } from './deck.mjs';
import { playsInMessage } from './clip-files.mjs';

export const SITE = 'https://pointcast.xyz';
export const SAYS = IDS;
/** the endings the maker offers first. The rest are on the rack at /cards/ */
const QUICK = ['night', 'christmas', 'birthday', 'thanks', 'thinking'];
export const NAME_MAX = 24;
/** what's playing: a card, or an answer to one that asks */
export const viewOf = ({ say, a }) => (a && answering(say, a)) || DECK[say];
export const stillFor = (film) => `/weightless/card${film.name || film.solo ? `s/${viewOf(film).cast || film.say}` : ''}.jpg`;
/** a Noun's pixels, the way film.js and the rack read them: its colors, then body, accessory, head and glasses */
export function nounOf(id) {
  const parts = CAST[id].map((i) => PARTS[i]), used = new Set();
  for (const p of parts) for (let i = 14; i < p.length; i += 4) used.add(parseInt(p.slice(i, i + 2), 16));
  return [Object.fromEntries([...used].filter(Boolean).map((i) => [i, `#${COLORS[i]}`])), parts];
}
export const forFilm = (c) => {
  const { id, words, song, tune, way, sky, weather, ask, mark, both, sides, sings, slug } = c, pair = sides ? [`${id}-${c.answers[0][0]}`, `${id}-${c.answers[1][0]}`] : null;
  return { id, words, song, tune, way, sky, weather, noun: nounOf(pair ? pair[1] : c.cast || id), ...(pair && { host: nounOf(pair[0]), sides }), ...((ask || both) && { ask, mark, both, sings, slug, answers: c.kind === 'answer' ? c.answers.map((r) => [r, said(DECK[r])]) : c.answers }) };
};
/** a video goes through one room, whichever the letters land on, so two people don't get the same one */
export const roomFor = (say, name) => { const way = DECK[say].way; return way[[...`${say}.${name}`].reduce((n, c) => n + c.codePointAt(0), 0) % way.length]; };
/** about how long it runs */
export const long = (c) => (c.way.length < 2 ? 'fifteen seconds' : c.way.length < 4 ? 'forty seconds' : 'one minute');
/** JSON that is safe inside a script tag */
export const inScript = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

/** Letters, numbers and . ' & + - only, in lower case. film.js cleans names the same way. */
export const cleanName = (raw) => [...String(raw ?? '').normalize('NFKC').replace(/[^\p{L}\p{M}\p{N} .'’&+-]/gu, '').replace(/(\p{M}{2})\p{M}+/gu, '$1').replace(/\s+/g, ' ').trimStart()].slice(0, NAME_MAX).join('').toLowerCase();
/** "mom & dad", "jo + sam", "mom and dad": two to four names each get a tune of their own. film.js splits them the same way. */
export const castOf = (name) => { const each = name.split(/\s*[&+]\s*|\s+and\s+/).filter((s) => /[\p{L}\p{N}]/u.test(s)); return each.length > 1 && each.length < 5 ? each : [name]; };
export const isDuet = (name) => castOf(name).length > 1;
export const nameOr = (raw, other) => { const n = cleanName(raw).trim(); return !/[\p{L}\p{N}]/u.test(n) ? '' : badWords(n) ? other : n; };
const plain = (s) => { try { return decodeURIComponent(s); } catch { return ''; } };

/** /for/mom_&_dad?say=christmas&from=alex, and the same for its picture at /og/for/mom_&_dad.png?from=alex. a is an answer, to a card that asks */
export function readFilm(href) {
  const url = new URL(href), parts = url.pathname.replace(/^(\/og)?\/for(?=\/|$)/, '').replace(/\.png$/, '').split('/').filter(Boolean), q = url.searchParams, say = isCard(q.get('say')) ? q.get('say') : 'night', a = q.get('a');
  return { name: nameOr(plain(parts[0] ?? '').replace(/_/g, ' '), 'someone'), from: nameOr(q.get('from'), ''), say, ...(a && answering(say, a) && { a }), box: readBox(q.get('box')), deep: parts.length > 1, ...(q.has('reel') && { reel: true }) };
}
/** /icebreakers/cake-or-pie, the same question for nobody in particular. ?a=pie&from=sam is somebody's answer to it. for= is who the page of questions is asking */
const SLUGS = new Map(IDS.filter((id) => DECK[id].ask).map((id) => [DECK[id].slug, id]));
export function readAsk(href) {
  const url = new URL(href), parts = url.pathname.replace(/^(\/og)?\/icebreakers(?=\/|$)/, '').replace(/\.png$/, '').split('/').filter(Boolean), q = url.searchParams, say = SLUGS.get(parts[0]) || '', a = q.get('a');
  return { name: '', solo: true, say, from: nameOr(q.get('from'), ''), to: nameOr(q.get('for'), ''), ...(say && a && answering(say, a) && { a }), box: null, deep: parts.length > 1 || (parts.length === 1 && !say) };
}
export const slug = (name) => encodeURIComponent(name.replace(/ /g, '_'));

/** A box is a ready-made set ("brother") or a list of cards ("birthday.night.slice"). Anything else is no box. */
export function readBox(raw) {
  if (!raw) return null; if (isSet(raw)) return { key: raw, name: SETS[raw].name, cards: SETS[raw].cards };
  const cards = [...new Set(String(raw).slice(0, 1200).split('.'))].filter(isCard); return cards.length ? { key: cards.join('.'), name: '', cards } : null;
}
/** /cards/juniper?set=brother&from=alex */
export const boxPath = ({ name, from, box }) => `/cards/${slug(name)}?${new URLSearchParams({ set: box.key, ...(from && { from }) })}`;
export const askPath = ({ from, say, a }) => { const q = new URLSearchParams({ ...(a && { a }), ...(from && { from }) }).toString(); return `/icebreakers/${DECK[say].slug}${q && `?${q}`}`; };
export const filmPath = ({ name, from, say, a, box }) => { const q = new URLSearchParams({ ...(say !== 'night' && { say }), ...(a && { a }), ...(from && { from }), ...(box && { box: box.key }) }).toString(); return `/for/${name ? slug(name) + (q && `?${q}`) : say !== 'night' ? `?say=${say}` : ''}`; };

const chip = (id, on) => `<label><input type="radio" name="say" value="${id}"${on ? ' checked' : ''}><span>${esc(said(DECK[id]))}</span></label>`;
const opening = (film, view) => { const { name, from, solo } = film; return solo ? (view.ask ? ['a question for', 'you'] : ['an answer from', from || 'somebody']) : [view.ask ? 'a question for' : view.both ? 'an answer for' : 'a small film for', '']; };
const body = (film, view) => { const { say, box, solo } = film, offer = QUICK.includes(say) ? QUICK : [say, ...QUICK], [small, big] = opening(film, view); return `<canvas id="glStage" aria-hidden="true"></canvas><canvas id="fxStage" aria-hidden="true"></canvas><div id="glow2" class="glow" aria-hidden="true" hidden></div><canvas id="noun2" class="noun" aria-hidden="true" hidden></canvas><div id="glow" class="glow" aria-hidden="true"></div><canvas id="noun" class="noun" aria-hidden="true"></canvas><canvas id="wx" aria-hidden="true"></canvas><div id="spells"></div><div id="stage"></div>
<p id="title" aria-hidden="true">weightless<small>for <span data-name></span></small></p>
<main>
<section class="open"><p class="small">${small}</p>${big ? `<h1 class="solo">${esc(big)}</h1>${view.ask ? '<p class="from" data-from></p>' : ''}` : '<h1 data-name></h1><p class="from" data-from></p>'}${box ? `<p class="fine when">${esc(front(DECK[say]))}</p>` : ''}<button id="play" class="go" type="button">play</button><p class="fine">${long(view)}, with sound</p></section>
<section class="make"><form id="make" novalidate>
<label class="small" for="who">a small film for</label><input id="who" maxlength="24" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="a name, or two">
<fieldset><legend class="sr">what it says at the end</legend>${offer.map((id) => chip(id, id === say)).join('')}<a href="/cards/">${IDS.length - offer.length} more</a></fieldset>
<div class="by"><label for="from">from</label><input id="from" maxlength="24" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="you, if you like"></div>
<div class="row"><button class="go" type="submit">watch it</button><button id="send" class="ghost" type="button">send it</button></div>
<p id="told" class="fine" role="status"></p><p class="fine">the letters become the tune. two names, like mom &amp; dad, sing together. they stay in the link, and nobody keeps a list.</p></form></section>
<section class="after"><p class="from" data-from></p><div id="answers" class="row" hidden></div><div class="row"><button id="again" class="ghost" type="button">again</button><button id="another" class="go" type="button">make one for someone</button><button id="send-now" class="go" type="button">send it</button></div><p id="sent" class="fine" role="status"></p><p id="tune" class="fine"></p></section>
</main><button id="mute" type="button" aria-pressed="false">sound on</button><p id="said-it" class="sr" role="status"></p>
<noscript><p style="position:fixed;inset:auto 0 12%;text-align:center">this film needs javascript switched on.</p></noscript>`; };

/** what it's called in a text message */
export function titleOf(film) { const { name } = film, v = viewOf(film); return v.ask ? `${said(v)}${name ? `, ${name}` : ''}${v.mark}` : v.both ? `${said(v)}${name ? `${/[?!.]$/.test(v.words) ? '' : ','} ${name}` : ''}` : `a small film for ${name || 'someone'}`; }
export function page(film) {
  const { name, from, say, a, box = null, solo = false } = film, view = viewOf(film), duet = isDuet(name), title = titleOf(film), whole = `${long(view)}, with sound.`;
  const about = view.ask ? `${whole} ${view.answers.length ? `then tap your answer${from ? `, and one goes back to ${from}` : ' and send it back'}.` : `then go tell ${from || 'somebody'}.`}` : view.both ? `${from ? `from ${from}. ` : ''}${whole} ${from && name ? 'the tune is both your names.' : ''}`.trim() : duet ? `${whole} each name is a tune, and they end up singing together.` : name ? `${whole} the letters of the name are the tune.` : 'type a name, or two. the letters become the tune of a one-minute film, and you text them the link.';
  const link = SITE + (solo ? askPath({ from, say, a }) : filmPath({ name, from, say, a })), picture = solo ? `${SITE}/og${askPath({ from, say, a }).replace(/(?=\?|$)/, '.png')}` : `${SITE}/og/for/${slug(name || 'someone')}.png${name ? `?${new URLSearchParams({ say, ...(a && { a }), ...(from && { from }) })}` : ''}`; // the card picks who floats beside him, so the picture needs it
  const tag = (key, value) => `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${esc(value)}">`, moves = solo && view.ask && !a && !from ? playsInMessage(say, SITE) : null, cards = Object.fromEntries((solo || (name && box) || view.kind === 'answer' ? [say] : [...new Set([say, ...QUICK])]).map((id) => [id, forFilm(id === say ? view : DECK[id])]));
  if (film.reel) cards[say].way = [roomFor(say, name)];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>${tag('description', about)}${tag('theme-color', '#141b2c')}${tag('referrer', 'no-referrer')}${name || (solo && (a || from)) ? tag('robots', 'noindex') : `<link rel="canonical" href="${SITE}${solo ? askPath({ say }) : '/for/'}">`}
${tag('og:type', 'website')}${tag('og:site_name', 'PointCast')}${tag('og:title', title)}${tag('og:description', about)}${tag('og:url', link)}${moves ? moves.still + moves.video : `${tag('og:image', picture)}${tag('og:image:width', '1200')}${tag('og:image:height', '630')}`}${tag('og:image:alt', view.sides ? `${title} Two little Nouns side by side: ${view.who}.` : `${title}. A little Noun with a coffee mug for a head${name || solo ? `, beside ${view.who}` : ' floats in the night'}.`)}${tag('twitter:card', 'summary_large_image')}${tag('twitter:image', picture)}
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/weightless/jost.css"><link rel="stylesheet" href="/weightless/film.css"></head>
<body data-mode="${name || solo ? 'open' : 'make'}" data-for="${esc(name)}" data-by="${esc(from)}" data-say="${say}"${name && box ? ` data-box="${esc(boxPath({ name, from, box }))}"` : ''}>
${body({ ...film, box: name && box }, view)}<script type="application/json" id="cards">${inScript(cards)}</script>${film.reel ? '<script src="/weightless/reel.js"></script>' : ''}<script src="/weightless/film.js"></script></body></html>`;
}

/* ---- the picture. Jost has Latin and Cyrillic letters; a name in any other alphabet is spelled right in the film, and the picture says "you" ---- */
const WIDE = { ' ': 30, '?': 42, '!': 26, ',': 27, '&': 68, "'": 26, '’': 26, '+': 59, '-': 21, '.': 28, 1: 43, a: 46, c: 48, e: 51, f: 28, i: 23, j: 22, k: 41, l: 21, m: 74, r: 32, s: 40, t: 22, v: 43, w: 66, x: 40, y: 43, z: 45 };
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
/** a whole question, as big as it fits on the right of the picture, in lines of about the same length */
export function lettering({ text, from, ink, x = 848, room = 580, high = 400 }) {
  const wrap = (w, size) => text.split(' ').reduce((lines, word) => { const next = lines.length ? `${lines.at(-1)} ${word}` : word; if (lines.length && widthOf(next) * size <= w) lines[lines.length - 1] = next; else lines.push(word); return lines; }, []), wide = (lines) => Math.max(...lines.map(widthOf));
  let size = 132, lines = wrap(room, size); while (size > 40 && (lines.length * size * 1.1 > high || wide(lines) * size > room)) { size -= 4; lines = wrap(room, size); }
  for (let w = room; w > 200; w -= 12) { const tighter = wrap(w, size); if (tighter.length > lines.length) break; lines = tighter; }
  const by = from && drawable(from) ? `from ${from.normalize('NFC')}` : '', step = size * 1.1, top = 322 - (by ? 34 : 0) - ((lines.length - 1) * step) / 2 + size * .3, row = (y, s, t, face) => `<text x="${x}" y="${y.toFixed(1)}" font-family="${face}" font-size="${s}" text-anchor="middle" fill="${ink}">${esc(t)}</text>`;
  return lines.map((l, i) => row(top + i * step, size, l, 'Jost Film')).join('') + (by ? row(top + (lines.length - 1) * step + Math.max(74, size * .8), 42, by, 'Jost Small') : '');
}
/** the front of the card: its own paper, him and whoever turns up (public/weightless/cards), and the name. A question or an answer is lettered whole */
export function cardSvg(film, still = '') {
  const { name = '', from = '', say = 'night', solo = false } = film, view = viewOf({ ...film, say }), paper = name || solo ? view.paper : '#22394c', back = still ? `<image href="${still}" width="1200" height="630"/>` : `<rect width="1200" height="630" fill="${paper}"/>${noun(WHO.indexOf('the mug'), 90, 130, 12)}`, ink = inkOn(paper);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${back}${view.ask || view.both || solo ? lettering({ text: view.ask || view.both ? titleOf({ ...film, say, name: name && drawable(name) ? name.normalize('NFC') : '' }) : `${said(view)}${film.made ? `, ${film.made}` : ''}.`, from, ink }) : words({ name, from, ink, ...(name ? { x: 848, room: 580 } : { x: 800, room: 640 }) })}</svg>`;
}
