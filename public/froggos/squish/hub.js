import { $, CREAM, INK, Spring, buzz, clamp, dayLabel, dayRecord, drawFroggo, fitCanvas, froggo, puffTrayDay, slowRiseDay, sound, soundButton, still, today } from './squish.js';

const day = today(), five = slowRiseDay(day), tray = puffTrayDay(day), c = $('#canvas'), press = $('#press');
$('#day').textContent = dayLabel(day); soundButton($('#sound'));
for (const g of ['slow-rise', 'puff-tray']) { const r = dayRecord(g, day); if (r.best >= 0) $('#' + g + '-best').textContent = 'Your best today: ' + r.best; }

const tall = new Spring(1, 200, 7), lean = new Spring(0, 130, 5); let f = null, i = 0, running = false, last = 0, all = [];
const view = fitCanvas(c, () => draw());
Promise.all(five.map((x) => froggo(x.id))).then((a) => { all = a; f = a[0]; draw(); mini($('#mini-1'), [[a[1], 0.42, 0.5, 78]]); }).catch(() => {});
Promise.all(tray.ids.slice(0, 2).map((id) => froggo(id, 300))).then((a) => mini($('#mini-2'), [[a[0], 0.8, 0.3, 46], [a[1], 1, 0.66, 74]])).catch(() => {});
function mini(cv, list) { const v = fitCanvas(cv, () => paint()); function paint() { if (!v) return; v.x.clearRect(0, 0, v.w, v.h); for (const [fr, s, at, px] of list) drawFroggo(v.x, fr, v.w * at, v.h - 8, px, s, { wide: s < 0.6 ? 0.78 : 1, shut: s < 0.9 }); } paint(); }
function draw() {
  if (!view || !view.w) return; const { x, w, h } = view, full = Math.min(h * 0.74, w * 0.6), cx = w / 2, floor = h * 0.9;
  x.fillStyle = '#ffcdb8'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffe0cf'; x.beginPath(); x.arc(cx, floor - full * 0.5, full * 0.8, 0, 7); x.fill();
  x.fillStyle = CREAM; x.strokeStyle = INK; x.lineWidth = 5; x.beginPath(); x.ellipse(cx, floor + 2, full * 0.84, full * 0.085, 0, 0, 7); x.fill(); x.stroke();
  if (f) drawFroggo(x, f, cx, floor, full, tall.x, { wob: clamp(lean.x, -0.3, 0.3), shut: tall.x < 0.66 });
}
function loop(now) { const dt = clamp((now - last) / 1000, 0, 0.05); last = now; tall.step(dt); lean.step(dt); draw(); if (Math.abs(tall.v) + Math.abs(lean.v) + Math.abs(tall.x - tall.to) > 0.004) requestAnimationFrame(loop); else running = false; }
const run = () => { if (!running) { running = true; last = performance.now(); requestAnimationFrame(loop); } };
const down = () => { tall.k = 380; tall.c = 24; tall.to = 0.36; lean.v += still ? 0 : 1.3; sound.play('squish'); buzz(14); run(); };
const up = () => { if (tall.to === 1) return; tall.k = 34; tall.c = 5; tall.to = 1; sound.play('soft'); run(); };
let handled = 0;
press.addEventListener('pointerdown', (e) => { if (e.button > 0) return; handled = performance.now(); down(); });
for (const k of ['pointerup', 'pointercancel']) window.addEventListener(k, up);
press.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); handled = performance.now(); down(); } });
press.addEventListener('keyup', up); press.addEventListener('blur', up);
press.addEventListener('click', () => { if (performance.now() - handled > 900) { down(); setTimeout(up, 260); } });
$('#next').addEventListener('click', () => { if (!all.length) return; i = (i + 1) % all.length; f = all[i]; tall.x = 0.7; tall.k = 200; tall.c = 8; tall.to = 1; sound.play('soft'); run(); });

const url = 'https://pointcast.xyz/froggos/squish/', words = 'Two little froggo squish games. New ones every day.', say = $('#say');
const pair = () => { $('#share').hidden = true; $('#pair').hidden = false; };
$('#text').href = 'sms:?&body=' + encodeURIComponent(words + '\n' + url); $('#link').value = url; if (!navigator.share) pair();
$('#share').addEventListener('click', async () => { try { await navigator.share({ title: 'Froggos Squish', text: words, url }); } catch (e) { if (e && e.name === 'AbortError') return; pair(); } });
$('#copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(url); say.textContent = 'Link copied.'; } catch (e) { $('#link').hidden = false; $('#link').focus(); $('#link').select(); say.textContent = 'Copy the link from this box.'; } });
