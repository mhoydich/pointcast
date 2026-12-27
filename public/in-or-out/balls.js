// In or out? — what lands where, and how it gets there.
//
// Feet, seconds. You stand on the near side. x runs -10 (left sideline) to +10 (right),
// y runs -22 (your baseline) to +22 (theirs), z is up. Lines are two inches wide and
// belong to the court, so a boundary is the OUTER edge of its line.
//
// A pickleball hardly flattens when it lands, so what counts is the spot where it touches,
// not the edge of the ball. `d` is that spot, in inches, measured in from the outer edge of
// the line: zero or more is in, less than zero is out.

export const BALL_R = 1.46 / 12; // 2.92 inches across, the middle of the legal range
export const LINE_W = 2 / 12;
export const KITCHEN = 7;
const G = 32.174;
const DRAG = 0.0118; // per foot: 0.92 oz, 40 holes, sea-level air
const LIFT = 0.0042; // topspin pulls a drive down
const BOUNCE_Z = 0.62;
const BOUNCE_R = 0.7;
const DT = 1 / 240;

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

/** One flight in the vertical plane, from height z0, until it comes down to the court. */
function fly(z0, v0, pitch, spin, stopAtR = Infinity) {
  let r = 0;
  let z = z0;
  let vr = v0 * Math.cos(pitch);
  let vz = v0 * Math.sin(pitch);
  const pts = [r, z];
  let t = 0;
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
      return { pts, tEnd: t + f * DT, rEnd: r + (nr - r) * f, vr, vz };
    }
    r = nr;
    z = nz;
    t += DT;
    pts.push(r, z);
    if (r > stopAtR) break;
  }
  return { pts, tEnd: t, rEnd: r, vr, vz };
}

/** Height of a flight as it crosses distance r. */
function heightAt(flight, r) {
  const p = flight.pts;
  for (let i = 2; i < p.length; i += 2) {
    if (p[i] >= r) {
      const f = (r - p[i - 2]) / Math.max(1e-9, p[i] - p[i - 2]);
      return p[i - 1] + (p[i + 1] - p[i - 1]) * f;
    }
  }
  return 0;
}

/** Find the launch speed that lands a ball `dist` feet away for a given pitch. */
function solveSpeed(z0, pitch, dist, spin) {
  let lo = 6;
  let hi = 120;
  for (let i = 0; i < 44; i += 1) {
    const mid = (lo + hi) / 2;
    if (fly(z0, mid, pitch, spin).rEnd < dist) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Aim from H at B, clearing the net, no faster than vMax. Returns a sampled 3D flight. */
function aim(H, B, pitchDeg, spin, vMax) {
  const dx = B[0] - H[0];
  const dy = B[1] - H[1];
  const dist = Math.hypot(dx, dy);
  const netR = dist * Math.abs(H[1]) / Math.abs(dy);
  const netX = H[0] + dx * (netR / dist);
  const netZ = 34 / 12 + (2 / 12) * Math.min(1, Math.abs(netX) / 11);
  let pitch = (pitchDeg * Math.PI) / 180;
  let best = null;
  for (let k = 0; k < 60; k += 1) {
    const v0 = solveSpeed(H[2], pitch, dist, spin);
    const f = fly(H[2], v0, pitch, spin);
    const clear = heightAt(f, netR) - netZ - BALL_R;
    best = { f, v0, pitch, clear };
    if (clear > 0.16 && v0 <= vMax) break;
    pitch += (0.6 * Math.PI) / 180;
  }
  const ux = dx / dist;
  const uy = dy / dist;
  return { ...best, ux, uy, dist };
}

function build(H, B, pitchDeg, spin, vMax) {
  const a = aim(H, B, pitchDeg, spin, vMax);
  // Nudge the last hundredth so the ball touches down exactly on B.
  const k = a.dist / a.f.rEnd;
  const legs = [];
  const n = a.f.pts.length / 2;
  const p0 = new Float32Array(n * 3);
  for (let i = 0; i < n; i += 1) {
    const r = a.f.pts[i * 2] * k;
    p0[i * 3] = H[0] + a.ux * r;
    p0[i * 3 + 1] = H[1] + a.uy * r;
    p0[i * 3 + 2] = a.f.pts[i * 2 + 1];
  }
  legs.push({ t0: 0, t1: a.f.tEnd, p: p0, end: [B[0], B[1], BALL_R] });

  let vr = a.f.vr * BOUNCE_R;
  let vz = -a.f.vz * BOUNCE_Z;
  let r0 = a.dist;
  let t0 = a.f.tEnd;
  for (let b = 0; b < 3; b += 1) {
    const f = fly(BALL_R + 1e-4, Math.hypot(vr, vz), Math.atan2(vz, vr), 0);
    const m = f.pts.length / 2;
    const p = new Float32Array(m * 3);
    for (let i = 0; i < m; i += 1) {
      const r = r0 + f.pts[i * 2];
      p[i * 3] = H[0] + a.ux * r;
      p[i * 3 + 1] = H[1] + a.uy * r;
      p[i * 3 + 2] = f.pts[i * 2 + 1];
    }
    const re = r0 + f.rEnd;
    legs.push({ t0, t1: t0 + f.tEnd, p, end: [H[0] + a.ux * re, H[1] + a.uy * re, BALL_R] });
    r0 = re;
    t0 += f.tEnd;
    vr = f.vr * BOUNCE_R;
    vz = -f.vz * BOUNCE_Z;
  }
  const land = { vr: a.f.vr, vz: a.f.vz };
  return {
    legs,
    tBounce: a.f.tEnd,
    tDead: legs[1].t1,
    ux: a.ux,
    uy: a.uy,
    speedOff: a.v0,
    speedLand: Math.hypot(land.vr, land.vz),
    alongLand: land.vr,
    netClear: a.clear,
  };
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

const ORDERS = [
  ['side', 'deep', 'dink', 'deep', 'side', 'serve', 'lob', 'side', 'deep', 'side'],
  ['deep', 'side', 'dink', 'side', 'serve', 'deep', 'lob', 'deep', 'side', 'deep'],
  ['side', 'dink', 'deep', 'side', 'deep', 'serve', 'side', 'lob', 'deep', 'side'],
  ['deep', 'dink', 'side', 'lob', 'side', 'deep', 'serve', 'side', 'side', 'deep'],
];

/** Which of the ten are out: four, five or six of them, one in the first two, no long runs. */
function outPattern(random, teach) {
  const outs = [4, 5, 5, 6][Math.floor(random() * 4)];
  for (let tries = 0; tries < 400; tries += 1) {
    const p = new Array(10).fill(false);
    let left = outs;
    while (left > 0) {
      const i = Math.floor(random() * 10);
      if (!p[i]) {
        p[i] = true;
        left -= 1;
      }
    }
    let run = 1;
    let worst = 1;
    for (let i = 1; i < 10; i += 1) {
      run = p[i] === p[i - 1] ? run + 1 : 1;
      worst = Math.max(worst, run);
    }
    if (worst <= 3 && (!teach || p[0] !== p[1])) return p; // no pattern anybody could learn
  }
  return [true, false, false, true, false, true, true, false, false, true];
}

/** One ball. `hard` runs 0 (ball one) to 1 (ball ten). */
function makeBall(random, kind, isOut, hard, index) {
  const pick = (a, b) => a + random() * (b - a);
  const side = random() < 0.5 ? -1 : 1;
  const touch = pick(lerp(1.1, 0.08, hard), lerp(2.6, 0.7, hard)); // in: how far onto the line
  const day = pick(lerp(2.4, 0.35, hard), lerp(4.2, 1.2, hard)); // out: daylight past the ball's own width
  let d = isOut ? -(1.46 + day) : touch;
  let line;
  let B;
  let H;
  let eye;
  let look; // which way the replay looks along the line: a unit vector on the ground
  let path;

  if (kind === 'side') {
    line = side < 0 ? 'left' : 'right';
    const y = pick(-17, -10);
    B = [side * (10 - d / 12), y, 0];
    H = [-side * pick(1.5, 7.5), pick(8.5, 16), pick(2.6, 3.7)];
    eye = [side * (10 - pick(4.4, 6)), Math.max(-26.5, y - pick(5.6, 7.6)), 5.3];
    look = [0, 1];
    path = build(H, B, pick(3.5, 6), 1, lerp(52, 66, hard));
  } else if (kind === 'deep') {
    line = 'baseline';
    B = [pick(-7, 7), -22 + d / 12, 0];
    H = [pick(-7, 7), pick(8, 15.5), pick(2.7, 3.9)];
    const off = (B[0] > 0 ? -1 : 1) * pick(1.9, 3.4);
    eye = [clamp(B[0] + off, -8.6, 8.6), pick(-27, -26), 5.35];
    look = [Math.sign(off), 0];
    path = build(H, B, pick(4, 7), 1, lerp(54, 68, hard));
  } else if (kind === 'dink') {
    line = side < 0 ? 'left' : 'right';
    B = [side * (10 - d / 12), pick(-6, -3.2), 0];
    H = [-side * pick(1, 8), pick(7.2, 8.2), pick(1.1, 2)];
    eye = [side * (10 - pick(3.6, 4.8)), -9.2, 5.15];
    look = [0, 1];
    path = build(H, B, pick(30, 40), 0, 40);
  } else if (kind === 'lob') {
    line = 'baseline';
    B = [pick(-6, 6), -22 + d / 12, 0];
    H = [pick(-6, 6), pick(7.3, 8.6), pick(1.6, 2.6)];
    const off = (B[0] > 0 ? -1 : 1) * pick(1.6, 3);
    eye = [B[0] + off, pick(-15.6, -14.6), 5.25];
    look = [Math.sign(off), 0];
    path = build(H, B, pick(56, 61), 0, 60);
  } else {
    // A serve. The kitchen line is out on a serve and good on everything else.
    line = 'kitchen';
    const clear = pick(lerp(3.4, 1, hard), lerp(5, 2.4, hard));
    const onto = pick(lerp(0.9, 0.2, hard), lerp(1.9, 1.2, hard));
    d = isOut ? -onto : 1.46 + clear;
    B = [side * pick(2, 8), -KITCHEN - d / 12, 0];
    H = [-side * pick(1.5, 8), 22.6, pick(1.9, 2.4)];
    eye = [clamp(B[0] + pick(-1.6, 1.6), -8.5, 8.5), -20.5, 5.3];
    look = [B[0] > 0 ? -1 : 1, 0];
    path = build(H, B, pick(24, 30), 0, 60);
  }

  return { index, kind, line, side, d, out: isOut, contact: B, hit: H, eye, look, path, hitter: random() < 0.5 ? 0 : 1 };
}

/** The ten balls for a seed. Same words in, same ten out, on every phone. */
export function makeSet(seedText, { hardFrom = 0, hardTo = 1, count = 10, teach = false } = {}) {
  const random = rng(hashSeed(`in-or-out/${seedText}`));
  const order = ORDERS[Math.floor(random() * ORDERS.length)];
  const outs = outPattern(random, teach);
  const balls = [];
  for (let i = 0; i < count; i += 1) {
    const hard = lerp(hardFrom, hardTo, i / Math.max(1, count - 1));
    balls.push(makeBall(random, order[i % 10], outs[i % 10], hard, i));
  }
  return balls;
}

export function localDay(now = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}

// Things about this wide, in inches, for saying how close it was.
const THINGS = [
  [0.03, 'a credit card’s edge'],
  [0.06, 'the edge of a dime'],
  [0.12, 'two pennies, stacked'],
  [0.28, 'a pencil'],
  [0.41, 'a triple-A battery'],
  [0.57, 'a double-A battery'],
  [0.75, 'a penny'],
  [0.96, 'a quarter'],
  [1.2, 'a half dollar'],
  [1.57, 'a ping pong ball'],
  [1.68, 'a golf ball'],
  [2.13, 'a credit card'],
  [2.6, 'a tennis ball'],
  [2.92, 'a pickleball'],
  [3.5, 'a business card, the long way'],
  [4.1, 'a softball, just about'],
  [4.72, 'a CD'],
  [6.14, 'a dollar bill'],
];

export function aboutAs(inches) {
  const v = Math.max(0.02, Math.abs(inches));
  let best = THINGS[0];
  let bestErr = Infinity;
  for (const th of THINGS) {
    const e = Math.abs(Math.log(v / th[0]));
    if (e < bestErr) {
      bestErr = e;
      best = th;
    }
  }
  return best[1];
}

export function inchText(inches) {
  const v = Math.abs(inches);
  return `${v < 1 ? v.toFixed(2).replace(/^0/, '0') : v.toFixed(1)} in`;
}

/** How your eyes did, on the scale pickleball players already argue about. */
export function eyesFor(right) {
  if (right >= 10) return '5.0';
  if (right === 9) return '4.5';
  if (right === 8) return '4.0';
  if (right === 7) return '3.5';
  if (right === 6) return '3.0';
  return '2.5';
}
