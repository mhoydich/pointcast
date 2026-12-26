import { Water, glyph } from './water.js';
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const calmly = matchMedia('(prefers-reduced-motion: reduce)').matches, Q = new URLSearchParams(location.search);

// ---- the floor: one texel for every tile on the whole page
let water, nouns, zones = {}, W, H;
const hex = (h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
const h2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function layFloor() {
  const doc = $('#page'), docH = Math.ceil(doc.getBoundingClientRect().height), tile = zones.tile, cols = Math.ceil(W / tile) + 2, rows = Math.ceil(docH / tile) + 4, ox = Math.round((W - cols * tile) / 2);
  const px = new Uint8Array(cols * rows * 4), calm = new Uint8Array(cols * rows), top = -doc.getBoundingClientRect().top * 0, off = window.scrollY;
  const at = (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top + off, w: r.width, h: r.height, b: r.bottom + off }; };
  Object.assign(zones, { y0: $('.cope').offsetHeight, y1: at($('#shallow')).b - H * .15, y2: at($('#deep h2')).y - 10, edge: at($('#snack')).y, shore: at($('#open')).y - 190, deep: at($('#open')).y + 420, bottom: docH });
  zones.y1 = Math.min(zones.y1, at($('.rope')).y - 40);
  const tints = [[236, 246, 243], [228, 243, 241], [241, 248, 245], [219, 239, 239], [232, 244, 238]];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const i = (y * cols + x) * 4, c = tints[Math.floor(h2(x, y) * 5)]; px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]; }
  const put = (x, y, c, a = 255) => { if (x < 0 || y < 0 || x >= cols || y >= rows) return; const i = (y * cols + x) * 4; px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]; px[i + 3] = a; };
  // lane lines, when there's room for them
  const col = at($('#rules')); if (W > 860) for (const lx of [Math.round((col.x - ox) / tile) - 9, Math.round((col.x + col.w - ox) / tile) + 7]) for (let y = Math.ceil(zones.y0 / tile) + 5; y * tile < zones.edge - 5 * tile; y++) for (let k = 0; k < 2; k++) put(lx + k, y, [22, 74, 128]);
  // the Nouns and the depths
  for (const el of $$('.art')) {
    const r = at(el), sea = r.y > zones.shore; const x0 = Math.round((r.x + r.w / 2 - ox) / tile), y0 = Math.round(r.y / tile);
    if (el.dataset.noun) { const n = nouns[el.dataset.noun]; const wide = W > 1180 && el.dataset.noun !== 'duck' ? 0 : 0; for (let j = 0; j < 1024; j++) { const c = n.px.charCodeAt(j); if (c === 46) continue; put(x0 - 16 + (j % 32) + wide, y0 + 2 + (j >> 5), hex(n.pal[c < 97 ? c - 65 : c - 71])); } }
    else { let x = Math.round((r.x - ox) / tile); const big = 2; for (const ch of el.dataset.word) { if (ch === ' ') { x += 1; continue; } const g = glyph(ch); for (let j = 0; j < 35; j++) if (g[j] === '1') for (let a = 0; a < big; a++) for (let b = 0; b < big; b++) put(x + (j % 5) * big + a, y0 + 1 + Math.floor(j / 5) * big + b, [18, 62, 112]); x += 5 * big + 1; } }
  }
  // the water goes still wherever there's something to read
  for (const el of $$('h1,h2,.still,.when,#snack p,#cost p,#cost h3,#cost ol,.board')) { const r = at(el); const a = Math.floor((r.x - ox) / tile) - 1, b = Math.ceil((r.x + r.w - ox) / tile) + 1, c = Math.floor(r.y / tile) - 1, d = Math.ceil(r.b / tile) + 1; for (let y = Math.max(0, c); y < Math.min(rows, d); y++) for (let x = Math.max(0, a); x < Math.min(cols, b); x++) calm[y * cols + x] = 255; }
  const blur = (src, sx, sy) => { const out = new Uint8Array(src.length), R = 4; for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { let s = 0; for (let k = -R; k <= R; k++) { const X = Math.min(cols - 1, Math.max(0, x + k * sx)), Y = Math.min(rows - 1, Math.max(0, y + k * sy)); s += src[Y * cols + X]; } out[y * cols + x] = s / (2 * R + 1); } return out; };
  water.floor({ cols, rows, rgba: px, calm: blur(blur(calm, 1, 0), 0, 1), tile, ox });
}
function fit() {
  W = document.documentElement.clientWidth; H = Math.max(innerHeight, $('#water').getBoundingClientRect().height | 0);
  zones.tile = W < 560 ? Math.floor(Math.min(W, 430) / 35) : W < 1180 ? 12 : 13; zones.zoom = W < 560 ? 1 : 1.25; document.documentElement.style.setProperty('--t', zones.tile + 'px');
  water.size(W, H, Math.min(devicePixelRatio || 1, W < 560 ? 1.6 : 1.35) * slow, W < 560 ? .62 : .5); layFloor();
}
let slow = 1, late = 0, last = 0, seen = 0, raf = 0; const t0 = performance.now() - 40000;
function frame(now) {
  raf = 0; const t = calmly ? 41 : (now - t0) / 1000; water.draw(t, window.scrollY, zones);
  if (last) { const d = now - last; seen++; if (d > 24 && d < 200) late++; if (seen === 90) { if (late > 45 && slow > .55) { slow *= .75; fit(); } seen = late = 0; } } last = now;
  if (!calmly && !document.hidden) raf = requestAnimationFrame(frame);
}
const wake = () => { last = 0; if (!raf) raf = requestAnimationFrame(frame); };
async function start() {
  try {
    if (Q.has('nowebgl')) throw new Error('asked for none'); water = new Water($('#water')); nouns = await (await fetch('nouns.json')).json(); await document.fonts.ready; fit(); wake();
    let w = innerWidth, dh = 0; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; fit(); wake(); } }); new ResizeObserver(() => { const n = $('#page').offsetHeight; if (Math.abs(n - dh) > 3) { dh = n; layFloor(); wake(); } }).observe($('#page'));
    addEventListener('scroll', () => { if (calmly) wake(); deepen(); }, { passive: true }); document.addEventListener('visibilitychange', wake);
    addEventListener('pointerdown', (e) => { water.drop(e.clientX, e.clientY + scrollY, (performance.now() - t0) / 1000, 1); plink(e.clientY + scrollY); });
    window.__water = { water, zones, at: (t, y) => water.draw(t, y, zones), hold: () => { cancelAnimationFrame(raf); raf = -1; } };
  } catch (e) { document.body.classList.add('plainwater'); console.info('no moving water here:', e.message); }
  document.body.dataset.ready = '1';
}

// ---- things to copy
for (const b of $$('.copy button')) b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(b.textContent); } catch { const r = document.createRange(); r.selectNodeContents(b); const s = getSelection(); s.removeAllRanges(); s.addRange(r); try { document.execCommand('copy'); } catch {} s.removeAllRanges(); } b.classList.add('done'); setTimeout(() => b.classList.remove('done'), 1500); });
$('#share').addEventListener('click', async (e) => { const url = 'https://pointcast.xyz/use-ai/'; try { if (navigator.share) return await navigator.share({ title: 'How to use AI', url }); await navigator.clipboard.writeText(url); e.target.textContent = 'Link copied'; } catch {} });

// ---- the till. Dollars per million tokens, in and out, from the makers' lists in December 2026.
const RATE = { s: [.1, .5, .01, 'a small one'], m: [2, 10, .1, 'a medium one'], l: [8, 40, .4, 'a big one'] };
const JOB = { note: ['Thank you note', 300, 200, 0, 'Four sentences, and what you told it about Pat.'], think: ['Hard question', 2000, 9000, 0, 'Most of that is thinking you never see.'], pdf: ['200-page PDF', 130000, 1500, 0, 'It has to read every page to answer you.'], code: ['An hour of code', 300000, 60000, 2700000, 'It keeps rereading its own work, at a discount.'] };
const money = (d) => d < .001 ? '1/' + Math.round(.01 / d) + ' of a cent' : d < .01 ? (d * 100).toFixed(1) + ' cents' : d < 1 ? Math.round(d * 100) + ' cents' : '$' + d.toFixed(2);
const words = (n) => n >= 1e6 ? (n / 1e6).toFixed(1) + ' million' : Math.round(n * .75 / 50) * 50 >= 1000 ? (Math.round(n * .75 / 100) * 100).toLocaleString('en-US') : Math.round(n * .75 / 25) * 25 + '';
function ring() {
  const f = new FormData($('#till')), [name, i, o, c, note] = JOB[f.get('job')], [ri, ro, rc, who] = RATE[f.get('size')], a = i * (f.get('job') === 'pdf' && f.get('size') === 's' ? .5 : ri) / 1e6, b = o * (f.get('job') === 'pdf' && f.get('size') === 's' ? 2.5 : ro) / 1e6, d = c * rc / 1e6, el = $('#receipt');
  el.innerHTML = `<div class="r"><span>${name}</span><span>${who}</span></div><div class="r"><span>reads ${words(i)} words</span><span>${money(a)}</span></div>${c ? `<div class="r"><span>rereads ${words(c * .75)} words</span><span>${money(d)}</span></div>` : ''}<div class="r"><span>writes ${words(o)} words</span><span>${money(b)}</span></div><div class="r sum"><span>Total</span><span>${money(a + b + d)}</span></div><em>${note}</em>`;
  el.classList.remove('print'); void el.offsetWidth; el.classList.add('print');
}
$('#till').addEventListener('input', ring); $('#till').addEventListener('submit', (e) => e.preventDefault()); ring();

// ---- sound: a pool, then the same pool from underneath, then the sea
let au; const depth = () => { const y = scrollY + innerHeight * .5; return !zones.edge ? 0 : y < zones.y1 ? 0 : y < zones.y2 ? (y - zones.y1) / (zones.y2 - zones.y1) : y < zones.edge ? 1 : y < zones.shore ? 2 : 3; };
function deepen() { if (!au) return; const d = depth(), t = au.c.currentTime, f = d <= 1 ? 2600 - 2050 * d : d === 2 ? 1500 : 620, v = d <= 1 ? .5 + .2 * d : d === 2 ? .34 : .8; au.f.frequency.setTargetAtTime(f, t, .5); au.g.gain.setTargetAtTime(v, t, .5); au.s.gain.setTargetAtTime(d === 2 ? .5 : d === 3 ? .28 : 0, t, .8); }
function plink(y) { if (!au || !au.on) return; const { c } = au, t = c.currentTime, o = c.createOscillator(), g = c.createGain(), f = y > zones.y2 ? 300 + 200 * Math.random() : 700 + 500 * Math.random(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.9, t + .07); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.13, t + .006); g.gain.exponentialRampToValueAtTime(.0006, t + .3); o.connect(g).connect(au.room); g.connect(au.m); o.start(t); o.stop(t + .35); }
$('#sound').addEventListener('click', async (e) => {
  if (!au) {
    const c = new (window.AudioContext || window.webkitAudioContext)(), m = c.createGain(), n = c.sampleRate; m.gain.value = 0; m.connect(c.destination);
    const loop = (len, fn) => { const b = c.createBuffer(2, n * len, n); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let a = 0; for (let i = 0; i < d.length; i++) { a = a * .985 + (Math.random() * 2 - 1) * .11; const x = i / n; d[i] = a * fn(x, k); } const q = n * .5 | 0; for (let i = 0; i < q; i++) { const w = i / q; d[i] = d[i] * w + d[d.length - q + i] * (1 - w); } } const s = c.createBufferSource(); s.buffer = b; s.loop = true; s.loopEnd = len - .5; s.start(); return s; };
    const lap = loop(17, (x, k) => .5 + .5 * Math.sin(x * 1.7 + k * 1.3) * Math.sin(x * .53 + 1 + k) + .25 * Math.sin(x * 4.1 + k * 2)), f = c.createBiquadFilter(), g = c.createGain(); f.type = 'lowpass'; lap.connect(f).connect(g).connect(m);
    const sea = loop(23, (x) => Math.pow(.5 + .5 * Math.sin(x * .82), 2.2) + .12), s = c.createGain(), sf = c.createBiquadFilter(); sf.type = 'lowpass'; sf.frequency.value = 1900; s.gain.value = 0; sea.connect(sf).connect(s).connect(m);
    const room = c.createConvolver(), ib = c.createBuffer(2, n * 2.2, n); for (let k = 0; k < 2; k++) { const d = ib.getChannelData(k); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2.6) * .5; } room.buffer = ib; room.connect(m); au = { c, m, f, g, s, room, on: false };
  }
  au.on = !au.on; if (au.on) await au.c.resume(); au.m.gain.setTargetAtTime(au.on ? .55 : 0, au.c.currentTime, .15); deepen(); e.target.textContent = au.on ? 'Sound on' : 'Sound off'; e.target.setAttribute('aria-pressed', au.on);
});
start();
