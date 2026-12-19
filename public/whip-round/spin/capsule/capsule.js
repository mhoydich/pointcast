/*!
 * Capsule Machine. Pick a hat, turn the crank: a penny goes in that hat and a
 * capsule rolls out with a sticker for your book. The book lives on this phone
 * and has no value. All the stickers are equally common. Nothing to win.
 */
import { createToy } from '/toys/toy.js';
import { $, RULE, GAMES, loadRounds, createSpinClient, buildPage, cardMode, followTheme, animate, rand, hatFace } from '/whip-round/spin/spin.js';
import { STICKERS, drawSticker } from '/whip-round/spin/capsule/stickers.js';

const GAME = GAMES.find((g) => g.id === 'capsule');
const SHELLS = ['#c2311f', '#1f3f8c', '#1d6a3b', '#e3a62a', '#141b2e', '#14594e'];

function globeFace(x, w, h) {
  x.fillStyle = '#c2311f'; x.fillRect(0, 0, w, h);
  const c = w / 2;
  x.fillStyle = '#e9f2f6'; x.beginPath(); x.arc(c, c, w * 0.44, 0, 7); x.fill();
  // capsules inside, seen from above, a fixed scatter
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 34; i++) {
    const a = rnd() * 7, d = Math.sqrt(rnd()) * w * 0.36, x0 = c + Math.cos(a) * d, y0 = c + Math.sin(a) * d, r = w * 0.055;
    x.fillStyle = SHELLS[i % SHELLS.length]; x.beginPath(); x.arc(x0, y0, r, 0, P2); x.fill();
    x.fillStyle = 'rgba(255,255,255,.75)'; x.beginPath(); x.arc(x0, y0, r, a, a + Math.PI); x.fill();
    x.strokeStyle = 'rgba(0,0,0,.18)'; x.lineWidth = w * 0.004; x.beginPath(); x.arc(x0, y0, r, 0, P2); x.stroke();
  }
  x.fillStyle = 'rgba(255,255,255,.38)'; x.beginPath(); x.ellipse(c - w * 0.15, c - w * 0.17, w * 0.13, w * 0.07, -0.6, 0, 7); x.fill();
  x.strokeStyle = '#16181d'; x.lineWidth = w * 0.03; x.beginPath(); x.arc(c, c, w * 0.45, 0, 7); x.stroke();
}
const P2 = Math.PI * 2;
function crankFace(x, w, h) {
  x.fillStyle = '#c9ccd4'; x.fillRect(0, 0, w, h);
  const c = w / 2;
  x.fillStyle = '#9aa0aa'; x.beginPath(); x.arc(c, c, w * 0.44, 0, 7); x.fill();
  x.fillStyle = '#5b606b'; x.fillRect(c - w * 0.06, c - w * 0.4, w * 0.12, w * 0.4);
  x.fillStyle = '#e0533d'; x.beginPath(); x.arc(c, c - w * 0.36, w * 0.1, 0, 7); x.fill();
  x.fillStyle = '#5b606b'; x.beginPath(); x.arc(c, c, w * 0.12, 0, 7); x.fill();
  x.fillStyle = '#2a2632'; x.font = '900 ' + Math.round(w * 0.11) + 'px ui-rounded, system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('TURN', c, c + w * 0.27);
}
function shellFace(color) {
  return (x, w, h) => {
    x.fillStyle = color; x.fillRect(0, 0, w, h);
    x.fillStyle = 'rgba(255,255,255,.72)'; x.fillRect(0, 0, w, h / 2);
    x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = w * 0.02; x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke();
    x.fillStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.ellipse(w * 0.35, h * 0.25, w * 0.12, h * 0.06, -0.4, 0, 7); x.fill();
  };
}

async function main() {
  const stage = document.getElementById('toy'); stage.classList.add('wr-stage');
  let data;
  try { data = await loadRounds(); } catch (e) { stage.textContent = 'The rounds could not be loaded. Try again in a moment.'; return; }
  const { rounds, spinTez, spinNote } = data, N = rounds.length;
  const card = new URLSearchParams(location.search).has('card');

  const toy = createToy({
    id: 'whip-spin-capsule', mount: stage, title: GAME.title, hint: RULE, tilt: 44, room: 0.16, links: [],
    back: { label: 'Penny spins', href: '/whip-round/spin/' },
    palette: { day: { bg: '#f3ecde', bg2: '#e6d9bf', ink: '#16181d', accent: '#c2311f' }, night: { bg: '#141b2e', bg2: '#0c1120', ink: '#f3ecde', accent: '#e3a62a' } }
  });
  followTheme(toy, stage);

  let chosen = Math.max(0, Math.min(N - 1, Number(toy.store.get('hat', 0)) || 0));
  const machine = toy.add({ label: 'The capsule machine', shape: 'dome', w: 3.1, d: 3.1, h: 1.5, x: -0.45, z: -1.0, color: '#c2311f', face: globeFace, faceSize: 512, latch: false, enabled: false, voice: null });
  const crank = toy.add({ label: 'Turn the crank', shape: 'dome', r: 0.62, h: 0.5, x: 1.85, z: -0.35, color: '#c9ccd4', face: crankFace, faceSize: 256, latch: false, voice: 'key', burst: false, data: 'crank' });
  const gap = Math.min(1.3, 6.2 / N), hz = 1.95;
  const hats = rounds.map((r, i) => toy.add({ label: 'Choose the hat for ' + r.title, shape: 'dome', r: Math.min(0.58, gap * 0.45), h: 0.34, x: (i - (N - 1) / 2) * gap, z: hz, color: '#20263a', face: hatFace(r, rounds, { chosen: i === chosen }), faceSize: 256, latch: false, voice: 'pop', note: i, data: i }));
  const paintHats = () => hats.forEach((h, i) => { toy.setFace(h, hatFace(rounds[i], rounds, { chosen: i === chosen })); });
  paintHats();

  if (card) {
    cardMode(GAME);
    toy.add({ label: 'A capsule', shape: 'dome', r: 0.48, h: 0.4, x: 0.95, z: 0.6, color: '#fff', face: (x, w, h) => drawSticker(x, 4, w, '#f3ecdc'), faceSize: 256, latch: false });
    toy.ready(); return;
  }

  /* the sticker book: kept on this phone, worth nothing, every sticker as common as every other */
  const book = Object.assign({}, toy.store.get('book', {}));
  const extra = $('section', 'sp-pick');
  const pickLine = $('p', 'sp-pickline'); pickLine.setAttribute('aria-live', 'polite');
  const bCrank = $('button', 'wr-btn wr-btn--go', 'Turn the crank'); bCrank.type = 'button';
  extra.append(pickLine, bCrank);
  const bookSec = $('section', 'sp-book'); bookSec.setAttribute('aria-label', 'Your sticker book');
  const bookHead = $('h2', '', 'Your sticker book');
  const bookCount = $('p', 'sp-booknote');
  const bookNote = $('p', 'sp-booknote', 'The book is kept on this phone only. Stickers have no value, nothing comes of collecting them, and all ' + STICKERS.length + ' are equally common.');
  const grid = $('ul', 'sp-grid'); const cells = [];
  STICKERS.forEach(([name], k) => {
    const li = $('li'); const c = $('canvas'); c.width = c.height = 120; const t = $('span');
    li.append(c, t); grid.appendChild(li); cells.push({ li, c, t, name });
  });
  bookSec.append(bookHead, bookCount, bookNote, grid);
  function paintBook(fresh) {
    let have = 0;
    cells.forEach((cell, k) => {
      const n = Number(book[k]) || 0, x = cell.c.getContext('2d');
      x.clearRect(0, 0, 120, 120);
      if (n) { have++; drawSticker(x, k, 120); cell.t.textContent = cell.name + (n > 1 ? ' ×' + n : ''); cell.c.setAttribute('aria-label', cell.name); cell.c.setAttribute('role', 'img'); }
      else { x.strokeStyle = 'rgba(0,0,0,.22)'; x.setLineDash([6, 6]); x.lineWidth = 3; x.beginPath(); x.arc(60, 60, 52, 0, 7); x.stroke(); x.setLineDash([]); cell.t.textContent = ''; cell.c.removeAttribute('role'); cell.c.setAttribute('aria-hidden', 'true'); }
      cell.li.classList.toggle('is-new', k === fresh);
    });
    bookCount.textContent = have ? have + ' of ' + STICKERS.length + ' kinds so far.' : 'Empty so far. Each turn of the crank adds one.';
  }

  const client = createSpinClient(rounds, () => page.paint(), (t) => toy.say(t, 3600));
  const page = buildPage({ toy, game: GAME, rounds, spinTez, spinNote, client, extra: bookSec,
    shareLine: () => 'Turn the crank, a penny goes in the hat and a sticker comes out.' });
  page.panel.querySelector('.sp-act').prepend(extra);
  const paintPick = () => { pickLine.textContent = 'Your penny goes in the hat for ' + rounds[chosen].title + '. Tap another hat to change it.'; };

  let busy = false, capsule = null;
  async function turn() {
    if (busy) return;
    if (client.left() <= 0) { toy.say('That is ' + client.st.limit + ' spins today, as many as one person can. Come back tomorrow.', 3600); return; }
    busy = true; bCrank.disabled = true;
    if (capsule) { toy.remove(capsule); capsule = null; }
    const r = rounds[chosen], k = Math.floor(rand() * STICKERS.length);
    const counted = client.add(r.id);
    if (!counted) { busy = false; bCrank.disabled = false; return; }
    toy.pulse(hats[chosen], 0.25); toy.burst(hats[chosen], 6);
    if (!toy.still && crank.mesh) {
      const a0 = crank.mesh.rotation.y;
      await animate((dt, t) => { const e = Math.min(1, t / 650); crank.mesh.rotation.y = a0 - P2 * (1 - Math.pow(1 - e, 2)); toy.pulse(crank, 0); if (e > 0.5) toy.pulse(machine, 0.015); return e < 1; });
      crank.mesh.rotation.y = 0;
    }
    capsule = toy.add({ label: 'Open the capsule', shape: 'dome', r: 0.48, h: 0.42, x: 0.95, z: 0.55, color: SHELLS[k % SHELLS.length], face: shellFace(SHELLS[k % SHELLS.length]), faceSize: 256, latch: false, voice: 'pop', note: 6, enter: true, data: { sticker: k, open: false } });
    toy.fit();
    toy.sound.play('pop', 3);
    const opened = capsule;
    const open = () => {
      if (!opened.data || opened.data.open) return;
      opened.data.open = true;
      toy.setFace(opened, (x, w, h) => drawSticker(x, k, w, '#f3ecdc')); toy.burst(opened, 8); toy.sound.play('chime');
      opened.button.textContent = 'Your sticker: ' + STICKERS[k][0].toLowerCase();
      book[k] = (Number(book[k]) || 0) + 1; toy.store.set('book', book); paintBook(k);
      toy.say(STICKERS[k][0] + ' for the book. A penny in the hat for ' + r.short + '.');
      window.__lastCapsule = { sticker: k, round: r.id };
    };
    opened.data.openIt = open;
    setTimeout(open, toy.still ? 0 : 700);
    busy = false; bCrank.disabled = false;
  }

  toy.on('press', (it) => {
    if (it === crank) { turn(); return; }
    if (typeof it.data === 'number') { chosen = it.data; toy.store.set('hat', chosen); paintHats(); paintPick(); toy.say('Pennies go in the hat for ' + rounds[chosen].short + '.'); return; }
    if (it.data && it.data.openIt) it.data.openIt();
  });
  bCrank.addEventListener('click', () => toy.press(crank, true));

  if (new URLSearchParams(location.search).has('test')) window.__capsule = { STICKERS, book, get chosen() { return chosen; } };
  paintPick(); paintBook(-1); page.paint(); toy.ready();
  await client.load();
  setInterval(() => { if (!document.hidden && !client.waiting()) client.load(); }, 30000);
}
main();
