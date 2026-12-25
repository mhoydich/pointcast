/**
 * "a small film for somebody", pointcast.xyz/for/: the page around the film, and the picture a text message shows.
 * The film itself is public/weightless/film.js, which turns the letters of a name into the tune.
 * The name lives in the link and nowhere else. Nothing here, or in the film, writes it down.
 */
import { badWords, esc } from '../desks.mjs';
import { WHO, noun } from '../office-day/core.js';

export const SITE = 'https://pointcast.xyz';
export const SAYS = ['night', 'christmas', 'birthday', 'thanks', 'thinking'];
export const NAME_MAX = 24;

/** Letters, numbers and . ' & + - only, in lower case. film.js cleans names the same way. */
export const cleanName = (raw) => [...String(raw ?? '').normalize('NFKC').replace(/[^\p{L}\p{M}\p{N} .'’&+-]/gu, '').replace(/(\p{M}{2})\p{M}+/gu, '$1').replace(/\s+/g, ' ').trimStart()].slice(0, NAME_MAX).join('').toLowerCase();
const nameOr = (raw, other) => { const n = cleanName(raw).trim(); return !/[\p{L}\p{N}]/u.test(n) ? '' : badWords(n) ? other : n; };
const plain = (s) => { try { return decodeURIComponent(s); } catch { return ''; } };

/** /for/mom_&_dad?say=christmas&from=mike, and the same for its picture at /og/for/mom_&_dad.png?from=mike */
export function readFilm(href) {
  const url = new URL(href), parts = url.pathname.replace(/^(\/og)?\/for(?=\/|$)/, '').replace(/\.png$/, '').split('/').filter(Boolean);
  const say = url.searchParams.get('say');
  return { name: nameOr(plain(parts[0] ?? '').replace(/_/g, ' '), 'someone'), from: nameOr(url.searchParams.get('from'), ''), say: SAYS.includes(say) ? say : 'night', deep: parts.length > 1 };
}
export const slug = (name) => encodeURIComponent(name.replace(/ /g, '_'));

const BODY = `<canvas id="glStage" aria-hidden="true"></canvas><canvas id="fxStage" aria-hidden="true"></canvas><div id="glow" aria-hidden="true"></div><canvas id="noun" aria-hidden="true"></canvas><div id="spells"></div><div id="stage"></div>
<p id="title" aria-hidden="true">weightless<small>for <span data-name></span></small></p>
<main>
<section class="open"><p class="small">a small film for</p><h1 data-name></h1><p class="from" data-from></p><button id="play" class="go" type="button">play</button><p class="fine">one minute, with sound</p></section>
<section class="make"><form id="make" novalidate>
<label class="small" for="who">a small film for</label><input id="who" maxlength="24" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="their name">
<fieldset><legend class="sr">what it says at the end</legend><label><input type="radio" name="say" value="night" checked><span>good night</span></label><label><input type="radio" name="say" value="christmas"><span>merry christmas</span></label><label><input type="radio" name="say" value="birthday"><span>happy birthday</span></label><label><input type="radio" name="say" value="thanks"><span>thank you</span></label><label><input type="radio" name="say" value="thinking"><span>thinking of you</span></label></fieldset>
<div class="by"><label for="from">from</label><input id="from" maxlength="24" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="you, if you like"></div>
<div class="row"><button class="go" type="submit">watch it</button><button id="send" class="ghost" type="button">send it</button></div>
<p id="told" class="fine" role="status"></p><p class="fine">the letters of the name become the tune. the name stays in the link, and nobody keeps a list.</p></form></section>
<section class="after"><p id="say-line" class="small"></p><p class="from" data-from></p><div class="row"><button id="again" class="ghost" type="button">again</button><button id="another" class="go" type="button">make one for someone</button><button id="send-now" class="go" type="button">send it</button></div><p id="sent" class="fine" role="status"></p></section>
</main><button id="mute" type="button" aria-pressed="false">sound on</button><p id="said-it" class="sr" role="status"></p>
<noscript><p style="position:fixed;inset:auto 0 12%;text-align:center">this film needs javascript switched on.</p></noscript>`;

export function page({ name, from, say }) {
  const title = `a small film for ${name || 'someone'}`, about = name ? 'one minute, with sound. the letters of the name are the tune.' : 'type a name. its letters become the tune of a one-minute film, and you text them the link.';
  const more = new URLSearchParams({ ...(say !== 'night' && { say }), ...(from && { from }) }).toString(), link = `${SITE}/for/${name ? slug(name) + (more && `?${more}`) : ''}`, picture = `${SITE}/og/for/${slug(name || 'someone')}.png${from ? `?from=${encodeURIComponent(from)}` : ''}`;
  const tag = (key, value) => `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${esc(value)}">`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>${tag('description', about)}${tag('theme-color', '#141b2c')}${tag('referrer', 'no-referrer')}${name ? tag('robots', 'noindex') : `<link rel="canonical" href="${link}">`}
${tag('og:type', 'website')}${tag('og:site_name', 'PointCast')}${tag('og:title', title)}${tag('og:description', about)}${tag('og:url', link)}${tag('og:image', picture)}${tag('og:image:width', '1200')}${tag('og:image:height', '630')}${tag('og:image:alt', `${title}. A little Noun with a coffee mug for a head floats in the night.`)}${tag('twitter:card', 'summary_large_image')}${tag('twitter:image', picture)}
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/weightless/film.css"></head>
<body data-mode="${name ? 'open' : 'make'}" data-for="${esc(name)}" data-by="${esc(from)}" data-say="${say}">
${BODY}<script src="/weightless/film.js"></script></body></html>`;
}

/* ---- the picture. Jost has Latin and Cyrillic letters; a name in any other alphabet is spelled right in the film, and the picture says "you" ---- */
const WIDE = { ' ': 30, '&': 68, "'": 26, '’': 26, '+': 59, '-': 21, '.': 28, 1: 43, a: 46, c: 48, e: 51, f: 28, i: 23, j: 22, k: 41, l: 21, m: 74, r: 32, s: 40, t: 22, v: 43, w: 66, x: 40, y: 43, z: 45 };
const widthOf = (s) => [...s.normalize('NFD').replace(/\p{M}/gu, '')].reduce((n, c) => n + (WIDE[c] ?? 56), 0) / 100;
const drawable = (s) => /^[\p{Script=Latin}\p{Script=Cyrillic}0-9 .'’&+-]+$/u.test(s.normalize('NFC'));
export function cardSvg({ name, from }, still = '') {
  const who = (name && drawable(name) ? name : name ? 'you' : 'someone').normalize('NFC'), by = from && drawable(from) ? `from ${from.normalize('NFC')}` : '';
  const size = Math.round(Math.min(188, 640 / widthOf(who))), mid = by ? 332 : 352, words = (y, s, t, face) => `<text x="800" y="${y}" font-family="${face}" font-size="${s}" text-anchor="middle" fill="#fff8e8">${esc(t)}</text>`;
  const back = still ? `<image href="${still}" width="1200" height="630"/>` : `<rect width="1200" height="630" fill="#22394c"/>${noun(WHO.indexOf('the mug'), 90, 130, 12)}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${back}${words(mid - Math.max(92, size * 0.78), 46, 'a small film for', 'Jost Small')}${words(mid + size * 0.24, size, who, 'Jost Film')}${by ? words(mid + Math.max(92, size * 0.78), 42, by, 'Jost Small') : ''}</svg>`;
}
