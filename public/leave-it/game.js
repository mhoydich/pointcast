// Leave it? — the game: ten balls, two buttons, and the ball stops while you make up your mind.

import { readScore, cleanName, answer, scoreLink, counter } from './beat.js';
import { Kitchen } from './kitchen.js';
import { makeSet, localDay, hashSeed, rng, howFar } from './balls.js';
import * as W from './words.js';
import { Park } from './sound.js';

const $ = (id) => document.getElementById(id);
const q = new URLSearchParams(location.search);
const today = localDay();
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const okSeed = (s) => (/^\d{4}-\d\d-\d\d$/.test(s) && s <= today) || /^[a-z][a-z0-9]{3,7}$/.test(s);

// ?ball=2026-12-26.7 is one ball somebody sent. ?ten=…&got=8 is their whole ten.
const one = (() => {
  const m = /^([a-z0-9-]{4,10})\.(\d{1,2})$/.exec((q.get('ball') || '').toLowerCase());
  return m && okSeed(m[1]) && Number(m[2]) >= 1 && Number(m[2]) <= 10 ? { seed: m[1], i: Number(m[2]) - 1 } : null;
})();
const asked = okSeed((q.get('ten') || '').toLowerCase()) ? q.get('ten').toLowerCase() : '';
const theirs = readScore(q.get('b'));
const sender = cleanName(q.get('n')) || 'Somebody';
const count = counter();
if (theirs !== null) count('open');
const challengeSeed = one ? null : asked || today;
const challenged = () => theirs !== null && !solo && seed === challengeSeed;

const KEY = 'leave-it/v1';
const saved = (() => {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || '{}');
    return { days: s.days || {}, played: s.played || 0 };
  } catch {
    return { days: {}, played: 0 };
  }
})();
function save() {
  try {
    const keep = Object.keys(saved.days).sort().slice(-60);
    saved.days = Object.fromEntries(keep.map((k) => [k, saved.days[k]]));
    localStorage.setItem(KEY, JSON.stringify(saved));
  } catch { /* private window: nothing to keep it in, and that's fine */ }
}

let seed = one ? one.seed : asked || today;
const daily = () => /^\d{4}-/.test(seed);

/** Seven Office Nouns turn out each evening, and one of them's you. */
function castFor(text) {
  const r = rng(hashSeed(`leave-it/cast/${text}`));
  const heads = [...Array(10).keys()];
  for (let i = 9; i > 0; i -= 1) {
    const j = Math.floor(r() * (i + 1));
    [heads[i], heads[j]] = [heads[j], heads[i]];
  }
  const noun = (h) => window.OfficeNoun.forDay(11 + h + 10 * Math.floor(r() * 9));
  return { them: [noun(heads[0]), noun(heads[1])], partner: noun(heads[2]), me: noun(heads[3]), bench: heads.slice(4, 7).map(noun) };
}

const cast = castFor(seed);
const names = { them: cast.them.map(W.nameOf), partner: W.nameOf(cast.partner), me: W.nameOf(cast.me) };
const you = (() => {
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 32;
  const x = c.getContext('2d');
  cast.me.grid.forEach((row, r) => row.forEach((color, k) => {
    if (!color) return;
    x.fillStyle = color;
    x.fillRect(k, r, 1, 1);
  }));
  return c.toDataURL('image/png');
})();

const park = new Park();
let balls = one ? [makeSet(seed)[one.i]] : makeSet(seed);
let solo = Boolean(one); // one ball somebody sent, not a set
let hits = [];
let ats = [];
let i = 0;
let ball = null;
let mode = 'loading';
let clock = 0;
let t = 0;
let hold = 0;
let told = null;
let choseAt = 0;
let say = rng(hashSeed(`leave-it/say/${seed}`));
let court = null;
let result = null;
let sideAt = -1;

const demo = makeSet('h20')[3];

function show(name) {
  document.body.dataset.state = name;
  document.body.classList.remove('scrolled');
  for (const k of ['start', 'live', 'said', 'end']) $(k).hidden = name !== k;
}

function pips(el) {
  el.innerHTML = '';
  if (solo) return;
  balls.forEach((b, k) => {
    const li = document.createElement('li');
    if (hits[k] === undefined) {
      if (k === i && mode !== 'end') li.className = 'now';
      li.setAttribute('aria-label', `Ball ${k + 1}`);
    } else {
      const kind = W.kindOf(b, hits[k]);
      li.className = kind;
      li.setAttribute('aria-label', `Ball ${k + 1}: ${kind === 'right' ? 'right' : kind === 'saved' ? 'going out, and you hit it' : 'in, and you left it'}`);
    }
    el.appendChild(li);
  });
}

const nice = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

function startScreen() {
  mode = 'start';
  clock = 0;
  const lead = $('lead');
  const under = $('under');
  const play = $('play');
  const how = 'Hit it, or leave it? The ball stops before it gets to you, a little sooner every time.';
  const done = saved.days[seed];
  if (one) {
    lead.textContent = 'Somebody sent you this one because it fooled them. It’s coming at your chest, and it stops before it gets there. Hit it, or leave it?';
    play.textContent = 'Go on, then';
    under.textContent = 'It’s one ball. It takes about ten seconds.';
  } else if (theirs !== null) {
    const strong = document.createElement('strong');
    strong.textContent = theirs === 10 ? `${sender} got all ten.` : `${sender} got ${theirs} of 10.`;
    lead.replaceChildren(strong, document.createTextNode(theirs === 10 ? ' You can only tie.' : ' Same ten balls. Your go.'));
    play.textContent = theirs === 10 ? 'Tie it' : `Beat ${theirs}`;
    under.textContent = '';
  } else if (asked && asked !== today) {
    lead.textContent = `${daily() ? `These are the ten from ${nice(seed)}.` : 'Somebody sent you these ten.'} ${how}`;
    play.textContent = 'Play these ten';
    under.textContent = 'There’s a new ten every day, too.';
  } else if (done !== undefined) {
    lead.textContent = `You got ${done} of today’s ten. There’s a new ten at midnight, and more to practice on now.`;
    play.textContent = 'Ten more';
    under.textContent = '';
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

function begin(which) {
  if (which) {
    seed = which === 'today' ? today : newCode();
    balls = makeSet(seed);
    solo = false;
    say = rng(hashSeed(`leave-it/say/${seed}`));
  }
  hits = [];
  ats = [];
  i = 0;
  result = null;
  nextBall();
}

function nextBall() {
  $('mark').innerHTML = '';
  if (i >= balls.length) {
    finish();
    return;
  }
  ball = balls[i];
  court.setLight(solo ? 0.42 : i / 9);
  court.ready(ball);
  ball.hitterIndex = court.hitterIndex;
  told = null;
  mode = 'live';
  t = -ball.pre;
  hold = i === 0 ? 0.9 : 0.35;
  $('live').dataset.when = 'before';
  $('hit').classList.remove('down');
  $('leave').classList.remove('down');
  $('note').textContent = i === 0 ? `Here comes ${names.them[ball.hitterIndex]}.` : '';
  document.body.classList.remove('froze');
  pips($('pips'));
  show('live');
}

/** You've made up your mind. It counts from the moment they hit it, stopped or not. */
function decide(hit) {
  if ((mode !== 'live' && mode !== 'froze') || hits[i] !== undefined) return;
  if (t <= 0) {
    $('note').textContent = 'Wait for it.';
    return;
  }
  hits[i] = hit;
  ats[i] = Math.min(t, ball.stop);
  choseAt = t;
  $(hit ? 'hit' : 'leave').classList.add('down');
  $('live').dataset.when = 'done';
  $('note').textContent = '';
  document.body.classList.remove('froze');
  navigator.vibrate?.(12);
  park.quiet(false);
  if (!hit) park.past?.(Math.sign(ball.contact[0] - ball.eye[0]) || 1, (ball.tYou - t) / 0.5);
  mode = 'after';
  clock = 0;
}

function toReveal() {
  mode = 'reveal';
  clock = 0;
  t = Math.max(0, ball.tYou - 0.12);
  told = null;
  sideAt = -1;
  $('said').classList.remove('told');
  $('word').textContent = '';
  $('word').classList.remove('pop');
  $('head').textContent = '';
  $('measure').textContent = '';
  $('mark').innerHTML = '';
  $('next').textContent = solo ? 'Play today’s ten' : i === balls.length - 1 ? 'How’d you do?' : 'Next ball';
  drawSide(t);
  show('said');
  park.rush((ball.path.tBounce - t) / SLOW);
}

const SLOW = 0.4;
function drawSide(upto) {
  if (Math.abs(upto - sideAt) < 0.008) return;
  sideAt = upto;
  $('side').innerHTML = W.sideView({ balls: [ball], hits: [hits[i]], width: Math.min(420, innerWidth - 36), you, upto, single: true });
}

function tell() {
  told = W.verdict(ball, hits[i], names, say);
  $('word').textContent = told.word;
  $('word').classList.add('pop');
  $('head').textContent = solo ? (told.right ? 'You got it. They didn’t.' : 'It fooled you too.') : told.head;
  $('measure').textContent = told.measure;
  $('said').classList.add('told');
  drawSide(9);
  park.bounce({ gain: hits[i] ? 0.3 : 1 });
  park.verdict?.(told.right);
  if (!told.right) navigator.vibrate?.([24, 50, 24]);
  pips($('pips'));
}

function drawMark() {
  const svg = $('mark');
  svg.setAttribute('viewBox', `0 0 ${innerWidth} ${innerHeight}`);
  const [lx, ly] = ball.contact;
  const a = court.project(lx, ly);
  const b = court.project(lx, -22);
  const feet = Math.abs(ball.off);
  const lab = feet < 2 ? `${Math.max(1, Math.round(feet * 12))} in` : `${Math.floor(Math.round(feet * 12) / 12)} ft ${Math.round(feet * 12) % 12 || ''}`.trim();
  const tall = court.portrait;
  const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const show1 = Math.hypot(a[0] - b[0], a[1] - b[1]) > 7;
  const cross = tall ? `M${b[0] - 9} ${b[1]}L${b[0] + 9} ${b[1]}` : `M${b[0]} ${b[1] - 9}L${b[0]} ${b[1] + 9}`;
  svg.innerHTML = `${show1 ? ['under', 'over'].map((c) => `<path class="${c}" d="M${b[0]} ${b[1]}L${a[0]} ${a[1]}${cross}"/>`).join('') : ''}
    <ellipse cx="${a[0]}" cy="${a[1]}" rx="6.5" ry="3.6"/>
    <text x="${tall ? mid[0] + 14 : mid[0]}" y="${tall ? mid[1] + 6 : Math.max(a[1], b[1]) + 28}" text-anchor="${tall ? 'start' : 'middle'}">${lab}</text>`;
}

function onward() {
  if (mode !== 'reveal' || !told) return;
  $('mark').innerHTML = '';
  park.tick();
  if (solo) {
    begin('today');
    return;
  }
  i += 1;
  nextBall();
}

function finish() {
  $('mark').innerHTML = '';
  mode = 'end';
  clock = 0;
  const r = W.tally(balls, hits, ats);
  result = r;
  if (daily() && saved.days[seed] === undefined) saved.days[seed] = r.right;
  saved.played += 1;
  save();
  $('score').textContent = `${r.right} of ${r.total}`;
  $('endhead').textContent = W.endHead(r);
  $('insight').textContent = W.insight(r);
  $('insight').hidden = !$('insight').textContent;
  $('ten').innerHTML = W.sideView({ balls, hits, width: Math.min(560, innerWidth - 36), you });
  const fooled = fooledBy();
  $('mine').textContent = `Send it: beat ${r.right}`;
  $('send').hidden = fooled < 0;
  $('reply').hidden = !challenged();
  $('reply').textContent = challenged() ? answer(r.right, theirs, sender) : '';
  $('retry').hidden = !challenged() || r.right >= theirs;
  $('sent').textContent = '';
  if (theirs !== null) count('done');
  pips($('pips2'));
  court.setLight(1);
  court.goodGame();
  show('end');
  $('end').scrollTop = 0;
}

/** The best one to send: something you got wrong, and the closest of those. */
function fooledBy() {
  let best = -1;
  balls.forEach((b, k) => {
    if (hits[k] !== b.out) return;
    if (best < 0 || Math.abs(b.off) < Math.abs(balls[best].off)) best = k;
  });
  return best;
}

async function pass(text) {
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
    $('sent').textContent = text.split('\n').pop();
  }
}
const tenUrl = () => scoreLink(seed, result.right, $('your-name').value);
function sendOne() {
  count('sent');
  const k = fooledBy();
  if (k < 0) {
    sendTen();
    return;
  }
  const b = balls[k];
  pass(`This one fooled me. ${Math.round(b.mph)} miles an hour, at my chest. Would you hit it, or leave it?\nhttps://pointcast.xyz/leave-it/?ball=${seed}.${k + 1}`);
}
function sendTen() {
  count('sent');
  pass(`${result.right} of 10 on Leave it? Beat that.\n${tenUrl()}`);
}

/* ---------- time ---------- */

let last = 0;
let slowFrames = 0;
let seen = 0;
function frame(now) {
  requestAnimationFrame(frame);
  if (window.__HOLD__) return; // for making films: something else moves the clock
  if (document.hidden) {
    last = 0;
    return;
  }
  const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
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
const panOf = (x) => Math.max(-0.8, Math.min(0.8, (x - (ball?.eye?.[0] || 0)) / 12));
const ease = (v) => { const u = Math.max(0, Math.min(1, v)); return u * u * (3 - 2 * u); };

function step(dt) {
  clock += dt;
  if (mode !== 'froze') park.around(court.u > 0.7 ? (court.u - 0.7) / 0.3 : 0);
  if (mode === 'start') {
    court.look(demo, demo.stop, { sway: still ? 0 : Math.sin(clock * 0.9), pose: true });
  } else if (mode === 'live') {
    if (hold > 0) {
      hold -= dt;
      court.look(ball, t);
      if (hold <= 0) park.pop({ hard: ball.kind === 'hands' ? 0.35 : 0.5, pan: 0.15, far: 0 });
      return;
    }
    const was = t;
    t = Math.min(t + dt, ball.stop);
    if (ball.kind === 'drive' && crossed(was, t, -ball.pre * 0.34)) park.bounce({ pan: panOf(ball.hit[0]), gain: 0.35 });
    if (crossed(was, t, 0) || (was < 0 && t >= 0)) {
      if (was < 0 && t > 0) t = Math.min(t, 1 / 120); // every screen sees it leave his paddle
      park.pop({ hard: 1, pan: panOf(ball.hit[0]), far: 1 });
      $('live').dataset.when = 'now';
      $('note').textContent = '';
    }
    court.look(ball, t);
    if (t >= ball.stop) {
      mode = 'froze';
      clock = 0;
      park.quiet(true);
      park.tick();
      document.body.classList.add('froze');
      $('note').textContent = i < 3 || solo ? 'Hit it, or leave it?' : '';
    }
  } else if (mode === 'after') {
    const was = t;
    const hit = hits[i];
    t += dt * 0.5;
    const met = ball.tYou - 0.042;
    const span = Math.max(0.02, (hit ? met : ball.tYou) - choseAt);
    const k = ease((t - choseAt) / span);
    if (hit) {
      if (crossed(was, t, met)) park.pop({ hard: 0.9, pan: 0.1, far: 0 });
      court.look(ball, t, { reach: Math.max(0.001, k) });
      if (t > met + 0.13) toReveal();
    } else {
      court.look(ball, Math.min(t, ball.tYou + 0.06), { lean: k });
      if (t > ball.tYou + 0.06) toReveal();
    }
  } else if (mode === 'reveal') {
    const tb = ball.path.tBounce;
    const end = tb + 0.3;
    if (t < end) {
      t += dt * (t < tb ? SLOW : 0.3);
      if (!told && t >= tb) {
        t = tb;
        tell();
      }
      const settle = still ? 0 : ease((t - ball.tYou) / Math.max(0.1, tb - ball.tYou));
      court.reveal(ball, Math.min(t, end), { ghost: hits[i], settle });
      if (!told) drawSide(t);
      if (told && !$('mark').innerHTML) drawMark();
    }
  } else if (mode === 'end') {
    if (clock < 3.2) {
      if (clock - dt < 0.7 && clock >= 0.7) park.paddleTap();
      court.goodGame(clock);
    }
  }
}

function size() {
  court.resize(innerWidth, innerHeight, devicePixelRatio || 1);
  if (mode === 'start' || mode === 'loading') {
    court.setLight(0.36);
    court.ready(demo);
  } else if (mode === 'froze') court.look(ball, t);
  else if (mode === 'reveal') {
    court.reveal(ball, t, { ghost: hits[i], settle: 1 });
    sideAt = -1;
    drawSide(told ? 9 : t);
    if (told) drawMark();
  } else if (mode === 'end') {
    court.goodGame(9);
    $('ten').innerHTML = W.sideView({ balls, hits, width: Math.min(560, innerWidth - 36), you });
  }
}

/* ---------- hands ---------- */

function wire() {
  $('play').addEventListener('click', () => {
    if (mode !== 'start') return;
    park.start();
    begin(!one && !asked && theirs === null && saved.days[seed] !== undefined ? 'more' : null);
  });
  for (const [id, hit] of [['hit', true], ['leave', false]]) {
    // It counts from when your finger lands, not when it lifts.
    $(id).addEventListener('pointerdown', (e) => {
      e.preventDefault();
      decide(hit);
    });
    $(id).addEventListener('click', (e) => { if (e.detail === 0) decide(hit); });
  }
  $('next').addEventListener('click', onward);
  $('send').addEventListener('click', sendOne);
  $('mine').addEventListener('click', sendTen);
  $('retry').addEventListener('click', () => begin());
  try { $('your-name').value = cleanName(localStorage.getItem('leave-it/name')); } catch { /* optional */ }
  $('your-name').addEventListener('change', () => { $('your-name').value = cleanName($('your-name').value); });
  $('your-name').addEventListener('input', () => {
    try { localStorage.setItem('leave-it/name', cleanName($('your-name').value)); } catch { /* optional */ }
  });
  $('again').addEventListener('click', () => begin('more'));
  $('sound').addEventListener('click', () => {
    park.on = !park.on;
    park.start();
    park.setOn(park.on);
    $('sound').setAttribute('aria-pressed', String(park.on));
  });
  addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement) return;
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === 'm') $('sound').click();
    else if (k === 'h' || k === 'arrowleft') decide(true);
    else if (k === 'l' || k === 'arrowright') decide(false);
    else if ((k === ' ' || k === 'enter') && mode === 'reveal' && e.target !== $('sound') && e.target !== $('next')) {
      e.preventDefault();
      onward();
    }
  });
  $('end').addEventListener('scroll', () => document.body.classList.toggle('scrolled', $('end').scrollTop > 30), { passive: true });
  let rz = 0;
  addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(size, 60);
  });
  document.addEventListener('visibilitychange', () => park.pause(document.hidden));
}

async function main() {
  try {
    await Promise.race([document.fonts.load('40px Caprasimo'), new Promise((r) => { setTimeout(r, 1200); })]);
  } catch { /* the sign will be in Georgia */ }
  try {
    court = new Kitchen($('court'), cast, { small: Math.min(innerWidth, innerHeight) < 700, still });
  } catch (err) {
    console.warn(err);
    startScreen();
    mode = 'none';
    $('lead').textContent = 'This one’s played on a 3D court, and this browser has 3D turned off. What it’s about still holds: a hard ball that’s still climbing when it gets to you at the kitchen line is going out. Let it go.';
    $('play').hidden = true;
    $('under').textContent = '';
    return;
  }
  size();
  // Draw both views once while nobody's looking, so the first ball doesn't stutter.
  court.reveal(demo, demo.path.tBounce);
  court.look(demo, demo.stop);
  startScreen();
  wire();
  step(0);
  document.body.dataset.drawn = '1';
  requestAnimationFrame(frame);
  window.__LI__ = {
    court, park, howFar, get balls() { return balls; }, get mode() { return mode; }, get t() { return t; }, get i() { return i; }, get hits() { return hits; },
    step, begin, decide, onward, redraw: size, finishWith(h) { hits = h.slice(); ats = balls.map((b) => b.stop); i = balls.length; finish(); },
  };
}

main();
