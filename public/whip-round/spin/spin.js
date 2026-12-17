/*!
 * Whip Round penny spins: what the three games share.
 *
 * A spin is a pledge of a penny (0.05 tez) into one round's hat. There is
 * nothing to win: nothing comes back from a spin, and no stop is better than
 * another. No money moves and no wallet connects.
 *
 * The rounds and the spin size come from /whip-round/rounds.json; totals from
 * /api/whip-round-spin. If that is not reachable the games keep playing on
 * this phone only, and say so. Visitor-influenced values only ever go in
 * through textContent or canvas text.
 */

export const API = '/api/whip-round-spin';
export const RULE = 'A penny a spin. Nothing to win. Every penny goes in the hat.';
export const FOOT = 'Whip Round is an experiment by Mike Hoydich on pointcast.xyz. Built by AI agents.';
export const GAMES = [
  { id: 'wheel', title: 'Penny Wheel', line: 'Spin it. Where it stops picks the hat.' },
  { id: 'capsule', title: 'Capsule Machine', line: 'Pick a hat, turn the crank, get a sticker for the book.' },
  { id: 'ball', title: 'Spinning Ball', line: 'Pick a hat and keep the ball spinning. Every flick is a penny.' }
];
const BATCH = 20;            // the server takes up to 20 spins a request
const FLUSH_MS = 900;        // a burst of spins goes in as one request after a short pause
const SID_KEY = 'pc-toy:whip-round:sid';     // the same visitor id as the round pages
const SOLO_KEY = 'pc-toy:whip-spin:solo';

export const $ = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
export const fmt = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 });
export const tezText = (n) => (Number.isInteger(+n) ? fmt(n) : Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })) + ' tez';
export const spinsText = (n) => fmt(n) + (n === 1 ? ' spin' : ' spins');
const laDate = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(new Date());

/** A uniform number in [0, 1) from the browser's strong random source. */
export function rand() { return crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296; }

/* ---------- rounds ---------- */
export async function loadRounds() {
  const r = await fetch('/whip-round/rounds.json', { cache: 'no-cache' });
  const all = await r.json();
  const rounds = (all.rounds || []).filter((x) => x && typeof x.id === 'string').sort((a, b) => a.n - b.n);
  if (!rounds.length) throw new Error('no rounds');
  const spinTez = Number(all.spinTez) > 0 ? Number(all.spinTez) : 0.05;
  return { rounds, spinTez, spinNote: typeof all.spinNote === 'string' ? all.spinNote : 'A spin is ' + spinTez + ' tez.' };
}

/* colours for each round's wedge and hat label; anything new cycles through the spares */
const ROUND_COLORS = { froggo: '#5fbf4a', 'match-ball': '#f2b52c', 'the-space': '#4f7fe0', 'a-club': '#d9573b', 'premier-league': '#8a5cc7' };
const SPARE = ['#2f9e8f', '#e07a9a', '#7a8a3a', '#c79a2e'];
export function roundColor(rounds, id) { return ROUND_COLORS[id] || SPARE[Math.max(0, rounds.findIndex((r) => r.id === id)) % SPARE.length]; }
const SHORT_LABEL = { froggo: 'FROGGO', 'match-ball': 'MATCH BALL', 'the-space': 'THE SHOP', 'a-club': 'A CLUB', 'premier-league': 'TOP FLIGHT' };
export function shortLabel(r) { return SHORT_LABEL[r.id] || String(r.short || r.title || r.id).toUpperCase().slice(0, 12); }

/* ---------- drawings: each round's little picture, all our own ---------- */
export function drawIcon(x, kind, cx, cy, r) {
  x.save(); x.lineCap = 'round'; x.lineJoin = 'round';
  if (kind === 'match-ball') {
    x.fillStyle = '#fbf8f1'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
    x.fillStyle = '#2a2730'; x.beginPath();
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; x.lineTo(cx + Math.cos(a) * r * 0.36, cy + Math.sin(a) * r * 0.36); } x.closePath(); x.fill();
    x.strokeStyle = '#2a2730'; x.lineWidth = r * 0.08;
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; x.beginPath(); x.moveTo(cx + Math.cos(a) * r * 0.36, cy + Math.sin(a) * r * 0.36); x.lineTo(cx + Math.cos(a) * r * 0.95, cy + Math.sin(a) * r * 0.95); x.stroke(); }
  } else if (kind === 'froggo') {
    x.fillStyle = '#4fae5c'; x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, r, 0.35, Math.PI * 2 - 0.05); x.closePath(); x.fill();
    x.fillStyle = '#8fd36a'; x.beginPath(); x.ellipse(cx, cy + r * 0.05, r * 0.55, r * 0.42, 0, 0, 7); x.fill();
    [-1, 1].forEach((s) => { x.fillStyle = '#8fd36a'; x.beginPath(); x.arc(cx + s * r * 0.3, cy - r * 0.32, r * 0.2, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(cx + s * r * 0.3, cy - r * 0.34, r * 0.12, 0, 7); x.fill(); x.fillStyle = '#1b2a22'; x.beginPath(); x.arc(cx + s * r * 0.3, cy - r * 0.34, r * 0.06, 0, 7); x.fill(); });
    x.strokeStyle = '#2c6b37'; x.lineWidth = r * 0.06; x.beginPath(); x.arc(cx, cy + r * 0.02, r * 0.22, 0.3, Math.PI - 0.3); x.stroke();
  } else if (kind === 'a-club') {
    x.strokeStyle = '#fbf8f1'; x.lineWidth = r * 0.13;
    x.beginPath(); x.moveTo(cx - r, cy + r * 0.55); x.lineTo(cx - r, cy - r * 0.45); x.lineTo(cx + r, cy - r * 0.45); x.lineTo(cx + r, cy + r * 0.55); x.stroke();
    x.lineWidth = r * 0.04; x.globalAlpha = 0.7;
    for (let i = 1; i < 6; i++) { const gx = cx - r + i * r / 3; x.beginPath(); x.moveTo(gx, cy - r * 0.45); x.lineTo(gx, cy + r * 0.55); x.stroke(); }
    for (let j = 1; j < 4; j++) { const gy = cy - r * 0.45 + j * r / 4; x.beginPath(); x.moveTo(cx - r, gy); x.lineTo(cx + r, gy); x.stroke(); }
  } else if (kind === 'the-space') {   // a plain shopfront with a blank sign
    x.fillStyle = '#e9e2d3'; x.fillRect(cx - r, cy - r * 0.62, r * 2, r * 1.3);
    x.fillStyle = '#fbf8f1'; x.fillRect(cx - r * 0.86, cy - r * 0.52, r * 1.72, r * 0.34);
    x.fillStyle = '#9fc3e6'; x.fillRect(cx - r * 0.86, cy - r * 0.08, r * 0.62, r * 0.66); x.fillRect(cx + r * 0.24, cy - r * 0.08, r * 0.62, r * 0.66);
    x.fillStyle = '#5b4a3a'; x.fillRect(cx - r * 0.18, cy - r * 0.08, r * 0.36, r * 0.7);
    x.strokeStyle = '#5b4a3a'; x.lineWidth = r * 0.06; x.strokeRect(cx - r, cy - r * 0.62, r * 2, r * 1.3);
  } else if (kind === 'premier-league') {
    x.fillStyle = '#45995a'; x.fillRect(cx - r, cy - r * 0.64, r * 2, r * 1.28);
    x.strokeStyle = '#fbf8f1'; x.lineWidth = r * 0.07; x.strokeRect(cx - r, cy - r * 0.64, r * 2, r * 1.28);
    x.beginPath(); x.moveTo(cx, cy - r * 0.64); x.lineTo(cx, cy + r * 0.64); x.stroke();
    x.beginPath(); x.arc(cx, cy, r * 0.24, 0, 7); x.stroke();
    x.strokeRect(cx - r, cy - r * 0.3, r * 0.3, r * 0.6); x.strokeRect(cx + r * 0.7, cy - r * 0.3, r * 0.3, r * 0.6);
  } else {                               // a round we have not drawn yet: a plain hat
    x.fillStyle = '#4a4158'; x.beginPath(); x.ellipse(cx, cy + r * 0.45, r, r * 0.3, 0, 0, 7); x.fill();
    x.fillRect(cx - r * 0.6, cy - r * 0.55, r * 1.2, r); x.fillStyle = '#c9a24a'; x.fillRect(cx - r * 0.6, cy + r * 0.1, r * 1.2, r * 0.2);
  }
  x.restore();
}

/** A hat seen from above, with the round's picture in it. Paints its own background. */
export function hatFace(r, rounds, opts = {}) {
  return (x, w, h) => {
    x.fillStyle = '#3b3346'; x.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    x.fillStyle = '#4a4158'; x.beginPath(); x.arc(cx, cy, w * 0.47, 0, 7); x.fill();
    x.fillStyle = '#2a2433'; x.beginPath(); x.arc(cx, cy, w * 0.36, 0, 7); x.fill();
    x.strokeStyle = opts.chosen ? '#ffe27a' : roundColor(rounds, r.id); x.lineWidth = w * (opts.chosen ? 0.06 : 0.035); x.beginPath(); x.arc(cx, cy, w * 0.375, 0, 7); x.stroke();
    drawIcon(x, r.id, cx, cy - h * 0.07, w * 0.17);
    x.fillStyle = '#efe6d6'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const t = shortLabel(r); x.font = '800 ' + Math.round(w * (t.length > 7 ? 0.075 : 0.09)) + 'px ui-rounded, system-ui, sans-serif';
    x.fillText(t, cx, cy + h * 0.2);
  };
}

/* ---------- visitor id, shared with the round pages ---------- */
export function getSid() {
  let sid = '';
  try { sid = JSON.parse(localStorage.getItem(SID_KEY) || '""'); } catch (e) { /* */ }
  if (typeof sid !== 'string' || !/^[\w-]{12,64}$/.test(sid)) {
    sid = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join('');
    try { localStorage.setItem(SID_KEY, JSON.stringify(sid)); } catch (e) { /* private mode */ }
  }
  return sid;
}

/* ---------- the spin client: counts, bursts, and the phone-only fallback ---------- */
export function createSpinClient(rounds, onChange, onSay) {
  const sid = getSid();
  const ids = rounds.map((r) => r.id);
  const st = { solo: false, loaded: false, today: 0, limit: 200, totals: {}, mine: {}, last: null };
  ids.forEach((id) => { st.totals[id] = 0; st.mine[id] = 0; });
  const pending = {};
  let timer = 0, sending = false;

  function soloRead() {
    let s = null; try { s = JSON.parse(localStorage.getItem(SOLO_KEY) || 'null'); } catch (e) { /* */ }
    if (!s || s.date !== laDate()) s = { date: laDate(), today: 0, rounds: {} };
    return s;
  }
  function soloWrite(s) { try { localStorage.setItem(SOLO_KEY, JSON.stringify(s)); } catch (e) { /* */ } }
  function goSolo() {
    if (!st.solo) {
      st.solo = true;
      const s = soloRead();
      st.today = s.today; ids.forEach((id) => { st.totals[id] = Number(s.rounds[id]) || 0; st.mine[id] = st.totals[id]; });
      // anything still waiting to be sent is kept on this phone instead
      Object.keys(pending).forEach((id) => { const n = pending[id]; delete pending[id]; s.rounds[id] = (Number(s.rounds[id]) || 0) + n; s.today += n; st.totals[id] += n; st.mine[id] += n; st.today += n; });
      soloWrite(s);
    }
  }
  function takeBoard(b) {
    if (!b || !b.rounds) return false;
    ids.forEach((id) => { if (b.rounds[id] && typeof b.rounds[id].spins === 'number') st.totals[id] = b.rounds[id].spins; });
    if (typeof b.today === 'number') st.today = b.today;
    if (typeof b.dailyLimit === 'number') st.limit = b.dailyLimit;
    return true;
  }
  async function load() {
    if (st.solo) { onChange(); return; }
    try {
      const r = await fetch(API + '?sid=' + encodeURIComponent(sid), { cache: 'no-store' });
      const b = await r.json();
      if (!r.ok || !takeBoard(b)) throw 0;
      // keep spins still waiting to go in on screen
      Object.keys(pending).forEach((id) => { st.totals[id] += pending[id]; st.today += pending[id]; });
    } catch (e) { goSolo(); }
    st.loaded = true; onChange();
  }
  const waiting = () => Object.values(pending).reduce((a, b) => a + b, 0);

  /** One spin for round id. False when today's limit is reached. */
  function add(id) {
    if (!ids.includes(id)) return false;
    if (st.today >= st.limit) { onSay('That is ' + st.limit + ' spins today, as many as one person can. Come back tomorrow.'); return false; }
    st.today++; st.totals[id]++; st.mine[id]++; st.last = id;
    if (st.solo) { const s = soloRead(); s.today++; s.rounds[id] = (Number(s.rounds[id]) || 0) + 1; soloWrite(s); onChange(); return true; }
    pending[id] = (pending[id] || 0) + 1;
    clearTimeout(timer);
    if (pending[id] >= BATCH) flush(); else timer = setTimeout(flush, FLUSH_MS);
    onChange(); return true;
  }
  async function flush() {
    clearTimeout(timer);
    if (sending || st.solo) return;
    const id = Object.keys(pending)[0]; if (!id) return;
    const n = Math.min(BATCH, pending[id]);
    sending = true;
    try {
      const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, sid, n }) });
      let b = null; try { b = await r.json(); } catch (e) { /* not ours */ }
      if (!b || b.ok === undefined || r.status === 503) throw 0;
      pending[id] -= n; if (pending[id] <= 0) delete pending[id];
      const still = (pending[id] || 0);
      if (b.ok) { st.totals[id] = b.spins + still; st.today = b.today + waiting(); }
      else {
        // the board said no (the daily limit, or a busy network): those spins did not go in
        st.totals[id] = (typeof b.spins === 'number' ? b.spins : st.totals[id] - n) + still; st.mine[id] = Math.max(0, st.mine[id] - n);
        if (typeof b.today === 'number') st.today = b.today + waiting();
        onSay((b.message || 'That did not go in.') + ' ' + (n === 1 ? 'That spin was' : 'Those ' + n + ' spins were') + ' not counted.');
      }
    } catch (e) { sending = false; goSolo(); onChange(); return; }
    sending = false; onChange();
    if (waiting()) timer = setTimeout(flush, 60);
  }
  // a reload or a closed tab still sends what is waiting
  addEventListener('pagehide', () => {
    if (st.solo || !navigator.sendBeacon) return;
    Object.keys(pending).forEach((id) => { let left = pending[id]; while (left > 0) { const n = Math.min(BATCH, left); navigator.sendBeacon(API, new Blob([JSON.stringify({ id, sid, n })], { type: 'application/json' })); left -= n; } delete pending[id]; });
  });
  return { st, add, load, flush, sid, waiting, left: () => Math.max(0, st.limit - st.today) };
}

/* ---------- the page around a game ---------- */
export function buildPage({ toy, game, rounds, spinTez, spinNote, client, extra, shareLine }) {
  const page = document.querySelector('.wr-page') || document.body;
  const panel = $('div', 'wr-panel sp-panel'); page.appendChild(panel);

  const act = $('section', 'wr-act sp-act'); act.setAttribute('aria-label', 'Your spins');
  const todayLine = $('p', 'sp-today'); todayLine.setAttribute('aria-live', 'polite');
  const soloLine = $('p', 'wr-solo', 'The shared board is not reachable, so your spins are counting on this phone only. Nothing here is counted anywhere else.'); soloLine.hidden = true;
  act.append(todayLine, soloLine);

  const plain = $('section', 'wr-plain sp-rule'); plain.setAttribute('aria-label', 'Plain words');
  plain.append($('p', 'sp-rule-big', RULE),
    $('p', '', spinNote + ' A spin is a pledge, a show of hands: no money moves, no wallet connects, and nobody owes anybody anything.'),
    $('p', '', 'Nothing comes back from a spin, and no stop is better than another. This is not an offer to sell anything, and there is no promise that anything gets bought.'));

  const hats = $('section', 'sp-hats'); hats.setAttribute('aria-label', 'The hats');
  hats.appendChild($('h2', '', 'The hats, from penny spins'));
  const ul = $('ul', 'sp-hatlist'); const rows = {};
  rounds.forEach((r) => {
    const li = $('li'); const a = $('a'); a.href = '/whip-round/' + r.id + '/';
    const c = $('canvas', 'sp-hatpic'); c.width = c.height = 96; c.setAttribute('aria-hidden', 'true'); hatFace(r, rounds)(c.getContext('2d'), 96, 96);
    const t = $('span', 'sp-hatname', r.title); const n = $('span', 'sp-hatnum');
    a.append(c, t, n); li.appendChild(a); ul.appendChild(li); rows[r.id] = { li, n };
  });
  hats.appendChild(ul);

  const tell = $('section', 'wr-tell');
  const bTell = $('button', 'wr-btn wr-btn--go wr-btn--wide', 'Tell someone'); bTell.type = 'button'; tell.appendChild(bTell);
  bTell.addEventListener('click', () => {
    const n = client.st.today;
    const text = (n ? 'I put ' + spinsText(n) + ' of pennies in the Whip Round hats today with the ' + game.title + '. ' : 'The ' + game.title + ' on Whip Round: ') + (shareLine ? shareLine() + ' ' : '') + RULE;
    toy.send({ title: game.title + ' · Whip Round penny spins', text, url: location.origin + '/whip-round/spin/' + game.id + '/' });
  });

  const more = $('nav', 'wr-ladder sp-more'); more.setAttribute('aria-label', 'More');
  more.appendChild($('h2', '', 'More penny spins'));
  const mul = $('ul');
  GAMES.forEach((g) => { const li = $('li'); const a = $('a', g.id === game.id ? 'is-here' : '', g.title); a.href = '/whip-round/spin/' + g.id + '/'; if (g.id === game.id) a.setAttribute('aria-current', 'page'); li.appendChild(a); mul.appendChild(li); });
  more.appendChild(mul);
  const links = $('p', 'wr-more');
  const l1 = $('a', '', 'All penny spins'); l1.href = '/whip-round/spin/';
  const l2 = $('a', '', 'All rounds'); l2.href = '/whip-round/';
  links.append(l1, l2); more.appendChild(links);

  const foot = $('footer', 'wr-foot');
  foot.append($('p', '', FOOT), $('p', '', 'Spins are counted in tez, the currency of the Tezos blockchain, and stay on this page.'));

  panel.append(act, plain);
  if (extra) panel.appendChild(extra);
  panel.append(hats, tell, more, foot);

  function paint() {
    const st = client.st, left = client.left();
    todayLine.textContent = 'Your spins today: ' + fmt(st.today) + ' (' + tezText(Number((st.today * spinTez).toFixed(6))) + ' of pledges). ' + (left ? fmt(left) + ' left today.' : 'That is the most for today.');
    soloLine.hidden = !st.solo;
    rounds.forEach((r) => {
      const s = st.totals[r.id] || 0;
      rows[r.id].n.textContent = spinsText(s) + ' · ' + tezText(Number((s * spinTez).toFixed(6))) + (st.solo ? ' on this phone' : '');
      rows[r.id].li.classList.toggle('is-last', st.last === r.id);
    });
    toy.setStatus('Spins today: ' + fmt(st.today));
  }
  return { paint, panel };
}

/* ---------- share-card mode ---------- */
export function cardMode(game) {
  document.body.classList.add('wr-card');
  const over = $('div', 'wr-cardtext');
  over.append($('p', 'wr-cardkick', 'Whip Round · penny spins'), $('h1', '', game.title), $('p', 'wr-cardline', RULE), $('p', 'wr-cardsmall', 'Pledges only. No money moves.'));
  document.body.appendChild(over);
}

/* the theme colours of the toy, copied to the page so the panel matches */
export function followTheme(toy, stage) {
  const paint = () => {
    const cs = getComputedStyle(stage);
    ['--toy-bg', '--toy-bg2', '--toy-ink', '--toy-accent'].forEach((v) => document.documentElement.style.setProperty(v, cs.getPropertyValue(v)));
    document.body.classList.toggle('wr-night', toy.night);
  };
  toy.on('theme', paint); paint();
}

/** Run fn(dt, t) every animation frame until it returns false. Nothing is requested once it stops. */
export function animate(fn) {
  return new Promise((done) => {
    const t0 = performance.now(); let last = t0;
    const step = (now) => { const go = fn(Math.min(0.05, (now - last) / 1000), now - t0); last = now; if (go) requestAnimationFrame(step); else done(); };
    requestAnimationFrame(step);
  });
}
