/**
 * A day at the office. Three reels: who (60), where (32), what happened (60).
 * That's 115,200 possible days, and every one has a number, so a link is just a number and a date.
 * Pure functions: no fetch, no storage, no clock. The same file draws the page in the browser
 * (officenoun.xyz/day) and the picture on the server (pointcast.xyz/og/day), so keep the two copies identical.
 * Nothing here takes free text: a result can only ever say what's in these lists.
 */
import { PALETTE, PARTS, STAFF } from './staff.js';
import { LETTERS } from './letters.js';

export const FIRST_DAY = '2026-12-22', LAST_DAY = '2036-12-31';
export const INK = '#13204d', PAPER = '#fbf8f0', RED = '#c92c12';
const K = { i: INK, k: '#33488f', c: '#ffeecb', w: PAPER, s: '#ffb81f', o: '#ff5f3f', m: '#79d3bd', b: '#8fb4ff', r: RED, p: '#ff9fb0', g: '#0f7a55' };
/** index % 4 picks the color. Three of a color is a perfect day (one pull in 16). */
export const SUITS = [K.s, K.o, K.m, K.b], SUIT_NAMES = ['yellow', 'orange', 'green', 'blue'];

/* ---- drawing ---- */
const R = (x, y, w, h, c, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ''} fill="${K[c] || c}"/>`;
const C = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K[c] || c}"/>`;
const P = (d, c, o) => `<path d="${d}" fill="${K[c] || c}"${o ? ` opacity="${o}"` : ''}/>`;
const L = (d, c, w) => `<path d="${d}" fill="none" stroke="${K[c] || c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

/** width of a line, in ems */
export function measure(str, weight = 700, track = 0) {
  const { g, k } = LETTERS[weight]; let x = 0;
  for (let i = 0; i < str.length; i++) x += (g[str[i]] || g['.'])[0] + (k[str[i] + str[i + 1]] || 0) + (i < str.length - 1 ? track : 0);
  return x / 1000;
}
export function text(str, x, y, size, { weight = 700, fill = INK, anchor = 'start', track = 0 } = {}) {
  const { g, k } = LETTERS[weight]; let at = 0, out = '';
  if (anchor !== 'start') x -= measure(str, weight, track) * size * (anchor === 'end' ? 1 : 0.5);
  for (let i = 0; i < str.length; i++) {
    const [adv, d] = g[str[i]] || g['.'];
    if (d) out += `<path${at ? ` transform="translate(${at})"` : ''} d="${d}"/>`;
    at += adv + (k[str[i] + str[i + 1]] || 0) + track;
  }
  const s = +(size / 1000).toFixed(4);
  return `<g fill="${K[fill] || fill}" transform="translate(${+x.toFixed(1)} ${+y.toFixed(1)}) scale(${s} ${-s})">${out}</g>`;
}
const T = (str, x, y, size, c, anchor = 'middle') => text(str, x, y, size, { fill: c, anchor });
/** break into the fewest lines that fit, as even as they'll go */
export function wrap(str, weight, size, width) {
  const words = str.split(' '), W = (a, b) => measure(words.slice(a, b).join(' '), weight) * size, n = words.length;
  for (let lines = 1; lines <= n; lines++) {
    let best = null;
    const go = (from, left, cuts, worst) => {
      if (left === 1) { const w = Math.max(worst, W(from, n)); if (w <= width && (!best || w < best.w)) best = { w, cuts: [...cuts, n] }; return; }
      for (let to = from + 1; to <= n - left + 1; to++) { const w = W(from, to); if (w > width) break; go(to, left - 1, [...cuts, to], Math.max(worst, w)); }
    };
    go(0, lines, [], 0);
    if (best) { let a = 0; return best.cuts.map((b) => { const l = words.slice(a, b).join(' '); a = b; return l; }); }
  }
  return words;
}

/* ---- the staff ---- */
export function pixels(who) {
  const grid = new Uint8Array(1024);
  for (const p of STAFF[who][1]) {
    const h = PARTS[p], b = (i) => parseInt(h.slice(i * 2, i * 2 + 2), 16), right = b(2), left = b(4);
    for (let i = 5, x = left, y = b(1); i < h.length / 2; i += 2) for (let n = b(i), c = b(i + 1); n--;) { if (c) grid[y * 32 + x] = c; if (++x >= right) { x = left; y++; } }
  }
  return grid;
}
export const paletteAt = (c) => '#' + PALETTE[c];
export function noun(who, x, y, s) {
  const grid = pixels(who), by = {};
  for (let r = 0; r < 32; r++) for (let c = 0; c < 32;) { const v = grid[r * 32 + c]; let n = 1; while (c + n < 32 && grid[r * 32 + c + n] === v) n++; if (v) by[v] = (by[v] || '') + `M${c} ${r}h${n}v1h-${n}z`; c += n; }
  return `<g transform="translate(${+x.toFixed(1)} ${+y.toFixed(1)}) scale(${s})" shape-rendering="crispEdges">${Object.entries(by).map(([c, d]) => `<path fill="${paletteAt(c)}" d="${d}"/>`).join('')}</g>`;
}
export const WHO = STAFF.map((s) => s[0]);

/* ---- the places. each one is drawn in a 480 by 560 box, standing on its bottom edge ---- */
const PLACES = [
  // yellow, orange, green, blue, and round again
  ['on the roof', () => R(0, 500, 480, 60, 'k') + R(0, 488, 480, 16, 'i') + L('M160 330L118 488M330 330L372 488M140 410H350M160 340L350 480M330 340L140 480', 'i', 11) + R(110, 180, 270, 160, 'o') + R(110, 214, 270, 10, 'i') + R(110, 290, 270, 10, 'i') + P('M92 184L245 70L398 184z', 'i') + L('M245 70V28', 'i', 8) + P('M249 28h58l-16 17l16 17h-58z', 'r')],
  ['in the elevator', () => R(60, 116, 360, 444, 'i', 6) + R(84, 140, 150, 420, 'c') + R(246, 140, 150, 420, 'c') + R(210, 160, 8, 400, 's') + R(262, 160, 8, 400, 's') + R(170, 36, 140, 60, 'i', 8) + P('M196 78l18-28l18 28z', 's') + T('4', 268, 82, 48, 'c') + R(434, 300, 34, 84, 'w', 6) + C(451, 324, 8, 'i') + C(451, 358, 8, 'm')],
  ['in the big meeting room', () => L('M240 0V96', 'i', 7) + P('M150 176a90 84 0 0 1 180 0z', 'i') + C(240, 178, 22, 's') + range(3, (i) => R(52 + i * 136, 268, 104, 150, i === 1 ? 's' : 'o', 26)) + R(14, 396, 452, 30, 'i', 15) + R(222, 420, 36, 130, 'i') + R(140, 542, 200, 18, 'i', 9) + P('M96 396l20-52h96l20 52z', 'w') + R(300, 380, 90, 16, 'r', 5) + C(345, 378, 14, 'r')],
  ['on the fire escape', () => R(178, 214, 124, 128, 'i') + R(190, 226, 46, 116, 's') + R(244, 226, 46, 116, 's') + L('M80 556L356 356M112 556L388 356', 'i', 9) + range(7, (i) => L(`M${112 + i * 40} ${536 - i * 29}h34`, 'i', 9)) + R(50, 340, 390, 18, 'i') + L('M60 340V250H430V340M124 250V340M366 250V340', 'i', 8) + R(50, 150, 390, 18, 'i') + L('M60 150V60H430V150M152 60V150M245 60V150M338 60V150', 'i', 8) + P('M366 100h54l-9 50h-36z', 'o') + C(380, 88, 17, 'g') + C(404, 82, 19, 'g')],
  ['by the copier', () => P('M130 190L252 160L284 262H156z', 'w') + L('M158 206L240 186M166 232L252 212', 'i', 7) + R(60, 262, 360, 48, 'k', 10) + R(70, 304, 340, 256, 'i', 12) + R(14, 366, 96, 14, 'w') + R(22, 350, 88, 12, 'w') + R(296, 326, 92, 46, 'm', 6) + C(262, 349, 13, 'r') + R(100, 398, 280, 58, 'k', 6) + R(100, 472, 280, 58, 'k', 6) + R(205, 420, 70, 12, 'w', 6) + R(205, 494, 70, 12, 'w', 6)],
  ['by the water cooler', () => R(148, 70, 184, 214, 'b', 44) + R(204, 270, 72, 46, 'b') + C(204, 214, 15, 'w') + C(262, 164, 11, 'w') + C(232, 250, 9, 'w') + R(138, 314, 204, 246, 'w', 10) + R(126, 304, 228, 30, 'i', 8) + R(176, 372, 40, 26, 'k', 5) + R(264, 372, 40, 26, 'o', 5) + R(166, 442, 148, 14, 'i', 5) + R(352, 338, 34, 120, 'c') + L('M352 366h34M352 392h34M352 418h34', 'i', 5)],
  ['on the 13th floor', () => R(96, 70, 288, 490, 'i', 8) + R(120, 94, 240, 466, 'r') + T('13', 240, 330, 196, 'c') + C(330, 420, 15, 's') + R(66, 544, 348, 16, 'k') + R(196, 18, 88, 34, 'i', 17) + C(240, 35, 9, 'r')],
  ['at the night desk', () => C(112, 116, 62, 'c') + C(142, 98, 54, 'b') + C(236, 60, 6, 'c') + C(404, 110, 8, 'c') + C(312, 150, 5, 'c') + C(44, 236, 5, 'c') + R(20, 404, 440, 22, 'i') + R(44, 420, 20, 140, 'i') + R(416, 420, 20, 140, 'i') + R(196, 250, 200, 132, 'i', 12) + R(212, 266, 168, 100, 'm') + L('M230 290h90M230 314h120M230 338h60', 'i', 8) + R(280, 380, 32, 26, 'i') + L('M96 402V320L150 268', 'i', 11) + P('M124 246l64 44l-20 38l-72-48z', 's')],
  ['in the mail room', () => R(30, 100, 420, 400, 'i', 8) + range(12, (n) => { const x = 48 + (n % 3) * 130, y = 118 + (n >> 2 === 3 ? 3 : Math.floor(n / 3)) * 94; return R(x, y, 124, 82, 'k'); }) + R(62, 156, 92, 44, 'w') + L('M66 160l42 24l42-24', 'i', 5) + R(196, 176, 90, 24, 'o') + R(326, 146, 80, 54, 'c') + R(192, 258, 84, 36, 'm') + R(204, 240, 84, 18, 'w') + R(66, 340, 94, 48, 'p') + L('M70 344l43 26l43-26', 'i', 5) + R(330, 360, 92, 28, 'w') + R(196, 440, 70, 42, 's') + R(338, 430, 66, 52, 'o') + R(58, 498, 26, 62, 'i') + R(396, 498, 26, 62, 'i')],
  ['in the small kitchen', () => R(40, 100, 204, 460, 'w', 14) + R(40, 258, 204, 10, 'i') + R(62, 180, 13, 56, 'i', 6) + R(62, 292, 13, 104, 'i', 6) + R(140, 140, 54, 54, 's') + R(116, 304, 50, 50, 'm') + R(180, 324, 44, 66, 'b') + R(262, 380, 200, 180, 'k') + R(252, 362, 218, 22, 'i') + R(270, 222, 126, 140, 'i', 10) + R(290, 244, 86, 26, 's', 4) + R(296, 292, 74, 60, 'c', 12) + R(296, 318, 74, 34, '#7a3b1e', 10) + L('M372 304q26 4 0 34', 'c', 8) + R(352, 440, 20, 60, 'c', 6)],
  ['in the supply closet', () => R(30, 80, 420, 480, 'i', 8) + R(50, 100, 380, 460, 'k') + R(50, 236, 380, 14, 'i') + R(50, 386, 380, 14, 'i') + R(72, 162, 88, 74, 'o') + R(108, 162, 16, 74, 'w') + C(224, 200, 36, 's') + C(224, 200, 15, 'k') + R(308, 180, 56, 56, 'm') + L('M322 180l-8-46M336 180V126M350 180l10-42', 's', 9) + range(5, (i) => R(74, 372 - i * 15, 126, 10, 'w')) + R(238, 296, 84, 90, 'r') + R(238, 320, 84, 18, 'w') + R(340, 326, 70, 60, 's') + R(74, 440, 150, 120, 'c') + R(140, 440, 18, 120, 'o') + R(250, 470, 160, 90, 'p') + R(250, 440, 110, 30, 'w')],
  ['in the archive', () => R(30, 60, 340, 500, 'i', 6) + range(4, (s) => R(46, 76 + s * 122, 308, 106, 'k') + range(9, (n) => { const h = [96, 84, 92, 78, 96, 88, 94, 80, 90][(n + s * 2) % 9]; return R(52 + n * 33, 182 + s * 122 - h, 27, h, 'ocsmwprsc'[(n * 2 + s * 5) % 9], 2) + R(58 + n * 33, 182 + s * 122 - h + 16, 15, 10, 'i'); })) + L('M336 556L398 70M404 556L466 70', 's', 13) + range(7, (i) => L(`M${345 + i * 8.4} ${490 - i * 66}h68`, 's', 11))],
  ['at the front desk', () => L('M108 352V236L174 188', 'i', 12) + P('M146 160l84 62l-28 48l-94-60z', 'r') + P('M286 330a62 62 0 0 1 124 0z', 'r') + C(348, 262, 10, 'i') + R(272, 328, 152, 18, 'i', 6) + R(14, 344, 452, 216, 'i', 10) + R(40, 376, 400, 160, 'k', 6) + T('hello', 240, 486, 104, 'c')],
  ['in the stairwell', () => P('M10 560V500H88V436H166V372H244V308H322V244H400V180H480V560z', 'i') + range(6, (i) => R(10 + i * 78, 500 - i * 64, i === 5 ? 80 : 78, 10, 'c')) + L('M84 40V96M196 40V96', 'i', 7) + R(44, 92, 192, 84, 'g', 8) + T('exit', 140, 154, 66, 'w')],
  ['in the lobby', () => range(1, () => L('M142 440C132 340 88 268 22 262M142 440C140 320 108 214 46 170M142 440C146 300 142 200 138 132M142 440C152 320 186 224 236 182M142 440C158 350 200 290 262 288', 'g', 27)) + P('M66 440h152l-22 120H88z', 'o') + R(56, 430, 172, 28, 'r', 4) + R(276, 200, 180, 92, 'i', 8) + T('lobby', 366, 262, 56, 'c') + R(252, 408, 214, 50, 's', 14) + R(246, 452, 226, 24, 'i', 6) + R(262, 470, 18, 90, 'i') + R(438, 470, 18, 90, 'i')],
  ['by the big plant', () => L('M240 440C236 360 170 330 118 300M240 440C240 330 250 230 262 130M240 440C246 370 320 330 372 312M240 440C238 340 180 250 150 180M240 440C246 330 320 250 372 190', 'g', 12) + [[104, 290, -30], [262, 108, 4], [390, 300, 30], [136, 158, -24], [392, 172, 34], [226, 268, -8]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">${P('M0 -74C58 -66 74 -10 44 34C30 56 8 62 0 68C-8 62 -30 56 -44 34C-74 -10 -58 -66 0 -74z', 'g')}${L('M0 -50V60', 'm', 6)}${L('M44 -20L20 -8M48 12L20 16M-44 -20L-20 -8M-48 12L-20 16', 'b', 9)}</g>`).join('') + P('M142 440h196l-28 120H170z', 'o') + R(130, 428, 220, 32, 'r', 4)],
  ['on the loading dock', () => R(196, 392, 240, 168, 'o') + R(296, 392, 40, 168, 'w') + R(226, 256, 176, 138, 'w') + R(294, 256, 38, 138, 'o') + R(262, 160, 108, 98, 'k') + R(304, 160, 24, 98, 'm') + L('M148 548V130Q148 104 122 104H96', 'i', 15) + R(140, 544, 312, 16, 'i') + C(140, 528, 32, 'i') + C(140, 528, 12, 'w')],
  ['at the bus stop', () => R(96, 70, 16, 490, 'i') + R(24, 46, 160, 124, 'k', 12) + R(52, 74, 104, 58, 'w', 10) + R(62, 84, 36, 22, 'k', 3) + R(108, 84, 38, 22, 'k', 3) + C(76, 134, 11, 'w') + C(132, 134, 11, 'w') + R(70, 200, 68, 86, 'w') + L('M82 222h44M82 242h44M82 262h26', 'i', 6) + R(200, 330, 264, 50, 'c', 8) + R(200, 422, 264, 24, 'c', 8) + R(222, 380, 14, 180, 'i') + R(428, 380, 14, 180, 'i') + R(212, 446, 240, 10, 'i')],
  ['by the shredder', () => P('M172 90h136v170H172z', 'w') + L('M194 122h92M194 150h92M194 178h60', 'i', 8) + R(98, 246, 284, 76, 'k', 12) + R(150, 262, 180, 12, 'i') + C(346, 296, 9, 'o') + R(118, 316, 244, 244, 'i', 12) + R(146, 374, 188, 158, 'w', 8) + L('M168 384q14 34-2 66t4 74M194 384q-12 34 2 70t-2 70M220 384q14 40-2 70t6 70M248 384q-12 34 2 68t-4 72M276 384q14 36 0 70t2 70M306 384q-12 34 2 70t-4 70', 'k', 7) + L('M60 556q14-34 34-8M396 556q10-40 36-6M424 552q20-24 32 2', 'w', 8)],
  ['out at lunch', () => R(232, 170, 16, 390, 'i') + P('M50 214a190 150 0 0 1 380 0z', 'r') + P('M145 214a95 150 0 0 1 95-150a95 150 0 0 1 95 150z', 'w') + P('M205 214a35 150 0 0 1 70 0z', 'r') + C(240, 62, 10, 'i') + R(70, 416, 340, 22, 'i', 8) + R(168, 544, 144, 16, 'i', 8) + P('M96 416l58-84l58 84z', 's') + P('M106 402h96l10 14H96z', 'g') + L('M118 384h72', 'r', 9) + R(310, 344, 52, 72, 'w', 6) + L('M340 344l16-50', 'o', 9) + R(310, 366, 52, 18, 'o')],
  ['in the corner office', () => R(176, 44, 144, 104, 'i', 4) + R(190, 58, 116, 76, 'w') + L('M208 82h80M208 104h48', 'i', 7) + C(284, 112, 11, 'r') + R(124, 192, 248, 262, 'i', 64) + R(152, 220, 192, 190, 'k', 42) + C(210, 280, 8, 'i') + C(286, 280, 8, 'i') + C(248, 330, 8, 'i') + R(84, 356, 48, 100, 'i', 22) + R(364, 356, 48, 100, 'i', 22) + R(98, 424, 300, 56, 'k', 24) + R(234, 478, 28, 50, 'i') + L('M150 542L248 516L346 542', 'i', 15) + C(150, 546, 14, 'i') + C(346, 546, 14, 'i') + C(248, 546, 14, 'i')],
  ['in the break room', () => P('M116 560V160L176 84H372V560z', 'i') + P('M168 232h180v146H156z', 'm') + R(184, 104, 170, 56, 's', 4) + T('play', 269, 146, 48, 'i') + R(176, 262, 10, 62, 'i') + R(322, 286, 10, 62, 'i') + C(258, 296, 11, 'i') + range(4, (i) => R(249, 238 + i * 36, 6, 18, 'w')) + P('M96 392h276v52H96z', 'k') + L('M160 412V372', 'c', 10) + C(160, 364, 18, 's') + C(250, 416, 14, 'c') + C(296, 416, 14, 'b') + C(338, 416, 14, 's') + R(188, 474, 112, 62, 'k', 4) + R(212, 490, 8, 28, 's') + R(266, 490, 8, 28, 's')],
  ['by the coat rack', () => L('M240 548V88M148 552L240 506L332 552M240 156Q160 152 156 96M240 156Q320 152 324 96M240 232Q300 228 312 186', 'i', 16) + P('M96 104q4-64 60-64q56 0 60 64z', 'r') + R(74, 98, 164, 18, 'r', 9) + P('M300 190L372 176L432 226L414 446H262L272 214z', 'k') + L('M338 206V440', 'i', 8) + C(320, 286, 7, 's') + C(320, 336, 7, 's') + C(320, 386, 7, 's') + P('M150 176q40 26 80 4l6 34q-44 22-92-4z', 's') + R(158, 196, 42, 184, 's') + R(158, 316, 42, 16, 'o') + R(158, 346, 42, 16, 'o') + L('M168 380v22M180 380v22M192 380v22', 's', 6)],
  ['on hold', () => C(240, 160, 142, 'i') + C(240, 160, 120, 'w') + range(12, (i) => { const a = i * Math.PI / 6, s = Math.sin(a), c = Math.cos(a); return L(`M${(240 + s * 104).toFixed(1)} ${(160 - c * 104).toFixed(1)}L${(240 + s * (i % 3 ? 96 : 84)).toFixed(1)} ${(160 - c * (i % 3 ? 96 : 84)).toFixed(1)}`, 'i', 7); }) + L('M240 160V82M240 160L296 192', 'i', 12) + C(240, 160, 12, 'r') + P('M96 560l38-122h212l38 122z', 'r') + C(240, 504, 40, 'w') + C(240, 504, 14, 'r') + P('M72 440q-4-66 66-66h204q70 0 66 66v10h-86v-24q0-10-12-10H170q-12 0-12 10v24H72z', 'i') + L('M424 372v-54l34-10v52', 'i', 8) + C(414, 374, 13, 'i') + C(448, 362, 13, 'i')],
  ['by the window that opens', () => R(60, 66, 360, 372, 'i', 8) + R(80, 86, 320, 332, 'b') + C(318, 164, 44, 'c') + C(150, 226, 28, 'w') + C(188, 210, 38, 'w') + C(228, 226, 28, 'w') + R(150, 226, 80, 28, 'w') + P('M80 418v-60l70-40l76 52l64-34l110 60v22z', 'g') + R(231, 86, 18, 332, 'i') + R(40, 430, 400, 26, 'i') + P('M284 384h76l-12 46h-52z', 'o') + L('M322 384V326M322 356q-26-4-32-30M322 348q24-6 30-34', 'g', 10) + range(6, (i) => R(124 + i * 40, 484, 26, 76, 'w', 8)) + R(112, 502, 256, 12, 'w')],
  ['by the filing cabinets', () => R(30, 150, 196, 410, 'k', 8) + range(4, (i) => R(46, 168 + i * 97, 164, 84, 'i', 5) + R(102, 188 + i * 97, 52, 12, 'c', 6)) + R(242, 150, 196, 410, 'i', 8) + range(4, (i) => i === 1 ? '' : R(258, 168 + i * 97, 164, 84, 'k', 5) + R(314, 188 + i * 97, 52, 12, 'c', 6)) + P('M258 246h40l10 14h124v60H250z', 's') + P('M250 262h100l10 12h84v46H246z', 'w') + P('M242 280h44l8 12h164v40H242z', 'm') + R(236, 290, 226, 84, 'c', 6) + R(322, 318, 56, 13, 'i', 6)],
  ['in the greenhouse', () => P('M36 560V274L240 116L444 274V560z', 'w', 0.62) + R(76, 484, 74, 76, 'o') + R(70, 474, 86, 18, 'r') + C(94, 446, 28, 'g') + C(132, 442, 28, 'g') + C(114, 412, 28, 'g') + R(196, 500, 88, 60, 's') + L('M240 500V352M240 440q-40-4-48-44M240 410q38-6 44-44', 'g', 12) + range(6, (i) => C(240 + Math.round(34 * Math.cos(i * 1.047)), 326 + Math.round(34 * Math.sin(i * 1.047)), 19, 'p')) + C(240, 326, 18, 's') + R(328, 470, 76, 90, 'o') + R(322, 460, 88, 18, 'r') + R(350, 366, 32, 98, 'g', 16) + L('M350 430q-26 0-24-34M382 420q26 0 24-36', 'g', 14) + L('M36 556V274L240 116L444 274V556M36 274H444M138 196V274M342 196V274M172 274V556M308 274V556', 'i', 11)],
  ['in the drum room', () => L('M70 560V120M36 560L70 500L104 560M410 560V120M376 560L410 500L444 560', 'i', 9) + `<ellipse cx="70" cy="118" rx="76" ry="13" fill="${K.s}"/><ellipse cx="410" cy="118" rx="76" ry="13" fill="${K.s}"/>` + R(136, 212, 100, 84, 'r', 10) + R(244, 212, 100, 84, 'r', 10) + R(130, 204, 112, 16, 'w', 8) + R(238, 204, 112, 16, 'w', 8) + C(240, 430, 128, 'i') + C(240, 430, 110, 'w') + C(204, 410, 12, 'i') + C(276, 410, 12, 'i') + L('M200 452q40 38 80 0', 'i', 11) + L('M150 548l-20 12M330 548l20 12', 'i', 11)],
  ['in the parking lot', () => R(74, 150, 14, 330, 'i') + R(26, 44, 110, 124, 'k', 12) + T('p', 81, 126, 108, 'w') + P('M30 500V428q0-30 32-34l62-10l62-74q12-14 30-14h104q20 0 30 16l44 70l40 10q28 7 28 36v72z', 'o') + P('M152 384l46-54q7-8 18-8h34v62z', 'b') + P('M264 322h50q12 0 18 9l34 53H264z', 'b') + R(256, 384, 8, 110, 'i') + R(282, 412, 34, 9, 'i', 4) + C(122, 504, 50, 'i') + C(122, 504, 21, 'w') + C(374, 504, 50, 'i') + C(374, 504, 21, 'w') + R(444, 420, 20, 24, 's', 5)],
  ['at the whiteboard', () => L('M112 392L78 556M368 392L402 556', 'i', 13) + R(24, 96, 432, 296, 'i', 8) + R(42, 114, 396, 260, 'w') + L('M78 336V150M78 336H400', 'i', 7) + L('M96 312L170 246L228 282L356 168', 'o', 13) + P('M334 146l54-10l-14 54z', 'o') + C(170, 246, 13, 'k') + C(228, 282, 13, 'k') + R(150, 390, 180, 14, 'i', 5) + R(166, 380, 44, 11, 'g', 5) + R(220, 380, 44, 11, 'b', 5)],
  ['by the lost and found', () => L('M128 380V178q0-44 36-44q34 0 34 38', 'i', 14) + P('M250 380l12-190q34-30 66 0l-6 190z', 'w') + R(256, 226, 72, 18, 'r') + R(254, 262, 72, 18, 'r') + P('M340 380V300q-6-50 34-52q30 0 26 46v86z', 's') + C(212, 330, 48, 'o') + L('M164 330h96M212 282q-28 48 0 96M212 282q28 48 0 96', 'i', 6) + R(46, 360, 388, 200, 'i', 6) + R(46, 352, 388, 24, 'k', 4) + T('lost', 240, 452, 74, 'c') + T('+ found', 240, 520, 74, 'c')],
  ['under the good lamp', () => P('M168 212h252l56 348H100z', '#fff0b3', 0.9) + L('M52 552V130Q52 60 122 60H224Q294 60 294 104', 'i', 14) + R(10, 544, 88, 16, 'i', 8) + P('M224 104h140l64 112H160z', 'r') + C(294, 218, 20, 's') + R(190, 516, 210, 44, 'k', 5) + R(206, 474, 180, 42, 'o', 5) + R(186, 436, 190, 38, 'g', 5) + R(210, 530, 60, 10, 'c') + R(226, 490, 44, 10, 'c') + R(206, 450, 70, 10, 'c') + P('M240 436h82l-8-54h-66z', 'w') + L('M318 396q28 0 0 28', 'w', 9) + L('M268 366q-10-14 2-26M294 366q-10-14 2-26', 'k', 6)],
];
export const WHERE = PLACES.map((p) => p[0]);
export const place = (i) => PLACES[i][1]();

/* ---- what happened. each one finishes "the shark was on the roof and ..." ---- */
export const WHAT = [
  "learned everybody's name", 'found the good pen', 'cancelled a meeting, and nobody missed it', 'watered the plastic plant, just in case',
  'said good morning to the printer, and it printed', 'ate lunch at 10:40', 'won an argument with a spreadsheet', 'replied all, and it went fine',
  'labeled the label maker', 'left the last donut', 'asked about the weekend, and listened', 'finished something from october',
  'held the door for eleven people', 'put the stapler back', 'finally got the joke from monday', 'made the coffee, and it was good',
  'sent the email without rereading it', 'apologized to a chair', 'found a key that fits nothing', 'drew a perfect circle',
  'closed 41 tabs and felt a breeze', 'remembered a birthday', 'was early, for once', 'read the whole manual',
  'got a compliment and is still thinking about it', 'put googly eyes on the thermostat', "left a nice note and didn't sign it", 'asked the question everybody had',
  'washed a mug that belonged to someone else', 'heard music through the wall and stayed', 'moved the deadline, and the deadline was relieved', 'took a nap with perfect posture',
  'waved at the wrong person and made a friend', 'did one thing at a time', 'forgot the password and remembered a song', 'counted the ceiling tiles. 312.',
  'shared the snacks from the secret drawer', 'said "no worries" and meant it', 'got everybody to go home at four', 'gave the best chair to the new person',
  'rang the little bell for no reason', 'turned off one light, and it looked better', 'solved it on a walk around the block', 'made a list and crossed off "make a list"',
  'was the only one who read the memo', 'had the whole meeting in four minutes', 'laughed and had to sit down', 'brought enough for everybody',
  'kept a secret about cake', 'figured out what that switch does', 'unplugged it, plugged it back in, and took a bow', 'wore the fancy socks, and somebody noticed',
  'asked what the company does', 'found the end of the tape', 'called it a day at 2:15', 'gave a presentation with one slide. it said hi.',
  'took a wrong turn and discovered a window', 'sat in the quiet for a minute', 'folded a perfect paper airplane and let it go', "gave two weeks' notice to a bad habit",
];

/* ---- numbers, dates, words ---- */
export const COUNT = WHO.length * WHERE.length * WHAT.length;
export const comma = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
export const numberOf = (who, where, what) => 1 + who + WHO.length * (where + WHERE.length * what);
/** no. 1 to 115,200, or null */
export function pull(no) {
  const n = typeof no === 'number' ? no : /^[1-9]\d{0,5}$/.test(String(no)) ? Number(no) : NaN;
  if (!Number.isInteger(n) || n < 1 || n > COUNT) return null;
  const i = n - 1, who = i % WHO.length, where = Math.floor(i / WHO.length) % WHERE.length, what = Math.floor(i / WHO.length / WHERE.length);
  return { no: n, who, where, what, suits: [who % 4, where % 4, what % 4], perfect: who % 4 === where % 4 && where % 4 === what % 4 };
}
const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
/** a real calendar date the machine has been open on, or null */
export function date(on) {
  const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(String(on ?? '')); if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (d.toISOString().slice(0, 10) !== m[0] || m[0] < FIRST_DAY || m[0] > LAST_DAY) return null;
  const month = MONTHS[d.getUTCMonth()];
  return { on: m[0], day: DAYS[d.getUTCDay()], short: `${month.slice(0, 3)} ${d.getUTCDate()} ${m[1]}`, long: `${DAYS[d.getUTCDay()]}, ${month} ${d.getUTCDate()}, ${m[1]}` };
}
export function sentence(p) { const s = `${WHO[p.who]} was ${WHERE[p.where]} and ${WHAT[p.what]}`; return /\.$/.test(s) ? s : s + '.'; }
export const footnote = (p, d) => p.perfect ? `three of a color. a perfect ${d.day}.` : `one of ${comma(COUNT)} possible ${d.day}s.`;
/** the office pulls one every day too. same date, same pull, for everybody. */
export function officePull(on) { let h = 2166136261; for (const ch of `office day ${on}`) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822519); h ^= h >>> 13; return 1 + (h >>> 0) % COUNT; }

/* ---- links ---- */
export const HOME = 'https://officenoun.xyz/day/', CARDS = 'https://pointcast.xyz';
export const key = (p, d) => `${d.on}-${p.no}`;
export function readKey(s) { const m = /^(\d{4}-\d\d-\d\d)-(\d{1,6})$/.exec(String(s ?? '')); if (!m) return null; const p = pull(m[2]), d = date(m[1]); return p && d ? { p, d } : null; }
/** this result, on the machine */
export const link = (p, d) => `${HOME}?on=${d.on}&no=${p.no}`;
/** the same result, as a link that shows its own picture when you send it */
export const shareLink = (p, d) => `${CARDS}/day/${key(p, d)}`;
export const picture = (p, d, wide) => `${CARDS}/og/day/${key(p, d)}${wide ? '-wide' : ''}.png`;
export const caption = (p, d) => `${d.long}.\n${sentence(p)}`;
export const tags = (p, d) => ['a day at the office', d.day, WHO[p.who], 'office noun', 'nouns', 'pixel art', 'cc0', ...(p.perfect ? [`a perfect ${d.day}`] : [])];
/** Tumblr's own share tool, with the picture, the words, the tags and the link already in. The person presses post. */
export function tumblr(p, d) {
  const q = { posttype: 'photo', content: picture(p, d), caption: `${caption(p, d)}\n\nno. ${comma(p.no)} of ${comma(COUNT)}. pull yours: officenoun.xyz/day`, tags: tags(p, d).join(','), canonicalUrl: link(p, d), 'show-via': 'false' };
  return 'https://www.tumblr.com/widgets/share/tool?' + Object.entries(q).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');
}

/* ---- the wall: a public Loom room. a note counts only if it carries one of our own links, so nothing else can show up on it ---- */
export const ROOM = '#office-day';
export const wallNote = (p, d) => `${caption(p, d)}\n${link(p, d)}`;
/** newest first, one of each, and only pages dated within two days of when they were hung */
export function readWall(messages, limit = 60) {
  const seen = new Set(), out = [];
  for (const m of [...(messages || [])].sort((a, b) => (a.at < b.at ? 1 : -1))) {
    const hit = m && !m.hidden && /officenoun\.xyz\/day\/\?on=(\d{4}-\d\d-\d\d)&(?:amp;)?no=(\d{1,6})(?!\d)/.exec(m.body || ''), r = hit && readKey(`${hit[1]}-${hit[2]}`);
    if (!r || seen.has(key(r.p, r.d)) || Math.abs(Date.parse(m.at) - Date.parse(r.d.on + 'T12:00:00Z')) > 2 * 864e5) continue;
    seen.add(key(r.p, r.d)); out.push({ ...r, at: m.at }); if (out.length >= limit) break;
  }
  return out;
}

/* ---- the page ---- */
const OFFICE = WHO.indexOf('the calculator');
function specks(seed, w, h, n) { let s = seed * 7919 + 17, o = ''; const r = () => ((s = (s * 48271) % 2147483647) / 2147483647); for (let i = 0; i < n; i++) o += C((r() * w).toFixed(0), (r() * h).toFixed(0), (1 + r() * 2.2).toFixed(1), 'i'); return `<g opacity=".34">${o}</g>`; }
/** who and where, side by side on one floor. w is the whole width */
export function scene(p, x, y, w, h, floor = 18) {
  const half = w / 2, f = h - floor, s = Math.min(f, half) / 33, ps = Math.min((f - f * 0.03) / 560, (half * 0.94) / 480);
  return (p.perfect ? '' : R(x, y, half + 0.5, f, SUITS[p.suits[0]]) + R(x + half, y, half, f, SUITS[p.suits[1]])) + noun(p.who, x + (half - 32 * s) / 2, y + f - 32 * s, s)
    + `<g transform="translate(${(x + half + (half - 480 * ps) / 2).toFixed(1)} ${(y + f - 560 * ps).toFixed(1)}) scale(${ps.toFixed(4)})">${place(p.where)}</g>` + R(x, y + f, w, floor, 'i');
}
function stamp(d, x, y, s = 1) { const w = measure(d.short) * 44 + 44; return `<g transform="translate(${x} ${y}) rotate(-4) scale(${s})">${R(-w / 2 - 6, -42, w + 12, 84, 'r', 10)}${R(-w / 2, -36, w, 72, 'w', 6)}${T(d.short, 0, 15, 44, 'r')}</g>`; }
const svg = (w, h, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${inner}</svg>`;

/** a perfect day gets a sunburst */
const rays = (x, y, r) => `<g fill="#fff" opacity=".2">${range(14, (i) => { const a = (i * 2 * Math.PI) / 14, b = a + Math.PI / 14, q = (t) => `${(x + r * Math.cos(t)).toFixed(0)} ${(y + r * Math.sin(t)).toFixed(0)}`; return `<path d="M${x} ${y}L${q(a)}L${q(b)}z"/>`; })}</g>`;

/** 1200 by 1500: the thing you post */
export function sheetSvg(p, d) {
  const ground = p.perfect ? SUITS[p.suits[0]] : PAPER, head = d.day + '.', big = Math.min(256, 1064 / measure(head, 700, -30)), was = `was ${WHERE[p.where]} and`;
  let size = 82, what = /\.$/.test(WHAT[p.what]) ? WHAT[p.what] : WHAT[p.what] + '.', lines = wrap(what, 700, size, 992);
  if (lines.length > 2) { size = 70; lines = wrap(what, 700, size, 992); }
  const left = p.perfect ? 64 : 104, top = 1300 - (lines.length - 1) * size * 0.52 + size * 0.24;
  return svg(1200, 1500, R(0, 0, 1200, 1500, ground) + (p.perfect ? rays(600, 700, 1300) : specks(p.no, 1200, 1500, 40))
    + noun(OFFICE, 62, 54, 3.5) + text('office noun', 194, 142, 62, { track: -20 }) + text(`no. ${comma(p.no)}`, 1136, 142, 62, { fill: p.perfect ? 'i' : 'r', anchor: 'end', track: -20 }) + R(64, 166, 1072, 9, 'i')
    + text(head, 58, 391 - (256 - big) * 0.3, big, { track: -30 })
    + scene(p, 64, 468, 1072, 528) + stamp(d, 600, 480)
    + text(WHO[p.who], 62, 1080, 80, { track: -15 }) + text(was, 64, 1152, Math.min(60, 1072 / measure(was, 500)), { weight: 500 })
    + (p.perfect ? '' : R(64, 1190, 1072, 204, SUITS[p.suits[2]])) + lines.map((l, i) => text(l, left, top + i * size * 1.04, size, { track: -8 })).join('')
    + text(footnote(p, d), 64, 1452, 34, { weight: 500 }) + text('officenoun.xyz/day', 1136, 1452, 34, { fill: p.perfect ? 'i' : 'r', anchor: 'end' }));
}
/** 1200 by 630: what a link shows */
export function wideSvg(p, d) {
  const ground = p.perfect ? SUITS[p.suits[0]] : PAPER, head = d.day + '.', big = Math.min(128, 456 / measure(head, 700, -30)); let size, lines;
  for (size of [47, 42, 37, 33]) { lines = wrap(sentence(p), 700, size, 440); if (lines.length * size * 1.13 < 290) break; }
  return svg(1200, 630, R(0, 0, 1200, 630, ground) + (p.perfect ? rays(344, 300, 1200) : '') + scene(p, 0, 0, 688, 630, 18) + stamp(d, 344, 62, 0.9)
    + text(head, 722, 142, big, { track: -30 }) + R(726, 190, 420, 7, 'i') + lines.map((l, i) => text(l, 725, 256 + i * size * 1.13, size, { track: -8 })).join('')
    + text('officenoun.xyz/day', 725, 588, 34, { fill: p.perfect ? 'i' : 'r' }));
}
