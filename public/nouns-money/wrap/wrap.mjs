// Drawing and link code for "wrap something". Everything is painted on canvas, so typed
// words are only ever drawn as letters, never read as markup.
import { PALETTE, PARTS } from './nouns.js';

export const HEADS = Object.keys(PARTS.head);
export const PATTERNS = { rows: 'rows', drop: 'half-drop', stripe: 'stripe', check: 'check' };
export const PAPERS = {
  fir: { name: 'fir green', paper: '#1d4a3a', ink: '#f2d27e', soft: '#2b624d', alt: '#ece2c6', altInk: '#1d4a3a' },
  berry: { name: 'cranberry', paper: '#9e2a37', ink: '#ffe6c9', soft: '#b5404a', alt: '#f4c9c0', altInk: '#8a1f2c' },
  night: { name: 'midnight', paper: '#1f2b55', ink: '#bcd6ff', soft: '#31407a', alt: '#d9e4fb', altInk: '#1f2b55' },
  butter: { name: 'butter', paper: '#f6d465', ink: '#4a2f12', soft: '#fbe59c', alt: '#fff3c9', altInk: '#a2431d' },
  blush: { name: 'blush', paper: '#f4bfc6', ink: '#7b1f43', soft: '#fad7da', alt: '#fbe9e4', altInk: '#b33a5b' },
  kraft: { name: 'brown kraft', paper: '#c59c6c', ink: '#2e1d10', soft: '#d3b084', alt: '#e7d3b0', altInk: '#8c2f22' },
};
export const RIBBONS = {
  red: ['red', '#c92f36'], gold: ['gold', '#d9a62e'], cream: ['cream', '#f3ead4'], green: ['green', '#2f7d55'],
  blue: ['sky blue', '#5fa8e0'], pink: ['pink', '#ee7fa4'], ink: ['black', '#24202a'],
};
export const LIMITS = { to: 40, from: 40, line: 90 };

// ---------- choices and the link that carries them ----------

export const DEFAULTS = {
  head: 'frog', body: 'red', accessory: 'clover', glasses: 'square-blue',
  pattern: 'drop', paper: 'fir', ribbon: 'red', to: '', from: '', line: '',
};
const segments = (text) => (Intl.Segmenter
  ? Array.from(new Intl.Segmenter().segment(text), (s) => s.segment)
  : Array.from(text));
// One line of plain text: no control or direction-override characters, and a hard length
// limit that never cuts an emoji in half.
export function clean(value, max) {
  const flat = String(value ?? '').slice(0, max * 12).replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029\u202a-\u202e\u2066-\u2069]+/g, ' ');
  let out = '';
  for (const g of segments(flat)) {
    if (out.length + g.length > max) break;
    out += g;
  }
  return out;
}
const KINDS = { head: PARTS.head, body: PARTS.body, accessory: PARTS.accessory, glasses: PARTS.glasses, pattern: PATTERNS, paper: PAPERS, ribbon: RIBBONS };
export function encode(state) {
  const q = new URLSearchParams();
  for (const k of Object.keys(KINDS)) q.set(k, state[k]);
  for (const k of Object.keys(LIMITS)) if (state[k]) q.set(k, state[k]);
  return q.toString();
}
export function decode(hash) {
  const q = new URLSearchParams(String(hash).replace(/^#/, '').slice(0, 4000));
  const state = { ...DEFAULTS };
  for (const [k, table] of Object.entries(KINDS)) if (q.has(k) && Object.hasOwn(table, q.get(k))) state[k] = q.get(k);
  for (const [k, max] of Object.entries(LIMITS)) state[k] = clean(q.get(k), max);
  return state;
}

// ---------- the Noun ----------

const blank = () => Array.from({ length: 32 }, () => Array(32).fill(null));
function paint(grid, data) {
  const b = data.slice(2).match(/../g).map((h) => parseInt(h, 16));
  const [, top, right, , left] = b;
  let x = left, y = top;
  for (let i = 5; i < b.length; i += 2) {
    let len = b[i];
    while (len > 0) {
      const run = Math.min(len, right - x);
      if (b[i + 1]) for (let k = 0; k < run; k++) grid[y][x + k] = `#${PALETTE[b[i + 1]]}`;
      x += run; len -= run;
      if (x >= right) { x = left; y++; }
    }
  }
  return grid;
}
const parts = (n) => [PARTS.body[n.body], PARTS.accessory[n.accessory], PARTS.head[n.head], PARTS.glasses[n.glasses]];
export const fullColour = (n) => parts(n).reduce(paint, blank());
// The one-ink print. The whole Noun goes down in ink; markings (the accessory, a mouth, a
// patch) take a lighter screen of the same ink so it isn't a flat blob. Then the frames and
// pupils are left as bare paper and the whites of the eyes inked, so the face looks back.
const light = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
const mix = (a, b, t) => `#${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('')}`;
export function oneInk(n, ink, paper) {
  const [body, accessory, head, glasses] = parts(n).map((data) => paint(blank(), data));
  const tint = mix(ink, paper, 0.42);
  // The colour a part mostly is.
  const main = (layer) => {
    const count = new Map();
    for (const c of layer.flat()) if (c) count.set(c, (count.get(c) || 0) + 1);
    return [...count].sort((a, b) => b[1] - a[1])[0]?.[0];
  };
  const headMain = main(head);
  return body.map((row, y) => row.map((c, x) => {
    const eye = glasses[y][x];
    if (eye) return [1, 3, 5].every((i) => parseInt(eye.slice(i, i + 2), 16) > 240) ? ink : paper;
    if (head[y][x]) return Math.abs(light(head[y][x]) - light(headMain)) > 0.14 ? tint : ink;
    if (accessory[y][x]) return tint;
    return c ? ink : null;
  }));
}
export function drawGrid(ctx, grid, x, y, px) {
  for (let r = 0; r < 32; r++) for (let c = 0; c < 32;) {
    const colour = grid[r][c];
    let n = 1;
    while (c + n < 32 && grid[r][c + n] === colour) n++;
    if (colour) { ctx.fillStyle = colour; ctx.fillRect(x + c * px, y + r * px, n * px, px); }
    c += n;
  }
}

// ---------- the paper ----------

// Cell width in sheet units. A 1080 wide sheet holds exactly five.
const T = 216;
const PX = 5; // one Noun pixel; a Noun is 160 wide
function sparkle(ctx, x, y, u, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(x - u / 2, y - u * 2.5, u, u * 5);
  ctx.fillRect(x - u * 2.5, y - u / 2, u * 5, u);
  ctx.fillRect(x - u * 1.5, y - u * 1.5, u * 3, u * 3);
}
// Fills 0..w by 0..h with the chosen paper. The caller sets the scale. With `whole`,
// a Noun that would run off the top or bottom is left out.
export function drawPaper(ctx, w, h, state, whole = false) {
  const p = PAPERS[state.paper], kind = state.pattern;
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
  ctx.fillStyle = p.paper; ctx.fillRect(0, 0, w, h);
  if (kind === 'stripe') {
    // Lines where x + y is a whole number of cells, so the sheet tiles without a break.
    ctx.strokeStyle = p.soft; ctx.lineWidth = T * 0.2; ctx.lineCap = 'butt';
    for (let d = 0; d <= w + h + T; d += T) { ctx.beginPath(); ctx.moveTo(d + T, -T); ctx.lineTo(d - h - T, h + T); ctx.stroke(); }
  }
  const main = oneInk(state, p.ink, p.paper);
  const other = kind === 'check' ? oneInk(state, p.altInk, p.alt) : null;
  const size = 32 * PX, pad = (T - size) / 2;
  for (let col = 0; col * T < w; col++) {
    const shift = kind === 'drop' && col % 2 ? T / 2 : 0;
    for (let row = -1; row * T + shift < h; row++) {
      const x = col * T, y = row * T + shift, odd = kind === 'check' && (col + row) % 2 !== 0;
      if (odd) { ctx.fillStyle = p.alt; ctx.fillRect(x, y, T, T); }
      if (whole && (y < 0 || y + T > h)) continue;
      if (kind === 'stripe') {
        // A collar of bare paper so the Noun stays crisp where a stripe runs behind it.
        const halo = main.map((r) => r.map((c) => (c ? p.paper : null)));
        for (const dx of [-1, 0, 1]) for (const dy of [-1, 0, 1]) drawGrid(ctx, halo, x + pad + dx * PX * 2, y + (T - size) - 8 + dy * PX * 2, PX);
      }
      drawGrid(ctx, odd ? other : main, x + pad, y + (T - size) - 8, PX);
    }
  }
  // Small pixel sparkles where four cells meet.
  if (kind === 'rows' || kind === 'drop') {
    for (let col = 0; col * T <= w; col++) {
      const shift = kind === 'drop' ? (col % 2 ? T * 0.75 : T * 0.25) : 0;
      for (let row = -1; row * T + shift <= h + T; row++) sparkle(ctx, col * T, row * T + shift + 4, 4, p.ink);
    }
  }
  ctx.restore();
}

// ---------- ribbon, tag and string ----------

function shade(hex, amount) {
  const to = amount < 0 ? 0 : 255, t = Math.abs(amount);
  return `#${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - t) + to * t).toString(16).padStart(2, '0')).join('')}`;
}
function shadow(ctx, k, blur, dy, alpha = 0.3) {
  ctx.shadowColor = `rgba(20,10,5,${alpha})`; ctx.shadowBlur = blur * k; ctx.shadowOffsetX = 0; ctx.shadowOffsetY = dy * k;
}
function band(ctx, k, colour, x, y, w, h) {
  const down = h > w;
  const g = ctx.createLinearGradient(x, y, down ? x + w : x, down ? y : y + h);
  for (const [at, a] of [[0, -0.22], [0.12, 0], [0.34, 0.26], [0.55, 0], [0.88, -0.06], [1, -0.24]]) g.addColorStop(at, shade(colour, a));
  ctx.save(); shadow(ctx, k, 16, 6); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.restore();
}
function bow(ctx, k, colour, x, y) {
  const shape = (fill, d) => { ctx.fillStyle = fill; ctx.fill(new Path2D(d)); };
  ctx.save(); ctx.translate(x, y);
  for (const side of [-1, 1]) {
    ctx.save(); ctx.scale(side, 1); shadow(ctx, k, 14, 8);
    shape(shade(colour, -0.1), 'M6 10 C40 70 62 130 108 196 L80 190 L66 222 C40 150 14 90 -16 24 Z');
    shape(colour, 'M0 0 C34 -104 172 -128 180 -44 C188 40 92 62 0 0 Z');
    ctx.shadowColor = 'transparent';
    shape(shade(colour, -0.28), 'M12 -4 C58 -58 132 -76 140 -38 C146 -2 80 14 12 -4 Z');
    shape(shade(colour, -0.12), 'M12 -4 C60 -30 112 -40 140 -34 C138 -2 80 14 12 -4 Z');
    ctx.strokeStyle = shade(colour, 0.32); ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.stroke(new Path2D('M40 -62 C78 -90 134 -98 158 -70'));
    ctx.restore();
  }
  shadow(ctx, k, 10, 4);
  shape(colour, 'M-30 -30 Q0 -40 30 -30 Q40 0 30 30 Q0 40 -30 30 Q-40 0 -30 -30 Z');
  ctx.shadowColor = 'transparent';
  shape(shade(colour, 0.2), 'M-18 -32 Q0 -37 8 -34 Q-4 0 6 34 Q-6 36 -18 32 Q-28 0 -18 -32 Z');
  ctx.restore();
}

const HAND = '"Wrap Marker", "Marker Felt", cursive';
const PLAIN = '"Wrap Jost", system-ui, sans-serif';
const SERIF = '"Wrap Fraunces", Georgia, serif';

// Break text into lines no wider than `width`, splitting a long word between letters if it has to.
function wrapLines(ctx, text, width) {
  const lines = [];
  let line = '';
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const joined = line ? `${line} ${word}` : word;
    if (ctx.measureText(joined).width <= width) { line = joined; continue; }
    if (line) lines.push(line);
    line = '';
    if (ctx.measureText(word).width <= width) { line = word; continue; }
    for (const g of segments(word)) {
      if (line && ctx.measureText(line + g).width > width) { lines.push(line); line = ''; }
      line += g;
    }
  }
  if (line) lines.push(line);
  return lines;
}
// Draw all of `text` inside the box: first on one line, smaller if needed, then on more lines.
function fit(ctx, text, box, font, max, oneLineMin) {
  const { x, y, w, h, align = 'left', valign = 'bottom' } = box;
  if (!text.trim()) return;
  let size = max, lines;
  for (;; size -= 1) {
    ctx.font = font(size);
    lines = wrapLines(ctx, text, w);
    const tall = lines.length * size * 1.18;
    if (size <= 9 || (tall <= h && (lines.length === 1 || size <= oneLineMin))) break;
  }
  const lh = size * 1.18, used = lines.length * lh;
  let top = valign === 'bottom' ? y + h - used : y + (h - used) / 2;
  ctx.save();
  ctx.beginPath(); ctx.rect(x - 14, y - 8, w + 28, h + 18); ctx.clip();
  ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  for (const l of lines) { ctx.fillText(l, align === 'center' ? x + w / 2 : x, top + size * 0.92); top += lh; }
  ctx.restore();
}

export const TAG = { w: 540, h: 720, hole: [270, 58] };
// The gift tag on its own canvas, with a real hole punched through it.
function makeTag(state, k) {
  const c = document.createElement('canvas');
  c.width = Math.ceil(TAG.w * k); c.height = Math.ceil(TAG.h * k);
  const ctx = c.getContext('2d');
  ctx.scale(k, k);
  const { w, h } = TAG, [hx, hy] = TAG.hole, p = PAPERS[state.paper];
  ctx.fillStyle = '#fbf6e9';
  ctx.fill(new Path2D(`M118 0 H${w - 118} L${w} 96 V${h - 16} Q${w} ${h} ${w - 16} ${h} H16 Q0 ${h} 0 ${h - 16} V96 Z`));
  ctx.strokeStyle = '#d8ccae'; ctx.lineWidth = 2;
  ctx.stroke(new Path2D(`M124 14 H${w - 124} L${w - 14} 103 V${h - 14} H14 V103 Z`));

  const grid = fullColour(state);
  ctx.fillStyle = '#d5d7e1'; ctx.fillRect(110, 106, 320, 320);
  drawGrid(ctx, grid, 110, 106, 10);

  ctx.fillStyle = '#6f6354'; ctx.font = `700 19px ${PLAIN}`;
  ctx.fillText('TO', 40, 492); ctx.fillText('FROM', 40, 566);
  ctx.strokeStyle = '#a8997c'; ctx.lineWidth = 2; ctx.setLineDash([3, 6]);
  for (const y of [502, 576]) { ctx.beginPath(); ctx.moveTo(118, y); ctx.lineTo(w - 40, y); ctx.stroke(); }
  ctx.setLineDash([]);
  ctx.fillStyle = shade(p.altInk, -0.15);
  const hand = (s) => `${s}px ${HAND}`;
  fit(ctx, state.to, { x: 122, y: 438, w: w - 166, h: 60 }, hand, 44, 24);
  fit(ctx, state.from, { x: 122, y: 512, w: w - 166, h: 60 }, hand, 44, 24);
  ctx.fillStyle = '#241c14';
  fit(ctx, state.line, { x: 44, y: 594, w: w - 88, h: 78, align: 'center', valign: 'middle' }, (s) => `italic 500 ${s}px ${SERIF}`, 34, 27);
  ctx.fillStyle = '#7c705f'; ctx.font = `500 15px ${PLAIN}`; ctx.textAlign = 'center';
  ctx.fillText('CC0, art note, no cash value', w / 2, h - 24);

  // reinforcing ring, then punch
  ctx.fillStyle = '#e2d3ab'; ctx.beginPath(); ctx.arc(hx, hy, 34, 0, Math.PI * 2); ctx.fill();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath(); ctx.arc(hx, hy, 18, 0, Math.PI * 2); ctx.fill();
  return c;
}
function cord(ctx, k, path) {
  ctx.save(); ctx.lineCap = 'round';
  shadow(ctx, k, 4, 3, 0.45); ctx.strokeStyle = '#7d5f3b'; ctx.lineWidth = 7; ctx.stroke(path);
  ctx.shadowColor = 'transparent'; ctx.strokeStyle = '#f7ecd2'; ctx.lineWidth = 4; ctx.stroke(path);
  ctx.setLineDash([4, 6]); ctx.strokeStyle = '#c4533f'; ctx.lineWidth = 2; ctx.stroke(path);
  ctx.restore();
}
// Tag hanging from (knot) with its hole at (hx, hy) in sheet units. One strand goes
// behind the tag and shows through the hole; the other comes over the front and into it.
function hangTag(ctx, k, state, knot, [hx, hy], scale, tilt) {
  const [kx, ky] = knot, dx = hx - kx, dy = hy - ky;
  cord(ctx, k, new Path2D(`M${kx} ${ky} C${kx + dx * 0.45} ${ky - 40 * scale} ${hx + 24 * scale} ${hy - 130 * scale} ${hx} ${hy}`));
  ctx.save();
  ctx.translate(hx, hy); ctx.rotate(tilt); shadow(ctx, k, 30, 16, 0.38);
  ctx.drawImage(makeTag(state, k * scale), -TAG.hole[0] * scale, -TAG.hole[1] * scale, TAG.w * scale, TAG.h * scale);
  ctx.restore();
  cord(ctx, k, new Path2D(`M${kx} ${ky} C${kx + dx * 0.2} ${ky + dy * 0.75} ${hx - 120 * scale} ${hy + 34 * scale} ${hx - 2} ${hy + 4}`));
}

export const SHEET = { w: 1080, h: 1350 };
// The finished present: paper, ribbon, bow and tag. `k` is pixels per sheet unit.
export function drawGift(canvas, state, k) {
  canvas.width = SHEET.w * k; canvas.height = SHEET.h * k;
  const ctx = canvas.getContext('2d');
  ctx.scale(k, k);
  drawPaper(ctx, SHEET.w, SHEET.h, state);
  const colour = RIBBONS[state.ribbon][1], knot = [232, 326];
  band(ctx, k, colour, knot[0] - 44, 0, 88, SHEET.h);
  band(ctx, k, colour, 0, knot[1] - 44, SHEET.w, 88);
  bow(ctx, k, colour, ...knot);
  hangTag(ctx, k, state, knot, [686, 556], 1, -0.07);
}
// The link preview card, 1200 by 630, made from the same pieces.
export function drawCard(canvas, state) {
  canvas.width = 1200; canvas.height = 630;
  const ctx = canvas.getContext('2d');
  drawPaper(ctx, 1200, 630, state);
  const colour = RIBBONS[state.ribbon][1], knot = [612, 150];
  band(ctx, 1, colour, knot[0] - 34, 0, 68, 630);
  band(ctx, 1, colour, 0, knot[1] - 34, 1200, 68);
  ctx.save(); ctx.translate(...knot); ctx.scale(0.78, 0.78); bow(ctx, 0.78, colour, 0, 0); ctx.restore();
  ctx.save(); shadow(ctx, 1, 26, 12, 0.4); ctx.fillStyle = '#fbf6e9'; ctx.fillRect(52, 330, 530, 248); ctx.restore();
  ctx.fillStyle = '#241c14'; ctx.font = `italic 600 92px ${SERIF}`;
  ctx.fillText('wrap', 92, 430); ctx.fillText('something', 92, 514);
  ctx.fillStyle = '#6f6354'; ctx.font = `500 23px ${PLAIN}`;
  ctx.fillText('make the paper, write the tag', 96, 556);
  hangTag(ctx, 1, state, knot, [926, 160], 0.6, -0.07);
}
export const loadFonts = () => Promise.all([
  `40px "Wrap Marker"`, `500 20px "Wrap Jost"`, `700 20px "Wrap Jost"`, `italic 500 30px "Wrap Fraunces"`, `italic 600 30px "Wrap Fraunces"`,
].map((f) => document.fonts.load(f))).catch(() => {});
