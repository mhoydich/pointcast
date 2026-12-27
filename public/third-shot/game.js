// Third shot — game state, thumb input, local persistence, wake/replay, audio, and UI.

import {
  utcDayNumber,
  dailyTen,
  dailyPair,
  camYawDegFor,
  gestureToLaunch,
  simulateShot,
  FULL_DRAW_PX,
  CANCEL_DRAW_PX,
  clamp,
} from './flight.js';
import { Court } from './court.js';
import { ParkSound } from './sound.js';

const $ = (id) => document.getElementById(id);
const STORAGE_KEY = 'third-shot/v1';
const EPOCH_DAY = utcDayNumber('2026-12-27'); // Day 0 = Coffee and Calendar
const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;

const NUM_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

/** Your own midnight, so the next ten turn up overnight and not in the middle of the afternoon. */
function localDay(now = new Date()) {
  const two = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

function loadState() {
  const today = localDay();
  let kept = null;
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (raw && typeof raw.date === 'string' && Array.isArray(raw.completed)) {
      kept = raw;
      // An interrupted set keeps its own date until all ten are done.
      const unfinished = raw.completed.length < 10 || Boolean(raw.pending);
      if (unfinished || raw.date === today) {
        return {
          date: raw.date,
          completed: raw.completed.slice(0, 10),
          pending: raw.pending || null,
          soundOn: raw.soundOn !== false,
          demoDone: Boolean(raw.demoDone),
        };
      }
    }
  } catch {
    // Private browsing or blocked storage: continue in memory.
  }
  return { date: today, completed: [], pending: null, soundOn: kept ? kept.soundOn !== false : true, demoDone: Boolean(kept?.demoDone) };
}

function saveState(st) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
  } catch {
    // Ignore storage quota errors in restricted environments.
  }
}

/** Deterministic daily pair of whole Office Nouns. Day 0 = Calendar (left) and Coffee (right). */
function castForDay(dateStr) {
  const dayOffset = utcDayNumber(dateStr) - EPOCH_DAY;
  const [hA, hB] = dailyPair(dayOffset, 10);
  // Day 0 selects Calendar (day 11, brown body + orange noggles) & Coffee (day 24, brown body + rose noggles).
  const kFor = (head, salt) => {
    if (dayOffset === 0 && head === 0) return 0; // day 11 calendar
    if (dayOffset === 0 && head === 3) return 1; // day 24 coffee
    return Math.abs(dayOffset * 3 + head + salt) % 8;
  };
  const leftHead = hA;
  const rightHead = hB;
  return {
    left: window.OfficeNoun.forDay(11 + leftHead + 10 * kFor(leftHead, 1)),
    right: window.OfficeNoun.forDay(11 + rightHead + 10 * kFor(rightHead, 4)),
  };
}

function verdictWords(flight, ballSpec) {
  switch (flight.result) {
    case 'good':
      return { word: 'That’ll do.', sub: 'In the kitchen.', good: true };
    case 'net':
      return { word: 'Net.', sub: 'A little more.', good: false };
    case 'short':
      return { word: 'Short.', sub: 'A little more.', good: false };
    case 'long':
      return { word: 'Long.', sub: 'A little less.', good: false };
    case 'putaway':
      return { word: 'Put away.', sub: 'A little less.', good: false };
    case 'wide': {
      // Determine which side of the screen the ball missed past so "left/right" always matches the display.
      const yawRad = (camYawDegFor(ballSpec) * Math.PI) / 180;
      const pt = flight.contact || {
        x: ballSpec.x + Math.cos((flight.aimDeg * Math.PI) / 180),
        y: ballSpec.y + Math.sin((flight.aimDeg * Math.PI) / 180),
      };
      const screenLeft = -(pt.x - ballSpec.x) * Math.sin(yawRad) + (pt.y - ballSpec.y) * Math.cos(yawRad);
      return { word: 'Wide.', sub: screenLeft >= 0 ? 'Aim a little right.' : 'Aim a little left.', good: false };
    }
    default:
      return { word: 'Short.', sub: 'A little more.', good: false };
  }
}

function promptForBall(_ball, index) {
  return index === 0 ? 'Pull back. Let go.' : '';
}

/** One plain-English line about how the ten went, never repeating the score number. */
function summaryLine(results, ballSpecs) {
  const n = results.length;
  const good = results.filter((r) => r.good).length;
  const net = results.filter((r) => r.result === 'net').length;
  const short = results.filter((r) => r.result === 'short').length;
  const long = results.filter((r) => r.result === 'long').length;
  const putaway = results.filter((r) => r.result === 'putaway').length;
  const wide = results.filter((r) => r.result === 'wide').length;

  if (good === n && n > 0) return 'Ten for ten. Every one died in the blue.';
  if (good === 0) {
    if (net + short >= Math.max(long, putaway, wide)) return 'Nothing got over cleanly. A little more.';
    if (putaway >= Math.max(long, wide)) return 'They jumped on everything. Keep it lower.';
    if (long >= wide) return 'Everything floated past the line. A little less.';
    return 'Too many wandered wide today.';
  }

  // Highlight a clear miss pattern first.
  const lowMiss = net + short;
  if (long >= 2 && long >= Math.max(lowMiss, putaway, wide)) {
    return `${NUM_WORDS[long]} went long. A little less.`;
  }
  if (putaway >= 2 && putaway >= Math.max(lowMiss, long, wide)) {
    return `${NUM_WORDS[putaway]} got put away. Keep it lower.`;
  }
  if (lowMiss >= 2 && lowMiss >= Math.max(long, putaway, wide)) {
    if (!short) return `${NUM_WORDS[net]} in the net. A little more.`;
    if (!net) return `${NUM_WORDS[short]} came up short. A little more.`;
    return `${NUM_WORDS[lowMiss]} never got over. A little more.`;
  }
  if (wide >= 2 && wide >= Math.max(lowMiss, long, putaway)) {
    return `${NUM_WORDS[wide]} went wide.`;
  }

  // Compare middle (balls 1-5) vs wide corner (balls 6-10).
  const mid = results.filter((r) => (ballSpecs[r.ballIndex]?.offset ?? 0) < 3.0);
  const corner = results.filter((r) => (ballSpecs[r.ballIndex]?.offset ?? 0) >= 3.0);
  const midRate = mid.length ? mid.filter((r) => r.good).length / mid.length : 0;
  const cornerRate = corner.length ? corner.filter((r) => r.good).length / corner.length : 0;
  if (corner.length >= 3 && cornerRate - midRate >= 0.2) return 'You were better from the corner.';
  if (mid.length >= 3 && midRate - cornerRate >= 0.35) return 'You were steadier from the middle.';
  if (net === 0 && short === 0) return 'Nothing in the net today.';
  if (putaway === 0) return 'They never got a clean look.';
  return 'Good feel on the soft ones.';
}

function gestureScale() {
  const zoneRect = $('hit-zone').getBoundingClientRect();
  // Keep scale constant for a given viewport size so touching slightly higher or lower
  // inside the bottom 30% hitting area always gives the exact same pull response.
  const usable = Math.max(80, zoneRect.height - 26);
  return Math.min(1, usable / FULL_DRAW_PX);
}

const state = loadState();
let balls = dailyTen(state.date);
const park = new ParkSound();
park.setOn(state.soundOn);

let court = null;
let mode = 'loading'; // ready | flight | verdict | end
let flight = null;
let flightT = 0;
let flightClock = 0;
let holdTimer = 0;
let pausePunch = 0;
let verdictTimer = 0;
let goodPausePending = false;
let goodPauseActive = 0;
let rolledIn = 1;
let swing = 0;
let idleTime = 0;
let firedNet = false;
let firedAttack = false;
let firedBounce = false;
let firedSecond = false;
let replayMode = false;
let replayCompleted = [];
let currentBallIndex = state.pending ? state.pending.ballIndex : state.completed.length;
let activeShot = null;

function activeResults() {
  return replayMode ? replayCompleted : state.completed;
}

// Thumb gesture tracking
const drag = {
  active: false,
  pointerId: null,
  startX: 0,
  startY: 0,
  curX: 0,
  curY: 0,
  peakDrawPx: 0,
  scale: 1,
};

function currentBall() {
  return balls[Math.min(currentBallIndex, balls.length - 1)];
}

function setMode(next) {
  mode = next;
  document.body.dataset.state = next;
  $('verdict').hidden = next !== 'verdict';
  $('end').hidden = next !== 'end';
  $('hit-zone').classList.toggle('dim', next !== 'ready');
}

function syncSoundButton() {
  const btn = $('sound');
  btn.setAttribute('aria-pressed', String(park.on));
  $('sound-label').textContent = park.on ? 'Sound on' : 'Sound off';
}

function renderPips(el, activeIndex = currentBallIndex, list = activeResults()) {
  el.innerHTML = '';
  for (let i = 0; i < 10; i += 1) {
    const li = document.createElement('li');
    const done = list[i];
    if (done) {
      li.className = done.good ? 'good' : 'miss';
      li.setAttribute('aria-label', `Ball ${i + 1}: ${done.good ? 'Good drop' : done.result}`);
    } else if (i === activeIndex && mode !== 'end') {
      li.className = 'now';
      li.setAttribute('aria-label', `Ball ${i + 1}: current`);
    } else {
      li.setAttribute('aria-label', `Ball ${i + 1}`);
    }
    el.appendChild(li);
  }
}

function updateTopHUD() {
  const num = Math.min(10, currentBallIndex + 1);
  $('counter').textContent = `Ball ${num} of 10`;
  renderPips($('pips'), currentBallIndex);
}

function defaultGripPos() {
  const rect = $('hit-zone').getBoundingClientRect();
  return { x: rect.left + rect.width * 0.5, y: rect.top + rect.height * 0.24 };
}

function positionGrip(x, y) {
  const g = $('grip');
  g.style.left = `${x}px`;
  g.style.top = `${y}px`;
  const ghost = $('ghost');
  ghost.style.left = `${x}px`;
  ghost.style.top = `${y}px`;
}

function clearGuide() {
  $('guide').innerHTML = '';
}

function drawGuide() {
  const svg = $('guide');
  if (!drag.active) {
    svg.innerHTML = '';
    return;
  }
  const s = drag.scale;
  const dx = drag.curX - drag.startX;
  const releaseDraw = drag.curY - drag.startY;
  const preview = gestureToLaunch({
    peakDrawPx: drag.peakDrawPx,
    releaseDrawPx: releaseDraw,
    releaseOffsetX: dx,
    scale: s,
  });

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  svg.setAttribute('viewBox', `0 0 ${vw} ${vh}`);

  const pullFrac = clamp(drag.peakDrawPx / (FULL_DRAW_PX * s), 0, 1);
  const parts = [];

  // Origin ring.
  parts.push(`<circle cx="${drag.startX}" cy="${drag.startY}" r="22" fill="rgba(13,32,50,0.20)" stroke="rgba(253,247,233,0.68)" stroke-width="1.8"/>`);

  // Three little marks showing how far the paddle has drawn back.
  const maxSpan = Math.min(FULL_DRAW_PX * s, Math.max(66, vh - drag.startY - 12));
  for (let m = 1; m <= 3; m += 1) {
    const f = m / 3;
    const my = drag.startY + maxSpan * f;
    const lit = pullFrac >= f - 0.04;
    const hw = 10 + m * 4;
    parts.push(`<line x1="${drag.startX - hw}" y1="${my}" x2="${drag.startX + hw}" y2="${my}" stroke="rgba(9,22,38,0.58)" stroke-width="${lit ? 5.5 : 4.5}" stroke-linecap="round"/>`);
    parts.push(`<line x1="${drag.startX - hw}" y1="${my}" x2="${drag.startX + hw}" y2="${my}" stroke="${lit ? '#dcef3c' : 'rgba(253,247,233,0.72)'}" stroke-width="${lit ? 3 : 2.2}" stroke-linecap="round"/>`);
  }

  // Short pale curved direction arc pointing forward (no landing spot preview).
  const dirRad = ((preview.cancelled ? 0 : -preview.aimDeg) * Math.PI) / 180;
  const rArc = 52 + pullFrac * 26;
  const spanHalf = 0.34;
  const a0 = dirRad - spanHalf;
  const a1 = dirRad + spanHalf;
  const x0 = drag.startX + Math.sin(a0) * rArc;
  const y0 = drag.startY - Math.cos(a0) * rArc;
  const x1 = drag.startX + Math.sin(a1) * rArc;
  const y1 = drag.startY - Math.cos(a1) * rArc;
  const mx = drag.startX + Math.sin(dirRad) * (rArc + 5);
  const my = drag.startY - Math.cos(dirRad) * (rArc + 5);
  const tx = drag.startX + Math.sin(dirRad) * (rArc + 12);
  const ty = drag.startY - Math.cos(dirRad) * (rArc + 12);
  parts.push(`<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="rgba(9,22,38,0.52)" stroke-width="6.5" stroke-linecap="round"/>`);
  parts.push(`<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="rgba(253,247,233,0.92)" stroke-width="3.2" stroke-linecap="round"/>`);
  parts.push(`<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="4.5" fill="rgba(9,22,38,0.55)"/>`);
  parts.push(`<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="3" fill="rgba(253,247,233,0.96)"/>`);

  // Subtle tether from origin to thumb dot.
  parts.push(`<line x1="${drag.startX}" y1="${drag.startY}" x2="${drag.curX}" y2="${drag.curY}" stroke="rgba(9,22,38,0.45)" stroke-width="4" stroke-linecap="round"/>`);
  parts.push(`<line x1="${drag.startX}" y1="${drag.startY}" x2="${drag.curX}" y2="${drag.curY}" stroke="rgba(220,239,60,0.82)" stroke-width="2" stroke-linecap="round"/>`);
  svg.innerHTML = parts.join('');
}

function hideGhost() {
  const ghost = $('ghost');
  ghost.hidden = true;
  ghost.classList.remove('run');
}

function maybeShowGhost() {
  const ghost = $('ghost');
  if (currentBallIndex === 0 && !state.demoDone && !STILL && mode === 'ready') {
    ghost.hidden = false;
    ghost.classList.remove('run');
    void ghost.offsetWidth;
    ghost.classList.add('run');
  } else {
    hideGhost();
  }
}

function setupReadyBall({ roll = true } = {}) {
  if (currentBallIndex >= 10) {
    showEnd();
    return;
  }
  const ball = currentBall();
  flight = null;
  flightT = 0;
  flightClock = 0;
  pausePunch = 0;
  goodPauseActive = 0;
  goodPausePending = false;
  swing = 0;
  rolledIn = roll && !STILL ? 0 : 1;
  drag.active = false;
  drag.pointerId = null;
  drag.peakDrawPx = 0;
  $('hit-zone').classList.remove('pulling');
  clearGuide();

  court.setLight(currentBallIndex / 9 * 0.85);
  court.frameBall(ball);
  const gp = defaultGripPos();
  positionGrip(gp.x, gp.y);

  $('prompt').textContent = promptForBall(ball, currentBallIndex);
  $('goal').hidden = currentBallIndex !== 0;
  updateTopHUD();
  setMode('ready');
  maybeShowGhost();
}

function launchFlight(shotSpec, { commit = true } = {}) {
  activeShot = shotSpec;
  flight = simulateShot(shotSpec);

  if (commit && !replayMode) {
    // Commit gesture + computed result locally BEFORE playing the flight.
    state.pending = {
      ballIndex: currentBallIndex,
      shot: shotSpec,
      result: flight.result,
      reason: flight.reason,
      good: flight.result === 'good',
    };
    state.demoDone = true;
    saveState(state);
  }

  hideGhost();
  clearGuide();
  $('hit-zone').classList.remove('pulling');
  flightT = 0;
  flightClock = 0;
  holdTimer = 0;
  pausePunch = 0;
  goodPausePending = flight.result === 'good';
  goodPauseActive = 0;
  firedNet = false;
  firedAttack = false;
  firedBounce = false;
  firedSecond = false;
  swing = 1;

  const ball = currentBall();
  court.frameBall(ball);
  setMode('flight');
  park.quiet(false);

  const pan = clamp(-shotSpec.start.y / 6, -0.5, 0.5);
  const power = clamp((shotSpec.vz - 2) / 5, 0, 1);
  park.dropContact({ power, spin: shotSpec.spin, pan });
}

function finishFlightToVerdict() {
  const ball = currentBall();
  const words = verdictWords(flight, ball);
  const results = activeResults();

  // Save completed ball once (never double-count on wake/replay, never mutate today's saved set during Same ten again).
  if (results.length === currentBallIndex) {
    results.push({
      ballIndex: currentBallIndex,
      result: flight.result,
      reason: flight.reason,
      good: flight.result === 'good',
      shot: activeShot,
    });
  }
  if (!replayMode) {
    state.pending = null;
    saveState(state);
  }

  const v = $('verdict');
  v.classList.toggle('good', words.good);
  const wEl = $('verdict-word');
  wEl.textContent = words.word;
  wEl.classList.remove('pop');
  void wEl.offsetWidth;
  wEl.classList.add('pop');
  $('verdict-sub').textContent = words.sub;
  updateTopHUD();
  setMode('verdict');
  verdictTimer = words.good ? 1.05 : flight.result === 'putaway' ? 1.15 : 0.95;
}

function advanceAfterVerdict() {
  currentBallIndex = activeResults().length;
  park.quiet(false);
  if (currentBallIndex >= 10) {
    showEnd();
    return;
  }
  park.nextTick();
  setupReadyBall({ roll: true });
}

function startSameTenAgain() {
  park.start();
  park.quiet(false);
  replayMode = true;
  replayCompleted = [];
  currentBallIndex = 0;
  setupReadyBall({ roll: false });
}

function showEnd() {
  mode = 'end';
  document.body.dataset.state = 'end';
  $('prompt').textContent = '';
  $('goal').hidden = true;
  hideGhost();
  clearGuide();
  const results = activeResults();
  const goodCount = results.filter((r) => r.good).length;
  $('end-score').textContent = `${goodCount} of 10`;
  $('end-drops').textContent = summaryLine(results, balls);
  $('copied').textContent = '';
  // A second go is for fun, and it says so. What you send is always the day's first ten.
  const first = state.completed.filter((r) => r.good).length;
  $('kicker').textContent = replayMode ? 'Same ten again' : 'Today’s ten';
  $('share').hidden = replayMode;
  $('tomorrow').textContent = replayMode ? `That one was for fun. Today’s still ${first} of 10. Ten more tomorrow.` : 'Ten more tomorrow.';
  renderPips($('pips-end'), -1, results);
  setMode('end');
  court.setLight(1);
  court.frameBall(balls[0]);
  court.renderReady({ start: balls[0], pullFrac: 0, rollIn: 1, idleTime });
}

function shareText() {
  // Share always reports today's official saved result, never a fun replay.
  const goodCount = state.completed.filter((r) => r.good).length;
  const marks = state.completed.map((r) => (r.good ? '🟡' : '⚪')).join('');
  const day = new Date(`${state.date}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  return `Third shot, ${day}\n${goodCount} of 10\n${marks}\nhttps://pointcast.xyz/third-shot/`;
}

async function onShare() {
  park.start();
  const text = shareText();
  if (navigator.share && matchMedia('(pointer: coarse)').matches) {
    try {
      await navigator.share({ text });
      return;
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    $('copied').textContent = 'Copied.';
  } catch {
    $('copied').textContent = text.replace(/\n/g, ' · ');
  }
}

/* ---------- Pointer gestures (bottom 30% hitting area) ---------- */

function cancelDrag() {
  if (!drag.active) return;
  drag.active = false;
  drag.pointerId = null;
  drag.peakDrawPx = 0;
  $('hit-zone').classList.remove('pulling');
  clearGuide();
  const gp = defaultGripPos();
  positionGrip(gp.x, gp.y);
}

function onPointerDown(e) {
  if (mode !== 'ready' || drag.active) return;
  park.start();
  park.wake();
  hideGhost();
  drag.active = true;
  drag.pointerId = e.pointerId;
  drag.startX = e.clientX;
  drag.startY = e.clientY;
  drag.curX = e.clientX;
  drag.curY = e.clientY;
  drag.peakDrawPx = 0;
  drag.scale = gestureScale();
  $('hit-zone').setPointerCapture?.(e.pointerId);
  $('hit-zone').classList.add('pulling');
  positionGrip(drag.curX, drag.curY);
  drawGuide();
  e.preventDefault();
}

function onPointerMove(e) {
  if (!drag.active || e.pointerId !== drag.pointerId) return;
  drag.curX = e.clientX;
  drag.curY = e.clientY;
  const pullY = drag.curY - drag.startY;
  if (pullY > drag.peakDrawPx) drag.peakDrawPx = pullY;
  positionGrip(drag.curX, drag.curY);
  drawGuide();
  e.preventDefault();
}

function onPointerUp(e) {
  if (!drag.active || e.pointerId !== drag.pointerId) return;
  drag.curX = e.clientX;
  drag.curY = e.clientY;
  letGo();
  e.preventDefault();
}

function letGo() {
  const pullY = drag.curY - drag.startY;
  if (pullY > drag.peakDrawPx) drag.peakDrawPx = pullY;

  const launch = gestureToLaunch({
    peakDrawPx: drag.peakDrawPx,
    releaseDrawPx: pullY,
    releaseOffsetX: drag.curX - drag.startX,
    scale: drag.scale,
  });

  const cancelled = launch.cancelled;
  drag.active = false;
  drag.pointerId = null;
  drag.peakDrawPx = 0;
  $('hit-zone').classList.remove('pulling');
  clearGuide();
  const gp = defaultGripPos();
  positionGrip(gp.x, gp.y);

  if (cancelled) return;

  // Add camera's horizontal turn so pulling straight back follows what's on screen.
  const ball = currentBall();
  const trueAimDeg = camYawDegFor(ball) + launch.aimDeg;
  launchFlight({
    start: { x: ball.x, y: ball.y, z: ball.z },
    vh: launch.vh,
    vz: launch.vz,
    aimDeg: trueAimDeg,
    spin: launch.spin,
  });
}

/* ---------- From the keyboard: hold the down arrow, aim with left and right, let go ---------- */

const held = new Set();

function keyDown(e) {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'Escape' && drag.pointerId === 'keys') {
    cancelDrag();
    return;
  }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') held.add(e.key);
  if ((e.key !== 'ArrowDown' && e.key !== ' ') || mode !== 'ready' || e.target.closest?.('button, a')) return;
  e.preventDefault();
  if (e.repeat || drag.active) return;
  park.start();
  hideGhost();
  const from = defaultGripPos();
  Object.assign(drag, { active: true, pointerId: 'keys', startX: from.x, startY: from.y, curX: from.x, curY: from.y, peakDrawPx: 0, scale: gestureScale() });
  $('hit-zone').classList.add('pulling');
  drawGuide();
}

function keyUp(e) {
  held.delete(e.key);
  if ((e.key === 'ArrowDown' || e.key === ' ') && drag.active && drag.pointerId === 'keys') letGo();
}

function keyPull(dt) {
  if (!drag.active || drag.pointerId !== 'keys') return;
  const s = drag.scale;
  const right = (held.has('ArrowRight') ? 1 : 0) - (held.has('ArrowLeft') ? 1 : 0);
  drag.curY = Math.min(drag.startY + FULL_DRAW_PX * s, drag.curY + 58 * s * dt);
  drag.curX = clamp(drag.curX - right * 46 * s * dt, drag.startX - 70 * s, drag.startX + 70 * s);
  drag.peakDrawPx = Math.max(drag.peakDrawPx, drag.curY - drag.startY);
  positionGrip(drag.curX, drag.curY);
  drawGuide();
}

function onPointerCancel(e) {
  if (!drag.active || e.pointerId !== drag.pointerId) return;
  cancelDrag();
}

/* ---------- Animation loop (rendering independent of fixed physics step) ---------- */

let lastNow = 0;
let rafId = 0;
const crossed = (a, b, at) => at !== null && a < at && b >= at;

function step(dt) {
  idleTime += dt;
  park.around();

  if (mode === 'ready') {
    keyPull(dt);
    if (rolledIn < 1) rolledIn = Math.min(1, rolledIn + dt * 3.8);
    if (swing > 0) swing = Math.max(0, swing - dt * 6);
    let pullFrac = 0;
    let aimDeg = 0;
    let spin = -20;
    if (drag.active) {
      const pullY = drag.curY - drag.startY;
      const g = gestureToLaunch({
        peakDrawPx: Math.max(CANCEL_DRAW_PX * drag.scale, drag.peakDrawPx),
        releaseDrawPx: pullY,
        releaseOffsetX: drag.curX - drag.startX,
        scale: drag.scale,
      });
      pullFrac = clamp(drag.peakDrawPx / (FULL_DRAW_PX * drag.scale), 0, 1);
      aimDeg = g.aimDeg;
      spin = g.spin;
    }
    court.renderReady({ start: currentBall(), pullFrac, aimDeg, spin, swing, rollIn: rolledIn, idleTime });
    return;
  }

  if (mode === 'flight' && flight) {
    flightClock += dt;

    // Brief visible beat on the opponent's punch contact over the kitchen.
    if (pausePunch > 0) {
      pausePunch = Math.max(0, pausePunch - dt);
      court.renderFlight({ flight, t: flight.tAttack, dt, idleTime, showPaddle: false });
      return;
    }

    // Half a second of quiet uninterrupted court right after a good first bounce.
    if (goodPauseActive > 0) {
      goodPauseActive -= dt;
      flightT = Math.min(flight.tEnd, flightT + dt * 0.45);
      court.renderFlight({ flight, t: flightT, dt, idleTime, showPaddle: false });
      if (goodPauseActive <= 0) {
        finishFlightToVerdict();
      }
      return;
    }

    const prevT = flightT;
    flightT += dt;

    const panAt = (yM) => clamp(-yM / 4, -0.75, 0.75);

    if (!firedNet && flight.result === 'net' && crossed(prevT, flightT, flight.tNet)) {
      firedNet = true;
      court.triggerNetShudder(flight.netCross.y);
      park.netTap(panAt(flight.netCross.y));
    }

    if (!firedAttack && flight.result === 'putaway' && crossed(prevT, flightT, flight.tAttack)) {
      firedAttack = true;
      flightT = flight.tAttack;
      pausePunch = 0.28; // leave contact visibly legible
      park.putAway(panAt(flight.attackCross.y));
      court.renderFlight({ flight, t: flight.tAttack, dt, idleTime, showPaddle: false });
      return;
    }

    if (!firedBounce && flight.tBounce !== null && crossed(prevT, flightT, flight.tBounce)) {
      firedBounce = true;
      if (flight.result === 'good') {
        court.triggerBounceRipple(flight.bounce.x, flight.bounce.y, true);
        park.quiet(true, 0.08);
        park.kitchenDrop(panAt(flight.bounce.y));
        if (goodPausePending) {
          goodPausePending = false;
          goodPauseActive = 0.56; // uninterrupted quiet court on first good bounce
          flightT = flight.tBounce;
          court.renderFlight({ flight, t: flightT, dt, idleTime, showPaddle: false });
          return;
        }
      } else {
        park.bounce({ pan: panAt(flight.bounce?.y || 0), gain: 0.72 });
      }
    }

    if (!firedSecond && flight.tSecondBounce !== null && crossed(prevT, flightT, flight.tSecondBounce)) {
      firedSecond = true;
      park.bounce({ pan: panAt(flight.bounce?.y || 0), gain: 0.34 });
    }

    court.renderFlight({ flight, t: Math.min(flightT, flight.tEnd), dt, idleTime });

    const doneAfter =
      flight.result === 'net' ? flight.tEvent + 0.95
        : flight.result === 'putaway' ? flight.tAttack + 0.85
          : flight.result === 'good' ? flight.tBounce + 0.6
            : flight.tEvent + 0.78;

    if (flightT >= Math.min(flight.tEnd, doneAfter) || flightClock > 3.6) {
      finishFlightToVerdict();
    }
    return;
  }

  if (mode === 'verdict' && flight) {
    flightT = Math.min(flight.tEnd, flightT + dt);
    court.renderHold({ flight, t: flightT, dt, idleTime });
    verdictTimer -= dt;
    if (verdictTimer <= 0) advanceAfterVerdict();
    return;
  }

  if (mode === 'end') {
    court.renderReady({ start: balls[0], pullFrac: 0, rollIn: 1, idleTime });
  }
}

function frame(now) {
  rafId = requestAnimationFrame(frame);
  if (document.hidden || window.__TS_PAUSE_RAF__) {
    lastNow = 0;
    return;
  }
  const dt = lastNow ? Math.min(0.1, (now - lastNow) / 1000) : 1 / 60;
  lastNow = now;
  step(dt);
}

function onResize() {
  if (!court) return;
  court.resize(window.innerWidth, window.innerHeight, window.devicePixelRatio || 1);
  const ball = currentBall();
  court.frameBall(ball);
  if (mode === 'ready' && !drag.active) {
    const gp = defaultGripPos();
    positionGrip(gp.x, gp.y);
  }
}

function wireEvents() {
  const hz = $('hit-zone');
  hz.addEventListener('pointerdown', onPointerDown);
  hz.addEventListener('pointermove', onPointerMove);
  hz.addEventListener('pointerup', onPointerUp);
  hz.addEventListener('pointercancel', onPointerCancel);
  hz.addEventListener('lostpointercapture', onPointerCancel);

  document.addEventListener('pointerup', () => park.wake(), { capture: true });
  document.addEventListener('keydown', (e) => {
    park.wake();
    if ((e.key === 'm' || e.key === 'M') && !e.metaKey && !e.ctrlKey && !e.altKey) {
      $('sound').click();
    }
  });

  document.addEventListener('keydown', keyDown);
  document.addEventListener('keyup', keyUp);
  window.addEventListener('blur', () => { held.clear(); if (drag.pointerId === 'keys') cancelDrag(); });

  $('sound').addEventListener('click', () => {
    park.on = !park.on;
    state.soundOn = park.on;
    saveState(state);
    park.start();
    park.setOn(park.on);
    syncSoundButton();
  });

  $('share').addEventListener('click', onShare);
  $('same-again').addEventListener('click', startSameTenAgain);

  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', () => setTimeout(onResize, 80));

  document.addEventListener('visibilitychange', () => {
    lastNow = 0;
    if (document.hidden) {
      // Interrupted gesture costs nothing; committed flight stays safely in localStorage.
      cancelDrag();
      park.pause(true);
    } else {
      park.pause(false);
      if (state.pending && mode !== 'flight') {
        currentBallIndex = state.pending.ballIndex;
        updateTopHUD();
        launchFlight(state.pending.shot, { commit: false });
      } else if ((mode === 'ready' || mode === 'end') && state.completed.length >= 10 && localDay() !== state.date) {
        location.reload();
      }
    }
  });

  $('court').addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    cancelDrag();
    park.pause(true);
  });
  $('court').addEventListener('webglcontextrestored', () => {
    onResize();
    park.pause(document.hidden);
  });
}

function registerSW() {
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
  }
}

async function main() {
  syncSoundButton();
  try {
    await Promise.race([document.fonts.load('40px Caprasimo'), new Promise((r) => setTimeout(r, 900))]);
  } catch {
    // Fallback font still works cleanly.
  }

  const cast = castForDay(state.date);
  try {
    court = new Court($('court'), cast, { small: Math.min(window.innerWidth, window.innerHeight) < 620, still: STILL });
  } catch (err) {
    console.warn('WebGL unavailable:', err);
    $('prompt').textContent = 'This one’s played on a 3D court, and this browser has 3D turned off.';
    return;
  }

  onResize();
  document.body.dataset.drawn = '1';
  wireEvents();
  registerSW();

  // Resume logic:
  // 1) If interrupted mid-flight (saved pending flight), replay it once and reveal its saved result.
  // 2) If all 10 balls completed for today, show end card with court behind.
  // 3) Otherwise start cleanly on the next unplayed ball.
  if (state.pending) {
    currentBallIndex = state.pending.ballIndex;
    updateTopHUD();
    launchFlight(state.pending.shot, { commit: false });
  } else if (state.completed.length >= 10) {
    currentBallIndex = 10;
    showEnd();
  } else {
    currentBallIndex = state.completed.length;
    setupReadyBall({ roll: false });
    court.renderReady({ start: currentBall(), pullFrac: 0, rollIn: 1, idleTime: 0 });
  }

  rafId = requestAnimationFrame(frame);
  window.__READY__ = true;

  // Test/verification inspection handle (does not affect real play).
  window.__TS__ = {
    get state() { return state; },
    get mode() { return mode; },
    get replayMode() { return replayMode; },
    get replayCompleted() { return replayCompleted; },
    get ballIndex() { return currentBallIndex; },
    get balls() { return balls; },
    get ball() { return currentBall(); },
    get flight() { return flight; },
    get flightT() { return flightT; },
    get cast() { return { left: cast.left.name, right: cast.right.name }; },
    get court() { return court; },
    step,
    cancelDrag,
    shareText,
    summaryLine,
    verdictWords,
  };
}

main();
