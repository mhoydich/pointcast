/**
 * Tell two: the picture on a link that one person sends to two others.
 * Pure and deterministic, shared by the link (/two/<key>), its card
 * (/og/two.png) and the tests. The page people use is officenoun.xyz/two, and
 * a name gets the same whole CC0 Noun here as it does there. Nothing is stored.
 *
 * key: round.from.name.other.stop, each part percent-encoded, dots as %2E.
 */
export const HOME = 'https://officenoun.xyz/two/';
export const INK = '#13204d', CREAM = '#ffeecb', SUN = '#ffb81f';

/** [stop, what we call it, what it is, the wall behind it]. Mirrors STOPS in officenoun.xyz/two/two.js. */
export const STOPS = [
  ['network', 'the whole network', '28 places to go, all on one map.', '#ffb81f'],
  ['drum', 'the drum', 'one drum, for the whole internet. hit it and everybody hears.', '#ff9fb0'],
  ['meeting', 'the meeting', 'a meeting that starts over every time somebody walks in late. go and be late.', '#8fb4ff'],
  ['wall', 'the loom', 'a wall anybody can write on, bots included. say hi.', '#79d3bd'],
  ['gong', 'the gong', "there's a gong. one hit, and everybody who's there hears it.", '#ffcf6b'],
  ['band', 'the office band', 'a band with a stapler and a trash can in it. you pick the beat.', '#ff9fb0'],
  ['note', 'pass a note', "a banknote you put your name on and pass along. it won't buy a thing.", '#79d3bd'],
  ['fire', 'a small fire', "a small fire. light it, and say what it's for. nothing's kept.", '#ffa98f'],
  ['parks', 'six little parks', 'six little parks in el segundo, and a stamp at each one.', '#a5dd9b'],
  ['dice', 'game night', 'game night, and the dice are fair.', '#8fb4ff'],
  ['today', 'today in el segundo', 'el segundo today: weather, tides, plans.', '#8fd8ff'],
  ['genuary', 'the genuary calendar', '31 days of art made with code, and every theme on one page.', '#ffb81f'],
  ['badge', 'an office badge', "everybody gets an office badge. there's one with your name on it.", '#ffcf6b'],
];
export const stopFor = (k) => STOPS.find((s) => s[0] === (k === 'map' ? 'network' : k)) || null;

/** The same tidy-up the page does, so the Noun comes out the same. */
export function clean(raw) {
  return String(raw ?? '').replace(/[\u0000-\u001f\u007f<>"]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24).replace(/^@+/, '');
}
/** What we're willing to print: letters, digits, spaces and . _ ' - only. */
export function shown(raw) {
  return clean(raw).normalize('NFKC').replace(/[^\p{L}\p{M}\p{N} ._'-]/gu, '').replace(/\s+/g, ' ').trim();
}
const enc = (s) => encodeURIComponent(clean(s)).replace(/[.!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
const dec = (s) => { try { return clean(decodeURIComponent(s || '')); } catch { return ''; } };

export function parse(key) {
  const p = String(key || '').split('.'), round = /^\d{1,2}$/.test(p[0]) ? Number(p[0]) : 0;
  if (!round) return null;
  const t = { round, from: dec(p[1]), name: dec(p[2]), other: dec(p[3]), stop: stopFor(p[4]) || STOPS[0] };
  return shown(t.name) && shown(t.other) ? t : null;
}
export const keyOf = (t) => [t.round, enc(t.from), enc(t.name), enc(t.other), t.stop[0]].join('.');

/** Python's random, seeded by the name's sha-256: the pick the page and the show's credits make. */
function twister(seed) {
  const N = 624, s = new Uint32Array(N), m = Math.imul; let i, k, p = N;
  s[0] = 19650218; for (i = 1; i < N; i++) s[i] = (m(1812433253, s[i - 1] ^ (s[i - 1] >>> 30)) + i) >>> 0;
  i = 1; for (k = N; k; k--) { s[i] = ((s[i] ^ m(s[i - 1] ^ (s[i - 1] >>> 30), 1664525)) + seed) >>> 0; if (++i >= N) { s[0] = s[N - 1]; i = 1; } }
  for (k = N - 1; k; k--) { s[i] = ((s[i] ^ m(s[i - 1] ^ (s[i - 1] >>> 30), 1566083941)) - i) >>> 0; if (++i >= N) { s[0] = s[N - 1]; i = 1; } }
  s[0] = 0x80000000;
  return (bits) => {
    if (p >= N) { for (let q = 0; q < N; q++) { const y = (s[q] & 0x80000000) | (s[(q + 1) % N] & 0x7fffffff); s[q] = (s[(q + 397) % N] ^ (y >>> 1) ^ (y & 1 ? 0x9908b0df : 0)) >>> 0; } p = 0; }
    let z = s[p++]; z ^= z >>> 11; z ^= (z << 7) & 0x9d2c5680; z ^= (z << 15) & 0xefc60000; z ^= z >>> 18; return (z >>> 0) >>> (32 - bits);
  };
}
export function picks(seed, sizes) {
  const r = twister(seed);
  return sizes.map((n) => { const b = 32 - Math.clz32(n); let v = r(b); while (v >= n) v = r(b); return v; });
}
export async function traitsFor(art, name) {
  const kinds = [art.images.bodies, art.images.accessories, art.images.heads, art.images.glasses];
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(clean(name).toLowerCase()));
  const p = picks(new DataView(d).getUint32(0), kinds.map((k) => k.length));
  if (kinds[2][p[2]].filename === 'head-void') p[2] = (p[2] + 1) % kinds[2].length; // a dotted outline reads as glasses on their own
  return kinds.map((k, i) => k[p[i]]);
}

/** Official run-length parts as SVG pixels, body first and glasses last. */
export function nounSvg(art, traits, x0, y0, z) {
  let out = '';
  for (const { data } of traits) {
    const d = data.replace(/^0x/, ''), at = (i) => Number.parseInt(d.slice(i, i + 2), 16), top = at(2), right = at(4), left = at(8);
    let x = left, y = top;
    for (let i = 10; i < d.length; i += 4) {
      let len = at(i); const c = at(i + 2);
      while (len > 0) {
        const w = Math.min(len, right - x);
        if (c) out += `<rect x="${x0 + x * z}" y="${y0 + y * z}" width="${w * z}" height="${z}" fill="#${art.palette[c]}"/>`;
        x += w; len -= w; if (x === right) { x = left; y += 1; }
      }
    }
  }
  return `<g shape-rendering="crispEdges">${out}</g>`;
}

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/** The lettering is Latin only. Other scripts go by their place instead. */
const letters = (name, stand) => { const s = shown(name); return s && /^[\u0020-\u007e\u00a0-\u00ff]+$/.test(s) ? s : stand; };
function wrap(text, max) {
  const lines = [''];
  for (const w of text.split(' ')) { const i = lines.length - 1; if (lines[i] && `${lines[i]} ${w}`.length > max) lines.push(w); else lines[i] = `${lines[i]} ${w}`.trim(); }
  return lines;
}

export function words(t) {
  const from = shown(t.from) || 'somebody', a = shown(t.name), b = shown(t.other);
  return { title: `${from} told ${a} and ${b}`, description: `${t.stop[2]} then it's your turn: tell two people.`, alt: `Three whole Nouns. ${from} is telling ${a} and ${b}: ${t.stop[2]}` };
}

/** The page behind a link: only tags for the unfurl, and a push on to officenoun.xyz. Null when the key isn't one of ours. */
export function pageHtml(rawKey) {
  const t = parse(rawKey);
  if (!t) return null;
  const key = keyOf(t), w = words(t), url = `https://pointcast.xyz/two/${key}`, image = `https://pointcast.xyz/og/two.png?k=${encodeURIComponent(key)}`, go = `${HOME}#${key}`;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(w.title)}</title><meta name="description" content="${esc(w.description)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Office Noun"><meta property="og:title" content="${esc(w.title)}"><meta property="og:description" content="${esc(w.description)}">
<meta property="og:url" content="${esc(url)}"><meta property="og:image" content="${esc(image)}"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(w.alt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(w.title)}"><meta name="twitter:description" content="${esc(w.description)}"><meta name="twitter:image" content="${esc(image)}"><meta name="twitter:image:alt" content="${esc(w.alt)}">
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:18px;padding:24px;background:#ffb81f;color:#13204d;font:700 28px/1.2 Jost,Futura,"Avenir Next",system-ui,sans-serif;text-align:center}a{color:inherit}</style></head>
<body><p>${esc(w.title)}.</p><p><a id="go" href="${esc(go)}">see what about</a></p><script>location.replace(document.getElementById('go').href)</script></body></html>`;
}

/**
 * 1200 by 630. One Noun says it, two Nouns hear it. X lays the link's title over
 * the bottom left corner, so whoever's talking is named in the bubble instead.
 */
export async function cardSvg(art, t) {
  const T = (x, y, size, text, fill, anchor = 'start') => `<text x="${x}" y="${y}" font-family="Jost" font-weight="700" font-size="${size}" letter-spacing="${(-size * 0.028).toFixed(2)}" fill="${fill}" text-anchor="${anchor}">${esc(text)}</text>`;
  const Z = 10, FLOOR = 540, who = [[t.from || 'somebody', 176, 'somebody'], [t.name, 720, 'one'], [t.other, 1030, 'two']];
  const nouns = await Promise.all(who.map(async ([n, cx]) => nounSvg(art, await traitsFor(art, n), cx - 16 * Z, FLOOR - 32 * Z, Z)));
  const fit = (text, room, most) => Math.min(most, Math.floor(room / (text.length * 0.53)));
  // The biggest lettering that says it in two lines.
  let size = 56, lines;
  do { size -= 2; lines = wrap(t.stop[2], Math.floor(1050 / (size * 0.5))); } while (lines.length > 2 && size > 34);
  // Two short sentences read better on a line each.
  const two = t.stop[2].split(/(?<=[.?!]) /), room = Math.floor(1050 / (Math.max(...two.map((x) => x.length)) * 0.5));
  if (two.length === 2 && room >= 44) { lines = two; size = Math.min(54, room); }
  const step = size * 1.08, top = 24, head = 40, tall = 40 + head + lines.length * step;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="${t.stop[3]}"/>`;
  s += `<rect x="34" y="${top}" width="1132" height="${tall}" rx="26" fill="${INK}"/><rect x="42" y="${top + 8}" width="1116" height="${tall - 16}" rx="19" fill="#ffffff"/>`;
  s += `<path d="M250 ${top + tall - 9} L236 ${top + tall + 38} L316 ${top + tall - 9} Z" fill="${INK}"/><path d="M259 ${top + tall - 12} L250 ${top + tall + 19} L299 ${top + tall - 12} Z" fill="#ffffff"/>`;
  s += T(74, top + 48, 34, `${letters(who[0][0], 'somebody')}:`, '#33488f');
  lines.forEach((line, i) => { s += T(74, top + 16 + head + size * 0.86 + i * step, size, line, INK); });
  s += `<rect x="0" y="${FLOOR - 8}" width="1200" height="8" fill="${CREAM}"/>${nouns.join('')}<rect x="0" y="${FLOOR}" width="1200" height="90" fill="${INK}"/>`;
  who.slice(1).forEach(([n, cx, stand]) => { const name = letters(n, stand); s += T(cx, FLOOR + 60, fit(name, 268, 50), name, CREAM, 'middle'); });
  s += T(876, FLOOR + 60, 40, '+', SUN, 'middle');
  return `${s}</svg>`;
}
