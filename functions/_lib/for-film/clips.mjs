/**
 * Videos to text somebody, pointcast.xyz/clips/. Each is one of the cards as a file: tap it to watch, and "send it" puts the video itself in the message.
 * /clips/get-well-soon is one of them on its own, and a phone plays it right in the message when somebody texts that link.
 */
import { esc } from '../desks.mjs';
import { PEOPLE, SHELVES, clipIds, clipOf, madeOut, playsInMessage, split } from './clip-files.mjs';
import { DECK, said } from './deck.mjs';
import { usual } from './season.mjs';
import { SITE, askPath, inScript } from './film.mjs';

const many = () => String(clipIds().length);
const cardOf = (id) => DECK[split(id).say];
/** the words, the way they're written at the end of the film: "cake or pie?", "get well soon.", "get well soon, mom." */
export const line = (id) => { const { name } = split(id), card = cardOf(id); return `${said(card)}${name && `, ${name}`}${card.mark || '.'}`; };
/** the same card as a link, which can do what a file can't: take an answer, sing any name, or go on for a whole minute */
const other = (id) => (split(id).name ? [`/for/${split(id).name}?say=${split(id).say}`, 'the long one'] : DECK[id].ask ? [askPath({ say: id }), 'with answers'] : [`/clips/for/?say=${id}`, 'with a name']);
const does = (id) => { const c = clipOf(id), [href, says] = other(id), what = esc(line(id)); return `<a class="send" href="${c.file}" download="${c.slug}.mp4" aria-label="send it: ${what}">send it</a><a href="${href}" aria-label="${says}: ${what}">${says}</a>`; };
/** what the box at the top looks through: the words, when you'd send it, who's in it, which shelf it's on, and other words somebody might try */
const ALSO = { mother: 'mom mum mama', father: 'dad papa', christmas: 'xmas', fourth: '4th', valentine: 'love', exam: 'test school', interview: 'job work', firstday: 'new job school', getwell: 'sick flu cold', soup: 'sick flu cold', gotthis: 'hard brave', stage: 'show play theater audition', unmute: 'meeting zoom work', game: 'sports team', race: 'marathon run', date: 'love', wedding: 'married marriage', engaged: 'married ring', baby: 'newborn', travels: 'trip flight airport', home: 'house moving', hard: 'sad grief', sorry: 'apology', tacos: 'food lunch dinner', cafe: 'cafe', dinner: 'food', cancelled: 'plans', night: 'sleep bed', slept: 'bed', coffee: 'morning', brother: 'bro', sister: 'sis', cat: 'pet cats', cats: 'pets', luck: 'audition' };
const KIN = { mom: 'mum mama mother', dad: 'papa father', grandma: 'grandmother nana', grandpa: 'grandfather', brother: 'bro', sister: 'sis', everybody: 'everyone all group family' };
const finds = (id, shelf) => { const c = cardOf(id), { say, name } = split(id); return [...new Set([say, name, KIN[name] || '', said(c), c.when, c.who, shelf, ALSO[say] || '', ...(c.answers || []).map(([, say]) => say)].join(' ').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(' '))].join(' '); };
const tile = (id, shelf) => { const c = clipOf(id), { name } = split(id); return `<li data-find="${esc(finds(id, shelf))}"${name && ` data-for="${name}"`}><a class="clip" href="${c.page}" data-play="${c.play}" aria-label="play: ${esc(line(id))}"><img src="${c.still}" width="480" height="600" alt="" loading="lazy" decoding="async"><i aria-hidden="true"></i></a><p class="does">${does(id)}</p></li>`; };
export const tag = (key, value) => `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${esc(value)}">`;
export const head = ({ title, og = title, about, path, still, alt, wide, extra = '' }) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>${tag('description', about)}${tag('theme-color', '#141b2c')}${tag('referrer', 'no-referrer')}<link rel="canonical" href="${SITE}${path}">
${tag('og:type', 'website')}${tag('og:site_name', 'PointCast')}${tag('og:title', og)}${tag('og:description', about)}${tag('og:url', SITE + path)}${still}${tag('og:image:alt', alt)}${tag('twitter:card', 'summary_large_image')}${tag('twitter:image', wide)}${extra}
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/weightless/jost.css"><link rel="stylesheet" href="/weightless/cards.css"></head>`;
export const credit = '<p class="fine">the rooms and the instrument are tone bloom, by antigravity. the little people are nouns, and nouns are cc0.</p>';

const SHORT = { ask: 'talking', plan: 'plans', how: 'checking in', back: 'answers' }; // what the links at the top call them
export function clipsPage(now) {
  const picture = `${SITE}/weightless/clips/card.jpg`, about = `${many()} short videos with sound, ready to text. happy birthday, mom. get well soon, grandpa. tacos? tap one to watch it, and send the video itself.`, theirs = madeOut.filter(clipOf), names = PEOPLE.filter((name) => theirs.some((id) => split(id).name === name)), shelves = Object.entries(SHELVES).map(([key, [name, ids]]) => [key, name, ids.filter(clipOf)]).filter(([, , ids]) => ids.length);
  return `${head({ title: 'videos to text somebody', about, path: '/clips/', still: `${tag('og:image', picture)}${tag('og:image:width', '1200')}${tag('og:image:height', '630')}`, wide: picture, alt: 'Five video stills in a row, each with a little pixel character or two and a line of words.' })}
<body class="clips"><main><header><h1>videos</h1><p class="lead">${many()} to text somebody, about twenty seconds each, with sound. tap one to watch it. send it, and the video itself lands in the text.</p>${usual(now) === 'newyear' ? '<p class="lead"><a class="ghost" href="/newyear/">new year’s: when is it midnight there?</a></p>' : ''}<p class="lead"><a class="ghost" href="/films/">little painted ones, a few seconds each</a></p>
<form id="find" role="search" hidden><label for="q" class="sr">find one</label><input id="q" type="search" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search" placeholder="mom, dentist, parking"></form>
<nav class="jump" aria-label="jump to">${names.length ? '<a href="#k-name">with a name</a>' : ''}${shelves.map(([key, name]) => `<a href="#k-${key}">${esc(SHORT[key] || name)}</a>`).join('')}</nav></header>
<p id="told" class="fine" role="status"></p>
${names.length ? `<section aria-labelledby="k-name"><h2 id="k-name">with a name on it</h2><p class="whose" role="group" aria-label="who it’s for">${names.map((name, i) => `<button type="button" data-name="${name}" aria-pressed="${!i}">${name}</button>`).join('')} <a href="/clips/for/">any other name</a></p><ul class="reel">${theirs.map((id) => tile(id, '')).join('')}</ul></section>\n` : ''}${shelves.map(([key, name, ids]) => `<section aria-labelledby="k-${key}"><h2 id="k-${key}">${esc(name)}</h2>${key === 'ask' ? '<p class="note">a video can’t take an answer. “with answers” is a link instead, and they tap one.</p>' : ''}<ul class="reel">${ids.map((id) => tile(id, name)).join('')}</ul></section>`).join('\n')}
<footer><p class="fine">“with a name” makes a new one. type anybody’s name and your phone draws the video itself.</p><p><a class="ghost" href="/cards/">all the cards</a> <a class="ghost" href="/sign/">one everybody signs</a> <a class="ghost" href="/hi/">everything else you can send</a></p>${credit}</footer></main>
<script src="/weightless/clips.js"></script></body></html>`;
}

export function clipPage(id) {
  const c = clipOf(id), card = cardOf(id), words = line(id), t = playsInMessage(id, SITE), [href, says] = other(id), about = card.ask ? 'a question, as a short video with sound. send it to somebody.' : `a short video with sound${card.song ? `, to the tune of ${card.song}` : ''}. send it to somebody.`;
  const data = { '@context': 'https://schema.org', '@type': 'VideoObject', name: words, description: about, thumbnailUrl: SITE + c.still, contentUrl: SITE + c.file, uploadDate: '2026-12-25T18:00:00-08:00' };
  return `${head({ title: `${words.replace(/\.$/, '')} · a video to text somebody`, og: words, about, path: c.page, still: t.still, extra: t.video, wide: `${SITE}/og/clips/${c.slug}.png`, alt: `${words} ${card.sides ? `Two little Nouns side by side: ${card.who}.` : 'A little Noun with a coffee mug for a head.'}` })}
<body class="clips one"><main><h1 class="sr">${esc(words)}</h1><video id="one" src="${c.play}" poster="${c.still}" width="720" height="900" controls playsinline preload="metadata"></video>
<p class="row does"><a class="send go" href="${c.file}" download="${c.slug}.mp4">send it</a><a class="ghost" href="${href}">${says}</a></p><p id="told" class="fine" role="status"></p>
<footer><p><a class="ghost" href="/clips/">all ${many()} of them</a></p>${credit}</footer></main>
<script type="application/ld+json">${inScript(data)}</script><script src="/weightless/clips.js"></script></body></html>`;
}
