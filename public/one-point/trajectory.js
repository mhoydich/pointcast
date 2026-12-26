// Pure 3D pickleball trajectory & footwork solver for One point.
// Zero DOM dependencies — runs in both browser and Node.

/**
 * Solve a smooth parabolic z(u) for u in [0, 1] starting at z0, ending at z1,
 * peaking at max(apex, z0, z1). Uses exact quadratic interpolation through peak.
 */
function parabolicZ(u, z0, z1, apex) {
  const peak = Math.max(apex, z0 + 0.08, z1 + 0.08);
  const d0 = Math.sqrt(Math.max(0.0001, peak - z0));
  const d1 = Math.sqrt(Math.max(0.0001, peak - z1));
  const uPeak = d0 / (d0 + d1);
  if (u <= uPeak) {
    const s = 1 - u / Math.max(0.0001, uPeak);
    return peak - (peak - z0) * s * s;
  }
  const s = (u - uPeak) / Math.max(0.0001, 1 - uPeak);
  return peak - (peak - z1) * s * s;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(u) {
  const c = clamp(u, 0, 1);
  return c * c * (3 - 2 * c);
}

/**
 * Evaluate ball position [x, y, z] for a specific shot at global time t.
 * Automatically handles:
 *  - Normal bounce + rising post-bounce arc into next shot's hit_pos
 *  - Volley (no bounce) directly into next shot's hit_pos
 *  - Net-tape clip + dead drop + tiny floor hop (e.g., match-point shot 14)
 */
export function evaluateShotBall(point, shotIndex, t) {
  const shots = point.shots;
  const shot = shots[shotIndex];
  const next = shots[shotIndex + 1] || null;
  const start = shot.hit_pos;
  const t0 = shot.t_hit;
  const tEnd = shot.t_end;
  const tc = clamp(t, t0, tEnd);

  // Case 1: Net-tape clip (like Shot 14)
  if (shot.net_hit) {
    const nh = shot.net_hit;
    const b = shot.bounce;
    if (tc <= nh.t) {
      const u = clamp((tc - t0) / Math.max(0.001, nh.t - t0), 0, 1);
      return [
        lerp(start[0], nh.pos[0], u),
        lerp(start[1], nh.pos[1], u),
        parabolicZ(u, start[2], nh.pos[2], shot.apex_ft),
      ];
    }
    if (b && tc <= b.t) {
      // Gravity drop straight down off the net tape
      const u = clamp((tc - nh.t) / Math.max(0.001, b.t - nh.t), 0, 1);
      return [
        lerp(nh.pos[0], b.pos[0], u),
        lerp(nh.pos[1], b.pos[1], u),
        Math.max(0.12, nh.pos[2] * (1 - u * u)),
      ];
    }
    // Gentle damped dead hop & roll after hitting the court floor
    const tb = b ? b.t : nh.t;
    const bp = b ? b.pos : [nh.pos[0], nh.pos[1] + 0.3, 0];
    const dt = Math.max(0, tc - tb);
    const hopDur = 0.24;
    let z = 0.12;
    if (dt < hopDur) {
      const u = dt / hopDur;
      z = 0.12 + 0.42 * 4 * u * (1 - u);
    }
    const roll = Math.min(1, dt / Math.max(0.1, tEnd - tb));
    return [bp[0] + 0.25 * roll, bp[1] + 0.55 * roll, z];
  }

  // Case 2: Shot with ground bounce before next shot
  if (shot.bounce) {
    const tb = shot.bounce.t;
    const bp = shot.bounce.pos;
    if (tc <= tb) {
      const u = clamp((tc - t0) / Math.max(0.001, tb - t0), 0, 1);
      // Slight aerodynamic deceleration along horizontal path (realistic wiffleball drag!)
      const uDrag = 1 - Math.pow(1 - u, 1.12);
      return [
        lerp(start[0], bp[0], uDrag),
        lerp(start[1], bp[1], uDrag),
        Math.max(0.12, parabolicZ(u, start[2], 0.12, shot.apex_ft)),
      ];
    }
    const endPos = next ? next.hit_pos : [bp[0] + (bp[0] - start[0]) * 0.15, bp[1] + (bp[1] - start[1]) * 0.15, 0.12];
    const u = clamp((tc - tb) / Math.max(0.001, tEnd - tb), 0, 1);
    const postApex = Math.max(endPos[2] + 0.18, Math.min(3.0, shot.apex_ft * 0.38));
    return [
      lerp(bp[0], endPos[0], u),
      lerp(bp[1], endPos[1], u),
      Math.max(0.12, parabolicZ(u, 0.12, endPos[2], postApex)),
    ];
  }

  // Case 3: Volleyed out of the air (no bounce)
  const endPos = next ? next.hit_pos : [start[0], -start[1], 1.5];
  const u = clamp((tc - t0) / Math.max(0.001, tEnd - t0), 0, 1);
  const uDrag = 1 - Math.pow(1 - u, 1.08);
  return [
    lerp(start[0], endPos[0], uDrag),
    lerp(start[1], endPos[1], uDrag),
    Math.max(0.12, parabolicZ(u, start[2], endPos[2], shot.apex_ft)),
  ];
}

export function getShotIndexAtTime(point, t) {
  const shots = point.shots;
  if (t <= shots[0].t_hit) return 0;
  for (let i = shots.length - 1; i >= 0; i -= 1) {
    if (t >= shots[i].t_hit) return i;
  }
  return 0;
}

export function evaluateBall(point, t) {
  const idx = getShotIndexAtTime(point, t);
  const pos = evaluateShotBall(point, idx, t);
  const dt = 0.025;
  const pPrev = evaluateShotBall(point, getShotIndexAtTime(point, Math.max(0, t - dt)), Math.max(0, t - dt));
  const pNext = evaluateShotBall(point, getShotIndexAtTime(point, Math.min(point.duration_sec, t + dt)), Math.min(point.duration_sec, t + dt));
  const span = Math.max(0.001, Math.min(point.duration_sec, t + dt) - Math.max(0, t - dt));
  const vel = [
    (pNext[0] - pPrev[0]) / span,
    (pNext[1] - pPrev[1]) / span,
    (pNext[2] - pPrev[2]) / span,
  ];
  return { pos, vel, shotIndex: idx, shot: point.shots[idx] };
}

/**
 * Pre-sample every shot's 3D curve for smooth ribbon & 2D SVG rendering.
 */
export function buildShotCurves(point, samplesPerShot = 36) {
  return point.shots.map((shot, idx) => {
    const pts = [];
    for (let i = 0; i <= samplesPerShot; i += 1) {
      const u = i / samplesPerShot;
      const t = lerp(shot.t_hit, shot.t_end, u);
      pts.push({ t, pos: evaluateShotBall(point, idx, t) });
    }
    return { shot, index: idx, points: pts };
  });
}

/**
 * Smoothly interpolate all players' ground foot positions [x, y] at time t.
 * Works with explicit foot_keyframes OR falls back to per-shot feet if swapped in.
 */
export function evaluateFeet(point, t) {
  const frames = Array.isArray(point.foot_keyframes) && point.foot_keyframes.length >= 2
    ? point.foot_keyframes
    : point.shots.map((s) => ({ t: s.t_hit, feet: s.feet }));

  const out = {};
  if (t <= frames[0].t) {
    for (const [id, p] of Object.entries(frames[0].feet)) out[id] = [p[0], p[1]];
    return out;
  }
  const last = frames[frames.length - 1];
  if (t >= last.t) {
    for (const [id, p] of Object.entries(last.feet)) out[id] = [p[0], p[1]];
    return out;
  }
  let k = 0;
  while (k < frames.length - 2 && frames[k + 1].t < t) k += 1;
  const f0 = frames[k];
  const f1 = frames[k + 1];
  const u = smoothstep((t - f0.t) / Math.max(0.001, f1.t - f0.t));
  for (const id of Object.keys(f0.feet)) {
    const a = f0.feet[id];
    const b = f1.feet[id] || a;
    out[id] = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
  }
  return out;
}

/**
 * Build chronological list of discrete acoustic events (paddle hits, bounces, net clip).
 */
export function buildAudioEvents(point) {
  const events = [];
  for (const shot of point.shots) {
    events.push({ t: shot.t_hit, kind: 'hit', shotType: shot.type, pos: shot.hit_pos, index: shot.index });
    if (shot.net_hit) {
      events.push({ t: shot.net_hit.t, kind: 'net', shotType: shot.type, pos: shot.net_hit.pos, index: shot.index });
    }
    if (shot.bounce) {
      events.push({ t: shot.bounce.t, kind: 'bounce', shotType: shot.type, pos: shot.bounce.pos, index: shot.index });
    }
  }
  events.sort((a, b) => a.t - b.t);
  return events;
}
