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
import * as P from '/whip-round/poster.js';

const ID = document.body.dataset.round;
const API = '/api/whip-round';
const MAX_ADD = 1000;                       // the most one "Put it in" can carry; the server says the same
const GRID_W = 40, GRID_H = 25, CELLS = GRID_W * GRID_H;

/* the poster palette by day; the floodlights by night */
const DAY = { bg: '#f3ecde', bg2: '#e6d9bf', ink: '#16181d' };
const NIGHT = { bg: '#141b2e', bg2: '#0c1120', ink: '#f3ecde' };
const PALETTES = {
  'match-ball': { day: Object.assign({ accent: '#1d6a3b' }, DAY), night: Object.assign({ accent: '#e3a62a' }, NIGHT) },
  froggo: { day: Object.assign({ accent: '#14594e' }, DAY), night: Object.assign({ accent: '#5ea83a' }, NIGHT) },
  'the-space': { day: Object.assign({ accent: '#1f3f8c' }, DAY), night: Object.assign({ accent: '#e3a62a' }, NIGHT) },
  'a-club': { day: Object.assign({ accent: '#1f3f8c' }, DAY), night: Object.assign({ accent: '#e3a62a' }, NIGHT) },
  'premier-league': { day: Object.assign({ accent: '#c2311f' }, DAY), night: Object.assign({ accent: '#e3a62a' }, NIGHT) }
};
const CHIP = { 1: P.C.paper, 5: P.C.signal, 10: P.C.blue, 100: P.C.pitch, 1000: P.C.mustard };
const HAT = '#20263a';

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
  const cssW = Math.max(200, canvas.parentElement.clientWidth - 11);
  const s = Math.floor(cssW / GRID_W), W = s * GRID_W, H = s * GRID_H, dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr; canvas.height = H * dpr; canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
  const x = canvas.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0);
  // grass in flat stripes (paints its own background)
  for (let c = 0; c < GRID_W; c += 4) { x.fillStyle = (c / 4) % 2 ? P.C.grass : P.C.pitch; x.fillRect(c * s, 0, 4 * s, H); }
  if (k > 0) { x.fillStyle = 'rgba(20,27,46,.35)'; x.fillRect(0, 0, W, H); }
  // filled squares, column by column from the left goal; a part-square fills from the bottom by its true fraction
  const full = Math.min(CELLS, Math.floor(level.filled)), part = level.filled >= CELLS ? 0 : level.filled - full;
  x.fillStyle = colors.fill;
  for (let i = 0; i < full; i++) { const c = Math.floor(i / GRID_H), r = i % GRID_H; x.fillRect(c * s, r * s, s, s); }
  if (part > 0 && full < CELLS) {
    const c = Math.floor(full / GRID_H), r = full % GRID_H, ph = Math.max(s * part, 0);
    x.fillRect(c * s, r * s + (s - ph), s, ph);
  }
  // the grid
  x.strokeStyle = 'rgba(243,236,222,.16)'; x.lineWidth = 1; x.beginPath();
  for (let c = 1; c < GRID_W; c++) { x.moveTo(c * s + 0.5, 0); x.lineTo(c * s + 0.5, H); }
  for (let r = 1; r < GRID_H; r++) { x.moveTo(0, r * s + 0.5); x.lineTo(W, r * s + 0.5); }
  x.stroke();
  if (k === 0) {   // a plain, generic pitch: touchlines, halfway line, centre circle, two boxes
    x.strokeStyle = P.C.paper; x.lineWidth = Math.max(1.5, s * 0.22);
    const m = x.lineWidth / 2; x.strokeRect(m, m, W - 2 * m, H - 2 * m);
    x.beginPath(); x.moveTo(W / 2, 0); x.lineTo(W / 2, H); x.stroke();
    x.beginPath(); x.arc(W / 2, H / 2, H * 0.17, 0, Math.PI * 2); x.stroke();
    x.strokeRect(m, H * 0.22, W * 0.14, H * 0.56); x.strokeRect(W - m - W * 0.14, H * 0.22, W * 0.14, H * 0.56);
  } else {
    x.strokeStyle = P.C.paper; x.lineWidth = 2; x.strokeRect(1, 1, W - 2, H - 2);
  }
  // mark square one when the next panel blows it up
  if (colors.markFirst) { x.strokeStyle = colors.mark; x.lineWidth = Math.max(2, s * 0.3); x.strokeRect(1, 1, s + 1, s + 1); }
}

/* ---------- faces painted on the domes (each paints its own background) ---------- */
function chipFace(v) {
  return (x, w, h) => {
    const col = CHIP[v] || '#ddd', light = v === 1 || v === 1000;
    x.fillStyle = col; x.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, R = w * 0.47;
    x.strokeStyle = light ? P.C.signal : P.C.paper; x.lineWidth = w * 0.08;
    for (let i = 0; i < 8; i++) { const a0 = (i / 8) * Math.PI * 2; x.beginPath(); x.arc(cx, cy, R * 0.84, a0, a0 + 0.34); x.stroke(); }
    x.fillStyle = P.C.paper; x.beginPath(); x.arc(cx, cy, R * 0.62, 0, Math.PI * 2); x.fill();
    x.strokeStyle = P.C.ink; x.lineWidth = w * 0.03; x.stroke();
    x.beginPath(); x.arc(cx, cy, R * 0.99, 0, Math.PI * 2); x.lineWidth = w * 0.04; x.stroke();
    x.fillStyle = P.C.ink; x.textAlign = 'center'; x.textBaseline = 'middle';
    const label = v >= 1000 ? '1k' : String(v);
    x.font = '900 ' + Math.round(w * (label.length > 2 ? 0.26 : 0.32)) + 'px ' + P.FONT; x.fillText(label, cx, cy - h * 0.035);
    x.font = '800 ' + Math.round(w * 0.1) + 'px ' + P.MONO; x.fillText('TEZ', cx, cy + h * 0.17);
  };
}
function hatFace(kind, hand) {
  return (x, w, h) => {
    x.fillStyle = HAT; x.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    x.fillStyle = P.C.signal; x.beginPath(); x.arc(cx, cy, w * 0.47, 0, 7); x.fill();                   // the brim
    x.strokeStyle = P.C.ink; x.lineWidth = w * 0.014; x.stroke();
    x.fillStyle = P.C.ink; x.beginPath(); x.arc(cx, cy, w * 0.36, 0, 7); x.fill();                      // the band
    x.fillStyle = HAT; x.beginPath(); x.arc(cx, cy, w * 0.32, 0, 7); x.fill();                          // the opening
    const total = hand.reduce((a, b) => a + b, 0);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    if (!total) {
      P.icon(x, kind, cx, cy - h * 0.05, w * 0.15);
      x.fillStyle = P.C.paper; x.font = '800 ' + Math.round(w * 0.05) + 'px ' + P.MONO; x.fillText('THE HAT', cx, cy + h * 0.19);
      return;
    }
    // the chips in your hand, hovering round the brim
    const n = Math.min(hand.length, 24);
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (i / Math.max(n, 12)) * Math.PI * 2, rr = w * 0.415;
      x.fillStyle = CHIP[hand[hand.length - 1 - i]] || '#ddd'; x.beginPath(); x.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, w * 0.045, 0, 7); x.fill();
      x.strokeStyle = P.C.ink; x.lineWidth = w * 0.008; x.stroke();
    }
    x.fillStyle = P.C.paper; const t = fmt(total);
    x.font = '900 ' + Math.round(w * (t.length > 4 ? 0.12 : 0.16)) + 'px ' + P.FONT; x.fillText(t, cx, cy - h * 0.03);
    x.font = '800 ' + Math.round(w * 0.045) + 'px ' + P.MONO; x.fillText('TEZ · TAP TO PUT IN', cx, cy + h * 0.13);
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

  const shareText = () => {
    const p = pct(st.tez, goal);
    return (st.mine ? 'I put ' + tez(st.mine) + ' in the hat for ' + round.short + '. ' : 'A whip-round for ' + round.short + ': ') + p + ' there. Pledges only, no money moves.' + (ID === 'the-space' ? ' Nobody has asked the owner; this is neighbours raising a hand.' : '');
  };
  const shareData = () => ({ title: 'Whip Round · ' + round.title, text: shareText(), url: location.origin + '/whip-round/' + ID + '/' });

  /* link-preview mode: the poster alone, with the goal rather than a passing total */
  if (card) {
    const spec = P.roundSpec(round, rounds.length, 0, 0);
    spec.figure = { big: fmt(goal) + ' tez', small: 'the goal. Everyone chips in a little.' };
    P.cardPage(spec); return;
  }

  /* the page, in order: the sharable, the details, the actions */
  const page = document.querySelector('.wr-page') || document.body;
  const stage = document.getElementById('toy'); stage.classList.add('wr-stage');
  const bar = $('header', 'wr-bar');
  const back = $('a', '', '← All rounds'); back.href = '/whip-round/';
  const markl = $('a', 'wr-markl'); markl.href = '/whip-round/'; markl.setAttribute('aria-label', 'Whip Round');
  markl.innerHTML = '<svg viewBox="0 0 30 20" aria-hidden="true"><ellipse cx="15" cy="15" rx="13.5" ry="4" fill="#c2311f" stroke="#16181d" stroke-width="1.6"/><path d="M7 14.5 C7 3 23 3 23 14.5Z" fill="#c2311f" stroke="#16181d" stroke-width="1.6"/><rect x="7.2" y="10.4" width="15.6" height="2.4" fill="#16181d"/></svg>';
  markl.appendChild(document.createTextNode('WHIP ROUND'));
  bar.append(back, markl);
  const h1 = $('h1', 'wr-sr', round.title + ' · Whip Round');
  const shareHost = $('section'); shareHost.setAttribute('aria-label', 'The poster for this round');
  const panel = $('div', 'wr-panel');
  const hatPanel = $('section', 'wr-hatpanel'); hatPanel.id = 'hat'; hatPanel.tabIndex = -1; hatPanel.setAttribute('aria-labelledby', 'wr-hat-h');
  const hatHead = $('div', 'wr-hathead'); const hatH = $('h2', '', 'Chip in'); hatH.id = 'wr-hat-h';
  hatHead.append(hatH, $('span', 'wr-lab', 'Pledges only'));
  const hatBody = $('div', 'wr-hatbody');
  page.textContent = '';
  page.append(bar, h1, shareHost, panel);
  hatPanel.append(hatHead, stage, hatBody); panel.appendChild(hatPanel);   // the stage is in place before the engine measures it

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

  /* ----- the actions in the hat panel ----- */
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

  /* ----- details: plain words, in plain sight ----- */
  const plain = $('section', 'wr-plain'); plain.setAttribute('aria-label', 'Plain words');
  plain.append($('h2', '', 'Plain words'),
    $('p', '', 'A pledge is a show of hands. No money moves and no wallet connects. Nobody owes anybody anything.'),
    $('p', '', 'This is not an offer to sell anything, and there is no promise that ' + round.short + ' gets bought.'));
  if (ID === 'the-space') plain.appendChild($('p', '', 'Nobody has asked the owner, the broker or the City. This is neighbours raising a hand.'));

  /* ----- details: the meter ----- */
  const meter = $('section', 'wr-meter wr-sec'); meter.setAttribute('aria-label', 'How far along');
  const mH = $('h2', '', 'How far along');
  const mBig = $('p', 'wr-big'); const mTez = $('b'), mPeople = $('span');
  mBig.append(mTez, $('span', '', ' pledged by '), mPeople);
  const mGoal = $('p', 'wr-goal');
  const figs = $('div', 'wr-figs');
  const mNote = $('p', 'wr-note');
  const mSpins = $('p', 'wr-spins');
  meter.append(mH, mBig, mSpins, mGoal, figs, mNote);
  if (typeof round.sourceUrl === 'string' && /^https:\/\//.test(round.sourceUrl)) {
    const src = $('p', 'wr-note wr-src'); const a = $('a', '', 'The listing'); a.href = round.sourceUrl; a.rel = 'noopener noreferrer nofollow'; src.appendChild(a); meter.appendChild(src);
  }
  /* a fuller plan elsewhere on the site: a same-site path only; the link is the words after the last colon */
  if (typeof round.moreUrl === 'string' && /^\/[\w\-\/]*$/.test(round.moreUrl) && typeof round.moreText === 'string' && round.moreText) {
    const more = $('p', 'wr-src wr-moreplan'), t = round.moreText, cut = t.lastIndexOf(': ');
    const link = $('a', '', cut > 0 ? t.slice(cut + 2).replace(/\.$/, '') : t); link.href = round.moreUrl;
    if (cut > 0) more.append(document.createTextNode(t.slice(0, cut + 2)), link, document.createTextNode(t.endsWith('.') ? '.' : ''));
    else more.appendChild(link);
    meter.appendChild(more);
  }

  /* ----- actions: optional address ----- */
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

  /* ----- details: where this stands ----- */
  const stand = $('section', 'wr-stand wr-sec'); stand.setAttribute('aria-label', 'Where this stands');
  stand.appendChild($('h2', '', 'Where this stands'));
  const ol = $('ol', 'wr-steps');
  [['Pledges, a show of hands.', 'Live now.', 'is-live'], ['A refund-if-we-miss contract on Tezos.', 'Written and in testing.', ''], ['Real tez.', 'Not switched on, and it will not be until the legal homework is done.', '']]
    .forEach(([a, b, c]) => { const li = $('li', c); li.append($('b', '', a + ' '), $('span', '', b)); ol.appendChild(li); });
  stand.appendChild(ol);

  /* ----- actions: penny spins, the ladder, the way on ----- */
  const spinSec = $('section', 'wr-sec'); spinSec.setAttribute('aria-label', 'Penny spins');
  const tiles = $('ul', 'wr-tiles');
  const tile = (href, title, line, kind) => {
    const li = $('li', 'wr-tile'); const a = $('a'); a.href = href;
    const c = $('canvas'); c.width = c.height = 128; c.setAttribute('aria-hidden', 'true');
    const x = c.getContext('2d'); x.fillStyle = P.C.paper; x.fillRect(0, 0, 128, 128); P.icon(x, kind, 64, 64, 46);
    a.append(c, $('b', '', title), $('span', '', line)); li.appendChild(a); return li;
  };
  tiles.append(tile('/whip-round/spin/', 'Penny spins', 'Chip in a penny a spin on a wheel, a capsule machine or a spinning ball. Nothing to win.', 'spins'),
    tile('/whip-round/research/', 'The research', 'What it would take, with a source beside every number.', 'premier-league'));
  spinSec.append($('h2', '', 'More ways in'), tiles);

  const ladder = $('nav', 'wr-ladder wr-sec'); ladder.setAttribute('aria-label', 'The rounds');
  ladder.appendChild($('h2', '', 'The ladder'));
  const ul = $('ul', '');
  rounds.forEach((r) => {
    const li = $('li'); const a = $('a', r.id === ID ? 'is-here' : ''); a.href = '/whip-round/' + r.id + '/'; if (r.id === ID) a.setAttribute('aria-current', 'page');
    a.append($('span', 'wr-num t-' + r.id, String(r.n).padStart(2, '0')), $('span', 'wr-rname', r.title), $('span', 'wr-rline', r.line));
    li.appendChild(a); ul.appendChild(li);
  });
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

  hatBody.append(act, addr);
  hatPanel.append(hatHead, stage, hatBody);
  panel.append(meter, plain, stand, hatPanel, spinSec, ladder, foot);

  /* ----- the sharable at the top ----- */
  const sharable = P.mountShare(shareHost, {
    name: 'whip-round-' + ID,
    spec: () => { const sp = P.roundSpec(round, rounds.length, st.tez, st.people); if (st.solo) sp.figure.small += ' · this phone only'; return sp; },
    share: shareData,
    chipIn: { href: '#hat', label: 'Chip in' }
  });
  P.mountDock({ watch: shareHost.querySelector('.wr-share-row'), avoid: [hatPanel], chipIn: { href: '#hat', label: 'Chip in' }, onShare: () => P.shareNow(shareData(), () => P.roundSpec(round, rounds.length, st.tez, st.people), 'whip-round-' + ID) });
  let posterKey = '';

  /* ----- paint ----- */
  let lastFigKey = '';
  function paintMeter() {
    mTez.textContent = tez(st.tez); mPeople.textContent = people(st.people) + (st.solo ? ' (this phone only)' : '');
    mSpins.textContent = st.spins > 0 ? 'Including ' + fmt(st.spins) + (st.spins === 1 ? ' penny spin.' : ' penny spins.') : '';
    mGoal.textContent = 'Goal: ' + tez(goal) + '. That is ' + pct(st.tez, goal) + ' of the way' + (st.tez >= goal ? '. The hat has reached the goal. A show of hands still buys nothing by itself.' : '.');
    mNote.textContent = (round.goalNote ? 'Where the goal comes from: ' + round.goalNote + ' ' : '') + 'One person can pledge up to ' + tez(st.cap) + ' to this round.';
    const pk = st.tez + '|' + st.people + '|' + st.solo;
    if (pk !== posterKey) { posterKey = pk; sharable.paint(); }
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
      requestAnimationFrame(() => drawPitch(c, l, k, { fill: P.C.mustard, mark: P.C.signal, markFirst: k < lv.length - 1 }));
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
  /* ----- go ----- */
  soloLoad(); st.solo = false; st.tez = 0; st.people = 0; st.mine = 0;   // reset; sync decides
  paint(); toy.ready();
  await sync();
  setInterval(sync, 20000);
  document.addEventListener('visibilitychange', sync);
  let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { lastFigKey = ''; paintMeter(); }, 150); });
  toy.on('theme', () => { lastFigKey = ''; paintMeter(); });
}

main();
