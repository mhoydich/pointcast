/**
 * A video with any name on it, pointcast.xyz/clips/for/juniper?say=birthday
 * Nobody films these ahead of time. The page opens the film in a small frame (public/weightless/reel.js), copies it out one picture at a time,
 * and turns the pictures and the score into a real video file right there on the phone (public/weightless/movie.js).
 * The name is only in the link, like everywhere else here. The video isn't uploaded: it goes from the phone to whoever they send it to.
 */
import { esc } from '../desks.mjs';
import { tidy } from './asks.mjs';
import { FOR_THEM, clipOf } from './clip-files.mjs';
import { credit, head } from './clips.mjs';
import { DECK, IDS, isCard, said } from './deck.mjs';
import { NAME_MAX, SITE, filmPath, isDuet, nameOr, slug } from './film.mjs';

const plain = (s) => { try { return decodeURIComponent(s); } catch { return ''; } };
/** the week around new year's it starts on that card. The rest of the time, birthdays */
export const usual = (now = new Date()) => { const day = new Date(now - 8 * 36e5).toISOString().slice(5, 10); return day >= '12-26' || day <= '01-02' ? 'newyear' : 'birthday'; };
export function readMaker(href, now) {
  const url = new URL(href), parts = url.pathname.split('/').filter(Boolean).slice(2), q = url.searchParams, typed = q.get('to');
  return { name: nameOr(typed ?? plain(parts[0] ?? '').replace(/_/g, ' '), 'someone'), say: isCard(q.get('say')) ? q.get('say') : usual(now), typed: typed != null, deep: parts.length > 1 };
}
export const makerPath = ({ name, say }) => `/clips/for/${name ? slug(name) : ''}?say=${say}`;
/** what the file is called on their phone */
export const fileName = ({ name, say }) => `${tidy(`${said(DECK[say])} ${name.normalize('NFD').replace(/\p{M}/gu, '')}`).replace(/^-+|-+$/g, '') || 'a-video'}.mp4`;
const chip = (id, on) => `<label><input type="radio" name="say" value="${id}"${on ? ' checked' : ''}><span>${esc(said(DECK[id]))}${DECK[id].mark || ''}</span></label>`;

export function makerPage(film) {
  const { name, say } = film, card = DECK[say], words = `${said(card)}${name && `, ${name}`}${card.mark || '.'}`, offer = FOR_THEM.includes(say) ? FOR_THEM : [say, ...FOR_THEM], still = clipOf(say)?.still, title = name ? `a video for ${name}` : 'a video with any name on it', about = name ? `${words} your phone draws it while you wait, and then you send it.` : 'type a name and pick what it says. your phone draws a twenty-second film with that name in it, and you send the video itself.', picture = name ? `${SITE}/og/for/${slug(name)}.png?say=${say}` : `${SITE}/weightless/clips/card.jpg`;
  return `${head({ title, about, path: makerPath(film), still: `<meta property="og:image" content="${esc(picture)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">${name ? '<meta name="robots" content="noindex">' : ''}`, wide: picture, alt: `${words} A little Noun with a coffee mug for a head.` })}
<body class="clips one maker"${name ? ` data-for="${esc(name)}" data-film="${esc(filmPath({ name, from: '', say }))}" data-file="${fileName(film)}"` : ''}><main>
${name ? `<h1>${isDuet(name) ? 'for' : 'a video for'} ${esc(name)}</h1><div id="frame"><canvas id="see" width="432" height="540" role="img" aria-label="${esc(words)}"></canvas><video id="one" width="1080" height="1350" controls playsinline hidden></video><i id="so-far" aria-hidden="true"></i></div>
<p class="row does"><button id="give" class="go" type="button" disabled>one sec</button><a class="ghost" href="${esc(filmPath({ name, from: '', say }))}">the link instead</a></p><p id="told" class="fine" role="status"></p><noscript><p class="fine">making a video needs javascript switched on.</p></noscript>` : `<header><h1>a video for…</h1><p class="lead">type a name and pick what it says. your phone draws the film, name and all, and you send the video itself.</p></header>`}
<form id="next" action="/clips/for/" method="get"${name ? ' class="more"' : ''}>${name ? '<h2>one more?</h2>' : still ? `<img src="${still}" width="480" height="600" alt="${esc(said(card))}">` : ''}<label for="to" class="sr">who it’s for</label><input id="to" name="to" maxlength="${NAME_MAX}" required autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="a name, or two">
<fieldset><legend class="sr">what it says</legend>${offer.map((id) => chip(id, id === say)).join('')}</fieldset><p class="row"><button class="go" type="submit">make it</button></p></form>
<footer><p class="fine">it’s drawn on your phone and stays there until you send it. the letters of the name are the tune. nobody keeps a list.</p><p><a class="ghost" href="/clips/">${IDS.length} cards to pick from</a></p>${credit}<p class="fine">the recorder is by astra.</p></footer></main>
<script type="module" src="/weightless/maker.js"></script></body></html>`;
}
