/*
 * Froggos Squish: shared parts for the two small games in this folder.
 * Daily seed, froggo sprites, squash drawing, sound, haptics, challenge links, sharing.
 * Art comes from /froggos/art/. No network calls beyond this site.
 */
export const INK = '#10243b', CREAM = '#fff1cd';
export const FIRST_DAY = '20261216';
export const $ = (s, r = document) => r.querySelector(s);
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const still = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

/* ---------- the day ---------- */
export function today() {
  const p = {};
  for (const x of new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date())) p[x.type] = x.value;
  return p.year + p.month + p.day;
}
export function dayLabel(d) {
  return new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric' }).format(new Date(Date.UTC(+d.slice(0, 4), +d.slice(4, 6) - 1, +d.slice(6, 8))));
}
export function seeded(text) {
  let h = 1779033703 ^ text.length;
  for (let i = 0; i < text.length; i++) { h = Math.imul(h ^ text.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function shuffle(a, rnd) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
/* n froggos, all wearing different hats (hats repeat every ten numbers). */
export function pickFroggos(n, rnd) {
  return shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], rnd).slice(0, n).map((hat) => String(Math.floor(rnd() * 10) * 10 + hat + 1).padStart(3, '0'));
}

/* ---------- Slow Rise: today's five ---------- */
export const FOAMS = {
  butter: { name: 'Butter foam', note: 'slow and even', sec: 2.7, at: (p) => p },
  mochi: { name: 'Mochi foam', note: 'quick, then lazy', sec: 3.5, at: (p) => 1 - Math.pow(1 - p, 2) },
  dumpling: { name: 'Dumpling foam', note: 'lazy, then quick', sec: 3, at: (p) => Math.pow(p, 1.8) },
  marshmallow: { name: 'Marshmallow foam', note: 'comes up in breaths', sec: 3.7, at: (p) => p - 0.85 * Math.sin(p * 6 * Math.PI) / (6 * Math.PI) },
  cloud: { name: 'Cloud foam', note: 'soft at both ends', sec: 3.3, at: (p) => p * p * (3 - 2 * p) }
};
export const FLAT = 0.3;
export function slowRiseDay(day) {
  const rnd = seeded('slow-rise ' + day), ids = pickFroggos(5, rnd), foams = shuffle(Object.keys(FOAMS), rnd);
  return ids.map((id, i) => ({ id, foam: foams[i], sec: FOAMS[foams[i]].sec * lerp(0.88, 1.12, rnd()), line: lerp(0.52, 0.92, rnd()) }));
}
export const riseAt = (f, t) => FLAT + (1 - FLAT) * FOAMS[f.foam].at(clamp(t / f.sec, 0, 1));
export const riseScore = (h, line) => { const e = Math.abs(h - line); return e <= 0.011 ? 20 : clamp(Math.round(20 - (e - 0.011) * 105), 0, 19); };

/* ---------- Puff Tray: today's twenty-five puffs ---------- */
export function puffTrayDay(day) {
  const rnd = seeded('puff-tray ' + day), ids = pickFroggos(9, rnd), free = Array(9).fill(0), puffs = [];
  let t = 0.9, last = -1;
  for (let i = 0; i < 25; i++) {
    const k = i / 24, sec = lerp(2.3, 1.4, k) * lerp(0.92, 1.1, rnd());
    const open = free.map((f, c) => (f <= t && c !== last ? c : -1)).filter((c) => c >= 0);
    const cell = open[Math.floor(rnd() * open.length)];
    puffs.push({ at: t, cell, sec }); free[cell] = t + sec + 0.9; last = cell;
    t += lerp(1.35, 0.72, k) * lerp(0.8, 1.2, rnd());
  }
  return { ids, puffs };
}
export const PUFF_GRACE = 0.35;
export const puffScore = (p) => (p < 0.45 ? 1 : p < 0.7 ? 2 : p < 0.86 ? 3 : 4);

/* Five rows of twenty, same marks for both games. */
export const mark = (n) => (n >= 19 ? '🐸' : n >= 14 ? '🟢' : n >= 8 ? '🟡' : n > 0 ? '🟠' : '⚪');

/* ---------- storage ---------- */
export const store = {
  get(k, d) { try { const v = localStorage.getItem('pc-squish:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('pc-squish:' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
};
/* One small record per game: the day, the best score and how many tries it took. */
export function dayRecord(game, day) {
  const r = store.get(game + ':' + day, null);
  return r && Number.isFinite(r.best) && Number.isFinite(r.tries) ? r : { best: -1, tries: 0 };
}
export function saveRound(game, day, score) {
  const r = dayRecord(game, day); r.tries++; r.best = Math.max(r.best, score); store.set(game + ':' + day, r); return r;
}

/* ---------- challenge links: everything travels after the #, so it never reaches a server ---------- */
export function cleanName(s) {
  const t = String(s == null ? '' : s).normalize('NFC').replace(/[^\p{L}\p{M}\p{N} .'’-]/gu, '').replace(/\s+/g, ' ').trim();
  return Array.from(t).slice(0, 16).join('').trim();
}
export function readChallenge() {
  const q = new URLSearchParams(location.hash.slice(1, 260));
  const b = q.get('b') || '', d = q.get('d') || '';
  if (!/^\d{1,3}$/.test(b) || +b > 100 || !/^\d{8}$/.test(d) || d < FIRST_DAY || d > today()) return null;
  const real = new Date(Date.UTC(+d.slice(0, 4), +d.slice(4, 6) - 1, +d.slice(6, 8))).toISOString().slice(0, 10).replace(/-/g, '');
  if (real !== d) return null;
  const raw = q.get('n') || '', name = cleanName(raw);
  return { best: +b, day: d, name: name === raw ? name : '' }; // anything we did not write ourselves is dropped
}
export function challengeUrl(day, score, name) {
  const n = cleanName(name);
  return location.origin + location.pathname + '#b=' + score + '&d=' + day + (n ? '&n=' + encodeURIComponent(n).replace(/'/g, '%27') : '');
}

/* ---------- sound and touch ---------- */
export const sound = (() => {
  let ac = null, out = null, buf = null, hum = null, on = store.get('sound', true) !== false;
  function ready() {
    if (!on) return false;
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
      ac = new AC(); out = ac.createGain(); out.gain.value = 0.75; out.connect(ac.createDynamicsCompressor()).connect(ac.destination);
      buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = buf.getChannelData(0); let l = 0;
      for (let i = 0; i < d.length; i++) { l = l * 0.82 + (Math.random() * 2 - 1) * 0.18; d[i] = l * 2.6; }
    }
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    return true;
  }
  function tone(type, f0, f1, dur, vol, when = 0) {
    const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur * 0.85);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(out); o.start(t); o.stop(t + dur + 0.03);
  }
  function hiss(dur, vol, f0, f1, when = 0, Q = 1.2) {
    const t = ac.currentTime + when, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = buf; s.loop = true; f.type = 'bandpass'; f.Q.value = Q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(out); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.03);
  }
  const pitch = (h) => 190 * Math.pow(2, clamp((h - FLAT) / (1 - FLAT), 0, 1.1) * 1.6);
  const voices = {
    squish() { hiss(0.2, 0.75, 1500, 260); hiss(0.09, 0.4, 3200, 900, 0.03, 4); tone('sine', 210, 70, 0.2, 0.5); },
    soft() { hiss(0.12, 0.35, 900, 300); tone('sine', 150, 90, 0.1, 0.25); },
    catch() { tone('sine', 520, 260, 0.13, 0.42); hiss(0.07, 0.35, 2400, 800); },
    line(h) { tone('triangle', pitch(h), pitch(h), 0.5, 0.2); tone('sine', pitch(h) * 2, pitch(h) * 2, 0.35, 0.06); },
    full(i = 0) { const f = 660 * Math.pow(2, [0, 2, 4, 7, 9, 12, 14, 16, 19][i % 9] / 12); tone('sine', f, f, 0.3, 0.1); },
    points(n = 1) { [0, 4, 7, 12].slice(0, n).forEach((s, i) => { const f = 392 * Math.pow(2, s / 12); tone('sine', f, f, 0.22, 0.2, 0.03 + i * 0.05); }); },
    pfft() { hiss(0.42, 0.4, 900, 240, 0, 2.5); tone('sawtooth', 130, 62, 0.34, 0.06); },
    end() { [0, 4, 7, 12, 16].forEach((s, i) => { const f = 330 * Math.pow(2, s / 12); tone('sine', f, f, 0.6, 0.17, i * 0.09); }); }
  };
  return {
    play(v, n) { try { if (ready()) voices[v](n); } catch (e) { /* sound is a nicety */ } },
    /* The foam's rising hum: its pitch is its height, so the line can be caught by ear. */
    rise(h) {
      try {
        if (!ready()) return;
        if (!hum) {
          const o = ac.createOscillator(), g = ac.createGain(), s = ac.createBufferSource(), f = ac.createBiquadFilter(), n = ac.createGain();
          o.type = 'triangle'; g.gain.value = 0.0001; g.gain.setTargetAtTime(0.085, ac.currentTime, 0.05);
          s.buffer = buf; s.loop = true; f.type = 'bandpass'; f.Q.value = 0.8; n.gain.value = 0.9;
          o.connect(g); s.connect(f).connect(n).connect(g); g.connect(out); o.start(); s.start(); hum = { o, g, s, f };
        }
        hum.o.frequency.setTargetAtTime(pitch(h), ac.currentTime, 0.012); hum.f.frequency.setTargetAtTime(500 + 2600 * h, ac.currentTime, 0.03);
      } catch (e) { /* */ }
    },
    hush() { if (!hum) return; const { o, g, s } = hum; hum = null; try { g.gain.setTargetAtTime(0.0001, ac.currentTime, 0.02); o.stop(ac.currentTime + 0.15); s.stop(ac.currentTime + 0.15); } catch (e) { /* */ } },
    get on() { return on; },
    set on(v) { on = !!v; store.set('sound', on); if (!on) this.hush(); }
  };
})();
export function buzz(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* */ } }
export function soundButton(b) {
  const show = () => { b.setAttribute('aria-pressed', String(sound.on)); b.querySelector('.waves').style.display = sound.on ? '' : 'none'; b.querySelector('.mute').style.display = sound.on ? 'none' : ''; };
  b.addEventListener('click', () => { sound.on = !sound.on; show(); sound.play('soft'); }); show();
}
document.addEventListener('visibilitychange', () => { if (document.hidden) sound.hush(); });

/* ---------- springs ---------- */
export class Spring {
  constructor(x = 0, k = 190, c = 11) { this.x = x; this.to = x; this.v = 0; this.k = k; this.c = c; }
  step(dt) {
    const c = still ? 2 * Math.sqrt(this.k) : this.c;
    for (let n = Math.max(1, Math.ceil(dt / 0.005)), i = 0, h = dt / n; i < n; i++) { this.v += ((this.to - this.x) * this.k - this.v * c) * h; this.x += this.v * h; }
    return this.x;
  }
}

/* ---------- froggo sprites: the head and hat lifted out of the portrait, awake and eyes shut ---------- */
const cache = new Map();
export function froggo(id, px = 460) {
  const key = id + ':' + px; if (!cache.has(key)) cache.set(key, make(id, px)); return cache.get(key);
}
async function make(id, px) {
  if (!/^\d{3}$/.test(id)) throw new Error('bad froggo');
  const res = await fetch('/froggos/art/' + id + '.svg'); if (!res.ok) throw new Error('art ' + res.status);
  const txt = await res.text(), head = txt.slice(txt.search(/<g transform="rotate\(-?[\d.]+ 200 210\)">/), txt.lastIndexOf('</g></svg>'));
  const skin = (head.match(/fill="(#[0-9a-f]{6})"/i) || [])[1] || '#8ece43';
  const lids = [122, 279].map((x) => `<ellipse cx="${x}" cy="165" rx="44" ry="44" fill="${skin}" stroke-width="6"/><path d="M${x - 25} 163q25 25 50 0" fill="none" stroke-width="7"/>`).join('');
  const cheek = head.search(/<ellipse[^>]*rx="21" ry="10"/);
  const shut = cheek > 0 ? head.slice(0, cheek) + lids + head.slice(cheek) : head;
  const [a, b] = await Promise.all([raster(head, px), raster(shut, px)]);
  return { id, skin, open: a.canvas, shut: b.canvas, aspect: a.canvas.width / a.canvas.height };
}
async function raster(inner, px) {
  const h = Math.round(px * 360 / 384);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${h}" viewBox="8 -10 384 360"><g stroke="${INK}" stroke-linejoin="round" stroke-linecap="round">${inner}</g></svg>`;
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  try {
    const img = new Image(); await new Promise((ok, no) => { img.onload = ok; img.onerror = no; img.src = url; });
    const c = document.createElement('canvas'); c.width = px; c.height = h; const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(img, 0, 0, px, h);
    // Soft toy light: a bloom up top, a cool shade underneath. Soft light leaves the ink lines dark; the second draw trims it back to the shape.
    x.globalCompositeOperation = 'soft-light';
    let g = x.createRadialGradient(px * 0.33, h * 0.4, 0, px * 0.33, h * 0.4, px * 0.42); g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, px, h);
    g = x.createLinearGradient(0, h * 0.6, 0, h); g.addColorStop(0, 'rgba(40,10,70,0)'); g.addColorStop(1, 'rgba(40,10,70,.6)'); x.fillStyle = g; x.fillRect(0, 0, px, h);
    x.globalCompositeOperation = 'destination-in'; x.drawImage(img, 0, 0, px, h);
    // Trim, so the top of the picture is the top of the hat.
    const d = x.getImageData(0, 0, px, h).data; let x0 = px, x1 = 0, y0 = h, y1 = 0;
    for (let j = 0; j < h; j++) for (let i = 0; i < px; i++) if (d[(j * px + i) * 4 + 3] > 40) { if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j; }
    const o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1; o.getContext('2d').drawImage(c, -x0, -y0); return { canvas: o };
  } finally { URL.revokeObjectURL(url); }
}

/* Draw a froggo standing on (cx, floor). s is its height, 1 at rest. What it loses in height it keeps in width, most of it near the floor. */
export function drawFroggo(x, f, cx, floor, height, s, o = {}) {
  const pic = (o.shut === undefined ? s < 0.62 : o.shut) ? f.shut : f.open, s1 = Math.max(0.12, s);
  const H = height * s1, W = height * f.aspect * (o.wide || 1), fat = (1 / Math.sqrt(s1) - 1) * 0.5, wob = o.wob || 0;
  if (o.shadow !== false) { x.fillStyle = 'rgba(16,36,59,.2)'; x.beginPath(); x.ellipse(cx, floor - 2, W * 0.46 * (1 + fat), Math.max(5, height * 0.055), 0, 0, 7); x.fill(); }
  const n = clamp(Math.round(H / 1.5), 16, 180), sh = pic.height / n, dh = H / n;
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n, w = W * (1 + fat * (0.45 + 0.75 * Math.sin(Math.PI * Math.min(1, 0.12 + u * 0.72))));
    const dx = wob * (1 - u) * W * 0.5 + wob * Math.sin(u * 5) * W * 0.08;
    x.drawImage(pic, 0, i * sh, pic.width, Math.min(sh + 1, pic.height - i * sh), cx - w / 2 + dx, floor - H + i * dh, w, dh + 0.8);
  }
}

/* A canvas that stays sharp and follows its box. */
export function fitCanvas(c, after) {
  const x = c.getContext('2d'), size = { w: 0, h: 0, x };
  const fit = () => {
    const r = c.getBoundingClientRect(), d = Math.min(2.5, window.devicePixelRatio || 1); if (!r.width || (r.width === size.w && r.height === size.h)) return false;
    size.w = r.width; size.h = r.height; c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); x.setTransform(d, 0, 0, d, 0, 0); return true;
  };
  fit(); new ResizeObserver(() => { if (fit() && after) after(); }).observe(c); return size;
}

/* ---------- the result card and sharing, the same for both games ---------- */
export function setupGame({ id, title, stage, start }) {
  const now = today(), asked = readChallenge(), day = { value: asked ? asked.day : now };
  const who = asked ? (asked.name || 'A friend') : '', intro = $('#intro'), result = $('#result'), dare = $('#dare');
  soundButton($('#sound'));
  window.addEventListener('hashchange', () => location.reload());
  if (asked) {
    dare.hidden = false;
    $('#dare-main').textContent = 'Beat ' + (asked.name ? asked.name + '’s ' : 'your friend’s ') + asked.best;
    $('#dare-note').textContent = asked.day === now ? 'You get the same froggos. Your turn.' : 'This one is from ' + dayLabel(asked.day) + '. You get the same froggos they did.';
    $('#rival-name').textContent = asked.name || 'Friend'; $('#rival-best').textContent = asked.best; $('#rival').hidden = false;
  }
  $('#day').textContent = dayLabel(day.value);
  const rec = dayRecord(id, day.value);
  if (rec.best >= 0) { $('#best').hidden = false; $('#best').textContent = 'Your best ' + (day.value === now ? 'today' : 'for ' + dayLabel(day.value)) + ' is ' + rec.best + '.'; }

  const go = () => {
    if (!asked && today() !== day.value) { location.reload(); return; } // a new day started while the page was open
    sound.play('soft'); intro.hidden = true; result.hidden = true; document.body.classList.add('playing'); window.scrollTo(0, 0); start();
  };
  $('#start').addEventListener('click', go); $('#again').addEventListener('click', go);
  $('#again').textContent = 'Play again';
  if (asked && asked.day !== now) { const a = $('#fresh'); a.hidden = false; a.href = location.pathname; a.addEventListener('click', (e) => { e.preventDefault(); history.replaceState(null, '', location.pathname); location.reload(); }); }

  const name = $('#name'), say = $('#say'), big = $('#share'), text = $('#text'), copy = $('#copy'), pair = $('#pair'), link = $('#link');
  name.value = cleanName(store.get('name', ''));
  let last = null;
  const url = () => challengeUrl(day.value, last.score, name.value);
  const words = () => `Froggos ${title}, ${dayLabel(day.value)}\n${last.rows.map(mark).join('')} ${last.score}/100` + (last.tries > 1 ? `, try ${last.tries}` : '');
  const fresh = () => { if (!last) return; text.href = 'sms:?&body=' + encodeURIComponent(words() + '\n' + url()); link.value = url(); };
  const useButtons = () => { big.hidden = true; pair.hidden = false; };
  if (!navigator.share) useButtons();
  name.addEventListener('input', () => { store.set('name', cleanName(name.value)); fresh(); });
  big.addEventListener('click', async () => {
    try { await navigator.share({ title: 'Froggos ' + title, text: words(), url: url() }); }
    catch (e) { if (e && e.name === 'AbortError') return; useButtons(); say.textContent = 'Sharing did not open here. These two will work.'; }
  });
  copy.addEventListener('click', async () => {
    fresh();
    try { await navigator.clipboard.writeText(url()); say.textContent = 'Link copied. Your score is in it.'; }
    catch (e) { link.hidden = false; link.focus(); link.select(); say.textContent = 'Copy the link from this box.'; }
  });

  return {
    day: day.value, asked,
    finish(rows, froggos) {
      const score = rows.reduce((a, b) => a + b, 0), r = saveRound(id, day.value, score);
      last = { score, rows, tries: r.tries };
      document.body.classList.remove('playing'); result.hidden = false; say.textContent = ''; link.hidden = true;
      $('#score').textContent = score; $('#row').textContent = rows.map(mark).join(' '); $('#row').setAttribute('aria-label', 'Five parts, out of 20 each: ' + rows.join(', '));
      let line = score >= 95 ? 'Softest hands in El Segundo.' : score >= 80 ? 'Lovely touch.' : score >= 60 ? 'Nice and squishy.' : score >= 35 ? 'Getting the feel of it.' : 'The froggos enjoyed it anyway.';
      if (asked) line = score > asked.best ? `You beat ${who === 'A friend' ? 'your friend' : who} by ${score - asked.best}.` : score === asked.best ? `A tie with ${who === 'A friend' ? 'your friend' : who}, ${score} each.` : `${who} is still ahead by ${asked.best - score}.`;
      $('#verdict').textContent = line;
      $('#tries').textContent = r.tries > 1 ? `Try ${r.tries}. Your best is ${r.best}.` : 'First try.';
      $('#result-title').focus({ preventScroll: true }); window.scrollTo(0, 0);
      fresh(); drawShelf($('#shelf'), froggos, rows); sound.play('end'); buzz([12, 50, 12, 50, 24]);
    }
  };
}
/* The result as a shelf: each froggo stands as tall as the points it earned. */
let shelf = null, shown = null;
export function drawShelf(c, froggos, rows) {
  shown = { froggos, rows }; if (!shelf) shelf = fitCanvas(c, () => paintShelf()); paintShelf();
}
function paintShelf() {
  const { w, h, x } = shelf, { froggos, rows } = shown, col = w / rows.length, top = h - 10; x.clearRect(0, 0, w, h);
  x.strokeStyle = INK; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(4, h - 6); x.lineTo(w - 4, h - 6); x.stroke();
  rows.forEach((p, i) => { const s = FLAT + (1 - FLAT) * p / 20, base = Math.min(h - 18, col * 0.82 / froggos[i].aspect); drawFroggo(x, froggos[i], col * (i + 0.5), top, base, s, { wide: s < 0.6 ? 0.82 : 1, shadow: false }); });
}
