/* The film, one frame at a time, so a phone can make a real video of it: pointcast.xyz/clips/for/juniper .
 * That page opens the film in a small frame with this loaded first. The clock in here only moves when step() is called. Each step copies
 * every layer of the film onto one picture, the letters too, and the score is played into a buffer instead of a speaker.
 * Everything happens on the phone. The name isn't sent anywhere. */
(() => {
'use strict';
const WIDE = 540, HIGH = 675, FPS = 30, HOLD = 1.5, FIRST = 1.25; // half the size of the video, frames a second, how long it rests at the end, how long the words show at the start
/* ---- the clock ---- */
let now = 1000, queue = [], next = [], id = 1, seed = 11; const moving = new Map();
performance.now = () => now;
window.setTimeout = (f, ms = 0) => { queue.push([now + ms, f, id]); return id++; };
window.clearTimeout = (i) => { queue = queue.filter((q) => q[2] !== i); };
window.requestAnimationFrame = (f) => { next.push(f); return id++; };
window.AudioContext = window.webkitAudioContext = undefined;
Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
function step(ms = 1000 / FPS) {
  now += ms; const due = queue.filter((q) => q[0] <= now); queue = queue.filter((q) => q[0] > now); for (const q of due) q[1](); const all = next; next = []; for (const f of all) f(now);
  for (const a of document.getAnimations()) { if (!moving.has(a)) { a.pause(); moving.set(a, Number(a.currentTime) || 0); } const t = moving.get(a) + ms; if (t >= a.effect.getComputedTiming().endTime) { a.finish(); moving.delete(a); } else { a.currentTime = t; moving.set(a, t); } }
}
const css = document.createElement('style'); css.textContent = `main,#mute,#title,#stage{display:none!important}:root{--mid:67%!important}.spell{top:19%}.spell.sunbreak{top:var(--mid)}
.first{transition:opacity .8s}.first.gone{opacity:0}.first .spell{color:var(--cream);text-shadow:0 .03em .3em rgba(20,14,30,.5)}.first span{transition:none!important}
.where{position:fixed;left:0;right:0;bottom:7.2%;text-align:center;font-size:19px;opacity:0;transition:opacity .9s;color:var(--ink)}.where.on{opacity:.78}[data-sky=dark] .where{color:var(--cream)}`; document.head.append(css);

/* ---- one picture from all the layers, back to front ---- */
const layers = [...document.querySelectorAll('#glStage,#fxStage,.glow,.noun,#wx')], known = new WeakMap(), glow = document.createElement('canvas');
{ const g = glow.getContext('2d'), r = glow.width = glow.height = 256, c = g.createRadialGradient(128, 128, 0, 128, 128, 128); c.addColorStop(0, 'rgba(255,240,208,.24)'); c.addColorStop(.62, 'rgba(255,240,208,0)'); g.fillStyle = c; g.fillRect(0, 0, r, r); }
const alpha = (el) => (el.style.opacity === '' ? 1 : +el.style.opacity);
/* a letter, with its shadow, drawn once and then moved around */
function letter(el) {
  let k = known.get(el); if (k) return k; const cs = getComputedStyle(el), size = parseFloat(cs.fontSize), w = el.offsetWidth, h = el.offsetHeight, shade = cs.textShadow.match(/^(rgba?\([^)]+\)|#\w+)\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px/) || cs.textShadow.match(/^()(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px/), blur = shade ? +shade[4] : 0, pad = Math.ceil(blur * 1.3 + size * .25), cv = document.createElement('canvas'), S = 2;
  cv.width = Math.ceil((w + pad * 2) * S); cv.height = Math.ceil((h + pad * 2) * S); const g = cv.getContext('2d'); g.scale(S, S); g.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; if (cs.letterSpacing !== 'normal' && 'letterSpacing' in g) g.letterSpacing = cs.letterSpacing; g.fillStyle = cs.color; g.direction = cs.direction; g.textAlign = 'center';
  if (shade && shade[1]) { g.shadowColor = shade[1]; g.shadowOffsetX = shade[2] * S; g.shadowOffsetY = shade[3] * S; g.shadowBlur = blur * S; }
  const text = el.textContent, m = g.measureText(text), up = m.fontBoundingBoxAscent ?? size * 1.07, down = m.fontBoundingBoxDescent ?? size * .38; g.fillText(text, pad + w / 2, pad + (h - up - down) / 2 + up);
  let x = 0, y = 0, box = el.closest('.spell') || document.body; for (let e = el; e && e !== box; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; if (e.offsetParent && !box.contains(e.offsetParent)) break; }
  known.set(el, k = { cv, cs, w, h, x, y, pad, blank: !text.trim() }); return k;
}
const spot = new WeakMap(), place = (el) => { let p = spot.get(el); if (!p) { p = { cs: getComputedStyle(el), x: el.offsetLeft, y: el.offsetTop, rows: [...el.querySelectorAll('span')] }; spot.set(el, p); } return p; };
const matrix = (t) => (t === 'none' ? null : new DOMMatrixReadOnly(t));
function line(ctx, el, k, over) {
  const p = place(el), a = +p.cs.opacity * over; if (a < .004) return; const m = matrix(p.cs.transform), ox = p.x + (m ? m.m41 : 0), oy = p.y + (m ? m.m42 : 0);
  for (const s of p.rows) {
    const L = letter(s); if (L.blank) continue; const o = +L.cs.opacity * a; if (o < .004) continue; const t = matrix(L.cs.transform), [cx, cy] = L.cs.transformOrigin.split(' ').map(parseFloat); ctx.save(); ctx.globalAlpha = o; ctx.translate(ox + L.x + cx, oy + L.y + cy); if (t) ctx.transform(t.m11, t.m12, t.m21, t.m22, t.m41, t.m42); ctx.drawImage(L.cv, -cx - L.pad, -cy - L.pad, L.cv.width / 2, L.cv.height / 2); ctx.restore();
  }
}
function paint(ctx, w, h) {
  const k = w / WIDE; ctx.setTransform(k, 0, 0, h / HIGH, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = document.body.style.background || '#141b2c'; ctx.fillRect(0, 0, WIDE, HIGH); ctx.imageSmoothingEnabled = true;
  for (const el of layers) {
    if (el.hidden) continue; const a = alpha(el); if (a < .004) continue; ctx.globalAlpha = a; const m = el.style.transform.match(/translate\((-?[\d.]+)px, ?(-?[\d.]+)px\)(?: rotate\((-?[\d.e-]+)rad\))?/);
    if (!m) { if (el.width > 1) ctx.drawImage(el, 0, 0, WIDE, HIGH); continue; }
    const size = parseFloat(el.style.width), r = +(m[3] || 0); ctx.save(); ctx.translate(+m[1] + size / 2, +m[2] + size / 2); if (r) ctx.rotate(r); ctx.drawImage(el.tagName === 'CANVAS' ? el : glow, -size / 2, -size / 2, size, size); ctx.restore();
  }
  for (const el of document.querySelectorAll('#spells .spell')) { const first = el.closest('.first'); line(ctx, el, k, first ? +getComputedStyle(first).opacity : 1); }
  const where = document.querySelector('.where'); if (where) { const a = +getComputedStyle(where).opacity; if (a > .004) { const L = letter(where); ctx.globalAlpha = a; ctx.drawImage(L.cv, where.offsetLeft - L.pad, where.offsetTop - L.pad, L.cv.width / 2, L.cv.height / 2); } }
  ctx.globalAlpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0);
}

/* ---- the score, into a buffer ---- */
async function sound(film, seconds, rate = 48000) {
  const Off = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!Off || !Off.prototype.suspend) return null;
  const oc = new Off(2, Math.round(rate * seconds), rate), go = oc.resume.bind(oc), q = 128 / rate, groups = new Map(); oc.resume = () => Promise.resolve(); window.AudioContext = function () { return oc; };
  film.reset(); film.sound(); for (const e of film.compose(film.singing())) { const t = Math.max(q, Math.floor((e.t + .05) / q) * q); (groups.get(t) || groups.set(t, []).get(t)).push(e); }
  for (const [t, all] of [...groups].sort((a, b) => a[0] - b[0])) if (t < seconds - .02) oc.suspend(t).then(() => { for (const e of all) try { film.fire(e, false); } catch {} go(); });
  const buffer = await oc.startRendering(); window.AudioContext = undefined; film.reset(); return level(buffer, seconds);
}
/* as loud as the other videos: measured the way broadcasters do it (BS.1770), turned up or down to match, and nothing over the top */
function level(buffer, seconds) {
  const rate = buffer.sampleRate, n = buffer.length, ch = [buffer.getChannelData(0), buffer.getChannelData(buffer.numberOfChannels > 1 ? 1 : 0)], hop = Math.round(rate * .1), power = new Float64Array(Math.ceil(n / hop));
  for (const d of ch) { let a1 = 0, a2 = 0, b1 = 0, b2 = 0; for (let i = 0; i < n; i++) { const u = d[i] + 1.69065929318241 * a1 - .73248077421585 * a2, v = 1.53512485958697 * u - 2.69169618940638 * a1 + 1.19839281085285 * a2; a2 = a1; a1 = u; const w = v + 1.99004745483398 * b1 - .99007225036621 * b2, y = w - 2 * b1 + b2; b2 = b1; b1 = w; power[(i / hop) | 0] += y * y / hop; } }
  const blocks = []; for (let i = 0; i + 4 <= power.length; i++) blocks.push((power[i] + power[i + 1] + power[i + 2] + power[i + 3]) / 4); const db = (p) => -.691 + 10 * Math.log10(p + 1e-12), avg = (l) => l.reduce((a, b) => a + b, 0) / (l.length || 1), loud = blocks.filter((p) => db(p) > -70), floor = db(avg(loud)) - 10, gain = Math.pow(10, (-14.5 - db(avg(loud.filter((p) => db(p) > floor)))) / 20), cap = .8, B = 128, N = Math.ceil(n / B), need = new Float32Array(N).fill(1);
  for (let j = 0; j < N; j++) { let top = 0; for (const d of ch) for (let i = j * B, e = Math.min(n, i + B); i < e; i++) { const v = Math.abs(d[i]); if (v > top) top = v; } if (top * gain > cap) need[j] = cap / (top * gain); }
  const g = new Float32Array(N + 1); for (let j = 0, was = 1; j <= N; j++) { let want = 1; for (let k = j - 1; k < j + 2; k++) if (k >= 0 && k < N && need[k] < want) want = need[k]; was = want < was ? want : was + (want - was) * .034; g[j] = Math.min(was, want); }
  const out = new AudioBuffer({ length: n, numberOfChannels: 2, sampleRate: rate }), fade = Math.round(rate * .05), last = Math.round(rate * (seconds - .05)), slope = rate * .85;
  ch.forEach((d, c) => { const o = out.getChannelData(c); for (let i = 0; i < n; i++) { const j = (i / B) | 0, p = i / B - j; o[i] = d[i] * gain * (g[j] + (g[j + 1] - g[j]) * p) * Math.min(1, i / fade, Math.max(0, (last - i) / slope)); } }); return out;
}

/* ---- the words are there on the first frame, because that's the picture people see before they play it ---- */
function opening(film) {
  const { rows, size } = film.wordSize(), box = document.createElement('div'); box.className = 'first'; const row = (text, into) => { for (const c of text) { const s = document.createElement('span'); s.textContent = c === ' ' ? '\u00a0' : c; s.className = 'on'; into.append(s); } return into; }, { name } = film.night;
  const top = document.createElement('div'); top.className = `spell words${name ? '' : ' solo'}`; top.style.fontSize = `${size}px`; rows.forEach((text, r) => top.append(row(text + (r === rows.length - 1 ? film.ending() : ''), document.createElement('div')))); box.append(top);
  if (name) { const low = document.createElement('div'); low.className = 'spell sunbreak'; low.style.fontSize = `${film.bigFor(name)}px`; row(name, low); box.append(low); } film.spellBox.append(box); return box;
}
let film = null, done = null; const ready = new Promise((ok) => { done = ok; });
window.REEL = {
  ready(f) { film = f; }, fps: FPS, width: WIDE * 2, height: HIGH * 2,
  /* call once. After it, take() draws the next frame each time */
  async open(where) {
    await document.fonts.ready; await Promise.all(['300 80px Jost', '400 20px Jost'].map((f) => document.fonts.load(f).catch(() => 0))); for (let i = 0; i < 12; i++) step(); film.dress(); for (let i = 0; i < 40; i++) step();
    const total = Math.round((film.end + .05 + HOLD) * FPS), seconds = total / FPS; let music = null, quiet = ''; try { music = await sound(film, seconds); } catch (e) { quiet = String(e && e.message || e); window.AudioContext = undefined; film.reset(); }
    seed = 11; for (let i = 0; i < 40; i++) step(); film.play(); const first = opening(film), sign = document.createElement('p'); sign.className = 'where'; sign.textContent = where; document.body.append(sign); let at = 0;
    const take = (ctx, w = this.width, h = this.height) => { const t = at / FPS; if (Math.abs(t - FIRST) < .5 / FPS) first.classList.add('gone'); if (Math.abs(t - (film.end - 1.1)) < .5 / FPS) sign.classList.add('on'); step(); at++; paint(ctx, w, h); }; done(); return { total, seconds, music, quiet, take, peek: paint };
  },
  opened: ready,
};
})();
