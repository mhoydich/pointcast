// Float. A pound of sand, one breath, one night, and then the sea. The hand does a little and time does the rest.
import picture, { radii, level } from './picture.js';
import voice from './sound.js';

const RATE = 300, LEAST = 1.2, MOST = 8, HELP = 5; // milliliters of breath a second, and how many seconds of it: at least, at most, and when the room does it for you
const POUND = 453.6, SEA = 1.025, G = 981; // grams, grams in a milliliter of sea water, centimeters per second per second
const NIGHT = -13, DEEP = -27; // how far down the sand is: from where you're sitting, and once the sea has lifted you too
const mix = (a, b, k) => a + (b - a) * k, ease = (k) => k * k * (3 - 2 * k), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), slow = (v, to, dt, secs) => v + (to - v) * (1 - Math.exp(-dt / secs));
const along = (keys, t) => { let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++; const [a, x] = keys[i], [b, y] = keys[i + 1]; return mix(x, y, clamp((t - a) / (b - a))); };
// one night, by the second: how light it is, where the sea is, how far down the sand is
const DAY = [[2.6, 0], [4.6, .26], [6.4, .5], [7.2, .57], [11.2, .82], [13.2, 1]], TIDE = [[8.3, -19], [11.8, -13.7], [13.7, -12.3], [15.2, -10.6], [19, 0]], FLOOR = [[16.6, NIGHT], [20.8, DEEP]], MORNING = 13.2, DONE = 19.8;

/* ---------- which way the ball is turned: [x, y, z, w] ---------- */
const times = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const roll = (q, w, dt) => { const a = Math.hypot(...w) * dt; if (a < 1e-7) return q; const k = Math.sin(a / 2) / a * dt, r = times([w[0] * k, w[1] * k, w[2] * k, Math.cos(a / 2)], q), n = Math.hypot(...r); return r.map((v) => v / n); };
const button = (q) => [2 * (q[0] * q[1] - q[2] * q[3]), 1 - 2 * (q[0] * q[0] + q[2] * q[2]), 2 * (q[1] * q[2] + q[0] * q[3])]; // where the seal points

/* ---------- a ball of glass in the sea ---------- */
const cap = (h, R) => { h = clamp(h, 0, 2 * R); return Math.PI * h * h * (3 * R - h) / 3; }; // milliliters of it that are under, when h centimeters are
export function draft(V) { const [, R] = radii(V); if (cap(2 * R, R) * SEA <= POUND) return 2 * R; let lo = 0, hi = 2 * R; for (let i = 0; i < 40; i++) { const h = (lo + hi) / 2; cap(h, R) * SEA < POUND ? lo = h : hi = h; } return lo; } // how deep it sits
export const push = (V) => cap(2 * radii(V)[1], radii(V)[1]) * SEA - POUND; // grams it pushes back with when it's right under
export const need = POUND / SEA - POUND / 2.5; // milliliters of air a pound of glass needs, to float at all

/* ---------- what a link carries: how long (if it was somebody's own), which glass, which day. No names ---------- */
const stamp = (d) => d.getFullYear() * 1e4 + (d.getMonth() + 1) * 100 + d.getDate();
export const link = (base, { secs, helped, glass, day }) => base + '#breath=' + (helped ? '' : secs.toFixed(1) + '-') + glass + '-' + day;
export function read(hash) { const m = /^#breath=(?:(\d\.\d)-)?(\d{1,4})-(\d{8})$/.exec(String(hash || '')); return m ? { secs: m[1] ? clamp(+m[1], LEAST, MOST) : HELP, helped: !m[1], glass: +m[2], day: +m[3] } : null; }
export function when(day, now = new Date()) { // 'today', 'yesterday', 'Monday', 'December 28', 'December 28, 2026', or nothing if it can't be right
  const y = Math.floor(day / 1e4), d = new Date(y, Math.floor(day / 100) % 100 - 1, day % 100, 12); if (stamp(d) !== day) return ''; const ago = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12) - d) / 864e5);
  if (ago < -1 || y < 2026) return ''; if (ago < 1) return 'today'; if (ago === 1) return 'yesterday'; // somebody further east can be a day ahead of you
  return d.toLocaleDateString('en-US', ago < 7 ? { weekday: 'long' } : y === now.getFullYear() ? { month: 'long', day: 'numeric' } : { month: 'long', day: 'numeric', year: 'numeric' });
}

export default function scene(S) {
  const W = S.words, L = W.lines, pic = picture(S), s = {};
  let stage = 'sand', clock = 0, told = {}, left = 0, queue = null, snd = null, hand = null, keys = false, gift = null; // gift: what came in the link
  let secs = 0, flow = 0, tries = 0, alone = false, idle = 0, was = 0, heat0 = 0, y0 = 0, cooling = -1, night = 0, vy = 0, vx = 0, turning = [0, 0, 0], sunk = false, up = 0, pushes = 0, after = null, timers = []; // timers run on the room's own clock, so they stop when it does
  let woken = false, helped = false, helping = false, short = 0, leaving = false, round = 0, back = false; // a gift that's been touched; a breath the room finished; a push it's finishing; how many were too short; between Again and the sand; which time round; somebody's waiting for this one
  let now = 0, safe = 0, gone = -9, next = null, spoken = {}, wont = 0, heard = 0, mine = false; // the story's own clock, which stops while you read; until when a line can't be taken away; when the last one went; what's waiting; what's been said; how often it wouldn't stay down, said and seen; it's under because of you
  const named = S.canvas.getAttribute?.('aria-label') || '', name = (picture) => S.canvas.setAttribute?.('aria-label', named.replace(W.picture, picture)); // what a screen reader says the picture is
  const show = (text, time = 0, then = null, least = 0) => { if (now < safe) { next = [text, time, then, least]; return; } next = null; if (S.said) gone = now; safe = now + (least && least + (now - gone < .5 ? .5 : 0)); S.say(text); left = time; queue = then; }, tell = (k) => (spoken[k] ? false : (spoken[k] = true)), hush = () => { left = safe = 0; queue = next = null; }, go = (n) => { stage = n; clock = 0; told = {}; idle = 0; S.track('stage', n); if (n === 'sand') name(W.picture); if (n === 'afloat') name(W.afloat); }, once = (k) => (told[k] ? false : (told[k] = true)), cue = (n, v) => snd?.cue(n, v), size = () => radii(s.V)[1], rest = () => s.bed + size() - .15, blink = (fn) => { after = fn; }; // dark for a moment, something changes, and light again

  function lay() { Object.assign(s, { t: s.t || 0, eyes: 1.25, turn: 0, wheel: 0, day: 0, bed: NIGHT, L: -19, wave: .25, melt: 0, hot: 290, gather: 0, V: 0, x: 0, y: 2, q: [0, 0, 0, 1], neck: 1, pipe: 0, made: 0, press: 0, touch: [0, 0, 99], ring: [0, 99, 0], splash: [0, 99, 0], glass: S.still ? 4821 : Math.floor(Math.random() * 1e4), dim: s.dim || 0 }); secs = flow = tries = night = vy = vx = pushes = up = 0; alone = sunk = mine = helped = helping = false; short = wont = heard = 0; spoken = {}; cooling = -1; turning = [0, 0, 0]; hand = null; }
  function morning() { Object.assign(s, { eyes: 1, turn: 2.3, wheel: 0, day: 1, bed: DEEP, L: 0, wave: .3, melt: 1, gather: 1, hot: 290, neck: 0, pipe: 99, made: 1 }); s.y = size() - draft(s.V); s.x = 0; vy = vx = 0; } // afloat, with the night behind it
  const holdline = () => (keys ? L.holdkey : L.hold), pushline = () => (keys ? L.pushkey : L.push);

  /* ---------- the story ---------- */
  const PLAY = {
    sand() {},
    melt() { const k = clamp(clock / 3.9); s.melt = ease(k) * .6 + k * k * .4; s.hot = 290 + 1160 * ease(clamp(k * 1.2)); if (clock > 2.3 && once('how')) show(L.melt, 3); if (k >= 1) go('gather'); },
    gather() { s.gather = along([[0, 0], [1.15, .35], [2.05, .6], [3.6, 1]], clock); s.hot = mix(1450, 1400, clamp(clock / 3.6)); if (s.gather >= .35 && once('meet')) cue('gather'); turning = [0, 1.1 * ease(clamp(clock)), 0]; if (s.gather > .84 && once('hold')) show(holdline()); if (clock >= 3.6) { s.gather = 1; go('breath'); } },
    breath(dt) {
      if (hand && !hand.ready && clock > 1) hand.ready = true; // it was down already, so it counts
      const blow = (hand?.ready || alone) && secs < MOST; if (blow !== !!was) { was = blow; cue('puff', blow); if (blow) show(''); } flow = slow(flow, blow ? 1 : 0, dt, blow ? .13 : .06); secs = Math.min(MOST, secs + dt * flow); s.V = RATE * secs; s.hot = 1400 - 32 * secs + 1.35 * secs * secs; s.y = 2 - .19 * (size() - 3.5); idle = blow ? 0 : idle + dt;
      if (blow && secs > 3.7 && !helped && once('all')) show(L.all, 2.3); if (secs >= MOST - .02) { show(L.plenty, 2); return seal(); } if (alone && secs >= HELP) { secs = HELP; helped = true; return seal(); }
      if (idle > 9 && !secs && once('cold')) show(L.cold, 4.4, holdline());
    },
    seal() { // down onto the sand, then the pipe turns away and the neck closes
      const t = clock, k = ease(clamp((t - .45) / 1.65)), p = clamp((t - 2.15) / 1.4); s.y = mix(y0, rest(), k); s.hot = mix(heat0, 1190, clamp(t / 3.45)); turning = [0, 1.1 * (1 - k), 0];
      if (k >= 1 && once('set')) { cue('set'); S.buzz(14); } s.neck = 1 - p ** 1.5; s.pipe = 3.4 * p * p + (p < 1 ? 0 : 70 * (t - 3.55) ** 2 + 5 * (t - 3.55)); if (p > .93 && once('shut')) { cue('seal'); show(L.sealed, 3.4, null, 2.8); cooling = 0; } s.made = ease(clamp((t - 3.7) / 1.9)); if (t > 5.65) go('cool');
    },
    cool() { if (cooling > 4 && once('wait')) show(L.wait, 3); if (cooling > 7.6 && once('night')) show(L.night, 3.4); if (cooling > 7.8) go('night'); },
    night(dt) {
      if (S.calm) { // no wheeling stars and no rising water: a blink, and it's morning. Another, and it's afloat
        if (clock > 1.8 && once('a')) blink(() => { night = MORNING; s.turn = 2.3; }); if (night >= MORNING && !s.dim && once('b')) { show(L.through); clock = 0; told.c = false; } if (told.b && clock > 3.2 && !told.d) { told.d = true; blink(() => { night = DONE; morning(); show(L.isnt, 3, null, 2.2); }); } if (night >= DONE && !s.dim) return go('afloat');
      } else { night += dt; if (night >= DONE) { Object.assign(s, { day: 1, L: 0, wheel: 0 }); return go('afloat'); } }
      s.wheel = S.calm ? 0 : .53 * ease(clamp(night / 1.5)) * (1 - ease(clamp((night - 4.3) / 1.9))); s.turn += s.wheel * dt; s.day = night >= DONE ? 1 : slow(s.day, along(DAY, night), dt, .4); if (S.calm && night >= MORNING) s.day = 1;
      s.L = along(TIDE, night) + (night > 8.8 ? .42 * Math.sin((night - 8.8) * 1.9) * clamp((night - 8.8) / 2) * clamp((16.8 - night) / 3) : 0); s.bed = along(FLOOR, night); s.wave = slow(s.wave, night > 8 ? .45 : .25, dt, 1.5);
      if (s.day > .8 && !S.calm && once('empty')) show(L.through, 3.2); if (s.L - s.bed > draft(s.V) + .1 && once('lift')) { cue('lift'); if (!S.calm) show(L.isnt, 3, null, 2.2); }
    },
    afloat(dt) {
      s.bed = Math.max(DEEP, s.bed - 3.5 * dt); s.wave = slow(s.wave, .3, dt, 2.5); idle = hand ? 0 : idle + dt; if (gift && !woken) clock = 0;
      if (S.said === L.wont[0] && !S.finished && once('end')) timers.push([1.3, () => S.finished || finish()]); if (!pushes && idle > (gift ? 28 : 25) && once('keep')) { show(L.keep); finish(); }
    },
  };
  // What there is to say once it floats, each line once, and none before the last one's had its time. If you're quick, the picture comes first and the words catch up.
  function talk() {
    if (now < safe) return; const under = sunk && !!hand?.push, on = stage === 'afloat' && (!gift || woken), day = gift && when(gift.day), first = gift ? (day ? 3.6 : 1) : S.calm ? 2.4 : .4;
    if (day && on && !under && pushes === heard && !spoken.inside && clock > 1 && tell('day')) show(L.made(day), 0, null, 2.4);
    else if ((under || pushes > heard || (on && clock > first)) && tell('inside')) show(gift ? (helped ? L.still : L.them(secs)) : helped ? L.helped : L.inside(secs), 0, null, 3.6);
    else if (under && tell('breath')) show(gift || helped ? L.there : L.breath, 0, null, 2.3);
    else if (pushes > heard && !under) { heard = pushes; if (wont < L.wont.length) show(L.wont[wont], wont ? 3.4 : 0, null, wont ? 0 : 2.4); wont++; }
    else if (on && clock > first + 4.6 && !pushes && !sunk && !hand && tell('push')) show(pushline());
  }
  function seal() {
    flow = 0; was = 0; alone = false; cue('puff', false); y0 = s.y; heat0 = s.hot;
    // A release can qualify just shy of LEAST while air is still flowing.
    // Seal the same size that the recipient will see after opening the link.
    secs = clamp(Math.round(secs * 10) / 10, LEAST, MOST); s.V = RATE * secs;
    if (S.said === L.all) show('');
    go('seal'); S.awake(true);
  }

  /* ---------- the sea, and a hand that pushes ---------- */
  const floats = () => stage === 'afloat' || (stage === 'night' && night > 15 && s.L - s.bed > draft(s.V));
  function water(dt) {
    const R = size(), calm = S.calm, sea = level(s);
    const n = Math.max(1, Math.ceil(dt * 260)), d = dt / n; let to = 0; if (hand?.push) { const h = hand, go = ease(clamp((s.t - h.since) / 1.05)), low = sea - R - 1.5 - push(s.V) * G / 7.7e5; to = Math.max(low - 3, Math.min(h.y - h.down, mix(h.y, low, go))); }
    for (let i = 0; i < n; i++) {
      const h = sea - (s.y - R), under = cap(h, R), wide = h <= 0 ? 0 : h >= R ? R * R : h * (2 * R - h), mass = POUND + .5 * SEA * under; let f = (SEA * under - POUND) * G;
      f -= .5 * SEA * .36 * Math.PI * wide * Math.abs(vy) * vy + (h < 2 * R ? (calm ? 160 : 35) * SEA * Math.cbrt(under) ** 2 * vy : 0); // the water it shoulders aside, and the rings it sends out
      if (hand?.push && s.y > to) f += Math.min(0, -7.7e5 * (s.y - to) - 4.6e4 * vy); // a finger can push, but it can't pull
      vy += f / mass * d; s.y += vy * d; if (s.y < s.bed + R - .15) { s.y = s.bed + R - .15; vy = Math.max(0, vy); }
    }
    const off = hand?.push ? (s.x - hand.x) / R : 0, slip = off * Math.exp(-off * off); vx += (slip * 36 - s.x * 9 - vx * 2.2) * dt; s.x += vx * dt; // it would rather slide out sideways than go down, but never far: a push from beside it only pushes
    const top = s.y + R - sea, deep = top < -.35; if (deep && !sunk) { sunk = true; cue('under', Math.abs(vy)); S.buzz(20); s.ring = [s.x, 0, .45]; } if (sunk && hand?.push) mine = true;
    if (hand?.push && !hand.quiet && s.t - hand.since > .18) { hand.quiet = true; if (stage === 'afloat' && (S.said !== L.wont[0] || pushes > 1)) show(''); } // a push clears the words. A tap doesn't
    if (sunk && top > .2 && vy > 4) { sunk = false; const k = clamp(vy / 95); s.ring = [s.x, 0, calm ? .3 * k : k]; s.splash = [s.x, 0, calm ? 0 : k]; s.wave = Math.max(s.wave, calm ? 0 : .3 + .5 * k); cue('out', k); up = 1; if (mine && !leaving) pushes++; mine = false; }
    if (up && vy < -3 && top < 2 * R - draft(s.V) + .5) { up = 0; cue('back', clamp(-vy / 40)); } // back down where it floats
    // the seal is the heaviest place on it, so it ends up underneath
    const b = button(s.q), k = clamp((sea - s.bed - draft(s.V)) / 2); turning[0] += (b[2] * 3.2 * k - turning[0] * 1.1 + (hand?.push ? .25 * Math.sin(s.t * 2.3) : 0)) * dt; turning[2] += (-b[0] * 3.2 * k - turning[2] * 1.1 - slip * 2.2) * dt; turning[1] = slow(turning[1], .06 * k, dt, 2);
  }

  /* ---------- giving it away ---------- */
  let asked = -1e9; async function give() { // one sheet at a time, and an answer that comes back after Another breath is too late
    if (performance.now() - asked < 1000) return; asked = performance.now(); const mine = round, url = link(location.origin + location.pathname, { secs, helped, glass: s.glass, day: stamp(new Date()) }), r = await S.send({ title: 'Float', text: '', url }); if (mine !== round) return; safe = 0; // an answer to a press comes at once
    if (r === 'copied') show(W.copied, 2.6, L.sent); else if (r === 'shared') show(L.sent); else if (r === 'failed') { show(L.here); finish(url); }
  }
  function finish(url = '') { S.finished = true; S.awake(false); let box = null; if (url) { box = document.createElement('input'); Object.assign(box, { type: 'text', readOnly: true, value: url }); box.setAttribute('aria-label', L.here); box.addEventListener('focus', () => box.select()); } const more = { label: gift ? W.back : W.again, run: () => S.again() }; S.acts([box && { node: box }, !gift && { label: back ? W.reply : W.send, run: give }, more, { label: W.home, href: '../' }]); box?.focus({ preventScroll: true }); }

  // The bar is pale at night and dark once the sky is light, a good while before the sun. What's behind it changes slowly but the letters change at once, because halfway nobody could read them. The words stay pale: the sand and the sea are always darker than they are.
  let ink = ''; function light() { const at = (a, b) => Math.round(ease(clamp((s.day - a) / (b - a))) * 24) / 24, k = at(.34, .5), w = at(.86, 1); if (k + ' ' + w === ink) return; ink = k + ' ' + w; const c = (a, b, k) => a.map((v, i) => Math.round(mix(v, b[i], k))).join(','), css = document.documentElement.style; css.setProperty('--top', k < .56 ? '#f4eee2' : '#122228'); css.setProperty('--deep', (.22 + .4 * k).toFixed(2)); css.setProperty('--high', c([8, 12, 16], [226, 234, 238], k)); css.setProperty('--shade', c([10, 9, 9], [8, 30, 30], w)); }

  const point = (p) => { const m = pic.spot(s); return { x: s.x + (p.x - m.x) * m.cm, y: s.y - (p.y - m.y) * m.cm }; };
  function down(at) {
    if (leaving || helping) return;
    idle = 0; hand = { x: at.x, y: s.y, down: 0, since: s.t, ready: stage === 'breath' || (stage === 'gather' && s.gather > .5), push: false };
    if (stage === 'sand') { cue('tap'); show(''); s.touch = [at.x, at.y, 0]; go('melt'); } else if (stage === 'breath' && alone) { if (secs >= LEAST && !helped) seal(); }
    else if ((stage === 'cool' || (stage === 'night' && night < 2)) && Math.hypot(at.x - s.x, at.y - s.y) < size() * 1.15) { s.touch = [at.x, at.y, 0]; cue('hot'); show(L.hot, 1.9, !S.calm && (stage === 'night' || told.night) ? L.night : null); }
    else if (gift && !woken && floats()) { woken = true; clock = 0; show(''); vy -= S.calm ? 6 : 20; s.ring = [s.x, 0, S.calm ? .1 : .32]; s.touch = [at.x, at.y, 0]; cue('finger', true); } // the first touch only says hello, and it nods. It's also what lets a phone make a sound
    else if (floats()) { hand.push = true; s.touch = [at.x, at.y, 0]; cue('finger', true); }
  }
  function lift() {
    const h = hand; if (!h || helping) return; hand = null; if (stage === 'breath' && h.ready && !alone) { if (secs + .1 * flow >= LEAST) seal(); else if (tries++) alone = helped = true; else show(L.longer, 0, null, 2.2); } // twice too short: it carries on by itself, so nobody has to be able to hold. But then it isn't said to be yours
    if (h.push && !sunk && !pushes && spoken.push) { if (short++) { hand = h; helping = true; timers.push([1.6, () => { helping = false; lift(); }]); return; } show(s.t - h.since > .12 ? L.under : pushline()); } // the same kindness: the second short push carries on by itself. Before anybody's asked for one, a touch only bobs it
    if (h.push) cue('finger', false);
  }

  const api = {
    steady: true, // a second of breath is a second, on a slow phone too
    resize() { pic.resize?.(S.view); },
    update(dt) {
      const on = S.reading ? 0 : dt; // the story waits while you read. The sea doesn't
      s.t += dt; clock += on; now += on; s.level = S.calm ? s.L : undefined; if (next && now >= safe) show(...next); if (left > 0 && (left -= on) <= 0) { const q = queue; queue = null; gone = now; S.say(q || ''); if (q === L.night) left = 2.6; } for (const x of timers) x[0] -= on; const due = timers.filter((x) => x[0] <= 0); timers = timers.filter((x) => x[0] > 0); for (const x of due) x[1]();
      s.dim = clamp(s.dim + (after ? dt : -dt) / .75); if (after && s.dim >= 1) { const f = after; after = null; f(); }
      if (!leaving) { PLAY[stage](on); if (floats()) talk(); } s.touch[2] += dt; s.ring[1] += dt; s.splash[1] += dt; s.press = slow(s.press, hand?.push ? 1 : 0, dt, .12);
      if (cooling >= 0) { cooling += on; s.hot = Math.max(290, 290 + 900 * Math.exp(-((cooling / 10) ** 1.3))); const k = (t) => ease(clamp((t - 1.1) / 1.5)), a = (k(cooling) - k(cooling - on)) * .55; if (a > 0) s.q = roll(s.q, [a * .566, 0, -a * .824], 1); } // it settles into the sand, leaning a little
      s.eyes = slow(s.eyes, mix(s.hot > 600 ? 1 : 1.25, .25, ease(clamp((s.hot - 700) / 400))), dt, s.hot > 900 ? .9 : 2.6); if (stage === 'sand') s.eyes = 1.25; if (s.L > s.bed && stage !== 'sand') water(dt); s.q = roll(s.q, turning, dt); light(); snd?.frame(s, dt);
    },
    draw: () => pic.draw(s),
    press(p) { keys = false; down(point(p)); },
    move(p) { if (hand?.push && p.down) { const a = point(p); hand.x = a.x; hand.start = hand.start ?? a.y; hand.down = Math.max(hand.down, hand.start - a.y); s.touch = [a.x, a.y, s.touch[2]]; } },
    release() { lift(); },
    key(k, on) { keys = true; if (k === 'hand' || (k === 'down' && floats())) { if (on && !hand) down({ x: s.x + size() * .12, y: s.y + size() * .8 }); else if (!on) lift(); } else if (on && floats() && (k === 'left' || k === 'right')) { vx += k === 'left' ? -9 : 9; turning[2] += k === 'left' ? .5 : -.5; } },
    tap(on) { keys = false; if (on && stage === 'breath' && !hand && !alone) alone = true; else if (on && !hand) down({ x: s.x + size() * .12, y: s.y + size() * .8 }); else if (!on) lift(); }, // a screen reader's press: the breath goes on by itself till the next one
    hear(sound) { snd = voice(sound); if (stage === 'melt' && clock < 1) cue('tap'); if (hand?.push) cue('finger', true); if (was) cue('puff', true); },
    away(hidden) { if (hidden) lift(); },
    again() { back = !!gift; gift = null; timers = []; hush(); helping = false; round++; if (stage === 'sand') lay(); else { leaving = true; hand = null; blink(() => { leaving = false; lay(); go('sand'); snd?.fresh(); }); } if (typeof location === 'object' && location.hash) try { history.replaceState(null, '', location.pathname + location.search); } catch { /* fine */ } },
    // for pictures and tests: any moment, exactly
    pose(o) { after = null; timers = []; hush(); helping = leaving = false; if (o.secs) { secs = o.secs; s.V = RATE * secs; } if (o.stage) go(o.stage); if (o.stage === 'afloat') morning(); if (o.night !== undefined) { night = o.night; s.day = along(DAY, night); s.L = along(TIDE, night); s.bed = along(FLOOR, night); } Object.assign(s, { dim: 0 }, o.s || {}); if (o.told) Object.assign(told, o.told); light(); },
    where: () => pic.spot(s),
    get state() { return { stage, s, secs, night, pushes, vy, hand }; },
  };
  lay(); go('sand'); gift = typeof location === 'object' ? read(location.hash) : null;
  if (typeof location === 'object') addEventListener('hashchange', () => { if (read(location.hash)) location.reload(); }); // somebody's link, opened in a tab that already has the room
  if (gift) { secs = gift.secs; helped = gift.helped; s.V = RATE * secs; s.glass = gift.glass; s.q = roll([0, 0, 0, 1], [2.1, 0, -1.3], 1); morning(); go('afloat'); show(L.from); } // the page has already said it, if it could
  return api;
}
// a tap, six seconds of breath, a touch while it's hot, and two pushes
export const rehearse = [[1.5, 'press', .5, .62], [1.62, 'release', .5, .62], [11, 'press', .5, .45], [17.1, 'release', .5, .45], [26, 'press', .5, .6], [26.2, 'release', .5, .6], [58, 'press', .5, .35], [60, 'release', .5, .35], [64, 'key', 'hand', true], [66, 'key', 'hand', false]];
