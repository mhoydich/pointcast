/*!
 * Whip Round posters: one drawing hand for every card, image and og.jpg.
 *
 * drawPoster() paints a whole poster (1080x1350 for phones, 1200x630 for
 * link previews) onto a canvas from a plain spec. The card on the page, the
 * PNG behind "Save image" and "Share", and the og.jpg are all made by it, so
 * they always match. Every picture here is our own flat drawing: no club
 * names, crests, kits, logos, likenesses or real signage.
 *
 * mountShare() puts a poster at the top of a page with Share, Text it, Copy
 * link and Save image under it. Visitor-influenced values only ever reach the
 * page through textContent or canvas text.
 */

export const C = {
  paper: '#f3ecde', paper2: '#e6d9bf', ink: '#16181d',
  pitch: '#1d6a3b', grass: '#24794a', pond: '#14594e', leaf: '#5ea83a',
  signal: '#c2311f', blue: '#1f3f8c', mustard: '#e3a62a', navy: '#141b2e'
};
export const FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
export const MONO = 'ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, "Roboto Mono", "DejaVu Sans Mono", monospace';
const TAU = Math.PI * 2;

/* ---------- small canvas helpers ---------- */
const circ = (x, cx, cy, r) => { x.beginPath(); x.arc(cx, cy, r, 0, TAU); };
const ell = (x, cx, cy, rx, ry, rot = 0) => { x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, TAU); };
const box = (x, a, b, w, h) => { x.beginPath(); x.rect(a, b, w, h); };
const poly = (x, pts) => { x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); };
function paint(x, fill, lw, stroke = C.ink) {
  if (fill) { x.fillStyle = fill; x.fill(); }
  if (lw) { x.lineWidth = lw; x.strokeStyle = stroke; x.lineJoin = 'round'; x.lineCap = 'round'; x.stroke(); }
}
function spacing(x, px) { if ('letterSpacing' in x) x.letterSpacing = px + 'px'; }
/** Greedy word wrap at a given font; returns lines or null if a word will not fit. */
function wrap(x, text, maxW, maxLines) {
  const words = String(text).split(/\s+/).filter(Boolean), lines = [];
  let cur = '';
  for (const w of words) {
    const t = cur ? cur + ' ' + w : w;
    if (x.measureText(t).width <= maxW) { cur = t; continue; }
    if (!cur || x.measureText(w).width > maxW) return null;
    lines.push(cur); cur = w;
    if (lines.length >= maxLines) return null;
  }
  if (cur) lines.push(cur);
  return lines.length <= maxLines ? lines : null;
}
/** The largest size from hi down to lo at which text wraps into maxLines. */
function fit(x, text, fontAt, maxW, maxLines, hi, lo, ls = 0) {
  for (let s = hi; s >= lo; s -= 2) {
    x.font = fontAt(s); spacing(x, ls * s);
    const lines = wrap(x, text, maxW, maxLines);
    if (lines) return { size: s, lines };
  }
  x.font = fontAt(lo); spacing(x, ls * lo);
  return { size: lo, lines: wrap(x, text, maxW, 99) || [String(text)] };
}
const heavy = (s) => '900 ' + s + 'px ' + FONT;
const bold = (s) => '700 ' + s + 'px ' + FONT;
const mono = (s, w = 700) => w + ' ' + s + 'px ' + MONO;

/* ---------- the pictures ---------- */
/* Each fills the rectangle (0,0,w,h) it is given, background included. u is the line weight unit. */
const ART = {
  hat(x, w, h, u) {            // the hub: a hat with chips dropping in
    x.fillStyle = C.pitch; x.fillRect(0, 0, w, h);
    const m = Math.min(w, h), cx = w / 2, by = h * 0.8;
    x.strokeStyle = 'rgba(243,236,222,.35)'; x.lineWidth = u * 0.8; x.setLineDash([u * 3, u * 3]);
    x.beginPath(); x.moveTo(0, h * 0.5); x.lineTo(w, h * 0.5); x.stroke(); x.setLineDash([]);
    circ(x, cx, h * 0.5, m * 0.34); x.lineWidth = u * 0.8; x.strokeStyle = 'rgba(243,236,222,.35)'; x.stroke();
    // the chips' paths
    x.setLineDash([u * 2.4, u * 2.4]); x.lineWidth = u * 0.9; x.strokeStyle = C.paper;
    [[-0.42, -1], [0.42, 1]].forEach(([dx, s]) => { x.beginPath(); x.moveTo(cx + dx * w, h * 0.18); x.quadraticCurveTo(cx + dx * w * 0.5, h * 0.02, cx + s * m * 0.05, by - m * 0.2); x.stroke(); });
    x.setLineDash([]);
    // shadow, brim, crown, band
    ell(x, cx + u * 2, by + m * 0.07, m * 0.44, m * 0.08); paint(x, C.ink);
    ell(x, cx, by, m * 0.44, m * 0.1); paint(x, C.signal, u * 1.2);
    x.beginPath(); x.moveTo(cx - m * 0.26, by - m * 0.02); x.bezierCurveTo(cx - m * 0.27, by - m * 0.36, cx + m * 0.27, by - m * 0.36, cx + m * 0.26, by - m * 0.02);
    x.closePath(); paint(x, C.signal, u * 1.2);
    x.beginPath(); x.moveTo(cx - m * 0.262, by - m * 0.1); x.lineTo(cx + m * 0.262, by - m * 0.1); x.lineTo(cx + m * 0.258, by - m * 0.03); x.lineTo(cx - m * 0.258, by - m * 0.03); x.closePath(); paint(x, C.ink);
    ell(x, cx, by - m * 0.012, m * 0.25, m * 0.045); paint(x, C.ink);
    // chips in the air
    [[0.2, 0.2, C.paper], [0.38, 0.12, C.mustard], [0.62, 0.15, C.paper], [0.8, 0.22, C.blue], [0.5, 0.33, C.mustard]].forEach(([fx, fy, col], i) => chip(x, w * fx, h * fy, m * 0.055, col, u, i));
  },
  froggo(x, w, h, u) {          // a frog on a lily pad, our own drawing
    x.fillStyle = C.pond; x.fillRect(0, 0, w, h);
    const m = Math.min(w, h), cx = w / 2, cy = h * 0.66;
    x.strokeStyle = 'rgba(243,236,222,.55)'; x.lineWidth = u * 0.8; x.setLineDash([u * 3, u * 2.4]);
    ell(x, cx, cy, m * 0.62, m * 0.17); x.stroke(); ell(x, cx, cy, m * 0.8, m * 0.24); x.stroke(); x.setLineDash([]);
    // two small pads, far off
    [[0.14, 0.28, 0.07], [0.86, 0.22, 0.06]].forEach(([fx, fy, r]) => { padShape(x, w * fx, h * fy, m * r, m * r * 0.45, 0.6); paint(x, C.leaf, u); });
    // the pad
    padShape(x, cx, cy, m * 0.44, m * 0.13, 0.42); paint(x, C.leaf, u * 1.2);
    x.strokeStyle = 'rgba(22,24,29,.5)'; x.lineWidth = u * 0.6;
    [-0.6, -0.2, 0.25, 0.65].forEach((a) => { x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(Math.PI / 2 + a) * m * 0.38, cy + Math.sin(Math.PI / 2 + a) * m * 0.11); x.stroke(); });
    // back legs
    [-1, 1].forEach((s) => { ell(x, cx + s * m * 0.17, cy - m * 0.04, m * 0.1, m * 0.065, s * 0.3); paint(x, '#79c04c', u); });
    // body
    ell(x, cx, cy - m * 0.1, m * 0.17, m * 0.14); paint(x, '#79c04c', u * 1.2);
    ell(x, cx, cy - m * 0.07, m * 0.1, m * 0.08); paint(x, '#cfe6a8');
    // front feet
    [-1, 1].forEach((s) => { ell(x, cx + s * m * 0.07, cy + m * 0.02, m * 0.045, m * 0.022); paint(x, '#79c04c', u); });
    // head
    ell(x, cx, cy - m * 0.27, m * 0.2, m * 0.11); paint(x, '#79c04c', u * 1.2);
    [-1, 1].forEach((s) => {
      circ(x, cx + s * m * 0.1, cy - m * 0.37, m * 0.065); paint(x, '#79c04c', u * 1.2);
      circ(x, cx + s * m * 0.1, cy - m * 0.375, m * 0.043); paint(x, C.paper, u * 0.7);
      circ(x, cx + s * m * 0.1 + s * m * 0.008, cy - m * 0.37, m * 0.02); paint(x, C.ink);
    });
    x.beginPath(); x.moveTo(cx - m * 0.1, cy - m * 0.25); x.quadraticCurveTo(cx, cy - m * 0.19, cx + m * 0.1, cy - m * 0.25); paint(x, null, u * 1.1);
    [-1, 1].forEach((s) => { circ(x, cx + s * m * 0.03, cy - m * 0.3, m * 0.006); paint(x, C.ink); });
  },
  'match-ball'(x, w, h, u) {    // one good ball on the centre spot
    x.fillStyle = C.pitch; x.fillRect(0, 0, w, h);
    const m = Math.min(w, h), cx = w / 2, cy = h * 0.47, r = m * 0.3;
    x.strokeStyle = 'rgba(243,236,222,.7)'; x.lineWidth = u * 0.9;
    x.beginPath(); x.moveTo(cx, 0); x.lineTo(cx, h); x.stroke(); circ(x, cx, cy, m * 0.42); x.stroke();
    // two flat beams
    poly(x, [[0, h * 0.62], [cx, cy + r * 0.2], [cx, cy + r * 0.5], [0, h * 0.85]]); paint(x, C.mustard, u);
    poly(x, [[w, h * 0.12], [cx, cy - r * 0.5], [cx, cy - r * 0.2], [w, h * 0.38]]); paint(x, C.mustard, u);
    ell(x, cx, cy + r * 1.12, r * 0.9, r * 0.14); paint(x, C.ink);
    ball(x, cx, cy, r, u);
  },
  'the-space'(x, w, h, u) {     // an empty shopfront with a blank sign
    x.fillStyle = C.mustard; x.fillRect(0, 0, w, h);
    const m = Math.min(w, h), fw = Math.min(w * 0.84, m * 1.5), fx = (w - fw) / 2, top = h * 0.14, gy = h * 0.84;
    x.fillStyle = C.ink; x.fillRect(0, gy, w, h - gy);
    box(x, fx, top, fw, gy - top); paint(x, C.blue, u * 1.2);
    box(x, fx - u * 2, top - u * 3, fw + u * 4, u * 5); paint(x, C.navy, u);
    const sy = top + (gy - top) * 0.1, sh = (gy - top) * 0.17;
    box(x, fx + fw * 0.08, sy, fw * 0.84, sh); paint(x, C.paper, u * 1.2);       // the sign, left blank on purpose
    const wy = sy + sh + (gy - top) * 0.09, wh = gy - wy, dw = fw * 0.2, ww = (fw * 0.84 - dw - fw * 0.06) / 2;
    [[fx + fw * 0.08, ww], [fx + fw * 0.08 + ww + fw * 0.03 + dw + fw * 0.03, ww]].forEach(([a, ww2]) => {
      box(x, a, wy, ww2, wh * 0.78); paint(x, C.navy, u * 1.2);
      x.save(); box(x, a, wy, ww2, wh * 0.78); x.clip();
      x.fillStyle = 'rgba(243,236,222,.22)'; poly(x, [[a + ww2 * 0.15, wy + wh * 0.78], [a + ww2 * 0.55, wy], [a + ww2 * 0.72, wy], [a + ww2 * 0.32, wy + wh * 0.78]]); x.fill();
      x.restore();
    });
    const da = fx + fw * 0.08 + ww + fw * 0.03;
    box(x, da, wy, dw, wh); paint(x, C.navy, u * 1.2);
    circ(x, da + dw * 0.78, wy + wh * 0.52, u * 1.2); paint(x, C.mustard);
    box(x, fx + fw * 0.08 + ww * 0.3, wy + wh * 0.22, ww * 0.4, wh * 0.22); paint(x, C.paper, u * 0.8);   // a blank card in the window
  },
  'a-club'(x, w, h, u) {        // a goal, a ball on its way in
    x.fillStyle = C.blue; x.fillRect(0, 0, w, h);
    const gy = h * 0.8; x.fillStyle = C.ink; x.fillRect(0, gy, w, h - gy);
    const gw = Math.min(w * 0.72, h * 1.3), gx = (w - gw) / 2, gt = h * 0.2, post = Math.max(u * 3, gw * 0.03);
    box(x, gx, gt, gw, gy - gt); paint(x, C.navy);
    x.strokeStyle = 'rgba(243,236,222,.6)'; x.lineWidth = u * 0.6;
    const step = gw / 14;
    for (let a = gx + step; a < gx + gw; a += step) { x.beginPath(); x.moveTo(a, gt); x.lineTo(a, gy); x.stroke(); }
    for (let b = gt + step; b < gy; b += step) { x.beginPath(); x.moveTo(gx, b); x.lineTo(gx + gw, b); x.stroke(); }
    box(x, gx - post, gt - post, post, gy - gt + post); paint(x, C.paper, u);
    box(x, gx + gw, gt - post, post, gy - gt + post); paint(x, C.paper, u);
    box(x, gx - post, gt - post, gw + post * 2, post); paint(x, C.paper, u);
    // the box line on the grass
    x.strokeStyle = C.paper; x.lineWidth = u * 1.2; x.beginPath(); x.moveTo(gx - gw * 0.12, h); x.lineTo(gx - post, gy); x.moveTo(gx + gw + post, gy); x.lineTo(gx + gw * 1.12, h); x.stroke();
    // the flight of the ball
    x.setLineDash([u * 3, u * 2.4]); x.strokeStyle = C.signal; x.lineWidth = u * 1.6;
    x.beginPath(); x.moveTo(gx + gw * 0.18, h * 0.97); x.quadraticCurveTo(gx + gw * 0.35, gt + (gy - gt) * 0.05, gx + gw * 0.78, gt + (gy - gt) * 0.3); x.stroke(); x.setLineDash([]);
    ball(x, gx + gw * 0.8, gt + (gy - gt) * 0.3, Math.min(w, h) * 0.07, u);
    // a corner flag
    const fx = Math.max(u * 6, gx * 0.35);
    x.strokeStyle = C.paper; x.lineWidth = u * 1.2; x.beginPath(); x.moveTo(fx, gy); x.lineTo(fx, gy - h * 0.3); x.stroke();
    poly(x, [[fx, gy - h * 0.3], [fx + h * 0.12, gy - h * 0.26], [fx, gy - h * 0.21]]); paint(x, C.signal, u);
  },
  'premier-league'(x, w, h, u) { // a floodlit ground at night, a hat on the centre spot
    x.fillStyle = C.navy; x.fillRect(0, 0, w, h);
    const sy = h * 0.5, py = h * 0.72;
    // beams, flat
    x.fillStyle = 'rgba(227,166,42,.28)';
    poly(x, [[w * 0.16, h * 0.2], [w * 0.5, py], [w * 0.3, py]]); x.fill();
    poly(x, [[w * 0.84, h * 0.2], [w * 0.5, py], [w * 0.7, py]]); x.fill();
    // the stand, in tiers
    poly(x, [[w * 0.06, py], [w * 0.12, sy], [w * 0.88, sy], [w * 0.94, py]]); paint(x, C.signal, u * 1.2);
    x.strokeStyle = C.ink; x.lineWidth = u * 1.4;
    for (let i = 1; i < 4; i++) { const yy = sy + (py - sy) * i / 4, k = (yy - sy) / (py - sy); x.beginPath(); x.moveTo(w * (0.12 - 0.06 * k), yy); x.lineTo(w * (0.88 + 0.06 * k), yy); x.stroke(); }
    // the pitch
    box(x, 0, py, w, h - py); paint(x, C.pitch);
    for (let i = 0; i < 8; i++) if (i % 2) { x.fillStyle = C.grass; x.fillRect(i * w / 8, py, w / 8, h - py); }
    x.strokeStyle = C.paper; x.lineWidth = u;
    x.beginPath(); x.moveTo(w / 2, py); x.lineTo(w / 2, h); x.stroke();
    ell(x, w / 2, py + (h - py) * 0.5, w * 0.12, (h - py) * 0.3); x.stroke();
    x.beginPath(); x.moveTo(0, py + u / 2); x.lineTo(w, py + u / 2); x.stroke();
    // the hat on the centre spot
    const hx = w / 2, hy = py + (h - py) * 0.5, hs = Math.min(w, h) * 0.05;
    ell(x, hx, hy, hs * 1.3, hs * 0.38); paint(x, C.signal, u * 0.8);
    x.beginPath(); x.moveTo(hx - hs * 0.75, hy); x.bezierCurveTo(hx - hs * 0.8, hy - hs * 1.05, hx + hs * 0.8, hy - hs * 1.05, hx + hs * 0.75, hy); paint(x, C.signal, u * 0.8);
    // two floodlight towers
    [0.16, 0.84].forEach((fx) => {
      const tx = w * fx, top = h * 0.2, lw2 = Math.min(w, h) * 0.13;
      x.strokeStyle = C.paper; x.lineWidth = u * 1.2;
      x.beginPath(); x.moveTo(tx - lw2 * 0.12, top); x.lineTo(tx - lw2 * 0.26, py); x.moveTo(tx + lw2 * 0.12, top); x.lineTo(tx + lw2 * 0.26, py); x.stroke();
      for (let i = 1; i < 4; i++) { const k = i / 4, yy = top + (py - top) * k, hw = lw2 * (0.12 + 0.14 * k); x.beginPath(); x.moveTo(tx - hw, yy); x.lineTo(tx + hw, yy); x.stroke(); }
      box(x, tx - lw2 / 2, top - lw2 * 0.55, lw2, lw2 * 0.55); paint(x, C.signal, u * 1.2, C.paper);
      x.fillStyle = C.paper;
      for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { box(x, tx - lw2 / 2 + lw2 * (0.1 + c * 0.21), top - lw2 * 0.55 + lw2 * (0.1 + r * 0.22), lw2 * 0.15, lw2 * 0.13); x.fill(); }
    });
  },
  spins(x, w, h, u) {           // the spin hub: the wheel, with pennies going in the hat
    x.fillStyle = C.signal; x.fillRect(0, 0, w, h);
    const m = Math.min(w, h);
    wheel(x, w / 2, h * 0.43, m * 0.33, u, 0.3);
    ell(x, w / 2, h * 0.92, m * 0.3, m * 0.05); paint(x, C.ink);
    [-0.2, 0.06, 0.24].forEach((dx, i) => chip(x, w / 2 + dx * m, h * (0.84 - i * 0.03), m * 0.04, C.mustard, u, i));
  },
  wheel(x, w, h, u) {
    x.fillStyle = C.mustard; x.fillRect(0, 0, w, h);
    const m = Math.min(w, h);
    x.strokeStyle = C.ink; x.lineWidth = u; x.setLineDash([u * 3, u * 2.4]);
    circ(x, w / 2, h * 0.53, m * 0.46); x.stroke(); x.setLineDash([]);
    wheel(x, w / 2, h * 0.53, m * 0.38, u, 0.5);
  },
  capsule(x, w, h, u) {         // a capsule machine
    x.fillStyle = C.blue; x.fillRect(0, 0, w, h);
    const m = Math.min(w, h), cx = w / 2 - m * 0.05, gy = h * 0.9;
    x.fillStyle = C.ink; x.fillRect(0, gy, w, h - gy);
    box(x, cx - m * 0.26, h * 0.56, m * 0.52, gy - h * 0.56); paint(x, C.signal, u * 1.2);
    box(x, cx - m * 0.1, h * 0.7, m * 0.2, m * 0.12); paint(x, C.ink);
    circ(x, cx, h * 0.36, m * 0.3); paint(x, C.paper, u * 1.2);
    const caps = [[-0.14, 0.42, C.mustard], [0.05, 0.47, C.blue], [0.17, 0.38, C.signal], [-0.06, 0.32, C.pitch], [0.12, 0.25, C.mustard], [-0.16, 0.26, C.signal], [0.0, 0.2, C.blue]];
    x.save(); circ(x, cx, h * 0.36, m * 0.3 - u); x.clip();
    caps.forEach(([dx, fy, col]) => { capsuleShape(x, cx + dx * m * 1.2, h * fy + m * 0.02, m * 0.075, col, u); });
    x.restore();
    ell(x, cx - m * 0.12, h * 0.24, m * 0.05, m * 0.09, 0.6); x.fillStyle = 'rgba(255,255,255,.55)'; x.fill();
    // the crank
    circ(x, cx + m * 0.36, h * 0.66, m * 0.07); paint(x, C.paper, u * 1.2);
    box(x, cx + m * 0.355, h * 0.66 - m * 0.13, m * 0.03, m * 0.13); paint(x, C.paper, u);
    circ(x, cx + m * 0.37, h * 0.66 - m * 0.13, m * 0.03); paint(x, C.mustard, u);
    capsuleShape(x, cx + m * 0.42, gy - m * 0.05, m * 0.06, C.mustard, u);
  },
  ball(x, w, h, u) {            // a ball spinning on a fingertip
    x.fillStyle = C.pitch; x.fillRect(0, 0, w, h);
    const m = Math.min(w, h), cx = w / 2, cy = h * 0.4, r = m * 0.25;
    x.strokeStyle = C.mustard; x.lineWidth = u * 2;
    [1.25, 1.45].forEach((k, i) => { x.beginPath(); x.arc(cx, cy, r * k, Math.PI * (1.1 + i * 0.1), Math.PI * (1.6 + i * 0.1)); x.stroke(); x.beginPath(); x.arc(cx, cy, r * k, Math.PI * (0.1 + i * 0.1), Math.PI * (0.6 + i * 0.1)); x.stroke(); });
    // a fingertip
    x.beginPath(); x.moveTo(cx - m * 0.07, h); x.lineTo(cx - m * 0.06, cy + r * 1.2); x.quadraticCurveTo(cx, cy + r * 0.95, cx + m * 0.06, cy + r * 1.2); x.lineTo(cx + m * 0.07, h); paint(x, '#e2b28c', u * 1.2);
    ell(x, cx, cy + r * 1.12, m * 0.03, m * 0.018); paint(x, '#f4dcc8', u * 0.6);
    ball(x, cx, cy, r, u);
  },
  bars(x, w, h, u, d) {         // two columns, drawn to scale: d = { a, b, la, lb }
    x.fillStyle = C.navy; x.fillRect(0, 0, w, h);
    const base = h * 0.8, top = h * 0.1, max = Math.max(d.a, d.b, d.b2 || 0), bw = w * 0.24, fs = Math.round(Math.min(h * 0.05, w * 0.042));
    x.strokeStyle = 'rgba(243,236,222,.3)'; x.lineWidth = u * 0.6;
    for (let i = 1; i <= 4; i++) { const yy = base - (base - top) * i / 4; x.beginPath(); x.moveTo(w * 0.12, yy); x.lineTo(w * 0.88, yy); x.stroke(); }
    [[w * 0.18, d.a, C.mustard, d.la], [w * 0.58, d.b, C.signal, d.lb]].forEach(([bx, v, col, lab]) => {
      const bh = (base - top) * v / max;
      if (col === C.signal && d.b2 > v) {   // the higher reported figure, drawn as an outline only
        const bh2 = (base - top) * d.b2 / max;
        x.setLineDash([u * 2.4, u * 2]); box(x, bx, base - bh2, bw, bh2 - bh); paint(x, null, u * 1.2, C.signal); x.setLineDash([]);
      }
      box(x, bx, base - bh, bw, bh); paint(x, col, u * 1.2);
      x.fillStyle = C.paper; x.textAlign = 'center'; x.textBaseline = 'top'; x.font = mono(fs); spacing(x, 0);
      (lab || '').split('\n').forEach((t, i) => x.fillText(t, bx + bw / 2, base + h * 0.03 + i * fs * 1.25));
    });
    x.strokeStyle = C.paper; x.lineWidth = u * 1.2; x.beginPath(); x.moveTo(w * 0.1, base); x.lineTo(w * 0.9, base); x.stroke();
  },
  crowd(x, w, h, u) {           // a crowd of small heads, each with a chip
    x.fillStyle = C.blue; x.fillRect(0, 0, w, h);
    const m = Math.min(w, h), r = m * 0.045;
    let i = 0;
    for (let row = 0; row < 6; row++) {
      const yy = h * 0.2 + row * r * 2.9;
      if (yy > h - r) break;
      for (let col = 0; col * r * 2.6 < w + r; col++) {
        const xx = col * r * 2.6 + (row % 2) * r * 1.3;
        circ(x, xx, yy, r); paint(x, [C.paper, C.mustard, C.paper, C.signal][(i++) % 4], u * 0.8);
      }
    }
  },
  ledger(x, w, h, u) {          // two price tags for the same number in two currencies
    x.fillStyle = C.paper2; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(22,24,29,.25)'; x.lineWidth = u * 0.6;
    for (let yy = h * 0.12; yy < h; yy += h * 0.1) { x.beginPath(); x.moveTo(0, yy); x.lineTo(w, yy); x.stroke(); }
    x.strokeStyle = C.signal; x.beginPath(); x.moveTo(w * 0.1, 0); x.lineTo(w * 0.1, h); x.stroke();
    [['GBP 1.25 BN', -0.07, w * 0.3, C.mustard], ['USD 1.25 BN', 0.06, w * 0.7, C.paper]].forEach(([t, rot, cx, col]) => {
      x.save(); x.translate(cx, h * 0.52); x.rotate(rot);
      const tw = w * 0.38, th = Math.min(h * 0.34, tw * 0.5);
      poly(x, [[-tw / 2, -th / 2], [tw / 2 - th * 0.3, -th / 2], [tw / 2, 0], [tw / 2 - th * 0.3, th / 2], [-tw / 2, th / 2]]); paint(x, col, u * 1.2);
      circ(x, tw / 2 - th * 0.22, 0, th * 0.06); paint(x, C.paper2, u);
      x.fillStyle = C.ink; x.textAlign = 'center'; x.textBaseline = 'middle';
      const f = fit(x, t, (s) => mono(s, 800), tw - th * 0.75, 1, Math.round(th * 0.3), 8);
      x.font = mono(f.size, 800); x.fillText(t, -th * 0.2, 0);
      x.restore();
    });
    x.fillStyle = C.ink; x.font = heavy(Math.round(h * 0.2)); x.textAlign = 'center'; x.textBaseline = 'middle'; spacing(x, 0);
    x.fillText('?', w * 0.5, h * 0.2);
  },
  gate(x, w, h, u) {            // a closed gate in a tunnel
    x.fillStyle = C.navy; x.fillRect(0, 0, w, h);
    const m = Math.min(w, h), cx = w / 2, gy = h * 0.88, aw = m * 0.7;
    x.fillStyle = C.ink; x.fillRect(0, gy, w, h - gy);
    x.beginPath(); x.moveTo(cx - aw / 2, gy); x.lineTo(cx - aw / 2, h * 0.38); x.arc(cx, h * 0.38, aw / 2, Math.PI, 0); x.lineTo(cx + aw / 2, gy); x.closePath(); paint(x, C.pitch, u * 1.2);
    for (let i = 0; i <= 7; i++) { const bx = cx - aw / 2 + aw * i / 7; x.strokeStyle = C.mustard; x.lineWidth = u * 1.8; x.beginPath(); x.moveTo(bx, gy); x.lineTo(bx, h * 0.38 - (i > 0 && i < 7 ? Math.sqrt(Math.max(0, (aw / 2) ** 2 - (bx - cx) ** 2)) * 0.98 : 0)); x.stroke(); }
    [0.55, 0.75].forEach((fy) => { x.strokeStyle = C.mustard; x.lineWidth = u * 2.2; x.beginPath(); x.moveTo(cx - aw / 2, h * fy); x.lineTo(cx + aw / 2, h * fy); x.stroke(); });
    box(x, cx - m * 0.05, h * 0.6, m * 0.1, m * 0.12); paint(x, C.signal, u);
  },
  tiles(x, w, h, u) {           // a wall of donated artworks
    x.fillStyle = C.paper2; x.fillRect(0, 0, w, h);
    const cols = [C.signal, C.blue, C.mustard, C.pitch, C.navy, C.paper];
    const s = Math.min(w, h) * 0.16, g = s * 0.28;
    let i = 0;
    for (let yy = g; yy + s < h; yy += s + g) for (let xx = g; xx + s < w; xx += s + g) {
      box(x, xx, yy, s, s); paint(x, cols[(i * 7 + (i >> 2)) % cols.length], u);
      if (i % 3 === 0) { circ(x, xx + s / 2, yy + s / 2, s * 0.22); paint(x, C.paper, u * 0.7); }
      i++;
    }
  },
  routes(x, w, h, u) {          // two routes out of a hat: to the payee, or back to you
    x.fillStyle = C.blue; x.fillRect(0, 0, w, h);
    const m = Math.min(w, h), hx = w * 0.5, hy = h * 0.3;
    x.strokeStyle = C.paper; x.lineWidth = u * 2.2; x.setLineDash([u * 3, u * 2.4]);
    x.beginPath(); x.moveTo(hx, hy + m * 0.08); x.quadraticCurveTo(hx - w * 0.3, h * 0.4, w * 0.18, h * 0.76); x.stroke();
    x.beginPath(); x.moveTo(hx, hy + m * 0.08); x.quadraticCurveTo(hx + w * 0.3, h * 0.4, w * 0.82, h * 0.76); x.stroke(); x.setLineDash([]);
    ell(x, hx, hy + m * 0.06, m * 0.2, m * 0.05); paint(x, C.signal, u);
    x.beginPath(); x.moveTo(hx - m * 0.12, hy + m * 0.05); x.bezierCurveTo(hx - m * 0.13, hy - m * 0.15, hx + m * 0.13, hy - m * 0.15, hx + m * 0.12, hy + m * 0.05); paint(x, C.signal, u);
    const fs = Math.round(Math.min(m * 0.065, w * 0.034)), th = fs * 2;
    [['TO THE PAYEE', C.mustard, 'left'], ['BACK TO YOU', C.paper, 'right']].forEach(([t, col, side]) => {
      x.font = mono(fs, 800); spacing(x, 0);
      const tw = x.measureText(t).width + fs * 1.2, left = side === 'left' ? u * 3 : w - tw - u * 3;
      box(x, left, h * 0.78, tw, th); paint(x, col, u);
      x.fillStyle = C.ink; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, left + tw / 2, h * 0.78 + th / 2);
    });
  }
};
function padShape(x, cx, cy, rx, ry, notch) { x.beginPath(); x.moveTo(cx, cy); x.ellipse(cx, cy, rx, ry, 0, -Math.PI / 2 + notch * 0.25, -Math.PI / 2 - notch * 0.25 + TAU); x.closePath(); }
function capsuleShape(x, cx, cy, r, col, u) {
  x.save(); circ(x, cx, cy, r); x.clip();
  x.fillStyle = col; x.fillRect(cx - r, cy - r, r * 2, r); x.fillStyle = C.paper; x.fillRect(cx - r, cy, r * 2, r);
  x.restore(); circ(x, cx, cy, r); paint(x, null, u); x.beginPath(); x.moveTo(cx - r, cy); x.lineTo(cx + r, cy); paint(x, null, u * 0.8);
}
/** A plain football: white, ink patches, our own simple pattern. */
export function ball(x, cx, cy, r, u) {
  circ(x, cx, cy, r); paint(x, '#fbf7ee');
  x.save(); circ(x, cx, cy, r); x.clip();
  const pent = (px, py, pr, rot) => { poly(x, Array.from({ length: 5 }, (_, i) => [px + Math.cos(rot + i * TAU / 5) * pr, py + Math.sin(rot + i * TAU / 5) * pr])); };
  pent(cx, cy, r * 0.3, -Math.PI / 2); paint(x, C.ink);
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + i * TAU / 5 + TAU / 10;
    pent(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92, r * 0.3, a + Math.PI); paint(x, C.ink);
    const b = -Math.PI / 2 + i * TAU / 5;
    x.beginPath(); x.moveTo(cx + Math.cos(b) * r * 0.3, cy + Math.sin(b) * r * 0.3); x.lineTo(cx + Math.cos(b) * r * 0.66, cy + Math.sin(b) * r * 0.66); paint(x, null, Math.max(1, r * 0.045));
  }
  x.restore();
  x.beginPath(); x.arc(cx, cy, r * 0.8, Math.PI * 1.15, Math.PI * 1.45); paint(x, null, Math.max(1.5, r * 0.08), C.mustard);
  circ(x, cx, cy, r); paint(x, null, u * 1.3);
}
/** A chip with the plain tez sign. */
export function chip(x, cx, cy, r, col, u, seed = 0) {
  circ(x, cx, cy, r); paint(x, col, u);
  circ(x, cx, cy, r * 0.62); paint(x, null, u * 0.7);
  x.fillStyle = col === C.blue ? C.paper : C.ink; x.textAlign = 'center'; x.textBaseline = 'middle'; spacing(x, 0);
  x.font = '800 ' + Math.round(r * 0.95) + 'px ' + FONT; x.fillText('ꜩ', cx, cy + r * 0.04);
}
/** The penny wheel: five equal wedges in the poster colours, a pointer on top. */
export function wheel(x, cx, cy, r, u, turn = 0) {
  const cols = [C.pitch, C.mustard, C.blue, C.signal, C.navy];
  cols.forEach((col, k) => { const a0 = -Math.PI / 2 + turn + k * TAU / 5; x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, r, a0, a0 + TAU / 5); x.closePath(); paint(x, col, u); });
  circ(x, cx, cy, r); paint(x, null, u * 1.6);
  circ(x, cx, cy, r * 0.16); paint(x, C.paper, u * 1.2); circ(x, cx, cy, r * 0.06); paint(x, C.ink);
  poly(x, [[cx - r * 0.12, cy - r * 1.12], [cx + r * 0.12, cy - r * 1.12], [cx, cy - r * 0.9]]); paint(x, C.paper, u * 1.2);
}

/* small emblems for the chips, hats and wheel wedges: the same pictures, pared down */
export function icon(x, kind, cx, cy, r) {
  const u = Math.max(1, r * 0.08);
  x.save(); x.lineCap = 'round'; x.lineJoin = 'round';
  if (kind === 'match-ball') ball(x, cx, cy, r * 0.92, u);
  else if (kind === 'froggo') {
    ell(x, cx, cy + r * 0.3, r, r * 0.4); paint(x, C.leaf, u);
    ell(x, cx, cy, r * 0.62, r * 0.42); paint(x, '#79c04c', u);
    [-1, 1].forEach((s) => { circ(x, cx + s * r * 0.32, cy - r * 0.36, r * 0.24); paint(x, '#79c04c', u); circ(x, cx + s * r * 0.32, cy - r * 0.38, r * 0.14); paint(x, C.paper); circ(x, cx + s * r * 0.34, cy - r * 0.36, r * 0.07); paint(x, C.ink); });
    x.beginPath(); x.moveTo(cx - r * 0.3, cy + r * 0.06); x.quadraticCurveTo(cx, cy + r * 0.26, cx + r * 0.3, cy + r * 0.06); paint(x, null, u);
  } else if (kind === 'the-space') {
    box(x, cx - r, cy - r * 0.7, r * 2, r * 1.4); paint(x, C.blue, u);
    box(x, cx - r * 0.8, cy - r * 0.56, r * 1.6, r * 0.34); paint(x, C.paper, u);
    box(x, cx - r * 0.8, cy - r * 0.08, r * 0.6, r * 0.62); paint(x, C.navy); box(x, cx + r * 0.2, cy - r * 0.08, r * 0.6, r * 0.62); paint(x, C.navy);
  } else if (kind === 'a-club') {
    box(x, cx - r, cy - r * 0.55, r * 2, r * 1.1); paint(x, C.navy);
    x.strokeStyle = 'rgba(243,236,222,.6)'; x.lineWidth = u * 0.5;
    for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(cx - r + i * r / 3, cy - r * 0.55); x.lineTo(cx - r + i * r / 3, cy + r * 0.55); x.stroke(); }
    for (let j = 1; j < 3; j++) { x.beginPath(); x.moveTo(cx - r, cy - r * 0.55 + j * r * 0.37); x.lineTo(cx + r, cy - r * 0.55 + j * r * 0.37); x.stroke(); }
    x.strokeStyle = C.paper; x.lineWidth = u * 1.6; x.beginPath(); x.moveTo(cx - r, cy + r * 0.55); x.lineTo(cx - r, cy - r * 0.55); x.lineTo(cx + r, cy - r * 0.55); x.lineTo(cx + r, cy + r * 0.55); x.stroke();
  } else if (kind === 'premier-league') {
    box(x, cx - r, cy - r * 0.1, r * 2, r * 0.7); paint(x, C.pitch, u);
    poly(x, [[cx - r, cy - r * 0.1], [cx - r * 0.8, cy - r * 0.5], [cx + r * 0.8, cy - r * 0.5], [cx + r, cy - r * 0.1]]); paint(x, C.signal, u);
    [-1, 1].forEach((s) => { x.strokeStyle = C.paper; x.lineWidth = u; x.beginPath(); x.moveTo(cx + s * r * 0.7, cy - r * 0.1); x.lineTo(cx + s * r * 0.7, cy - r * 0.8); x.stroke(); box(x, cx + s * r * 0.7 - r * 0.2, cy - r * 0.95, r * 0.4, r * 0.22); paint(x, C.mustard, u * 0.6); });
  } else if (kind === 'spins') {
    wheel(x, cx, cy + r * 0.12, r * 0.8, u * 0.8, 0.3);
  } else {
    ell(x, cx, cy + r * 0.4, r, r * 0.3); paint(x, C.signal, u);
    x.beginPath(); x.moveTo(cx - r * 0.6, cy + r * 0.4); x.bezierCurveTo(cx - r * 0.62, cy - r * 0.6, cx + r * 0.62, cy - r * 0.6, cx + r * 0.6, cy + r * 0.4); paint(x, C.signal, u);
  }
  x.restore();
}

/* ---------- the mark ---------- */
function mark(x, rx, by, s, col = C.ink) {   // right-aligned at rx, baseline by
  x.font = heavy(s); spacing(x, -0.02 * s); x.fillStyle = col; x.textAlign = 'right'; x.textBaseline = 'alphabetic';
  x.fillText('WHIP ROUND', rx, by);
  const tw = x.measureText('WHIP ROUND').width, hx = rx - tw - s * 0.95, hy = by - s * 0.3;
  ell(x, hx, hy + s * 0.12, s * 0.62, s * 0.17); paint(x, C.signal, Math.max(1.5, s * 0.07));
  x.beginPath(); x.moveTo(hx - s * 0.36, hy + s * 0.1); x.bezierCurveTo(hx - s * 0.38, hy - s * 0.55, hx + s * 0.38, hy - s * 0.55, hx + s * 0.36, hy + s * 0.1); paint(x, C.signal, Math.max(1.5, s * 0.07));
  x.fillStyle = C.ink; x.fillRect(hx - s * 0.36, hy - s * 0.06, s * 0.72, s * 0.1);
}
function tagBox(x, text, ax, ay, s, fill, col, align = 'left') {
  x.font = mono(s, 800); spacing(x, s * 0.08);
  const tw = x.measureText(text).width, padX = s * 0.55, h = s * 1.7, w = tw + padX * 2;
  const left = align === 'right' ? ax - w : ax;
  box(x, left, ay, w, h); x.fillStyle = fill; x.fill();
  x.fillStyle = col; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(text, left + padX, ay + h / 2 + s * 0.05);
  return w;
}
function framed(x, a, b, w, h, u, fn) {   // a panel with a hard offset shadow
  const sh = u * 4;
  x.fillStyle = C.ink; x.fillRect(a + sh, b + sh, w, h);
  x.save(); x.translate(a, b); box(x, 0, 0, w, h); x.clip(); fn(x, w, h); x.restore();
  box(x, a, b, w, h); paint(x, null, u * 1.6);
}

/**
 * Paint a whole poster. spec: { kicker, tag, tagColor, title, line, lineColor, art, artData,
 *   figure: { big, small }, rows: [{ n, title, value }], quote: { text, source }, foot, url }
 * W x H is 1080x1350 (portrait) or 1200x630 (landscape).
 */
export function drawPoster(x, W, H, spec) {
  const land = W > H, u = W / 360;
  x.save();
  x.textAlign = 'left'; x.textBaseline = 'alphabetic';
  x.fillStyle = C.paper; x.fillRect(0, 0, W, H);
  // the outer frame
  const fr = land ? 14 : 20; box(x, fr, fr, W - fr * 2, H - fr * 2); paint(x, null, land ? 5 : 6);
  const pad = land ? 44 : 60;
  const ks = land ? 20 : 30;
  // kicker and tag
  x.fillStyle = C.ink; x.font = mono(ks); spacing(x, ks * 0.1); x.textBaseline = 'middle';
  const tagW = spec.tag ? (() => { x.save(); const w = tagBox(x, spec.tag, W - pad, pad - 4, ks, spec.tagColor || C.ink, spec.tagColor === C.mustard ? C.ink : C.paper, 'right'); x.restore(); return w; })() : 0;
  x.fillStyle = C.ink; x.font = mono(ks); spacing(x, ks * 0.1); x.textAlign = 'left'; x.textBaseline = 'middle';
  const kf = fit(x, spec.kicker || '', (s) => mono(s), W - pad * 2 - tagW - 20 - (land ? W * 0.44 : 0), 1, ks, 12, 0.1);
  x.fillText(kf.lines[0] || '', pad, pad - 4 + ks * 0.85);
  let y = pad + ks * 1.9;
  const colW = land ? W * 0.52 - pad : W - pad * 2;
  x.fillStyle = C.ink; x.fillRect(pad, y, land ? W - pad * 2 : colW, land ? 5 : 8);
  y += land ? 22 : 34;

  // footer first, so the middle knows its room
  const fs = land ? 17 : 26, footY = H - pad - (land ? 2 : 6);
  const leftTag = spec.foot || 'PLEDGES ONLY · NO MONEY MOVES';
  const blocks = [];
  // title
  const titleCaps = String(spec.title || '').toUpperCase();
  let title = null;
  if (titleCaps) {
    const hi = land ? (spec.quote ? 40 : 84) : (spec.quote ? 70 : 128);
    title = fit(x, titleCaps, heavy, colW, spec.quote ? 2 : 3, hi, land ? 30 : 48, -0.03);
  }
  // body pieces measured at fixed sizes
  const lineS = land ? 25 : 38;
  let lineLines = [];
  if (spec.line) { x.font = bold(lineS); spacing(x, 0); lineLines = wrap(x, spec.line, colW, 3) || [spec.line]; }

  const footH = land ? 58 : 96;
  const bottom = footY - footH;
  let midH = 0, quote = null, figure = null;
  if (spec.quote) {
    const qhi = land ? 50 : 66;
    quote = fit(x, spec.quote.text, (s) => '800 ' + s + 'px ' + FONT, colW, land ? 6 : 6, qhi, land ? 22 : 34, -0.015);
    x.font = bold(land ? 17 : 25); spacing(x, 0);
    quote.src = wrap(x, spec.quote.source || '', colW, 3) || [spec.quote.source || ''];
    quote.h = quote.lines.length * quote.size * 1.08 + 14 + quote.src.length * (land ? 22 : 32);
    midH = quote.h;
  } else if (spec.rows) {
    midH = spec.rows.length * (land ? 46 : 70);
  } else if (spec.figure) {
    figure = fit(x, spec.figure.big, heavy, colW, 1, land ? 92 : 150, 36, -0.035);
    x.font = bold(land ? 23 : 34); spacing(x, 0);
    figure.small = wrap(x, spec.figure.small || '', colW, 2) || [spec.figure.small || ''];
    figure.h = figure.size * 0.95 + 10 + figure.small.length * (land ? 28 : 42);
    midH = figure.h;
  }

  // shrink the title until everything fits
  if (title) {
    const lineH = lineLines.length ? lineLines.length * lineS * 1.12 + (land ? 10 : 16) : 0;
    const budget = (bottom - y) - lineH - midH - (land ? 24 : 470);
    const th = (t) => t.size * 0.82 + (t.lines.length - 1) * t.size * 0.9 + (land ? 14 : 22);
    while (th(title) > budget && title.size > (land ? 30 : 48)) title = fit(x, titleCaps, heavy, colW, spec.quote ? 2 : 3, title.size - 4, land ? 30 : 48, -0.03);
  }
  // title
  if (title) {
    x.fillStyle = C.ink; x.font = heavy(title.size); spacing(x, -0.03 * title.size); x.textBaseline = 'alphabetic'; x.textAlign = 'left';
    title.lines.forEach((t, i) => { y += i ? title.size * 0.9 : title.size * 0.82; x.fillText(t, pad, y); });
    y += land ? 14 : 22;
  }
  if (lineLines.length) {
    x.fillStyle = spec.lineColor || C.ink; x.font = bold(lineS); spacing(x, 0);
    lineLines.forEach((t) => { y += lineS * 1.12; x.fillText(t, pad, y); });
    y += land ? 10 : 16;
  }

  // the picture
  if (land) {
    const ax = W * 0.55, aw = W - ax - pad - 8, ay = pad + ks * 1.9 + 30, ah = H - ay - pad - 8;
    framed(x, ax, ay, aw, ah, u * 0.9, (c, w, h) => ART[spec.art](c, w, h, u * 0.9, spec.artData || {}));
  } else {
    const ay = y + 16, ah = bottom - midH - (midH ? 40 : 10) - ay;
    if (ah > 60) { framed(x, pad, ay, W - pad * 2 - 14, ah, u, (c, w, h) => ART[spec.art](c, w, h, u, spec.artData || {})); y = ay + ah + 14 + 34; }
  }
  if (land && !quote) y = Math.max(y, bottom - midH - 6);

  // the middle: a figure, a quote or the ladder rows
  x.textAlign = 'left'; x.textBaseline = 'alphabetic';
  if (figure) {
    let fy = land ? bottom - figure.h + figure.size * 0.82 : y + figure.size * 0.78;
    x.fillStyle = C.ink; x.font = heavy(figure.size); spacing(x, -0.035 * figure.size); x.fillText(spec.figure.big, pad, fy);
    fy += 10; x.font = bold(land ? 23 : 34); spacing(x, 0); x.fillStyle = C.ink;
    figure.small.forEach((t) => { fy += land ? 28 : 42; x.fillText(t, pad, fy); });
  } else if (quote) {
    let qy = land ? y + 6 : y - 8;
    x.fillStyle = C.ink; x.font = '800 ' + quote.size + 'px ' + FONT; spacing(x, -0.015 * quote.size);
    quote.lines.forEach((t) => { qy += quote.size * 1.08; x.fillText(t, pad, qy); });
    qy += 14; x.font = bold(land ? 17 : 25); spacing(x, 0); x.fillStyle = '#3d3f45';
    quote.src.forEach((t) => { qy += land ? 22 : 32; x.fillText(t, pad, qy); });
  } else if (spec.rows) {
    const rh = land ? 46 : 70; let ry = land ? bottom - midH : y - 10;
    spec.rows.forEach((r, i) => {
      x.fillStyle = C.ink; x.fillRect(pad, ry, colW, land ? 2 : 3);
      const mid = ry + rh / 2 + 2;
      const nb = land ? 34 : 52;
      box(x, pad, mid - nb / 2, nb, nb); paint(x, r.color || C.ink);
      x.fillStyle = r.color === C.mustard || r.color === C.paper ? C.ink : C.paper; x.font = mono(land ? 16 : 24, 800); spacing(x, 0); x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(String(r.n).padStart(2, '0'), pad + nb / 2, mid + 1);
      x.textAlign = 'right'; x.fillStyle = C.ink; x.font = mono(land ? 17 : 26, 800); spacing(x, 0);
      const vw = x.measureText(r.value).width; x.fillText(r.value, pad + colW, mid + 1);
      x.textAlign = 'left';
      const tf = fit(x, r.title.toUpperCase(), heavy, colW - nb - vw - 40, 1, land ? 22 : 33, 12, -0.02);
      x.font = heavy(tf.size); x.fillText(tf.lines[0], pad + nb + 16, mid + 2);
      ry += rh;
      if (i === spec.rows.length - 1) { x.fillStyle = C.ink; x.fillRect(pad, ry, colW, land ? 2 : 3); }
    });
  }

  // footer: the Pledges only tag, the mark, the address
  x.fillStyle = C.ink; x.fillRect(pad, footY - footH + (land ? 8 : 12), land ? W * 0.52 - pad : W - pad * 2, land ? 3 : 5);
  x.save(); tagBox(x, leftTag, pad, footY - fs * 1.7 - (land ? 18 : 30), fs, C.signal, C.paper); x.restore();
  x.textBaseline = 'alphabetic'; x.textAlign = 'left'; x.fillStyle = C.ink; x.font = mono(land ? 14 : 21, 600); spacing(x, 1);
  x.fillText(spec.url || 'pointcast.xyz/whip-round', pad, footY);
  mark(x, land ? W * 0.52 : W - pad, footY - (land ? 18 : 28), land ? 24 : 40);
  x.restore();
}

/** A finished poster as a PNG blob at its full size. */
export function posterBlob(spec, W = 1080, H = 1350) {
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  drawPoster(c.getContext('2d'), W, H, spec);
  return new Promise((ok) => c.toBlob((b) => ok(b), 'image/png'));
}

/* ---------- the sharable: a poster plus the ways to send it ---------- */
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const reduce = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
let sheet = null;
/** The share sheet for browsers with no share menu: the line, Text it, Copy link, Close. */
export function openSheet(d) {
  closeSheet();
  sheet = el('div', 'wr-sheet'); sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', 'Send this link');
  const line = el('p', 'wr-sheet-line', d.text || d.title);
  const sms = el('a', 'wr-btn wr-btn--ink', 'Text it'); sms.href = smsHref(d);
  const copy = el('button', 'wr-btn wr-btn--ink', 'Copy link'); copy.type = 'button';
  const field = el('input', 'wr-sheet-url'); field.readOnly = true; field.value = d.url; field.setAttribute('aria-label', 'Link'); field.hidden = true;
  copy.addEventListener('click', () => copyLink(d.url, copy, field));
  const close = el('button', 'wr-btn wr-btn--plain wr-sheet-x', 'Close'); close.type = 'button'; close.addEventListener('click', closeSheet);
  sheet.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });
  sheet.append(line, sms, copy, field, close); document.body.appendChild(sheet); copy.focus();
}
export function closeSheet() { if (sheet) { sheet.remove(); sheet = null; } }
const smsHref = (d) => 'sms:?&body=' + encodeURIComponent((d.text ? d.text + ' ' : '') + d.url);
function copyLink(url, btn, field) {
  const ok = () => { btn.textContent = 'Copied'; setTimeout(() => { btn.textContent = 'Copy link'; }, 2200); };
  const no = () => { if (field) { field.hidden = false; field.focus(); field.select(); } };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(ok, no); else no();
}
/** Share: the image and the link where the browser can share files, the link alone where it cannot, the sheet where there is no share menu. */
export async function shareNow(d, specFn, name) {
  if (navigator.share) {
    let files = null;
    try {
      if (specFn && navigator.canShare && typeof File === 'function') {
        const blob = await posterBlob(specFn());
        const f = new File([blob], name + '.png', { type: 'image/png' });
        if (navigator.canShare({ files: [f] })) files = [f];
      }
    } catch (e) { files = null; }
    try { await navigator.share(files ? { files, title: d.title, text: d.text, url: d.url } : { title: d.title, text: d.text, url: d.url }); return 'shared'; }
    catch (e) { if (e && e.name === 'AbortError') return 'cancelled'; }
  }
  openSheet(d); return 'sheet';
}

/**
 * Put a poster card and its buttons in `host`.
 * opts: { spec() -> spec, share() -> { title, text, url }, name, label() -> alt text, chipIn: { href, label }, compact }
 * Returns { paint() } to redraw after the numbers change.
 */
export function mountShare(host, opts) {
  host.classList.add('wr-share');
  const fig = el('figure', 'wr-poster' + (opts.compact ? ' wr-poster--short' : ''));
  const cv = el('canvas', 'wr-poster-cv'); cv.setAttribute('role', 'img'); cv.width = 1080; cv.height = 1350;
  fig.appendChild(cv);
  const acts = el('div', 'wr-share-acts');
  let chip = null;
  if (opts.chipIn) { chip = el('a', 'wr-btn wr-btn--go wr-chipin', opts.chipIn.label || 'Chip in'); chip.href = opts.chipIn.href; acts.appendChild(chip); }
  const row = el('div', 'wr-share-row');
  const bShare = el('button', 'wr-btn wr-btn--ink wr-sh-share', 'Share'); bShare.type = 'button';
  const aText = el('a', 'wr-btn wr-btn--line wr-sh-text', 'Text it');
  const bCopy = el('button', 'wr-btn wr-btn--line wr-sh-copy', 'Copy link'); bCopy.type = 'button';
  const bSave = el('button', 'wr-btn wr-btn--line wr-sh-save', 'Save image'); bSave.type = 'button';
  const field = el('input', 'wr-sheet-url wr-sh-field'); field.readOnly = true; field.hidden = true; field.setAttribute('aria-label', 'Link');
  row.append(bShare, aText, bCopy, bSave);
  acts.append(row, field);
  host.append(fig, acts);

  function paint() {
    const spec = opts.spec();
    const x = cv.getContext('2d'); drawPoster(x, 1080, 1350, spec);
    cv.setAttribute('aria-label', opts.label ? opts.label() : [spec.title, spec.figure && spec.figure.big, spec.figure && spec.figure.small, spec.line].filter(Boolean).join('. '));
    const d = opts.share(); aText.href = smsHref(d); field.value = d.url;
  }
  bShare.addEventListener('click', () => shareNow(opts.share(), opts.spec, opts.name || 'whip-round'));
  bCopy.addEventListener('click', () => copyLink(opts.share().url, bCopy, field));
  bSave.addEventListener('click', async () => {
    const blob = await posterBlob(opts.spec());
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = (opts.name || 'whip-round') + '.png';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    bSave.textContent = 'Saved'; setTimeout(() => { bSave.textContent = 'Save image'; }, 2200);
  });
  if (chip) chip.addEventListener('click', (e) => {
    const t = document.querySelector(opts.chipIn.href); if (!t) return;
    e.preventDefault(); t.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', opts.chipIn.href);
    const f = t.querySelector('[data-first]') || t; if (f.focus) f.focus({ preventScroll: true });
  });
  paint();
  if (new URLSearchParams(location.search).has('test')) window.__poster = { spec: opts.spec, posterBlob, cv };
  return { paint, cv, chip, shareBtn: bShare };
}

/**
 * The phone bar with the two things people do most. Shows once the card's own buttons have scrolled away,
 * and steps aside whenever `avoid` (the hat, the game) is on screen, so it never covers the engine's controls.
 */
export function mountDock({ watch, avoid, chipIn, onShare }) {
  const dock = el('div', 'wr-dock'); dock.setAttribute('role', 'region'); dock.setAttribute('aria-label', 'Quick actions');
  if (chipIn) { const a = el('a', 'wr-btn wr-btn--go', chipIn.label || 'Chip in'); a.href = chipIn.href; a.addEventListener('click', (e) => { const t = document.querySelector(chipIn.href); if (!t) return; e.preventDefault(); t.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' }); const f = t.querySelector('[data-first]') || t; if (f.focus) f.focus({ preventScroll: true }); }); dock.appendChild(a); }
  const b = el('button', 'wr-btn wr-btn--ink', 'Share'); b.type = 'button'; b.addEventListener('click', onShare); dock.appendChild(b);
  document.body.appendChild(dock); document.body.classList.add('wr-has-dock');
  const seen = { watch: true, avoid: false };
  const set = () => dock.classList.toggle('is-on', !seen.watch && !seen.avoid);
  if ('IntersectionObserver' in window) {
    if (watch) new IntersectionObserver((es) => { es.forEach((e) => { seen.watch = e.isIntersecting || e.boundingClientRect.top > 0; }); set(); }).observe(watch);
    (avoid || []).forEach((n) => { if (n) new IntersectionObserver((es) => { es.forEach((e) => { n.__in = e.isIntersecting; }); seen.avoid = (avoid || []).some((m) => m && m.__in); set(); }, { rootMargin: '0px 0px -40px 0px' }).observe(n); });
  }
  return dock;
}

/** Link-preview mode (?card): the 1200x630 poster alone, for og.jpg. */
export function cardPage(spec) {
  document.body.className = 'wr wr-og';
  document.body.textContent = '';
  const c = el('canvas', 'wr-og-cv'); c.width = 1200; c.height = 630; document.body.appendChild(c);
  drawPoster(c.getContext('2d'), 1200, 630, spec);
  document.body.dataset.ready = '1';
}

/* ---------- numbers, the same everywhere ---------- */
export const fmt = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 });
/** Truncate, never round up, to two significant digits, so a sliver is never overstated. */
export function sig(v) {
  if (!(v > 0)) return '0';
  if (v >= 100) return fmt(Math.floor(v));
  const d = Math.max(0, Math.ceil(-Math.log10(v)) + 1), p = Math.pow(10, d);
  return (Math.floor(v * p + 1e-9) / p).toFixed(d).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
}
export const tezNum = (n) => (Number.isInteger(+n) ? fmt(n) : Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
/* the round colours, one per rung */
export const ROUND_TONE = { froggo: C.pond, 'match-ball': C.pitch, 'the-space': C.mustard, 'a-club': C.blue, 'premier-league': C.navy };
/** The live headline number for a round: "3 of 10 tez" for small goals, a percentage for big ones. */
export function liveNumber(r, tez, people) {
  const goal = Number(r.goalTez) || 1;
  const who = people ? ' · ' + fmt(people) + (people === 1 ? ' person so far' : ' people so far') : ' · nobody yet';
  if (goal <= 10000) return { big: tezNum(tez) + ' of ' + fmt(goal) + ' tez', small: 'for ' + r.short + who };
  return { big: sig((tez / goal) * 100) + '%', small: 'of ' + r.short + who };
}
/** The poster for one round. */
export function roundSpec(r, total, tez, people) {
  return {
    kicker: 'ROUND ' + String(r.n).padStart(2, '0') + ' OF ' + String(total).padStart(2, '0') + ' · WHIP ROUND',
    tag: r.n === total ? 'TOP RUNG' : 'RUNG ' + String(r.n).padStart(2, '0'), tagColor: ROUND_TONE[r.id] || C.ink,
    title: r.title, line: r.line, lineColor: r.id === 'the-space' ? C.ink : (ROUND_TONE[r.id] === C.navy ? C.ink : ROUND_TONE[r.id]),
    art: ART[r.id] ? r.id : 'hat', figure: liveNumber(r, tez, people), foot: 'PLEDGES ONLY · NO MONEY MOVES', url: 'pointcast.xyz/whip-round/' + r.id
  };
}
export const ARTS = Object.keys(ART);
