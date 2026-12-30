// Third shot 2: today's five points, and the three shots that make one. No screen in here, so Node can check it.
//
// A third shot that lands gets you off the baseline. A fifth gets you to the kitchen. A seventh, from there, and you're in.

import {
  utcDayNumber, camYawDegFor, tapeHeight, clamp,
  BALL_R, KITCHEN_X, ATTACK_MIN_Z, COURT_HALF_W, FULL_DRAW_PX, CANCEL_DRAW_PX, AIM_DEG_PER_PX, AIM_MAX_DEG, SPIN_BASE, SPIN_PER_EASE_PX, SPIN_MAX,
} from './flight.js';

export const EPOCH = utcDayNumber('2026-12-30');
export const POINTS = 5;
export const STEPS = 3;

/** How a pull turns into a shot, from each of the three places. `out` is meters a second toward the net; `up` starts at `lift` and grows by `rise`. */
export const SHOTS = [
  { name: 'third', z: 0.75, out: 9, lift: 2, rise: 5 },
  { name: 'fifth', z: 0.45, out: 6.9, lift: 1.7, rise: 5.4 },
  { name: 'seventh', z: 0.42, out: 5.2, lift: 1.7, rise: 5 },
];

// Farther back and wider as the day goes on. Meters from the net, and from the middle.
const FROM = [
  { back: 6.0, wide: 0.5 },
  { back: 6.15, wide: 1.5 },
  { back: 6.3, wide: 2.2 },
  { back: 6.5, wide: 2.9 },
  { back: 6.7, wide: 3.3 },
];
const BREEZE = [0, 0, 0.55, 0.8, 1]; // how much of the day's wind has turned up by each point

export const WINDS = [
  { key: 'left', x: 0, y: -2.4, sign: 'Wind from the left' },
  { key: 'face', x: -1.15, y: 0, sign: 'Wind in your face' },
  { key: 'right', x: 0, y: 2.4, sign: 'Wind from the right' },
  { key: 'back', x: 1.0, y: 0, sign: 'Wind behind you' },
];

/** The same small shuffle everywhere, so everybody gets the same five. */
function roll(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Today's five points. Each has three places to hit from and a bit of wind. */
export function dailyFive(dateOrDay) {
  const day = typeof dateOrDay === 'number' ? dateOrDay : utcDayNumber(dateOrDay);
  const r = roll(day * 7919 + 11);
  const wind = WINDS[(((day - EPOCH) % WINDS.length) + WINDS.length) % WINDS.length];
  let side = r() < 0.5 ? 1 : -1;
  return FROM.map((from, i) => {
    if (i && r() < 0.68) side = -side;
    const wide = from.wide * side;
    // They push the next one somewhere else, to make you move.
    const second = clamp(wide * 0.35 + (r() * 2 - 1) * (0.7 + i * 0.28), -2.5, 2.5);
    const third = clamp(second * 0.4 + (r() * 2 - 1) * (0.6 + i * 0.25), -2.1, 2.1);
    const spots = [
      { x: -from.back, y: wide, z: SHOTS[0].z },
      { x: -(4.15 + i * 0.05), y: second, z: SHOTS[1].z },
      { x: -2.55, y: third, z: SHOTS[2].z },
    ].map((p) => ({ ...p, side: Math.sign(p.y) || 1 }));
    const k = BREEZE[i];
    return { index: i, spots, wind: k ? { x: wind.x * k, y: wind.y * k, key: wind.key, sign: wind.sign, k } : null };
  });
}

/** Turn a pull into a launch. The same thumb as the first game: how far back, how far across, and how much you eased off before letting go. */
export function pullToShot({ peak, release, across, scale = 1, step = 0 }) {
  const s = scale > 0 ? scale : 1;
  const px = peak / s;
  const shot = SHOTS[step];
  if (!Number.isFinite(px) || px < CANCEL_DRAW_PX) return { cancelled: true, d: 0, aimDeg: 0, vh: 0, vz: 0, spin: SPIN_BASE };
  const d = clamp(px / FULL_DRAW_PX, 0, 1);
  const eased = Math.max(0, px - release / s);
  return {
    cancelled: false,
    d,
    aimDeg: clamp((across / s) * AIM_DEG_PER_PX, -AIM_MAX_DEG, AIM_MAX_DEG),
    vh: d <= 0.8 ? shot.out : shot.out * (1 + 2.75 * (d - 0.8) * (d - 0.8)),
    vz: shot.lift + shot.rise * d,
    spin: clamp(SPIN_BASE + SPIN_PER_EASE_PX * eased, SPIN_BASE, SPIN_MAX),
  };
}

const COUNT = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven'];

/** Meters, the way somebody on a court would say it. */
export function say(meters) {
  const inches = Math.max(0, meters) / 0.0254;
  if (inches < 1) return 'Less than an inch';
  if (inches < 11.5) { const n = Math.round(inches); return `${COUNT[n]} inch${n === 1 ? '' : 'es'}`; }
  const feet = inches / 12;
  if (feet < 1.35) return 'A foot';
  if (feet < 1.8) return 'A foot and a half';
  const n = Math.round(feet);
  return n < COUNT.length ? `${COUNT[n]} feet` : 'A long way';
}

/** What happened, in two short lines. The second is always something you can use. */
export function verdict(flight, spot, step) {
  switch (flight.result) {
    case 'good': {
      const over = flight.netCross.z - BALL_R - tapeHeight(flight.netCross.y);
      return { good: true, word: ['That’ll do.', 'Again.', 'You’re in.'][step], sub: `${say(over)} over the tape.` };
    }
    case 'net': {
      const low = tapeHeight(flight.netCross.y) - (flight.netCross.z - BALL_R);
      return { good: false, word: 'Net.', sub: low > 0.36 ? 'A lot more.' : `${say(low)} low.` };
    }
    case 'long': return { good: false, word: 'Long.', sub: `${say(flight.bounce.x - KITCHEN_X)} past the kitchen.` };
    case 'putaway': return { good: false, word: 'Put away.', sub: `${say(flight.attackCross.z - ATTACK_MIN_Z)} too high.` };
    case 'wide': {
      const yaw = (camYawDegFor(spot) * Math.PI) / 180;
      const at = flight.bounce && Math.abs(flight.bounce.y) > COURT_HALF_W ? flight.bounce : flight.contact;
      const left = -(at.x - spot.x) * Math.sin(yaw) + (at.y - spot.y) * Math.cos(yaw);
      return { good: false, word: 'Wide.', sub: left >= 0 ? 'Aim a little right.' : 'Aim a little left.' };
    }
    default: return { good: false, word: 'Short.', sub: 'A little more.' };
  }
}

/** One line for the end. It never repeats the number. */
export function closing(points) {
  const got = points.map((p) => p.filter((s) => s.good).length);
  const lost = points.map((p) => p.find((s) => !s.good)).filter(Boolean);
  const all = got.filter((n) => n === STEPS).length;
  if (all === POINTS) return 'Every one. He’s asking if you want to play again tomorrow.';
  if (all === 0 && got.every((n) => n === 0)) return 'You never left the baseline. It’s nice back there.';
  const at = [0, 1, 2].map((k) => points.filter((p) => p.length === k + 1 && !p[k].good).length);
  const why = {};
  for (const s of lost) why[s.result] = (why[s.result] || 0) + 1;
  const [worst, n] = Object.entries(why).sort((a, b) => b[1] - a[1])[0] || [];
  if (at[2] >= 2) return 'You did the hard part, then got excited at the net.';
  if (n >= 2 && worst === 'putaway') return 'They liked the high ones. Keep it lower.';
  if (n >= 2 && worst === 'net') return 'The net’s been busy. A little more.';
  if (n >= 2 && worst === 'long') return 'Everything went a bit long. A little less.';
  if (at[0] >= 2) return 'Once you’re off the baseline you’re fine.';
  if (at[1] >= 2) return 'The fifth’s the one to work on. It’s the one nobody practices.';
  return 'Your partner says that was a good session.';
}

/** Five digits for the end of a link: how many steps you got on each point. */
export const pack = (points) => points.map((p) => p.filter((s) => s.good).length).join('');
export function unpack(text) {
  const m = /^#?([0-3]{5})$/.exec(text || '');
  return m ? [...m[1]].map(Number) : null;
}
