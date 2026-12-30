// Third shot 2: five points a day. Land the third and you get to walk up. Land the seventh and you're in.

import { utcDayNumber, simulateShot, camYawDegFor, ballAt, clamp, FULL_DRAW_PX, CANCEL_DRAW_PX, KITCHEN_X, BALL_R } from './flight.js';
import { dailyPair } from '../flight.js';
import { dailyFive, pullToShot, verdict, closing, pack, unpack, POINTS, STEPS, EPOCH } from './point.js';
import { Walk, comingBack } from './walk.js';
import { ParkSound } from '../sound.js';

const $ = (id) => document.getElementById(id);
const KEY = 'third-shot-2/v1';
const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
const PLACE = ['From the baseline', 'Halfway up', 'At the kitchen'];
const TIMES = ['No times', 'Once', 'Twice', 'Three times', 'Four times', 'Every time'];

/* ---------- What's kept, in this browser only ---------- */

const two = (n) => String(n).padStart(2, '0');
const localDay = (d = new Date()) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
const fresh = (date, kept) => ({ date, points: [], shots: [], pending: null, soundOn: kept ? kept.soundOn !== false : true, seen: Boolean(kept?.seen), best: kept?.best || 0, last: kept?.last || null, run: kept?.run || 0 });
const finished = (s) => s.points.length >= POINTS && !s.pending;

function load() {
  let kept = null;
  try { kept = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { /* private window: play without keeping anything */ }
  if (kept && typeof kept.date === 'string' && Array.isArray(kept.points) && Array.isArray(kept.shots)) {
    if (!finished(kept) || kept.date === localDay()) return { ...fresh(kept.date, kept), points: kept.points.slice(0, POINTS), shots: kept.shots.slice(0, STEPS), pending: kept.pending || null };
    return fresh(localDay(), kept);
  }
  // Somebody who plays the first one has already been shown how.
  let old = null;
  try { old = JSON.parse(localStorage.getItem('third-shot/v1') || 'null'); } catch { /* same */ }
  return fresh(localDay(), old ? { soundOn: old.soundOn, seen: old.demoDone } : null);
}
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* same */ } };

const state = load();
const five = dailyFive(state.date);
const dared = unpack(location.hash);
const park = new ParkSound();
park.setOn(state.soundOn);

// "Same five again" is for fun. It never touches the day's score.
let fun = null;
const points = () => (fun ? fun.points : state.points);
const shots = () => (fun ? fun.shots : state.shots);
const here = () => five[Math.min(points().length, POINTS - 1)];
const step = () => shots().length;
const spot = () => here().spots[Math.min(step(), STEPS - 1)];
const inCount = (list) => list.filter((p) => p.filter((s) => s.good).length === STEPS).length;

let court = null;
let mode = 'loading'; // ready | flight | landed | back | verdict | end
let flight = null;
let flightT = 0;
let clock = 0;
let wait = 0;
let punch = 0;
let rolled = 1;
let swing = 0;
let idle = 0;
let shotNow = null;
let from = null;
const fired = {};

function setMode(next) {
  mode = next;
  const shown = next === 'landed' || next === 'back' ? 'flight' : next;
  document.body.dataset.state = shown;
  document.body.dataset.mode = next;
  $('verdict').hidden = !(next === 'verdict' || next === 'landed');
  $('end').hidden = next !== 'end';
  $('hit-zone').classList.toggle('dim', next !== 'ready');
}

/* ---------- The words on top ---------- */

function ladder(el, list, live) {
  el.replaceChildren(...Array.from({ length: POINTS }, (_, p) => {
    const li = document.createElement('li');
    const done = list[p] || (live && p === list.length ? shots() : null);
    const got = done ? done.filter((s) => s.good).length : 0;
    const now = live && p === list.length;
    for (let k = 0; k < STEPS; k += 1) {
      const i = document.createElement('i');
      const s = done && done[k];
      i.className = s ? (s.good ? 'good' : 'miss') : now && k === shots().length ? 'now' : '';
      li.append(i);
    }
    li.className = got === STEPS ? 'in' : '';
    li.setAttribute('aria-label', `Point ${p + 1}: ${done && (list[p] || got) ? `${got} of 3` : now ? 'now' : 'not yet'}`);
    return li;
  }));
}

function top() {
  $('counter').textContent = `Point ${Math.min(POINTS, points().length + 1)} of ${POINTS}`;
  ladder($('ladder'), points(), true);
  const w = here().wind;
  $('wind').hidden = !w || mode === 'end';
  if (w) {
    $('wind-words').textContent = w.sign;
    $('wind-arrow').style.transform = `rotate(${{ left: 0, right: 180, face: 90, back: -90 }[w.key]}deg)`;
  }
}

function syncSound() {
  $('sound').setAttribute('aria-pressed', String(park.on));
  $('sound-label').textContent = park.on ? 'Sound on' : 'Sound off';
}

/* ---------- One shot ---------- */

const zoneScale = () => Math.min(1, Math.max(80, $('hit-zone').getBoundingClientRect().height - 26) / FULL_DRAW_PX);
const home = () => { const r = $('hit-zone').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * 0.24 }; };
function put(x, y) { for (const id of ['grip', 'ghost']) { $(id).style.left = `${x}px`; $(id).style.top = `${y}px`; } }
const drag = { on: false, id: null, x0: 0, y0: 0, x: 0, y: 0, peak: 0, scale: 1 };

function ready({ cut = false } = {}) {
  if (points().length >= POINTS) { finish(); return; }
  flight = null;
  flightT = 0;
  punch = 0;
  swing = 0;
  drag.on = false;
  drag.id = null;
  drag.peak = 0;
  $('hit-zone').classList.remove('pulling');
  $('guide').replaceChildren();
  const s = spot();
  rolled = cut && !STILL && step() === 0 ? 0 : 1;
  court.setBreeze(here().wind);
  court.setLight(clamp((points().length + step() / 3) / POINTS, 0, 1) * 0.9);
  court.frameBall(s);
  const g = home();
  put(g.x, g.y);
  const first = !fun && points().length === 0;
  const breezy = here().wind && step() === 0 && !(points().length && five[points().length - 1].wind);
  $('prompt').textContent = first && step() === 0 ? 'Pull back. Let go.' : first && step() === 1 ? 'Same again, from up here.' : first ? 'One more and you’re in.' : breezy ? `${here().wind.sign}. ${{ left: 'It’ll drift right.', right: 'It’ll drift left.', face: 'Give it more.', back: 'Give it less.' }[here().wind.key]}` : step() ? '' : '';
  $('goal').hidden = !(first && step() === 0);
  $('place').textContent = PLACE[step()];
  setMode('ready');
  top();
  const ghost = $('ghost');
  ghost.classList.remove('run');
  ghost.hidden = !(first && step() === 0 && !state.seen && !STILL);
  if (!ghost.hidden) { void ghost.offsetWidth; ghost.classList.add('run'); }
}

function launch(shot, { again = false } = {}) {
  shotNow = shot;
  flight = simulateShot({ ...shot, wind: here().wind });
  if (!again && !fun) {
    // Kept before it's played, so closing the page doesn't get you another go.
    state.pending = { shot };
    state.seen = true;
    keep();
  }
  $('ghost').hidden = true;
  $('guide').replaceChildren();
  $('hit-zone').classList.remove('pulling');
  flightT = 0;
  clock = 0;
  punch = 0;
  for (const k of Object.keys(fired)) delete fired[k];
  court.frameBall(shot.start);
  setMode('flight');
  park.quiet(false);
  park.dropContact({ power: clamp((shot.vz - 2) / 5, 0, 1), spin: shot.spin, pan: clamp(-shot.start.y / 6, -0.5, 0.5) });
}

function speak(v) {
  const el = $('verdict');
  el.classList.toggle('good', v.good);
  const w = $('verdict-word');
  w.textContent = v.word;
  w.classList.remove('pop');
  void w.offsetWidth;
  w.classList.add('pop');
  $('verdict-sub').textContent = v.sub;
}

/** Write the shot down. A point's over when you miss, or when you've landed all three. */
function record() {
  const v = verdict(flight, spot(), step());
  const line = { good: v.good, result: flight.result };
  const list = shots();
  list.push(line);
  const over = !v.good || list.length === STEPS;
  if (over) {
    points().push(list.slice());
    list.length = 0;
  }
  if (!fun) {
    state.pending = null;
    if (finished(state) && state.last !== state.date) {
      const yesterday = new Date(`${state.date}T12:00:00`);
      yesterday.setDate(yesterday.getDate() - 1);
      state.run = state.last === localDay(yesterday) ? state.run + 1 : 1;
      state.last = state.date;
      state.best = Math.max(state.best, inCount(state.points));
    }
    keep();
  }
  speak(v);
  return { v, over };
}

/* ---------- The end ---------- */

function finish() {
  const list = points();
  const n = inCount(list);
  $('kicker').textContent = fun ? 'Same five again' : 'Today’s five';
  $('end-score').textContent = `${n} of ${POINTS}`;
  $('end-what').textContent = n === 1 ? 'time you got to the net' : 'times you got to the net';
  $('end-line').textContent = closing(list);
  ladder($('ladder-end'), list, false);
  const them = dared ? dared.filter((d) => d === STEPS).length : null;
  const today = inCount(state.points);
  $('dare-end').hidden = them === null || Boolean(fun);
  if (them !== null) $('dare-end').textContent = today > them ? `${them ? `They got there ${TIMES[them].toLowerCase()}` : 'They never got there'}. You win.` : today === them ? 'Same as them. Somebody has to play again tomorrow.' : `They got there ${TIMES[them].toLowerCase()}. They’ll be unbearable.`;
  $('share').hidden = Boolean(fun);
  $('copied').textContent = '';
  const more = [];
  if (state.run > 1) more.push(`${state.run} days in a row.`);
  if (state.best > today) more.push(`Your best is ${state.best}.`);
  $('tomorrow').textContent = fun ? `That one was for fun. Today’s still ${today} of ${POINTS}.` : `${more.join(' ')} Five more tomorrow.`.trim();
  $('prompt').textContent = '';
  $('goal').hidden = true;
  $('ghost').hidden = true;
  $('guide').replaceChildren();
  $('place').textContent = '';
  setMode('end');
  top();
  court.setLight(1);
  court.setBreeze(five[POINTS - 1].wind);
  court.frameBall(five[0].spots[0]);
}

function shareText() {
  const n = inCount(state.points);
  const day = new Date(`${state.date}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  const rows = state.points.map((p) => p.map((s) => (s.good ? '🟡' : '⚪')).join('')).join('\n');
  return `Third shot 2, ${day}\n${n ? `I got to the net ${TIMES[n].toLowerCase()}` : 'I never got to the net'}.\n${rows}\nhttps://pointcast.xyz/third-shot/2/#${pack(state.points)}`;
}

async function share() {
  park.start();
  const text = shareText();
  if (navigator.share && matchMedia('(pointer: coarse)').matches) {
    try { await navigator.share({ text }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(text); $('copied').textContent = 'Copied.'; } catch { $('copied').textContent = text.replace(/\n/g, ' · '); }
}

/* ---------- Thumb, mouse and keys. The same as the first game. ---------- */

function guide() {
  if (!drag.on) { $('guide').replaceChildren(); return; }
  const s = drag.scale;
  const g = pullToShot({ peak: drag.peak, release: drag.y - drag.y0, across: drag.x - drag.x0, scale: s, step: step() });
  const f = clamp(drag.peak / (FULL_DRAW_PX * s), 0, 1);
  const span = Math.min(FULL_DRAW_PX * s, Math.max(66, innerHeight - drag.y0 - 12));
  const svg = $('guide');
  svg.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`);
  const N = (tag, a) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const out = [N('circle', { cx: drag.x0, cy: drag.y0, r: 22, fill: 'rgba(13,32,50,.2)', stroke: 'rgba(253,247,233,.68)', 'stroke-width': 1.8 })];
  const line = (x1, y1, x2, y2, stroke, w) => out.push(N('line', { x1, y1, x2, y2, stroke, 'stroke-width': w, 'stroke-linecap': 'round' }));
  for (let m = 1; m <= 3; m += 1) {
    const y = drag.y0 + (span * m) / 3;
    const lit = f >= m / 3 - 0.04;
    const hw = 10 + m * 4;
    line(drag.x0 - hw, y, drag.x0 + hw, y, 'rgba(9,22,38,.58)', lit ? 5.5 : 4.5);
    line(drag.x0 - hw, y, drag.x0 + hw, y, lit ? '#dcef3c' : 'rgba(253,247,233,.72)', lit ? 3 : 2.2);
  }
  const dir = ((g.cancelled ? 0 : -g.aimDeg) * Math.PI) / 180;
  const r = 52 + f * 26;
  const P = (a, q) => [drag.x0 + Math.sin(a) * q, drag.y0 - Math.cos(a) * q];
  const [ax, ay] = P(dir - 0.34, r);
  const [bx, by] = P(dir + 0.34, r);
  const [mx, my] = P(dir, r + 5);
  const [tx, ty] = P(dir, r + 12);
  for (const [stroke, w] of [['rgba(9,22,38,.52)', 6.5], ['rgba(253,247,233,.92)', 3.2]]) out.push(N('path', { d: `M${ax} ${ay}Q${mx} ${my} ${bx} ${by}`, fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round' }));
  out.push(N('circle', { cx: tx, cy: ty, r: 4.5, fill: 'rgba(9,22,38,.55)' }), N('circle', { cx: tx, cy: ty, r: 3, fill: 'rgba(253,247,233,.96)' }));
  line(drag.x0, drag.y0, drag.x, drag.y, 'rgba(9,22,38,.45)', 4);
  line(drag.x0, drag.y0, drag.x, drag.y, 'rgba(220,239,60,.82)', 2);
  svg.replaceChildren(...out);
}

function letDown() {
  if (!drag.on) return;
  drag.on = false;
  drag.id = null;
  drag.peak = 0;
  $('hit-zone').classList.remove('pulling');
  guide();
  const g = home();
  put(g.x, g.y);
}

function letGo() {
  const y = drag.y - drag.y0;
  const g = pullToShot({ peak: Math.max(drag.peak, y), release: y, across: drag.x - drag.x0, scale: drag.scale, step: step() });
  letDown();
  if (g.cancelled) return;
  const s = spot();
  launch({ start: { x: s.x, y: s.y, z: s.z }, vh: g.vh, vz: g.vz, aimDeg: camYawDegFor(s) + g.aimDeg, spin: g.spin });
}

function down(e) {
  if (mode !== 'ready' || drag.on) return;
  park.start();
  park.wake();
  $('ghost').hidden = true;
  Object.assign(drag, { on: true, id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, peak: 0, scale: zoneScale() });
  $('hit-zone').setPointerCapture?.(e.pointerId);
  $('hit-zone').classList.add('pulling');
  put(drag.x, drag.y);
  guide();
  e.preventDefault();
}
function move(e) {
  if (!drag.on || e.pointerId !== drag.id) return;
  drag.x = e.clientX;
  drag.y = e.clientY;
  drag.peak = Math.max(drag.peak, drag.y - drag.y0);
  put(drag.x, drag.y);
  guide();
  e.preventDefault();
}
function up(e) {
  if (!drag.on || e.pointerId !== drag.id) return;
  drag.x = e.clientX;
  drag.y = e.clientY;
  letGo();
  e.preventDefault();
}

const held = new Set();
function keyDown(e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'Escape' && drag.id === 'keys') { letDown(); return; }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') held.add(e.key);
  if ((e.key !== 'ArrowDown' && e.key !== ' ') || mode !== 'ready' || e.target.closest?.('button, a')) return;
  e.preventDefault();
  if (e.repeat || drag.on) return;
  park.start();
  $('ghost').hidden = true;
  const g = home();
  Object.assign(drag, { on: true, id: 'keys', x0: g.x, y0: g.y, x: g.x, y: g.y, peak: 0, scale: zoneScale() });
  $('hit-zone').classList.add('pulling');
  guide();
}
function keyUp(e) {
  held.delete(e.key);
  if ((e.key === 'ArrowDown' || e.key === ' ') && drag.on && drag.id === 'keys') letGo();
}
function keyPull(dt) {
  if (!drag.on || drag.id !== 'keys') return;
  const s = drag.scale;
  const right = (held.has('ArrowRight') ? 1 : 0) - (held.has('ArrowLeft') ? 1 : 0);
  drag.y = Math.min(drag.y0 + FULL_DRAW_PX * s, drag.y + 58 * s * dt);
  drag.x = clamp(drag.x - right * 46 * s * dt, drag.x0 - 70 * s, drag.x0 + 70 * s);
  drag.peak = Math.max(drag.peak, drag.y - drag.y0);
  put(drag.x, drag.y);
  guide();
}

/* ---------- Frame by frame ---------- */

const crossed = (a, b, t) => t !== null && a < t && b >= t;
const pan = (y) => clamp(-y / 4, -0.75, 0.75);

function sendBack() {
  const p = ballAt(flight, flightT);
  const to = spot();
  from = shotNow.start;
  flight = comingBack({ x: Math.max(p[0], 1.7), y: clamp(p[1], -2.9, 2.9), z: Math.max(p[2], 0.2) }, to);
  flightT = 0;
  $('place').textContent = '';
  setMode('back');
  if (STILL) { ready(); return; }
  park.quiet(false);
  park.farPop(pan(p[1]), 0.75);
}

function tick(dt) {
  idle += dt;
  park.around();

  if (mode === 'ready') {
    keyPull(dt);
    if (rolled < 1) rolled = Math.min(1, rolled + dt * 3.8);
    let pullFrac = 0;
    let aimDeg = 0;
    let spin = -20;
    if (drag.on) {
      const g = pullToShot({ peak: Math.max(CANCEL_DRAW_PX * drag.scale, drag.peak), release: drag.y - drag.y0, across: drag.x - drag.x0, scale: drag.scale, step: step() });
      pullFrac = clamp(drag.peak / (FULL_DRAW_PX * drag.scale), 0, 1);
      aimDeg = g.aimDeg;
      spin = g.spin;
    }
    court.renderReady({ start: spot(), pullFrac, aimDeg, spin, swing, rollIn: rolled, idleTime: idle, dt });
    return;
  }

  if (mode === 'flight') {
    clock += dt;
    if (punch > 0) { punch -= dt; court.renderFlight({ flight, t: flight.tAttack, dt, idleTime: idle, showPaddle: false }); return; }
    const was = flightT;
    flightT += dt;
    if (!fired.net && flight.result === 'net' && crossed(was, flightT, flight.tNet)) { fired.net = 1; court.triggerNetShudder(flight.netCross.y); park.netTap(pan(flight.netCross.y)); }
    if (!fired.hit && flight.result === 'putaway' && crossed(was, flightT, flight.tAttack)) {
      fired.hit = 1;
      flightT = flight.tAttack;
      punch = 0.28;
      park.putAway(pan(flight.attackCross.y));
    }
    if (!fired.land && crossed(was, flightT, flight.tBounce)) {
      fired.land = 1;
      if (flight.result === 'good') {
        flightT = flight.tBounce;
        court.triggerBounceRipple(flight.bounce.x, flight.bounce.y, true);
        park.quiet(true, 0.08);
        park.kitchenDrop(pan(flight.bounce.y));
        const { over } = record();
        wait = 0;
        setMode('landed');
        fired.over = over;
        ladder($('ladder'), points(), true);
        if (over) { court.cheer(); chime(); }
        court.renderFlight({ flight, t: flightT, dt, idleTime: idle, showPaddle: false });
        return;
      }
      park.bounce({ pan: pan(flight.bounce.y), gain: 0.72 });
    }
    if (!fired.second && crossed(was, flightT, flight.tSecondBounce)) { fired.second = 1; park.bounce({ pan: 0, gain: 0.34 }); }
    court.renderFlight({ flight, t: Math.min(flightT, flight.tEnd), dt, idleTime: idle });
    const done = flight.result === 'net' ? flight.tEvent + 0.8 : flight.result === 'putaway' ? flight.tAttack + 0.75 : flight.tEvent + 0.7;
    if (flightT >= Math.min(flight.tEnd, done) || clock > 3.6) { record(); wait = 1.35; setMode('verdict'); ladder($('ladder'), points(), true); }
    return;
  }

  // It's down, it's in the blue, and nobody's said anything yet.
  if (mode === 'landed') {
    wait += dt;
    const slow = wait < 0.5 ? 0.32 : fired.over ? 0.8 : 1;
    flightT = Math.min(flight.tEnd, flightT + dt * slow);
    court.renderFlight({ flight, t: flightT, dt, idleTime: idle, showPaddle: false });
    if (fired.over) { if (wait > 1.9) { park.quiet(false); park.nextTick(); ready({ cut: true }); } return; }
    const p = ballAt(flight, flightT);
    if (wait > 0.62 && (p[0] > KITCHEN_X + 0.25 || flightT > flight.tBounce + 0.34 || (flight.tSecondBounce !== null && flightT > flight.tSecondBounce - 0.06))) sendBack();
    return;
  }

  // They've got it back over, and you're on your way up.
  if (mode === 'back') {
    const was = flightT;
    flightT += dt;
    court.walk(from, spot(), clamp(flightT / flight.tEnd, 0, 1));
    if (!fired.feet && crossed(was, flightT, flight.tBounce)) { fired.feet = 1; park.bounce({ pan: 0, gain: 0.5 }); }
    court.renderFlight({ flight, t: Math.min(flightT, flight.tEnd), dt, idleTime: idle, showPaddle: false });
    if (flightT >= flight.tEnd) ready();
    return;
  }

  if (mode === 'verdict') {
    flightT = Math.min(flight.tEnd, flightT + dt);
    court.renderHold({ flight, t: flightT, dt, idleTime: idle });
    wait -= dt;
    if (wait <= 0) { park.nextTick(); ready({ cut: true }); }
    return;
  }

  if (mode === 'end') court.renderReady({ start: five[0].spots[0], pullFrac: 0, rollIn: 1, idleTime: idle, dt });
}

/** Two paddles tapping, and three quiet notes. */
function chime() {
  if (!park.ctx || !park.on) return;
  setTimeout(() => park.farPop(-0.1, 0.5), 260);
  setTimeout(() => park.farPop(0.1, 0.6), 380);
  [523.25, 659.25, 783.99].forEach((hz, i) => park._tone(park._out(0, 0.16), 'triangle', hz, hz, park._t() + 0.5 + i * 0.11, 0.28, 0.12));
}

let last = 0;
function loop(now) {
  requestAnimationFrame(loop);
  if (document.hidden || window.__TS_PAUSE_RAF__) { last = 0; return; }
  const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
  last = now;
  tick(dt);
}

function resize() {
  court.resize(innerWidth, innerHeight, devicePixelRatio || 1);
  if (mode === 'ready' && !drag.on) { const g = home(); put(g.x, g.y); }
}

function wire() {
  const z = $('hit-zone');
  z.addEventListener('pointerdown', down);
  z.addEventListener('pointermove', move);
  z.addEventListener('pointerup', up);
  for (const k of ['pointercancel', 'lostpointercapture']) z.addEventListener(k, (e) => { if (drag.on && e.pointerId === drag.id) letDown(); });
  document.addEventListener('pointerup', () => park.wake(), { capture: true });
  document.addEventListener('keydown', (e) => { park.wake(); if ((e.key === 'm' || e.key === 'M') && !e.metaKey && !e.ctrlKey && !e.altKey) $('sound').click(); });
  document.addEventListener('keydown', keyDown);
  document.addEventListener('keyup', keyUp);
  addEventListener('blur', () => { held.clear(); if (drag.id === 'keys') letDown(); });
  $('sound').addEventListener('click', () => { park.on = !park.on; state.soundOn = park.on; keep(); park.start(); park.setOn(park.on); syncSound(); });
  $('share').addEventListener('click', share);
  $('same-again').addEventListener('click', () => { park.start(); park.quiet(false); fun = { points: [], shots: [] }; ready({ cut: true }); });
  addEventListener('resize', resize);
  addEventListener('orientationchange', () => setTimeout(resize, 80));
  document.addEventListener('visibilitychange', () => {
    last = 0;
    if (document.hidden) { letDown(); park.pause(true); return; }
    park.pause(false);
    if (mode === 'end' && localDay() !== state.date) location.reload();
  });
  $('court').addEventListener('webglcontextlost', (e) => { e.preventDefault(); letDown(); park.pause(true); });
  $('court').addEventListener('webglcontextrestored', () => { resize(); park.pause(document.hidden); });
}

async function main() {
  syncSound();
  try { await Promise.race([document.fonts.load('40px Caprasimo'), new Promise((r) => setTimeout(r, 900))]); } catch { /* the plain letters still work */ }
  const day = utcDayNumber(state.date) - EPOCH + 3;
  const [a, b] = dailyPair(day, 10);
  const who = (head, salt) => window.OfficeNoun.forDay(11 + head + 10 * (Math.abs(day * 3 + head + salt) % 8));
  try {
    court = new Walk($('court'), { left: who(a, 1), right: who(b, 4) }, { small: Math.min(innerWidth, innerHeight) < 620, still: STILL });
  } catch (err) {
    console.warn('WebGL unavailable:', err);
    $('prompt').textContent = 'This one’s played on a 3D court, and this browser has 3D turned off.';
    return;
  }
  resize();
  document.body.dataset.drawn = '1';
  wire();
  if (dared && !finished(state)) {
    const n = dared.filter((d) => d === STEPS).length;
    $('dare').textContent = `${n ? `Somebody got to the net ${TIMES[n].toLowerCase()}` : 'Somebody never got to the net'}. Your turn.`;
    $('dare').hidden = false;
    $('hit-zone').addEventListener('pointerdown', () => { $('dare').hidden = true; }, { once: true });
  }
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('../sw.js', { scope: '../' }).catch(() => {});
  if (finished(state)) finish();
  else {
    const p = state.pending;
    ready({ cut: true });
    if (p) launch(p.shot, { again: true });
  }
  requestAnimationFrame(loop);
}

window.__third2 = { get mode() { return mode; }, get state() { return state; }, five, get step() { return step(); }, get court() { return court; }, spot, launch };
main();
