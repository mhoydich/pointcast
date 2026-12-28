// From where the fingertips are (mm, y up) to a hand. Right hand laid on a wall, seen from behind: thumb on the left.
// digits: 0 thumb, 1 index, 2 middle, 3 ring, 4 little. All in mm for an adult hand 186 mm long, wrist at 0,0.
export const ROOT = [[-20, 24], [-26, 86], [-6, 90], [13.5, 86], [31, 76]];
const TIP = [[-74, 92], [-34, 170], [-8, 182], [17, 174], [44, 143]]; // relaxed, laid on a surface
const RAD = [[15, 11.6, 10.4, 8.8], [10.6, 9.4, 8.6, 7.5], [10.8, 9.6, 8.7, 7.6], [10.3, 9, 8.2, 7.2], [9.4, 7.9, 7.2, 6.4]];
const SETS = { 1: [[1]], 2: [[1, 2], [2, 3], [0, 1], [3, 4], [0, 2]], 3: [[1, 2, 3], [0, 1, 2], [2, 3, 4], [0, 1, 3], [0, 2, 3]], 4: [[1, 2, 3, 4], [0, 1, 2, 3], [0, 1, 2, 4], [0, 2, 3, 4], [0, 1, 3, 4]], 5: [[0, 1, 2, 3, 4]] };
const ODD = [0, 0, .7, 2, 2.4];
// how far apart the two widest tips of a full-size relaxed hand are, for each set of fingers
const WIDE = (set) => { let m = 0; for (const a of set) for (const b of set) m = Math.max(m, Math.hypot(TIP[a][0] - TIP[b][0], TIP[a][1] - TIP[b][1])); return m * .76; };
const MISS = globalThis.MISS ?? .9;
const perms = (a) => a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p]));
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const tipOf = (d, side, spread) => { const t = TIP[d]; return [side * (d ? t[0] + (t[0] - 2) * (spread - 1) * .8 : t[0] * (.8 + .2 * spread)), t[1]]; };
// opts.lean: which way the arm usually comes in (radians), opts.size: a guess at hand size from how wide the contacts are
export function fit(touch, { lean = .5, size: usual = .95, glass = null } = {}) {
  const n = Math.min(5, touch.length); let best = null; const each = {}; const T = touch.slice(0, n);
  let wide = 0; for (const a of T) for (const b of T) wide = Math.max(wide, Math.hypot(a[0] - b[0], a[1] - b[1]));
  for (const side of [1, -1]) for (const spread of [.72, .86, 1, 1.18]) for (const set of SETS[n]) {
    const full = n > 2 && WIDE(set), size = full ? Math.min(1.04, Math.max(.5, wide / full)) : usual;
    const tip = set.map((d) => tipOf(d, side, spread));
    for (const order of perms(set.map((_, i) => i))) {
      const w = order.map((i) => T[i]), mz = [0, 1].map((k) => tip.reduce((s, p) => s + p[k], 0) / n), mw = [0, 1].map((k) => w.reduce((s, p) => s + p[k], 0) / n);
      let a, b;
      if (n === 1) { const g = lean * side; a = size * Math.cos(g); b = size * Math.sin(g); }
      else { let re = 0, im = 0, q = 0; for (let i = 0; i < n; i++) { const zx = tip[i][0] - mz[0], zy = tip[i][1] - mz[1], ux = w[i][0] - mw[0], uy = w[i][1] - mw[1]; re += zx * ux + zy * uy; im += zx * uy - zy * ux; q += zx * zx + zy * zy; } a = re / q; b = im / q; }
      let s = Math.hypot(a, b); const g = Math.atan2(b, a), keep = Math.min(1.12, Math.max(.46, s)); if (n === 2) { a *= size / s; b *= size / s; s = size; } else { a *= keep / s; b *= keep / s; s = keep; }
      const go = (p) => [mw[0] + a * (p[0] - mz[0]) - b * (p[1] - mz[1]), mw[1] + b * (p[0] - mz[0]) + a * (p[1] - mz[1])];
      let e = 0; for (let i = 0; i < n; i++) { const p = go(tip[i]); e += (p[0] - w[i][0]) ** 2 + (p[1] - w[i][1]) ** 2; }
      const K = globalThis.KK ?? [72, .16, .42, 1.8], cost = e / K[0] + (Math.log(s / size) / K[1]) ** 2 * .5 + (wrap(g - lean * side) / K[2]) ** 2 * .5 + ((spread - 1) / .3) ** 2 * .15 + (side < 0 ? K[3] : 0) + ODD[SETS[n].indexOf(set)];
      let miss = 0; // a finger we didn't feel should be off the glass, not lying in the middle of it
      if (glass && n > 1) for (let d = 0; d < 5; d++) if (!set.includes(d)) { const p = go(tipOf(d, side, spread)); miss += Math.max(0, Math.min(1, Math.min(glass[0] - Math.abs(p[0]), glass[1] - Math.abs(p[1])) / 9)); }
      each[side] = Math.min(each[side] ?? 1e9, cost + miss * MISS);
      if (!best || cost + miss * MISS < best.cost) best = { cost: cost + miss * MISS, side, set, order, go, s, g, err: Math.sqrt(e / n), spread };
    }
  }
  // Put every fingertip exactly where the finger was: the root stays with the palm, the finger stretches to reach.
  const out = { ...best, sure: Math.abs((each[1] ?? 9) - (each[-1] ?? 9)), digits: [], palm: [] }, { side, go, s } = best, root = (d) => go([ROOT[d][0] * side, ROOT[d][1]]);
  // A finger the glass could have felt, and didn't, was lifted: leave it out. One that fell off the edge is still there: put it where it has to be.
  const reach = best.set.map((d, i) => [d, T[best.order[i]]]);
  if (glass && n > 2) for (let d = 0; d < 5; d++) if (!best.set.includes(d)) { const p = go(tipOf(d, side, best.spread)); if (Math.abs(p[0]) > glass[0] - 3 || Math.abs(p[1]) > glass[1] - 3) reach.push([d, p]); }
  reach.forEach(([d, t]) => {
    const r = root(d), dx = t[0] - r[0], dy = t[1] - r[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, end = [t[0] + ux * 5.2 * s, t[1] + uy * 5.2 * s], bow = (d === 0 ? 5 : [0, 1.6, .4, -1, -2.4][d]) * s * side;
    const at = (k, o) => [r[0] + (end[0] - r[0]) * k - uy * bow * o, r[1] + (end[1] - r[1]) * k + ux * bow * o];
    out.digits.push({ d, pts: d ? [r, at(.46, 1), at(.74, .8), end] : [r, at(.44, 1), at(.72, .7), end], rad: RAD[d].map((v) => v * s) });
  });
  const wrist = go([0, 2]), arm = go([6 * side, -190]);
  out.palm = [1, 2, 3, 4].map((d) => ({ a: wrist, b: root(d), ra: 25 * s, rb: [0, 12.2, 12.4, 11.8, 11][d] * s })); // the fan of bones
  out.palm.push({ a: go([-9 * side, 22]), b: go([-24 * side, 62]), ra: 24 * s, rb: 14 * s }); // the ball of the thumb
  out.palm.push({ a: wrist, b: arm, ra: 25.5 * s, rb: 36 * s });
  out.centre = go([4 * side, 100]);
  return out;
}
