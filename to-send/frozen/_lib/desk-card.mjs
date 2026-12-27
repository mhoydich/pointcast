// The card for one desk, 1200 by 630: a night office, three desks in a row. Flat
// shapes and whole Nouns; nothing is ever drawn over a Noun. `art` is
// desk-staff-data.json and `things` is desk-things.json (16 by 16 pictures).
import { commas, esc, lampWords } from './desks.mjs';
import { pixels } from './desk-staff.mjs';

const NAVY = '#13204d', DEEP = '#0b1533', CREAM = '#ffeecb', SUN = '#ffb81f', CORAL = '#ff5f3f', BLUE = '#33488f', SKY = '#8fb4ff', BROWN = '#8a5a34';
const FLOOR = 520;
// What jost-700-latin.bin can draw.
const DRAWABLE = /^[\x20-\x7e\xa0-\xff\u2014\u2018\u2019]+$/;

export const nameOnCard = (name) => (DRAWABLE.test(name) ? name : 'somebody');

const rect = (x, y, w, h, fill, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${more}/>`;
const poly = (points, fill, more = '') => `<polygon points="${points}" fill="${fill}"${more}/>`;
const text = (x, y, size, words, fill, anchor = 'start') => `<text x="${x}" y="${y}" font-family="Jost" font-weight="700" font-size="${size}" fill="${fill}" text-anchor="${anchor}">${esc(words)}</text>`;

/** Runs of one colour as one rect each. */
function blocks(colourAt, size, x0, y0, scale) {
  let out = '';
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size;) {
      const c = colourAt(x, y);
      let end = x + 1;
      while (end < size && colourAt(end, y) === c) end++;
      if (c) out += rect(x0 + x * scale, y0 + y * scale, (end - x) * scale, scale, c);
      x = end;
    }
  }
  return `<g shape-rendering="crispEdges">${out}</g>`;
}

export function nounSvg(art, n, x, y, scale) {
  const p = pixels(art, n);
  const at = (i, j) => {
    const o = (j * 32 + i) * 4;
    return p[o + 3] ? `#${[0, 1, 2].map((k) => p[o + k].toString(16).padStart(2, '0')).join('')}` : '';
  };
  return `<g id="noun-${n}">${blocks(at, 32, x, y, scale)}</g>`;
}

function thingSvg(things, i, x, y, scale) {
  const t = things.things[i];
  if (!t) return '';
  return blocks((a, b) => { const c = t.px[b * 16 + a]; return c === '.' ? '' : t.pal[parseInt(c, 36)]; }, 16, x, y, scale);
}

// Sizes: the middle desk, and the two beside it.
const BIG = { noun: 9, gap: 4, wide: 260, tall: 130, top: 16, leg: 16, thing: 6, u: 1 };
const SMALL = { noun: 4, gap: 2, wide: 130, tall: 64, top: 9, leg: 9, thing: 3, u: 0.5 };

/** The desk's box starts at x and stands on the floor. */
function litDesk(s, x, things, thing) {
  const y = FLOOR - s.tall, u = s.u, right = x + s.wide;
  const lampX = right - 36 * u;
  const headY = y - 122 * u;
  return [
    rect(x + s.leg, y + s.top, s.leg, s.tall - s.top, '#6b4427'),
    rect(right - 2 * s.leg, y + s.top, s.leg, s.tall - s.top, '#6b4427'),
    rect(right - 100 * u, y + s.top, 76 * u, 52 * u, '#75492a'),
    rect(right - 74 * u, y + s.top + 22 * u, 24 * u, 8 * u, SUN),
    rect(x, y, s.wide, s.top, BROWN),
    rect(x, y, s.wide, 4 * u, '#a97448'),
    rect(lampX - 20 * u, y - 8 * u, 40 * u, 8 * u, CORAL),
    rect(lampX - 4 * u, headY, 8 * u, 118 * u, CORAL),
    rect(lampX - 40 * u, headY, 44 * u, 8 * u, CORAL),
    poly(`${lampX - 62 * u},${headY + 26 * u} ${lampX - 50 * u},${headY - 8 * u} ${lampX - 26 * u},${headY - 8 * u} ${lampX - 14 * u},${headY + 26 * u}`, CORAL),
    rect(lampX - 54 * u, headY + 26 * u, 32 * u, 7 * u, CREAM),
    thingSvg(things, thing, x + 36 * u, y - 16 * s.thing, s.thing),
  ].join('');
}

/** Light first, so it sits behind everything, the Noun too. */
function glow(s, x0, x) {
  const u = s.u, y = FLOOR - s.tall, lampX = x + s.wide - 36 * u, headY = y - 122 * u;
  const cx = (x0 + x + s.wide) / 2, rx = (x + s.wide - x0) / 2 + 24 * u;
  return `<ellipse cx="${cx}" cy="${y - 50 * u}" rx="${rx}" ry="${190 * u}" fill="${SUN}" opacity="0.07"/>`
    + poly(`${lampX - 54 * u},${headY + 30 * u} ${lampX - 22 * u},${headY + 30 * u} ${lampX + 14 * u},${y} ${x + 16 * u},${y}`, SUN, ' opacity="0.26"')
    + `<ellipse cx="${cx}" cy="${FLOOR + 4 * u}" rx="${rx}" ry="${30 * u}" fill="${SUN}" opacity="0.24"/>`;
}

/** Nobody's in the chair yet. It has the same box as a Noun: 128 wide in the drawing, standing on the floor. */
function chair(s, x0) {
  const k = (32 * s.noun) / 128, lit = '#4c63b8', edge = '#9db9ff';
  return `<g transform="translate(${x0} ${FLOOR - 128 * k}) scale(${k})">`
    + `<path d="M69 92V110M69 108L38 118M69 108L100 118" fill="none" stroke="${BLUE}" stroke-width="8" stroke-linecap="round"/>`
    + [38, 69, 100].map((x) => `<circle cx="${x}" cy="122" r="6" fill="${BLUE}"/>`).join('')
    + `<path d="M42 70Q44 86 58 87" fill="none" stroke="${BLUE}" stroke-width="8"/>`
    + `<rect x="33" y="20" width="16" height="58" rx="8" fill="${lit}" transform="rotate(-5 41 49)"/><rect x="45" y="25" width="4" height="48" rx="2" fill="${edge}" transform="rotate(-5 41 49)"/>`
    + `<rect x="38" y="80" width="66" height="14" rx="7" fill="${lit}"/><rect x="44" y="80" width="56" height="4" rx="2" fill="${edge}"/></g>`;
}

/** A folded card with their name on it, between the lamp and whatever else is on the desk. */
function note(s, x) {
  const y = FLOOR - s.tall, u = s.u, a = x + 140 * u;
  return poly(`${a},${y} ${a + 7 * u},${y - 46 * u} ${a + 51 * u},${y - 46 * u} ${a + 58 * u},${y}`, CREAM)
    + rect(a + 15 * u, y - 34 * u, 28 * u, 5 * u, NAVY) + rect(a + 14 * u, y - 23 * u, 20 * u, 5 * u, NAVY) + rect(a + 13 * u, y - 12 * u, 8 * u, 6 * u, CORAL);
}

/** Outline only, chair pushed in, lamp off. */
function darkDesk(s, x, label) {
  const y = FLOOR - s.tall, u = s.u, right = x + s.wide, mid = x + s.wide / 2;
  const line = ` stroke="${BLUE}" stroke-width="${s === BIG ? 6 : 4}" stroke-linejoin="round"`;
  const lampX = right - 36 * u, headY = y - 122 * u;
  return [
    // the chair's back shows above the desk, its seat and legs under it
    `<path d="M${mid - 34 * u} ${y}V${y - 66 * u}M${mid} ${y}V${y - 66 * u}M${mid + 34 * u} ${y}V${y - 66 * u}" fill="none"${line}/>`,
    rect(mid - 48 * u, y - 86 * u, 96 * u, 24 * u, DEEP, ` rx="${10 * u}"${line}`),
    rect(mid - 56 * u, y + 62 * u, 112 * u, 12 * u, 'none', line),
    `<path d="M${mid - 40 * u} ${y + 74 * u}V${FLOOR}M${mid + 40 * u} ${y + 74 * u}V${FLOOR}" fill="none"${line}/>`,
    rect(x, y, s.wide, s.top, DEEP, line),
    rect(x + s.leg, y + s.top, s.leg, s.tall - s.top, 'none', line),
    rect(right - 2 * s.leg, y + s.top, s.leg, s.tall - s.top, 'none', line),
    `<path d="M${lampX} ${y}V${headY}H${lampX - 36 * u}" fill="none"${line}/>`,
    poly(`${lampX - 62 * u},${headY + 26 * u} ${lampX - 50 * u},${headY - 8 * u} ${lampX - 26 * u},${headY - 8 * u} ${lampX - 14 * u},${headY + 26 * u}`, DEEP, line),
    label ? text(mid, FLOOR + (s === BIG ? 42 : 30), s === BIG ? 30 : 22, 'empty', SKY, 'middle') : '',
  ].join('');
}

/** One desk with its Noun, centred on cx. Returns [light, things]. */
function station(art, things, s, cx, n, state, thing, waiting = state === 'lamp') {
  const noun = 32 * s.noun, x0 = cx - (noun + s.gap + s.wide) / 2;
  if (state === 'taken' || state === 'lit' || waiting) {
    const x = x0 + noun + s.gap;
    return [glow(s, x0, x), litDesk(s, x, things, thing) + (waiting ? chair(s, x0) + note(s, x) : nounSvg(art, n, x0, FLOOR - noun, s.noun))];
  }
  return ['', darkDesk(s, cx - s.wide / 2, state === 'empty' || state === 'dark')];
}

/** Dim windows on the back wall, kept clear of the words. */
function windows() {
  let out = '';
  for (const x of [890, 986, 1082]) {
    out += rect(x, 44, 66, 106, NAVY) + rect(x + 30, 44, 6, 106, DEEP) + rect(x, 94, 66, 6, DEEP);
  }
  for (const [x, y, r] of [[906, 66, 3], [1036, 122, 2], [1134, 72, 2], [1006, 68, 2]]) out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${SKY}"/>`;
  return out;
}

export function cardSvg(art, things, f, l = 'en') {
  const desks = [station(art, things, BIG, 600, f.n, f.state, f.thing)];
  for (const [side, cx] of [[f.left, 170], [f.right, 1030]]) {
    if (side.state !== 'none') desks.push(station(art, things, SMALL, cx, side.n, side.state, side.thing, side.waiting));
  }
  const lamp = f.state === 'lamp' ? lampWords(l) : null, named = lamp && DRAWABLE.test(f.name);
  const top = !lamp ? commas(f.n) : named ? lamp.for(f.name) : lamp.on;
  const under = lamp ? (named ? lamp.on : `desk ${commas(f.n)}.`) : f.state === 'taken' ? `${nameOnCard(f.name)}'s desk.` : f.state === 'empty' ? 'is empty.' : f.state === 'kept' ? 'is kept.' : 'the front desk.';
  // A wide name still has to stop short of the windows.
  const wide = (s) => [...s].reduce((w, c) => w + (/[MW@%mw\u00c6\u0152]/.test(c) ? 0.92 : /[A-Z0-9\u00c0-\u00de]/.test(c) ? 0.68 : /[ il.,'!|:;]/.test(c) ? 0.3 : 0.55), 0);
  const size = Math.min(38, Math.floor(800 / wide(under)));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">`
    + rect(0, 0, 1200, 630, DEEP)
    + windows()
    + rect(0, FLOOR, 1200, 630 - FLOOR, NAVY)
    + desks.map((d) => d[0]).join('')
    + desks.map((d) => d[1]).join('')
    + text(56, 122, lamp ? Math.min(104, Math.floor(800 / wide(top))) : 104, top, CREAM)
    + text(60, 180, size, under, lamp ? SUN : CREAM)
    + text(56, 598, 28, lamp ? `${named ? `desk ${commas(f.n)}, ` : ''}a billion desks.` : 'a billion desks.', CREAM)
    + text(1144, 598, 28, '@officenoun', SKY, 'end')
    + '</svg>';
}
