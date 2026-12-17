import { $, INK, CREAM, PUFF_GRACE, Spring, buzz, clamp, drawFroggo, fitCanvas, froggo, puffScore, puffTrayDay, setupGame, sound, still } from '../squish.js';

const CUPS = ['#ffcdb8', '#bfe9df', '#ffdf8a', '#cfc6f3', '#bcdcff', '#ffcfe0', '#d5edb0', '#ffd7a0', '#c9e9f2'];
const stage = $('#stage'), grid = $('#grid'), live = $('#live'), pips = $('#pips'), label = $('#label'), hint = $('#hint');
const view = fitCanvas($('#canvas'), () => draw());
const game = setupGame({ id: 'puff-tray', title: 'Puff Tray', stage, start });
const plan = puffTrayDay(game.day), REST = 0.66;
let frogs = [], cells = [], t = 0, next = 0, got = [], bits = [], running = false, last = 0, over = 0;

const reset = () => { cells = plan.ids.map(() => ({ puff: null, rung: false, tall: new Spring(0.8, 260, 9), size: new Spring(REST, 170, 17), lean: new Spring(0, 150, 6) })); t = 0; next = 0; got = Array(plan.puffs.length).fill(null); bits = []; over = 0; };
reset();
const ready = Promise.all(plan.ids.map((id) => froggo(id, 300))).then((a) => { frogs = a; draw(); });
ready.catch(() => { $('#start').textContent = 'The froggos did not load. Try again'; $('#start').onclick = () => location.reload(); });

const keys = plan.ids.map((_, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'press'; b.setAttribute('aria-label', 'Froggo ' + (i + 1));
  let handled = 0;
  b.addEventListener('pointerdown', (e) => { if (e.button > 0) return; handled = performance.now(); squish(i); });
  b.addEventListener('click', () => { if (performance.now() - handled > 700) squish(i); });
  b.addEventListener('contextmenu', (e) => e.preventDefault()); grid.append(b); return b;
});
window.addEventListener('keydown', (e) => { if (running && !e.repeat && /^[1-9]$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); squish(+e.key - 1); } });

async function start() { await ready; reset(); grid.hidden = false; $('#total').textContent = '0'; paint(); keys[0].focus({ preventScroll: true }); live.textContent = 'Go. Squish them when they are full.'; if (!running) { running = true; last = performance.now(); requestAnimationFrame(loop); } }
const fives = () => [0, 1, 2, 3, 4].map((r) => got.slice(r * 5, r * 5 + 5).reduce((a, b) => a + (b || 0), 0));
function paint() {
  $('#total').textContent = got.reduce((a, b) => a + (b || 0), 0); pips.textContent = '';
  const f = fives(); f.forEach((n, r) => { const d = document.createElement('i'); if (got.slice(r * 5, r * 5 + 5).every((v) => v !== null)) d.className = n >= 19 ? 'full' : 'on'; pips.append(d); });
  label.textContent = got.filter((v) => v !== null).length + ' of 25';
}
function squish(i) {
  const c = cells[i]; if (!running) return;
  c.tall.x = Math.min(c.tall.x, 0.75); c.tall.v = still ? -3 : -8.5; c.lean.v += i % 2 ? 1.6 : -1.6;
  if (!c.puff) { sound.play('soft'); buzz(6); return; }
  const n = puffScore((t - c.puff.at) / c.puff.sec); got[c.puff.i] = n; c.puff = null; c.size.to = REST; c.tall.to = 0.8;
  sound.play('squish'); sound.play('points', n); buzz(n === 4 ? [16, 30, 22] : 14); pop(i, '+' + n, n); paint();
}
function pop(i, text, n) { bits.push({ i, text, n, life: 1 }); }
function tick(dt) {
  t += dt;
  while (next < plan.puffs.length && plan.puffs[next].at <= t) { const p = plan.puffs[next], c = cells[p.cell]; c.puff = { ...p, i: next }; c.rung = false; next++; }
  cells.forEach((c, i) => {
    if (c.puff) {
      const p = (t - c.puff.at) / c.puff.sec, late = t - c.puff.at - c.puff.sec;
      c.size.to = REST + 0.42 * clamp(p, 0, 1); c.tall.to = 0.8 + 0.24 * clamp(p, 0, 1);
      if (p >= 0.86 && !c.rung) { c.rung = true; sound.play('full', i); buzz(5); if (!still) c.lean.v += 0.9; }
      if (late > PUFF_GRACE) { got[c.puff.i] = 0; c.puff = null; c.size.to = REST; c.tall.to = 0.8; c.tall.v = still ? 0 : -5; c.lean.v += 3; sound.play('pfft'); buzz([4, 20, 4, 20, 4]); pop(i, 'pfft', 0); paint(); }
    }
    c.tall.step(dt); c.size.step(dt); c.lean.step(dt);
  });
  bits = bits.filter((b) => (b.life -= dt * 1.35) > 0);
  if (got.every((v) => v !== null)) { over += dt; if (over > 0.9) { running = false; grid.hidden = true; const rows = fives(), best = plan.ids.map((_, i) => i).slice(0, 5); game.finish(rows, best.map((i) => frogs[i])); } }
}
function loop(now) { if (!running) return; tick(clamp((now - last) / 1000, 0, 0.1)); last = now; draw(); if (running) requestAnimationFrame(loop); }

function draw() {
  if (!view || !view.w || !cells) return; const { x, w, h } = view, W = w / 3, H = h / 3;
  x.fillStyle = '#ff9d7f'; x.fillRect(0, 0, w, h);
  const R = Math.min(W, H) * 0.46;
  for (let i = 0; i < 9; i++) {
    const cx = W * (i % 3 + 0.5), cy = H * (Math.floor(i / 3) + 0.5), rx = Math.min(W * 0.46, R * 1.5), ry = H * 0.46, full = cells[i].puff && cells[i].rung;
    x.fillStyle = '#e9785a'; blob(x, cx, cy + 5, rx, ry); x.fill(); x.fillStyle = full ? CREAM : CUPS[i]; blob(x, cx, cy, rx, ry); x.fill();
    if (full) { x.lineWidth = 6; x.strokeStyle = INK; blob(x, cx, cy, rx - 3, ry - 3); x.stroke(); }
  }
  if (!frogs.length) return;
  const base = Math.min(W * 0.96, H * 0.84);
  cells.map((c, i) => i).sort((a, b) => Math.floor(a / 3) - Math.floor(b / 3) || cells[a].size.x - cells[b].size.x).forEach((i) => {
    const c = cells[i], cx = W * (i % 3 + 0.5), cy = H * (Math.floor(i / 3) + 0.5), k = base * c.size.x, shake = c.puff && c.rung && !still ? Math.sin(t * 46) * 1.6 : 0;
    drawFroggo(x, frogs[i], cx + shake, cy + base * 0.42, k, Math.max(0.36, c.tall.x), { wob: clamp(c.lean.x, -0.35, 0.35), shut: c.tall.x < 0.58 || (!c.puff && c.size.x < REST + 0.08) });
  });
  for (const b of bits) {
    const cx = W * (b.i % 3 + 0.5), cy = H * (Math.floor(b.i / 3) + 0.5), px = b.n === 4 ? 40 : b.n ? 32 : 24;
    x.globalAlpha = clamp(b.life * 2.4, 0, 1); x.font = `900 ${px}px ui-rounded, "SF Pro Rounded", system-ui, sans-serif`; x.textAlign = 'center'; x.lineJoin = 'round'; x.lineWidth = 8; x.strokeStyle = INK; x.fillStyle = b.n === 4 ? '#ffd147' : '#fffaf0';
    const y = cy - H * 0.1 - (still ? 0 : (1 - b.life) * H * 0.28); x.strokeText(b.text, cx, y); x.fillText(b.text, cx, y); x.globalAlpha = 1;
  }
}
function blob(x, cx, cy, rx, ry) { const r = Math.min(rx, ry) * 0.72; x.beginPath(); x.moveTo(cx - rx + r, cy - ry); x.arcTo(cx + rx, cy - ry, cx + rx, cy + ry, r); x.arcTo(cx + rx, cy + ry, cx - rx, cy + ry, r); x.arcTo(cx - rx, cy + ry, cx - rx, cy - ry, r); x.arcTo(cx - rx, cy - ry, cx + rx, cy - ry, r); x.closePath(); }
