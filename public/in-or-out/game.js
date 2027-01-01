// In or out? — the game itself: ten balls, one button.

import { Court } from './court.js';
import { makeSet, localDay, eyesFor, hashSeed, rng } from './balls.js';
import * as W from './words.js';
import { Park } from './sound.js';
import { Ear } from './ear.js';

const $ = (id) => document.getElementById(id);
const q = new URLSearchParams(location.search);
const today = localDay();
const asked = (q.get('ten') || '').toLowerCase();
const isDay = /^\d{4}-\d\d-\d\d$/.test(asked) && asked <= today;
const isCode = /^[a-z][a-z0-9]{3,7}$/.test(asked);
const gotRaw = q.get('got');
const theirs = (isDay || isCode) && /^(10|\d)$/.test(gotRaw || '') ? Number(gotRaw) : null;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

const KEY = 'in-or-out/v1';
const newId = () => `${Math.random().toString(36).slice(2)}abcdefgh`.slice(0, 10);
const saved = (() => {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || '{}');
    return { id: s.id || newId(), days: s.days || {}, played: s.played || 0 };
  } catch {
    return { id: newId(), days: {}, played: 0 };
  }
})();
function save() {
  try {
    const keep = Object.keys(saved.days).sort().slice(-60);
    saved.days = Object.fromEntries(keep.map((k) => [k, saved.days[k]]));
    localStorage.setItem(KEY, JSON.stringify(saved));
  } catch { /* private window: nothing to keep it in, and that's fine */ }
}

let seed = isDay || isCode ? asked : today;
const daily = () => /^\d{4}-/.test(seed);

/** Seven of the ten Office Nouns turn out each evening. */
function castFor(text) {
  const r = rng(hashSeed(`cast/${text}`));
  const heads = [...Array(10).keys()];
  for (let i = 9; i > 0; i -= 1) {
    const j = Math.floor(r() * (i + 1));
    [heads[i], heads[j]] = [heads[j], heads[i]];
  }
  const noun = (h) => window.OfficeNoun.forDay(11 + h + 10 * Math.floor(r() * 9));
  return { them: [noun(heads[0]), noun(heads[1])], partner: noun(heads[2]), bench: heads.slice(3, 6).map(noun) };
}

const cast = castFor(seed);
const names = { them: cast.them.map(W.nameOf), partner: W.nameOf(cast.partner) };
const park = new Park();
const ear = new Ear();
let balls = makeSet(seed, isCode ? { hardFrom: 0.4 } : {});
let calls = [];
let i = 0;
let ball = null;
let mode = 'loading';
let clock = 0;
let t = 0;
let hold = 0;
let told = null;
let robbedSoFar = 0;
let say = rng(hashSeed(`say/${seed}`));
let court = null;
let endResult = null;

// The ball on the first screen. It's good, by three tenths of an inch.
const demo = makeSet('hero-44', { teach: true })[9];

function show(name) {
  document.body.dataset.state = name;
  document.body.classList.remove('scrolled');
  $('start').hidden = name !== 'start';
  $('live').hidden = name !== 'live';
  $('said').hidden = name !== 'said';
  $('stare').hidden = name !== 'stare';
  $('end').hidden = name !== 'end';
}

function drawPips(el) {
  el.innerHTML = '';
  balls.forEach((b, k) => {
    const li = document.createElement('li');
    const c = calls[k];
    if (c === undefined) {
      const now = k === i && mode !== 'end';
      if (now) {
        li.className = 'now';
        li.setAttribute('aria-current', 'step');
      }
      li.setAttribute('aria-label', `Ball ${k + 1}${now ? ', this one' : ''}`);
    } else {
      const kind = c === b.out ? 'right' : b.out ? 'gave' : 'robbed';
      li.className = kind;
      li.setAttribute('aria-label', `Ball ${k + 1}: ${kind === 'right' ? 'right' : kind === 'gave' ? 'out, and you let it go' : 'in, and you called it out'}`);
    }
    el.appendChild(li);
  });
}

const nice = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

function startScreen() {
  mode = 'start';
  clock = 0;
  const done = saved.days[seed];
  const lead = $('lead');
  const under = $('under');
  const play = $('play');
  if (isCode) {
    lead.textContent = `Somebody sent you these ten. ${theirs === null ? '' : `They got ${theirs}. `}If one’s out, tap Out. If you do nothing, it’s in.`;
    play.textContent = 'Play these ten';
    under.textContent = 'There’s a new ten every day, too.';
  } else if (isDay && seed !== today) {
    lead.textContent = `These are the ten from ${nice(seed)}. ${theirs === null ? '' : `Whoever sent them got ${theirs}. `}If one’s out, tap Out. If you do nothing, it’s in.`;
    play.textContent = 'Play these ten';
    under.textContent = 'There’s a new ten every day.';
  } else if (done) {
    lead.textContent = `You got ${done.right} of today’s ten. There’s a new ten at midnight, and more to practice on now.`;
    play.textContent = 'Ten more';
    under.textContent = '';
  } else if (theirs !== null) {
    lead.textContent = `Whoever sent you this got ${theirs} of today’s ten. If one’s out, tap Out. If you do nothing, it’s in.`;
  }
  show('start');
}

function newCode() {
  const L = 'abcdefghjkmnpqrstuvwxyz';
  const A = `${L}23456789`;
  let s = L[Math.floor(Math.random() * L.length)];
  for (let k = 0; k < 4; k += 1) s += A[Math.floor(Math.random() * A.length)];
  return s;
}

function begin(fresh) {
  if (fresh) {
    seed = newCode();
    balls = makeSet(seed, { hardFrom: 0.4 });
    say = rng(hashSeed(`say/${seed}`));
  }
  calls = [];
  i = 0;
  robbedSoFar = 0;
  endResult = null;
  $('crowd').hidden = true;
  ear.rest(false);
  count(fresh ? 'again' : 'start');
  nextBall();
}

function nextBall() {
  $('mark').innerHTML = '';
  if (i >= balls.length) {
    finish();
    return;
  }
  ball = balls[i];
  court.setLight(i / (balls.length - 1));
  court.prepare(ball);
  ball.hitterIndex = court.hitterIndex;
  told = null;
  mode = 'live';
  t = -ball.pre;
  hold = ball.kind === 'serve' ? 2.1 : i === 0 ? 0.7 : 0.3;
  $('note').textContent = ball.kind === 'serve'
    ? 'This one’s a serve. On a serve, the kitchen line is out.'
    : i > 0 ? '' : saved.played ? `${names.them[0]} and ${names.them[1]} are across the net.` : 'It’s coming at your lines. Watch where it lands.';
  $('hint').textContent = ear.on ? 'Shout it, or tap it. Do nothing and it’s in.' : 'Not sure? Do nothing, and it’s in.';
  $('hint').style.visibility = i < 3 ? 'visible' : 'hidden';
  $('live').classList.remove('over');
  $('out').classList.remove('down', 'landed');
  $('which').textContent = `Ball ${i + 1} of ${balls.length}.`;
  drawPips($('pips'));
  show('live');
  hand($('out'));
}

function callOut() {
  if (lost || mode !== 'live' || calls[i] !== undefined) return;
  if (t < ball.path.tBounce) {
    $('note').textContent = 'Not yet. It has to land first.';
    return;
  }
  calls[i] = true;
  park.call();
  navigator.vibrate?.(14);
  $('out').classList.add('down');
  $('note').textContent = 'You called it out.';
  mode = 'after';
  clock = 0;
}

function toReplay() {
  if (calls[i] === undefined) calls[i] = false;
  mode = 'replay';
  clock = 0;
  court.startReplay(ball);
  $('said').classList.remove('told');
  $('next').disabled = true;
  $('word').textContent = '';
  $('word').classList.remove('pop');
  $('head').textContent = '';
  $('measure').textContent = '';
  $('next').textContent = i === balls.length - 1 ? 'How’d you do?' : 'Next ball';
  $('mark').innerHTML = '';
  show('said');
  park.rush(1.0);
}

function tell() {
  told = W.verdict(ball, calls[i], names, say);
  if (told.kind === 'robbed') robbedSoFar += 1;
  $('word').textContent = told.word;
  $('word').classList.add('pop');
  $('head').textContent = told.head;
  $('measure').textContent = told.kind === 'gave' && say() < 0.6 ? `${told.measure} ${W.partnerLine(names, say)}` : told.measure;
  $('said').classList.add('told');
  $('next').disabled = false;
  hand($('next'));
  park.slowBounce(ball.out);
  if (told.kind === 'robbed') navigator.vibrate?.([26, 60, 26]);
  drawPips($('pips'));
}

function drawMark() {
  const svg = $('mark');
  svg.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`);
  const [cx, cy] = ball.contact;
  let ex = cx;
  let ey = cy;
  if (ball.line === 'left') ex = -10;
  else if (ball.line === 'right') ex = 10;
  else if (ball.line === 'baseline') ey = -22;
  else ey = -7;
  const a = court.project(cx, cy);
  const b = court.project(ex, ey);
  const far = Math.hypot(a[0] - b[0], a[1] - b[1]);
  const mx = Math.max(56, Math.min(innerWidth - 56, (a[0] + b[0]) / 2));
  const lab = ball.kind === 'serve' && ball.out ? '' : `${Math.abs(ball.d) < 1 ? Math.abs(ball.d).toFixed(2) : Math.abs(ball.d).toFixed(1)} in`;
  const inPlay = !ball.out && ball.d > 2 && ball.kind !== 'serve';
  // Under the mark, unless the big word is already there. Then over it.
  const under = Math.max(a[1], b[1]) + (far < 40 ? 30 : 28);
  const ly = under + 7 > $('said').offsetTop + $('word').offsetTop ? Math.min(a[1], b[1]) - 18 : under;
  svg.innerHTML = `${inPlay || (ball.kind === 'serve' && ball.out) ? '' : ['under', 'over'].map((c) => `<path class="${c}" d="M${b[0]} ${b[1]}L${a[0]} ${a[1]}M${b[0]} ${b[1] - 9}L${b[0]} ${b[1] + 9}"/>`).join('')}
    <ellipse cx="${a[0]}" cy="${a[1]}" rx="6" ry="3.4"/>
    ${lab && !inPlay ? `<text x="${mx}" y="${ly}" text-anchor="middle">${lab}</text>` : ''}`;
}

function onward() {
  if (mode !== 'replay' || !told) return;
  $('mark').innerHTML = '';
  park.tick();
  // The look they give you is funny the first time. After that it's only the third one that gets it.
  const looks = told.kind === 'robbed' && (robbedSoFar === 1 || robbedSoFar === 3);
  i += 1;
  if (looks) {
    mode = 'stare';
    clock = 0;
    $('stare').textContent = W.stareLine(names, ball, robbedSoFar - 1, say);
    show('stare');
    park.quiet(true);
    return;
  }
  nextBall();
}

function finish() {
  $('mark').innerHTML = '';
  mode = 'end';
  clock = 0;
  const res = W.tally(balls, calls);
  endResult = res;
  const eyes = eyesFor(res.right);
  const wasDaily = daily();
  if (wasDaily && !saved.days[seed]) {
    saved.days[seed] = { right: res.right, calls: calls.map((c) => (c ? 1 : 0)).join('') };
    post(seed, saved.days[seed].calls);
  }
  saved.played += 1;
  save();
  $('score').textContent = `${res.right} of ${res.total}`;
  $('eyes').textContent = `${eyes} eyes`;
  $('endhead').textContent = W.endHead(res);
  $('insight').innerHTML = W.insight(res);
  $('insight').hidden = !$('insight').innerHTML;
  $('sent').textContent = theirs !== null && seed === (isDay || isCode ? asked : today) ? (res.right > theirs ? `They got ${theirs}. You win.` : res.right === theirs ? `They got ${theirs} too. You’ll have to play a third game.` : `They got ${theirs}. They’re going to mention it.`) : '';
  drawPips($('pips2'));
  $('tomorrow').hidden = !(wasDaily && seed === today);
  ear.rest(true);
  court.setLight(1);
  court.goodGame();
  show('end');
  hand($('end'));
  $('end').scrollTop = 0;
  park.quiet(false);
  count('finish');
  if (wasDaily) crowd(seed);
}

async function send() {
  const url = `https://pointcast.xyz/in-or-out/?ten=${seed}&got=${endResult.right}`;
  const text = `${W.shareText(endResult, balls, calls, eyesFor(endResult.right), daily() && seed === today, ear.on)}\n${url}`;
  count('send');
  if (navigator.share && matchMedia('(pointer: coarse)').matches) {
    try {
      await navigator.share({ text });
      return;
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    $('sent').textContent = 'Copied. Paste it to your partner.';
  } catch {
    $('sent').textContent = url;
  }
}

// How everybody did. Only the calls go up, with a random number that means nothing to anyone.
const API = '/api/line-calls';
const quiet = navigator.webdriver || q.has('test'); // robots and rehearsals don't count
function count(what) {
  if (quiet) return;
  try {
    navigator.sendBeacon?.(API, new Blob([JSON.stringify({ e: what })], { type: 'application/json' }));
  } catch { /* fine */ }
}
function post(ten, bits) {
  if (quiet) return;
  fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ten, calls: bits, id: saved.id }), keepalive: true })
    .then((r) => (r.ok ? r.json() : null)).then((d) => d && crowdLine(d, ten)).catch(() => {});
}
function crowd(ten) {
  fetch(`${API}?ten=${ten}`).then((r) => (r.ok ? r.json() : null)).then((d) => d && crowdLine(d, ten)).catch(() => {});
}
function crowdLine(d, ten) {
  if (ten !== seed || !d.n || d.n < 5 || mode !== 'end') return; // a slow answer about another ten
  let worst = -1;
  let worstShare = 0;
  let avg = 0;
  balls.forEach((b, k) => {
    const out = (d.out?.[k] || 0) / d.n;
    const wrong = b.out ? 1 - out : out;
    avg += 1 - wrong;
    if (wrong > worstShare) {
      worstShare = wrong;
      worst = k;
    }
  });
  const el = $('crowd');
  el.textContent = `${d.n} people have called ${seed === today ? 'today’s' : 'this'} ten. The average is ${avg.toFixed(1)}.${worst >= 0 && worstShare >= 0.3 ? ` Ball ${worst + 1} fooled ${Math.round(worstShare * 100)}% of them.` : ''}`;
  el.hidden = false;
}

/* ---------- time ---------- */

let last = 0;
let slowFrames = 0;
let seen = 0;
let lost = false; // the phone took the picture away
function frame(now) {
  requestAnimationFrame(frame);
  if (window.__HOLD__) return; // for making films: something else moves the clock
  if (document.hidden || lost) {
    last = 0;
    return;
  }
  const dt = last ? Math.min(0.12, (now - last) / 1000) : 1 / 60;
  // A phone that can't keep up gets fewer pixels, not fewer frames.
  if (last && mode === 'live') {
    seen += 1;
    if (now - last > 22) slowFrames += 1;
    if (seen >= 60) {
      if (slowFrames > 24 && court.maxDpr > 1) {
        court.maxDpr = Math.max(1, Math.min(court.maxDpr, devicePixelRatio) - 0.35);
        size();
      }
      seen = 0;
      slowFrames = 0;
    }
  }
  last = now;
  step(dt);
}

const crossed = (a, b, at) => a < at && b >= at;
const panOf = (p) => Math.max(-0.8, Math.min(0.8, ((p[0] - (ball?.eye?.[0] || 0)) / 14)));

function step(dt) {
  clock += dt;
  if (!(ear.on && mode === 'live')) park.around(court.u > 0.7 ? (court.u - 0.7) / 0.3 : 0);
  if (mode === 'start') {
    court.hold(demo, 0.1 + (still ? 0 : 0.014 * Math.sin(clock * 1.7)), clock * 0.05);
  } else if (mode === 'drop') {
    const u = Math.min(1, clock / 0.42);
    court.hold(demo, 0.1 * (1 - u * u), 0.05 + clock * 0.05);
    if (u >= 1 && !told) {
      told = true;
      $('word').textContent = 'In.';
      $('word').classList.add('pop');
      $('head').textContent = 'If it touches the line, it’s in.';
      $('measure').textContent = '';
      $('next').style.visibility = 'hidden';
      $('said').classList.add('told');
      show('said');
      park.slowBounce(false);
    }
    if (clock > 2.1) {
      $('next').style.visibility = '';
      begin(false);
    }
  } else if (mode === 'live' || mode === 'after') {
    if (hold > 0) {
      hold -= dt;
      court.eyes(ball, t);
      if (hold <= 0 && ball.kind !== 'serve') park.pop({ hard: ball.kind === 'dink' || ball.kind === 'lob' ? 0.15 : 0.6, pan: 0.2, far: 0 });
      return;
    }
    const was = t;
    t += dt;
    const tb = ball.path.tBounce;
    if (crossed(was, t, 0)) park.pop({ hard: ball.kind === 'dink' ? 0.1 : ball.kind === 'lob' ? 0.2 : ball.kind === 'serve' ? 0.55 : 0.95, pan: panOf(ball.hit), far: 1 });
    if (ball.kind === 'serve' && crossed(was, t, -ball.pre * 0.5)) park.bounce({ pan: panOf(ball.hit), gain: 0.3 });
    const touched = crossed(was, t, tb);
    if (touched) {
      park.bounce({ pan: panOf(ball.contact), gain: ball.kind === 'serve' ? 0.7 : 1 });
      // Most people have the sound off. This says when it landed, and nothing about where.
      if (mode === 'live') $('out').classList.add('landed');
      navigator.vibrate?.(8);
    }
    if (crossed(was, t, ball.path.tDead) && !ear.on) park.bounce({ pan: 0, gain: 0.45 });
    if (ear.heard(mode === 'live' && t > tb + 0.1)) callOut();
    if (ear.on) $('out').style.setProperty('--loud', Math.min(1, ear.level * 7).toFixed(2));
    court.eyes(ball, touched ? tb : t); // every screen gets one frame of the exact moment it touched
    if (mode === 'after') {
      if (clock > 0.45) toReplay();
    } else if (t > Math.max(ball.path.tDead, tb + (ear.on ? 1.75 : 1.2))) {
      $('note').textContent = 'You said nothing.';
      $('live').classList.add('over');
      calls[i] = false;
      mode = 'after';
      clock = 0;
    }
  } else if (mode === 'replay') {
    const A = 1.0;
    const H = 0.4;
    const B = 1.1;
    let k;
    if (clock < A) k = -((1 - clock / A) ** 1.35);
    else if (clock < A + H) k = 0;
    else k = 1.7 * Math.min(1, (clock - A - H) / B) ** 1.25;
    if (clock >= A && !told) tell();
    if (k < 1.7 || !replayDone) court.replay(ball, k);
    if (k > 0.25 && !$('mark').innerHTML) drawMark();
    replayDone = k >= 1.7;
  } else if (mode === 'stare') {
    court.stare(clock);
    if (clock > (robbedSoFar > 2 ? 1.4 : 1.9)) {
      park.quiet(false);
      nextBall();
    }
  } else if (mode === 'end') {
    if (clock < 3.2) {
      if (clock - dt < 0.7 && clock >= 0.7) park.paddleTap();
      court.goodGame(clock);
    }
  }
}
let replayDone = false;

function size() {
  court.resize(innerWidth, innerHeight, devicePixelRatio || 1);
  if (mode === 'start' || mode === 'drop' || mode === 'loading') {
    court.setLight(0.3);
    court.prepare(demo);
    court.startReplay(demo, court.portrait ? 0.5 : 0.68);
  } else if (mode === 'replay') {
    court.startReplay(ball);
    replayDone = false;
    if ($('mark').innerHTML) {
      court.replay(ball, 1.7);
      drawMark();
    }
  } else if (mode === 'end') court.goodGame(9);
}

/* ---------- hands ---------- */

/** If you're playing from the keyboard, the next thing you need is already under your fingers. */
let keys = false;
function hand(el) {
  const at = document.activeElement;
  if (keys && (!at || at === document.body || !at.offsetParent)) el.focus({ preventScroll: true });
}

/** After a phone call, or another app, an iPhone won't start the sound again until you touch something. */
function wake() {
  if (!document.hidden) park.wake();
  if (mode === 'stare' && clock > 0.35) clock = 99; // seen it, move on
}

function pictureLost(e) {
  e.preventDefault();
  lost = true;
  park.pause(true);
}
function pictureBack() {
  lost = false;
  last = 0;
  size();
  if (mode === 'live' || mode === 'after') {
    calls[i] = undefined;
    nextBall(); // you couldn't see it, so you get it again
  } else step(0);
  park.pause(document.hidden);
}

function mainPress() {
  if (mode === 'live' || mode === 'after') callOut();
  else if (mode === 'replay') onward();
}

function wire() {
  addEventListener('pointerdown', () => { keys = false; }, { capture: true });
  addEventListener('keydown', () => { keys = true; }, { capture: true });
  document.addEventListener('pointerup', wake, { capture: true });
  document.addEventListener('keydown', wake, { capture: true });
  $('court').addEventListener('webglcontextlost', pictureLost);
  $('court').addEventListener('webglcontextrestored', pictureBack);
  const canHear = Boolean(navigator.mediaDevices?.getUserMedia);
  let asking = false;
  $('loud').hidden = !canHear;
  $('loud').addEventListener('click', async () => {
    if (mode !== 'start' || asking) return;
    asking = true;
    park.start();
    $('under').textContent = 'It only listens for how loud you are. Nothing’s recorded or sent.';
    try {
      await ear.open(park.ctx);
      park.listening = true;
    } catch {
      $('under').textContent = 'No microphone, so it’s the button.';
      $('loud').hidden = true;
      return;
    } finally {
      asking = false;
    }
    if (mode !== 'start') { // you started without waiting for the answer
      ear.close();
      park.listening = false;
      return;
    }
    $('play').click();
  });
  $('play').addEventListener('click', () => {
    if (mode !== 'start') return;
    park.start(undefined, window.__AC__ || null);
    const again = !isCode && Boolean(saved.days[seed]) && !(isDay && seed !== today);
    if (again) {
      begin(true);
      return;
    }
    if (saved.played || still) {
      begin(false);
      return;
    }
    mode = 'drop';
    clock = 0;
    told = null;
    $('start').hidden = true;
    park.rush(0.42);
  });
  // The call counts from the moment your finger lands, not when it lifts.
  $('out').addEventListener('pointerdown', (e) => {
    e.preventDefault();
    callOut();
  });
  $('out').addEventListener('click', (e) => { if (e.detail === 0) callOut(); });
  $('next').addEventListener('click', onward);
  $('send').addEventListener('click', send);
  $('again').addEventListener('click', () => begin(true));
  $('sound').addEventListener('click', () => {
    park.on = !park.on;
    park.start();
    park.setOn(park.on);
    $('sound').setAttribute('aria-pressed', String(park.on));
  });
  addEventListener('keydown', (e) => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'm' || e.key === 'M') {
      $('sound').click();
      return;
    }
    if ((e.key === ' ' || e.key === 'Enter' || e.key === 'o' || e.key === 'O') && (mode === 'live' || mode === 'replay')) {
      if (e.target === $('sound')) return;
      e.preventDefault();
      mainPress();
    }
  });
  $('end').addEventListener('scroll', () => document.body.classList.toggle('scrolled', $('end').scrollTop > 30), { passive: true });
  let rz = 0;
  addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(size, 60);
  });
  document.addEventListener('visibilitychange', () => {
    last = 0;
    park.pause(document.hidden);
    // Left open overnight? It's a new day, and a new ten.
    if (!document.hidden && !isDay && !isCode && (mode === 'start' || mode === 'end') && localDay() !== today) location.reload();
  });
  addEventListener('pagehide', () => ear.close());
}

async function main() {
  try {
    await Promise.race([document.fonts.load('40px Caprasimo'), new Promise((r) => { setTimeout(r, 1200); })]);
  } catch { /* the sign will be in Georgia */ }
  try {
    court = new Court($('court'), cast, { small: Math.min(innerWidth, innerHeight) < 700, still });
  } catch (err) {
    console.warn(err);
    startScreen();
    window.__READY__ = true;
    mode = 'none';
    $('lead').textContent = 'This one’s played on a 3D court, and this browser has 3D turned off. The rule it’s about still holds: if you didn’t clearly see space between the ball and the line, it’s in.';
    $('play').hidden = true;
    $('under').textContent = '';
    return;
  }
  size();
  // Draw your own view once while nobody's looking, so the first ball doesn't stutter.
  court.prepare(balls[0]);
  court.eyes(balls[0], 0.2);
  size();
  startScreen();
  wire();
  step(0);
  document.body.dataset.drawn = '1';
  requestAnimationFrame(frame);
  window.__READY__ = true;
  if (window.__EARLY__) $('play').click(); // you tapped before it was ready
  window.__IO__ = {
    court, park, ear, get balls() { return balls; }, get mode() { return mode; }, get t() { return t; }, get i() { return i; }, get calls() { return calls; },
    step, begin, callOut, onward, finishWith(c) { calls = c.slice(); i = balls.length; finish(); },
  };
}

main();
