// Nouns Money: Pass It On — peer-to-peer money that behaves like an idea.
//
// Inspired by the chapter on the evolution of culture in David Deutsch's
// The Beginning of Infinity: an idea survives only by being copied from one
// person to another, copies are faithful but vary a little, and each holder
// chooses whether to pass it on.
//
// A pass here is a genome carried entirely in the link's #fragment, which
// browsers never send to a server. Nothing is stored anywhere. Passing it on
// makes a child copy for the next person:
//   - the Noun never changes (it is the lineage);
//   - the pattern seed always changes (every copy is a little different);
//   - colour, pattern family and the line about money each mutate sometimes.
// The child depends only on the parent and the recipient's name, so handing
// the same pass to the same person always gives the same copy.
//
// Pure ES module: no DOM, no network. The art reuses nouns-money-pass.mjs.

import { FAMILIES, FUTURE_LINES, PALETTES, PASS_H, PASS_W, nounBody, passQrGeometry, patternFrom, rng } from './nouns-money-pass.mjs';

export const MEME_PATH = '/nouns-money/pass-it-on/';
export const MEME_ORIGIN = 'https://pointcast.xyz';
export const MEME_NAME_MAX = 16;
export const MEME_KEEP_HOLDERS = 6;
export const MEME_CHANGES = ['colour', 'pattern', 'idea'];

/** Names: letters, numbers, spaces, - and '. No dots (the link uses them as separators). */
export function memeName(raw) {
  return String(raw ?? '')
    .normalize('NFKC')
    .replace(/[^\p{L}\p{N} '-]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MEME_NAME_MAX);
}

/** FNV-1a, 32-bit. */
export function hash32(text) {
  let h = 0x811c9dc5;
  for (const ch of String(text)) {
    h ^= ch.codePointAt(0);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

/** The first holder starts a lineage from one Noun's own version of the pass. */
export function originate(noun, name) {
  const who = memeName(name);
  if (!who) throw new Error('a pass needs a holder name');
  return {
    noun,
    line: noun,
    palette: Math.floor(noun / 10),
    family: noun % 10,
    seed: hash32(`origin|${noun}|${who.toLowerCase()}`),
    gen: 1,
    mutations: 0,
    changed: 0,
    holders: [who],
  };
}

const pickOther = (r, n, not) => {
  let v = Math.floor(r() * (n - 1));
  if (v >= not) v += 1;
  return v;
};

/** Copy a pass for the next holder, with variation. */
export function passOn(parent, name) {
  const who = memeName(name);
  if (!who) throw new Error('a pass needs a holder name');
  const seed = hash32(`${parent.seed}|${parent.gen}|${who.toLowerCase()}`);
  const r = rng(seed);
  const child = { ...parent, seed, gen: parent.gen + 1, holders: [...parent.holders, who].slice(-MEME_KEEP_HOLDERS), changed: 0 };
  if (r() < 0.3) { child.palette = pickOther(r, PALETTES.length, parent.palette); child.changed |= 1; }
  if (r() < 0.18) { child.family = pickOther(r, FAMILIES.length, parent.family); child.changed |= 2; }
  if (r() < 0.15) { child.line = pickOther(r, FUTURE_LINES.length, parent.line); child.changed |= 4; }
  child.mutations = parent.mutations + popcount(child.changed);
  return child;
}

const popcount = (n) => (n & 1) + ((n >> 1) & 1) + ((n >> 2) & 1);
export const changesOf = (meme) => MEME_CHANGES.filter((_, i) => meme.changed & (1 << i));
export const holder = (meme) => meme.holders[meme.holders.length - 1];

/** Encode a pass as the link fragment: p=1.noun.line.palette.family.seed36.gen.mutations.changed.name.name… */
export function encodeMeme(m) {
  return 'p=' + [1, m.noun, m.line, m.palette, m.family, m.seed.toString(36), m.gen, m.mutations, m.changed, ...m.holders.map(encodeURIComponent)].join('.');
}

const intIn = (s, lo, hi) => (/^\d{1,9}$/.test(s) && +s >= lo && +s <= hi ? +s : null);

/** Decode a link fragment ("#p=…" or "p=…"); returns null for anything malformed. */
export function decodeMeme(fragment) {
  const raw = String(fragment || '').replace(/^#/, '');
  if (!raw.startsWith('p=')) return null;
  const parts = raw.slice(2).split('.');
  if (parts.length < 10 || parts[0] !== '1') return null;
  const [, n, l, p, f, s36, g, mu, ch, ...names] = parts;
  const m = {
    noun: intIn(n, 0, 99), line: intIn(l, 0, FUTURE_LINES.length - 1), palette: intIn(p, 0, PALETTES.length - 1),
    family: intIn(f, 0, FAMILIES.length - 1), seed: /^[0-9a-z]{1,7}$/.test(s36) ? parseInt(s36, 36) : null,
    gen: intIn(g, 1, 1e9), mutations: intIn(mu, 0, 3e9), changed: intIn(ch, 0, 7),
  };
  if (Object.values(m).some((v) => v === null) || m.seed > 0xffffffff) return null;
  let holders;
  try { holders = names.map((x) => memeName(decodeURIComponent(x))); } catch { return null; }
  if (!holders.length || holders.length > MEME_KEEP_HOLDERS || holders.some((h) => !h)) return null;
  return { ...m, holders };
}

export const memeUrl = (m, origin = MEME_ORIGIN) => `${origin}${MEME_PATH}#${encodeMeme(m)}`;

// ---- art ----

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const SANS = "Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif";
const MONO = "'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace";
const genes = (m) => ({ family: FAMILIES[m.family], palette: PALETTES[m.palette], seed: m.seed });

function wrap(text, max) {
  const lines = [''];
  for (const w of text.split(' ')) {
    const cur = lines[lines.length - 1];
    if (cur && (cur + ' ' + w).length > max) lines.push(w);
    else lines[lines.length - 1] = cur ? cur + ' ' + w : w;
  }
  return lines;
}

/** The lineage as a chain of dots, oldest kept holder on the left, current holder last. */
function chain(m, p, x0, x1, y) {
  const hs = m.holders, n = hs.length, earlier = m.gen - n;
  const step = n > 1 ? (x1 - x0) / (n - 1) : 0;
  let out = `<line x1="${x0}" y1="${y}" x2="${n > 1 ? x1 : x0}" y2="${y}" stroke="${p.ink}" stroke-width="2" opacity="0.35"/>`;
  if (earlier > 0) out += `<text x="${x0}" y="${y - 26}" font-size="15" font-family="${MONO}" fill="${p.ink}" opacity="0.6" letter-spacing="1">+${earlier} EARLIER</text>`;
  hs.forEach((h, i) => {
    const x = x0 + i * step, last = i === n - 1;
    out += `<circle cx="${x}" cy="${y}" r="${last ? 13 : 8}" fill="${last ? p.accent : p.bg}" stroke="${p.ink}" stroke-width="2"/>`;
    out += `<text x="${x}" y="${y + 40}" font-size="${last ? 20 : 16}" font-family="${last ? SANS : MONO}" font-weight="${last ? 800 : 500}" fill="${p.ink}" text-anchor="${n === 1 ? 'start' : i === 0 ? 'start' : last ? 'end' : 'middle'}" opacity="${last ? 1 : 0.75}">${esc(h)}</text>`;
  });
  return out;
}

export function buildMemeFront(m, nounSvg) {
  const p = PALETTES[m.palette], line = FUTURE_LINES[m.line], ch = changesOf(m);
  const lines = wrap(line, 20);
  const size = lines.length > 2 ? 52 : 60;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PASS_W} ${PASS_H}" width="${PASS_W}" height="${PASS_H}">
<defs><clipPath id="mf${m.seed}"><rect width="${PASS_W}" height="${PASS_H}"/></clipPath><clipPath id="mw${m.seed}"><rect x="880" y="60" width="420" height="420" rx="72"/></clipPath></defs>
<g clip-path="url(#mf${m.seed})">
<rect width="${PASS_W}" height="${PASS_H}" fill="${p.bg}"/>
<g opacity="0.28">${patternFrom(genes(m))}</g>
<rect x="866" y="46" width="448" height="448" rx="84" fill="#fff"/>
<g clip-path="url(#mw${m.seed})"><svg x="880" y="60" width="420" height="420" viewBox="0 0 320 320" shape-rendering="crispEdges">${nounBody(nounSvg)}</svg></g>
<text x="70" y="104" font-size="22" font-family="${MONO}" font-weight="600" fill="${p.accent}" letter-spacing="5">PASS IT ON</text>
${lines.map((l, i) => `<text x="68" y="${(180 + i * size * 1.08).toFixed(1)}" font-size="${size}" font-family="${SANS}" font-weight="800" fill="${p.ink}" letter-spacing="-1">${esc(l)}</text>`).join('\n')}
<text x="70" y="404" font-size="17" font-family="${MONO}" fill="${p.ink}" opacity="0.72" letter-spacing="3">HELD BY</text>
<text x="70" y="450" font-size="44" font-family="${SANS}" font-weight="800" fill="${p.ink}">${esc(holder(m))}</text>
<text x="70" y="490" font-size="17" font-family="${MONO}" fill="${p.ink}" opacity="0.72" letter-spacing="2">GENERATION ${m.gen} · NOUN ${m.noun}${ch.length ? ' · NEW ' + ch.join(' + ').toUpperCase() : ''}</text>
${chain(m, p, 90, 1310, 570)}
<text x="70" y="664" font-size="15" font-family="${MONO}" fill="${p.ink}" opacity="0.72" letter-spacing="1">NOUNS MONEY · PEER TO PEER · LIVES IN THE LINK · COLLECTIBLE ART · NOT LEGAL TENDER</text>
</g>
</svg>`;
}

export function buildMemeBack(m, qr) {
  const p = PALETTES[m.palette];
  const qrBox = 340, qrX = 1000, qrY = 90;
  const { inset, scale } = passQrGeometry(qrBox, qr.size);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PASS_W} ${PASS_H}" width="${PASS_W}" height="${PASS_H}">
<defs><clipPath id="mb${m.seed}"><rect width="${PASS_W}" height="${PASS_H}"/></clipPath></defs>
<g clip-path="url(#mb${m.seed})">
<rect width="${PASS_W}" height="${PASS_H}" fill="${p.bg}"/>
${patternFrom(genes(m))}
<rect x="40" y="40" width="${PASS_W - 80}" height="${PASS_H - 80}" rx="24" fill="none" stroke="${p.ink}" stroke-width="2" opacity="0.45"/>
<rect x="80" y="80" width="600" height="300" rx="18" fill="${p.bg}" opacity="0.93"/>
<text x="110" y="128" font-size="20" font-family="${MONO}" font-weight="600" fill="${p.accent}" letter-spacing="4">AN IDEA THAT TRAVELS</text>
<text x="108" y="190" font-size="48" font-family="${SANS}" font-weight="800" fill="${p.ink}">Scan to receive.</text>
<text x="108" y="248" font-size="48" font-family="${SANS}" font-weight="800" fill="${p.ink}">Then pass it on.</text>
<text x="110" y="304" font-size="22" font-family="${SANS}" fill="${p.ink}" opacity="0.85">Every copy changes a little.</text>
<text x="110" y="338" font-size="22" font-family="${SANS}" fill="${p.ink}" opacity="0.85">It lives only while people share it.</text>
<rect x="${qrX - 20}" y="${qrY - 20}" width="${qrBox + 40}" height="${qrBox + 96}" rx="26" fill="${p.bg}" opacity="0.93"/>
<rect x="${qrX}" y="${qrY}" width="${qrBox}" height="${qrBox}" fill="#fff"/>
<path transform="translate(${qrX + inset} ${qrY + inset}) scale(${scale})" d="${qr.path}" fill="none" stroke="#111" shape-rendering="crispEdges"/>
<text x="${qrX + qrBox / 2}" y="${qrY + qrBox + 52}" font-size="20" font-family="${MONO}" font-weight="600" fill="${p.ink}" text-anchor="middle" letter-spacing="3">SCAN · RECEIVE · PASS ON</text>
<rect x="80" y="${PASS_H - 128}" width="820" height="52" rx="12" fill="${p.bg}" opacity="0.93"/>
<text x="104" y="${PASS_H - 95}" font-size="16" font-family="${MONO}" fill="${p.ink}" letter-spacing="1.5">NOUNS MONEY · GENERATION ${m.gen} · ${m.mutations} MUTATIONS · NOT LEGAL TENDER</text>
</g>
</svg>`;
}
