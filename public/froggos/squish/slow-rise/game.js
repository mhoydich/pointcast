import { $, INK, CREAM, FLAT, FOAMS, Spring, buzz, clamp, drawFroggo, fitCanvas, froggo, riseAt, riseScore, setupGame, slowRiseDay, sound, still } from '../squish.js';

const ROOMS = [['#ffcdb8', '#ffe0cf'], ['#bfe9df', '#d8f4ec'], ['#ffdf8a', '#ffecb9'], ['#cfc6f3', '#e3ddfa'], ['#bcdcff', '#d8ebff']];
const stage = $('#stage'), press = $('#press'), live = $('#live'), pips = $('#pips'), label = $('#label'), hint = $('#hint');
const view = fitCanvas($('#canvas'), () => draw());
const game = setupGame({ id: 'slow-rise', title: 'Slow Rise', stage, start });
const five = slowRiseDay(game.day);
let names = {}, frogs = [], phase = 'rest', at = 0, t = 0, h = 1, held = false, rows = [], last = 0, running = false, note = null;
const tall = new Spring(1, 230, 10), lean = new Spring(0, 120, 6), hop = new Spring(0, 130, 15);

const ready = Promise.all(five.map((f) => froggo(f.id))).then((a) => { frogs = a; draw(); });
ready.catch(() => { $('#start').textContent = 'The froggos did not load. Try again'; $('#start').onclick = () => location.reload(); });
fetch('/froggos/catalog.json').then((r) => r.json()).then((c) => { for (const x of c) names[x[0]] = String(x[1]); }).catch(() => {});

async function start() { await ready; rows = []; at = 0; press.hidden = false; press.focus({ preventScroll: true }); $('#total').textContent = '0'; bring(); run(); }
function bring() {
  const f = five[at]; phase = 'in'; t = 0; h = 1; note = null; held = false; tall.x = 1; tall.to = 1; tall.v = 0; hop.x = 1; hop.to = 0; hop.v = 0;
  const who = names[f.id] || 'Froggo'; label.textContent = who; hint.textContent = FOAMS[f.foam].name + ', ' + FOAMS[f.foam].note; stage.dataset.phase = 'in';
  paintPips(); if (at === 0) live.textContent = 'Squish to begin. ' + FOAMS[f.foam].name + '.'; setTimeout(() => { if (running && phase !== 'rest') sound.play('line', f.line); }, 260);
}
const paintPips = () => { pips.textContent = ''; five.forEach((_, i) => { const d = document.createElement('i'); if (i < rows.length) d.className = rows[i] >= 19 ? 'full' : 'on'; pips.append(d); }); };
const set = (p) => { phase = p; t = 0; stage.dataset.phase = p; };

function down(now = performance.now()) {
  if (phase === 'in') { held = true; set('down'); tall.to = FLAT; tall.k = 420; tall.c = 26; lean.v += 1.2; sound.play('squish'); buzz(16); }
  else if (phase === 'rise') { t += clamp((now - last) / 1000, 0, 0.05); h = riseAt(five[at], t); caught(); }
}
const up = () => { held = false; };
function caught(missed) {
  const f = five[at], n = missed ? 0 : riseScore(h, f.line); rows.push(n); set('caught'); sound.hush();
  tall.k = 300; tall.c = 8; tall.x = h; tall.to = h; tall.v = still ? 0 : -2.6; lean.v += 1.5;
  const off = h - f.line, word = missed ? 'Rose right past it' : n === 20 ? 'Right on the line' : n >= 14 ? 'So close' : off > 0 ? 'A bit late' : 'A bit early';
  note = { n, word }; sound.play('catch'); if (n >= 14) sound.play('points', n === 20 ? 4 : 2); buzz(n === 20 ? [14, 40, 30] : 18);
  live.textContent = word + ', ' + n + ' of 20.'; $('#total').textContent = rows.reduce((a, b) => a + b, 0); paintPips();
}
function tick(dt) {
  t += dt; const f = five[at];
  if (phase === 'in') { if (!still) tall.to = 1 + Math.sin(t * 2.6) * 0.012; }
  else if (phase === 'down') { if (t > 0.34 && !held) { set('rise'); h = FLAT; } }
  else if (phase === 'rise') { h = riseAt(f, t); tall.x = h; tall.to = h; tall.v = 0; sound.rise(h); if (t >= f.sec + 0.12) caught(true); }
  else if (phase === 'caught' && t > 1.35) {
    if (at === 4) { running = false; set('rest'); press.hidden = true; game.finish(rows, frogs); return; }
    at++; bring();
  }
  if (phase !== 'rise') tall.step(dt); lean.step(dt); hop.step(dt);
}
function run() { if (running) return; running = true; last = performance.now(); requestAnimationFrame(loop); }
function loop(now) { if (!running) return; tick(clamp((now - last) / 1000, 0, 0.1)); last = Math.max(now, last); draw(); if (running) requestAnimationFrame(loop); }

function draw() {
  if (!view || !view.w) return; const { x, w, h: H } = view, [a, b] = ROOMS[at % 5], f = five && five[at];
  x.fillStyle = a; x.fillRect(0, 0, w, H);
  const full = Math.min(H * 0.56, w * 0.66, 400), floor = Math.min(H * 0.8, H / 2 + full * 0.62), cx = w / 2;
  x.fillStyle = b; x.beginPath(); x.arc(cx, floor - full * 0.5, full * 0.86, 0, 7); x.fill();
  // the cushion
  x.fillStyle = INK; x.beginPath(); x.ellipse(cx, floor + 13, full * 0.86, full * 0.13, 0, 0, 7); x.fill();
  x.fillStyle = CREAM; x.beginPath(); x.ellipse(cx, floor + 3, full * 0.86, full * 0.12, 0, 0, 7); x.fill(); x.lineWidth = 5; x.strokeStyle = INK; x.stroke();
  if (!frogs.length) return;
  const s = tall.x, fr = frogs[at];
  drawFroggo(x, fr, cx - hop.x * w * 0.9, floor + 4 - Math.abs(Math.sin(hop.x * Math.PI)) * full * 0.25, full, s, { wob: clamp(lean.x, -0.3, 0.3), shut: phase === 'down' || s < 0.5 });
  if (phase === 'rest') return;
  // the line
  const y = floor + 4 - full * f.line, L = Math.min(w / 2 - 22, full * 0.82), hit = phase === 'caught' && note.n >= 14;
  x.lineCap = 'round'; x.setLineDash([2, 13]); x.lineWidth = 11; x.strokeStyle = INK; x.beginPath(); x.moveTo(cx - L, y); x.lineTo(cx + L, y); x.stroke(); x.lineWidth = 6; x.strokeStyle = hit ? '#6be07d' : '#ff593e'; x.stroke(); x.setLineDash([]);
  for (const k of [-1, 1]) { x.fillStyle = hit ? '#6be07d' : '#ff593e'; x.strokeStyle = INK; x.lineWidth = 4; x.beginPath(); x.arc(cx + k * (L + 4), y, 9, 0, 7); x.fill(); x.stroke(); }
  const size = clamp(full * 0.115, 20, 30), say = (txt, yy, px) => { x.font = `900 ${px}px ui-rounded, "SF Pro Rounded", system-ui, sans-serif`; x.textAlign = 'center'; x.fillStyle = INK; x.fillText(txt, cx, yy); };
  const top = Math.max(size * 1.5, floor - full * 1.16);
  if (phase === 'caught') { say('+' + note.n, top, size * 1.7); say(note.word, floor + full * 0.13 + size * 1.7, size); }
  else say(phase === 'in' ? 'Squish' : phase === 'down' ? (held && t > 0.34 ? 'Let go' : '') : 'Tap at the line', floor + full * 0.13 + size * 1.7, size);
}

let handled = 0;
press.addEventListener('pointerdown', (e) => { if (e.button > 0) return; handled = performance.now(); down(); });
for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) window.addEventListener(k, up);
press.addEventListener('keydown', (e) => { if (e.key !== ' ' && e.key !== 'Enter') return; e.preventDefault(); if (!e.repeat) { handled = performance.now(); down(); } });
press.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); up(); } });
press.addEventListener('blur', up);
press.addEventListener('click', () => { if (performance.now() - handled > 700) { down(); up(); } }); // screen readers send a bare click
press.addEventListener('contextmenu', (e) => e.preventDefault());
