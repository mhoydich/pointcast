// Colour Space: every paint chip, tape and made chip, placed where its colour sits.
// OKLab cylinder: lightness goes up, hue goes around, chroma goes out. Or the plain RGB cube.
(async () => {
  const C = window.ChipCode;
  const $ = s => document.querySelector(s);
  const cv = $('#space'), x = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DATA = JSON.parse(document.getElementById('chips-data').textContent);

  // ---- colour maths ----
  const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  function oklab(hex) {
    const [r, g, b] = C.rgb(hex).map(lin);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
  }
  let mode = 'oklab';
  function place(hex) {
    if (mode === 'rgb') { const [r, g, b] = C.rgb(hex).map(v => v / 255 - 0.5); return [r * 2, g * 2 - 0, b * 2]; }
    const [L, a, b] = oklab(hex);
    const c = Math.hypot(a, b), h = Math.atan2(b, a), r = 1.6 * Math.pow(Math.min(c, 0.32) / 0.32, 0.4);
    return [Math.cos(h) * r, (L - 0.58) * 3.4, Math.sin(h) * r];
  }

  // ---- the things in the space ----
  const items = [];   // { kind, hex, label, sub, href, group, p:[x,y,z] }
  const groups = [];  // { id, name, hex, members:[item], noun:canvas, href }
  for (const b of DATA.boards) {
    const g = { id: b.slug, name: b.board, accent: b.colors[b.paint.g], href: `/chips/${b.slug}/`, members: [] };
    b.colors.forEach((hex, i) => { const it = { kind: 'chip', hex, label: b.names[i], sub: b.board, href: g.href, group: g }; items.push(it); g.members.push(it); });
    const t = await C.traitsFromNames(b.traits);
    g.noun = (await C.nounCanvas(t, { b: b.colors[b.paint.b], a: b.colors[b.paint.a], h: b.colors[b.paint.h], g: b.colors[b.paint.g] }, { size: 96 })).canvas;
    groups.push(g);
  }
  try {
    const tapes = (await (await fetch('/tapes/tapes.json')).json()).tapes;
    for (const t of tapes) {
      items.push({ kind: 'tape', hex: t.hi, label: t.name, sub: `Tape Toy · ${t.id}`, href: `/tapes/${t.slug}/` });
      items.push({ kind: 'tape', hex: t.field, label: `${t.name} (wall)`, sub: `Tape Toy · ${t.id}`, href: `/tapes/${t.slug}/`, faint: true });
    }
  } catch {}
  try {
    for (const it of await C.readShelf(30)) {
      const r = it.raw, g = { id: 'made-' + it.hash.slice(0, 8), name: r.n, accent: r.c[C.suggestPaint(r.c)[2]], href: `/chips/play/#${it.hash}`, members: [], made: true };
      r.c.forEach((hex, i) => { const m = { kind: 'made', hex, label: r.k[i], sub: `${r.n}${r.f ? ` · from ${r.f}` : ''}`, href: g.href, group: g }; items.push(m); g.members.push(m); });
      groups.push(g);
    }
  } catch {}
  $('#count').textContent = `${items.filter(i => i.kind === 'chip').length} board chips · ${items.filter(i => i.kind === 'tape' && !i.faint).length} tapes · ${items.filter(i => i.kind === 'made').length} made by others`;

  // hue ring and axis for reference
  const ring = []; for (let h = 0; h < 360; h += 6) { const hex = hsl(h, 0.75, 0.55); ring.push({ hex }); }
  function hsl(h, s, l) { const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return C.hex([f(0), f(8), f(4)].map(v => v * 255)); }

  function layout() {
    for (const it of items) it.p = place(it.hex);
    for (const r of ring) { if (mode === 'rgb') r.p = place(r.hex); else { const [, a, b] = oklab(r.hex), h = Math.atan2(b, a); r.p = [Math.cos(h) * 1.62, -0.05, Math.sin(h) * 1.62]; } }
    for (const g of groups) { const n = g.members.length; g.p = [0, 1, 2].map(k => g.members.reduce((s, m) => s + m.p[k], 0) / n); g.p[1] += 0.18; }
    // each board's chips joined in hue order
    for (const g of groups) g.loop = [...g.members].sort((a, b) => Math.atan2(a.p[2], a.p[0]) - Math.atan2(b.p[2], b.p[0]));
  }
  layout();

  // ---- camera ----
  let yaw = 0.6, pitch = 0.36, dist = 4.4, spin = !reduce, focus = null, sel = null, filter = { chip: true, tape: true, made: true };
  let W = 0, H = 0, dpr = 1;
  function size() { dpr = Math.min(2, devicePixelRatio || 1); const r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; }
  addEventListener('resize', size); size();
  function project(p) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    let X = p[0] * cy - p[2] * sy, Z = p[0] * sy + p[2] * cy, Y = p[1];
    const Y2 = Y * cp - Z * sp, Z2 = Y * sp + Z * cp;
    const z = Z2 + dist, f = Math.min(W * 1.15, H * 0.9) / z;
    return { x: W / 2 + X * f, y: H / 2 - Y2 * f, z, s: f };
  }

  // ---- drawing ----
  function frame() {
    if (spin) yaw += 0.0025;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    x.clearRect(0, 0, W, H);
    const bg = x.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, Math.max(W, H) * 0.7);
    bg.addColorStop(0, '#2a2622'); bg.addColorStop(1, '#141210'); x.fillStyle = bg; x.fillRect(0, 0, W, H);
    // axis
    const top = project(mode === 'rgb' ? [1, 1, 1] : [0, 1.5, 0]), bot = project(mode === 'rgb' ? [-1, -1, -1] : [0, -1.9, 0]);
    x.strokeStyle = 'rgba(255,255,255,.22)'; x.lineWidth = 1.5; x.setLineDash([4, 6]); x.beginPath(); x.moveTo(top.x, top.y); x.lineTo(bot.x, bot.y); x.stroke(); x.setLineDash([]);
    x.fillStyle = 'rgba(255,255,255,.55)'; x.font = '700 11px Jost, sans-serif'; x.textAlign = 'center';
    x.fillText(mode === 'rgb' ? 'WHITE' : 'LIGHT', top.x, top.y - 8); x.fillText(mode === 'rgb' ? 'BLACK' : 'DARK', bot.x, bot.y + 16);
    if (mode === 'rgb') cube();
    const draws = [];
    for (const r of ring) { const q = project(r.p); draws.push({ z: q.z, d: () => { x.globalAlpha = 0.5; x.fillStyle = r.hex; x.beginPath(); x.arc(q.x, q.y, Math.max(2, q.s * 0.016), 0, 7); x.fill(); x.globalAlpha = 1; } }); }
    // constellations
    for (const g of groups) {
      const show = g.made ? filter.made : filter.chip; if (!show) continue;
      const dim = focus && focus !== g;
      const pts = g.loop.map(m => project(m.p));
      const zAvg = pts.reduce((s, q) => s + q.z, 0) / pts.length;
      draws.push({ z: zAvg + 0.4, d: () => {
        x.globalAlpha = dim ? 0.08 : focus === g ? 0.9 : 0.35; x.strokeStyle = g.made ? '#fff' : g.accent; x.lineWidth = focus === g ? 2.5 : 1.2;
        x.beginPath(); pts.forEach((q, i) => i ? x.lineTo(q.x, q.y) : x.moveTo(q.x, q.y)); x.closePath(); x.stroke(); x.globalAlpha = 1;
      } });
      if (g.noun) { const q = project(g.p); draws.push({ z: q.z, d: () => { const s = q.s * (focus === g ? 0.42 : 0.28); x.globalAlpha = dim ? 0.15 : 1; x.imageSmoothingEnabled = false; x.drawImage(g.noun, q.x - s / 2, q.y - s / 2, s, s); x.globalAlpha = 1; }, pick: { q, r: q.s * 0.08, group: g } }); }
    }
    for (const it of items) {
      if (!filter[it.kind]) continue;
      const q = project(it.p); it.q = q;
      const dim = focus && it.group !== focus;
      draws.push({ z: q.z, d: () => drawItem(it, q, dim), pick: { q, r: Math.max(10, q.s * 0.05), item: it } });
    }
    draws.sort((a, b) => b.z - a.z);
    frame.picks = draws.filter(d => d.pick).map(d => d.pick);
    for (const d of draws) d.d();
    requestAnimationFrame(frame);
  }
  function cube() {
    const v = [-1, 1]; const corners = []; for (const a of v) for (const b of v) for (const c of v) corners.push([a, b, c]);
    x.strokeStyle = 'rgba(255,255,255,.12)'; x.lineWidth = 1;
    for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) { const d = corners[i].filter((t, k) => t !== corners[j][k]).length; if (d === 1) { const a = project(corners[i]), b = project(corners[j]); x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); } }
  }
  function drawItem(it, q, dim) {
    const s = Math.max(8, q.s * (it.kind === 'tape' ? 0.06 : 0.085)) * (sel === it ? 1.6 : 1);
    x.globalAlpha = dim ? 0.18 : it.faint ? 0.55 : 1;
    x.fillStyle = it.hex; x.strokeStyle = sel === it ? '#fff' : 'rgba(255,255,255,.85)'; x.lineWidth = sel === it ? 3 : 1.5;
    x.beginPath();
    if (it.kind === 'tape') x.arc(q.x, q.y, s / 2, 0, 7);
    else if (it.kind === 'made') { x.moveTo(q.x, q.y - s * 0.65); x.lineTo(q.x + s * 0.65, q.y); x.lineTo(q.x, q.y + s * 0.65); x.lineTo(q.x - s * 0.65, q.y); x.closePath(); }
    else x.roundRect(q.x - s / 2, q.y - s * 0.65, s, s * 1.3, 2);
    x.fill(); x.stroke();
    if (sel === it || (focus && it.group === focus)) {
      x.fillStyle = '#fff'; x.font = `700 ${sel === it ? 14 : 11}px Jost, sans-serif`; x.textAlign = 'left';
      x.fillText(it.label, q.x + s * 0.7, q.y + 4);
    }
    x.globalAlpha = 1;
  }
  requestAnimationFrame(frame);

  // ---- interaction ----
  let drag = null, moved = 0;
  const pointers = new Map();
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); pointers.set(e.pointerId, [e.clientX, e.clientY]); drag = [e.clientX, e.clientY]; moved = 0; spin = false; });
  cv.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId); pointers.set(e.pointerId, [e.clientX, e.clientY]);
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()]; const d1 = Math.hypot(a[0] - b[0], a[1] - b[1]);
      const o = [...pointers.entries()].find(([k]) => k !== e.pointerId)[1]; const d0 = Math.hypot(prev[0] - o[0], prev[1] - o[1]);
      dist = Math.max(2.2, Math.min(9, dist * d0 / d1)); moved += 10; return;
    }
    const dx = e.clientX - prev[0], dy = e.clientY - prev[1]; moved += Math.abs(dx) + Math.abs(dy);
    yaw += dx * 0.008; pitch = Math.max(-1.3, Math.min(1.3, pitch + dy * 0.006));
  });
  const up = e => {
    pointers.delete(e.pointerId);
    if (moved < 6 && drag) pickAt(e.clientX, e.clientY);
    drag = null;
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', e => pointers.delete(e.pointerId));
  cv.addEventListener('wheel', e => { e.preventDefault(); dist = Math.max(2.2, Math.min(9, dist * (1 + e.deltaY * 0.001))); }, { passive: false });

  const card = $('#info');
  function pickAt(cx, cy) {
    const r = cv.getBoundingClientRect(), px = cx - r.left, py = cy - r.top;
    let best = null, bd = 1e9;
    for (const p of frame.picks || []) { const d = Math.hypot(p.q.x - px, p.q.y - py); if (d <= Math.max(14, p.r)) { const score = d + p.q.z * 4; if (score < bd) { bd = score; best = p; } } }
    if (!best) { sel = null; focus = null; card.hidden = true; paintBoards(); return; }
    if (best.group && !best.item) { focus = focus === best.group ? null : best.group; sel = null; show(null, best.group); }
    else { sel = best.item; focus = best.item.group || null; show(best.item, best.item.group); }
    paintBoards();
  }
  function show(it, g) {
    card.hidden = false;
    const sw = $('#infoSw'), t = $('#infoT'), s = $('#infoS'), a = $('#infoA');
    if (it) {
      sw.style.background = it.hex; t.textContent = it.label;
      const [L, A, B] = oklab(it.hex); const ch = Math.hypot(A, B), h = (Math.atan2(B, A) * 180 / Math.PI + 360) % 360;
      s.textContent = `${it.hex.toUpperCase()} · ${it.sub} · light ${Math.round(L * 100)} · chroma ${Math.round(ch * 100)} · hue ${Math.round(h)}°`;
      a.href = it.href; a.textContent = it.kind === 'tape' ? 'Play this tape →' : it.kind === 'made' ? 'Paint these chips →' : 'Paint with this board →';
    } else {
      sw.style.background = `linear-gradient(90deg,${g.members.map(m => m.hex).join(',')})`; t.textContent = g.name;
      s.textContent = `${g.members.length} chips`; a.href = g.href; a.textContent = 'Paint with this board →';
    }
  }

  // controls
  const boardsHost = $('#boards');
  function paintBoards() { boardsHost.querySelectorAll('button').forEach(b => b.classList.toggle('on', focus && b.dataset.id === focus.id)); }
  for (const g of groups.filter(g => !g.made)) {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.id = g.id;
    b.innerHTML = `<span>${g.members.map(m => `<i style="background:${m.hex}"></i>`).join('')}</span>`;
    b.append(document.createTextNode(DATA.boards.find(d => d.slug === g.id).short));
    b.addEventListener('click', () => { focus = focus === g ? null : g; sel = null; spin = false; if (focus) { show(null, g); const p = g.p; yaw = -Math.atan2(p[2], p[0]) + Math.PI / 2; } else card.hidden = true; paintBoards(); });
    boardsHost.appendChild(b);
  }
  document.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => {
    mode = b.dataset.mode; layout(); document.querySelectorAll('[data-mode]').forEach(o => o.classList.toggle('on', o === b));
  }));
  document.querySelectorAll('[data-show]').forEach(b => b.addEventListener('click', () => { const k = b.dataset.show; filter[k] = !filter[k]; b.classList.toggle('on', filter[k]); b.setAttribute('aria-pressed', filter[k]); }));
  $('#spin').addEventListener('click', () => { spin = !spin; });
  addEventListener('keydown', e => {
    if (e.target.closest('input,textarea')) return;
    if (e.key === 'ArrowLeft') yaw -= 0.1; if (e.key === 'ArrowRight') yaw += 0.1;
    if (e.key === 'ArrowUp') pitch = Math.min(1.3, pitch + 0.08); if (e.key === 'ArrowDown') pitch = Math.max(-1.3, pitch - 0.08);
    if (e.key === '+' || e.key === '=') dist = Math.max(2.2, dist * 0.9); if (e.key === '-') dist = Math.min(9, dist * 1.1);
  });
})();
