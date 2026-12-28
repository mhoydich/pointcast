import { open } from '../pray/seven/seven.js';
import make, { read } from '../pray/float/scene.js';
import words from '../pray/float/words.js';
import { level, radii } from '../pray/float/picture.js';
import { formatLocalTime } from '../waves/model.mjs';
import { EDITION, EVENT, ROOM, jumps, result, sea, tide } from './tide.mjs';

const $ = id => document.getElementById(id);
const tv = new URLSearchParams(location.search).get('tv') === '1';
const text = (element, value) => { if (element.textContent !== value) element.textContent = value; };
const say = message => text($('line'), message);
const game = document.querySelector('.game');
let toggle;
const points = [...$('points').children];
const splash = $('splash');
const baseURL = '/pray/float/';

if (tv) {
  document.body.classList.add('tv');
  $('big').href = '/float/';
  $('big').textContent = 'Phone view';
}

// Accept old gifts in the private room, where replies belong. Never put a fragment on the wire.
if (location.hash === '#fire' || read(location.hash)) location.replace(baseURL + location.hash);
else start().catch(() => {
  document.body.classList.add('plain');
  $('about').hidden = false;
  say('The glass needs WebGL. You can still watch the film.');
});

let packet = null, water = sea(null), lastRead = 0, reading = false;
let lastSplash = -Infinity, timer;
function notice(message) {
  text(splash, message);
  clearTimeout(timer);
  timer = setTimeout(() => text(splash, ''), 3300);
}
function sample() {
  water = sea(packet);
  text($('buoy'), water.live ? 'Santa Monica Bay' : 'Practice wave');
  text($('sample'), water.live ? '· ' + water.period + ' s · ' + formatLocalTime(water.at) : '· 10 s · Buoy offline or delayed');
}
async function refresh() {
  if (reading || document.hidden) return;
  const controller = new AbortController();
  const abort = setTimeout(() => controller.abort(), 9000);
  reading = true;
  try {
    const res = await fetch('/api/waves', { credentials: 'omit', signal: controller.signal });
    if (res.ok) {
      const next = await res.json();
      if (sea(next).live && (!packet || Date.parse(next.observation.observedAt) >= Date.parse(packet.observation.observedAt))) packet = next;
    }
  } catch { /* Last valid observation can still set the rhythm until it expires. */ }
  finally { clearTimeout(abort); reading = false; lastRead = Date.now(); sample(); }
}

// A viewer can play indefinitely without opening a socket. The temporary room ID changes on leave.
function together(ripple) {
  const button = $('friends'), dialog = $('join');
  let socket, sid, retry, keep, wanted = false, attempts = 0;
  const seen = new Map();
  function label(state) {
    text(button, state);
    const active = socket?.readyState === 1;
    text($('invite'), active ? 'Scan and join the room' : 'Scan to play');
    button.setAttribute('aria-expanded', String(dialog.open));
  }
  function close() {
    clearInterval(keep);
    clearTimeout(retry);
    const old = socket;
    socket = null;
    old?.close();
  }
  function leave() {
    wanted = false; close(); sid = null; seen.clear();
    label('Play together');
  }
  function connect() {
    if (!wanted || document.hidden || socket) return;
    label('Cancel join');
    let ws;
    try {
      const url = new URL('/api/room', location.origin);
      url.protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
      url.searchParams.set('url', ROOM);
      url.searchParams.set('sid', sid);
      socket = ws = new WebSocket(url);
    } catch { leave(); notice('Room unavailable. Still playing solo.'); return; }
    const timeout = setTimeout(() => { if (ws === socket && ws.readyState !== 1) ws.close(); }, 11000);
    ws.onopen = () => {
      clearTimeout(timeout);
      if (ws !== socket) return;
      keep = setInterval(() => { if (ws.readyState === 1) ws.send('{"type":"ping"}'); }, 17000);
    };
    ws.onmessage = ({ data }) => {
      if (ws !== socket || typeof data !== 'string' || data.length > 160000) return;
      let frame;
      try { frame = JSON.parse(data); } catch { return; }
      if (!Number.isFinite(frame?.humans)) return;
      if (button.textContent !== 'Leave room') {
        attempts = 0;
        label('Leave room');
        notice('Together. Each jump sends a ripple.');
      }
      const arrivals = jumps(frame, sid.slice(0, 8), seen, Date.now());
      if (arrivals.length) ripple(arrivals.find(s => s.hit) || arrivals[0]);
    };
    ws.onerror = () => ws.close();
    ws.onclose = () => {
      clearTimeout(timeout);
      if (socket !== ws) return;
      close();
      if (!wanted || document.hidden) return;
      if (attempts >= 3) { leave(); notice('Room unavailable. Still playing solo.'); return; }
      label('Cancel retry');
      retry = setTimeout(connect, 1200 * 2 ** attempts++);
    };
  }
  button.onclick = () => {
    if (wanted) { leave(); notice('Solo again.'); return; }
    dialog.returnValue = 'cancel';
    dialog.showModal();
    button.setAttribute('aria-expanded', 'true');
  };
  dialog.addEventListener('close', () => {
    button.setAttribute('aria-expanded', 'false');
    if (dialog.returnValue !== 'join') return;
    if (!globalThis.crypto?.randomUUID) { notice('Shared play needs a secure connection.'); return; }
    sid = crypto.randomUUID();
    wanted = true;
    attempts = 0;
    connect();
  });
  document.addEventListener('visibilitychange', () => document.hidden ? close() : connect());
  window.addEventListener('pagehide', close);
  window.addEventListener('pageshow', connect);
  return (hit, side) => {
    if (socket?.readyState !== 1 || button.textContent !== 'Leave room') return;
    try {
      socket.send(JSON.stringify({ type: 'signal', event: EVENT, x: side < 0 ? 2500 : 7500, hue: hit ? 42 : 180 }));
    } catch { close(); connect(); }
  };
}

function onAir(S) {
  // Reuse the room's actual glass, refraction, waves, sound and input. This short game supplies its own words.
  const local = Object.create(S);
  Object.assign(local, { say() {}, acts() {}, awake() {}, said: '' });
  const scene = make(local), edition = read(EDITION);
  scene.pose({ stage: 'afloat', secs: edition.secs, s: {
    glass: edition.glass, thread: edition.thread, enamel: [...edition.thread].map(ch => parseInt(ch, 16) / 15)
  } });
  const { s } = scene.state;
  const R = radii(s.V)[1];
  let score = 0, previous = null, pending = null, pushed = 0, pressing = false, deep = false;
  let latch = false, lastPaint = -1, nextSample = 0;
  const send = together(({ hit, side }) => {
    if (performance.now() - lastSplash < 350) return;
    lastSplash = performance.now();
    s.ring = [side * R * 1.42, 0, S.calm ? .12 : hit ? .99 : .63];
    s.glint = hit ? 1 : .64;
    if (!S.calm) s.wave = Math.max(s.wave, hit ? .76 : .51);
    const color = hit ? 'var(--amber)' : 'var(--ivory)';
    const wake = $('wake');
    wake.style.color = color;
    const spot = scene.where();
    wake.style.left = Math.round(spot.x + side * spot.r * .75) + 'px';
    wake.style.top = Math.round(spot.horizon) + 'px';
    wake.replaceChildren(document.createElement('i'), document.createElement('i'), document.createElement('i'));
    splash.style.color = color;
    notice(hit ? 'Someone caught a crest!' : 'A splash from another screen.');
  });
  function marks() {
    points.forEach((point, i) => point.classList.toggle('caught', i < score));
    $('points').setAttribute('aria-label', score + ' of three crests caught');
  }
  function breathe(on) {
    latch = on;
    text(toggle, on ? 'Let go' : 'Sink it');
    toggle.setAttribute('aria-pressed', String(on));
  }
  function begin() {
    if (!scene.state.hand?.push || pressing) return;
    if (score === 3) { score = 0; marks(); }
    pressing = true; deep = false;
    say('Hold until the glass turns silver.');
    breathe(true);
  }
  function release(cancel) {
    const hand = scene.state.hand;
    if (pressing && hand?.push && deep && !cancel) pending = { ...result(water.period, Date.now()), side: hand.x < s.x ? -1 : 1 };
    else if (pressing && !deep && !cancel && hand?.push) say('Hold a little longer. Wait for silver.');
    else if (pressing && !hand?.push) say('There’s the thread. Hold to sink it.');
    if (cancel) { pending = null; say('Hold the glass. Let go at the crest.'); }
    pressing = false; deep = false; breathe(false);
  }
  function finish() {
    if (!pending) return;
    const { beat, hit, offset, side } = pending;
    pending = null;
    if (hit && previous !== beat) {
      previous = beat; score++; marks();
      s.glint = 1;
      say(['', 'One crest! Catch two more.', 'Two crests! One to go.', 'Three crests. Make a glass to pass on.'][score]);
    } else if (hit) say('Got this one. Try the next wave.');
    else say((Math.abs(offset) / 1000).toFixed(1) + ' s ' + (offset < 0 ? 'early.' : 'late.') + ' Try again.');
    send(hit, side);
  }
  function tap() {
    if (latch) { release(false); scene.key('hand', false); }
    else { scene.key('hand', true); begin(); }
  }
  // The same trusted click unlocks the room's audio for two-tap and keyboard play.
  S.acts([{ label: 'Sink it', run: tap }]);
  toggle = $('acts').querySelector('button');
  toggle.id = 'hand';
  breathe(false);
  say('Hold the glass. Let go at the crest.');
  return {
    steady: true, draw: scene.draw, resize: scene.resize, hear: scene.hear, where: scene.where,
    get state() { return { ...scene.state, score, deep, pressing }; },
    press(p) { if (latch) { tap(); return; } scene.press(p); begin(); },
    move(p) { scene.move(p); },
    release(p, cancel) { release(cancel); scene.release(p, cancel); },
    tap(on) { if (on) tap(); },
    key(k, on, repeat) {
      const hand = k === 'hand' || k === 'down';
      if (hand && !on) release(false);
      scene.key(k, on, repeat);
      if (hand && on) begin();
    },
    away(hidden) { if (hidden) { release(true); scene.away(true); } },
    update(dt) {
      const now = Date.now();
      if (now > nextSample) { nextSample = now + 15000; sample(); }
      const wave = tide(water.period, now);
      const strength = water.live ? Math.min(1.3, .26 + water.height * .32) : .54;
      s.L = S.calm ? 0 : wave.height * strength;
      scene.update(dt);
      if (scene.state.hand?.sliding && pressing) { pressing = false; breathe(false); say('There’s the thread. Hold to sink it.'); }
      if (pressing && !deep && scene.state.hand?.push && s.y + R < level(s) - .35) {
        deep = true;
        say('Silver. Release as the line fills.');
      }
      if (pushed < scene.state.pushes) { pushed = scene.state.pushes; finish(); }
      if (lastPaint < 0 || now - lastPaint >= (S.calm ? 200 : 40) || now < lastPaint) {
        lastPaint = now;
        const near = Math.abs(wave.offset) <= 650;
        document.body.classList.toggle('crest', near);
        text($('clock'), near ? 'Crest · let go' : 'Next crest in ' + (wave.until / 1000).toFixed(1) + ' s');
        $('meter').style.transform = 'scaleX(' + (near ? 1 : 1 - wave.until / (water.period * 1000)) + ')';
      }
    }
  };
}

async function start() {
  // Let the module finish initialising before the first frame synchronously runs.
  await Promise.resolve();
  await open('float', onAir, words);
  if (!document.body.dataset.ready) return;
  game.hidden = false;
  $('more').hidden = false;
  $('sound').hidden = false;
  if (document.fullscreenEnabled) {
    const full = $('full');
    full.hidden = false;
    full.onclick = async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch { notice('Full screen is unavailable here.'); }
    };
    document.addEventListener('fullscreenchange', () => {
      full.title = document.fullscreenElement ? 'Exit full screen' : 'Full screen';
      full.setAttribute('aria-label', full.title);
    });
  }
  refresh();
  setInterval(refresh, 5 * 60 * 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - lastRead > 60000) refresh(); });
}
