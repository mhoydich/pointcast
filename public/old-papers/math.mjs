// The sums behind /old-papers/. Pure functions, no page code.
/** Best order size. d sold a year, s cost per order, c cost per item, i holding cost as a share of item cost per year. */
export function order(d, s, c, i) {
  const h = c * i, q = Math.sqrt(2 * d * s / h);
  return { q, best: orderCost(q, d, s, h), h };
}
export const orderCost = (q, d, s, h) => d * s / q + q * h / 2;

/** Most you can sell before it goes off, or Infinity. */
export const keeps = (d, days) => days > 0 ? Math.max(1, Math.floor(d * days / 365)) : Infinity;

/** Queue with n servers. perHour arrivals, mins to serve one. Returns chance of waiting and average wait in minutes (everyone counted). */
export function counter(n, perHour, mins) {
  const a = perHour * mins / 60;
  if (n <= a) return { a, chance: 1, wait: Infinity };
  let b = 1; for (let k = 1; k <= n; k++) b = a * b / (k + a * b);
  const chance = b / (1 - (a / n) * (1 - b));
  return { a, chance, wait: chance * mins / (n - a) };
}

function lgamma(x) {
  const g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, .001208650973866179, -.000005395239384953];
  let s = 1.000000000190015, y = x; const t = x + 5.5 - (x + .5) * Math.log(x + 5.5);
  for (const v of g) s += v / ++y; return -t + Math.log(2.5066282746310005 * s / x);
}
function betacf(a, b, x) {
  let c = 1, d = 1 / (1 - (a + b) * x / (a + 1)), h = d;
  for (let m = 1; m < 300; m++) {
    let k = m * (b - m) * x / ((a + 2 * m - 1) * (a + 2 * m));
    d = 1 / (1 + k * d); c = 1 + k / c; h *= d * c;
    k = -(a + m) * (a + b + m) * x / ((a + 2 * m) * (a + 2 * m + 1));
    d = 1 / (1 + k * d); c = 1 + k / c; const e = d * c; h *= e; if (Math.abs(e - 1) < 1e-13) break;
  }
  return h;
}
function ibeta(a, b, x) {
  if (x <= 0) return 0; if (x >= 1) return 1;
  const f = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? f * betacf(a, b, x) / a : 1 - f * betacf(b, a, 1 - x) / b;
}
/** The t that leaves 2.5% in each tail. */
export function t95(df) {
  let lo = 0, hi = 20;
  for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (ibeta(df / 2, .5, df / (df + m * m)) > .05) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
export function sample(xs) {
  const n = xs.length, mean = xs.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(xs.reduce((a, x) => a + (x - mean) ** 2, 0) / (n - 1)), half = t95(n - 1) * sd / Math.sqrt(n);
  return { n, mean, sd, lo: mean - half, hi: mean + half };
}
/** Numbers from pasted text: spaces, new lines, commas or semicolons between them. 1,200 is one number. Returns the numbers and anything it could not read. */
export function numbers(text) {
  const good = [], bad = [], big = /^[-+]?\$?\d{1,3}(,\d{3})+(\.\d+)?%?$/;
  let parts = text.replace(/[−–]/g, '-').split(/[\s;]+|,(?=\s|$)/).filter(Boolean);
  if (parts.length === 1) parts = parts[0].split(','); // 100,200,300 on its own is a list
  for (const p of parts.flatMap(p => big.test(p) ? p.replace(/,/g, '') : p.split(',')).filter(Boolean)) {
    const v = p.replace(/^([-+]?)\$/, '$1').replace(/%$/, '');
    /^[-+]?(\d+\.?\d*|\.\d+)$/.test(v) ? good.push(Number(v)) : bad.push(p);
  }
  return { good, bad };
}

/** How concentrated sales are. xs are sales per customer, above zero. curve runs from smallest customer to biggest, as shares from 0 to 1. */
export function share(xs) {
  const up = [...xs].sort((a, b) => a - b), n = up.length, total = up.reduce((a, b) => a + b, 0), curve = [[0, 0]];
  let sum = 0; up.forEach((v, i) => { sum += v; curve.push([(i + 1) / n, sum / total]); });
  const top = k => 1 - curve[n - k][1]; let half = 1; while (half < n && top(half) < .5 - 1e-12) half++;
  return { n, total, top, half, curve };
}

/** Usual range for a run of numbers in time order: average plus or minus three times the usual jump between neighbours over 1.128. */
export function weeks(xs) {
  const n = xs.length, mean = xs.reduce((a, b) => a + b, 0) / n;
  const jump = xs.slice(1).reduce((a, x, i) => a + Math.abs(x - xs[i]), 0) / (n - 1), w = 3 * jump / 1.128;
  const hi = mean + w, lo = xs.every(x => x >= 0) ? Math.max(0, mean - w) : mean - w, out = [];
  xs.forEach((x, i) => { if (x > hi || x < lo) out.push(i); });
  let run = { len: 0, end: -1, side: 0 }, len = 0, side = 0; // longest stretch on one side of the middle value, which one freak number can't drag
  const o = [...xs].sort((a, b) => a - b), mid = (o[(n - 1) >> 1] + o[n >> 1]) / 2;
  xs.forEach((x, i) => { const s = Math.sign(x - mid); len = s && s === side ? len + 1 : s ? 1 : 0; side = s; if (len > run.len) run = { len, end: i, side: s }; });
  return { n, mean, jump, lo, hi, out, run };
}
