/*!
 * Whip Round: one round page, built on the PointCast press-toy engine.
 *
 * Each round page carries only its own tags and <body data-round="...">.
 * Everything else (the chips, the hat, the meter, the plain words) is here,
 * and every number comes from /whip-round/rounds.json or /api/whip-round.
 *
 * A pledge is a show of hands. No money moves, no wallet connects, and
 * nobody owes anybody anything. Visitor-influenced values are only ever
 * written with textContent or canvas fillText.
 */
import { createToy } from '/toys/toy.js';

const ID = document.body.dataset.round;
const API = '/api/whip-round';
const MAX_ADD = 1000;                       // the most one "Put it in" can carry; the server says the same
const GRID_W = 40, GRID_H = 25, CELLS = GRID_W * GRID_H;

const PALETTES = {
  'match-ball': { day: { bg: '#eef4e6', bg2: '#cfe3bf', ink: '#1d2a1c', accent: '#f2b52c' }, night: { bg: '#14261b', bg2: '#0a140e', accent: '#f5c443' } },
  froggo: { day: { bg: '#e3f3ee', bg2: '#b8dfd2', ink: '#10283a', accent: '#5fbf4a' }, night: { bg: '#0f2430', bg2: '#07131a', accent: '#8ddc6f' } },
  'the-space': { day: { bg: '#eef0f6', bg2: '#cfd5e6', ink: '#1b2133', accent: '#4f7fe0' }, night: { bg: '#141a2c', bg2: '#090d18', accent: '#7fa4ff' } },
  'a-club': { day: { bg: '#f5ece2', bg2: '#e5cfb9', ink: '#2b1d16', accent: '#d9573b' }, night: { bg: '#2a1a16', bg2: '#150c0a', accent: '#ff8a5c' } },
  'premier-league': { day: { bg: '#eef1ea', bg2: '#d3dccb', ink: '#17202a', accent: '#d99a1e' }, night: { bg: '#10202a', bg2: '#081016', accent: '#f0b92e' } }
};
const CHIP = { 1: '#f3ede0', 5: '#e0533d', 10: '#3b7dd8', 100: '#2f9e6a', 1000: '#e2ad35' };
const HAT = '#3b3346';

/* ---------- small helpers ---------- */
const $ = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const fmt = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 });
/* Truncate, never round up, to the first two significant digits, so a sliver is never overstated. */
function sig(v) {
  if (!(v > 0)) return '0';
  if (v >= 100) return fmt(Math.floor(v));
  const d = Math.max(0, Math.ceil(-Math.log10(v)) + 1);
  const p = Math.pow(10, d);
  return (Math.floor(v * p + 1e-9) / p).toFixed(d).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
}
function pct(total, goal) { return sig(goal > 0 ? (total / goal) * 100 : 0) + '%'; }
/* whole tez stay whole; totals with penny spins show two places, as in 12.35 tez */
const tez = (n) => (Number.isInteger(+n) ? fmt(n) : Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })) + ' tez';
const people = (n) => fmt(n) + (n === 1 ? ' person' : ' people');

/* ---------- the meter: the goal as a pitch of 1,000 squares, then square one blown up ---------- */
export function meterLevels(total, goal) {
  let cell = goal / CELLS;
  const out = [{ cell, filled: total / cell }];
  while (total > 0 && out[out.length - 1].filled < 1 && out.length < 4) {
    cell = cell / CELLS;
    out.push({ cell, filled: total / cell });
  }
  return out;
}
function drawPitch(canvas, level, k, colors) {
  const cssW = Math.max(200, canvas.parentElement.clientWidth);
  const s = Math.floor(cssW / GRID_W), W = s * GRID_W, H = s * GRID_H, dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr; canvas.height = H * dpr; canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
  const x = canvas.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0);
  // grass in stripes (paints its own background)
  for (let c = 0; c < GRID_W; c += 4) { x.fillStyle = (c / 4) % 2 ? '#3f8f4f' : '#45995a'; x.fillRect(c * s, 0, 4 * s, H); }
  if (k > 0) { x.fillStyle = 'rgba(10,30,15,.18)'; x.fillRect(0, 0, W, H); }
  // filled squares, column by column from the left goal; a part-square fills from the bottom by its true fraction
  const full = Math.min(CELLS, Math.floor(level.filled)), part = level.filled >= CELLS ? 0 : level.filled - full;
  x.fillStyle = colors.fill;
  for (let i = 0; i < full; i++) { const c = Math.floor(i / GRID_H), r = i % GRID_H; x.fillRect(c * s, r * s, s, s); }
  if (part > 0 && full < CELLS) {
    const c = Math.floor(full / GRID_H), r = full % GRID_H, ph = Math.max(s * part, 0);
    x.fillRect(c * s, r * s + (s - ph), s, ph);
  }
  // the grid
  x.strokeStyle = 'rgba(255,255,255,.16)'; x.lineWidth = 1; x.beginPath();
  for (let c = 1; c < GRID_W; c++) { x.moveTo(c * s + 0.5, 0); x.lineTo(c * s + 0.5, H); }
  for (let r = 1; r < GRID_H; r++) { x.moveTo(0, r * s + 0.5); x.lineTo(W, r * s + 0.5); }
  x.stroke();
  if (k === 0) {   // a plain, generic pitch: touchlines, halfway line, centre circle, two boxes
    x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = Math.max(1.5, s * 0.22);
    const m = x.lineWidth / 2; x.strokeRect(m, m, W - 2 * m, H - 2 * m);
    x.beginPath(); x.moveTo(W / 2, 0); x.lineTo(W / 2, H); x.stroke();
    x.beginPath(); x.arc(W / 2, H / 2, H * 0.17, 0, Math.PI * 2); x.stroke();
    x.strokeRect(m, H * 0.22, W * 0.14, H * 0.56); x.strokeRect(W - m - W * 0.14, H * 0.22, W * 0.14, H * 0.56);
  } else {
    x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 2; x.strokeRect(1, 1, W - 2, H - 2);
  }
  // mark square one when the next panel blows it up
  if (colors.markFirst) { x.strokeStyle = colors.mark; x.lineWidth = Math.max(2, s * 0.3); x.strokeRect(1, 1, s + 1, s + 1); }
}

/* ---------- faces painted on the domes (each paints its own background) ---------- */
function chipFace(v) {
  return (x, w, h) => {
    const col = CHIP[v] || '#ddd', light = v === 1;
    x.fillStyle = col; x.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, R = w * 0.47;
    x.strokeStyle = light ? '#c84a3a' : '#fff8ea'; x.lineWidth = w * 0.07;
    for (let i = 0; i < 8; i++) { const a0 = (i / 8) * Math.PI * 2; x.beginPath(); x.arc(cx, cy, R * 0.86, a0, a0 + 0.32); x.stroke(); }
    x.fillStyle = light ? '#fffaf0' : 'rgba(255,250,240,.92)'; x.beginPath(); x.arc(cx, cy, R * 0.62, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#1d1a22'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const label = v >= 1000 ? '1k' : String(v);
    x.font = '900 ' + Math.round(w * (label.length > 2 ? 0.26 : 0.32)) + 'px ui-rounded, system-ui, sans-serif'; x.fillText(label, cx, cy - h * 0.035);
    x.font = '800 ' + Math.round(w * 0.11) + 'px ui-rounded, system-ui, sans-serif'; x.fillText('tez', cx, cy + h * 0.17);
  };
}
function icon(x, kind, cx, cy, r) {
  x.save(); x.lineCap = 'round'; x.lineJoin = 'round';
  if (kind === 'match-ball') {          // a plain ball
    x.fillStyle = '#fbf8f1'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
    x.fillStyle = '#2a2730'; x.beginPath();
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; x.lineTo(cx + Math.cos(a) * r * 0.36, cy + Math.sin(a) * r * 0.36); } x.closePath(); x.fill();
    x.strokeStyle = '#2a2730'; x.lineWidth = r * 0.08;
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; x.beginPath(); x.moveTo(cx + Math.cos(a) * r * 0.36, cy + Math.sin(a) * r * 0.36); x.lineTo(cx + Math.cos(a) * r * 0.95, cy + Math.sin(a) * r * 0.95); x.stroke(); }
  } else if (kind === 'froggo') {       // a frog on a lily pad, our own drawing
    x.fillStyle = '#4fae5c'; x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, r, 0.35, Math.PI * 2 - 0.05); x.closePath(); x.fill();
    x.fillStyle = '#8fd36a'; x.beginPath(); x.ellipse(cx, cy + r * 0.05, r * 0.55, r * 0.42, 0, 0, 7); x.fill();
    x.fillStyle = '#8fd36a'; [-1, 1].forEach((s) => { x.beginPath(); x.arc(cx + s * r * 0.3, cy - r * 0.32, r * 0.2, 0, 7); x.fill(); });
    x.fillStyle = '#fff'; [-1, 1].forEach((s) => { x.beginPath(); x.arc(cx + s * r * 0.3, cy - r * 0.34, r * 0.12, 0, 7); x.fill(); });
    x.fillStyle = '#1b2a22'; [-1, 1].forEach((s) => { x.beginPath(); x.arc(cx + s * r * 0.3, cy - r * 0.34, r * 0.06, 0, 7); x.fill(); });
    x.strokeStyle = '#2c6b37'; x.lineWidth = r * 0.06; x.beginPath(); x.arc(cx, cy + r * 0.02, r * 0.22, 0.3, Math.PI - 0.3); x.stroke();
  } else if (kind === 'a-club') {       // a goal frame and net
    x.strokeStyle = '#fbf8f1'; x.lineWidth = r * 0.13;
    x.beginPath(); x.moveTo(cx - r, cy + r * 0.55); x.lineTo(cx - r, cy - r * 0.45); x.lineTo(cx + r, cy - r * 0.45); x.lineTo(cx + r, cy + r * 0.55); x.stroke();
    x.lineWidth = r * 0.04; x.globalAlpha = 0.7;
    for (let i = 1; i < 6; i++) { const gx = cx - r + i * r / 3; x.beginPath(); x.moveTo(gx, cy - r * 0.45); x.lineTo(gx, cy + r * 0.55); x.stroke(); }
    for (let j = 1; j < 4; j++) { const gy = cy - r * 0.45 + j * r / 4; x.beginPath(); x.moveTo(cx - r, gy); x.lineTo(cx + r, gy); x.stroke(); }
  } else if (kind === 'the-space') {   // a plain shopfront with a blank sign, our own drawing
    x.fillStyle = '#e9e2d3'; x.fillRect(cx - r, cy - r * 0.62, r * 2, r * 1.3);
    x.fillStyle = '#fbf8f1'; x.fillRect(cx - r * 0.86, cy - r * 0.52, r * 1.72, r * 0.34);      // the blank sign
    x.fillStyle = '#9fc3e6'; x.fillRect(cx - r * 0.86, cy - r * 0.08, r * 0.62, r * 0.66); x.fillRect(cx + r * 0.24, cy - r * 0.08, r * 0.62, r * 0.66);
    x.fillStyle = '#5b4a3a'; x.fillRect(cx - r * 0.18, cy - r * 0.08, r * 0.36, r * 0.7);         // the door
    x.strokeStyle = '#5b4a3a'; x.lineWidth = r * 0.06; x.strokeRect(cx - r, cy - r * 0.62, r * 2, r * 1.3);
  } else {                              // a whole pitch
    x.fillStyle = '#45995a'; x.fillRect(cx - r, cy - r * 0.64, r * 2, r * 1.28);
    x.strokeStyle = '#fbf8f1'; x.lineWidth = r * 0.07; x.strokeRect(cx - r, cy - r * 0.64, r * 2, r * 1.28);
    x.beginPath(); x.moveTo(cx, cy - r * 0.64); x.lineTo(cx, cy + r * 0.64); x.stroke();
    x.beginPath(); x.arc(cx, cy, r * 0.24, 0, 7); x.stroke();
    x.strokeRect(cx - r, cy - r * 0.3, r * 0.3, r * 0.6); x.strokeRect(cx + r * 0.7, cy - r * 0.3, r * 0.3, r * 0.6);
  }
  x.restore();
}
function hatFace(kind, hand) {
  return (x, w, h) => {
    x.fillStyle = HAT; x.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    x.fillStyle = '#4a4158'; x.beginPath(); x.arc(cx, cy, w * 0.47, 0, 7); x.fill();
    x.fillStyle = '#2a2433'; x.beginPath(); x.arc(cx, cy, w * 0.33, 0, 7); x.fill();    // the opening
    x.strokeStyle = '#c9a24a'; x.lineWidth = w * 0.025; x.beginPath(); x.arc(cx, cy, w * 0.345, 0, 7); x.stroke();   // a hatband
    const total = hand.reduce((a, b) => a + b, 0);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    if (!total) {
      icon(x, kind, cx, cy - h * 0.05, w * 0.17);
      x.fillStyle = '#efe6d6'; x.font = '800 ' + Math.round(w * 0.06) + 'px ui-rounded, system-ui, sans-serif'; x.fillText('THE HAT', cx, cy + h * 0.2);
      return;
    }
    // the chips in your hand, hovering round the brim
    const n = Math.min(hand.length, 24);
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i / Math.max(n, 12)) * Math.PI * 2, rr = w * 0.405;
      x.fillStyle = CHIP[hand[hand.length - 1 - i]] || '#ddd'; x.beginPath(); x.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, w * 0.045, 0, 7); x.fill();
      x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = w * 0.006; x.stroke();
    }
    x.fillStyle = '#fff6e4'; const t = fmt(total);
    x.font = '900 ' + Math.round(w * (t.length > 4 ? 0.12 : 0.16)) + 'px ui-rounded, system-ui, sans-serif'; x.fillText(t, cx, cy - h * 0.03);
    x.font = '800 ' + Math.round(w * 0.055) + 'px ui-rounded, system-ui, sans-serif'; x.fillText('TEZ · TAP TO PUT IN', cx, cy + h * 0.13);
  };
}

/* ---------- the page ---------- */
async function main() {
  let all = null;
  try { const r = await fetch('/whip-round/rounds.json', { cache: 'no-cache' }); if (r.ok) all = await r.json(); } catch (e) { /* below */ }
  const round = all && Array.isArray(all.rounds) && all.rounds.find((r) => r.id === ID);
  if (!round) { document.getElementById('toy').textContent = 'This round could not be loaded. Try again in a moment.'; return; }
  const rounds = all.rounds.slice().sort((a, b) => a.n - b.n);
  const goal = Number(round.goalTez) || 1;
  const chips = (round.chips || [1]).slice().sort((a, b) => a - b);
  const card = new URLSearchParams(location.search).has('card');

  /* page shell around the toy */
  const page = document.querySelector('.wr-page') || document.body;
  const stage = document.getElementById('toy'); stage.classList.add('wr-stage');
  const panel = $('div', 'wr-panel');
  page.appendChild(panel);

  const toy = createToy({
    id: 'whip-round', mount: stage, title: round.title, hint: round.line, tilt: 38, room: 0.18,
    back: { label: 'Whip Round', href: '/whip-round/' }, links: [], palette: PALETTES[ID] || PALETTES['match-ball']
  });
  const paintTheme = () => {
    const cs = getComputedStyle(stage);
    ['--toy-bg', '--toy-bg2', '--toy-ink', '--toy-accent'].forEach((v) => document.documentElement.style.setProperty(v, cs.getPropertyValue(v)));
    document.body.classList.toggle('wr-night', toy.night);
  };
  toy.on('theme', paintTheme); paintTheme();

  /* the chips and the hat */
  const gap = 1.42, row = chips.length;
  const chipItems = chips.map((v, i) => toy.add({
    label: 'Pick up a ' + fmt(v) + ' tez chip', shape: 'dome', r: 0.64, h: 0.34, x: (i - (row - 1) / 2) * gap, z: 1.55,
    color: CHIP[v], face: chipFace(v), faceSize: 256, latch: false, voice: 'key', note: i, data: v
  }));
  let hand = [];
  const hat = toy.add({ label: 'Put your hand in the hat', shape: 'dome', w: 2.7, d: 2.7, h: 0.82, x: 0, z: -0.95, color: HAT, face: hatFace(ID, hand), faceSize: 512, latch: false, voice: 'pop', note: 2, buzz: 14, data: 'hat' });

  /* state */
  let sid = toy.store.get('sid', '');
  if (!/^[\w-]{12,64}$/.test(sid)) { sid = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join(''); toy.store.set('sid', sid); }
  const soloKey = 'solo:' + ID;
  const st = { spins: 0, mine: 0, tez: 0, people: 0, cap: Number(round.perPersonTez) || MAX_ADD, solo: false, loaded: false, busy: false, addr: !!toy.store.get('addr:' + ID, false) };
  const handTotal = () => hand.reduce((a, b) => a + b, 0);
  const room = () => Math.max(0, st.cap - st.mine);

  /* ----- panel: actions ----- */
  const act = $('section', 'wr-act'); act.setAttribute('aria-label', 'Your pledge');
  const handLine = $('p', 'wr-hand'); handLine.setAttribute('aria-live', 'polite');
  const btns = $('div', 'wr-btns');
  const bPut = $('button', 'wr-btn wr-btn--go', 'Put it in'); bPut.type = 'button';
  const bEmpty = $('button', 'wr-btn wr-btn--ghost', 'Empty my hand'); bEmpty.type = 'button';
  btns.append(bPut, bEmpty);
  const mineRow = $('div', 'wr-mine');
  const mineLine = $('p', 'wr-mine-line');
  const bTake = $('button', 'wr-btn wr-btn--ghost', 'Take mine back'); bTake.type = 'button';
  mineRow.append(mineLine, bTake);
  const soloLine = $('p', 'wr-solo', 'The shared board is not reachable, so this round is playing on this phone only. Nothing you put in here is counted anywhere else.'); soloLine.hidden = true;
  const spinLink = $('p', 'wr-spinlink'); const sl = $('a', '', 'Or chip in a penny a spin. Nothing to win.'); sl.href = '/whip-round/spin/'; spinLink.appendChild(sl);
  act.append(handLine, btns, mineRow, soloLine, spinLink);

  /* ----- panel: plain words, in plain sight ----- */
  const plain = $('section', 'wr-plain'); plain.setAttribute('aria-label', 'Plain words');
  plain.append($('h2', '', 'Plain words'),
    $('p', '', 'A pledge is a show of hands. No money moves and no wallet connects. Nobody owes anybody anything.'),
    $('p', '', 'This is not an offer to sell anything, and there is no promise that ' + round.short + ' gets bought.'));
  if (ID === 'the-space') plain.appendChild($('p', '', 'Nobody has asked the owner, the broker or the City. This is neighbours raising a hand.'));

  /* ----- panel: the meter ----- */
  const meter = $('section', 'wr-meter'); meter.setAttribute('aria-label', 'How far along');
  const mH = $('h2', '', 'How far along');
  const mBig = $('p', 'wr-big'); const mTez = $('b'), mPeople = $('span');
  mBig.append(mTez, $('span', '', ' pledged by '), mPeople);
  const mGoal = $('p', 'wr-goal');
  const figs = $('div', 'wr-figs');
  const mNote = $('p', 'wr-note');
  const mSpins = $('p', 'wr-spins');
  meter.append(mH, mBig, mSpins, mGoal, figs, mNote);
  if (typeof round.sourceUrl === 'string' && /^https:\/\//.test(round.sourceUrl)) {
    const src = $('p', 'wr-note'); const a = $('a', '', 'The listing'); a.href = round.sourceUrl; a.rel = 'noopener noreferrer nofollow'; src.appendChild(a); meter.appendChild(src);
  }

  /* ----- panel: optional address ----- */
  const addr = $('details', 'wr-addr');
  const sum = $('summary', '', 'Add a Tezos address (optional)');
  const aWhy = $('p', '', 'So the round can reach you if it ever opens for real. It is kept with your pledge, never shown on this site, and deleted when you take your pledge back. Nothing is sent to it.');
  const aLab = $('label', 'wr-addr-label', 'Your Tezos address');
  const aIn = $('input', 'wr-addr-in'); aIn.type = 'text'; aIn.autocomplete = 'off'; aIn.spellcheck = false; aIn.maxLength = 36; aIn.placeholder = 'tz1…'; aIn.setAttribute('autocapitalize', 'off'); aIn.setAttribute('autocorrect', 'off');
  aLab.appendChild(aIn);
  const aBtns = $('div', 'wr-btns');
  const aSave = $('button', 'wr-btn wr-btn--go', 'Save address'); aSave.type = 'button';
  const aDel = $('button', 'wr-btn wr-btn--ghost', 'Remove it'); aDel.type = 'button';
  aBtns.append(aSave, aDel);
  const aMsg = $('p', 'wr-addr-msg'); aMsg.setAttribute('aria-live', 'polite');
  addr.append(sum, aWhy, aLab, aBtns, aMsg);

  /* ----- panel: tell someone, the ladder, where this stands ----- */
  const tell = $('section', 'wr-tell');
  const bTell = $('button', 'wr-btn wr-btn--go wr-btn--wide', 'Tell someone'); bTell.type = 'button';
  tell.appendChild(bTell);

  const stand = $('section', 'wr-stand'); stand.setAttribute('aria-label', 'Where this stands');
  stand.appendChild($('h2', '', 'Where this stands'));
  const ol = $('ol', 'wr-steps');
  [['Pledges, a show of hands.', 'Live now.', 'is-live'], ['A refund-if-we-miss contract on Tezos.', 'Written and in testing.', ''], ['Real tez.', 'Not switched on, and it will not be until the legal homework is done.', '']]
    .forEach(([a, b, c]) => { const li = $('li', c); li.append($('b', '', a + ' '), $('span', '', b)); ol.appendChild(li); });
  stand.appendChild(ol);

  const ladder = $('nav', 'wr-ladder'); ladder.setAttribute('aria-label', 'The rounds');
  ladder.appendChild($('h2', '', 'The ladder'));
  const ul = $('ul', '');
  rounds.forEach((r) => { const li = $('li'); const a = $('a', r.id === ID ? 'is-here' : '', r.n + '. ' + r.title); a.href = '/whip-round/' + r.id + '/'; if (r.id === ID) a.setAttribute('aria-current', 'page'); li.appendChild(a); ul.appendChild(li); });
  ladder.appendChild(ul);
  const more = $('p', 'wr-more');
  const l1 = $('a', '', 'All rounds'); l1.href = '/whip-round/';
  const l2 = $('a', '', 'The research'); l2.href = '/whip-round/research/';
  const l3 = $('a', '', 'The contract'); l3.href = '/whip-round/contract/';
  const l4 = $('a', '', 'Penny spins'); l4.href = '/whip-round/spin/';
  more.append(l1, l4, l2, l3);
  ladder.appendChild(more);

  const foot = $('footer', 'wr-foot');
  foot.append($('p', '', 'Whip Round is an experiment by Mike Hoydich on pointcast.xyz. Built by AI agents.'),
    $('p', '', 'Pledges are counted in tez, the currency of the Tezos blockchain, and stay on this page.'));

  panel.append(act, plain, meter, addr, tell, stand, ladder, foot);

  /* ----- paint ----- */
  let lastFigKey = '';
  function paintMeter() {
    mTez.textContent = tez(st.tez); mPeople.textContent = people(st.people) + (st.solo ? ' (this phone only)' : '');
    mSpins.textContent = st.spins > 0 ? 'Including ' + fmt(st.spins) + (st.spins === 1 ? ' penny spin.' : ' penny spins.') : '';
    mGoal.textContent = 'Goal: ' + tez(goal) + '. That is ' + pct(st.tez, goal) + ' of the way' + (st.tez >= goal ? '. The hat has reached the goal. A show of hands still buys nothing by itself.' : '.');
    mNote.textContent = (round.goalNote ? 'Where the goal comes from: ' + round.goalNote + ' ' : '') + 'One person can pledge up to ' + tez(st.cap) + ' to this round.';
    const lv = meterLevels(st.tez, goal);
    const key = lv.map((l) => l.filled.toFixed(6)).join('|') + ':' + figs.clientWidth + ':' + toy.night;
    if (key === lastFigKey) return; lastFigKey = key;
    figs.textContent = '';
    lv.forEach((l, k) => {
      const f = $('figure', 'wr-fig'); const c = $('canvas', 'wr-pitch'); c.setAttribute('role', 'img');
      const cap = $('figcaption');
      const filled = Math.min(l.filled, CELLS);
      const what = k === 0
        ? 'The whole goal as a pitch of 1,000 squares. One square is ' + (l.cell >= 1 ? tez(l.cell) : (Math.round(l.cell * 1000) / 1000) + ' tez') + '.'
        : (k === 1 ? 'Square one, blown up' : 'That first small square, blown up again') + ': 1,000 smaller squares of ' + (l.cell >= 1 ? tez(l.cell) : sig(l.cell) + ' tez') + ' each.';
      const filledText = filled >= 1 ? 'Filled: ' + sig(filled) + (filled === 1 ? ' square.' : ' squares.') : filled > 0 ? 'Filled: ' + sig(filled) + ' of one square.' : 'Filled: none yet.';
      cap.textContent = what + ' ' + filledText + (k < lv.length - 1 ? ' Square one is outlined; the next picture blows it up.' : '');
      c.setAttribute('aria-label', what + ' ' + filledText);
      f.append(c, cap); figs.appendChild(f);
      requestAnimationFrame(() => drawPitch(c, l, k, { fill: '#ffd84a', mark: '#ffffff', markFirst: k < lv.length - 1 }));
    });
  }
  function paint() {
    const ht = handTotal();
    handLine.textContent = ht ? 'In your hand: ' + tez(ht) + '. Nothing is sent until you put it in.' : 'Tap the chips to pick some up, then put them in the hat.';
    toy.setStatus(ht ? 'In your hand: ' + tez(ht) : st.mine ? 'Yours in the hat: ' + tez(st.mine) : '');
    bPut.disabled = st.busy || !ht; bEmpty.disabled = st.busy || !ht;
    mineLine.textContent = st.mine ? 'You have ' + tez(st.mine) + ' in the hat' + (st.solo ? ' on this phone.' : '.') + ' You can take it back any time.' : 'You have nothing in the hat yet.';
    bTake.hidden = !st.mine; bTake.disabled = st.busy;
    soloLine.hidden = !st.solo;
    chipItems.forEach((c) => toy.enable(c, !st.busy));
    aSave.disabled = aDel.disabled = st.busy || st.solo || !st.mine;
    if (st.solo) aMsg.textContent = 'Addresses need the shared board, which is not reachable right now.';
    else if (!st.mine) aMsg.textContent = 'Put something in the hat first; an address rides along with a pledge.';
    else if (!aMsg.dataset.sticky) aMsg.textContent = st.addr ? 'An address is on file with your pledge.' : '';
    aDel.hidden = !st.addr;
    paintMeter(); toy.fit();
  }
  function redrawHat() { toy.setFace(hat, hatFace(ID, hand)); }

  /* ----- talking to the board ----- */
  function soloLoad() { st.solo = true; st.spins = 0; st.mine = Number(toy.store.get(soloKey, 0)) || 0; st.tez = st.mine; st.people = st.mine ? 1 : 0; st.cap = Number(round.perPersonTez) || MAX_ADD; }
  function take(b) {
    if (!b || typeof b.tez !== 'number') return false;
    st.tez = b.tez; st.people = b.people || 0; if (typeof b.cap === 'number') st.cap = b.cap;
    st.spins = typeof b.spins === 'number' ? b.spins : 0;
    if (typeof b.mine === 'number') st.mine = b.mine;
    if (typeof b.addressOnFile === 'boolean') { st.addr = b.addressOnFile; toy.store.set('addr:' + ID, st.addr); }
    return true;
  }
  async function sync() {
    if (st.solo || document.hidden || st.busy) return;
    try {
      const r = await fetch(API + '?id=' + encodeURIComponent(ID) + '&sid=' + encodeURIComponent(sid), { cache: 'no-store' });
      if (!r.ok || !take(await r.json())) throw 0;
    } catch (e) { soloLoad(); }
    st.loaded = true; paint();
  }
  async function post(body) {
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ id: ID, sid }, body)) });
    let b = null; try { b = await r.json(); } catch (e) { /* not ours */ }
    if (!b || (b.ok === undefined)) throw new Error('unreachable');
    if (r.status === 503) throw new Error('unreachable');
    return { status: r.status, b };
  }

  /* ----- play ----- */
  toy.on('press', async (it) => {
    if (it.data === 'hat') { putIn(); return; }
    const v = it.data, ht = handTotal();
    if (ht + v > room()) {
      toy.say(room() <= 0 ? 'You have put in as much as one person can for this round.' : ht >= room() ? 'Your hand is full. Put it in first.' : 'That chip would take you past ' + tez(room()) + '. Try a smaller one.', 2600);
      return;
    }
    hand.push(v); redrawHat(); toy.pulse(hat, 0.08); paint();
  });
  async function putIn() {
    const ht = handTotal();
    if (!ht) { toy.say('Pick up some chips first.'); return; }
    if (st.busy) return;
    if (st.solo) { st.mine += ht; toy.store.set(soloKey, st.mine); st.tez = st.mine; st.people = 1; landed(ht); return; }
    st.busy = true; paint();
    let sent = 0;
    try {
      // the board takes up to 1,000 tez per request, so a big handful goes in as a few
      while (sent < ht) {
        const part = Math.min(MAX_ADD, ht - sent);
        const { b } = await post({ add: part });
        take(b);
        if (!b.ok) { toy.say((sent ? tez(sent) + ' went in. ' : '') + (b.message || 'That did not go in.'), 3600); break; }
        sent += part;
      }
      st.busy = false;
      if (sent === ht) landed(ht);
      else { dropFromHand(sent); paint(); }
    } catch (e) {
      st.busy = false;
      if (sent) { dropFromHand(sent); toy.say(tez(sent) + ' went in, then the board stopped answering. The rest is still in your hand.', 3600); paint(); return; }
      soloLoad(); st.mine += ht; toy.store.set(soloKey, st.mine); st.tez = st.mine; st.people = 1; landed(ht);
    }
  }
  /* after a partial put, the hand holds what did not go in, made up again from the tray's chips */
  function dropFromHand(amount) {
    let left = handTotal() - amount; const keep = [];
    chips.slice().reverse().forEach((v) => { while (left >= v) { keep.push(v); left -= v; } });
    hand = keep; redrawHat();
  }
  function landed(ht) {
    hand = []; redrawHat(); toy.burst(hat, 12); toy.sound.play('chime');
    toy.say(tez(ht) + ' in the hat. A show of hands, nothing more.', 2600); paint();
  }
  bPut.addEventListener('click', () => { toy.press(hat, true); });
  bEmpty.addEventListener('click', () => { hand = []; redrawHat(); toy.say('Back on the tray.'); paint(); });
  bTake.addEventListener('click', async () => {
    if (!st.mine || st.busy) return;
    if (st.solo) { st.mine = 0; toy.store.set(soloKey, 0); st.tez = 0; st.people = 0; toy.say('Taken back. Nothing was owed either way.'); paint(); return; }
    st.busy = true; paint();
    try { const { b } = await post({ take: true }); st.busy = false; if (b.ok) { take(b); st.addr = false; toy.store.set('addr:' + ID, false); toy.say('Taken back. Nothing was owed either way.', 2600); } else toy.say(b.message || 'That did not work. Try again.'); }
    catch (e) { st.busy = false; toy.say('The board is not reachable. Try again in a moment.'); }
    paint();
  });
  async function sendAddress(value) {
    if (st.busy || st.solo || !st.mine) return;
    const v = value.trim();
    if (v && !/^tz[1-4][1-9A-HJ-NP-Za-km-z]{33}$/.test(v)) { aMsg.dataset.sticky = '1'; aMsg.textContent = 'That does not look like a Tezos address. They start tz1, tz2, tz3 or tz4 and are 36 characters long.'; return; }
    st.busy = true; paint();
    try {
      const { b } = await post({ address: v }); st.busy = false;
      aMsg.dataset.sticky = '1';
      if (b.ok) { take(b); aIn.value = ''; aMsg.textContent = v ? 'Saved. It stays with your pledge and is never shown here.' : 'Removed.'; }
      else aMsg.textContent = b.message || 'That did not save.';
    } catch (e) { st.busy = false; aMsg.dataset.sticky = '1'; aMsg.textContent = 'The board is not reachable. Try again in a moment.'; }
    paint();
  }
  aSave.addEventListener('click', () => sendAddress(aIn.value));
  aIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendAddress(aIn.value); });
  aIn.addEventListener('input', () => { delete aMsg.dataset.sticky; });
  aDel.addEventListener('click', () => sendAddress(''));
  bTell.addEventListener('click', () => {
    const p = pct(st.tez, goal);
    const text = (st.mine ? 'I put ' + tez(st.mine) + ' in the hat for ' + round.short + '. ' : 'A whip-round for ' + round.short + ': ') + p + ' there. Pledges only, no money moves.' + (ID === 'the-space' ? ' Nobody has asked the owner; this is neighbours raising a hand.' : '');
    toy.send({ title: 'Whip Round · ' + round.title, text, url: location.origin + '/whip-round/' + ID + '/' });
  });

  /* ----- go ----- */
  if (card) {
    document.body.classList.add('wr-card');
    const over = $('div', 'wr-cardtext');
    over.append($('p', 'wr-cardkick', 'Whip Round · rung ' + round.n + ' of ' + rounds.length), $('h1', '', round.title), $('p', 'wr-cardline', 'Everyone chips in a little. A pledge board on Tezos.'), $('p', 'wr-cardsmall', 'Pledges only. No money moves.'));
    document.body.appendChild(over);
    toy.ready(); return;
  }
  soloLoad(); st.solo = false; st.tez = 0; st.people = 0; st.mine = 0;   // reset; sync decides
  paint(); toy.ready();
  await sync();
  setInterval(sync, 20000);
  document.addEventListener('visibilitychange', sync);
  let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { lastFigKey = ''; paintMeter(); }, 150); });
  toy.on('theme', () => { lastFigKey = ''; paintMeter(); });
}

main();
