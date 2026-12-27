/* ===================== weightless, for someone =====================
   The letters of a name become a tune. A few rooms play it, one after another, and spell it in light. At sunrise somebody turns up,
   and the tune becomes one you already know. The rooms, the guest, the sky and the old tune come from the card: functions/_lib/for-film/deck.mjs.
   The page hands this script the cards it needs. */
const $ = (id) => document.getElementById(id), B = 60 / 66;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); }, mix = (a, b, p) => a + (b - a) * p;
const CARDS = JSON.parse($('cards').textContent), GUESTS = {};
const cardOf = (say) => CARDS[say] || Object.values(CARDS)[0], guestOf = (c) => GUESTS[c.id] ??= nounFrom(...c.noun), said = (c) => c.words.replace('|', ' ');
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

/* ---- the night: every card goes its own way through the rooms, and each room is moved into the night's keys, which step down D, G, G, C ----
   for each room: its own key, the note a name starts from in it, how hard it's played, and two of its chords */
const TOUR = {
  crickets: [2, 62, .47, [0, 2]], bells: [7, 62, .79, [0, 3]], campfire: [7, 55, .46, [0, 1]], bowls: [0, 60, .6, [0, 1]], rain: [2, 62, .47, [0, 1]], 'nouns-money': [7, 55, .46, [0, 1]],
  subway: [3, 63, .46, [0, 1]], kitchen: [9, 57, .47, [0, 1]], ferry: [3, 51, .66, [0, 1]], 'record-shop': [5, 65, .47, [0, 2]],
};
const STEPS = [2, 7, 7, 0], DRONES = [50, 55, 55, 48], INTRO = 4.2;
let card = cardOf(document.body.dataset.say), R = 4, ACTS = [], CARD = 60; // R rooms, then the desk, then sunrise
function route() {
  const way = card.way.map((id, i) => { const [key, root, vel, ch] = TOUR[id], move = (STEPS[i] - key + 18) % 12 - 6; return { id, root: root + move, move, vel, ch, drone: DRONES[i] }; }); R = way.length; let at0 = INTRO;
  ACTS = [...way, { id: 'office-noun', root: 60, move: 0, vel: .45, ch: [0, 3], drone: 48 }, { id: 'sunbreak', root: 60, move: 0, vel: .5, ch: [0, 2], drone: 53 }].map((a) => { const room = ROOMS.find((r) => r.id === a.id), act = { ...a, room, idx: ROOMS.indexOf(room), from: at0, to: at0 + 8 * B }; at0 = act.to; return act; });
  CARD = ACTS[R + 1].to + 9;
}
const DESK = ['press', 'kitchen', 'rail', 'bell', 'sunbreak'], DESK_VOICE = [null, 'kitchen']; // at the desk the first name types and the second makes the coffee
const OCTAVE = [12, 0, -12, 12];
/* when name p of P sings in act a: [its first beat, how many beats it has]. Alone, it sings in every room. Two names take a room each,
   answer each other in the third, chase each other through the fourth, share the desk, and sing together at sunrise */
function turn(a, p, P) {
  if (P === 1) return [1, a === R ? 4.6 : a > R ? 6.4 : 6];
  if (a === R) return [1 + p * .25, 4.4]; if (a > R) return [1, 6.4];
  if (a < Math.min(P, R)) return a === p ? [1, 6] : null;
  return a === 2 ? [1 + p * 3.25, 3] : [1 + p, 5];
}

/* ---- the old tune, written in the deck as steps of the scale ---- */
const STEP = [0, 0, 2, 4, 5, 7, 9, 11], CHORDS = { N: [], I: [0, 4, 7], ii: [2, 5, 9], iii: [4, 7, 11], IV: [5, 9, 12], V: [7, 11, 14], V7: [5, 7, 11], vi: [9, 12, 16], VI7: [9, 13, 16], i: [0, 3, 7], III: [3, 7, 10], IM: [0, 4, 7, 11], IVM: [5, 9, 12, 16] };
const pitch = (s) => { const [, bend, step, up] = /^([#b]?)([1-7])([',]*)$/.exec(s); return STEP[step] + (bend === '#' ? 1 : bend === 'b' ? -1 : 0) + [...up].reduce((n, c) => n + (c === "'" ? 12 : -12), 0); };
function readTune(T) {
  let x = 0, bar = 0; const notes = [], under = [];
  for (const w of T.n.split(/\s+/)) { if (w === '|') { bar++; continue; } const [, what, len = 1, pop] = /^(.+?)(?::([\d.]+))?(!)?$/.exec(w); if (what !== '0') notes.push({ x, len: +len, bar, pop: !!pop, m: what.split('+').map(pitch) }); x += +len; }
  const len = x; x = 0; for (const w of T.c.split(/\s+/)) { const [name, n = 1] = w.split(':'); if (CHORDS[name].length) under.push({ x, len: +n, m: CHORDS[name] }); x += +n; }
  const h = T.hurry || 0, time = (x) => (h ? len / h * Math.log(1 + h * x / len) : x) * 60 / T.u; // hurry: it gets faster as it goes
  return { notes: notes.map((q) => ({ ...q, t: time(q.x), s: time(q.x + q.len) - time(q.x) })), under: under.map((q) => ({ ...q, t: time(q.x), s: time(q.x + q.len) - time(q.x) })), len: time(len) };
}
/* a card with no old tune: the name sings its own again, on bells */
function ownTune(cast) {
  const notes = [], n = cast.reduce((n, T) => Math.max(n, T.len), 0), f = Math.min(1.5, 7 / n) * B; for (const [p, T] of cast.entries()) for (const q of T.notes) notes.push({ t: q.at * f, s: (q.v ? 1 : .5) * f, bar: p, m: [PENT[q.d]] });
  notes.sort((a, b) => a.t - b.t); const len = Math.max(4, n * f + 1.2); return { notes, under: [{ t: 0, s: len * .6, m: CHORDS.I }, { t: len * .62, s: len * .3, m: CHORDS.I }], len };
}
const LOUD = { bell: .74, kitchen: .5, ember: .52, raindrop: .5, foghorn: .74, bowl: .6 };
function song(S, cast) {
  const T = card.tune || { k: 72, v: 'bell' }, U = card.tune ? readTune(T) : ownTune(cast), a = R + 1, t0 = ACTS[a].to + .3, P = cast.length, n = U.notes.length, add = (t, o) => S.push({ t: t0 + t, a, ...o });
  add(-.75, { k: 'song' }); let i = 0;
  for (const q of U.notes) {
    const p = q.bar % 2, pan = P > 1 ? (p ? .32 : -.32) : 0; i++;
    q.m.forEach((m, j) => add(q.t, { k: 'n', v: T.v, m: T.k + m, vel: LOUD[T.v] * (q.m.length > 1 ? .72 : 1), pan: pan + (q.m.length > 1 ? (j - .5) * .5 : 0), msg: j ? 0 : i / n, p, pop: q.pop && !j }));
    if (T.v === 'bell') add(q.t, { k: 'n', v: 'kitchen', m: T.k + q.m[0] - 12, vel: .2, pan: -pan, soft: 1 });
    if (T.under && q.s > .34) add(q.t, { k: 'n', v: T.under, m: T.k + q.m[0] - 12, vel: .34, pan: -pan, soft: 1 });
  }
  const low = T.k % 12 + (T.k % 12 > 7 ? 24 : 36);
  for (const c of U.under) {
    add(c.t, { k: 'n', v: 'bowl', m: low + c.m[0], vel: .34, pan: 0, soft: 1 }); const gap = Math.min(.3, c.s / (c.m.length + 1));
    c.m.forEach((m, j) => add(c.t + gap * (j + (c.m[0] === m ? .5 : 1)), { k: 'n', v: 'cricket', m: low + 12 + m, vel: .15, pan: (j - 1) * .45, soft: 1 }));
    if (T.drums) for (let j = 0; j < 9; j++) add(c.t + .5 + j * .27, { k: 'n', v: 'ember', m: j % 2 ? 43 : 36, vel: .5 - j * .02, pan: j % 2 ? .3 : -.3, soft: 1 });
  }
  CARD = t0 + U.len + 1;
}
function compose(name) {
  route(); const cast = singers(name), P = cast.length, letters = cast.reduce((n, T) => n + T.notes.length, 0), S = [], add = (a, beat, o) => S.push({ t: ACTS[a].from + beat * B, a, ...o });
  S.push({ t: .5, a: 0, k: 'bed' }, { t: 1.3, a: 0, k: 'n', v: 'cricket', m: 62, vel: .3, pan: -.3 }, { t: 2.5, a: 0, k: 'n', v: 'cricket', m: 69, vel: .32, pan: .3 });
  ACTS.forEach((A, a) => {
    const voice = A.room.voice; add(a, 0, { k: 'room' });
    A.ch.forEach((c, i) => { const chord = A.room.chords[c]; add(a, i * 4, { k: 'swell' }); chord.forEach((m, j) => add(a, i * 4 + j * (A.id === 'bowls' ? .3 : .13), { k: 'n', v: voice, m: m + A.move, vel: A.vel * .72, pan: (j / (chord.length - 1) - .5) * 1.1, soft: 1 })); });
    cast.forEach((T, p) => {
      const go = turn(a, p, P); if (!go) return; const desk = a === R;
      const [first, room] = go, n = T.notes.length, len = desk ? n * .5 : T.len, f = Math.min(1.25, room / len), twice = a < R && room > 4 && len * 2 + .5 <= room, up = P > 1 ? OCTAVE[p] : 0, loud = (up > 0 ? .8 : 1) * (P > 1 && a > P ? .88 : 1), side = p % 2 ? .4 : -.4;
      for (let r = 0; r < (twice ? 2 : 1); r++) T.notes.forEach((q, i) => add(a, first + (desk ? i * .5 * Math.min(1, f) : (q.at + r * (len + .5)) * (twice ? 1 : f)), { k: 'n', v: desk ? DESK_VOICE[p % 2] ?? voice : voice, m: A.root + up + PENT[q.d], vel: A.vel * (q.v ? 1.08 : .92) * loud, pan: n > 1 ? (i / (n - 1) - .5) * (P > 1 ? .3 : .9) + (P > 1 ? side : 0) : P > 1 ? side : 0, i: r ? -1 : q.k, u: letters > 1 ? q.k / (letters - 1) : .5, desk: desk ? p % 2 : null, d: q.d, p }));
    });
    if (a === R) [[1.2 + Math.min(4.6, Math.max(...cast.map((T) => T.notes.length)) * .5), 3, 84, .26], [5.9, 1, 69, .46], [6.4, 2, 43, .56], [6.9, 4, 79, .42], [7.3, 0, 76, .32], [7.55, 0, 72, .32]].forEach(([b, i, m, vel]) => add(a, b, { k: 'n', v: DESK[i], m, vel, pan: (i - 2) * .3, desk: i }));
  });
  song(S, cast); return S.sort((x, y) => x.t - y.t);
}

/* ---- layers ---- */
const spellBox = $('spells'), FLOAT = [[OFFICE_NOUN_CC0, ''], [guestOf(card), '2']].map(([n, id]) => ({ n, cv: $('noun' + id), glow: $('glow' + id), c: $('noun' + id).getContext('2d'), nod: 0 }));
let duo = false, guest = false, pair = 0, U = 1, unit = 1, quality = 1;
gpu.resize = function (w, h) { const k = quality * (w * h > 900000 ? .62 : 1); this.canvas.width = Math.max(1, Math.round(w * k)); this.canvas.height = Math.max(1, Math.round(h * k)); if (this.gl) this.gl.viewport(0, 0, this.canvas.width, this.canvas.height); };
const G = gpu.ok ? { g: gpu.gl.getUniformLocation(gpu.gl.getParameter(gpu.gl.CURRENT_PROGRAM), 'uGrade'), o: gpu.gl.getUniformLocation(gpu.gl.getParameter(gpu.gl.CURRENT_PROGRAM), 'uOver') } : null;
if (!gpu.ok) document.documentElement.classList.add('plain');
/* what color the morning is, and how strongly. The dark ones never quite get to morning */
const SKIES = { dawn: [253, 237, 220, .4], rose: [252, 204, 212, .46], gold: [255, 220, 150, .46], blue: [186, 222, 244, .5], mint: [196, 236, 210, .48], lilac: [216, 204, 246, .5], clearing: [190, 224, 244, .5], storm: [104, 124, 146, .6], night: [34, 48, 94, .62], dusk: [98, 58, 122, .6] };
const DARK = ['storm', 'night', 'dusk'], along = (K, t) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], p = sm((t - a[0]) / (b[0] - a[0] || 1)); return a.map((v, k) => mix(v, b[k], p)); };
let NIGHT = [], KEYS = [], PAIR = []; // the sky, where he floats alone, and where he floats with company: his friend mirrors him across the last number
const blend = (a, b, p) => a.map((v, i) => mix(v, b[i], p));
function sky() {
  const end = SKIES[card.sky] || SKIES.dawn, dark = DARK.includes(card.sky), wet = card.sky === 'clearing', grey = [116, 134, 152, .58], last = ACTS[R + 1], third = dark ? blend([112, 88, 128, .58], end, .4) : wet ? grey : [170, 120, 102, .54], fourth = dark ? end : wet ? grey : blend([222, 200, 172, .46], end, .45), desk = dark ? blend(end, [150, 140, 190, .56], .22) : wet ? grey : blend([248, 238, 226, .42], end, .45);
  document.body.dataset.sky = dark ? 'dark' : 'light';
  NIGHT = [[-9, 40, 56, 92, .6], [0, 36, 50, 88, .62], [ACTS[0].from + 4, 72, 100, 134, .6], [ACTS[1].from + 4, 106, 124, 168, .58], ...(R > 2 ? [[ACTS[2].from + 4, ...third], [ACTS[3].from + 4, ...fourth]] : []), [ACTS[R].from + 4, ...desk], ...(wet ? [[last.to + 3, ...grey], [last.to + 5.5, ...end]] : [[last.from + 4, ...end]]), [CARD + 9, ...end]];
}
function layout() {
  W = innerWidth; H = innerHeight; DPR = Math.min(devicePixelRatio || 1, 2); gpu.resize(W, H); fxCanvas.width = W * DPR; fxCanvas.height = H * DPR; fx.setTransform(DPR, 0, 0, DPR, 0, 0); const k = Math.min(DPR, 1.5); wx.width = W * k; wx.height = H * k; wc.setTransform(k, 0, 0, k, 0, 0); wc.imageSmoothingEnabled = false;
  U = Math.min(H, W * 1.5) / 1080; unit = Math.min(W, H) * .92 / 3.2; const tall = H > W, flat = !tall && H < 520, cx = flat ? .13 : .5, low = !tall && H < 660, up = tall ? .255 : flat ? .46 : low ? .18 : .205, big = tall ? Math.min(330, .215 * H / U) : flat ? 330 : low ? 225 : 270, D = R, S = R + 1, at = (a, p) => mix(ACTS[a].from, ACTS[a].to, p);
  const dk = Math.min(1.34 * unit / U, 420), dy = (H / 2 + .09 * unit - dk * U / 2) / H, four = R > 2;
  KEYS = [[-9, cx, up, big, .22, .06, 0], [2.6, cx, up, big, .22, .06, 0], [4.5, tall ? .2 : .24, .46, 245, .6, .08, -.08], [5.9, .2, .68, 235, .72, .08, -.05], [at(0, .6), .34, .68, 255, .32, .02, -.03], [at(1, .15), .5, .735, 255, 0, -.05, .02], [at(1, .8), .62, .735, 260, -.26, -.06, .03], ...(four ? [[at(2, .3), .75, .67, 270, -.52, 0, .04], [at(2, .85), .66, .56, 275, -.4, .07, 0], [at(3, .25), .5, tall ? .35 : .27, 280, -.08, .14, 0], [at(3, .85), .5, tall ? .35 : .27, 284, .14, .14, 0]] : []), [at(D, .15), .5, dy, dk, .2, .05, 0], [at(D, .5), .5, dy, dk, -.2, .05, 0], [at(D, .86), .5, dy, dk, .1, .04, 0], [at(S, .4), cx, up, big, .28, .03, 0], [CARD, cx, up, big * .98, -.16, .05, 0], [CARD + 9, cx, up, big, .14, .05, 0]].map((k) => [...k, .5]);
  const off = (h) => Math.min(flat ? .052 : .34, .47 * h * U / W), both = big * (tall ? .88 : .92), c2 = flat ? .15 : .5, top = c2 - off(both), bowl = [.5 - off(258), tall ? .35 : .27, 258], dk2 = dk * .88, desk = [.5 - off(dk2), dy + (dk - dk2) * U / 2 / H, dk2];
  PAIR = [[-9, top, up, both, .26, .06, 0, c2], [2.6, top, up, both, .26, .06, 0, c2], [4.5, tall ? .2 : .26, .46, 232, .5, .08, -.06, .5], [5.9, .2, .68, 226, .6, .08, -.05, .5], [at(0, .6), .22, .69, 236, .36, .03, -.03, .5], [at(1, .15), .21, .72, 238, .3, -.03, .02, .5], [at(1, .8), .2, .71, 242, .42, -.04, -.02, .5], ...(four ? [[at(2, .3), .21, .67, 252, .5, 0, -.04, .5], [at(2, .85), .25, .57, 252, .36, .06, 0, .5], [at(3, .25), ...bowl, .2, .14, 0, .5], [at(3, .85), ...bowl, -.06, .14, 0, .5]] : []), [at(D, .15), ...desk, .2, .05, 0, .5], [at(D, .5), ...desk, -.1, .05, 0, .5], [at(D, .86), ...desk, .16, .04, 0, .5], [at(S, .4), top, up, both, .3, .03, 0, c2], [CARD, top, up, both, .1, .05, 0, c2], [CARD + 9, top, up, both, .24, .05, 0, c2]];
  under = flat ? 8 : up * H + both * U * .53; sky();
}
let under = 0; // how far down the screen he reaches at sunrise, so the last words fit beneath

/* ---- spelling the name, and the last words ---- */
const FACE = '300 100px Jost, Futura, "Century Gothic", "Avenir Next", system-ui, sans-serif', meter = document.createElement('canvas').getContext('2d');
const across = () => Math.min(W * (W > H && H < 520 ? .7 : .84), 1000);
const sizeFor = (name, wide, most) => { meter.font = FACE; return Math.min(most, wide / Math.max(.3, meter.measureText(name).width / 100)); }, bigFor = (name) => sizeFor(name || 'someone', across(), Math.min(W * .27, H * .19, 168));
const JOINS = /[\u0590-\u08ff\u0900-\u0dff\u0e00-\u0fff\u1000-\u109f\u1780-\u17ff]/;
let spans = [], line = null, letters = [], night = { name: '', from: '', say: 'night' };
function spell(a) {
  const old = line; if (old) { old.classList.add('gone'); setTimeout(() => old.remove(), 1500); } const el = document.createElement('div'); el.className = 'spell ' + ACTS[a].id + (duo ? ' duo' : '') + (a >= Math.min(R, 3) ? ' late' : '') + (a === 3 && R === 4 ? ' low' : ''); el.setAttribute('aria-hidden', 'true');
  el.style.fontSize = bigFor(night.name) + 'px'; spans = []; const whole = JOINS.test(night.name), chars = whole ? [{ ch: night.name, who: 0 }] : lineOf(night.name), n = chars.filter(({ ch }) => ch !== ' ').length; let k = 0;
  for (const { ch: c, who } of chars) { if (/\p{M}/u.test(c) && spans.length) { spans[spans.length - 1].textContent += c; continue; } const s = document.createElement('span'); s.textContent = c === ' ' ? ' ' : c; if (who < 0 || QUIET.test(c)) s.className = 'on quiet'; else { const u = n > 1 ? k / (n - 1) - .5 : 0; s.style.setProperty('--u', u.toFixed(3)); s.style.setProperty('--w', Math.sin(k * 1.25).toFixed(3)); s.style.setProperty('--c', (1 - 4 * u * u).toFixed(3)); spans.push(s); k++; } el.append(s); }
  spellBox.append(el); line = el;
}
/* the last words sit above the name, and the old tune lights them a few letters at a time */
function lastWords() {
  const rows = card.words.split('|'), el = document.createElement('div'); el.className = 'spell words late'; el.setAttribute('aria-hidden', 'true'); letters = [];
  const mid = H * parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--mid')) / 100, big = bigFor(night.name), size = Math.min(...rows.map((r) => sizeFor(r + ',', across(), 400)), (mid - big * .5 - under) / rows.length / 1.16, H * .1, 84);
  el.style.fontSize = size + 'px'; rows.forEach((row, r) => { const div = document.createElement('div'); for (const c of row + (r === rows.length - 1 ? ',' : '')) { const s = document.createElement('span'); s.textContent = c === ' ' ? ' ' : c; div.append(s); letters.push(s); } el.append(div); }); spellBox.append(el);
}

/* ---- the weather, all of it in pixels ---- */
const PIX = {
  square: '11 11 11', dot: '1', flake: '010 111 010', petal: '0110 1111 1110 0100', leaf: '00011 01111 11110 11100 01000', heart: '01010 11111 11111 01110 00100', clover: '011011 111111 011110 111111 011011 000100', star: '00100 00100 11111 00100 00100', bubble: '01110 10001 10001 10011 01110', lantern: '00100 01110 11111 11111 11111 01110 00100',
  feather: '000011 000111 001110 011100 111000 010000', bat: '10000001 11011011 11111111 01111110 00100100', plane: '1000000 1110000 0111100 1111111 0111100 1110000 1000000', drop: '1 1 1 1 1 1',
};
const PARTY = ['#f3322c', '#ffd23f', '#2b83f6', '#4bea69', '#fa6fe2', '#fff8e8'];
/* how many, what, in which colors, how it moves, how fast, how big a pixel is */
const WEATHERS = {
  confetti: [96, 'square', PARTY, 'fall', .26, 3.4], half: [60, 'square', PARTY, 'fall', .26, 3.4], snow: [80, 'flake', ['#ffffff', '#eaf4ff'], 'sway', .07, 3], petals: [40, 'petal', ['#ff8fb0', '#ffc2cf', '#fff1f4'], 'sway', .09, 3.4], leaves: [36, 'leaf', ['#c9502c', '#e08a2e', '#8a3b1f', '#d9b23a'], 'sway', .11, 3.6], clovers: [34, 'clover', ['#058b42', '#4bea69', '#34ac80'], 'sway', .1, 3], feathers: [26, 'feather', ['#ffffff', '#f6e6da'], 'sway', .055, 3.4],
  hearts: [30, 'heart', ['#f3322c', '#fa6fe2', '#ff8fb0'], 'rise', .09, 3.6], bubbles: [30, 'bubble', ['rgba(255,255,255,.85)'], 'rise', .1, 3.6], lanterns: [20, 'lantern', ['#ff9d3c', '#ffd66b', '#ff6a3c'], 'rise', .05, 5], rays: [40, 'star', ['#ffffff', '#ffb52e', '#fff3c4'], 'rise', .07, 2.6], stars: [46, 'star', ['#ffffff', '#fff3a8', '#cfe3ff'], 'still', 0, 2.6],
  bats: [11, 'bat', ['#1b1230'], 'cross', .16, 4], planes: [8, 'plane', ['#ffffff'], 'cross', .13, 3.6], bits: [90, 'dot', ['#ffffff', '#1929f4', '#9fd0ff'], 'fall', .2, 5], rain: [90, 'drop', ['rgba(226,240,255,.8)'], 'rain', 1.25, 2.4], drizzle: [46, 'drop', ['rgba(226,240,255,.6)'], 'rain', .9, 2.4],
};
const ONCE = ['confetti', 'half', 'bits'], wx = $('wx'), wc = wx.getContext('2d'), SPRITES = {}; let bits = [], since = -1, burst = 0;
const sprite = (shape, color) => SPRITES[shape + color] ??= (() => { const rows = PIX[shape].split(' '), c = document.createElement('canvas'), g = c.getContext('2d'); c.width = rows[0].length; c.height = rows.length; g.fillStyle = color; rows.forEach((r, y) => [...r].forEach((v, x) => { if (v === '1') g.fillRect(x, y, 1, 1); })); return c; })();
const any = (list) => list[Math.floor(Math.random() * list.length)];
function begin() { since = 0; burst = 0; const w = WEATHERS[card.weather]; bits = []; if (!w || state.reducedMotion && w[3] !== 'still') return; const [n, shape, colors, go, speed, px] = w; for (let i = 0; i < n * cl(W / 900, .55, 1); i++) bits.push({ go, s: sprite(shape, any(colors)), x: Math.random() * (card.weather === 'half' ? .47 : 1), y: go === 'still' ? Math.random() * .8 : go === 'cross' ? .06 + Math.random() * .5 : go === 'rise' ? 1.05 + Math.random() * 1.1 : -.05 - Math.random() * (go === 'rain' ? 1 : 1.2), v: speed * (.65 + Math.random() * .8), px: px * (.7 + Math.random() * .6) * cl(U * 1.3, .8, 1.5), r: Math.random() * 6.28, w: (Math.random() - .5) * 3, f: Math.random() * 6.28, late: Math.random() * 3 }); if (go === 'cross') bits.forEach((b, i) => { b.x = -.1 - i * .13; }); }
function rocket() { const x = .12 + Math.random() * .76, y = .1 + Math.random() * .34, color = any(['#ffd23f', '#ff6a6a', '#7ee0ff', '#fa6fe2', '#fff8e8', '#8df08a']); for (let i = 0; i < 30; i++) { const a = i / 30 * 6.283, v = .13 * (i % 2 ? 1 : .62); bits.push({ go: 'spark', s: sprite('dot', color), x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, px: 5 * cl(U * 1.3, .8, 1.4), age: 0, r: 0 }); } }
function weather(dt, s) {
  if (since < 0) return; since += dt; wc.clearRect(0, 0, W, H); const t = clock() - zero, stop = ONCE.includes(card.weather) && t > CARD + 1, dry = card.weather === 'rain' && t > ACTS[R + 1].to + 4;
  if (card.weather === 'fireworks' && !state.reducedMotion && since > burst && since < 26) { rocket(); burst = since + (since < 12 ? .55 : 1.5) + Math.random() * .5; }
  bits = bits.filter((b) => {
    let a = 1, sx = 1; const k = Math.min(W, H) / H;
    if (b.go === 'fall') { b.y += b.v * dt; b.x += Math.sin(s * 1.3 + b.f) * .012 * dt; b.r += b.w * dt; sx = Math.cos(s * 4 + b.f); if (b.y > 1.05) { if (stop) return false; b.y = -.05; } }
    else if (b.go === 'sway') { b.y += b.v * dt; b.x += Math.sin(s * .9 + b.f) * .03 * dt; b.r += b.w * .3 * dt; if (b.y > 1.05) b.y = -.05; }
    else if (b.go === 'rise') { b.y -= b.v * dt; b.x += Math.sin(s * .8 + b.f) * .02 * dt; b.r = Math.sin(s * .9 + b.f) * .16; if (b.y < -.08) b.y = 1.06; }
    else if (b.go === 'rain') { b.y += b.v * dt; b.r = 0; if (b.y > 1.05) { if (dry) return false; b.y = -.05; } }
    else if (b.go === 'cross') { b.x += b.v * dt; b.y += Math.sin(s * 1.4 + b.f) * .03 * dt; b.r = card.weather === 'planes' ? -.16 + Math.sin(s + b.f) * .1 : 0; sx = 1; if (b.x > 1.1) b.x = -.12; }
    else if (b.go === 'still') { a = Math.max(0, Math.sin(s * .9 + b.f)) * cl(since - b.late); b.r = 0; }
    else if (b.go === 'spark') { b.age += dt; b.vx *= Math.pow(.25, dt); b.vy = b.vy * Math.pow(.25, dt) + .05 * dt; b.x += b.vx * k * dt * 1.6; b.y += b.vy * dt * 1.6; a = cl(1.5 - b.age); if (!a) return false; }
    const w = b.s.width * b.px, flap = card.weather === 'bats' ? .62 + .38 * Math.sin(s * 13 + b.f) : 1, h = b.s.height * b.px * flap; wc.save(); wc.globalAlpha = a; wc.translate(b.x * W, b.y * H); wc.rotate(b.r); wc.scale(sx, 1); if (card.weather === 'lanterns') { const g = wc.createRadialGradient(0, 0, 0, 0, 0, w * 1.5); g.addColorStop(0, 'rgba(255,196,96,.4)'); g.addColorStop(1, 'rgba(255,196,96,0)'); wc.fillStyle = g; wc.fillRect(-w * 1.5, -w * 1.5, w * 3, w * 3); } wc.drawImage(b.s, -w / 2, -h / 2, w, h); wc.restore(); return true;
  });
}

/* ---- playing ---- */
let mode = 'card', score = [], sp = 0, act = -1, zero = 0, world = 0, last = 0, slow = 0, seen = 0, limiter = null; const hit = [0, 0, 0, 0, 0]; window.__hit = hit;
const bow = (p, v) => { for (const i of p == null ? [0, 1] : [p % 2]) FLOAT[i].nod = Math.max(FLOAT[i].nod, v); }; // each nods when it's their name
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
function clearStage() { spellBox.replaceChildren(); line = null; letters = []; guest = false; since = -1; bits = []; wc.clearRect(0, 0, W, H); act = -1; }
function play() { sound(); wall = false; stuck = performance.now(); score = compose(night.name); layout(); sp = 0; clearStage(); world = 0; mode = 'film'; zero = clock() + .05; document.body.dataset.mode = 'film'; state.rings3D.length = 0; }
/* late: the phone stuttered. Skip the sound, but still change rooms and light the letter. */
function fire(e, late) {
  const A = ACTS[e.a], lit = e.i >= 0 && spans[Math.min(e.i, spans.length - 1)];
  if (e.k === 'bed') { audio.startAmbient(A.id); hold(50); return; }
  if (e.k === 'room') { act = e.a; state.roomIdx = A.idx; spell(e.a); hold(A.drone); if (e.a) audio.startAmbient(A.id); return; }
  if (e.k === 'song') { guest = true; audio.stopHold(); lastWords(); begin(); bow(null, 1); return; }
  if (e.msg) { const n = Math.ceil(e.msg * letters.length); for (let i = 0; i < n; i++) letters[i].classList.add('on'); bow(e.p, .8); if (e.pop) { bow(1, 1.6); pair = Math.max(pair, .98); } }
  if (late) { if (lit) lit.classList.add('on'); return; }
  if (e.k === 'swell') { state.rings3D.push({ x: 0, y: 0, z: 0, r: .1, maxR: 1.55, age: 0, maxAge: 3, col: A.room.accent }); state.touchPulse = .7; state.touchX = state.touchY = .5; bow(null, .5); return; }
  audio.play(e.v, e.m, { pan: e.pan, vel: e.vel, bright: .7 }); if (e.soft || e.i === undefined && e.desk == null && !e.msg) return;
  let nx = .16 + .68 * (e.u ?? e.msg ?? .5), ny = .34 + .22 * (1 - (e.d ?? 4) / 8);
  if (e.desk != null) { hit[e.desk] = 1; bow(e.p, 1); nx = .5 + (e.desk - 2) * .36 * unit / W; ny = .5 + .36 * unit / H; }
  state.touchX = nx; state.touchY = ny; state.touchPulse = .8; state.rings3D.push({ x: (nx - .5) * 2.4, y: (ny - .5) * 1.5, z: (Math.random() - .5) * .7, r: .06, maxR: .78 + e.vel * .35, age: 0, maxAge: 2.6, col: A.room.accent }); if (state.rings3D.length > 26) state.rings3D.shift();
  if (A.id === 'bells') { const b = state.bells[Math.min(7, Math.floor((e.u ?? .5) * 7.99))]; b.vel += (Math.random() > .5 ? 1 : -1) * 3.2; b.glow = 1; }
  if (lit) { lit.classList.add('on'); bow(e.p, .6); }
}
function finish() { mode = 'after'; document.body.dataset.mode = 'after'; for (const s of letters) s.classList.add('on'); $('said-it').textContent = `${said(card)}, ${night.name}${night.from ? `. from ${night.from}` : ''}`; }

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
  const A = ACTS[Math.max(0, act)], want = mode === 'card' ? 0 : act < 0 ? 0 : sm((t - A.from) / 1) * (act > R ? 1 - .82 * sm((t - CARD + 1.6) / 2.2) : sm((A.to - t) / .8)); world += (want - world) * Math.min(1, dt * 9); fxCanvas.style.opacity = Math.max(mode === 'card' ? .5 : .12, world).toFixed(3);
  for (let i = 0; i < 5; i++) hit[i] *= Math.pow(.05, dt); if (mode === 'card' || act < 0) { fx.clearRect(0, 0, W, H); motes(dt, s); } else render3DWorld(room, dt, s, energy, b); weather(dt, s);
  const two = duo || guest ? 1 : 0; pair += (two - pair) * Math.min(1, dt * (duo ? 3.4 : 1.7)); if (Math.abs(pair - two) < .004) pair = two;
  float(0, t, s, dt, calm); float(1, t, s, dt, calm);
}
function float(i, t, s, dt, calm) {
  const o = FLOAT[i]; o.cv.hidden = o.glow.hidden = i === 1 && !pair; if (o.cv.hidden) return;
  const alone = along(KEYS, t), two = along(PAIR, t), bob = calm ? 0 : 1; let [, x, y, h, yaw, pit, lean, axis] = alone.map((v, k) => mix(v, two[k], sm(pair)));
  if (H > W && H < 720 && document.body.dataset.mode === 'make') { y = .115; h = mix(190, 172, pair); }
  if (i) { x = 2 * two[7] - two[1] + (duo ? 0 : (1 - sm(pair)) * .3); yaw = -yaw; lean = -lean; h *= mix(.7, 1, sm(pair)); s += 2.3; o.cv.style.opacity = o.glow.style.opacity = sm(pair).toFixed(3); }
  h *= U; o.nod = Math.max(0, o.nod - dt * 2.2); x = x * W + Math.sin(s * .61 + 1) * h * .022 * bob; y = y * H + (Math.sin(s * 1.05) * .030 - Math.sin(Math.min(1, o.nod) * Math.PI) * .032 * Math.max(1, o.nod * 1.6)) * h * bob; yaw += Math.sin(s * .47) * .07 * bob; lean += Math.sin(s * .73) * .022 * bob;
  const c = o.c, px = Math.round(Math.min(900, h * 1.25 * Math.max(DPR, 1.5))); if (o.cv.width !== px) { o.cv.width = o.cv.height = px; } c.clearRect(0, 0, px, px); drawNoun({ n: o.n, c, yTop: -.56, yaw, pitch: pit, fov: 2.286 * px, hw: px / 2, hh: px / 2 });
  const dim = .2 * (1 - sm((t - 8) / 22)); if (dim > .004) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = `rgba(22, 28, 50, ${dim.toFixed(3)})`; c.fillRect(0, 0, px, px); c.globalCompositeOperation = 'source-over'; } // a little darker at night
  const put = (el, k) => { el.style.width = el.style.height = (h * 2 * k).toFixed(1) + 'px'; return `translate(${(x - h * k).toFixed(1)}px,${(y - h * k).toFixed(1)}px)`; }; o.cv.style.transform = put(o.cv, .625) + ` rotate(${lean.toFixed(4)}rad)`; o.glow.style.transform = put(o.glow, 1.2);
}
function motes(dt, s) { for (const p of state.particles3D) { p.y += p.vy * dt * .5; if (p.y < -1.5) p.y = 1.5; const q = project3D(p.x + Math.sin(s * .4 + p.phase) * .1, p.y, p.z); fx.globalAlpha = .16; fx.fillStyle = '#fff6df'; fx.beginPath(); fx.arc(q.x, q.y, p.r * .7, 0, 7); fx.fill(); } fx.globalAlpha = 1; }

/* ---- touch the film and it plays along, in whatever key the night is in ---- */
function along2(nx, ny) { const A = ACTS[act], scale = A.room.scale; triggerAt(nx, ny, { isUser: true, vel: .5, forceMidi: scale[Math.min(scale.length - 1, Math.floor((nx * .72 + (1 - ny) * .28) * scale.length))] + A.move }); }
$('stage').addEventListener('pointerdown', (e) => { if (mode === 'card') return; sound(); if (act < 0) return; along2(e.clientX / W, e.clientY / H); });
addEventListener('keydown', (e) => { const n = e.key.length === 1 ? e.key.toLowerCase().charCodeAt(0) - 97 : -1; if (mode === 'card' || act < 0 || n < 0 || n > 25 || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return; along2(.12 + .76 * n / 25, .32 + .4 * ((n * 7) % 10) / 10); });
document.addEventListener('visibilitychange', () => { if (!audio.ctx || mode === 'card') return; if (document.hidden) audio.ctx.suspend(); else audio.ctx.resume().catch(() => {}); });

/* ---- the card, the maker, the link ---- */
const slug = (n) => encodeURIComponent(n.trim().replace(/ /g, '_')), box = document.body.dataset.box || '';
const linkFor = (n) => { const q = new URLSearchParams(); if (n.say !== 'night') q.set('say', n.say); if (n.from) q.set('from', n.from); return `https://pointcast.xyz/for/${slug(n.name)}${q.size ? '?' + q : ''}`; };
const company = () => { duo = castOf(document.body.dataset.mode === 'make' ? cleanName($('who').value).trim() : night.name).length > 1; };
function dress() { company(); card = cardOf(night.say); FLOAT[1].n = guestOf(card); route(); layout(); for (const el of document.querySelectorAll('[data-name]')) el.textContent = night.name; for (const el of document.querySelectorAll('[data-from]')) { el.textContent = night.from ? `from ${night.from}` : ''; } $('tune').textContent = card.song ? `the tune at the end is ${card.song}.` : ''; document.documentElement.style.setProperty('--big', bigFor(night.name) + 'px'); document.title = night.name ? `a small film for ${night.name}` : 'a small film for someone'; }
let made = false;
function show(view) { mode = 'card'; if (audio.ctx) { audio.stopHold(); audio.stopAmbient(); } clearStage(); document.body.dataset.mode = view; dress(); state.roomIdx = ACTS[0].idx; }
const read = () => ({ name: cleanName($('who').value).trim(), from: cleanName($('from').value).trim(), say: (document.querySelector('input[name=say]:checked') || {}).value || 'night' });
let typed = '';
/* a long name shrinks to fit the box it's typed in */
const fit = () => { const el = $('who'); el.style.fontSize = ''; if (el.value) el.style.fontSize = Math.max(17, sizeFor(el.value.toLowerCase(), el.clientWidth * .95, parseFloat(getComputedStyle(el).fontSize))) + 'px'; };
$('who').addEventListener('input', () => {
  const v = cleanName($('who').value); company();
  if (v.length > typed.length && v.startsWith(typed) && SINGS.test(v.at(-1)) && sound()) { const cast = singers(v), p = cast.length - 1, q = cast[p].notes.at(-1); if (q) { audio.play('cricket', 62 + (p ? 12 : 0) + PENT[q.d], { pan: p ? .35 : 0, vel: .5, bright: .7 }); state.touchX = .3 + .4 * Math.random(); state.touchY = .3; state.touchPulse = .8; bow(p, 1); } }
  typed = v; $('told').textContent = ''; fit();
});
for (const el of document.querySelectorAll('input[name=say]')) el.addEventListener('change', () => { FLOAT[1].n = guestOf(cardOf(el.value)); bow(1, 1); });
const ready = () => { const n = read(); if (!n.name) { $('told').textContent = 'who is it for?'; $('who').focus(); return null; } night = n; dress(); return n; };
$('make').addEventListener('submit', (e) => { e.preventDefault(); const n = ready(); if (!n) return; document.activeElement?.blur(); made = true; document.body.classList.add('made'); $('another').textContent = 'change it'; if (!document.body.dataset.preview) try { history.pushState(null, '', new URL(linkFor(n)).pathname + new URL(linkFor(n)).search); } catch {} setTimeout(play, 120); });
async function send(told) {
  const url = linkFor(night); if (document.body.dataset.preview) { told.textContent = 'sending switches on when this is live. for now you can watch it here.'; return; }
  try { if (navigator.share && matchMedia('(pointer:coarse)').matches) { await navigator.share({ title: `a small film for ${night.name}`, url }); told.textContent = 'sent.'; return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(url); told.textContent = 'link copied. paste it to them.'; } catch { told.textContent = url; }
}
$('send').addEventListener('click', () => { if (ready()) send($('told')); }); $('send-now').addEventListener('click', () => send($('sent')));
$('play').addEventListener('click', play); $('again').addEventListener('click', play);
if (box) $('another').textContent = 'back to the box';
$('another').addEventListener('click', () => { if (box) { location.href = box; return; } if (!made) { $('who').value = ''; typed = ''; } $('told').textContent = $('sent').textContent = ''; show('make'); fit(); if (!document.body.dataset.preview) try { history.pushState(null, '', '/for/'); } catch {} });
$('mute').addEventListener('click', () => { audio.muted = !audio.muted; if (audio.master) audio.master.gain.setTargetAtTime(audio.muted ? 0 : audio.volume, audio.ctx.currentTime, .05); $('mute').setAttribute('aria-pressed', audio.muted); $('mute').textContent = audio.muted ? 'sound off' : 'sound on'; });
addEventListener('resize', () => { if (mode === 'card') dress(); else layout(); fit(); }); addEventListener('popstate', () => location.reload());
night = { name: cleanName(document.body.dataset.for).trim(), from: cleanName(document.body.dataset.by).trim(), say: card.id };
state.inRoom = true; state.autoConduct = false; state.openPlay = true; route(); state.roomIdx = ACTS[0].idx; for (const [k, c] of [['curColA', 'cA'], ['curColB', 'cB'], ['curColC', 'cC']]) state[k] = [...ACTS[0].room[c]];
show(night.name ? 'open' : 'make'); requestAnimationFrame(frame); document.fonts?.ready.then(() => { if (mode === 'card') dress(); });
})();
