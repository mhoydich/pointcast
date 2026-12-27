// Leave it? — ten hard balls at your chest, and where each of them was going.
//
// Feet, seconds. You're at the kitchen line on the near side. x runs -10 to +10 (left to right),
// y runs -22 (your baseline) to +22 (theirs), z is up. The flight is the one In or out? uses:
// 0.92 ounces, 40 holes, sea-level air, a little topspin, and no wind.

export const BALL_R = 1.46 / 12;
export const YOU_Y = -7; // where the ball and your paddle would meet
export const BASE = -22; // the outer edge of your baseline
const G = 32.174;
const DRAG = 0.0118; // per foot
const LIFT = 0.0042; // topspin pulls a ball down
const BOUNCE_Z = 0.62;
const BOUNCE_R = 0.7;
const DT = 1 / 240;
const MPH = 1.46667;

export function hashSeed(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/** One flight, straight ahead: r along the ground, z up, from height z0 until it touches down. */
export function fly(z0, v0, pitch, spin) {
  let r = 0;
  let z = z0;
  let vr = v0 * Math.cos(pitch);
  let vz = v0 * Math.sin(pitch);
  const pts = [r, z];
  let t = 0;
  let top = { r: 0, z: z0, t: 0 };
  for (let i = 0; i < 2400; i += 1) {
    const v = Math.hypot(vr, vz);
    const ar = -DRAG * v * vr + spin * LIFT * v * vz;
    const az = -G - DRAG * v * vz - spin * LIFT * v * vr;
    const nr = r + vr * DT + 0.5 * ar * DT * DT;
    const nz = z + vz * DT + 0.5 * az * DT * DT;
    vr += ar * DT;
    vz += az * DT;
    if (nz <= BALL_R && vz < 0) {
      const f = clamp((z - BALL_R) / Math.max(1e-9, z - nz), 0, 1);
      return { pts, top, tEnd: t + f * DT, rEnd: r + (nr - r) * f, vr, vz };
    }
    r = nr;
    z = nz;
    t += DT;
    pts.push(r, z);
    if (z > top.z) top = { r, z, t };
  }
  return { pts, top, tEnd: t, rEnd: r, vr, vz };
}

/** Where it is, and which way it's going, as it crosses distance r. */
function crossing(f, r) {
  const p = f.pts;
  for (let i = 2; i < p.length; i += 2) {
    if (p[i] >= r) {
      const k = (r - p[i - 2]) / Math.max(1e-9, p[i] - p[i - 2]);
      return { z: p[i - 1] + (p[i + 1] - p[i - 1]) * k, t: ((i / 2) - 1 + k) * DT, vz: (p[i + 1] - p[i - 1]) / DT };
    }
  }
  return null;
}

/** How far up or down to aim so a ball at this speed comes down `dist` feet away. */
function solvePitch(z0, v0, dist, spin) {
  let lo = -0.32;
  let hi = 0.62;
  let a = fly(z0, v0, lo, spin).rEnd - dist;
  let b = fly(z0, v0, hi, spin).rEnd - dist;
  if (a > 0 || b < 0) return null;
  // False position, with the stuck end halved so it can't crawl.
  let side = 0;
  for (let i = 0; i < 24; i += 1) {
    const mid = (lo * b - hi * a) / (b - a);
    const m = fly(z0, v0, mid, spin).rEnd - dist;
    if (Math.abs(m) < 0.004) return mid;
    if (m < 0) {
      lo = mid;
      a = m;
      if (side === -1) b /= 2;
      side = -1;
    } else {
      hi = mid;
      b = m;
      if (side === 1) a /= 2;
      side = 1;
    }
  }
  return (lo + hi) / 2;
}

/** The whole path in 3D: the flight, then two bounces. */
function lay(H, L, f) {
  const dist = Math.hypot(L[0] - H[0], L[1] - H[1]);
  const ux = (L[0] - H[0]) / dist;
  const uy = (L[1] - H[1]) / dist;
  const k = dist / f.rEnd; // nudge the last hundredth so it touches down exactly there
  const leg = (fl, r0, t0, scale) => {
    const n = fl.pts.length / 2;
    const p = new Float32Array(n * 3);
    for (let i = 0; i < n; i += 1) {
      const r = r0 + fl.pts[i * 2] * scale;
      p[i * 3] = H[0] + ux * r;
      p[i * 3 + 1] = H[1] + uy * r;
      p[i * 3 + 2] = fl.pts[i * 2 + 1];
    }
    const re = r0 + fl.rEnd * scale;
    return { t0, t1: t0 + fl.tEnd, p, end: [H[0] + ux * re, H[1] + uy * re, BALL_R], re };
  };
  const legs = [leg(f, 0, 0, k)];
  let vr = f.vr * BOUNCE_R;
  let vz = -f.vz * BOUNCE_Z;
  for (let b = 0; b < 2; b += 1) {
    const g = fly(BALL_R + 1e-4, Math.hypot(vr, vz), Math.atan2(vz, vr), 0);
    const last = legs[legs.length - 1];
    legs.push(leg(g, last.re, last.t1, 1));
    vr = g.vr * BOUNCE_R;
    vz = -g.vz * BOUNCE_Z;
  }
  return { legs, ux, uy, k, tBounce: f.tEnd, tDead: legs[1].t1, speedLand: Math.hypot(f.vr, f.vz) };
}

/** Where the ball's middle is, t seconds after it was hit. */
export function ballAt(path, t, out = [0, 0, 0]) {
  const legs = path.legs;
  let L = legs[0];
  for (let i = 0; i < legs.length; i += 1) {
    L = legs[i];
    if (t <= L.t1) break;
  }
  const local = clamp(t - L.t0, 0, L.t1 - L.t0);
  const n = L.p.length / 3;
  const f = local / DT;
  const i = Math.min(n - 1, Math.floor(f));
  const j = i + 1;
  const a = i * 3;
  let nx;
  let ny;
  let nz;
  let u;
  if (j < n) {
    nx = L.p[j * 3];
    ny = L.p[j * 3 + 1];
    nz = L.p[j * 3 + 2];
    u = f - i;
  } else {
    [nx, ny, nz] = L.end;
    const left = (L.t1 - L.t0) - i * DT;
    u = left > 1e-6 ? (local - i * DT) / left : 1;
  }
  out[0] = L.p[a] + (nx - L.p[a]) * u;
  out[1] = L.p[a + 1] + (ny - L.p[a + 1]) * u;
  out[2] = Math.max(BALL_R, L.p[a + 2] + (nz - L.p[a + 2]) * u);
  return out;
}

// Who's hitting it, from where. "drive" is their baseline, "mid" is on the way in, "hands" is
// kitchen line to kitchen line.
const ORDERS = [
  ['drive', 'mid', 'hands', 'drive', 'mid', 'hands', 'drive', 'hands', 'mid', 'hands'],
  ['mid', 'drive', 'hands', 'mid', 'hands', 'drive', 'hands', 'mid', 'drive', 'hands'],
  ['drive', 'hands', 'mid', 'drive', 'hands', 'mid', 'hands', 'drive', 'mid', 'hands'],
];

const FROM = {
  drive: { y: [17.5, 22], mph: [40, 52], z: [1.3, 3.4], spin: [0.2, 1.2] },
  mid: { y: [10.5, 15.5], mph: [33, 46], z: [1.0, 3.8], spin: [0.1, 1.0] },
  hands: { y: [7.3, 8.6], mph: [30, 41], z: [1.1, 4.3], spin: [0, 0.7] },
};

/**
 * One ball. `want` is where it was going: 'climb' (long, and still going up when it reached you),
 * 'high' (long, but already coming down), or 'in'. `hard` runs 0 (ball one) to 1 (ball ten).
 */
function makeBall(random, kind, want, hard, index) {
  const pick = (a, b) => a + random() * (b - a);
  const K = FROM[kind];
  const eye = [4.4, -8.3, 5.35];
  for (let tries = 0; tries < 900; tries += 1) {
    const loose = tries > 500; // after a lot of misses, stop being fussy about how close it was
    const H = [pick(-6.4, 6.4), pick(...K.y), pick(...K.z)];
    const mph = pick(...K.mph);
    const spin = pick(...K.spin);
    const off = want === 'in'
      ? pick(lerp(4, 0.7, loose ? 0 : hard), lerp(9, 3.4, loose ? 0 : hard))
      : -pick(lerp(3.5, 0.5, loose ? 0 : hard), lerp(9, want === 'climb' ? 6 : 2.6, loose ? 0 : hard));
    const at = [eye[0] + pick(-0.7, 1.35), YOU_Y];
    const Ly = BASE + off;
    const k = (Ly - H[1]) / (at[1] - H[1]);
    const L = [H[0] + (at[0] - H[0]) * k, Ly, 0];
    if (Math.abs(L[0]) > 9.2) continue;
    const dist = Math.hypot(L[0] - H[0], L[1] - H[1]);
    const pitch = solvePitch(H[2], mph * MPH, dist, spin);
    if (pitch === null) continue;
    const f = fly(H[2], mph * MPH, pitch, spin);
    const uy = Math.abs(L[1] - H[1]) / dist;
    const net = crossing(f, H[1] / uy);
    const you = crossing(f, (H[1] - YOU_Y) / uy);
    if (!net || !you) continue;
    const netX = H[0] + (at[0] - H[0]) * (H[1] / (H[1] - YOU_Y));
    const clear = net.z - (34 / 12 + (2 / 12) * Math.min(1, Math.abs(netX) / 11)) - BALL_R;
    if (clear < 0.12 || you.z < 2.1 || you.z > 5.9) continue;
    if (want === 'climb' && you.vz < 1.2) continue;
    if (want === 'high' && (you.vz > -1.2 || you.z < 3.75)) continue;
    if (want === 'in' && you.vz > -1.5) continue;
    const path = lay(H, L, f);
    const topY = H[1] - uy * f.top.r;
    const stop = you.t * lerp(0.88, 0.5, hard);
    return {
      index, kind, want, out: off < 0, off, hit: H, contact: L, eye, mph, spin, path,
      tYou: you.t, zYou: you.z, vzYou: you.vz, climbing: you.vz > 0, stop,
      top: { t: f.top.t, y: topY, z: f.top.z }, clear, line: 'baseline', look: [1, 0],
    };
  }
  return null;
}

/** The ten for a seed. Same words in, same ten out, on every phone. */
export function makeSet(seedText) {
  const random = rng(hashSeed(`leave-it/${seedText}`));
  const order = ORDERS[Math.floor(random() * ORDERS.length)];
  // Three or four climb and go long, one or two go long on the way down, the rest are good.
  const climbs = random() < 0.5 ? 3 : 4;
  const highs = random() < 0.5 ? 1 : 2;
  const bag = [...Array(climbs).fill('climb'), ...Array(highs).fill('high')];
  while (bag.length < 10) bag.push('in');
  let wants = bag;
  for (let tries = 0; tries < 400; tries += 1) {
    const w = bag.slice();
    for (let i = 9; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [w[i], w[j]] = [w[j], w[i]];
    }
    const outs = w.map((x) => x !== 'in');
    let run = 1;
    let worst = 1;
    for (let i = 1; i < 10; i += 1) {
      run = outs[i] === outs[i - 1] ? run + 1 : 1;
      worst = Math.max(worst, run);
    }
    // One of each to start with, no long runs, and nobody climbs from their own baseline for long.
    if (outs[0] !== outs[1] && worst <= 3 && !w.slice(0, 3).includes('high') && w.slice(0, 3).includes('climb')) {
      const ok = w.every((x, i) => x !== 'climb' || order[i] !== 'drive');
      if (ok) {
        wants = w;
        break;
      }
    }
  }
  const balls = [];
  for (let i = 0; i < 10; i += 1) {
    const hard = i / 9;
    let kind = order[i];
    if (wants[i] === 'climb' && kind === 'drive') kind = 'mid';
    balls.push(makeBall(random, kind, wants[i], hard, i) || makeBall(random, 'mid', wants[i], 0.3, i));
  }
  return balls;
}

export function localDay(now = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}

/** "14 inches", "3 feet 2", "6 feet". */
export function howFar(feet) {
  const inches = Math.max(1, Math.round(Math.abs(feet) * 12));
  if (inches < 24) return inches === 1 ? 'an inch' : `${inches} inches`;
  const f = Math.floor(inches / 12);
  const i = inches % 12;
  return i ? `${f} feet ${i}` : `${f} feet`;
}
