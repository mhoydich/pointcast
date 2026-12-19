/*!
 * Spinning Ball. Pick a hat, then flick the ball to keep it spinning. Every
 * flick is a penny in that hat; a quick run of flicks goes in as one request.
 * The ball spins for the look of it. Nothing to win, nothing to keep up.
 */
import { createToy } from '/toys/toy.js';
import { $, RULE, GAMES, loadRounds, createSpinClient, buildPage, cardMode, followTheme, animate, hatFace, fmt } from '/whip-round/spin/spin.js';

const GAME = GAMES.find((g) => g.id === 'ball');

function ballFace(x, w, h) {
  x.fillStyle = '#fbf8f1'; x.fillRect(0, 0, w, h);
  const c = w / 2, r = w * 0.5;
  // a plain patchwork ball seen from above: a middle patch and a ring of five, with seams
  const pent = (cx, cy, rr, rot) => { x.beginPath(); for (let i = 0; i < 5; i++) { const a = rot + i * Math.PI * 2 / 5; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); x.fill(); };
  x.fillStyle = '#2a2730'; pent(c, c, r * 0.2, -Math.PI / 2);
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + Math.PI / 5 + i * Math.PI * 2 / 5; pent(c + Math.cos(a) * r * 0.62, c + Math.sin(a) * r * 0.62, r * 0.17, a + Math.PI); }
  x.strokeStyle = '#2a2730'; x.lineWidth = w * 0.012;
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; x.beginPath(); x.moveTo(c + Math.cos(a) * r * 0.2, c + Math.sin(a) * r * 0.2); x.lineTo(c + Math.cos(a) * r * 0.46, c + Math.sin(a) * r * 0.46); x.stroke(); }
  x.fillStyle = '#e0533d'; x.beginPath(); x.arc(c + r * 0.36, c - r * 0.06, r * 0.05, 0, 7); x.fill();   // a dot, so the spin shows
}
function fingerFace(x, w, h) {
  x.fillStyle = '#e8b892'; x.fillRect(0, 0, w, h);
  x.fillStyle = '#f2cdb0'; x.beginPath(); x.ellipse(w * 0.5, h * 0.42, w * 0.3, h * 0.24, 0, 0, 7); x.fill();
  x.fillStyle = '#f7e2d2'; x.beginPath(); x.ellipse(w * 0.5, h * 0.3, w * 0.18, h * 0.12, 0, 0, 7); x.fill();   // a fingernail
}

async function main() {
  const stage = document.getElementById('toy'); stage.classList.add('wr-stage');
  let data;
  try { data = await loadRounds(); } catch (e) { stage.textContent = 'The rounds could not be loaded. Try again in a moment.'; return; }
  const { rounds, spinTez, spinNote } = data, N = rounds.length;
  const card = new URLSearchParams(location.search).has('card');

  const toy = createToy({
    id: 'whip-spin-ball', mount: stage, title: GAME.title, hint: RULE, tilt: 40, room: 0.16, links: [],
    back: { label: 'Penny spins', href: '/whip-round/spin/' },
    palette: { day: { bg: '#f3ecde', bg2: '#e6d9bf', ink: '#16181d', accent: '#c2311f' }, night: { bg: '#141b2e', bg2: '#0c1120', ink: '#f3ecde', accent: '#e3a62a' } }
  });
  followTheme(toy, stage);

  let chosen = Math.max(0, Math.min(N - 1, Number(toy.store.get('hat', 0)) || 0));
  toy.add({ label: 'A fingertip', shape: 'dome', w: 0.9, d: 1.5, h: 0.3, x: 0, z: 0.55, color: '#e8b892', face: fingerFace, faceSize: 128, latch: false, enabled: false, voice: null, burst: false });
  const ball = toy.add({ label: 'Flick the ball', shape: 'dome', r: 1.45, h: 1.25, x: 0, z: -0.8, color: '#fbf8f1', face: ballFace, faceSize: 512, latch: false, voice: 'tom', note: 3, burst: false, data: 'ball' });
  const gap = Math.min(1.3, 6.2 / N), hz = 1.9;
  const hats = rounds.map((r, i) => toy.add({ label: 'Choose the hat for ' + r.title, shape: 'dome', r: Math.min(0.58, gap * 0.45), h: 0.34, x: (i - (N - 1) / 2) * gap, z: hz, color: '#20263a', face: hatFace(r, rounds, { chosen: i === chosen }), faceSize: 256, latch: false, voice: 'pop', note: i, data: i }));
  const paintHats = () => hats.forEach((h, i) => { toy.setFace(h, hatFace(rounds[i], rounds, { chosen: i === chosen })); });
  paintHats();

  if (card) { cardMode(GAME); if (ball.mesh) ball.mesh.rotation.y = 0.6; toy.ready(); return; }

  const extra = $('section', 'sp-pick');
  const pickLine = $('p', 'sp-pickline'); pickLine.setAttribute('aria-live', 'polite');
  const bFlick = $('button', 'wr-btn wr-btn--go', 'Flick the ball'); bFlick.type = 'button';
  const runLine = $('p', 'sp-pickline sp-run');
  extra.append(pickLine, bFlick, runLine);

  const client = createSpinClient(rounds, () => page.paint(), (t) => toy.say(t, 3600));
  const page = buildPage({ toy, game: GAME, rounds, spinTez, spinNote, client, extra,
    shareLine: () => 'Every flick of the ball is a penny in the hat.' });
  page.panel.querySelector('.sp-act').prepend(extra);
  const paintPick = () => { pickLine.textContent = 'Flicks go in the hat for ' + rounds[chosen].title + '. Tap another hat to change it.'; };

  /* the spin: each flick adds speed, which drains away. Frames run only while it turns. */
  let w = 0, angle = 0, running = false, run = 0, runTimer = 0;
  function go() {
    if (running || toy.still || !ball.mesh) return;
    running = true;
    animate((dt) => {
      angle += w * dt; w *= Math.pow(0.4, dt); if (w < 0.25) w = 0;
      ball.mesh.rotation.y = angle; toy.pulse(ball, 0);
      if (!w) { running = false; return false; }
      return true;
    });
  }
  function flick() {
    const r = rounds[chosen];
    if (!client.add(r.id)) return;
    w = Math.min(w + 4.5, 36); go();
    toy.burst(hats[chosen], 2); toy.pulse(hats[chosen], 0.12);
    run++; clearTimeout(runTimer); runTimer = setTimeout(() => { run = 0; runLine.textContent = ''; }, 2500);
    runLine.textContent = fmt(run) + (run === 1 ? ' flick' : ' flicks') + ' in a row, ' + fmt(run) + (run === 1 ? ' penny' : ' pennies') + ' for ' + r.short + '.';
  }

  toy.on('press', (it) => {
    if (it === ball) { flick(); return; }
    if (typeof it.data === 'number') { chosen = it.data; toy.store.set('hat', chosen); paintHats(); paintPick(); toy.say('Flicks go in the hat for ' + rounds[chosen].short + '.'); }
  });
  bFlick.addEventListener('click', () => toy.press(ball, true));

  if (new URLSearchParams(location.search).has('test')) window.__ball = { get w() { return w; }, get running() { return running; }, client };
  paintPick(); page.paint(); toy.ready();
  await client.load();
  setInterval(() => { if (!document.hidden && !client.waiting()) client.load(); }, 30000);
}
main();
