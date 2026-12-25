/* ---- the short: four names, four rooms, then yours ---- */
const FPS = 30, SC = [[0, 'olivia', 6.4], [1, 'noah', 5], [2, 'mateo', 5.4], [3, 'mom & dad', 8.4], [5, '', 8.4]], OPEN = 3.2 * B, ends = [], SH = [];
let tt = OPEN; for (const [a, , beats] of SC) { ACTS[a].from = tt; tt += beats * B; ACTS[a].to = tt; ends.push(tt); } ACTS[4].from = ACTS[4].to = 999;
const DUR = tt, N = Math.ceil(DUR * FPS), n1 = (t, a, o) => SH.push({ t, a, k: 'n', ...o });
SH.push({ t: .15, a: 0, k: 'bed' }); [[.35, 62, -.3], [.35 + B, 69, .3], [.35 + 2 * B, 74, 0]].forEach(([t, m, pan]) => n1(t, 0, { v: 'cricket', m, vel: .42, pan }));
SC.forEach(([a, name, beats]) => {
  const A = ACTS[a], voice = A.room.voice, at = (b) => A.from + b * B; SH.push({ t: at(0), a, k: 'room', name }, { t: at(0), a, k: 'swell' });
  const chord = a === 5 ? [48, 55, 60, 64, 67, 72] : A.room.chords[A.ch[0]]; chord.forEach((m, j) => n1(at(j * (a === 3 ? .3 : .12)), a, { v: voice, m, vel: A.vel * .7, pan: (j / (chord.length - 1) - .5) * 1.1, soft: 1 }));
  if (a === 3) A.room.chords[A.ch[1]].forEach((m, j, c) => n1(at(4.6 + j * .3), a, { v: voice, m, vel: A.vel * .6, pan: (j / (c.length - 1) - .5) * 1.1, soft: 1 }));
  const cast = name ? singers(name) : [], letters = cast.reduce((n, T) => n + T.notes.length, 0), sing = (T, p, first, up, light) => T.notes.forEach((q, i) => n1(at(first + q.at), a, { v: voice, m: A.root + up + PENT[q.d], vel: A.vel * (q.v ? 1.1 : .94) * (up > 0 ? .85 : 1), pan: cast.length > 1 ? (p ? .4 : -.4) : (i / Math.max(1, T.notes.length - 1) - .5) * .8, i: light ? q.k : -1, u: q.k / Math.max(1, letters - 1), desk: null, d: q.d, p }));
  if (cast.length === 1) sing(cast[0], 0, .8, 0, 1); else if (cast.length) { sing(cast[0], 0, .8, 12, 1); sing(cast[1], 1, 3, 0, 1); sing(cast[0], 0, 5.3, 12, 0); sing(cast[1], 1, 5.3, 0, 0); }
  if (a === 5) [[1, 72], [1.5, 76], [2, 79], [3, 84], [3.5, 79], [4.5, 76], [5.5, 72]].forEach(([b, m]) => n1(at(b), a, { v: b > 4 ? 'bell' : 'sunbreak', m, vel: b > 4 ? .34 : .5, pan: (m - 78) / 20, soft: 1 }));
});
SH.sort((x, y) => x.t - y.t);
/* where everyone floats, and the night turning into morning */
const mid = (i, p) => mix(ACTS[SC[i][0]].from, ACTS[SC[i][0]].to, p), S0 = (t, x, y, h, yaw, lean = 0) => [t, x, y, h, yaw, .05, lean];

function stage() {
  W = 540; H = 960; DPR = 2; gpu.resize(W, H); fxCanvas.width = W * 2; fxCanvas.height = H * 2; fx.setTransform(2, 0, 0, 2, 0, 0); U = Math.min(H, W * 1.5) / 1080; unit = Math.min(W, H) * .92 / 3.2;
  KEYS = [S0(0, .5, .29, 360, .3), S0(2.95, .5, .29, 360, .1), S0(mid(0, .27), .3, .62, 330, .5, -.05), S0(mid(0, .85), .36, .64, 330, .3), S0(mid(1, .25), .66, .65, 330, -.4, .04), S0(mid(1, .8), .7, .64, 330, -.5), S0(mid(2, .3), .36, .62, 330, .4, -.04), S0(mid(2, .8), .34, .6, 330, .3), S0(mid(3, .2), .29, .35, 300, .2), S0(DUR + 9, .29, .35, 300, .2)].map((k) => [...k, .5]);
  const L = (t, x, y, h, yaw) => [t, x, y, h, yaw, .06, 0, .5]; PAIR = [L(0, .3, .36, 310, .26), L(mid(3, .9), .29, .36, 310, .1), L(mid(4, .22), .3, .27, 330, .28), L(DUR + 9, .3, .27, 330, .12)];
  NIGHT.splice(0, 99, [-9, 38, 52, 90, .62], [OPEN, 60, 86, 120, .6], [mid(1, .4), 112, 128, 172, .58], [mid(2, .5), 176, 122, 100, .54], [mid(3, .5), 226, 204, 174, .46], [mid(4, .4), 255, 238, 222, .36], [DUR + 9, 255, 242, 228, .34]);
}
const words = (el, text) => { for (const line of text.split('|')) { const d = document.createElement('div'); for (const w of line.split(' ')) { const s = document.createElement('span'); s.textContent = w + ' '; d.append(s); } el.append(d); } return [...el.querySelectorAll('span')]; };
const ask = words($('ask'), 'what does|your name|sound like?'), yours = words($('yours'), 'and yours?'), rise = (els, t, from, gap, out) => els.forEach((s, i) => { const p = sm((t - from - i * gap) / .55), q = out ? 1 - sm((t - out) / .4) : 1; s.style.opacity = (p * q).toFixed(3); s.style.transform = `translateY(${((1 - p) * .32).toFixed(3)}em)`; });
const born = new WeakMap(); FLOAT[1].n = FRIENDS.thanks; night.say = 'thanks'; stage();
window.__short = { N, DUR, FPS, ends, begin(lev) { window.__lev = lev; mode = 'film'; document.body.dataset.mode = 'film'; score = SH; sp = 0; act = -1; zero = 0; pair = 0; duo = false; world = 0; spellBox.replaceChildren(); last = 0; },
  step(n) {
    const t = n / FPS; window.__vt = t; frame(1000 + t * 1000); const m5 = ACTS[5].from; rise(ask, t, .15, .16, OPEN - .25); rise(yours, t, m5 + .95, .22); const w = sm((t - m5 - 2.4) / .7), W2 = $('where'); W2.style.opacity = w.toFixed(3); W2.style.transform = `translateY(${((1 - w) * 14).toFixed(1)}px)`; $('shut').style.opacity = Math.max(sm((t - DUR + .4) / .4), 1 - sm(t / .3)).toFixed(3);
    for (const a of document.getAnimations()) { if (!born.has(a)) { born.set(a, t); a.pause(); } const ms = (t - born.get(a)) * 1000, full = a.effect.getComputedTiming().endTime; if (ms >= full) a.finish(); else a.currentTime = ms; }
    for (const e of [...spellBox.children]) if (e.classList.contains('gone')) { e.dataset.t ??= t; if (t - e.dataset.t > 1.45) e.remove(); }
    return t;
  },
  async sound() {
    window.__vt = null; const sr = 48000, off = new OfflineAudioContext(2, Math.ceil((DUR + .05) * sr), sr), go = off.resume.bind(off); off.resume = () => Promise.resolve(); Object.defineProperty(off, 'state', { get: () => 'running' });
    window.AudioContext = window.webkitAudioContext = function () { return off; }; sound(); const q = 128 / sr, G = new Map(); for (const e of SH) { const k = Math.max(1, Math.round(e.t / q)); G.has(k) ? G.get(k).push(e) : G.set(k, [e]); }
    for (const [k, es] of G) off.suspend(k * q).then(() => { for (const e of es) { if (e.k === 'n') audio.play(e.v, e.m, { pan: e.pan, vel: e.vel, bright: .7 }); else if (e.k === 'bed') { audio.startAmbient('crickets'); hold(50); } else if (e.k === 'room') { hold([50, 55, 55, 48, 48, 53][e.a]); if (ACTS[e.a].id === 'campfire') audio.startAmbient('campfire'); else audio.stopAmbient(); } } go(); });
    const buf = await OfflineAudioContext.prototype.startRendering.call(off), l = buf.getChannelData(0), r = buf.getChannelData(1), o = new Int16Array(l.length * 2); let pk = 0; for (let i = 0; i < l.length; i++) { pk = Math.max(pk, Math.abs(l[i]), Math.abs(r[i])); o[2 * i] = Math.max(-1, Math.min(1, l[i])) * 32767; o[2 * i + 1] = Math.max(-1, Math.min(1, r[i])) * 32767; } window.__pcm = new Uint8Array(o.buffer); return { peak: pk, bytes: window.__pcm.length };
  } };
window.__part = (a, n) => { let s = ''; const u = window.__pcm.subarray(a, a + n); for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
