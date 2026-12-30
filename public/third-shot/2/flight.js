// Third shot 2: the first game's ball, with wind added. Copied from ../flight.js, which this leaves alone.
// No DOM, no rendering, no clocks. Runs identically in Node and in the browser.
//
// Coordinates (meters, seconds, kilograms):
//   x = 0 at the net, positive toward the opponents, negative toward the hitter
//   y = 0 at center court, positive to the hitter's left, negative to the right
//   z = 0 on the court surface, positive upward

export const BALL_MASS = 0.026082;
export const BALL_DIAMETER = 0.074168;
export const BALL_R = 0.037084;
export const BALL_AREA = 0.004320;
export const GRAVITY = 9.81;
export const AIR_DENSITY = 1.20;
export const DRAG_CD = 0.55;
export const DRAG_K = 0.055;
export const SPIN_K = 0.0022;

export const COURT_WIDTH = 6.096;
export const COURT_HALF_W = 3.048;
export const BASELINE_X = 6.096;
export const KITCHEN_X = 2.1336;
export const NET_POST_HALF_W = 3.3528;

export const ATTACK_X = 1.25;
export const ATTACK_MIN_Z = 0.95;
export const ATTACK_MAX_Z = 2.50;

export const BOUNCE_RESTITUTION_Z = 0.56;
export const BOUNCE_RETAIN_XY = 0.78;

export const DT = 1 / 240;
export const EPS = 1e-9;

export const FULL_DRAW_PX = 120;
export const CANCEL_DRAW_PX = 12;
export const AIM_DEG_PER_PX = 0.4;
export const AIM_MAX_DEG = 28;
export const SPIN_BASE = -20;
export const SPIN_PER_EASE_PX = 2.5;
export const SPIN_MAX = 40;

export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

/** Parabolic net tape height (meters) at lateral coordinate y (meters). */
export function tapeHeight(y) {
  const r = y / COURT_HALF_W;
  return 0.8636 + 0.0508 * r * r;
}

/** Integer UTC day number since 1970-01-01 from a Date or YYYY-MM-DD string. */
export function utcDayNumber(dateOrStr = new Date()) {
  if (typeof dateOrStr === 'string') {
    const [y, m, d] = dateOrStr.split('-').map(Number);
    return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  }
  const d = dateOrStr instanceof Date ? dateOrStr : new Date(dateOrStr);
  return Math.floor(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) / 86400000);
}

/**
 * Convert thumb gesture measurements (in CSS pixels) into launch parameters.
 * Pass `scale` (< 1 on short displays) so all distances scale together.
 *
 * peakDrawPx: deepest downward displacement (positive down)
 * releaseDrawPx: downward displacement at release (positive down)
 * releaseOffsetX: horizontal displacement at release (positive right -> aims left/+y)
 */
export function gestureToLaunch({ peakDrawPx, releaseDrawPx, releaseOffsetX, scale = 1 }) {
  const s = scale > 0 ? scale : 1;
  const effPeak = peakDrawPx / s;
  if (!Number.isFinite(effPeak) || effPeak < CANCEL_DRAW_PX) {
    return { cancelled: true, d: 0, aimDeg: 0, vh: 0, vz: 0, spin: 0, speed: 0, elevDeg: 0, easePx: 0 };
  }
  const d = clamp(effPeak / FULL_DRAW_PX, 0, 1);
  const effReleaseX = Number.isFinite(releaseOffsetX) ? releaseOffsetX / s : 0;
  const aimDeg = clamp(effReleaseX * AIM_DEG_PER_PX, -AIM_MAX_DEG, AIM_MAX_DEG);
  const vh = d <= 0.8 ? 9 : 9 + 25 * (d - 0.8) * (d - 0.8);
  const vz = 2 + 5 * d;
  const effReleaseDraw = Number.isFinite(releaseDrawPx) ? releaseDrawPx / s : effPeak;
  const easePx = Math.max(0, effPeak - effReleaseDraw);
  const spin = clamp(SPIN_BASE + SPIN_PER_EASE_PX * easePx, SPIN_BASE, SPIN_MAX);
  return {
    cancelled: false,
    d,
    aimDeg,
    vh,
    vz,
    spin,
    speed: Math.hypot(vh, vz),
    elevDeg: (Math.atan2(vz, vh) * 180) / Math.PI,
    easePx,
  };
}

// Wind in meters a second: +x blows toward the other side, +y blows to your left. Set at the start of every shot.
let WIND_X = 0;
let WIND_Y = 0;

/** Compute acceleration for state [x, y, z, vx, vy, vz] and constant angular velocity (wx, wy, 0). The air can be moving. */
function accel(gx, gy, vz, wx, wy, out) {
  const vx = gx - WIND_X;
  const vy = gy - WIND_Y;
  const speed = Math.hypot(vx, vy, vz);
  const drag = -DRAG_K * speed;
  // omega x v = (wy * vz, -wx * vz, wx * vy - wy * vx)
  out[0] = drag * vx + SPIN_K * (wy * vz);
  out[1] = drag * vy + SPIN_K * (-wx * vz);
  out[2] = -GRAVITY + drag * vz + SPIN_K * (wx * vy - wy * vx);
}

/** One classical RK4 step of duration h. Returns a new state object. */
function rk4Step(s, h, wx, wy) {
  const a1 = [0, 0, 0];
  const a2 = [0, 0, 0];
  const a3 = [0, 0, 0];
  const a4 = [0, 0, 0];
  const h2 = 0.5 * h;
  const h6 = h / 6;

  accel(s.vx, s.vy, s.vz, wx, wy, a1);

  const vx2 = s.vx + h2 * a1[0];
  const vy2 = s.vy + h2 * a1[1];
  const vz2 = s.vz + h2 * a1[2];
  accel(vx2, vy2, vz2, wx, wy, a2);

  const vx3 = s.vx + h2 * a2[0];
  const vy3 = s.vy + h2 * a2[1];
  const vz3 = s.vz + h2 * a2[2];
  accel(vx3, vy3, vz3, wx, wy, a3);

  const vx4 = s.vx + h * a3[0];
  const vy4 = s.vy + h * a3[1];
  const vz4 = s.vz + h * a3[2];
  accel(vx4, vy4, vz4, wx, wy, a4);

  return {
    x: s.x + h6 * (s.vx + 2 * vx2 + 2 * vx3 + vx4),
    y: s.y + h6 * (s.vy + 2 * vy2 + 2 * vy3 + vy4),
    z: s.z + h6 * (s.vz + 2 * vz2 + 2 * vz3 + vz4),
    vx: s.vx + h6 * (a1[0] + 2 * a2[0] + 2 * a3[0] + a4[0]),
    vy: s.vy + h6 * (a1[1] + 2 * a2[1] + 2 * a3[1] + a4[1]),
    vz: s.vz + h6 * (a1[2] + 2 * a2[2] + 2 * a3[2] + a4[2]),
  };
}

/** Find fraction f in [0, 1] where fn(rk4Step(s0, f * dt)) crosses 0 via bisection. */
function findCrossing(s0, dt, wx, wy, fn) {
  let lo = 0;
  let hi = 1;
  let sLo = s0;
  let fLo = fn(sLo);
  for (let i = 0; i < 40; i += 1) {
    const mid = 0.5 * (lo + hi);
    const sMid = rk4Step(s0, mid * dt, wx, wy);
    const fMid = fn(sMid);
    if ((fLo <= 0 && fMid >= 0) || (fLo >= 0 && fMid <= 0)) {
      hi = mid;
    } else {
      lo = mid;
      fLo = fMid;
    }
  }
  const f = 0.5 * (lo + hi);
  return { f, state: rk4Step(s0, f * dt, wx, wy) };
}

/** Camera horizontal heading (degrees) from contact point toward far kitchen center (x=1.0668, y=0). */
export function camYawDegFor(start) {
  return (Math.atan2(-start.y, KITCHEN_X * 0.5 - start.x) * 180) / Math.PI;
}

/**
 * Pure decision rule for boundary tests and flight resolution.
 * Given key event points, returns the outcome in flight order.
 */
export function decideFromEvents({ nearBounce = null, netCross = null, earlyBounce = null, attackCross = null, bounce = null }) {
  if (nearBounce) {
    return { result: 'short', reason: 'short', contact: nearBounce, attacker: null };
  }
  if (netCross) {
    // The net ends at the posts (±3.3528 m); balls crossing beyond a post are wide, not net.
    if (Math.abs(netCross.y) > NET_POST_HALF_W + EPS) {
      return { result: 'wide', reason: 'wide_net', contact: netCross, attacker: null };
    }
    const tape = tapeHeight(netCross.y);
    if (netCross.z - BALL_R <= tape + EPS) {
      return { result: 'net', reason: 'tape', contact: netCross, attacker: null, tapeHeight: tape };
    }
    if (Math.abs(netCross.y) > COURT_HALF_W + EPS) {
      return { result: 'wide', reason: 'wide_net', contact: netCross, attacker: null };
    }
  }
  if (earlyBounce) {
    if (Math.abs(earlyBounce.y) > COURT_HALF_W + EPS) {
      return { result: 'wide', reason: 'wide_bounce', contact: earlyBounce, attacker: null };
    }
    return { result: 'good', reason: 'good', contact: earlyBounce, attacker: null };
  }
  if (attackCross) {
    if (attackCross.z >= ATTACK_MIN_Z - EPS && attackCross.z <= ATTACK_MAX_Z + EPS) {
      // A center ball goes to the player on the hitter's left (+y).
      const attacker = attackCross.y >= -EPS ? 'left' : 'right';
      return { result: 'putaway', reason: 'putaway', contact: attackCross, attacker };
    }
  }
  if (bounce) {
    if (Math.abs(bounce.y) > COURT_HALF_W + EPS) {
      return { result: 'wide', reason: 'wide_bounce', contact: bounce, attacker: null };
    }
    if (bounce.x <= KITCHEN_X + EPS) {
      return { result: 'good', reason: 'good', contact: bounce, attacker: null };
    }
    return { result: 'long', reason: 'long', contact: bounce, attacker: null };
  }
  return { result: 'short', reason: 'timeout', contact: null, attacker: null };
}

/**
 * Append a deterministic post-event leg (bounces/roll, net drop, or put-away punch)
 * so rendering at any frame rate plays the exact same ball.
 */
function buildLeg(sStart, tStart, wx, wy, maxSteps, bouncesLeft, dt = DT) {
  const samples = [sStart.x, sStart.y, sStart.z];
  let s = sStart;
  let t = tStart;
  let b = bouncesLeft;
  for (let i = 0; i < maxSteps; i += 1) {
    const next = rk4Step(s, dt, wx, wy);
    if (next.z <= BALL_R && next.vz < 0) {
      const hit = findCrossing(s, dt, wx, wy, (st) => st.z - BALL_R);
      const tHit = t + hit.f * dt;
      samples.push(hit.state.x, hit.state.y, BALL_R);
      if (b <= 0 || Math.abs(hit.state.vz) < 0.35) {
        return { t0: tStart, t1: tHit, dt, samples: Float32Array.from(samples), endState: hit.state, tBounce: tHit };
      }
      // Continue bouncing into a sub-leg from the exact contact point.
      const bounced = {
        x: hit.state.x,
        y: hit.state.y,
        z: BALL_R,
        vx: hit.state.vx * BOUNCE_RETAIN_XY,
        vy: hit.state.vy * BOUNCE_RETAIN_XY,
        vz: -hit.state.vz * BOUNCE_RESTITUTION_Z,
      };
      const rest = buildLeg(bounced, tHit, wx * 0.25, wy * 0.25, maxSteps - i, b - 1, dt);
      return {
        t0: tStart,
        t1: tHit,
        dt,
        samples: Float32Array.from(samples),
        endState: hit.state,
        tBounce: tHit,
        nextLeg: rest,
      };
    }
    s = next;
    t += dt;
    samples.push(s.x, s.y, s.z);
    if (Math.hypot(s.vx, s.vy, s.vz) < 0.1 && s.z <= BALL_R + 0.005) break;
  }
  return { t0: tStart, t1: t, dt, samples: Float32Array.from(samples), endState: s, tBounce: null };
}

/** Roll gently after bouncing stops, with fixed surface deceleration. */
function buildRollLeg(sStart, tStart, dt = DT, decel = 3.2, maxTime = 1.6) {
  const samples = [sStart.x, sStart.y, BALL_R];
  let { x, y, vx, vy } = sStart;
  let speed = Math.hypot(vx, vy);
  if (speed < 0.05) {
    return { t0: tStart, t1: tStart + 0.001, dt, samples: Float32Array.from([x, y, BALL_R, x, y, BALL_R]), endState: sStart };
  }
  const ux = vx / speed;
  const uy = vy / speed;
  let t = tStart;
  const steps = Math.ceil(maxTime / dt);
  for (let i = 0; i < steps; i += 1) {
    speed = Math.max(0, speed - decel * dt);
    x += ux * speed * dt;
    y += uy * speed * dt;
    t += dt;
    samples.push(x, y, BALL_R);
    if (speed <= 0.02) break;
  }
  return { t0: tStart, t1: t, dt, samples: Float32Array.from(samples), endState: { x, y, z: BALL_R, vx: 0, vy: 0, vz: 0 } };
}

function flattenLegs(first) {
  const legs = [];
  let cur = first;
  while (cur) {
    legs.push({ t0: cur.t0, t1: cur.t1, dt: cur.dt, samples: cur.samples });
    cur = cur.nextLeg || null;
  }
  return legs;
}

/**
 * Simulate one drop from contact point `start` ({x, y, z})
 * with horizontal launch speed `vh`, upward speed `vz`, horizontal aim `aimDeg`
 * (+deg aims left / +y), and spin `spin` (+rad/s = topspin, -rad/s = backspin).
 * Uses fixed RK4 step `dt` (default 1/240 s).
 */
export function simulateShot({ start, vh, vz, aimDeg = 0, spin = 0, wind = null, dt = DT }) {
  WIND_X = wind ? wind.x : 0;
  WIND_Y = wind ? wind.y : 0;
  const aimRad = (aimDeg * Math.PI) / 180;
  const ux = Math.cos(aimRad);
  const uy = Math.sin(aimRad);
  // Horizontal spin axis pointing left of launch direction for positive spin.
  const wx = -spin * uy;
  const wy = spin * ux;

  let s = {
    x: start.x,
    y: start.y,
    z: start.z,
    vx: vh * ux,
    vy: vh * uy,
    vz,
  };

  const mainSamples = [s.x, s.y, s.z];
  let t = 0;
  let netCross = null;
  let attackCross = null;
  let decision = null;
  let bounceState = null;
  let tEvent = 0;
  let tNet = null;
  let tAttack = null;
  let tBounce = null;
  let peakZ = s.z;

  const maxSteps = Math.ceil(6 / dt);
  for (let i = 0; i < maxSteps; i += 1) {
    const next = rk4Step(s, dt, wx, wy);
    const tNext = t + dt;

    // Collect candidate events within [t, tNext] and resolve strictly in flight order.
    const events = [];

    if (s.x < 0 && next.x >= 0) {
      const c = findCrossing(s, dt, wx, wy, (st) => st.x);
      events.push({ kind: 'net', t: t + c.f * dt, f: c.f, state: c.state });
    }
    if (s.x < ATTACK_X && next.x >= ATTACK_X) {
      const c = findCrossing(s, dt, wx, wy, (st) => st.x - ATTACK_X);
      events.push({ kind: 'attack', t: t + c.f * dt, f: c.f, state: c.state });
    }
    if (s.z >= BALL_R && next.z <= BALL_R && next.vz < 0) {
      const c = findCrossing(s, dt, wx, wy, (st) => st.z - BALL_R);
      events.push({ kind: 'ground', t: t + c.f * dt, f: c.f, state: c.state });
    } else if (i === 0 && s.z <= BALL_R && s.vz < 0) {
      events.push({ kind: 'ground', t: 0, f: 0, state: s });
    }

    events.sort((a, b) => a.t - b.t);

    let stopped = false;
    for (const ev of events) {
      if (ev.kind === 'ground') {
        const pt = { x: ev.state.x, y: ev.state.y, z: BALL_R, vx: ev.state.vx, vy: ev.state.vy, vz: ev.state.vz };
        tBounce = ev.t;
        bounceState = pt;
        if (ev.state.x < 0) {
          decision = decideFromEvents({ nearBounce: pt });
        } else if (!attackCross && ev.state.x < ATTACK_X) {
          decision = decideFromEvents({ netCross, earlyBounce: pt });
        } else {
          decision = decideFromEvents({ netCross, attackCross, bounce: pt });
        }
        tEvent = ev.t;
        mainSamples.push(pt.x, pt.y, BALL_R);
        stopped = true;
        break;
      }

      if (ev.kind === 'net') {
        netCross = { x: 0, y: ev.state.y, z: ev.state.z, vx: ev.state.vx, vy: ev.state.vy, vz: ev.state.vz };
        tNet = ev.t;
        const d = decideFromEvents({ netCross });
        if (d.result === 'net' || d.result === 'wide') {
          decision = d;
          tEvent = ev.t;
          mainSamples.push(0, ev.state.y, ev.state.z);
          if (d.result === 'net') {
            stopped = true;
            break;
          }
          // Wide past the net keeps flying briefly so the player sees it sail out.
          stopped = true;
          break;
        }
      }

      if (ev.kind === 'attack') {
        attackCross = { x: ATTACK_X, y: ev.state.y, z: ev.state.z, vx: ev.state.vx, vy: ev.state.vy, vz: ev.state.vz };
        tAttack = ev.t;
        const d = decideFromEvents({ netCross, attackCross });
        if (d.result === 'putaway') {
          decision = d;
          tEvent = ev.t;
          mainSamples.push(ATTACK_X, ev.state.y, ev.state.z);
          stopped = true;
          break;
        }
      }
    }

    if (stopped) break;

    if (next.z > peakZ) peakZ = next.z;
    s = next;
    t = tNext;
    mainSamples.push(s.x, s.y, s.z);
  }

  if (!decision) {
    decision = decideFromEvents({ netCross, attackCross });
    tEvent = t;
  }

  const legs = [{ t0: 0, t1: tEvent, dt, samples: Float32Array.from(mainSamples) }];
  let postBounces = [];
  let tSecondBounce = null;
  let tRollEnd = tEvent;

  if (decision.result === 'net') {
    // Small dead drop straight back off the tape onto the near court.
    const c = decision.contact;
    const dropState = {
      x: -BALL_R - 0.01,
      y: c.y,
      z: Math.max(BALL_R + 0.01, c.z),
      vx: -0.65,
      vy: c.vy * 0.12,
      vz: -0.5,
    };
    const dropLeg = buildLeg(dropState, tEvent, 0, 0, Math.ceil(2.5 / dt), 2, dt);
    const flat = flattenLegs(dropLeg);
    legs.push(...flat);
    tRollEnd = flat[flat.length - 1].t1;
    tSecondBounce = dropLeg.tBounce;
  } else if (decision.result === 'wide' && decision.reason === 'wide_net') {
    // Continue flight past the net so wide misses read clearly.
    const c = decision.contact;
    const contLeg = buildLeg({ ...c }, tEvent, wx, wy, Math.ceil(2.5 / dt), 1, dt);
    const flat = flattenLegs(contLeg);
    legs.push(...flat);
    tBounce = contLeg.tBounce;
    bounceState = contLeg.endState;
    tRollEnd = flat[flat.length - 1].t1;
  } else if (decision.result === 'putaway') {
    // Opponent punches it sharply downward across the net toward the near court.
    const c = decision.contact;
    const punch = {
      x: c.x,
      y: c.y,
      z: c.z,
      vx: -13.5,
      vy: -clamp(c.y * 0.35, -1.8, 1.8),
      vz: -6.2,
    };
    const punchLeg = buildLeg(punch, tEvent, 0, 0, Math.ceil(2.0 / dt), 1, dt);
    const flat = flattenLegs(punchLeg);
    legs.push(...flat);
    tRollEnd = flat[flat.length - 1].t1;
  } else if (bounceState) {
    // First bounce: exact spec 0.56 vertical restitution, 0.78 horizontal speed retained.
    const afterBounce = {
      x: bounceState.x,
      y: bounceState.y,
      z: BALL_R,
      vx: bounceState.vx * BOUNCE_RETAIN_XY,
      vy: bounceState.vy * BOUNCE_RETAIN_XY,
      vz: -bounceState.vz * BOUNCE_RESTITUTION_Z,
    };
    const hopLeg = buildLeg(afterBounce, tEvent, wx * 0.15, wy * 0.15, Math.ceil(3.0 / dt), 2, dt);
    const flat = flattenLegs(hopLeg);
    legs.push(...flat);
    postBounces = flat.map((l) => l.t1);
    tSecondBounce = hopLeg.tBounce;
    // Let the last state roll away quietly.
    let tail = hopLeg;
    while (tail.nextLeg) tail = tail.nextLeg;
    const roll = buildRollLeg(tail.endState, tail.t1, dt, decision.result === 'good' ? 2.2 : 3.2, 1.4);
    legs.push({ t0: roll.t0, t1: roll.t1, dt: roll.dt, samples: roll.samples });
    tRollEnd = roll.t1;
  }

  return {
    start: { x: start.x, y: start.y, z: start.z },
    vh,
    vz,
    aimDeg,
    spin,
    ux,
    uy,
    dt,
    result: decision.result,
    reason: decision.reason,
    attacker: decision.attacker,
    contact: decision.contact,
    netCross,
    attackCross,
    bounce: bounceState,
    tNet,
    tAttack,
    tBounce,
    tSecondBounce,
    tEvent,
    tEnd: tRollEnd,
    peakZ,
    legs,
    postBounces,
  };
}

/** Sample ball center [x, y, z] at any continuous time t (seconds), independent of frame rate. */
export function ballAt(flight, t, out = [0, 0, 0]) {
  const legs = flight.legs;
  if (t <= 0) {
    out[0] = flight.start.x;
    out[1] = flight.start.y;
    out[2] = flight.start.z;
    return out;
  }
  let leg = legs[legs.length - 1];
  for (let i = 0; i < legs.length; i += 1) {
    if (t <= legs[i].t1) {
      leg = legs[i];
      break;
    }
  }
  const s = leg.samples;
  const count = s.length / 3;
  if (count < 2) {
    out[0] = s[0];
    out[1] = s[1];
    out[2] = s[2];
    return out;
  }
  const span = Math.max(1e-9, leg.t1 - leg.t0);
  const local = clamp(t - leg.t0, 0, span);
  if (local >= span) {
    const last = (count - 1) * 3;
    out[0] = s[last];
    out[1] = s[last + 1];
    out[2] = Math.max(BALL_R, s[last + 2]);
    return out;
  }
  const pos = local / leg.dt;
  const i = Math.min(count - 2, Math.floor(pos));
  let u = pos - i;
  // Last sample in a leg is the exact interpolated event point, possibly shorter than leg.dt.
  if (i === count - 2) {
    const rem = Math.max(1e-9, span - i * leg.dt);
    u = clamp((local - i * leg.dt) / rem, 0, 1);
  }
  const a = i * 3;
  const b = a + 3;
  out[0] = s[a] + (s[b] - s[a]) * u;
  out[1] = s[a + 1] + (s[b + 1] - s[a + 1]) * u;
  out[2] = Math.max(BALL_R, s[a + 2] + (s[b + 2] - s[a + 2]) * u);
  return out;
}
