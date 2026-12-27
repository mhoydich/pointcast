/**
 * A card everybody signs, pointcast.xyz/sign/. The kind that goes around an office, or a family group chat.
 * /sign/juniper/alex/sam?say=birthday is a birthday card for juniper that alex and sam have signed. Whoever opens it can put their name on it and send it on.
 * With &sealed=1 it's finished, and it goes to juniper: everybody who signed gets a moment, then they all sing her name, and hand the old tune from one to the next.
 * The whole card is in its link. Nothing here writes a name down.
 */
import { esc } from '../desks.mjs';
import { standing } from './box.mjs';
import { DECK, isCard, said } from './deck.mjs';
import { NAME_MAX, SITE, cleanName, forFilm, inkOn, inScript, nameOr, slug } from './film.mjs';
import { POOL, everyone, listOf, seats } from './pass.mjs';

export const ROOM = 12;
/** what the start page offers. Any card that tells somebody something can be signed: ?say=parking works too */
export const OFFER = ['birthday', 'getwell', 'thanks', 'congrats', 'luck', 'miss', 'graduation', 'baby', 'retirement', 'newyear'];
const plain = (s) => { try { return decodeURIComponent(s); } catch { return ''; } }, signable = (say) => isCard(say) && !DECK[say].ask && !DECK[say].both;
export function readSign(href) {
  const url = new URL(href), parts = url.pathname.replace(/^(\/og)?\/sign(?=\/|$)/, '').replace(/\.png$/, '').split('/').filter(Boolean), all = parts.map((p) => nameOr(plain(p).replace(/_/g, ' '), 'someone')).filter(Boolean), [to = '', ...names] = all.slice(0, ROOM + 1), q = url.searchParams, say = signable(q.get('say')) ? q.get('say') : 'birthday';
  return { to, names, say, sealed: q.get('sealed') === '1' && names.length > 0, tidy: all.length === parts.length && all.length <= ROOM + 1 };
}
export const signPath = ({ to, names, say, sealed }) => `/sign/${[to, ...names].filter(Boolean).map(slug).join('/')}${to ? `?${new URLSearchParams({ say, ...(sealed && { sealed: '1' }) })}` : say !== 'birthday' ? `?say=${say}` : ''}`;
const his = (name) => `${name}’s`;
export const signTitle = ({ to, names, sealed }) => (!to ? 'a card everybody signs' : sealed ? `a card for ${to}, from ${listOf(names)}` : `sign ${his(to)} card`);
/** about how long it runs */
const runs = (n) => (n < 4 ? 'half a minute' : n < 7 ? 'forty seconds' : 'under a minute');

export function signPage(card) {
  const { to, names, say, sealed } = card, n = names.length, make = !n, title = signTitle(card), left = ROOM - n;
  const about = make && !to ? 'like the one that goes around the office. everybody adds a name, and at the end they all sing.' : sealed ? `${runs(n)}, with sound. everybody who signed it sings.` : make ? 'nobody has signed it yet. go first.' : `it says ${said(DECK[say])}, and ${listOf(names)} signed it. ${left > 0 ? 'put your name on it and pass it round.' : 'it’s full. send it.'}`;
  const link = SITE + signPath(card), picture = `${SITE}/og${n ? signPath(card).replace('?', '.png?') : '/sign/start.png'}`, tag = (key, value) => `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${esc(value)}">`, offer = OFFER.includes(say) ? OFFER : [say, ...OFFER], cards = Object.fromEntries((make ? offer : [say]).map((id) => [id, forFilm(DECK[id])]));
  const field = (id, value, hint, label) => `<input id="${id}"${value ? ` value="${esc(value)}"` : ''} maxlength="${NAME_MAX}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="${id === 'who' ? 'next' : 'go'}" aria-label="${label}" placeholder="${hint}">`, keeps = '<p class="fine">the names stay in the link, and nobody keeps a list.</p>', chip = (id) => `<label><input type="radio" name="say" value="${id}"${id === say ? ' checked' : ''}><span>${esc(said(DECK[id]))}</span></label>`;
  const front = make ? `<section class="make"><form id="make" novalidate><p class="small">a card everybody signs, for</p>${field('who', to, 'their name', 'who it’s for')}<fieldset><legend class="sr">what it says</legend>${offer.map(chip).join('')}</fieldset><div class="by"><label for="from">signed,</label>${field('from', '', 'you', 'your name')}</div><div class="row"><button class="go" type="submit">sign it</button></div><p id="told" class="fine" role="status"></p>${keeps}</form></section>`
    : `<section class="open"><p class="small">a card for</p><h1 data-name></h1><p class="from">${sealed ? 'from' : 'signed by'} ${esc(listOf(names))}</p><button id="play" class="go" type="button">open it</button><p class="fine">${runs(n)}, with sound${sealed ? '' : left > 0 ? '. then you sign it' : ''}</p></section>`;
  const thanks = `/for/${slug(n === 1 ? names[0] : 'everybody')}?${new URLSearchParams({ say: 'thanks', from: to })}`;
  const after = sealed ? `<section class="after"><p id="by" class="from"></p><div class="row"><button id="again" class="ghost" type="button">again</button><a class="go" href="${esc(thanks)}">say thank you</a></div><p id="sent" class="fine" role="status"></p><p class="fine"><a href="/sign/">start one for somebody</a></p></section>`
    : `<section class="after"><p id="by" class="from"></p><form id="join" novalidate>${field('mine', '', 'your name', 'your name')}<p id="which" class="from" role="status"></p><div class="row"><button id="again" class="ghost" type="button">again</button><button id="on" class="go" type="submit">pass it round</button></div></form><p><button id="give" class="link" type="button">it’s done. send it to <span data-name></span></button></p><p id="sent" class="fine" role="status"></p></section>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>${tag('description', about)}${tag('theme-color', '#141b2c')}${tag('referrer', 'no-referrer')}${to ? tag('robots', 'noindex') : `<link rel="canonical" href="${SITE}/sign/">`}
${tag('og:type', 'website')}${tag('og:site_name', 'PointCast')}${tag('og:title', title)}${tag('og:description', about)}${tag('og:url', link)}${tag('og:image', picture)}${tag('og:image:width', '1200')}${tag('og:image:height', '630')}${tag('og:image:alt', n ? `A card for ${to}, with ${DECK[say].who} and ${n} little Noun${n > 1 ? 's' : ''} in a row, one for everybody who signed.` : 'A row of little Nouns with a birthday cake in the middle, and an empty place for you.')}${tag('twitter:card', 'summary_large_image')}${tag('twitter:image', picture)}
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/weightless/jost.css"><link rel="stylesheet" href="/weightless/film.css"></head>
<body class="sign" data-mode="${make ? 'make' : 'open'}" data-for="${esc(n ? to : '')}" data-by="" data-say="${say}">
<canvas id="glStage" aria-hidden="true"></canvas><canvas id="fxStage" aria-hidden="true"></canvas><div id="glow2" class="glow" aria-hidden="true" hidden></div><canvas id="noun2" class="noun" aria-hidden="true" hidden></canvas><div id="glow" class="glow" aria-hidden="true"></div><canvas id="noun" class="noun" aria-hidden="true"></canvas><div id="crowd" aria-hidden="true"></div><canvas id="wx" aria-hidden="true"></canvas><div id="spells"></div><div id="stage"></div>
<main>${front}
${after}
</main><button id="mute" type="button" aria-pressed="false">sound on</button><p id="said-it" class="sr" role="status"></p>
<noscript><p style="position:fixed;inset:auto 0 12%;text-align:center">this card needs javascript switched on.</p></noscript>
<script type="application/json" id="cards">${inScript(cards)}</script><script type="application/json" id="pass">${inScript({ names, full: ROOM, ids: POOL, sign: { sealed }, ...everyone() })}</script><script src="/weightless/film.js"></script></body></html>`;
}

/** the picture: everybody who signed, in a row on the card's own paper, with whoever the card brings in the middle */
export function signSvg({ to, names, say, sealed }) {
  const c = DECK[say], ink = inkOn(c.paper), none = !names.length, at = POOL.indexOf(say), who = none ? ['weather', 'mother', 'coffee', 'cat'] : seats(names, POOL.length, at).map((i) => POOL[i]), ghost = !sealed && names.length < ROOM, spots = [...who.map((id, i) => ({ id, label: none ? '' : names[i] })), ...(ghost ? [{ ghost: true, label: 'you?' }] : [])];
  const many = spots.length > 7, back = many ? Math.floor((spots.length + 1) / 2) : 0; spots.splice(many ? back + Math.floor((spots.length - back) / 2) : Math.floor(spots.length / 2), 0, { id: say, guest: true, label: '' });
  const n = spots.length, across = many ? Math.max(back, n - back) : n, w = Math.min(many ? 158 : 230, 1130 / across), size = Math.min(32, Math.max(15, w * .2)), tall = w * .94, front = 630 - tall, top = many ? front - tall - size - 8 : front, drawable = (s) => /^[\p{Script=Latin}\p{Script=Cyrillic}0-9 .'’&?+-]+$/u.test(s), cut = (s) => { const all = [...s.normalize('NFC')], most = Math.floor(w / (size * .5)); return all.length > most ? `${all.slice(0, most - 1).join('')}.` : all.join(''); };
  const row = spots.map((s, i) => { const behind = i < back, y0 = behind ? top : front, x0 = 600 - ((behind ? back : n - back) * w) / 2 + (behind ? i : i - back) * w, art = s.ghost ? standing('host', w, w * .94).replace(/fill="#[0-9a-f]{6}"/g, `fill="${ink}"`) : standing(s.id, w, w * .94); return `<g transform="translate(${x0.toFixed(1)} ${y0.toFixed(1)})"${s.ghost ? ' opacity=".2"' : ''}>${art}</g>${s.label && drawable(s.label) ? `<text x="${(x0 + .5 * w).toFixed(1)}" y="${(y0 - 10).toFixed(1)}" font-family="Jost Small" font-size="${size.toFixed(0)}" text-anchor="middle" fill="${ink}">${esc(cut(s.label))}</text>` : ''}`; }).join('');
  const name = none ? 'a card everybody signs' : `a card for ${drawable(to) ? to : 'you'}`, wide = [...name].length * .47, big = Math.round(Math.min(many ? 104 : 120, 1080 / wide)), room = top - (many ? size + 12 : 40), line = none ? 'add your name and pass it on' : sealed ? 'everybody signed it' : 'sign it and pass it on', y = room / 2 + big * .16;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><defs><radialGradient id="g" cx=".72" cy="0" r="1"><stop offset="0" stop-color="#fff" stop-opacity=".26"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="630" fill="${c.paper}"/><rect width="1200" height="630" fill="url(#g)"/><text x="600" y="${y.toFixed(0)}" font-family="Jost Film" font-size="${big}" text-anchor="middle" fill="${ink}">${esc(name)}</text><text x="600" y="${(y + 58).toFixed(0)}" font-family="Jost Small" font-size="36" text-anchor="middle" fill="${ink}">${line}</text>${row}</svg>`;
}
export { cleanName };
