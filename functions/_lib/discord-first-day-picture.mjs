// Draws the first-day Noun as a PNG from five letters: head, glasses, clothes, suit, wall. No canvas and no library:
// it's a 32 by 32 drawing with a few colors, so a palette PNG written by hand is a couple of kilobytes.
import { PALETTE, PARTS } from './discord-first-day-parts.mjs';

export const PICTURE_URL = 'https://pointcast.xyz/api/discord/badge/';

// In the same order as the answers in discord-first-day.mjs.
export const HEADS = ['coffee bean', 'calendar', 'calculator', 'stapler', 'cordless phone', 'mailbox', 'computer mouse', 'coffee mug', 'pencil', 'laptop'].map((h) => `${h} head`);
export const GLASSES = ['blackout', 'watermelon', 'pink-purple', 'frog green', 'honey', 'RGB', 'teal', 'blue', 'smoke'].map((g) => `${g} noggles`);
export const CLOTHES = ['pencil pocket', 'red tie', 'old shirt', 'glasses print', 'sweater', 'black tie', 'think shirt', 'lightbulb shirt', 'copy shirt', 'office ID'];
export const SUITS = ['beige', 'blue', 'slate', 'ink'].map((s) => `${s} body`);
export const WALLS = ['#ffc27a', '#a9d3e8', '#f7a58b', '#b9c4ec', '#f2cf63', '#e6c9a0', '#f4b6cc', '#8fd6c4', '#8d86c9'];
const LISTS = [HEADS, GLASSES, CLOTHES, SUITS, WALLS];
const PLAIN = ['pencil head', 'light gray noggles', null, 'fog body', '#d5d7e1'];

/** "badge-abc-d.png" to { kind, wearing }, or null. */
export function readName(name) {
  const m = /^(noun|badge)-([a-z-]{5})\.png$/.exec(String(name));
  if (!m) return null;
  const wearing = [];
  for (const [i, l] of [...m[2]].entries()) {
    const value = l === '-' ? PLAIN[i] : LISTS[i][l.charCodeAt(0) - 97];
    if (value === undefined) return null;
    wearing.push(value);
  }
  return { kind: m[1], wearing };
}

function wear(grid, hex, left, top) {
  const bytes = hex.match(/../g).map((h) => parseInt(h, 16));
  let x = bytes[4], y = bytes[1];
  for (let i = 5; i < bytes.length; i += 2) for (let n = 0; n < bytes[i]; n += 1) {
    const color = bytes[i + 1] && PALETTE[bytes[i + 1]];
    if (color) grid[top + y][left + x] = color;
    x += 1;
    if (x >= bytes[2]) { x = bytes[4]; y += 1; }
  }
}

const NAVY = '#13204d', CORAL = '#ff5f3f', CREAM = '#fffdf2';
const FONT = { A: '757 55', C: '744 47', D: '655 56', E: '746 47', F: '746 44', I: '722 27', N: '655 55', O: '755 57', R: '656 55', S: '747 17', T: '722 22', U: '555 57', Y: '557 22' };
function write(grid, words, y) {
  let x = Math.floor((grid[0].length - (words.length * 4 - 1)) / 2);
  for (const l of words) {
    [...(FONT[l] ?? '').replace(' ', '')].forEach((row, i) => { for (let b = 0; b < 3; b += 1) if (Number(row) & (4 >> b)) grid[y + i][x + b] = NAVY; });
    x += 4;
  }
}

/** Rows of colors, null where there's nothing. */
export function draw({ kind, wearing: [head, glasses, clothes, suit, wall] }) {
  const badge = kind === 'badge', w = badge ? 48 : 32, h = badge ? 62 : 32, left = badge ? 8 : 0, top = badge ? 11 : 0;
  const grid = Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => {
    if (!badge) return wall;
    if ((x === 0 || x === w - 1) && (y === 0 || y === h - 1)) return null;     // corners
    if (y >= 3 && y <= 4 && x >= 19 && x <= 28) return null;                    // the slot for the clip
    if (y < 8) return CORAL;
    if (x >= left - 1 && x <= left + 32 && y >= top - 1 && y <= top + 32) return x < left || x > left + 31 || y < top || y > top + 31 ? NAVY : wall;
    return CREAM;
  }));
  wear(grid, PARTS.bodies[suit], left, top);
  if (clothes) wear(grid, PARTS.accessories[clothes], left, top);
  wear(grid, PARTS.heads[head], left, top);
  wear(grid, PARTS.glasses[glasses], left, top);
  if (badge) { write(grid, 'OFFICE NOUN', 47); write(grid, 'FIRST DAY', 54); }
  return grid;
}

const CRC = Uint32Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
function chunk(type, data) {
  const out = new Uint8Array(data.length + 12), view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  out.set(new TextEncoder().encode(type), 4);
  out.set(data, 8);
  let c = 0xffffffff;
  for (const b of out.subarray(4, data.length + 8)) c = CRC[(c ^ b) & 255] ^ (c >>> 8);
  view.setUint32(data.length + 8, (c ^ 0xffffffff) >>> 0);
  return out;
}

/** A grid of colors as a PNG, each square blown up to `scale` pixels. */
export async function png(grid, scale) {
  const colors = [null, ...new Set(grid.flat().filter(Boolean))], index = new Map(colors.map((c, i) => [c, i]));
  const w = grid[0].length * scale, h = grid.length * scale, raw = new Uint8Array((w + 1) * h);
  // Expand each source row once, then repeat the whole scanline including its zero filter byte.
  const stride = w + 1;
  for (let y = 0; y < grid.length; y++) {
    const start = y * scale * stride;
    let pixel = start + 1;
    for (const color of grid[y]) {
      raw.fill(index.get(color), pixel, pixel + scale);
      pixel += scale;
    }
    for (let i = 1; i < scale; i++) raw.copyWithin(start + i * stride, start, start + stride);
  }
  const packed = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());
  const head = new Uint8Array(13), view = new DataView(head.buffer);
  view.setUint32(0, w); view.setUint32(4, h); head.set([8, 3, 0, 0, 0], 8);
  const plte = Uint8Array.from(colors.flatMap((c) => (c ? c.slice(1).match(/../g).map((p) => parseInt(p, 16)) : [0, 0, 0])));
  const parts = [Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10), chunk('IHDR', head), chunk('PLTE', plte), chunk('tRNS', Uint8Array.of(0)), chunk('IDAT', packed), chunk('IEND', new Uint8Array())];
  return new Uint8Array(await new Blob(parts).arrayBuffer());
}

/** The PNG for a file name, or null if it isn't one of ours. */
export async function pictureFor(name) {
  const read = readName(name);
  return read && png(draw(read), read.kind === 'badge' ? 8 : 10);
}
