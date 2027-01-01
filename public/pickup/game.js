// Pickup: your finger, the numbers, and everything on top of the court.

import { PLACES, TOOLS, EPOCH, placeOfDay } from './places.js';
import { Round, DT, HOME } from './sim.js';
import { dist } from './world.js';
import { Scene } from './scene.js';
import { PickupSound } from './sound.js';
import { PARS } from './pars.js';
import { ending, shareText, FLAGS, readLink, writeSetup } from './words.js';

const $ = (id) => document.getElementById(id);
const KEY = 'pickup/v1';
const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
const two = (n) => String(n).padStart(2, '0');
const now = new Date();
const today = `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);

const ICON = {
  hands: '<path d="M14 27V13.5a2.4 2.4 0 0 1 4.8 0V21m0-9.5a2.4 2.4 0 0 1 4.8 0V20m0-7a2.4 2.4 0 0 1 4.8 0v13"/><circle class="b" cx="36" cy="22" r="4.6"/><circle class="b" cx="37" cy="12" r="4.6"/>',
  tube: '<path d="M19 3v26M31 3v26"/><path d="M17 3h16"/><circle class="b" cx="25" cy="24" r="4.4"/><circle class="b" cx="25" cy="14.5" r="4.4"/>',
  roller: '<path d="M9 5l12 13"/><path d="M6 8l6-6"/><circle cx="29" cy="20" r="10"/><path d="M22 13l14 14M36 13 22 27" stroke-width="1.5"/><circle class="b" cx="29" cy="20" r="4"/>',
  mower: '<path d="M5 5l11 14M2 8l6-6"/><path d="M12 17h32v7H12z"/><circle cx="17" cy="27" r="3.4"/><circle cx="28" cy="27" r="3.4"/><circle cx="39" cy="27" r="3.4"/><circle class="b" cx="22" cy="13" r="3.6"/><circle class="b" cx="30" cy="12.4" r="3.6"/><circle class="b" cx="38" cy="13" r="3.6"/>',
  blower: '<path d="M5 10h11a4 4 0 0 1 4 4v8H5z"/><path d="M20 16l9 3v4l-9-1"/><path d="M33 17h6M33 22h9M33 27h5"/><circle class="b" cx="43" cy="12" r="3.8"/>',
};

/* ---------- What's kept, in this browser only ---------- */
const kept = (() => { try { return JSON.parse(localStorage.getItem(KEY) || 'null') || {}; } catch { return {}; } })();
kept.best ||= {};
kept.told ||= {};
kept.soundOn = kept.soundOn !== false;
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(kept)); } catch { /* private window: play without keeping anything */ } };

const noise = new PickupSound();
noise.setOn(kept.soundOn);

/* ---------- Which Noun's on ball duty ---------- */
function noun() {
  const all = globalThis.OfficeNoun;
  let n = all.forDay(11 + (((day - EPOCH) * 7 + 23) % 400 + 400) % 400);
  for (let k = 0; n.name === 'mouse'; k += 1) n = all.forDay(n.day + 1 + k);
  return n.grid;
}

let scene = null;
let R = null;
let place = null;
let ident = '';
let par = null;
let dare = null;
let mode = 'loading';
let ghost = null;
let worker = null;
let job = 0;
const keys = new Set();
let keyed = false; // played from the keyboard
const setMode = (m) => { mode = m; document.body.dataset.state = m; };

/* ---------- Words ---------- */
let sayUntil = 0;
function say(text, { no = false, stay = 3.4 } = {}) {
  const el = $('say');
  el.textContent = text;
  el.classList.toggle('no', no);
  el.classList.remove('gone');
  sayUntil = performance.now() + stay * 1000;
}
const WHY = {
  gap: { roller: 'The roller won’t go that close to the edge. The tube will.', mower: 'The mower’s too wide for the edges.' },
  under: 'You need the tube for the ones underneath.',
  full: 'Full. Back to the basket.',
  sand: 'Wheels don’t turn in sand.',
};
let lastWhy = '';
let lastWhyAt = -9;
function why(e) {
  const t = performance.now() / 1000;
  if (e.why === lastWhy && t - lastWhyAt < 6) return;
  if (t - lastWhyAt < 1.4) return;
  const w = e.why === 'gap' ? WHY.gap[R.tool] : WHY[e.why];
  if (!w) return;
  lastWhy = e.why;
  lastWhyAt = t;
  noise.no();
  say(w, { no: true });
}

/* ---------- The scoopers along the bottom ---------- */
function tray() {
  $('tray').replaceChildren(...place.tools.map((id, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tool';
    b.dataset.tool = id;
    b.innerHTML = `<svg viewBox="0 0 48 32" aria-hidden="true">${ICON[id]}</svg><b></b><span class="holds"></span><i class="bar"></i>`;
    b.querySelector('b').textContent = TOOLS[id].name;
    b.setAttribute('aria-keyshortcuts', String(i + 1));
    b.addEventListener('click', () => choose(id));
    return b;
  }));
  trayNow();
}
function trayNow() {
  for (const b of $('tray').children) {
    const id = b.dataset.tool;
    const on = id === R.tool;
    const t = TOOLS[id];
    b.setAttribute('aria-pressed', on);
    b.classList.toggle('want', id === R.want);
    b.classList.toggle('full', on && t.holds > 0 && R.load.length >= t.holds);
    b.querySelector('.holds').textContent = !t.holds ? 'holds none' : on ? `${R.load.length} of ${t.holds}` : `holds ${t.holds}`;
    b.querySelector('.bar').style.width = on && t.holds ? `${(100 * R.load.length) / t.holds}%` : '0';
  }
}
function choose(id) {
  if (mode !== 'play') return;
  noise.start();
  if (id === R.tool) { R.pick(id); say(TOOLS[id].says); trayNow(); return; }
  const home = R.atHome();
  R.pick(id);
  if (!home) { R.stop(); R.draw(place.basket[0], place.basket[1]); say('It’s by the basket. He’s going to get it.'); } else say(TOOLS[id].says);
  events();
  trayNow();
}

/* ---------- A finger on the court ---------- */
let drawing = null;
function down(e) {
  if (mode !== 'play' || drawing !== null) return;
  noise.start();
  const at = scene.under(e.clientX, e.clientY);
  if (!at) return;
  drawing = e.pointerId;
  try { $('pad').setPointerCapture(e.pointerId); } catch { /* it's already gone */ }
  demo(false);
  // Pick the line up where it ends, or start a new one from where he is.
  if (R.path.length && dist(R.end(), at) > 4.5) R.stop();
  R.draw(at[0], at[1]);
}
function move(e) {
  if (e.pointerId !== drawing || mode !== 'play') return;
  const list = e.getCoalescedEvents?.();
  for (const q of list?.length ? list : [e]) { const at = scene.under(q.clientX, q.clientY); if (at && dist(R.end(), at) > 0.7) R.draw(at[0], at[1]); }
}
function up(e) { if (e.pointerId === drawing) drawing = null; }

const ARROWS = { ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
function key(e, isDown) {
  if ($('places').open) return;
  if (ARROWS[e.key]) { if (mode === 'play') { e.preventDefault(); if (isDown) { keys.add(e.key); keyed = true; demo(false); noise.start(); } else keys.delete(e.key); } return; }
  if (!isDown || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
  const n = Number(e.key);
  if (n >= 1 && n <= place.tools.length) choose(place.tools[n - 1]);
}
function steer() {
  if (!keys.size || drawing !== null) return;
  let x = 0;
  let y = 0;
  for (const k of keys) { x += ARROWS[k][0]; y += ARROWS[k][1]; }
  if (!x && !y) return;
  if (scene.wide) [x, y] = [-y, x];
  const d = Math.hypot(x, y);
  R.stop();
  const w = R.world;
  for (const far of [1.1, 0.6]) { const to = [R.p[0] + (x / d) * far, R.p[1] + (y / d) * far]; const s = w.nudge(to[0], to[1], R.body); if (dist(s, R.p) > 0.05 && w.sees(R.p, s, R.body - 0.05)) { R.path = [s]; return; } }
}

/* ---------- Showing somebody how, once ---------- */
let demoT = -1;
let demoLine = null;
function demo(on) {
  if (!on) { if (demoT >= 0) { demoT = -1; $('finger').hidden = true; } return; }
  demoT = 0;
  const b = R.balls.filter((q) => q.mine && !R.world.cover(q.x, q.y) && !R.world.cant(R.tool, q.x, q.y));
  const line = [[R.p[0], R.p[1]]];
  const used = new Set();
  for (let k = 0; k < 4 && used.size < b.length; k += 1) { const a = line[line.length - 1]; let m = null; for (const q of b) { if (used.has(q)) continue; const d = dist(a, [q.x, q.y]); if (!m || d < m.d) m = { q, d }; } used.add(m.q); line.push([m.q.x, m.q.y]); }
  demoLine = line;
}
function demoStep(dt) {
  if (demoT < 0) return;
  demoT += dt;
  const u = (demoT % 3.4) / 2.4;
  const f = $('finger');
  if (u > 1.05) { f.hidden = true; return; }
  let total = 0;
  for (let i = 1; i < demoLine.length; i += 1) total += dist(demoLine[i - 1], demoLine[i]);
  let go = Math.min(1, u) * total;
  let at = demoLine[0];
  for (let i = 1; i < demoLine.length; i += 1) { const d = dist(demoLine[i - 1], demoLine[i]); if (go <= d) { const k = d ? go / d : 0; at = [demoLine[i - 1][0] + (demoLine[i][0] - demoLine[i - 1][0]) * k, demoLine[i - 1][1] + (demoLine[i][1] - demoLine[i - 1][1]) * k]; break; } go -= d; at = demoLine[i]; }
  const [x, y] = scene.where(at[0], at[1]);
  f.hidden = false;
  f.style.left = `${x}px`;
  f.style.top = `${y}px`;
}

/* ---------- What just happened ---------- */
const pan = (x) => (scene.wide ? 0 : (x / place.w) * 1.2);
function events() {
  for (const e of R.take()) {
    const b = e.ball;
    if (e.kind === 'got') {
      noise.got(e.n, pan(b.x));
      scene.toss(b.id, scene.at(b.x, b.y, 0.42), scene.at(R.p[0], R.p[1], 2));
      if (!b.mine) { noise.theirs(); say('That one’s theirs. Ten steps to give it back.', { no: true }); }
    } else if (e.kind === 'full') { noise.full(); say(R.tool === 'hands' ? 'That’s all you can hold.' : 'Full. Back to the basket.'); } else if (e.kind === 'cant') why(e);
    else if (e.kind === 'empty') {
      const home = scene.at(place.basket[0], place.basket[1], 1.4);
      e.balls.slice(0, 26).forEach((q, i) => { scene.toss(q.id, scene.at(R.p[0], R.p[1], 1.8), home, i * 0.035, 0.3, 2.2); setTimeout(() => noise.drop(i, pan(place.basket[0])), i * 35 + 260); });
      if (R.left && !R.want && !hint() && place.tools.length > 1 && !kept.told.swap) { kept.told.swap = 1; keep(); say('Tap a scooper to change.'); }
    } else if (e.kind === 'swap') { noise.swap(); scene.setTool(R.tool); say(TOOLS[R.tool].says); } else if (e.kind === 'lost') { noise.lost(); scene.toss(b.id, scene.at(b.x, b.y, 0.42), scene.at(place.drain.x, place.drain.y, -1), 0, 0.3, 0.2); say(b.mine ? 'Down the drain. Thirty steps to go and get it.' : 'One of theirs went down the drain.', { no: true }); } else if (e.kind === 'dog') { noise.bark(); if (!kept.told.dog) { kept.told.dog = 1; keep(); say('He’s got one. Walk up to him and he’ll drop it.'); } } else if (e.kind === 'drop') { noise.bark(); say('Good dog.', { stay: 1.6 }); } else if (e.kind === 'done') finish();
  }
}
/** When the scooper you've got can't get any of what's left, say so. */
function hint() {
  const out = R.balls.filter((b) => b.mine && b.s === 'out');
  if (!out.length || !TOOLS[R.tool].holds || !out.every((b) => R.world.cant(R.tool, b.x, b.y))) return false;
  const t = place.tools.find((q) => out.some((b) => !R.world.cant(q, b.x, b.y)));
  if (t) say(`That’s all ${TOOLS[R.tool].name.toLowerCase()} can get. ${TOOLS[t].name} can get the rest.`, { stay: 5 });
  return Boolean(t);
}

function numbers() {
  $('steps').textContent = R.steps;
  $('left').textContent = R.left;
  $('his-name').textContent = dare ? 'to beat' : 'the pickle';
  $('his').textContent = dare ?? par?.steps ?? '…';
}

/* ---------- The end ---------- */
function map(el, w) {
  const W = place.w;
  const L = place.l;
  const flat = innerWidth > innerHeight && innerHeight < 520 ? true : false;
  const s = flat ? Math.min(250 / L, w / L, 150 / W) : Math.min(w / L, (innerHeight < 620 ? 120 : 190) / W);
  const dpr = Math.min(devicePixelRatio || 1, 2);
  // Always on its side: wider than it's tall, so the words fit under it.
  const cw = L * s;
  const ch = W * s;
  el.width = cw * dpr;
  el.height = ch * dpr;
  el.style.width = `${cw}px`;
  el.style.height = `${ch}px`;
  const g = el.getContext('2d');
  g.scale(dpr, dpr);
  const P = (p) => [p[1] * s, (p[0] + W / 2) * s];
  g.fillStyle = '#1d4a6b';
  g.fillRect(0, 0, cw, ch);
  g.strokeStyle = 'rgba(253,247,233,.3)';
  g.lineWidth = 1.2;
  const net = place.things.find((t) => t.k === 'net');
  const hl = place.big ? 19 : 22;
  const hw = place.big ? 19.2 : 10;
  g.strokeRect((net.y - hl) * s, (W / 2 - hw) * s, hl * 2 * s, hw * 2 * s);
  g.beginPath(); g.moveTo(net.y * s, (W / 2 - net.w / 2) * s); g.lineTo(net.y * s, (W / 2 + net.w / 2) * s); g.stroke();
  g.fillStyle = 'rgba(13,32,50,.75)';
  for (const t of place.things) { if (t.thin) continue; const [x, y] = P([t.x, t.y]); if (t.r) { g.beginPath(); g.arc(x, y, t.r * s, 0, 7); g.fill(); } else g.fillRect(x - (t.h / 2) * s, y - (t.w / 2) * s, t.h * s, t.w * s); }
  const line = (trail, color, width, dash) => { if (!trail?.length) return; g.strokeStyle = color; g.lineWidth = width; g.setLineDash(dash); g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); trail.forEach((p, i) => { const [x, y] = P(p); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke(); g.setLineDash([]); };
  line(par?.trail, '#7ee08f', 2.4, [0.1, 5]);
  line(R.trail, '#fdf7e9', 2.2, []);
  for (const b of start) { const [x, y] = P([b.x, b.y]); g.fillStyle = b.mine ? '#dcef3c' : '#ff8230'; g.beginPath(); g.arc(x, y, Math.max(1.7, 0.42 * s), 0, 7); g.fill(); }
  const [bx, by] = P(place.basket);
  g.strokeStyle = '#dcef3c';
  g.lineWidth = 2;
  g.strokeRect(bx - 4, by - 4, 8, 8);
}
let start = [];

function finish() {
  const steps = R.steps;
  const was = kept.best[ident];
  if (!was || steps < was) { kept.best[ident] = steps; keep(); }
  const won = par ? steps < par.steps : true;
  noise.blow(false);
  noise.done(won);
  if (won) scene.cheer();
  setTimeout(() => { setMode('end'); card(); }, won ? 1300 : 750);
}
function card() {
  const steps = R.steps;
  $('end').hidden = false;
  $('end-where').textContent = place.day ? 'Today’s basket' : place.mine ? 'Your own setup' : place.name;
  $('end-steps').textContent = steps;
  $('end-his').textContent = par ? `The pickle did it in ${par.steps}.` : 'The pickle’s still walking.';
  $('end-line').textContent = ending({ steps, par: par?.steps, best: par?.best, dare, theirs: R.balls.filter((b) => !b.mine && (b.s === 'back' || b.s === 'held')).length, lost: R.balls.filter((b) => b.mine && b.s === 'lost').length });
  map($('map'), Math.min(340, innerWidth - 2 * 12 - 40));
  $('map').setAttribute('aria-label', `A map of the way you went, ${steps} steps, with the pickle’s way behind it`);
  $('copied').textContent = '';
  const i = PLACES.findIndex((p) => p.id === place.id);
  $('next').textContent = place.day || place.mine ? 'Somewhere else' : i + 1 < PLACES.length ? `Next: ${PLACES[i + 1].name.replace(/^The /, 'the ')}` : 'Somewhere else';
  if (keyed) $('share').focus({ preventScroll: true });
}

async function share() {
  const text = shareText({ place, day: today, steps: kept.best[ident] ?? R.steps, par: par?.steps, number: day });
  const url = text.split('\n').pop();
  try {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ text: text.slice(0, text.lastIndexOf('\n')), url }); return; }
    await navigator.clipboard.writeText(text);
    $('copied').textContent = 'Copied. Paste it to somebody.';
  } catch (e) { if (e?.name !== 'AbortError') $('copied').textContent = url; }
}

/* ---------- What the pickle took ---------- */
let days = null;
function ask() {
  job += 1;
  const mine = job;
  worker?.terminate();
  worker = null;
  par = PARS[ident] || null;
  if (par) return;
  const got = (p) => { if (job !== mine || !p) return; par = p; numbers(); if (mode === 'end') card(); };
  // Every day's worked out ahead of time. Your own setups he works out while you play, where he can't slow you down.
  const think = () => {
    try {
      worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
      worker.onmessage = ({ data }) => { if (data.steps) got({ steps: data.steps, trail: data.trail }); };
      worker.postMessage(JSON.parse(JSON.stringify(place)));
    } catch { /* an old browser: no pickle */ }
  };
  if (!place.day) { think(); return; }
  days ||= fetch(new URL('./days.json', import.meta.url)).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  days.then((all) => { const d = all[place.day]; if (d) got({ steps: d[0], best: d[1], trail: d[2] }); else if (job === mine) think(); });
}

/* ---------- Going somewhere ---------- */
function go(p, id, beat = null) {
  place = p;
  ident = id;
  dare = beat;
  R = new Round(place);
  start = R.balls.map((b) => ({ x: b.x, y: b.y, mine: b.mine }));
  drawing = null;
  keys.clear();
  $('end').hidden = true;
  $('here').textContent = place.day ? 'Today’s basket' : place.mine ? 'Your setup' : place.short;
  tray();
  scene.wide = innerWidth > innerHeight * 1.05;
  scene.build(place, R);
  fit();
  ask();
  numbers();
  setMode('play');
  if (!kept.told.how) demo(true);
  const first = place.day ? 'You hit the whole basket. Now pick them up.' : place.line;
  say(dare ? `Somebody did this in ${dare}.` : first, { stay: 6 });
  if (!kept.told.how) setTimeout(() => { if (mode === 'play' && !R.feet) say('Draw a line. He’ll walk it.', { stay: 60 }); }, 2600);
}
const named = (id) => PLACES.find((p) => p.id === id) || null;
function again() { go(place, ident, dare); }

function fit() {
  const land = innerWidth > innerHeight && innerHeight <= 520;
  const big = innerWidth >= 900 && innerHeight >= 600;
  scene.inset = land ? { top: 52, bottom: 10, side: 110 } : { top: big ? 92 : 74, bottom: big ? 156 : innerHeight < 620 ? 106 : 120, side: 8 };
  scene.size(innerWidth, innerHeight, devicePixelRatio || 1);
}

/* ---------- The list ---------- */
function list() {
  const rows = [{ id: 'today', name: 'Today’s basket', line: 'Thirty balls. The same thirty for everybody.', key: `day-${day}` }, ...PLACES.map((p) => ({ id: p.id, name: p.name, line: p.line, key: p.id }))];
  $('list').replaceChildren(...rows.map((p) => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'go';
    const best = kept.best[p.key];
    const his = p.id === 'today' ? (place?.day ? par?.steps : null) : PARS[p.id]?.steps;
    b.innerHTML = '<strong></strong><span></span><em></em>';
    b.querySelector('strong').textContent = p.name;
    b.querySelector('span').textContent = p.line;
    b.querySelector('em').innerHTML = `${best ? `you ${best}` : ''}${his ? `<i>pickle ${his}</i>` : ''}`;
    b.classList.toggle('won', Boolean(best && his && best < his));
    b.setAttribute('aria-current', String(p.key === ident));
    b.addEventListener('click', () => { $('places').close(); if (p.id === 'today') go(placeOfDay(day), `day-${day}`); else go(named(p.id), p.id); });
    li.append(b);
    return li;
  }));
}
const setup = { place: 'whole', more: new Set(), tools: new Set(['tube', 'roller', 'mower', 'blower']) };
function chips(el, items, on, tap) {
  el.replaceChildren(...items.map(([id, text]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = text; b.setAttribute('aria-pressed', on(id)); b.addEventListener('click', () => { tap(id); setupNow(); }); return b; }));
}
function setupNow() {
  chips($('set-place'), PLACES.filter((p) => !p.half).map((p) => [p.id, p.short]), (id) => setup.place === id, (id) => { setup.place = id; });
  chips($('set-more'), Object.entries(FLAGS).map(([id, f]) => [id, f.name]), (id) => setup.more.has(id), (id) => { if (!setup.more.delete(id)) setup.more.add(id); });
  chips($('set-tools'), Object.entries(TOOLS).map(([id, t]) => [id, t.name.replace(/^The (.)/, (_, c) => c.toUpperCase())]), (id) => setup.tools.has(id), (id) => { if (!setup.tools.delete(id)) setup.tools.add(id); if (![...setup.tools].some((t) => t === 'tube' || t === 'hands')) setup.tools.add('tube'); });
  $('set-n-out').textContent = $('set-n').value;
}

function openLink(hash) {
  const l = readLink(hash, { day });
  if (l?.kind === 'day') { go(placeOfDay(day), `day-${day}`, l.day === day ? l.steps : null); if (l.day !== day) say('That basket’s been picked up. Here’s today’s.', { stay: 6 }); return; }
  if (l?.kind === 'place') { go(named(l.id), l.id, l.steps); return; }
  if (l?.kind === 'setup') { go(l.place, l.id, l.steps); return; }
  go(placeOfDay(day), `day-${day}`);
}

/* ---------- Round and round ---------- */
let before = 0;
let owed = 0;
let shownSteps = -1;
let shownLeft = -1;
let shownLoad = -1;
function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (t - before) / 1000 || 0);
  before = t;
  if (!R || $('places').open) return;
  if (mode === 'play') {
    owed += dt;
    let n = 0;
    while (owed >= DT && n < 5) { steer(); R.tick(DT); owed -= DT; n += 1; }
    if (n === 5) owed = 0;
    events();
    if (R.feet > 6 && !kept.told.how) { kept.told.how = 1; keep(); if ($('say').textContent.startsWith('Draw a line')) sayUntil = 1; }
    if (R.steps !== shownSteps || R.left !== shownLeft) { shownSteps = R.steps; shownLeft = R.left; numbers(); }
    if (R.load.length !== shownLoad) { shownLoad = R.load.length; trayNow(); }
    noise.blow(R.tool === 'blower' && R.path.length > 0);
    demoStep(dt);
    if (sayUntil && t > sayUntil) { $('say').classList.add('gone'); sayUntil = 0; }
  }
  scene.draw(dt);
}

function main() {
  scene = new Scene($('court'), noun(), { still: STILL });
  const pad = $('pad');
  pad.addEventListener('pointerdown', down);
  pad.addEventListener('pointermove', move);
  pad.addEventListener('pointerup', up);
  pad.addEventListener('pointercancel', up);
  pad.addEventListener('contextmenu', (e) => e.preventDefault());
  addEventListener('keydown', (e) => key(e, true));
  addEventListener('keyup', (e) => key(e, false));
  addEventListener('blur', () => keys.clear());
  addEventListener('resize', () => { if (R) fit(); if (mode === 'end') card(); });
  addEventListener('hashchange', () => openLink(location.hash));
  document.addEventListener('visibilitychange', () => { noise.pause(document.hidden); keys.clear(); });
  $('sound').setAttribute('aria-pressed', kept.soundOn);
  $('sound').addEventListener('click', () => { kept.soundOn = !kept.soundOn; keep(); $('sound').setAttribute('aria-pressed', kept.soundOn); noise.start(); noise.setOn(kept.soundOn); });
  $('places-btn').addEventListener('click', () => { list(); setupNow(); $('places').showModal(); });
  $('again').addEventListener('click', again);
  $('next').addEventListener('click', () => { const i = PLACES.findIndex((p) => p.id === place.id); if (place.day || place.mine || i + 1 >= PLACES.length) { list(); setupNow(); $('places').showModal(); } else go(named(PLACES[i + 1].id), PLACES[i + 1].id); });
  $('share').addEventListener('click', share);
  $('set-n').addEventListener('input', () => { $('set-n-out').textContent = $('set-n').value; });
  $('set-go').addEventListener('click', () => { const l = writeSetup({ place: setup.place, n: Number($('set-n').value), more: [...setup.more], tools: [...setup.tools], seed: Math.floor(Math.random() * 900000) + 1000 }); $('places').close(); history.replaceState(null, '', l); openLink(l); });
  openLink(location.hash);
  requestAnimationFrame(frame);
}
window.__pickup = { get R() { return R; }, get mode() { return mode; }, get par() { return par; }, get scene() { return scene; }, get place() { return place; }, choose, HOME };
main();
