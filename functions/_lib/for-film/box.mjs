/**
 * The card rack, pointcast.xyz/cards/, and the box of cards you text to somebody, pointcast.xyz/cards/juniper?set=brother&from=alex.
 * Every card in a box is a link to a small film made for that name. The box lives in its link: nothing here writes a name down.
 * Which cards have been opened is the browser's own memory of links it has visited, not ours.
 */
import { esc } from '../desks.mjs';
import { CAST, COLORS, PARTS } from './cast.mjs';
import { clipOf } from './clip-files.mjs';
import { DECK, IDS, KINDS, SETS, front, isSet, said } from './deck.mjs';
import { dayThere, questionOn } from './today.mjs';
import { NAME_MAX, SITE, askPath, boxPath, filmPath, inkOn, isDuet, long, readBox, readFilm, slug, inScript, words } from './film.mjs';

/** /cards/juniper?set=brother&from=alex, and its picture at /og/cards/juniper.png */
export function readCards(href) {
  const url = new URL(href), set = url.searchParams.get('set'); url.pathname = url.pathname.replace(/^(\/og)?\/cards(?=\/|$)/, '/for'); url.searchParams.set('box', set || '');
  const { name, from, box, deep } = readFilm(url.href); return { name, from, deep, box: box || readBox('nobody') };
}

/* ---- a Noun as a drawing: runs of the same color become one path ---- */
const DRAWN = new Map();
export function drawNoun(id) {
  if (DRAWN.has(id)) return DRAWN.get(id);
  const grid = Array.from({ length: 32 }, () => Array(32).fill(0));
  for (const hex of CAST[id].map((i) => PARTS[i])) { const b = hex.slice(2).match(/../g).map((h) => parseInt(h, 16)), [, top, right, , left] = b; let x = left, y = top; for (let i = 5; i < b.length; i += 2) for (let n = 0; n < b[i]; n++) { if (b[i + 1] && y < 32 && x < 32) grid[y][x] = b[i + 1]; if (++x >= right) { x = left; y++; } } }
  const paths = {}; for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { const c = grid[y][x]; if (!c) continue; let w = 1, h = 1; while (x + w < 32 && grid[y][x + w] === c) w++; while (y + h < 32 && grid[y + h].slice(x, x + w).every((v) => v === c)) h++; for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) grid[j][i] = 0; (paths[c] ??= []).push(`M${x} ${y}h${w}v${h}h-${w}z`); }
  const art = Object.entries(paths).map(([c, d]) => `<path fill="#${COLORS[c]}" d="${d.join('')}"/>`).join(''); DRAWN.set(id, art); return art;
}
/** who's on the front: one Noun, or the two sides of a question */
const onFront = (id) => { const c = DECK[id]; return c?.sides ? c.answers.map(([key]) => `${id}-${key}`) : [id]; };
const picture = (id) => onFront(id).map((key) => `<svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">${drawNoun(key)}</svg>`).join('');
export const tilt = (id) => (((id.charCodeAt(0) * 7 + id.length * 13 + id.charCodeAt(id.length - 1) * 3) % 9) - 4) * .42;
const MUG = `<svg class="mug" viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">${drawNoun('host')}</svg>`;

const card = (id, href, mark = '') => { const c = DECK[id]; return `<li><a class="card${c.ask ? ' asks' : ''}${c.sides ? ' two' : ''}" href="${esc(href)}" data-id="${id}" style="--paper:${c.paper};--ink:${inkOn(c.paper)};--tilt:${tilt(id).toFixed(2)}deg"><span class="inside" aria-hidden="true"><i>press play</i></span><span class="cover"><span class="when">${esc(front(c))}</span><span class="seen" aria-hidden="true">${mark}</span>${picture(id)}</span></a>`; };
const head = ({ title, about, link, picture, alt, index }) => { const tag = (key, value) => `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${esc(value)}">`; return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>${tag('description', about)}${tag('theme-color', '#141b2c')}${tag('referrer', 'no-referrer')}${index ? `<link rel="canonical" href="${link}">` : tag('robots', 'noindex')}
${tag('og:type', 'website')}${tag('og:site_name', 'PointCast')}${tag('og:title', title)}${tag('og:description', about)}${tag('og:url', link)}${tag('og:image', picture)}${tag('og:image:width', '1200')}${tag('og:image:height', '630')}${tag('og:image:alt', alt)}${tag('twitter:card', 'summary_large_image')}${tag('twitter:image', picture)}
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/weightless/jost.css"><link rel="stylesheet" href="/weightless/cards.css"></head>`; };

/** what somebody sees when they're sent a box */
export function boxPage({ name, from, box }) {
  const n = box.cards.length, title = `a box of small films for ${name}`, runs = [...new Set(box.cards.map((id) => long(DECK[id])))], each = runs.length > 1 ? 'a minute or less' : runs[0].replace('one', 'about a'), about = n === 1 ? `just the one, ${each} long, with sound. open it when you need it.` : `${n} of them, ${each} each, with sound. ${box.cards.every((id) => DECK[id].ask) ? 'answer them whenever you like' : 'open them when you need them'}.`;
  return `${head({ title, about, link: SITE + boxPath({ name, from, box }), picture: `${SITE}/og/cards/${slug(name)}.png?${new URLSearchParams({ set: box.key, ...(from && { from }) })}`, alt: `${title}. Six greeting cards, each with a little pixel character on the front.` })}
<body class="box"><main><header>${MUG}<p class="small">a box of small films for</p><h1>${esc(name)}</h1>${from ? `<p class="from">from ${esc(from)}</p>` : ''}<p class="fine">${about}</p></header>
<ul class="cards">${box.cards.map((id) => `${card(id, filmPath({ name, from, say: id, box }))}</li>`).join('')}</ul>
<footer><p class="fine">the letters of ${isDuet(name) ? 'each' : 'the'} name are the tune. it stays in the link, and nobody keeps a list.</p><p><a class="ghost" href="/cards/">make a box for someone</a></p></footer></main>
<script src="/weightless/cards.js"></script></body></html>`;
}

/** the rack: all of them, and a box to put some in */
export function rackPage() {
  const title = 'a hundred and some cards', about = 'each one is a small film, and the letters of a name are the tune. put some in a box and text it to somebody, as one link.';
  const sets = Object.entries(SETS), under = (c) => (c.answers?.length && c.ask ? c.answers.map(([, say]) => say).join(' / ') : c.ask ? 'they tell you' : '');
  return `${head({ title: 'a hundred and some cards, all of them small films', about, link: `${SITE}/cards/`, picture: `${SITE}/og/cards/rack.png?n=${IDS.length}`, alt: 'Six greeting cards, each with a little pixel character on the front.', index: true })}
<body class="rack"><main><header>${MUG}<h1>${title}</h1><p class="lead">${about}</p>
<form id="who" novalidate><p class="names"><label>for <input id="name" maxlength="${NAME_MAX}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="a name, or two"></label> <label>from <input id="from" maxlength="${NAME_MAX}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="you"></label></p>
<fieldset><legend>start with</legend>${sets.map(([key, s]) => `<label><input type="radio" name="set" value="${key}"><span>${esc(s.name)}</span></label>`).join('')}</fieldset></form></header>
${Object.entries(KINDS).map(([kind, name]) => `<section aria-labelledby="k-${kind}"><h2 id="k-${kind}">${esc(name)}</h2>${kind === 'ask' ? '<p class="note">short ones that ask. they tap an answer and one comes back to you. <a href="/icebreakers/">send just one</a></p>' : ''}<ul class="cards">${IDS.filter((id) => DECK[id].kind === kind).map((id) => { const c = DECK[id]; return `${card(id, c.ask ? askPath({ say: id }) : filmPath({ name: '', from: '', say: id }), 'in the box')}<p class="says">${c.ask ? `<small>${esc(under(c))}</small>` : `${esc(said(c))}<small>${esc(c.both ? 'both your names' : c.song || 'their own name, sung again')}</small>`}</p></li>`; }).join('')}</ul></section>`).join('\n')}
<footer><p><a class="ghost" href="/sign/">one everybody signs</a> <a class="ghost" href="/clips/">as videos</a> <a class="ghost" href="/pass/">pass a song around</a></p><p class="fine">tap a card to put it in the box. names stay in the link, and nobody keeps a list.</p><p class="fine">the rooms and the instrument are tone bloom, by antigravity. the little people are nouns, and nouns are cc0. the old tunes belong to everybody.</p></footer></main>
<div id="bar" hidden><p id="count" role="status"></p><a id="look" class="ghost" href="/cards/">look inside</a><button id="send" class="go" type="button">send it</button></div>
<script type="application/json" id="sets">${inScript(Object.fromEntries(sets.map(([key, s]) => [key, s.cards])))}</script><script src="/weightless/cards.js"></script></body></html>`;
}

export const standing = (id, w, h) => { const who = onFront(id), k = (who.length > 1 ? w * .58 : w * .92) / 32; return who.map((key, i) => `<g transform="translate(${(who.length > 1 ? (i ? w * .44 : w * -.02) : w * .04).toFixed(1)} ${(h - 32 * k).toFixed(1)}) scale(${k.toFixed(3)})" shape-rendering="crispEdges">${drawNoun(key)}</g>`).join(''); };
/* ---- the picture: up to six of the cards, laid out on a table, and who they're for ---- */
const LAID = { 1: [1, 300], 2: [2, 226], 3: [3, 156], 4: [2, 186], 5: [3, 152], 6: [3, 152] }; // how many: columns, and how wide a card is
export function boxSvg({ name, from, box, rack = { name: `${IDS.length} cards`, line: 'all of them small films', size: 520 } }) {
  const all = box.cards, pick = all.length < 7 ? all : [0, 1, 2, 3, 4, 5].map((i) => all[Math.round((i / 5) * (all.length - 1))]), n = pick.length, [cols, w] = LAID[n], h = Math.round(w * 1.4), gap = 17, rows = Math.ceil(n / cols);
  const cards = pick.map((id, i) => { const c = DECK[id], r = Math.floor(i / cols), inRow = r === rows - 1 ? n - r * cols : cols, cx = 280 + (i % cols - (inRow - 1) / 2) * (w + gap), cy = 315 + (r - (rows - 1) / 2) * (h + gap + 5); return `<g transform="translate(${cx.toFixed(1)} ${cy}) rotate(${(tilt(id) * 1.5).toFixed(2)}) translate(${-w / 2} ${-h / 2})"><rect x="5" y="9" width="${w}" height="${h}" rx="10" fill="#070b18" opacity=".32"/><rect x="3" y="2" width="${w}" height="${h}" rx="10" fill="#fff8e8"/><rect width="${w}" height="${h}" rx="10" fill="${c.paper}"/><rect width="5" height="${h}" rx="2.5" fill="#000" opacity=".1"/>${standing(id, w, h)}</g>`; }).join('');
  const stars = Array.from({ length: 60 }, (_, i) => { const x = Math.round(((i * .61803 + .13) % 1) * 1200), y = Math.round(((i * .75488 + .07) % 1) * 600), z = i % 6 ? 3 : 5; return `<rect x="${x}" y="${y}" width="${z}" height="${z}" fill="#fff8e8" opacity="${(.12 + (i % 4) * .09).toFixed(2)}"/>`; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><defs><linearGradient id="n" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#151d33"/><stop offset=".6" stop-color="#2b3a63"/><stop offset="1" stop-color="#6d5b86"/></linearGradient></defs><rect width="1200" height="630" fill="url(#n)"/>${stars}${cards}${name ? words({ name, from, line: 'a box of small films for', x: 848, room: 580 }) : words({ name: rack.name, from: '', line: rack.line, x: 848, room: rack.size })}</svg>`;
}

/* ---- the page of questions, pointcast.xyz/icebreakers/ : one big card at a time, and three ways to send it ---- */
export function askPage({ to = '', from = '' }, first = questionOn(dayThere())) {
  const ids = IDS.filter((id) => DECK[id].ask), about = 'a question, as a fifteen-second film. text it to somebody. they tap an answer, and one comes back to you.';
  const field = (id, label, value, hint) => `<label>${label} <input id="${id}" value="${esc(value)}" maxlength="${NAME_MAX}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="${hint}"></label>`;
  return `${head({ title: 'icebreakers', about, link: `${SITE}/icebreakers/`, picture: `${SITE}/og/icebreakers/all.png?n=${ids.length}`, alt: 'Six cards, each with a question and a little pixel character or two.', index: !to && !from })}
<body class="ask"><main><header><h1>icebreakers</h1><p class="lead">${about}</p></header>
<p id="today" class="fine" data-id="${first}">today’s question</p>
<div id="big">${card(first, askPath({ say: first })).replace('<li>', '')}</div>
<div class="row"><a id="text" class="go" href="sms:?&amp;body=${encodeURIComponent(SITE + askPath({ say: first }))}">text it</a><a id="post" class="go" target="_blank" rel="noopener" href="https://x.com/intent/post?url=${encodeURIComponent(SITE + askPath({ say: first }))}">post it</a><button id="next" class="ghost" type="button">another</button></div>
<p class="names">${field('name', 'for', to, 'anybody')} ${field('from', 'from', from, 'you')}</p>
<p class="ways"><a id="watch" href="${askPath({ say: first })}">watch it first</a> <button id="copy" type="button">copy the link</button> <a id="clip" href="/icebreakers/" hidden>save the video</a></p><p id="told" class="fine" role="status"></p>
${Object.entries({ ask: 'to get talking', plan: 'to make a plan', how: 'to check in' }).map(([kind, name]) => `<section aria-labelledby="k-${kind}"><h2 id="k-${kind}">${name}</h2><ul class="cards">${ids.filter((id) => DECK[id].kind === kind).map((id) => `${card(id, askPath({ say: id }))}</li>`).join('')}</ul></section>`).join('\n')}
<footer><p class="fine">put a name on it and the letters of their name are the tune. the answer that comes back sings both your names. they stay in the link, and nobody keeps a list.</p><p><a class="ghost" href="/cards/">all the cards</a> <a class="ghost" href="/sign/">one everybody signs</a> <a class="ghost" href="/clips/">videos</a> <a class="ghost" href="/films/#ask">painted ones</a></p><p class="fine">the rooms and the instrument are tone bloom, by antigravity. the little people are nouns, and nouns are cc0.</p></footer></main>
<script type="application/json" id="asks">${inScript(Object.fromEntries(ids.map((id) => [id, { slug: DECK[id].slug, title: front(DECK[id]), ...(clipOf(id) && { clip: 1 }) }])))}</script><script src="/weightless/ask.js"></script></body></html>`;
}
