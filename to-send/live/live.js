/* ===================== weightless, for someone =====================
   The letters of a name become a tune. Six rooms play it, one after another, and spell it in light. */
const $ = (id) => document.getElementById(id), B = 60 / 66;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); }, mix = (a, b, p) => a + (b - a) * p;
const SAY = { night: 'good night', christmas: 'merry christmas', birthday: 'happy birthday', thanks: 'thank you', thinking: 'thinking of you', hello: 'hello' };
const NAME_MAX = 24;
const cleanName = (raw) => [...String(raw ?? '').normalize('NFKC').replace(/[^\p{L}\p{M}\p{N} .'’&+-]/gu, '').replace(/(\p{M}{2})\p{M}+/gu, '$1').replace(/\s+/g, ' ').trimStart()].slice(0, NAME_MAX).join('').toLowerCase();

/* ---- letters to notes: five-note scale, vowels on the steady notes and held longer ---- */
const PENT = [0, 2, 4, 7, 9, 12, 14, 16, 19], VOWEL = { a: 4, e: 2, i: 5, o: 3, u: 1, y: 6 }, CONS = 'bcdfghjklmnpqrstvwxz', CDEG = [3, 5, 1, 6, 4, 2, 7, 3, 5, 0, 6, 4, 1, 5, 3, 7, 2, 6, 4, 8];
const QUIET = /[ .'’&+-]/, SINGS = /[\p{L}\p{N}]/u;
/* "mom & dad", "jo + sam", "mom and dad": up to four names each get a tune. Any more than that and the line is one tune */
const castOf = (name) => { const each = name.split(/\s*[&+]\s*|\s+and\s+/).filter((s) => /[\p{L}\p{N}]/u.test(s)); return each.length > 1 && each.length < 5 ? each : [name]; };
/* every character of the line, and whose it is. -1 is nobody's: the "&" between them */
function lineOf(name) {
  if (castOf(name).length < 2) return [...name].map((ch) => ({ ch, who: 0 }));
  let who = -1; return name.split(/(\s*[&+]\s*|\s+and\s+)/).flatMap((bit, i) => { const join = i % 2 === 1; if (!join && SINGS.test(bit)) who++; return [...bit].map((ch) => ({ ch, who: join ? -1 : who })); });
}
/* one tune for each name. k is the letter's place in the whole line, so its note knows which letter to light */
function singers(name) {
  const cast = []; let k = 0;
  for (const { ch, who } of lineOf(name)) {
    if (who < 0) continue; const T = cast[who] ??= { notes: [], len: 0 };
    if (QUIET.test(ch)) { T.len += .5; continue; }
    if (/\p{M}/u.test(ch)) continue;
    const b = ch.normalize('NFD')[0].toLowerCase(), v = b in VOWEL;
    T.notes.push({ ch, at: T.len, v, d: v ? VOWEL[b] : CONS.includes(b) ? CDEG[CONS.indexOf(b)] : ch.codePointAt(0) % 8, k: k++ }); T.len += v ? 1 : .5;
  }
  if (!cast.length) cast.push({ notes: [], len: 0 }); for (const T of cast) T.len = Math.max(T.len, .5); return cast;
}

/* ---- the night: keys step down D, G, C ---- */
const PLAN = [['crickets', 8, 62, .47, [0, 2]], ['bells', 8, 62, .79, [0, 3]], ['campfire', 8, 55, .46, [0, 1]], ['bowls', 8, 60, .6, [0, 1]], ['office-noun', 12, 60, .45, [0, 1, 3]], ['sunbreak', 12, 60, .5, [0, 2, -1]]];
const INTRO = 4.2; let at0 = INTRO;
const ACTS = PLAN.map(([id, beats, root, vel, ch]) => { const room = ROOMS.find((r) => r.id === id), a = { id, room, idx: ROOMS.indexOf(room), root, vel, ch, beats, from: at0, to: at0 + beats * B }; at0 = a.to; return a; });
const LAST = ACTS[5], CARD = LAST.from + 9.6 * B, END = LAST.to;
const DESK = ['press', 'kitchen', 'rail', 'bell', 'sunbreak'], DESK_VOICE = [null, 'kitchen']; // at the desk the first name types and the second makes the coffee
const OCTAVE = [12, 0, -12, 12];
/* when name p of P sings in room a: [its first beat, how many beats it has]. Alone, it sings in every room. Two names take a room each,
   answer each other at the campfire, chase each other over the bowls, share the desk, and sing together at sunrise */
function turn(a, p, P) {
  if (P === 1) return [1, a === 4 ? 4.6 : a === 5 ? 6.4 : 6];
  if (a < Math.min(P, 4)) return a === p ? [1, 6] : null;
  return a === 2 ? [1 + p * 3.25, 3] : a === 3 ? [1 + p, 5] : a === 4 ? [1 + p * .25, 4.4] : [1, 6.4];
}
function compose(name) {
  const cast = singers(name), P = cast.length, letters = cast.reduce((n, T) => n + T.notes.length, 0), S = [], add = (a, beat, o) => S.push({ t: ACTS[a].from + beat * B, a, ...o });
  S.push({ t: .5, a: 0, k: 'bed' }, { t: 1.3, a: 0, k: 'n', v: 'cricket', m: 62, vel: .3, pan: -.3 }, { t: 2.5, a: 0, k: 'n', v: 'cricket', m: 69, vel: .32, pan: .3 });
  ACTS.forEach((A, a) => {
    const voice = A.room.voice; add(a, 0, { k: 'room' });
    A.ch.forEach((c, i) => { const chord = c < 0 ? [48, 55, 60, 64, 67, 72] : A.room.chords[c]; add(a, i * 4, { k: 'swell' }); chord.forEach((m, j) => add(a, i * 4 + j * (a === 3 ? .3 : .13), { k: 'n', v: voice, m, vel: A.vel * .72, pan: (j / (chord.length - 1) - .5) * 1.1, soft: 1 })); });
    cast.forEach((T, p) => {
      const go = turn(a, p, P); if (!go) return;
      const [first, room] = go, n = T.notes.length, len = a === 4 ? n * .5 : T.len, f = Math.min(1.25, room / len), twice = a < 4 && room > 4 && len * 2 + .5 <= room, up = P > 1 ? OCTAVE[p] : 0, loud = (up > 0 ? .8 : 1) * (P > 1 && a > P ? .88 : 1), side = p % 2 ? .4 : -.4;
      for (let r = 0; r < (twice ? 2 : 1); r++) T.notes.forEach((q, i) => add(a, first + (a === 4 ? i * .5 * Math.min(1, f) : (q.at + r * (len + .5)) * (twice ? 1 : f)), { k: 'n', v: a === 4 ? DESK_VOICE[p % 2] ?? voice : voice, m: A.root + up + PENT[q.d], vel: A.vel * (q.v ? 1.08 : .92) * loud, pan: n > 1 ? (i / (n - 1) - .5) * (P > 1 ? .3 : .9) + (P > 1 ? side : 0) : P > 1 ? side : 0, i: r ? -1 : q.k, u: letters > 1 ? q.k / (letters - 1) : .5, desk: a === 4 ? p % 2 : null, d: q.d, p }));
    });
    if (a === 4) [[1.4 + Math.min(4.6, Math.max(...cast.map((T) => T.notes.length)) * .5), 3, 84, .26], [7, 1, 69, .5], [8, 2, 43, .6], [9, 4, 79, .44], [10, 0, 76, .34], [10.5, 0, 72, .34]].forEach(([b, i, m, vel]) => add(a, b, { k: 'n', v: DESK[i], m, vel, pan: (i - 2) * .3, desk: i }));
    if (a === 5) { const end = [72, 76, 79][(cast[0].notes.at(-1)?.d ?? 0) % 3]; [[8.6, 'sunbreak', end, .46], [9.6, 'bell', 79, .3], [10.4, 'bell', 84, .28]].forEach(([b, v, m, vel]) => add(a, b, { k: 'n', v, m, vel, pan: 0, soft: 1 })); }
  });
  return S.sort((x, y) => x.t - y.t);
}

/* ---- layers ---- */
const spellBox = $('spells'), FLOAT = [[OFFICE_NOUN_CC0, ''], [FRIENDS.night, '2']].map(([n, id]) => ({ n, cv: $('noun' + id), glow: $('glow' + id), c: $('noun' + id).getContext('2d'), nod: 0 }));
let duo = false, pair = 0, U = 1, unit = 1, quality = 1;
gpu.resize = function (w, h) { const k = quality * (w * h > 900000 ? .62 : 1); this.canvas.width = Math.max(1, Math.round(w * k)); this.canvas.height = Math.max(1, Math.round(h * k)); if (this.gl) this.gl.viewport(0, 0, this.canvas.width, this.canvas.height); };
const G = gpu.ok ? { g: gpu.gl.getUniformLocation(gpu.gl.getParameter(gpu.gl.CURRENT_PROGRAM), 'uGrade'), o: gpu.gl.getUniformLocation(gpu.gl.getParameter(gpu.gl.CURRENT_PROGRAM), 'uOver') } : null;
if (!gpu.ok) document.documentElement.classList.add('plain');
const NIGHT = [[-9, 40, 56, 92, .6], [0, 36, 50, 88, .62], [ACTS[0].from + 4, 72, 100, 134, .6], [ACTS[1].from + 4, 106, 124, 168, .58], [ACTS[2].from + 4, 170, 120, 102, .54], [ACTS[3].from + 4, 222, 200, 172, .46], [ACTS[4].from + 5, 248, 238, 226, .42], [LAST.from + 5, 252, 236, 218, .4], [CARD + 2, 255, 238, 222, .36], [CARD + 9, 255, 240, 226, .34]];
const along = (K, t) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], p = sm((t - a[0]) / (b[0] - a[0])); return a.map((v, k) => mix(v, b[k], p)); };
let KEYS = [], PAIR = []; // where he floats alone, and where he floats with company: his friend mirrors him across the last number
function layout() {
  W = innerWidth; H = innerHeight; DPR = Math.min(devicePixelRatio || 1, 2); gpu.resize(W, H); fxCanvas.width = W * DPR; fxCanvas.height = H * DPR; fx.setTransform(DPR, 0, 0, DPR, 0, 0);
  U = Math.min(H, W * 1.5) / 1080; unit = Math.min(W, H) * .92 / 3.2; const tall = H > W, flat = !tall && H < 520, cx = flat ? .13 : .5, low = !tall && H < 660, up = tall ? .255 : flat ? .46 : low ? .18 : .205, big = tall ? Math.min(330, .215 * H / U) : flat ? 330 : low ? 225 : 270, at = (a, p) => mix(ACTS[a].from, ACTS[a].to, p);
  const dk = Math.min(1.34 * unit / U, 420), dy = (H / 2 + .09 * unit - dk * U / 2) / H;
  KEYS = [[-9, cx, up, big, .22, .06, 0], [2.6, cx, up, big, .22, .06, 0], [4.5, tall ? .2 : .24, .46, 245, .6, .08, -.08], [5.9, .2, .68, 235, .72, .08, -.05], [at(0, .6), .34, .68, 255, .32, .02, -.03], [at(1, .15), .5, .735, 255, 0, -.05, .02], [at(1, .8), .62, .735, 260, -.26, -.06, .03], [at(2, .3), .75, .67, 270, -.52, 0, .04], [at(2, .85), .66, .56, 275, -.4, .07, 0], [at(3, .25), .5, tall ? .35 : .27, 280, -.08, .14, 0], [at(3, .85), .5, tall ? .35 : .27, 284, .14, .14, 0], [at(4, .12), .5, dy, dk, .2, .05, 0], [at(4, .5), .5, dy, dk, -.2, .05, 0], [at(4, .88), .5, dy, dk, .1, .04, 0], [at(5, .3), cx, up, big, .28, .03, 0], [CARD, cx, up, big * .98, -.16, .05, 0], [CARD + 9, cx, up, big, .14, .05, 0]].map((k) => [...k, .5]);
  const off = (h) => Math.min(flat ? .052 : .34, .47 * h * U / W), both = big * (tall ? .88 : .92), c2 = flat ? .15 : .5, top = c2 - off(both), bowl = [.5 - off(258), tall ? .35 : .27, 258], dk2 = dk * .88, desk = [.5 - off(dk2), dy + (dk - dk2) * U / 2 / H, dk2];
  PAIR = [[-9, top, up, both, .26, .06, 0, c2], [2.6, top, up, both, .26, .06, 0, c2], [4.5, tall ? .2 : .26, .46, 232, .5, .08, -.06, .5], [5.9, .2, .68, 226, .6, .08, -.05, .5], [at(0, .6), .22, .69, 236, .36, .03, -.03, .5], [at(1, .15), .21, .72, 238, .3, -.03, .02, .5], [at(1, .8), .2, .71, 242, .42, -.04, -.02, .5], [at(2, .3), .21, .67, 252, .5, 0, -.04, .5], [at(2, .85), .25, .57, 252, .36, .06, 0, .5], [at(3, .25), ...bowl, .2, .14, 0, .5], [at(3, .85), ...bowl, -.06, .14, 0, .5], [at(4, .12), ...desk, .2, .05, 0, .5], [at(4, .5), ...desk, -.1, .05, 0, .5], [at(4, .88), ...desk, .16, .04, 0, .5], [at(5, .3), top, up, both, .3, .03, 0, c2], [CARD, top, up, both, .1, .05, 0, c2], [CARD + 9, top, up, both, .24, .05, 0, c2]];
}

/* ---- spelling the name ---- */
const FACE = '300 100px Jost, Futura, "Century Gothic", "Avenir Next", system-ui, sans-serif', meter = document.createElement('canvas').getContext('2d');
const across = () => Math.min(W * (W > H && H < 520 ? .7 : .84), 1000);
const sizeFor = (name, wide, most) => { meter.font = FACE; return Math.min(most, wide / Math.max(.3, meter.measureText(name).width / 100)); };
const JOINS = /[\u0590-\u08ff\u0900-\u0dff\u0e00-\u0fff\u1000-\u109f\u1780-\u17ff]/;
let spans = [], line = null, night = { name: '', from: '', say: 'night' };
function spell(a) {
  const old = line; if (old) { old.classList.add('gone'); setTimeout(() => old.remove(), 1500); } const id = ACTS[a].id, el = document.createElement('div'); el.className = 'spell ' + id + (duo ? ' duo' : ''); el.setAttribute('aria-hidden', 'true');
  const size = sizeFor(night.name, across(), Math.min(W * .27, H * .19, 168)); el.style.fontSize = size + 'px'; spans = []; const whole = JOINS.test(night.name), chars = whole ? [{ ch: night.name, who: 0 }] : lineOf(night.name), n = chars.filter(({ ch }) => ch !== ' ').length; let k = 0;
  for (const { ch: c, who } of chars) { if (/\p{M}/u.test(c) && spans.length) { spans[spans.length - 1].textContent += c; continue; } const s = document.createElement('span'); s.textContent = c === ' ' ? ' ' : c; if (who < 0 || QUIET.test(c)) s.className = 'on quiet'; else { const u = n > 1 ? k / (n - 1) - .5 : 0; s.style.setProperty('--u', u.toFixed(3)); s.style.setProperty('--w', Math.sin(k * 1.25).toFixed(3)); s.style.setProperty('--c', (1 - 4 * u * u).toFixed(3)); spans.push(s); k++; } el.append(s); }
  spellBox.append(el); line = el;
}

/* ---- playing ---- */
let mode = 'card', score = [], sp = 0, act = -1, zero = 0, world = 0, last = 0, slow = 0, seen = 0, limiter = null; const hit = [0, 0, 0, 0, 0]; window.__hit = hit;
const bow = (p, v) => { for (const i of p == null ? [0, 1] : [p % 2]) FLOAT[i].nod = Math.max(FLOAT[i].nod, v); }; // each nods when it's their name
state.inRoom = true; state.autoConduct = false; state.openPlay = true; state.roomIdx = ACTS[0].idx; for (const [k, c] of [['curColA', 'cA'], ['curColB', 'cB'], ['curColC', 'cC']]) state[k] = [...ACTS[0].room[c]];
let wall = false, stuck = 0, heard = -1;
const clock = () => audio.ctx && !wall ? audio.ctx.currentTime : performance.now() / 1000;
function keepTime(ms) { if (wall || !audio.ctx || mode === 'card' || document.hidden) { stuck = ms; return; } if (audio.ctx.currentTime !== heard) { heard = audio.ctx.currentTime; stuck = ms; } else if (ms - stuck > 1600) { const t = clock() - zero; wall = true; zero = clock() - t; } }
function sound() {
  try { if ('audioSession' in navigator) navigator.audioSession.type = 'playback'; } catch {}
  const fresh = !audio.ctx; if (!audio.unlock()) return false;
  if (fresh && audio.ctx) { limiter = audio.ctx.createDynamicsCompressor(); limiter.threshold.value = -5; limiter.knee.value = 4; limiter.ratio.value = 14; limiter.attack.value = .004; limiter.release.value = .22; audio.volume = 2.4; audio.master.gain.value = audio.muted ? 0 : 2.4; audio.master.disconnect(); audio.master.connect(limiter); limiter.connect(audio.ctx.destination); }
  if (audio.ctx && audio.ctx.state === 'suspended') audio.ctx.resume().catch(() => {}); return true;
}
function hold(m) { audio.startHold(m, 0); if (!audio.hold) return; const g = audio.hold.g.gain, n = audio.ctx.currentTime; g.cancelScheduledValues(n); g.setValueAtTime(.0001, n); g.linearRampToValueAtTime(.04, n + 2.6); }
function play() { sound(); wall = false; stuck = performance.now(); score = compose(night.name); sp = 0; act = -1; spellBox.replaceChildren(); line = null; world = 0; mode = 'film'; zero = clock() + .05; document.body.dataset.mode = 'film'; state.rings3D.length = 0; }
/* late: the phone stuttered. Skip the sound, but still change rooms and light the letter. */
function fire(e, late) {
  const A = ACTS[e.a], lit = e.i >= 0 && spans[Math.min(e.i, spans.length - 1)];
  if (late && e.k !== 'room' && e.k !== 'bed') { if (lit) lit.classList.add('on'); return; }
  if (e.k === 'bed') { audio.startAmbient('crickets'); hold(50); return; }
  if (e.k === 'room') { act = e.a; state.roomIdx = A.idx; spell(e.a); hold([50, 55, 55, 48, 48, 53][e.a]); if (['crickets', 'campfire', 'office-noun'].includes(A.id)) { if (e.a) audio.startAmbient(A.id); } else audio.stopAmbient(); return; }
  if (e.k === 'swell') { state.rings3D.push({ x: 0, y: 0, z: 0, r: .1, maxR: 1.55, age: 0, maxAge: 3, col: A.room.accent }); state.touchPulse = .7; state.touchX = state.touchY = .5; bow(null, .5); return; }
  if (e.soft || e.i === undefined && e.desk == null) { audio.play(e.v, e.m, { pan: e.pan, vel: e.vel, bright: .7 }); return; }
  audio.play(e.v, e.m, { pan: e.pan, vel: e.vel, bright: .7 }); let nx = .16 + .68 * (e.u ?? .5), ny = .34 + .22 * (1 - (e.d ?? 4) / 8);
  if (e.desk != null) { hit[e.desk] = 1; bow(e.p, 1); nx = .5 + (e.desk - 2) * .36 * unit / W; ny = .5 + .36 * unit / H; }
  state.touchX = nx; state.touchY = ny; state.touchPulse = .8; state.rings3D.push({ x: (nx - .5) * 2.4, y: (ny - .5) * 1.5, z: (Math.random() - .5) * .7, r: .06, maxR: .78 + e.vel * .35, age: 0, maxAge: 2.6, col: A.room.accent }); if (state.rings3D.length > 26) state.rings3D.shift();
  if (A.id === 'bells') { const b = state.bells[Math.min(7, Math.floor((e.u ?? .5) * 7.99))]; b.vel += (Math.random() > .5 ? 1 : -1) * 3.2; b.glow = 1; }
  if (lit) { lit.classList.add('on'); bow(e.p, .6); }
}
function finish() { mode = 'after'; document.body.dataset.mode = 'after'; $('said-it').textContent = `${SAY[night.say]}, ${night.name}${night.from ? `. from ${night.from}` : ''}`; }

function frame(ms) {
  requestAnimationFrame(frame); const dt = cl((ms - last) / 1000, 0, .05); if (last && document.visibilityState === 'visible') { slow += ms - last > 26 ? 1 : -.5; slow = Math.max(0, slow); if (++seen > 90 && slow > 40 && quality > .45) { quality *= .72; slow = 0; seen = 0; gpu.resize(W, H); } } last = ms; keepTime(ms);
  const t = mode === 'card' ? -6 + Math.sin(ms / 9000) : clock() - zero, s = ms / 1000;
  if (mode !== 'card') { while (sp < score.length && score[sp].t <= t) { const e = score[sp++]; fire(e, t - e.t > .35); } if (mode === 'film' && t > CARD) { finish(); } }
  $('title').classList.toggle('on', mode === 'film' && t < 3.3); state.noteLabels.length = 0;
  const calm = state.reducedMotion, room = mode === 'card' ? ACTS[0].room : ACTS[Math.max(0, act)].room, k = Math.min(1, dt * 2.2);
  for (const [a, b] of [['curColA', 'cA'], ['curColB', 'cB'], ['curColC', 'cC']]) for (let i = 0; i < 3; i++) state[a][i] += (room[b][i] - state[a][i]) * k;
  if (!calm) { state.camX += (Math.sin(s * .13) * .55 - state.camX) * Math.min(1, dt * 1.4); state.camY += (Math.sin(s * .097 + 1) * .32 - state.camY) * Math.min(1, dt * 1.4); } state.touchPulse = Math.max(0, state.touchPulse - dt * 1.1);
  const energy = audio.ctx && mode !== 'card' ? Math.min(.6, audio.sample() * 1.5) : .22 + .05 * Math.sin(s * .8), b = audio.ctx && mode !== 'card' ? audio.bands : { low: .34, mid: .28, high: .14 }, g = along(NIGHT, t);
  if (gpu.ok) { gpu.gl.uniform3f(G.g, g[1] / 255, g[2] / 255, g[3] / 255); gpu.gl.uniform1f(G.o, g[4]); gpu.render({ t: s, energy, low: Math.min(.8, b.low * 1.1), mid: Math.min(.7, b.mid * 1.25), high: Math.min(.5, b.high * 1.5), colA: state.curColA, colB: state.curColB, colC: state.curColC, camX: state.camX, camY: state.camY, touchX: state.touchX, touchY: state.touchY, pulse: state.touchPulse, calm }); }
  else document.body.style.background = `rgb(${g[1] | 0} ${g[2] | 0} ${g[3] | 0})`; // no 3D graphics: the night still turns into morning
  const A = ACTS[Math.max(0, act)], want = mode === 'card' ? 0 : act < 0 ? 0 : sm((t - A.from) / 1) * (act === 5 ? 1 - .82 * sm((t - CARD + 1.6) / 2.2) : sm((A.to - t) / .8)); world += (want - world) * Math.min(1, dt * 9); fxCanvas.style.opacity = Math.max(mode === 'card' ? .5 : .12, world).toFixed(3);
  for (let i = 0; i < 5; i++) hit[i] *= Math.pow(.05, dt); if (mode === 'card' || act < 0) { fx.clearRect(0, 0, W, H); motes(dt, s); } else render3DWorld(room, dt, s, energy, b);
  pair += ((duo ? 1 : 0) - pair) * Math.min(1, dt * 3.4); if (Math.abs(pair - (duo ? 1 : 0)) < .004) pair = duo ? 1 : 0;
  float(0, t, s, dt, calm); float(1, t, s, dt, calm);
}
function float(i, t, s, dt, calm) {
  const o = FLOAT[i]; o.cv.hidden = o.glow.hidden = i === 1 && !pair; if (o.cv.hidden) return;
  const alone = along(KEYS, t), two = along(PAIR, t), bob = calm ? 0 : 1; let [, x, y, h, yaw, pit, lean, axis] = alone.map((v, k) => mix(v, two[k], sm(pair)));
  if (H > W && H < 720 && document.body.dataset.mode === 'make') { y = .115; h = mix(190, 172, pair); }
  if (i) { x = 2 * two[7] - two[1]; yaw = -yaw; lean = -lean; h *= mix(.7, 1, sm(pair)); s += 2.3; o.cv.style.opacity = o.glow.style.opacity = sm(pair).toFixed(3); }
  h *= U; o.nod = Math.max(0, o.nod - dt * 2.2); x = x * W + Math.sin(s * .61 + 1) * h * .022 * bob; y = y * H + (Math.sin(s * 1.05) * .030 - Math.sin(o.nod * Math.PI) * .032) * h * bob; yaw += Math.sin(s * .47) * .07 * bob; lean += Math.sin(s * .73) * .022 * bob;
  const c = o.c, px = Math.round(Math.min(900, h * 1.25 * Math.max(DPR, 1.5))); if (o.cv.width !== px) { o.cv.width = o.cv.height = px; } c.clearRect(0, 0, px, px); drawNoun({ n: o.n, c, yTop: -.56, yaw, pitch: pit, fov: 2.286 * px, hw: px / 2, hh: px / 2 });
  const dim = .2 * (1 - sm((t - 8) / 22)); if (dim > .004) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = `rgba(22, 28, 50, ${dim.toFixed(3)})`; c.fillRect(0, 0, px, px); c.globalCompositeOperation = 'source-over'; } // a little darker at night
  const put = (el, k) => { el.style.width = el.style.height = (h * 2 * k).toFixed(1) + 'px'; return `translate(${(x - h * k).toFixed(1)}px,${(y - h * k).toFixed(1)}px)`; }; o.cv.style.transform = put(o.cv, .625) + ` rotate(${lean.toFixed(4)}rad)`; o.glow.style.transform = put(o.glow, 1.2);
}
function motes(dt, s) { for (const p of state.particles3D) { p.y += p.vy * dt * .5; if (p.y < -1.5) p.y = 1.5; const q = project3D(p.x + Math.sin(s * .4 + p.phase) * .1, p.y, p.z); fx.globalAlpha = .16; fx.fillStyle = '#fff6df'; fx.beginPath(); fx.arc(q.x, q.y, p.r * .7, 0, 7); fx.fill(); } fx.globalAlpha = 1; }

/* ---- touch the film and it plays along ---- */
$('stage').addEventListener('pointerdown', (e) => { if (mode === 'card') return; sound(); if (act < 0) return; triggerAt(e.clientX / W, e.clientY / H, { isUser: true, vel: .5 }); });
addEventListener('keydown', (e) => { const n = e.key.length === 1 ? e.key.toLowerCase().charCodeAt(0) - 97 : -1; if (mode === 'card' || act < 0 || n < 0 || n > 25 || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return; triggerAt(.12 + .76 * n / 25, .32 + .4 * ((n * 7) % 10) / 10, { isUser: true, vel: .5 }); });
document.addEventListener('visibilitychange', () => { if (!audio.ctx || mode === 'card') return; if (document.hidden) audio.ctx.suspend(); else audio.ctx.resume().catch(() => {}); });

/* ---- the card, the maker, the link ---- */
const slug = (n) => encodeURIComponent(n.trim().replace(/ /g, '_'));
const linkFor = (n) => { const q = new URLSearchParams(); if (n.say !== 'night') q.set('say', n.say); if (n.from) q.set('from', n.from); return `https://pointcast.xyz/for/${slug(n.name)}${q.size ? '?' + q : ''}`; };
const company = () => { duo = castOf(document.body.dataset.mode === 'make' ? cleanName($('who').value).trim() : night.name).length > 1; };
function dress() { company(); FLOAT[1].n = FRIENDS[night.say] || FRIENDS.thanks; for (const el of document.querySelectorAll('[data-name]')) el.textContent = night.name; for (const el of document.querySelectorAll('[data-from]')) { el.textContent = night.from ? `from ${night.from}` : ''; } $('say-line').textContent = SAY[night.say] + ','; const big = sizeFor(night.name || 'someone', across(), Math.min(W * .27, H * .19, 168)); document.documentElement.style.setProperty('--big', big + 'px'); document.title = night.name ? `a small film for ${night.name}` : 'a small film for someone'; }
let made = false;
function show(view) { mode = 'card'; if (audio.ctx) { audio.stopHold(); audio.stopAmbient(); } spellBox.replaceChildren(); line = null; act = -1; state.roomIdx = ACTS[0].idx; document.body.dataset.mode = view; dress(); }
const read = () => ({ name: cleanName($('who').value).trim(), from: cleanName($('from').value).trim(), say: (document.querySelector('input[name=say]:checked') || {}).value || 'night' });
let typed = '';
/* a long name shrinks to fit the box it's typed in */
const fit = () => { const el = $('who'); el.style.fontSize = ''; if (el.value) el.style.fontSize = Math.max(17, sizeFor(el.value.toLowerCase(), el.clientWidth * .95, parseFloat(getComputedStyle(el).fontSize))) + 'px'; };
$('who').addEventListener('input', () => {
  const v = cleanName($('who').value); company();
  if (v.length > typed.length && v.startsWith(typed) && SINGS.test(v.at(-1)) && sound()) { const cast = singers(v), p = cast.length - 1, q = cast[p].notes.at(-1); if (q) { audio.play('cricket', 62 + (p ? 12 : 0) + PENT[q.d], { pan: p ? .35 : 0, vel: .5, bright: .7 }); state.touchX = .3 + .4 * Math.random(); state.touchY = .3; state.touchPulse = .8; bow(p, 1); } }
  typed = v; $('told').textContent = ''; fit();
});
for (const el of document.querySelectorAll('input[name=say]')) el.addEventListener('change', () => { FLOAT[1].n = FRIENDS[el.value]; bow(1, 1); });
const ready = () => { const n = read(); if (!n.name) { $('told').textContent = 'who is it for?'; $('who').focus(); return null; } night = n; dress(); return n; };
$('make').addEventListener('submit', (e) => { e.preventDefault(); const n = ready(); if (!n) return; document.activeElement?.blur(); made = true; document.body.classList.add('made'); $('another').textContent = 'change it'; if (!document.body.dataset.preview) try { history.pushState(null, '', new URL(linkFor(n)).pathname + new URL(linkFor(n)).search); } catch {} setTimeout(play, 120); });
async function send(told) {
  const url = linkFor(night); if (document.body.dataset.preview) { told.textContent = 'sending switches on when this is live. for now you can watch it here.'; return; }
  try { if (navigator.share && matchMedia('(pointer:coarse)').matches) { await navigator.share({ title: `a small film for ${night.name}`, url }); told.textContent = 'sent.'; return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(url); told.textContent = 'link copied. paste it to them.'; } catch { told.textContent = url; }
}
$('send').addEventListener('click', () => { if (ready()) send($('told')); }); $('send-now').addEventListener('click', () => send($('sent')));
$('play').addEventListener('click', play); $('again').addEventListener('click', play);
$('another').addEventListener('click', () => { if (!made) { $('who').value = ''; typed = ''; } $('told').textContent = $('sent').textContent = ''; show('make'); fit(); if (!document.body.dataset.preview) try { history.pushState(null, '', '/for/'); } catch {} });
$('mute').addEventListener('click', () => { audio.muted = !audio.muted; if (audio.master) audio.master.gain.setTargetAtTime(audio.muted ? 0 : audio.volume, audio.ctx.currentTime, .05); $('mute').setAttribute('aria-pressed', audio.muted); $('mute').textContent = audio.muted ? 'sound off' : 'sound on'; });
addEventListener('resize', () => { layout(); dress(); fit(); }); addEventListener('popstate', () => location.reload());
night = { name: cleanName(document.body.dataset.for).trim(), from: cleanName(document.body.dataset.by).trim(), say: SAY[document.body.dataset.say] ? document.body.dataset.say : 'night' };
layout(); show(night.name ? 'open' : 'make'); requestAnimationFrame(frame); document.fonts?.ready.then(dress);
