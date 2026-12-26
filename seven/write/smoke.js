// smoke.js: one thread of incense smoke, done as the thing it is: two thin sheets, each carrying a fixed amount of smoke.
// Where a sheet is edge-on or gathered it is bright; where the air pulls it wide it thins until it isn't there. Nothing else decides how it looks.
import { program } from '../seven.js';
const STEP = 1 / 32, LIFE = 12.6, ROWS = Math.ceil(LIFE / STEP) + 8, SHEETS = 2, ACROSS = 7, N = SHEETS * ACROSS;
const SIDE = 2, EACH = (ACROSS - 1) * SIDE + 1, MOST = 14, TAU = Math.PI * 2, TIP = .22; // TIP: we look slightly down, so depth shows as a little height
const ease = (a) => { a = a < 0 ? 0 : a > 1 ? 1 : a; return a * a * (3 - 2 * a); };
// The room's air: a few slow swirls of three sizes. Each pushes across its own direction of travel, so together they stir without squeezing.
function swirls() {
  let seed = 7; const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647), out = [];
  for (const [n, wave, push, from, over] of [[3, 1.75, .052, -.2, .5], [5, .82, .098, .1, .42], [5, .4, .062, .3, .36]]) for (let i = 0; i < n; i++) {
    const a = r() * TAU, b = (r() - .5) * 1.5, k = TAU / (wave * (.8 + r() * .5)), kx = Math.cos(a) * Math.cos(b) * k, ky = Math.sin(b) * k, kz = Math.sin(a) * Math.cos(b) * k;
    let ex = r() - .5, ey = r() - .5, ez = r() - .5; const d = (ex * kx + ey * ky + ez * kz) / (k * k); ex -= d * kx; ey -= d * ky; ez -= d * kz; const l = Math.hypot(ex, ey, ez) || 1;
    out.push({ kx, ky, kz, ex: ex / l * push, ey: ey / l * push, ez: ez / l * push, w: -ky * .15 + (r() - .5) * .28, p: r() * TAU, from, over });
  }
  return out;
}
const VERT = `#version 300 es
precision highp float;
layout(location=0) in vec4 a; layout(location=1) in vec2 b; out vec3 v;
void main(){ gl_Position = vec4(a.xy,0.,1.); gl_PointSize = a.z; v = vec3(a.w,b); }`;
const FRAG = `#version 300 es
precision highp float;
in vec3 v; out vec4 o;
void main(){ vec2 d = gl_PointCoord*2.-1.; float r = dot(d,d); if(r>1.) discard; float g = v.x*(exp(-4.5*r)-.0111); o = vec4(g,g*v.y,g*v.z,0.); }`;
export default function smoke(gl, calm) {
  const pass = program(gl, VERT, FRAG, 'write / smoke'), air = swirls(), P = new Float32Array(ROWS * N * 3), V = new Float32Array(ROWS * N * 3), age = new Float32Array(ROWS), heat = new Float32Array(ROWS), wx = new Float32Array(ROWS), wy = new Float32Array(ROWS);
  const cap = 44000, verts = new Float32Array(cap * 6), vao = gl.createVertexArray(), buf = gl.createBuffer(); let head = 0, alive = 0, clock = 0, spare = 0, last = null, base = 0, column = 1;
  gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, verts.byteLength, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 16); gl.bindVertexArray(null);
  const row = (j) => (head + ROWS - 1 - j) % ROWS; // j = 0 is the newest
  function release(x, y, h) {
    const k = head, t = clock, lean = t * .31 + 1.1 * Math.sin(t * .23), apart = .014 + .006 * Math.sin(t * .4), way = t * .19 + .8;
    for (let s = 0; s < SHEETS; s++) for (let f = 0; f < ACROSS; f++) { const q = (f / (ACROSS - 1) - .5) * .02, a = lean + s * 1.3, side = s ? 1 : -1, i = (k * N + s * ACROSS + f) * 3; P[i] = x + Math.cos(a) * q + side * apart * Math.cos(way); P[i + 1] = y; P[i + 2] = Math.sin(a) * q + side * apart * Math.sin(way); V[i] = V[i + 2] = 0; V[i + 1] = .16; }
    age[k] = 0; heat[k] = h; wx[k] = wy[k] = 0; head = (head + 1) % ROWS; if (alive < ROWS) alive++;
  }
  function advance(dt, mx, my) {
    clock += dt; const t = clock, damp = Math.exp(-dt * 1.5), lx = .034 * Math.sin(t * .29) + .02 * Math.sin(t * .13 + 2.1) - .012;
    for (let j = 0; j < alive; j++) {
      const k = row(j), a = (age[k] += dt), foot = Math.exp(-a * 3.4), loose = ease(a / 1.6), i0 = k * N * 3; wx[k] *= damp; wy[k] *= damp;
      const mid = (P[i0 + 10] - base) / column, up = (.46 - .285 * ease((mid + .1) / .72)) * (.35 + .65 * ease(a / .5)) * (.75 + .25 * calm);
      for (let f = 0, i = i0; f < N; f++, i += 3) {
        const x = P[i], y = P[i + 1], z = P[i + 2]; let vx = lx * loose + wx[k], vy = up + wy[k], vz = 0;
        for (const m of air) { const g = ease((mid - m.from) / m.over); if (g <= 0) continue; const s = Math.sin(m.kx * x + m.ky * y + m.kz * z + m.w * t + m.p) * g * calm; vx += m.ex * s; vy += m.ey * s; vz += m.ez * s; }
        V[i] = vx; V[i + 1] = vy; V[i + 2] = vz; P[i] = x + vx * dt + mx * foot; P[i + 1] = y + vy * dt + my * foot; P[i + 2] = z + vz * dt;
      }
    }
    while (alive && age[row(alive - 1)] >= LIFE) alive--;
  }
  return {
    shape(top, tall) { base = top - tall; column = tall; },
    tick(dt, x, y, h) {
      const on = h > .01, was = last || { x, y }; if (Math.hypot(x - was.x, y - was.y) > .25) { was.x = x; was.y = y; } spare += dt; const n = Math.floor(spare / STEP + 1e-6); spare = Math.max(0, spare - n * STEP);
      for (let i = 1; i <= n; i++) { const u = i / n; advance(STEP, (x - was.x) / n, (y - was.y) / n); if (on) release(was.x + (x - was.x) * u, was.y + (y - was.y) * u, h); } if (n || !last) last = { x, y };
    },
    push(x, y, dx, dy) { const gain = calm * Math.min(9, .5 / Math.max(.004, Math.hypot(dx, dy))); for (let j = 0; j < alive; j++) { const k = row(j), i = k * N * 3 + 9, r = (P[i] - x) ** 2 + (P[i + 1] - y) ** 2; if (r > .4) continue; const g = gain * Math.exp(-r * 16) * ease(age[k] / .7); wx[k] += dx * g; wy[k] += dy * g; } },
    draw(to, m) { // m: {sx, sy, ox, oy, px}: units to clip space, and how many buffer pixels a unit is
      to.bind(); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); if (alive < 3) return; let n = 0; const least = 1.05 / m.px, lx = (i) => P[i] + V[i] * spare, ly = (i) => P[i + 1] + V[i + 1] * spare + (P[i + 2] + V[i + 2] * spare) * TIP;
      for (let j = 0; j < alive - 1; j++) {
        const k = row(j), o = row(j + 1), i0 = k * N * 3, q0 = o * N * 3, a = age[k] + spare, mid = (P[i0 + 10] - base) / column, fade = (1 - ease((a - LIFE * .5) / (LIFE * .5))) * (1 - ease((mid - .58) / .42)); if (fade <= .003) continue;
        const soft = .0021 ** 2 + 4.5e-6 * a, warm = heat[k] * Math.exp(-a * 5), young = ease((a + .02) / .12);
        for (let s = 0; s < SHEETS; s++) {
          let gap = 0; for (let f = 0; f < ACROSS; f += 2) { const c = (s * ACROSS + f) * 3; gap = Math.max(gap, Math.hypot(lx(i0 + c) - lx(q0 + c), ly(i0 + c) - ly(q0 + c))); } if (gap > .3) continue;
          const light = .95 - .5 * ease(mid * .8 + .2) + (s ? .05 : -.09), drawn = Math.min(3, (1 + gap * 150) ** .55);
          for (let g = 0; g < EACH; g++) {
            const f = Math.min(ACROSS - 2, Math.floor(g / SIDE)), u = g / SIDE - f, i = i0 + (s * ACROSS + f) * 3, q = q0 + (s * ACROSS + f) * 3;
            const x0 = lx(i) + (lx(i + 3) - lx(i)) * u, y0 = ly(i) + (ly(i + 3) - ly(i)) * u, x1 = lx(q) + (lx(q + 3) - lx(q)) * u, y1 = ly(q) + (ly(q + 3) - ly(q)) * u, ax = lx(i + 3) - lx(i), ay = ly(i + 3) - ly(i);
            // each dot is as wide as its neighbours are apart, across the sheet and along it, so no dot is ever seen on its own
            const r = Math.min(.08, Math.max(least, Math.sqrt(soft + .36 * (ax * ax + ay * ay) / (SIDE * SIDE)))), along = Math.max(1, Math.min(MOST, Math.ceil(gap / (r * 1.45)))), dens = heat[k] * fade * young * drawn * 3.5e-7 / (r * r * along);
            for (let e = 0; e < along && n < cap * 6 - 6; e++) { const w = e / along; verts[n++] = (x0 + (x1 - x0) * w) * m.sx + m.ox; verts[n++] = (y0 + (y1 - y0) * w) * m.sy + m.oy; verts[n++] = r * 6 * m.px; verts[n++] = dens; verts[n++] = light; verts[n++] = warm; }
          }
        }
      }
      if (!n) return; pass.use(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, verts, 0, n); gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD); gl.blendFunc(gl.ONE, gl.ONE); gl.drawArrays(gl.POINTS, 0, n / 6); gl.disable(gl.BLEND); gl.bindVertexArray(null);
    },
  };
}
