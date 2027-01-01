// Made-up hands, wider than the template: how often does the fit find the right side, the right fingers and the right direction?
import { fit, ROOT } from './fit.js';
let s = 12345; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, g = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(6.28318 * rnd());
const BASE = [[-54, 68], [-8, 84], [-2, 92], [3.5, 88], [13, 67]].map(([x, y]) => [Math.atan2(-x, y), Math.hypot(x, y)]), OPEN = [.17, .10, .0, -.09, -.21];
function hand(n, only) {
  const side = rnd() < .86 ? 1 : -1, size = rnd() < .3 ? .5 + .22 * rnd() : .86 + .2 * rnd(), k = -.7 + 1.7 * rnd(), curl = .74 + .26 * rnd(), turn = side * (.5 + .42 * g()), set = only || { 5: [0, 1, 2, 3, 4], 4: [1, 2, 3, 4], 3: [1, 2, 3], 2: [1, 2] }[n];
  const rot = ([x, y]) => [x * Math.cos(turn) - y * Math.sin(turn), x * Math.sin(turn) + y * Math.cos(turn)];
  const digits = set.map((d) => { const a = BASE[d][0] + OPEN[d] * k + .05 * g(), L = BASE[d][1] * curl * (1 + .05 * g()), r = ROOT[d], tip = [r[0] - Math.sin(a) * (L - 5.2), r[1] + Math.cos(a) * (L - 5.2)], p = rot([side * tip[0] * size, tip[1] * size]), q = rot([side * r[0] * size, r[1] * size]); return { d, p, dir: Math.atan2(p[1] - q[1], p[0] - q[0]) }; });
  const c = [0, 1].map((i) => digits.reduce((m, o) => m + o.p[i], 0) / n); digits.forEach((o) => { o.p = [Math.round(o.p[0] - c[0]), Math.round(o.p[1] - c[1])]; }); return { side, size, digits };
}

const run = (n, only, label) => {
  let side = 0, who = 0, all = 0, whole = 0, N = 700, errs = [], sz = []; const t = performance.now();
  for (let i = 0; i < N; i++) { const h = hand(n, only), T = h.digits.map((o) => o.p), f = fit(T); side += f.side === h.side; let good = 0; h.digits.forEach((o, j) => { const at = f.order.indexOf(j), D = f.digits[at]; if (!D) return; good += D.d === o.d; const e = D.pts[3], b = D.pts[1]; let a = Math.atan2(e[1] - b[1], e[0] - b[0]) - o.dir; a = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) * 57.3; errs.push(a); }); who += good; whole += good === n; all += h.digits.length; sz.push(f.s / h.size); }
  errs.sort((a, b) => a - b); sz.sort((a, b) => a - b);
  console.log(label.padEnd(30), 'right side', (100 * side / N).toFixed(0) + '%', '| every finger named right', (100 * whole / N).toFixed(0) + '%', '| finger direction off by: half', errs[errs.length >> 1].toFixed(1), 'deg, nine in ten under', errs[Math.floor(errs.length * .9)].toFixed(1), '| size ratio 10-50-90%', [.1, .5, .9].map((q) => sz[Math.floor(sz.length * q)].toFixed(2)).join(' '), '|', ((performance.now() - t) / N).toFixed(2), 'ms');
};
run(5, null, 'all five'); run(4, [1, 2, 3, 4], 'four, no thumb'); run(4, [0, 1, 2, 3], 'four with the thumb'); run(3, [1, 2, 3], 'three middle fingers'); run(3, [0, 1, 2], 'thumb, index, middle'); run(3, [2, 3, 4], 'middle, ring, little'); run(2, [1, 2], 'index and middle'); run(2, [0, 1], 'thumb and index');
