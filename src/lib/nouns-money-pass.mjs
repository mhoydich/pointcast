// Nouns Money Pass: the back side for the Nordic 2027 fronts.
//
// The front of every pass is one of the 14 Nordic 2027 visual studies
// (public/images/nouns-money/nordic-2027/*.webp, 1400 x 700). This module
// draws the matching back as a 1400 x 700 SVG string: a tint of the note's
// own colors, a guilloche rosette, wave lines, denomination microtext, a
// watermark window holding a ghost Nouns noggles mark, and a QR code that
// opens the same pass again.
//
// Pure ES module: no DOM, no network. The page passes in the QR path; the
// tests call it in Node.

export const PASS_W = 1400;
export const PASS_H = 700;
export const PASS_NAME_MAX = 24;
export const PASS_ORIGIN = 'https://pointcast.xyz';
export const PASS_PATH = '/nouns-money/pass/';

/** One entry per Nordic 2027 study, in the order of NORDIC_STUDIES. */
export const PASS_DESIGNS = [
  { id: '01', file: '01-ice-blue-one', name: 'Ice Blue One', d: '1', word: 'ONE', ink: '#1E3A6E', tint: '#E8F0FA', noun: 0 },
  { id: '02', file: '02-linen-vermilion-five', name: 'Linen Vermilion Five', d: '5', word: 'FIVE', ink: '#C9381F', tint: '#F6EEE6', noun: 1 },
  { id: '03', file: '03-glacier-mint-ten', name: 'Glacier Mint Ten', d: '10', word: 'TEN', ink: '#34474D', tint: '#EAF4F0', noun: 2 },
  { id: '04', file: '04-lilac-ultramarine-twenty', name: 'Lilac Ultramarine Twenty', d: '20', word: 'TWENTY', ink: '#2A3A9E', tint: '#E8E4F7', noun: 3 },
  { id: '05', file: '05-salmon-forest-fifty', name: 'Salmon Forest Fifty', d: '50', word: 'FIFTY', ink: '#1F5A3A', tint: '#F8E9E2', noun: 4 },
  { id: '06', file: '06-rose-charcoal-100', name: 'Rose Charcoal 100', d: '100', word: 'ONE HUNDRED', ink: '#473D42', tint: '#F3E5E2', noun: 5 },
  { id: '07', file: '07-cobalt-chalk-1', name: 'Cobalt Chalk One', d: '1', word: 'ONE', ink: '#1546B8', tint: '#E9F0FA', noun: 6 },
  { id: '08', file: '08-sage-copper-5', name: 'Sage Copper Five', d: '5', word: 'FIVE', ink: '#3B5741', tint: '#E8EEE3', noun: 7 },
  { id: '09', file: '09-pearl-electric-yellow-10', name: 'Pearl Electric Yellow Ten', d: '10', word: 'TEN', ink: '#383838', tint: '#F4F3EA', noun: 8 },
  { id: '10', file: '10-midnight-teal-silver-20', name: 'Midnight Teal Silver Twenty', d: '20', word: 'TWENTY', ink: '#12333A', tint: '#DFE8E9', noun: 9 },
  { id: '11', file: '11-arctic-cobalt-200', name: 'Arctic Cobalt 200', d: '200', word: 'TWO HUNDRED', ink: '#1C5DB8', tint: '#E8F1FA', noun: null },
  { id: '12', file: '12-moss-ochre-500', name: 'Moss Ochre 500', d: '500', word: 'FIVE HUNDRED', ink: '#2D5A2E', tint: '#F1EEDC', noun: null },
  { id: '13', file: '13-coral-ink-2', name: 'Coral Ink Two', d: '2', word: 'TWO', ink: '#D9472C', tint: '#F8EAE2', noun: null },
  { id: '14', file: '14-violet-fluorogreen-25', name: 'Violet Fluorogreen 25', d: '25', word: 'TWENTY-FIVE', ink: '#5B3FB0', tint: '#ECE8F7', noun: null },
];

export const findDesign = (id) => PASS_DESIGNS.find((d) => d.id === id) || PASS_DESIGNS[3];
export const frontSrc = (design) => `/images/nouns-money/nordic-2027/${design.file}.webp`;

/** Keep a holder name short and printable: letters, numbers, spaces and a few marks. */
export function cleanName(raw) {
  return String(raw ?? '')
    .normalize('NFKC')
    .replace(/[^\p{L}\p{N} .,'&!?@#-]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, PASS_NAME_MAX);
}

export function passUrl(design, name, origin = PASS_ORIGIN) {
  const q = new URLSearchParams({ d: design.id });
  const n = cleanName(name);
  if (n) q.set('n', n);
  return `${origin}${PASS_PATH}?${q}`;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const SANS = "Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif";
const MONO = "'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace";

/** Hypotrochoid rosette, the guilloche staple. */
function rosette(cx, cy, R, r, d, steps = 1400) {
  const pts = [];
  const turns = r / gcd(R, r);
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2 * turns;
    const x = (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t);
    const y = (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t);
    pts.push(`${(cx + x).toFixed(1)} ${(cy + y).toFixed(1)}`);
  }
  return `M${pts.join('L')}`;
}
function gcd(a, b) { return b ? gcd(b, a % b) : a; }

function waves(ink) {
  let out = '';
  for (let k = 0; k < 14; k++) {
    let d = '';
    for (let x = -10; x <= PASS_W + 10; x += 20) {
      const y = 470 + k * 13 + Math.sin(x / 120 + k * 0.45) * 26 + Math.sin(x / 41 + k) * 4;
      d += `${x === -10 ? 'M' : 'L'}${x} ${y.toFixed(1)}`;
    }
    out += `<path d="${d}" fill="none" stroke="${ink}" stroke-width="1.1" opacity="0.16"/>`;
  }
  return out;
}

function microtext(design) {
  const row = `${design.d} NOUNS MONEY `.repeat(40);
  let out = '';
  for (let y = 40; y < PASS_H; y += 22) {
    out += `<text x="${(y * 7) % 90 - 90}" y="${y}" font-size="12" font-family="${MONO}" fill="${design.ink}" opacity="0.055" letter-spacing="1">${esc(row)}</text>`;
  }
  return out;
}

function noggles(x, y, u, frame) {
  const r = (a, b, w, h, f) => `<rect x="${a}" y="${b}" width="${w}" height="${h}" fill="${f}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${u})">` +
    r(3, 0, 5, 5, frame) + r(10, 0, 5, 5, frame) + r(8, 1.5, 2, 1, frame) + r(0, 1.5, 3, 1, frame) + r(0, 1.5, 1, 2.5, frame) +
    r(4, 1, 1.5, 3, '#fff') + r(5.5, 1, 1.5, 3, '#000') + r(11, 1, 1.5, 3, '#fff') + r(12.5, 1, 1.5, 3, '#000') + '</g>';
}

/**
 * @param {object} o
 * @param {object} o.design   an entry of PASS_DESIGNS
 * @param {string} [o.name]   holder name, cleaned here
 * @param {string} [o.date]   ISO date shown as the issue date
 * @param {{ path: string, size: number }} o.qr  QR modules as one SVG path in a size x size grid
 */
export function buildBackSvg({ design, name = '', date = '', qr }) {
  const ink = design.ink;
  const n = cleanName(name);
  const big = design.d.length >= 3 ? 230 : design.d.length === 2 ? 290 : 330;
  const qrBox = 300, qrX = 1012, qrY = 92;
  const scale = (qrBox - 36) / qr.size;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PASS_W} ${PASS_H}" width="${PASS_W}" height="${PASS_H}">
<defs>
  <clipPath id="pclip"><rect width="${PASS_W}" height="${PASS_H}"/></clipPath>
</defs>
<g clip-path="url(#pclip)">
<rect width="${PASS_W}" height="${PASS_H}" fill="${design.tint}"/>
${microtext(design)}
<path d="${rosette(500, 330, 210, 75, 120)}" fill="none" stroke="${ink}" stroke-width="0.9" opacity="0.2"/>
<path d="${rosette(500, 330, 150, 52, 70)}" fill="none" stroke="${ink}" stroke-width="0.8" opacity="0.16"/>
${waves(ink)}
<rect x="24" y="24" width="${PASS_W - 48}" height="${PASS_H - 48}" fill="none" stroke="${ink}" stroke-width="2" opacity="0.5"/>
<rect x="34" y="34" width="${PASS_W - 68}" height="${PASS_H - 68}" fill="none" stroke="${ink}" stroke-width="0.8" opacity="0.4"/>

<rect x="752" y="70" width="210" height="560" rx="10" fill="#fff" opacity="0.55"/>
${noggles(775, 315, 10.3, ink).replace('<g ', '<g opacity="0.2" ')}
<text x="857" y="606" font-size="34" font-family="${SANS}" font-weight="800" fill="${ink}" opacity="0.35" text-anchor="middle">${esc(design.d)}</text>

${noggles(70, 78, 4.2, ink)}
<text x="150" y="118" font-size="56" font-family="${SANS}" font-weight="800" fill="${ink}" letter-spacing="-0.5">NOUNS MONEY</text>
<text x="72" y="164" font-size="22" font-family="${MONO}" font-weight="600" fill="${ink}" letter-spacing="3">2027 · PASS · ${esc(design.word)}</text>
<text x="58" y="590" font-size="${big}" font-family="${SANS}" font-weight="800" fill="${ink}" letter-spacing="-8">${esc(design.d)}</text>

<rect x="${qrX}" y="${qrY}" width="${qrBox}" height="${qrBox}" rx="18" fill="#fff"/>
<path transform="translate(${qrX + 18} ${qrY + 18}) scale(${scale})" d="${qr.path}" fill="none" stroke="#111" shape-rendering="crispEdges"/>
<text x="${qrX + qrBox / 2}" y="${qrY + qrBox + 40}" font-size="19" font-family="${MONO}" font-weight="600" fill="${ink}" text-anchor="middle" letter-spacing="2">SCAN · OPEN THIS PASS</text>
<text x="1012" y="510" font-size="16" font-family="${MONO}" fill="${ink}" opacity="0.7" letter-spacing="2">ISSUED TO</text>
<text x="1012" y="552" font-size="36" font-family="${SANS}" font-weight="700" fill="${ink}">${esc(n || 'Anyone')}</text>
<text x="1012" y="590" font-size="16" font-family="${MONO}" fill="${ink}" opacity="0.7" letter-spacing="1">${esc(date)}${date ? ' · ' : ''}DESIGN ${esc(design.id)}/14</text>
<text x="72" y="652" font-size="15" font-family="${MONO}" fill="${ink}" opacity="0.8" letter-spacing="1">COLLECTIBLE ART · NOT LEGAL TENDER · CC0 NOUNS ART · POINTCAST.XYZ/NOUNS-MONEY</text>
</g>
</svg>`;
}
