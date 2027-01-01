import { keeps, order, orderCost, counter, sample, numbers, share, weeks } from './math.mjs';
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
  if (!ok) { $('oa').textContent = 'One of your numbers is missing or too small.'; $('os').textContent = ''; return; }
  const { d, s, c, i, n, k } = vals(f), r = order(d, s, c, i / 100), h = r.h, free = Math.max(1, Math.round(r.q)), cap = keeps(d, k), q = Math.min(free, cap);
  const cost = x => orderCost(x, d, s, h), days = q / d * 365, now = cost(n), extra = now - cost(q);
  const every = days < 1.5 ? 'about every day' : days < 60 ? `about every ${num(days)} days` : days < 700 ? `about every ${num(days / 30.4)} months` : `about every ${num(days / 365, 1)} years`;
  $('oa').textContent = `Order ${num(q)} at a time, ${every}.`;
  const spoil = n > cap ? ` At ${num(n)}, some would go off before you sold it.` : '';
  $('os').textContent = q < free ? `That’s as many as you’d sell in the ${num(k)} ${k === 1 ? 'day' : 'days'} it keeps. If it kept longer, ${num(free)} would be cheaper.${spoil}`
    : extra < now * .02 ? `Ordering ${num(n)} is already close to the best. Ordering and storage come to about ${usd(now)} a year.`
    : `Ordering and storage would come to about ${usd(cost(q))} a year. Ordering ${num(n)} at a time comes to ${usd(now)}, so you’d save about ${usd(extra)}.`;
  const S = $('oc'), W = fit(S, 290), L = 8, R = W - 8, T = 34, B = 236, max = Math.max(r.q * 3, Math.min(n * 1.15, r.q * 6)), min = max / 60, top = cost(r.q) * 3;
  const x = v => L + v / max * (R - L), y = v => B - Math.min(v, top) / top * (B - T);
  S.setAttribute('aria-label', `Yearly cost for each order size. Lowest at ${num(free)}. Suggested order ${num(q)}, about ${usd(cost(q))}. At ${num(n)} it is ${usd(now)}.`);
  el(S, 'line', { x1: L, x2: R, y1: B, y2: B, stroke: '#7c8d7e' });
  let p = ''; for (let k = 0; k <= 160; k++) { const v = min + (max - min) * k / 160, cv = cost(v); if (cv > top) continue; p += (p ? 'L' : 'M') + x(v).toFixed(1) + ' ' + y(cv).toFixed(1); }
  el(S, 'path', { d: p, fill: 'none', stroke: '#16241b', 'stroke-width': 2, 'stroke-linejoin': 'round' });
  el(S, 'text', { x: L, y: 14 }, 'Cost a year');
  el(S, 'text', { x: R, y: B + 44, 'text-anchor': 'end' }, 'How many you order at once');
  const mark = (v, name, best) => { const X = x(v), Y = y(cost(v)); el(S, 'line', { x1: X, x2: X, y1: Y, y2: B, stroke: best ? '#b8321c' : '#4c5c50', 'stroke-dasharray': best ? 'none' : '3 4' });
    el(S, 'circle', { cx: X, cy: Y, r: 6, fill: best ? '#b8321c' : '#fbfcf7', stroke: best ? '#fbfcf7' : '#16241b', 'stroke-width': 2 });
    const a = !best ? (X > W - 110 ? 'end' : 'start') : X < 60 ? 'start' : X > W - 60 ? 'end' : 'middle';
    return el(S, 'text', { x: best ? X : X + (a === 'end' ? -4 : 13), y: best ? B + 20 : a === 'end' ? Y - 14 : Y - 4, 'text-anchor': a, class: 'k' }, name); };
  mark(q < free ? q : r.q, q < free ? `Before it goes off: ${num(q)}` : `Best: ${num(q)}`, true);
  if (n <= max && cost(n) <= top) { if (Math.abs(x(n) - x(q)) > 14) mark(n, `Now: ${num(n)}`); } else $('or').textContent = `Ordering ${num(n)} is off the edge of this chart.`;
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

const skipped = bad => bad.length ? ` I skipped “${bad[0].slice(0, 20)}”${bad.length > 1 ? ` and ${bad.length - 1} more` : ''}, since I couldn’t read ${bad.length > 1 ? 'them as numbers' : 'it as a number'}.` : '';
function doSample() {
  const { good: xs, bad } = numbers($('fs').elements.x.value), S = $('sc'); S.replaceChildren(); S.setAttribute('aria-label', '');
  const skip = skipped(bad);
  if (xs.length < 2) { $('sa').textContent = 'Put in at least two numbers.'; $('ss').textContent = skip.trim(); return; }
  const r = sample(xs), big = Math.max(Math.abs(r.lo), Math.abs(r.hi)), dp = big >= 100 ? 0 : big >= 10 ? 1 : 2, g = v => num(Math.abs(v) < 10 ** -dp / 2 ? 0 : v, dp).replace('-', '−');
  if (r.sd < 1e-12 * Math.max(1, Math.abs(r.mean))) { $('sa').textContent = `They’re all ${g(r.mean)}.`; $('ss').textContent = 'With no spread at all, there’s nothing here to work out a range from.' + skip; return; }
  $('sa').textContent = `The real change is probably between ${g(r.lo)} and ${g(r.hi)}.`;
  $('ss').textContent = `Your ${num(r.n)} numbers average ${g(r.mean)}. ` + (r.lo > 0 ? 'Every likely answer is above zero, so it probably did go up.' : r.hi < 0 ? 'Every likely answer is below zero, so it probably did go down.' : 'Zero is still one of the likely answers, so this could be luck. More tries would tell you.') + skip;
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
function doFew() {
  const { good, bad } = numbers($('ff').elements.x.value), xs = good.filter(v => v > 0), none = good.length - xs.length, S = $('fg');
  S.replaceChildren(); S.setAttribute('aria-label', ''); S.onpointermove = S.onpointerleave = null; $('fr').textContent = '';
  const note = (none ? ` I left out ${none} with nothing spent.` : '') + skipped(bad);
  if (xs.length < 2) { $('fa').textContent = 'Put in at least two customers.'; $('fw').textContent = note.trim(); return; }
  const r = share(xs), pc = v => v > 0 && v < .01 ? 'under 1%' : v < 1 && v > .99 ? 'over 99%' : num(v * 100) + '%';
  $('fa').textContent = r.top(1) - 1 / r.n < 1e-9 ? 'Your customers all spend the same.' : `Your biggest customer is ${pc(r.top(1))} of your sales.`;
  const k = r.half;
  $('fw').textContent = (r.top(1) - 1 / r.n < 1e-9 ? `Each one is ${pc(1 / r.n)} of your sales.` : k === 1 ? 'That one customer is at least half of everything.' : `Your ${k} biggest, out of ${num(r.n)}, bring in ${pc(r.top(k))}.`)
    + ` ${r.top(1) - 1 / r.n < 1e-9 ? 'If one' : 'If the biggest'} left, you’d be down ${usd(Math.max(...xs))} a year.` + note;
  const W = fit(S, 330), L = 8, R = W - 8, T = 34, B = 280, x = v => L + v * (R - L), y = v => B - v * (B - T);
  S.setAttribute('aria-label', `Customers lined up from smallest to biggest against their share of sales. The biggest is ${pc(r.top(1))}.`);
  el(S, 'text', { x: L, y: 14 }, 'Share of your sales');
  el(S, 'line', { x1: L, x2: R, y1: B, y2: B, stroke: '#7c8d7e' });
  el(S, 'line', { x1: x(0), y1: y(0), x2: x(1), y2: y(1), stroke: '#7c8d7e', 'stroke-dasharray': '4 5' });
  el(S, 'text', { x: x(.5) - 2, y: y(.5) - 10, 'text-anchor': 'end' }, 'If they all spent the same');
  const P = r.curve.map(([a, b]) => [x(a), y(b)]), d = P.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1));
  el(S, 'path', { d: d.join(''), fill: 'none', stroke: '#16241b', 'stroke-width': 2, 'stroke-linejoin': 'round' });
  el(S, 'path', { d: `M${P[r.n - 1].join(' ')}L${P[r.n].join(' ')}`, fill: 'none', stroke: '#b8321c', 'stroke-width': 4, 'stroke-linecap': 'round' });
  el(S, 'text', { x: R, y: B + 24, 'text-anchor': 'end', class: 'k' }, `Biggest: ${pc(r.top(1))}`);
  el(S, 'text', { x: L, y: B + 24 }, 'Smallest customers');
  const dot = el(S, 'circle', { r: 5, fill: '#1f55e0', visibility: 'hidden' });
  S.onpointermove = e => { const b = S.getBoundingClientRect(), i = Math.max(1, Math.min(r.n, Math.round(((e.clientX - b.left) / b.width * W - L) / (R - L) * r.n)));
    dot.setAttribute('visibility', 'visible'); dot.setAttribute('cx', P[i][0]); dot.setAttribute('cy', P[i][1]); $('fr').textContent = i === r.n ? 'All your customers: 100% of sales' : `Your ${num(i)} smallest ${i === 1 ? 'customer brings' : 'customers bring'} in ${pc(r.curve[i][1])} of sales`.replace('Your 1 smallest', 'Your smallest'); };
  S.onpointerleave = () => { dot.setAttribute('visibility', 'hidden'); $('fr').textContent = ''; };
}
function doWeeks() {
  const { good: xs, bad } = numbers($('fk').elements.x.value), S = $('kc'), note = skipped(bad);
  S.replaceChildren(); S.setAttribute('aria-label', ''); S.onpointermove = S.onpointerleave = null; $('kr').textContent = '';
  if (xs.length < 6) { $('ka').textContent = 'Put in at least six numbers.'; $('ks').textContent = note.trim(); return; }
  const r = weeks(xs), last = xs[r.n - 1], big = Math.max(...xs.map(Math.abs)), dp = big >= 100 ? 0 : big >= 10 ? 1 : 2, g = v => num(Math.abs(v) < 10 ** -dp / 2 ? 0 : v, dp).replace('-', '−');
  if (!r.jump) { $('ka').textContent = `They’re all ${g(last)}.`; $('ks').textContent = 'Nothing has moved, so there’s nothing to explain.' + note; return; }
  const odd = r.out.includes(r.n - 1), rest = r.out.filter(i => i !== r.n - 1).map(i => i + 1), range = `${g(r.lo)} to ${g(r.hi)}`;
  $('ka').textContent = odd ? 'Your last week was out of the ordinary.' : 'Your last week was just a week.';
  let s = odd ? `At ${g(last)} it’s ${last > r.hi ? 'above' : 'below'} your usual range, ${range}. Something probably caused it, so it’s worth finding out what.`
    : `At ${g(last)} it’s inside your usual range, ${range}. On its own, it’s no reason to change anything.`;
  if (rest.length) s += rest.length === 1 ? ` Week ${rest[0]} was out of the ordinary${odd ? ' too' : ''}.` : ` ${rest.length} ${odd ? 'other' : 'earlier'} weeks were out of the ordinary, marked in red.`;
  if (r.run.len >= 8) s += ` Weeks ${r.run.end - r.run.len + 2} to ${r.run.end + 1} were all ${r.run.side > 0 ? 'above' : 'below'} your middle week, so something has probably shifted.`;
  $('ks').textContent = s + (r.n < 12 ? ` With only ${r.n} numbers, treat this as rough.` : '') + note;
  const W = fit(S, 270), L = 10, R = W - 10, T = 30, B = 236, pad = (Math.max(r.hi, ...xs) - Math.min(r.lo, ...xs)) * .04, top = Math.max(r.hi, ...xs) + pad, bot = Math.min(r.lo, ...xs) - pad;
  const x = i => L + i / (r.n - 1) * (R - L), y = v => B - (v - bot) / (top - bot) * (B - T);
  S.setAttribute('aria-label', `${num(r.n)} weeks in order. Usual range ${range}, average ${g(r.mean)}. ${r.out.length} outside it.`);
  el(S, 'rect', { x: L, y: y(r.hi), width: R - L, height: y(r.lo) - y(r.hi), fill: '#e9f0e4' });
  el(S, 'line', { x1: L, x2: R, y1: y(r.mean), y2: y(r.mean), stroke: '#7c8d7e', 'stroke-dasharray': '4 5' });
  el(S, 'text', { x: L, y: y(r.hi) - 7 }, `Usual high: ${g(r.hi)}`); el(S, 'text', { x: L, y: y(r.lo) + 19 }, `Usual low: ${g(r.lo)}`);
  const P = xs.map((v, i) => [x(i), y(v)]);
  el(S, 'path', { d: P.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(''), fill: 'none', stroke: '#16241b', 'stroke-width': 2, 'stroke-linejoin': 'round' });
  const small = (R - L) / r.n < 13; P.forEach((p, i) => { const o = r.out.includes(i); if (o || !small || i === r.n - 1) el(S, 'circle', { cx: p[0], cy: p[1], r: o ? 7 : 4.5, fill: o ? '#b8321c' : '#16241b', stroke: '#fbfcf7', 'stroke-width': 2 }); });
  const dot = el(S, 'circle', { r: 7, fill: 'none', stroke: '#1f55e0', 'stroke-width': 3, visibility: 'hidden' });
  S.onpointermove = e => { const b = S.getBoundingClientRect(), i = Math.max(0, Math.min(r.n - 1, Math.round(((e.clientX - b.left) / b.width * W - L) / (R - L) * (r.n - 1))));
    dot.setAttribute('visibility', 'visible'); dot.setAttribute('cx', P[i][0]); dot.setAttribute('cy', P[i][1]); $('kr').textContent = `Week ${i + 1}: ${g(xs[i])}`; };
  S.onpointerleave = () => { dot.setAttribute('visibility', 'hidden'); $('kr').textContent = ''; };
}
for (const [f, go] of [['fo', doOrder], ['fc', doCounter], ['fs', doSample], ['ff', doFew], ['fk', doWeeks]]) { $(f).addEventListener('input', go); $(f).addEventListener('submit', e => e.preventDefault()); go(); }
let wide = innerWidth; addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; doOrder(); doSample(); doFew(); doWeeks(); } });
for (const box of document.querySelectorAll('main section')) {
  const b = document.createElement('button'), live = box.querySelector('[aria-live]'); b.type = 'button'; b.className = 'copy'; b.textContent = 'Copy this answer'; live.after(b);
  b.addEventListener('click', async () => {
    const text = [box.querySelector('h2').textContent, ...[...live.children].map(p => p.textContent.trim()), `https://pointcast.xyz/old-papers/#${box.id}`].filter(Boolean).join('\n');
    try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; } catch { b.textContent = 'Couldn’t copy. Select the text instead.'; }
    setTimeout(() => { b.textContent = 'Copy this answer'; }, 2500);
  });
}
for (const t of document.querySelectorAll('main textarea')) {
  const b = document.createElement('button'), start = t.value; b.type = 'button'; b.className = 'copy clear'; t.closest('label').after(b);
  const name = () => { b.textContent = t.value ? 'Clear' : 'Put the example back'; }; name(); t.addEventListener('input', name);
  b.addEventListener('click', () => { t.value = t.value ? '' : start; t.dispatchEvent(new Event('input', { bubbles: true })); t.focus({ preventScroll: true }); });
}
for (const i of document.querySelectorAll('main input')) i.addEventListener('focus', () => setTimeout(() => i.select()));
