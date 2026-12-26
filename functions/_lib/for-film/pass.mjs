/**
 * Pass it on, pointcast.xyz/pass/: a song that gets one name longer every time somebody passes it on.
 * /pass/alex/sam/juniper is the song so far, and the whole of it is in the link. Each name sings in a room of its own, then they all sing.
 * It stops on a chord that wants another name, until there are eight. Then it comes home.
 * Everybody on it gets a Noun, picked by the letters of their name, so sam is always the same one unless somebody got there first.
 */
import { esc } from '../desks.mjs';
import { standing } from './box.mjs';
import { CAST, COLORS, PARTS } from './cast.mjs';
import { DECK } from './deck.mjs';
import { NAME_MAX, SITE, cleanName, inScript, nameOr, slug } from './film.mjs';

export const FULL = 8;
/** who you might be */
export const POOL = 'hello because thanks thinking miss love getwell luck gotthis hard night birthday belated congrats graduation firstday home engaged anniversary baby retirement travels newyear lunar valentine patrick passover easter mother father halloween christmas kwanzaa slice nextyear neither parking coffee password cat half waiting interview stage game knew rest steady up same friends calling six taught laugh song expert view tonight weather there'.split(' ');
/** film.js seats people the same way: the letters pick a Noun, and if it's taken, the next one along. skip is somebody who's already there */
export function seats(names, size = POOL.length, skip = -1) { const taken = new Set([skip]); return names.map((name) => { let h = 7; for (const c of name) h = (h * 31 + c.codePointAt(0)) % 100003; h %= size; while (taken.has(h)) h = (h + 1) % size; taken.add(h); return h; }); }
const plain = (s) => { try { return decodeURIComponent(s); } catch { return ''; } };
export function readPass(href) {
  const parts = new URL(href).pathname.replace(/^(\/og)?\/pass(?=\/|$)/, '').replace(/\.png$/, '').split('/').filter(Boolean), names = parts.map((p) => nameOr(plain(p).replace(/_/g, ' '), 'someone')).filter(Boolean).slice(0, FULL);
  return { names, tidy: names.length === parts.length };
}
export const passPath = (names) => `/pass/${names.map(slug).join('/')}`;
/** "alex", "alex and sam", "alex, sam and 3 others" */
export const listOf = (names) => (names.length < 2 ? names[0] || '' : names.length < 4 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : `${names.slice(0, 2).join(', ')} and ${names.length - 2} others`);
export const passTitle = (names) => (!names.length ? 'pass it on' : names.length >= FULL ? `a song by ${listOf(names)}` : `${listOf(names)} passed you a song`);

const compact = () => { const ids = [...new Set(POOL.flatMap((id) => CAST[id]))], at = new Map(ids.map((p, i) => [p, i])), parts = ids.map((i) => PARTS[i]), used = new Set(); for (const p of parts) for (let i = 14; i < p.length; i += 4) used.add(parseInt(p.slice(i, i + 2), 16)); return { colors: Object.fromEntries([...used].filter(Boolean).map((i) => [i, `#${COLORS[i]}`])), parts, cast: POOL.map((id) => CAST[id].map((p) => at.get(p))), who: POOL.map((id) => DECK[id].who) }; };
let pool = null;
export const everyone = () => (pool ??= compact());
export function passPage({ names }) {
  const n = names.length, left = FULL - n, title = passTitle(names), whole = `${n ? Math.round((11 + n * 3.7) / 5) * 5 : 15} seconds, with sound`;
  const about = !n ? 'a song that gets one name longer every time somebody passes it on. eight names and it’s finished.' : left > 0 ? `it gets one name longer every time. put yours on it and pass it on. ${left === 1 ? 'one more and it’s finished' : `${left} to go`}.` : 'eight people made it, one name at a time.';
  const link = SITE + (n ? passPath(names) : '/pass/'), picture = `${SITE}/og${n ? passPath(names) : '/pass/start'}.png`, tag = (key, value) => `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${esc(value)}">`;
  const field = (id, hint) => `<input id="${id}" maxlength="${NAME_MAX}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-label="your name" placeholder="${hint}">`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>${tag('description', about)}${tag('theme-color', '#141b2c')}${tag('referrer', 'no-referrer')}${n ? tag('robots', 'noindex') : `<link rel="canonical" href="${SITE}/pass/">`}
${tag('og:type', 'website')}${tag('og:site_name', 'PointCast')}${tag('og:title', title)}${tag('og:description', about)}${tag('og:url', link)}${tag('og:image', picture)}${tag('og:image:width', '1200')}${tag('og:image:height', '630')}${tag('og:image:alt', n ? `${n} little Nouns in a row, one for each name${left > 0 ? ', and an empty place for you' : ''}.` : 'Five little Nouns in a row, and an empty place for you.')}${tag('twitter:card', 'summary_large_image')}${tag('twitter:image', picture)}
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/weightless/jost.css"><link rel="stylesheet" href="/weightless/film.css"></head>
<body class="chain" data-mode="${n ? 'open' : 'make'}" data-for="" data-by="" data-say="pass">
<canvas id="glStage" aria-hidden="true"></canvas><canvas id="fxStage" aria-hidden="true"></canvas><div id="glow2" class="glow" aria-hidden="true" hidden></div><canvas id="noun2" class="noun" aria-hidden="true" hidden></canvas><div id="glow" class="glow" aria-hidden="true"></div><canvas id="noun" class="noun" aria-hidden="true"></canvas><div id="crowd" aria-hidden="true"></div><canvas id="wx" aria-hidden="true"></canvas><div id="spells"></div><div id="stage"></div>
<main>
<section class="open"><p class="small">${esc(n >= FULL ? listOf(names) : listOf(names))}</p><h1 class="solo">${n >= FULL ? 'finished it' : 'passed you a song'}</h1><button id="play" class="go" type="button">play</button><p class="fine">${whole}</p></section>
<section class="make"><form id="make" novalidate><h1 class="solo">pass it on</h1><p class="lead">a song that gets one name longer every time. eight names and it’s finished.</p>${field('first', 'your name')}<div class="row"><button class="go" type="submit">start it</button></div><p id="told" class="fine" role="status"></p><p class="fine">the names stay in the link, and nobody keeps a list.</p></form></section>
<section class="after"><form id="join" novalidate>${field('mine', 'your name')}<p id="which" class="from" role="status"></p><div class="row"><button id="again" class="ghost" type="button">again</button><button id="on" class="go" type="submit">pass it on</button></div></form><p id="sent" class="fine" role="status"></p><p class="fine"><a id="anew" href="/pass/" hidden>start another</a></p></section>
</main><button id="mute" type="button" aria-pressed="false">sound on</button><p id="said-it" class="sr" role="status"></p>
<noscript><p style="position:fixed;inset:auto 0 12%;text-align:center">this song needs javascript switched on.</p></noscript>
<script type="application/json" id="cards">${inScript({ pass: { id: 'pass', words: 'pass it on', song: '', tune: null, way: ['crickets'], sky: n >= FULL ? 'gold' : 'dawn', weather: 'confetti', noun: [{ 1: '#000000' }, ['0x0000000000']] } })}</script><script type="application/json" id="pass">${inScript({ names, full: FULL, ...everyone() })}</script><script src="/weightless/film.js"></script></body></html>`;
}

/** the picture: everybody on it so far, and an empty place */
export function passSvg({ names }) {
  const none = !names.length, who = none ? ['weather', 'mother', 'coffee', 'cat', 'travels'] : seats(names).map((i) => POOL[i]), left = names.length < FULL, spots = Math.max(2, who.length + (left ? 1 : 0)), w = Math.min(230, 1120 / spots), x0 = 600 - (spots * w) / 2, size = Math.min(34, w * .2), drawable = (s) => /^[\p{Script=Latin}\p{Script=Cyrillic}0-9 .'’&+-]+$/u.test(s), short = (s) => { const c = [...s.normalize('NFC')], most = Math.floor(w / (size * .5)); return c.length > most ? `${c.slice(0, most - 1).join('')}.` : c.join(''); };
  const stars = Array.from({ length: 60 }, (_, i) => `<rect x="${Math.round(((i * .61803 + .13) % 1) * 1200)}" y="${Math.round(((i * .75488 + .07) % 1) * 420)}" width="${i % 6 ? 3 : 5}" height="${i % 6 ? 3 : 5}" fill="#fff8e8" opacity="${(.12 + (i % 4) * .09).toFixed(2)}"/>`).join('');
  const one = (id, i, ghost) => `<g transform="translate(${(x0 + i * w).toFixed(1)} ${(630 - w * .94).toFixed(1)})"${ghost ? ' opacity=".2"' : ''}>${ghost ? standing('host', w, w * .94).replace(/fill="#[0-9a-f]{6}"/g, 'fill="#fff8e8"') : standing(id, w, w * .94)}</g><text x="${(x0 + (i + .5) * w).toFixed(1)}" y="${(630 - w * .94 - 10).toFixed(1)}" font-family="Jost Small" font-size="${size.toFixed(0)}" text-anchor="middle" fill="#fff8e8">${esc(ghost ? 'you?' : !none && drawable(names[i]) ? short(names[i]) : '')}</text>`;
  const top = (630 - w * 1.1) / 2; return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><defs><linearGradient id="n" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#151d33"/><stop offset=".6" stop-color="#2b3a63"/><stop offset="1" stop-color="#6d5b86"/></linearGradient></defs><rect width="1200" height="630" fill="url(#n)"/>${stars}<text x="600" y="${(top + 22).toFixed(0)}" font-family="Jost Film" font-size="128" text-anchor="middle" fill="#fff8e8">pass it on</text><text x="600" y="${(top + 80).toFixed(0)}" font-family="Jost Small" font-size="36" text-anchor="middle" fill="#fff8e8">${left ? 'a song that gets one name longer every time' : 'eight names, and it’s finished'}</text>${who.map((id, i) => one(id, i)).join('')}${left ? one('', who.length, true) : ''}</svg>`;
}
export { cleanName };
