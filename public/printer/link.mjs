/**
 * The page and the picture behind one business card's link. The card itself is
 * drawn by cards.mjs, which is the same file as officenoun.xyz/printer/cards.js.
 * Nothing is stored: the whole card is in the link.
 */
import { H, HOME, W, card, keyOf, make, nounFor, parse } from './cards.mjs';

export const PLAIN = 'https://officenoun.xyz/printer/card.jpg';
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/** Invisible and direction-changing characters have no business on a card. */
const plain = (s) => s.normalize('NFKC').replace(/[\p{C}\p{Zl}\p{Zp}]/gu, '').trim();

export function cardFor(rawKey) {
  const c = parse(rawKey);
  if (!c) return null;
  for (const k of ['name', 'title', 'line']) c[k] = plain(c[k]);
  return c.name ? make(c) : null;
}
/** The typefaces are Latin. A card in another script gets the picture of all nine instead. */
export const latin = (c) => [c.name, c.title, c.line].every((s) => /^[\u0020-\u007e\u00a0-\u00ff]*$/.test(s));

export function pageHtml(rawKey) {
  const c = cardFor(rawKey);
  if (!c) return null;
  const key = keyOf(c), who = c.name.replace(/^@/, ''), title = `${who}'s card`, text = `${c.title}. ${c.line}. everybody gets a card, so print yours.`, url = `https://pointcast.xyz/printer/${key}`;
  const image = latin(c) ? `https://pointcast.xyz/og/printer.png?k=${encodeURIComponent(key)}` : PLAIN, alt = `A business card: ${c.name}, ${c.title}, ${c.line}.`, go = `${HOME}#${key}`;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(text)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Office Noun"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(text)}">
<meta property="og:url" content="${esc(url)}"><meta property="og:image" content="${esc(image)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(alt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(text)}"><meta name="twitter:image" content="${esc(image)}"><meta name="twitter:image:alt" content="${esc(alt)}">
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:18px;padding:24px;background:#79d3bd;color:#13204d;font:700 28px/1.2 Jost,Futura,"Avenir Next",system-ui,sans-serif;text-align:center}a{color:inherit}</style></head>
<body><p>${esc(title)}.</p><p><a id="go" href="${esc(go)}">have a look, then print yours</a></p><script>location.replace(document.getElementById('go').href)</script></body></html>`;
}

/** 1200 by 630: the front of the card, whole, on a plain desk. X lays the title over the bottom left corner, so the card stops above it. */
const CW = 960, CH = (CW * H) / W, X = (1200 - CW) / 2, Y = 9;
export async function pictureSvg(art, c) {
  const kinds = [art.images.bodies, art.images.accessories, art.images.heads, art.images.glasses].map((k) => k.map((p) => [p.filename, p.data]));
  const front = card(c, await nounFor(kinds, art.palette, c.name)).replace(/^<svg [^>]+>/, '').replace(/<\/svg>$/, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><defs><clipPath id="edge"><rect width="${W}" height="${H}"/></clipPath></defs><rect width="1200" height="630" fill="${c.stock === 'motel' ? '#ffb81f' : '#79d3bd'}"/><rect x="${X + 12}" y="${Y + 13}" width="${CW}" height="${CH}" fill="#13204d" fill-opacity=".26"/><g transform="translate(${X} ${Y}) scale(${CW / W})"><g clip-path="url(#edge)">${front}</g></g></svg>`;
}
/** Only the letters this stock uses. */
const TYPE = { Jost: ['jost-700', 'jost-500'], 'IBM Plex Mono': ['plex-mono-600'], Limelight: ['limelight'], Yellowtail: ['yellowtail'], 'Abril Fatface': ['abril-fatface'], Monoton: ['monoton'], 'Bodoni Moda': ['bodoni-moda-700', 'bodoni-moda-500-italic'], 'Poiret One': ['poiret-one'] };
export const typeFor = (svg) => Object.entries(TYPE).filter(([f]) => svg.includes(`font-family="${f}"`)).flatMap(([, files]) => files.map((f) => `/printer/type/${f}.ttf`));
