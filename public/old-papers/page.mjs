import { order, orderCost, counter, sample, numbers } from './math.mjs';
const $ = id => document.getElementById(id), NS = 'http://www.w3.org/2000/svg';
const num = (v, d = 0) => v.toLocaleString('en-US', { maximumFractionDigits: d });
const usd = v => v.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: v < 100 ? 2 : 0 });
const el = (p, n, a, t) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); if (t != null) e.textContent = t; p.append(e); return e; };
const vals = f => Object.fromEntries([...f.elements].filter(e => e.name).map(e => [e.name, e.valueAsNumber]));
const people = n => n === 1 ? '1 person' : `${num(n)} people`;
const mins = m => m < 1 ? `${Math.max(1, Math.round(m * 60))} seconds`.replace(/^1 seconds/, '1 second') : m < 90 ? `${num(m, m < 10 ? 1 : 0)} ${num(m, m < 10 ? 1 : 0) === '1' ? 'minute' : 'minutes'}` : `${num(m / 60, 1)} hours`;

const fit = (S, h) => { const w = Math.max(280, Math.round(S.clientWidth || 640)); S.setAttribute('viewBox', `0 0 ${w} ${h}`); return w; };
function doOrder() {
  const f = $('fo'), ok = f.checkValidity(); $('oc').replaceChildren(); $('or').textContent = '';
  if (!ok) { $('oa').textContent = 'Fill in all five numbers.'; $('os').textContent = ''; return; }
  const { d, s, c, i, n } = vals(f), r = order(d, s, c, i / 100), h = r.h, q = Math.max(1, Math.round(r.q));
  const cost = x => orderCost(x, d, s, h), days = q / d * 365, now = cost(n), extra = now - cost(q);
  const every = days < 1.5 ? 'about every day' : days < 60 ? `about every ${num(days)} days` : days < 700 ? `about every ${num(days / 30.4)} months` : `about every ${num(days / 365, 1)} years`;
  $('oa').textContent = `Order ${num(q)} at a time, ${every}.`;
  $('os').textContent = extra < now * .02 ? `Ordering ${num(n)} is already close to the best. Ordering and storage come to about ${usd(now)} a year.`
    : `Ordering and storage would come to about ${usd(cost(q))} a year. Ordering ${num(n)} at a time comes to ${usd(now)}, so you’d save about ${usd(extra)}.`;
  const S = $('oc'), W = fit(S, 290), L = 8, R = W - 8, T = 34, B = 236, max = Math.max(r.q * 3, Math.min(n * 1.15, r.q * 6)), min = max / 60, top = cost(r.q) * 3;
  const x = v => L + (v - 0) / max * (R - L), y = v => B - Math.min(v, top) / top * (B - T);
  S.setAttribute('aria-label', `Yearly cost for each order size. Lowest at ${num(q)}, about ${usd(cost(q))}. At ${num(n)} it is ${usd(now)}.`);
  el(S, 'line', { x1: L, x2: R, y1: B, y2: B, stroke: '#7c8d7e' });
  let p = ''; for (let k = 0; k <= 160; k++) { const v = min + (max - min) * k / 160, cv = cost(v); if (cv > top) continue; p += (p ? 'L' : 'M') + x(v).toFixed(1) + ' ' + y(cv).toFixed(1); }
  el(S, 'path', { d: p, fill: 'none', stroke: '#16241b', 'stroke-width': 2, 'stroke-linejoin': 'round' });
  el(S, 'text', { x: L, y: 14 }, 'Cost a year');
  el(S, 'text', { x: R, y: B + 44, 'text-anchor': 'end' }, 'How many you order at once');
  const mark = (v, name, best) => { const X = x(v), Y = y(cost(v)); el(S, 'line', { x1: X, x2: X, y1: Y, y2: B, stroke: best ? '#b8321c' : '#4c5c50', 'stroke-dasharray': best ? 'none' : '3 4' });
    el(S, 'circle', { cx: X, cy: Y, r: 6, fill: best ? '#b8321c' : '#fbfcf7', stroke: best ? '#fbfcf7' : '#16241b', 'stroke-width': 2 });
    const a = !best ? (X > W - 110 ? 'end' : 'start') : X < 60 ? 'start' : X > W - 60 ? 'end' : 'middle';
    return el(S, 'text', { x: best ? X : X + (a === 'end' ? -4 : 13), y: best ? B + 20 : a === 'end' ? Y - 14 : Y - 4, 'text-anchor': a, class: 'k' }, name); };
  mark(r.q, `Best: ${num(q)}`, true);
  if (n <= max && cost(n) <= top) { if (Math.abs(x(n) - x(r.q)) > 14) mark(n, `Now: ${num(n)}`); } else $('or').textContent = `Ordering ${num(n)} is off the edge of this chart.`;
  const dot = el(S, 'circle', { r: 5, fill: '#1f55e0', visibility: 'hidden' }), rest = $('or').textContent;
  S.onpointermove = e => { const b = S.getBoundingClientRect(), v = Math.max(min, Math.min(max, ((e.clientX - b.left) / b.width * W - L) / (R - L) * max)), cv = cost(v); if (cv > top) return;
    dot.setAttribute('visibility', 'visible'); dot.setAttribute('cx', x(v)); dot.setAttribute('cy', y(cv)); $('or').textContent = `Ordering ${num(Math.max(1, v))} at a time: ${usd(cv)} a year`; };
  S.onpointerleave = () => { dot.setAttribute('visibility', 'hidden'); $('or').textContent = rest; };
}

function doCounter() {
  const f = $('fc'); $('ct').replaceChildren();
  if (!f.checkValidity()) { $('ca').textContent = 'Fill in all three numbers.'; $('cs').textContent = ''; return; }
  const { p, m, w } = vals(f), a = p * m / 60, least = Math.floor(a + 1e-9) + 1;
  let n = least; while (counter(n, p, m).wait > w) n++;
  const one = counter(n, p, m);
  $('ca').textContent = `Put ${people(n)} on.`;
  const less = n > least ? counter(n - 1, p, m) : null;
  $('cs').textContent = `The average customer waits ${mins(one.wait)}. ` + (less ? `With ${people(n - 1)}, that’s ${mins(less.wait)}.` : least > 1 ? `With ${people(least - 1)}, they can’t keep up and the line keeps growing.` : '');
  const from = Math.max(1, Math.min(least - 1, n - 2), n - 3), rows = []; for (let k = from; k <= n + 2; k++) rows.push([k, counter(k, p, m)]);
  const big = Math.max(...rows.map(r => r[1].wait).filter(Number.isFinite));
  for (const [k, r] of rows) {
    const tr = document.createElement('tr'); if (k === n) tr.className = 'pick';
    const td = t => { const c = document.createElement('td'); if (t != null) c.textContent = t; tr.append(c); return c; };
    td(num(k)); td(Number.isFinite(r.wait) ? mins(r.wait) : 'line never clears'); const b = td(); b.className = 'b';
    if (Number.isFinite(r.wait)) { const s = document.createElement('span'); s.className = 'bar'; s.style.width = r.wait / big * 100 + '%'; b.append(s); }
    const pc = r.chance * 100; td(!Number.isFinite(r.wait) ? 'everyone' : pc < 1 ? 'under 1%' : num(pc) + '%'); $('ct').append(tr);
  }
}

function doSample() {
  const { good: xs, bad } = numbers($('fs').elements.x.value), S = $('sc'); S.replaceChildren(); S.setAttribute('aria-label', '');
  const skip = bad.length ? ` I skipped “${bad[0].slice(0, 20)}”${bad.length > 1 ? ` and ${bad.length - 1} more` : ''}, since I couldn’t read it as a number.` : '';
  if (xs.length < 2) { $('sa').textContent = 'Put in at least two numbers.'; $('ss').textContent = skip.trim(); return; }
  const r = sample(xs), big = Math.max(Math.abs(r.lo), Math.abs(r.hi)), dp = big >= 100 ? 0 : big >= 10 ? 1 : 2, g = v => num(Math.abs(v) < 10 ** -dp / 2 ? 0 : v, dp).replace('-', '−');
  if (r.sd < 1e-12 * Math.max(1, Math.abs(r.mean))) { $('sa').textContent = `They’re all ${g(r.mean)}.`; $('ss').textContent = 'With no spread at all, there’s nothing here to work out a range from.' + skip; return; }
  $('sa').textContent = `The true average is probably between ${g(r.lo)} and ${g(r.hi)}.`;
  $('ss').textContent = `Your ${num(r.n)} numbers average ${g(r.mean)}. ` + (r.lo > 0 || r.hi < 0 ? 'If these are differences, zero is outside the range, so the change is probably real.' : 'If these are differences, zero is inside the range, so this could still be luck. More numbers would narrow it.') + skip;
  const W = fit(S, 145), lo = Math.min(...xs, r.lo, 0), hi = Math.max(...xs, r.hi, 0), x = v => 14 + (v - lo) / (hi - lo) * (W - 28), Y = 78;
  S.setAttribute('aria-label', `Each number as a dot. Average ${g(r.mean)}, range ${g(r.lo)} to ${g(r.hi)}.`);
  el(S, 'line', { x1: 14, x2: W - 14, y1: Y, y2: Y, stroke: '#7c8d7e' });
  el(S, 'line', { x1: x(0), x2: x(0), y1: 20, y2: Y + 6, stroke: '#7c8d7e' });
  const z = x(0); el(S, 'text', { x: z, y: 14, 'text-anchor': z < 30 ? 'start' : z > W - 30 ? 'end' : 'middle' }, '0');
  const seen = []; for (const v of [...xs].sort((a, b) => a - b)) { const X = x(v); let k = 0; while (seen.some(([a, b]) => b === k && Math.abs(a - X) < 11)) k++; seen.push([X, k]); }
  const step = Math.min(12, 48 / Math.max(1, ...seen.map(s => s[1])));
  for (const [X, k] of seen) el(S, 'circle', { cx: X, cy: Y - 8 - k * step, r: 5, fill: '#4c5c50', stroke: '#fbfcf7', 'stroke-width': 1.5 });
  const yy = 104; el(S, 'line', { x1: x(r.lo), x2: x(r.hi), y1: yy, y2: yy, stroke: '#b8321c', 'stroke-width': 4, 'stroke-linecap': 'round' });
  el(S, 'circle', { cx: x(r.mean), cy: yy, r: 7, fill: '#b8321c', stroke: '#fbfcf7', 'stroke-width': 2 });
  const mid = Math.max(130, Math.min(W - 130, (x(r.lo) + x(r.hi)) / 2)); el(S, 'text', { x: mid, y: 132, 'text-anchor': 'middle', class: 'k' }, `${g(r.lo)} to ${g(r.hi)}, average ${g(r.mean)}`);
}
for (const [f, go] of [['fo', doOrder], ['fc', doCounter], ['fs', doSample]]) { $(f).addEventListener('input', go); $(f).addEventListener('submit', e => e.preventDefault()); go(); }
let wide = innerWidth; addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; doOrder(); doSample(); } });
