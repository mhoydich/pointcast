/**
 * Videos to text somebody, pointcast.xyz/clips/. Each is one of the cards as a file: tap it to watch, and "send it" puts the video itself in the message.
 * /clips/get-well-soon is one of them on its own, and a phone plays it right in the message when somebody texts that link.
 */
import { esc } from '../desks.mjs';
import { SHELVES, clipIds, clipOf, playsInMessage } from './clip-files.mjs';
import { DECK, said } from './deck.mjs';
import { SITE, askPath, inScript } from './film.mjs';

const COUNT = { 24: 'two dozen' }, many = () => { const n = clipIds().length; return COUNT[n] || String(n); };
/** the words, the way they're written at the end of the film: "cake or pie?", "get well soon." */
export const line = (id) => `${said(DECK[id])}${DECK[id].mark || '.'}`;
/** the same card as a link, which can do two things a file can't: take an answer, or sing a name */
const other = (id) => (DECK[id].ask ? [askPath({ say: id }), 'with answers'] : [`/for/?say=${id}`, 'with a name']);
const does = (id) => { const c = clipOf(id), [href, says] = other(id), what = esc(line(id)); return `<a class="send" href="${c.file}" download="${c.slug}.mp4" aria-label="send it: ${what}">send it</a><a href="${href}" aria-label="${says}: ${what}">${says}</a>`; };
const tile = (id) => { const c = clipOf(id); return `<li><a class="clip" href="${c.page}" data-play="${c.play}" aria-label="play: ${esc(line(id))}"><img src="${c.still}" width="480" height="600" alt="" loading="lazy" decoding="async"><i aria-hidden="true"></i></a><p class="does">${does(id)}</p></li>`; };
const tag = (key, value) => `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${esc(value)}">`;
const head = ({ title, og = title, about, path, still, alt, wide, extra = '' }) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>${tag('description', about)}${tag('theme-color', '#141b2c')}${tag('referrer', 'no-referrer')}<link rel="canonical" href="${SITE}${path}">
${tag('og:type', 'website')}${tag('og:site_name', 'PointCast')}${tag('og:title', og)}${tag('og:description', about)}${tag('og:url', SITE + path)}${still}${tag('og:image:alt', alt)}${tag('twitter:card', 'summary_large_image')}${tag('twitter:image', wide)}${extra}
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/weightless/jost.css"><link rel="stylesheet" href="/weightless/cards.css"></head>`;
const credit = '<p class="fine">the rooms and the instrument are tone bloom, by antigravity. the little people are nouns, and nouns are cc0.</p>';

export function clipsPage() {
  const picture = `${SITE}/weightless/clips/card.jpg`, about = `${many()} short videos with sound, ready to text. get well, break a leg, cake or pie. tap one to watch it, and send the video itself.`;
  return `${head({ title: 'videos to text somebody', about, path: '/clips/', still: `${tag('og:image', picture)}${tag('og:image:width', '1200')}${tag('og:image:height', '630')}`, wide: picture, alt: 'Five video stills in a row, each with a little pixel character or two and a line of words.' })}
<body class="clips"><main><header><h1>videos</h1><p class="lead">${many()} to text somebody, about twenty seconds each, with sound. tap one to watch it. send it, and the video itself lands in the text.</p></header>
<p id="told" class="fine" role="status"></p>
${Object.entries(SHELVES).map(([key, [name, ids]]) => `<section aria-labelledby="k-${key}"><h2 id="k-${key}">${esc(name)}</h2>${key === 'ask' ? '<p class="note">a video can’t take an answer. “with answers” sends a link instead, and they tap one.</p>' : ''}<ul class="reel">${ids.filter(clipOf).map(tile).join('')}</ul></section>`).join('\n')}
<footer><p class="fine">a video doesn’t know anybody’s name either. “with a name” makes one that sings theirs.</p><p><a class="ghost" href="/cards/">all hundred cards</a> <a class="ghost" href="/pass/">pass a song around</a></p>${credit}</footer></main>
<script src="/weightless/clips.js"></script></body></html>`;
}

export function clipPage(id) {
  const c = clipOf(id), card = DECK[id], words = line(id), t = playsInMessage(id, SITE), [href, says] = other(id), about = card.ask ? 'a question, as a short video with sound. send it to somebody.' : `a short video with sound${card.song ? `, to the tune of ${card.song}` : ''}. send it to somebody.`;
  const data = { '@context': 'https://schema.org', '@type': 'VideoObject', name: words, description: about, thumbnailUrl: SITE + c.still, contentUrl: SITE + c.file, uploadDate: '2026-12-25T18:00:00-08:00' };
  return `${head({ title: `${words.replace(/\.$/, '')} · a video to text somebody`, og: words, about, path: c.page, still: t.still, extra: t.video, wide: `${SITE}/og/clips/${c.slug}.png`, alt: `${words} ${card.sides ? `Two little Nouns side by side: ${card.who}.` : 'A little Noun with a coffee mug for a head.'}` })}
<body class="clips one"><main><h1 class="sr">${esc(words)}</h1><video id="one" src="${c.play}" poster="${c.still}" width="720" height="900" controls playsinline preload="metadata"></video>
<p class="row does"><a class="send go" href="${c.file}" download="${c.slug}.mp4">send it</a><a class="ghost" href="${href}">${says}</a></p><p id="told" class="fine" role="status"></p>
<footer><p><a class="ghost" href="/clips/">all ${many()}</a></p>${credit}</footer></main>
<script type="application/ld+json">${inScript(data)}</script><script src="/weightless/clips.js"></script></body></html>`;
}
