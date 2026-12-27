// Framing check matching court.js frameBall() and playerPaddle placement.
// Verifies that for all 10 balls (both left and right sides) across all 6 viewports,
// the ball, the player's paddle face, and both far kitchen corners stay >= 20 px inside every edge.

import { dailyTen, KITCHEN_X, COURT_HALF_W, tapeHeight, camYawDegFor, clamp } from '../public/third-shot/flight.js';

const M_TO_FT = 1 / 0.3048;
const mToV = (x, y, z) => [-y * M_TO_FT, z * M_TO_FT, -x * M_TO_FT];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]);
  return [a[0] / l, a[1] / l, a[2] / l];
};

export const VIEWPORTS = [
  [320, 568],
  [375, 553],
  [393, 760],
  [430, 740],
  [844, 390],
  [1280, 720],
];

export const EDGE_MARGIN_PX = 20;

function project(pt, camPos, camTarget, vfovDeg, w, h, camAt) {
  const fwd = norm(sub(camTarget, camPos));
  const right = norm(cross(fwd, [0, 1, 0]));
  const up = cross(right, fwd);
  const rel = sub(pt, camPos);
  const cz = dot(rel, fwd);
  const cx = dot(rel, right);
  const cy = dot(rel, up);
  const aspect = w / h;
  const f = 1 / Math.tan((vfovDeg * Math.PI) / 360);
  const ndcX = ((cx * f) / aspect) / cz;
  const ndcY = (cy * f) / cz;
  const offY = Math.round((0.5 - camAt) * h);
  return [(ndcX * 0.5 + 0.5) * w, (-ndcY * 0.5 + 0.5) * h - offY];
}

export function checkFraming(minMarginPx = EDGE_MARGIN_PX) {
  const ten = dailyTen('2026-12-27');
  const balls = [];
  for (const b of ten) {
    balls.push(b);
    if (b.offset > 0) balls.push({ ...b, y: -b.y, side: -b.side });
  }
  const cL = mToV(KITCHEN_X, COURT_HALF_W, 0);
  const cR = mToV(KITCHEN_X, -COURT_HALF_W, 0);
  const fails = [];
  const perViewport = [];

  for (const [w, h] of VIEWPORTS) {
    const portrait = h > w * 1.05;
    const aspect = w / h;
    const camYM = portrait ? 2.4 : 2.15;
    const camAt = portrait ? 0.41 : 0.35;
    const minVfov = portrait ? 58 : 56;
    const edgeMargin = Math.min(38, w * 0.12);
    const usableHalf = Math.max(0.5, (w * 0.5 - edgeMargin) / (w * 0.5));
    let worst = { margin: Infinity, detail: '' };

    for (const b of balls) {
      const kx = KITCHEN_X * 0.5;
      const ky = 0;
      const dx = kx - b.x;
      const dy = ky - b.y;
      const len = Math.hypot(dx, dy);
      const fx = dx / len;
      const fy = dy / len;
      const camPos = mToV(b.x - 2.8 * fx, b.y - 2.8 * fy, camYM);
      const camTarget = mToV(kx, ky, tapeHeight(0));
      const fwd = norm(sub(camTarget, camPos));
      const right = norm(cross(fwd, [0, 1, 0]));
      let reqTanH = 0;
      for (const corner of [cL, cR]) {
        const rel = sub(corner, camPos);
        const cz = Math.max(0.1, dot(rel, fwd));
        reqTanH = Math.max(reqTanH, Math.abs(dot(rel, right)) / cz);
      }
      const needTanV = (reqTanH / usableHalf) / aspect;
      const vfov = clamp((Math.atan(needTanV) * 2 * 180) / Math.PI, minVfov, 78);

      const yawRad = (camYawDegFor(b) * Math.PI) / 180;
      const fwdH = [-Math.sin(yawRad), 0, -Math.cos(yawRad)];
      const rightH = [Math.cos(yawRad), 0, -Math.sin(yawRad)];
      const ballV = mToV(b.x, b.y, b.z);
      const paddleFace = [
        ballV[0] + rightH[0] * 0.65 - fwdH[0] * 0.45,
        ballV[1] - 0.35,
        ballV[2] + rightH[2] * 0.65 - fwdH[2] * 0.45,
      ];

      const points = { ball: ballV, paddle: paddleFace, kitL: cL, kitR: cR };
      for (const [part, pt] of Object.entries(points)) {
        const [sx, sy] = project(pt, camPos, camTarget, vfov, w, h, camAt);
        const margin = Math.min(sx, w - sx, sy, h - sy);
        if (margin < worst.margin) {
          worst = { margin, detail: `b${b.number}(y=${b.y.toFixed(2)}) ${part} @(${sx.toFixed(1)},${sy.toFixed(1)})` };
        }
        if (margin < minMarginPx) {
          fails.push({ viewport: `${w}x${h}`, ball: b.number, y: b.y, part, sx, sy, margin });
        }
      }
    }
    perViewport.push({ viewport: `${w}x${h}`, ...worst });
  }
  return { ok: fails.length === 0, perViewport, fails };
}

if (typeof process !== 'undefined' && process.argv && process.argv[1]?.endsWith('check-framing.mjs')) {
  const res = checkFraming();
  for (const row of res.perViewport) {
    console.log(`${row.margin >= EDGE_MARGIN_PX ? 'PASS' : 'FAIL'} ${row.viewport}: worst=${row.margin.toFixed(1)}px (${row.detail})`);
  }
  if (!res.ok) {
    console.error('Framing failures:', res.fails);
    process.exitCode = 1;
  } else {
    console.log(`ALL ${VIEWPORTS.length} VIEWPORTS x ALL 10 BALLS (LEFT & RIGHT) PASSED >= ${EDGE_MARGIN_PX}px`);
  }
}
