/*!
 * Penny Wheel. A wheel with one equal wedge per round. Flick it or tap it;
 * where it stops picks which round's hat your penny goes in. The wheel is
 * choosing a hat, not handing anything out: there is nothing to win.
 */
import { createToy } from '/toys/toy.js';
import { $, RULE, GAMES, loadRounds, createSpinClient, buildPage, cardMode, followTheme, animate, rand, hatFace, drawIcon, roundColor, shortLabel } from '/whip-round/spin/spin.js';
import { TAU, mod, wedgeAt, plan } from '/whip-round/spin/wheel/wheel-math.js';

const GAME = GAMES.find((g) => g.id === 'wheel');
const R = 2.15, WZ = -0.45;      // the wheel's radius and where it sits

function wheelFace(rounds) {
  const n = rounds.length, w = TAU / n;
  return (x, W, H) => {
    x.fillStyle = '#2b2733'; x.fillRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2, rr = W * 0.485;
    // wedge k runs clockwise from the top; with the wheel at turn theta, wedgeAt(theta) is under the pointer
    rounds.forEach((r, k) => {
      const a0 = -Math.PI / 2 + k * w, a1 = a0 + w, mid = (a0 + a1) / 2;
      x.fillStyle = roundColor(rounds, r.id); x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, rr, a0, a1); x.closePath(); x.fill();
      x.fillStyle = 'rgba(255,255,255,.14)'; x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, rr * 0.92, a0, a0 + w * 0.5); x.closePath(); x.fill();
      x.save(); x.translate(cx, cy); x.rotate(mid + Math.PI / 2);
      x.fillStyle = 'rgba(30,24,34,.82)'; x.beginPath(); x.arc(0, -rr * 0.6, W * 0.085, 0, 7); x.fill();
      drawIcon(x, r.id, 0, -rr * 0.6, W * 0.058);
      x.fillStyle = '#fffaf0'; x.textAlign = 'center'; x.textBaseline = 'middle';
      const t = shortLabel(r); x.font = '900 ' + Math.round(W * (t.length > 7 ? 0.034 : 0.04)) + 'px ui-rounded, system-ui, sans-serif';
      x.fillText(t, 0, -rr * 0.84);
      x.restore();
    });
    x.strokeStyle = '#fffaf0'; x.lineWidth = W * 0.008;
    rounds.forEach((r, k) => { const a = -Math.PI / 2 + k * w; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); x.stroke(); });
    x.strokeStyle = '#2b2733'; x.lineWidth = W * 0.03; x.beginPath(); x.arc(cx, cy, rr, 0, 7); x.stroke();
    x.fillStyle = '#f5d26b';
    rounds.forEach((r, k) => { const a = -Math.PI / 2 + k * w; x.beginPath(); x.arc(cx + Math.cos(a) * rr * 0.97, cy + Math.sin(a) * rr * 0.97, W * 0.012, 0, 7); x.fill(); });
    // the middle: a hat with a penny in it
    x.fillStyle = '#3b3346'; x.beginPath(); x.arc(cx, cy, W * 0.13, 0, 7); x.fill();
    x.fillStyle = '#2a2433'; x.beginPath(); x.arc(cx, cy, W * 0.095, 0, 7); x.fill();
    x.fillStyle = '#d9a23a'; x.beginPath(); x.arc(cx, cy, W * 0.05, 0, 7); x.fill();
    x.fillStyle = '#f5d26b'; x.beginPath(); x.arc(cx - W * 0.008, cy - W * 0.008, W * 0.038, 0, 7); x.fill();
  };
}
function pinFace(x, w, h) {
  x.fillStyle = '#e0533d'; x.fillRect(0, 0, w, h);
  x.fillStyle = '#fffaf0'; x.beginPath(); x.moveTo(w * 0.22, h * 0.3); x.lineTo(w * 0.78, h * 0.3); x.lineTo(w * 0.5, h * 0.82); x.closePath(); x.fill();
}

async function main() {
  const stage = document.getElementById('toy'); stage.classList.add('wr-stage');
  let data;
  try { data = await loadRounds(); } catch (e) { stage.textContent = 'The rounds could not be loaded. Try again in a moment.'; return; }
  const { rounds, spinTez, spinNote } = data, N = rounds.length;
  const card = new URLSearchParams(location.search).has('card');

  const toy = createToy({
    id: 'whip-spin-wheel', mount: stage, title: GAME.title, hint: RULE, tilt: 52, room: 0.16, links: [],
    back: { label: 'Penny spins', href: '/whip-round/spin/' },
    palette: { day: { bg: '#f4efe3', bg2: '#e3d7bf', ink: '#22202a', accent: '#e0533d' }, night: { bg: '#1d1a26', bg2: '#0f0d15', accent: '#ff7a5c' } }
  });
  followTheme(toy, stage);

  const wheel = toy.add({ label: 'Spin the wheel', shape: 'dome', w: R * 2, d: R * 2, h: 0.42, x: 0, z: WZ, color: '#2b2733', face: wheelFace(rounds), faceSize: 1024, latch: false, voice: 'key', burst: false, data: 'wheel' });
  const pin = toy.add({ label: 'The pointer', shape: 'key', w: 0.62, d: 0.66, h: 0.36, x: 0, z: WZ - R - 0.16, color: '#e0533d', face: pinFace, faceSize: 128, latch: false, enabled: false, voice: null, burst: false });
  const gap = Math.min(1.3, 6.4 / N), hz = WZ + R + 1.05;
  const hats = rounds.map((r, i) => toy.add({ label: 'The hat for ' + r.title, shape: 'dome', r: Math.min(0.58, gap * 0.45), h: 0.34, x: (i - (N - 1) / 2) * gap, z: hz, color: '#3b3346', face: hatFace(r, rounds), faceSize: 256, latch: false, enabled: false, voice: null, data: r.id }));

  let theta = rand() * TAU;           // start anywhere
  const setTurn = () => { if (wheel.mesh) wheel.mesh.rotation.y = theta; toy.pulse(wheel, 0); };
  setTurn();

  if (card) { cardMode(GAME); theta = 0.3; setTurn(); toy.ready(); return; }

  let say = (t, ms) => toy.say(t, ms || 2600);
  const client = createSpinClient(rounds, () => page.paint(), (t) => say(t, 3600));
  const extra = $('section', 'sp-pick');
  const bSpin = $('button', 'wr-btn wr-btn--go', 'Spin the wheel'); bSpin.type = 'button';
  const resultLine = $('p', 'sp-pickline', 'Tap or flick the wheel. Where it stops picks the hat.'); resultLine.setAttribute('aria-live', 'polite');
  extra.append(resultLine, bSpin);
  const page = buildPage({ toy, game: GAME, rounds, spinTez, spinNote, client, extra,
    shareLine: () => 'Where the wheel stops picks the hat.' });
  // keep the spin button and the result in the action area, right under the toy
  page.panel.querySelector('.sp-act').prepend(extra);

  let spinning = false;
  async function spin(power, dir) {
    if (spinning) { say('Still spinning.'); return; }
    if (client.left() <= 0) { say('That is ' + client.st.limit + ' spins today, as many as one person can. Come back tomorrow.', 3600); return; }
    spinning = true; bSpin.disabled = true; resultLine.textContent = 'Spinning…';
    const p = plan(theta, N, rand(), power, dir);
    if (toy.still || !wheel.mesh) { theta = p.end; setTurn(); }
    else {
      const th0 = theta, dur = 1600 + p.turns * 330;
      let lastW = wedgeAt(theta, N), lastTick = -1e9;
      await animate((dt, t) => {
        const k = Math.min(1, t / dur), e = 1 - Math.pow(1 - k, 3);
        theta = th0 + dir * p.total * e; setTurn();
        const wn = wedgeAt(theta, N);
        if (wn !== lastW && t - lastTick > 45) { toy.sound.play('key', 0, 0); toy.pulse(pin, 0.05); lastTick = t; }
        lastW = wn; return k < 1;
      });
    }
    theta = mod(p.end, TAU); setTurn();
    const k = wedgeAt(theta, N), r = rounds[k];
    spinning = false; bSpin.disabled = false;
    if (client.add(r.id)) {
      toy.pulse(hats[k], 0.3); toy.burst(hats[k], 8); toy.sound.play('chime');
      resultLine.textContent = 'It stopped on ' + r.title + '. A penny in that hat.';
      say('A penny in the hat for ' + r.short + '.');
    } else resultLine.textContent = 'It stopped on ' + r.title + ', but that is the most spins for today.';
    window.__lastStop = { k, id: r.id, theta };
  }

  /* a tap spins it gently; a flick spins it harder, in the flick's direction. Either way the stop is random. */
  const canvas = stage.querySelector('.toy-canvas');
  let armed = null;
  toy.on('press', (it) => {
    if (it !== wheel) return;
    armed = { pointer: null, pts: [] };
    const mine = armed;
    setTimeout(() => { if (armed === mine && mine.pointer === null) { armed = null; spin(0, 1); } }, 0);
    setTimeout(() => { if (armed === mine) { armed = null; spin(0.2, 1); } }, 900);   // a press that never lets go
  });
  if (canvas) {
    canvas.addEventListener('pointerdown', (ev) => { if (armed && armed.pointer === null) { armed.pointer = ev.pointerId; armed.pts.push([ev.clientX, ev.clientY, ev.timeStamp]); } });
    canvas.addEventListener('pointermove', (ev) => { if (armed && armed.pointer === ev.pointerId) { armed.pts.push([ev.clientX, ev.clientY, ev.timeStamp]); if (armed.pts.length > 12) armed.pts.shift(); } });
    const up = (ev) => {
      if (!armed || armed.pointer !== ev.pointerId) return;
      const pts = armed.pts.concat([[ev.clientX, ev.clientY, ev.timeStamp]]); armed = null;
      const a = pts.find((p) => ev.timeStamp - p[2] < 120) || pts[0], b = pts[pts.length - 1];
      const dt = Math.max(16, b[2] - a[2]), vx = (b[0] - a[0]) / dt, vy = (b[1] - a[1]) / dt, sp = Math.hypot(vx, vy);
      spin(Math.min(1, sp / 2.5), sp > 0.15 && vx < 0 ? -1 : 1);
    };
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  }
  bSpin.addEventListener('click', () => spin(0.3, 1));

  if (new URLSearchParams(location.search).has('test')) window.__wheel = { plan, wedgeAt, rand, N, rounds, spin, get theta() { return theta; }, wheel };
  page.paint(); toy.ready();
  await client.load();
  setInterval(() => { if (!document.hidden && !client.waiting()) client.load(); }, 30000);
}
main();
