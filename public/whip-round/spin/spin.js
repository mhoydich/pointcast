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

import * as P from '/whip-round/poster.js';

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

/* colours for each round's wedge and hat label, from the poster palette; anything new cycles through the spares */
const ROUND_COLORS = { froggo: P.C.pitch, 'match-ball': P.C.mustard, 'the-space': P.C.blue, 'a-club': P.C.signal, 'premier-league': P.C.navy };
const SPARE = [P.C.pond, '#8a5a2b', '#5b3f8c', '#2b6f8a'];
export function roundColor(rounds, id) { return ROUND_COLORS[id] || SPARE[Math.max(0, rounds.findIndex((r) => r.id === id)) % SPARE.length]; }
/** Ink or paper, whichever reads on that colour. */
export function onColor(col) { return col === P.C.mustard || col === P.C.paper ? P.C.ink : P.C.paper; }
const SHORT_LABEL = { froggo: 'FROGGO', 'match-ball': 'MATCH BALL', 'the-space': 'THE SHOP', 'a-club': 'A CLUB', 'premier-league': 'TOP FLIGHT' };
export function shortLabel(r) { return SHORT_LABEL[r.id] || String(r.short || r.title || r.id).toUpperCase().slice(0, 12); }

/* ---------- drawings: each round's little picture, the same hand as the posters ---------- */
export function drawIcon(x, kind, cx, cy, r) { P.icon(x, kind, cx, cy, r); }

/** A hat seen from above, with the round's picture in it. Paints its own background. */
export function hatFace(r, rounds, opts = {}) {
  return (x, w, h) => {
    x.fillStyle = '#20263a'; x.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    x.fillStyle = roundColor(rounds, r.id); x.beginPath(); x.arc(cx, cy, w * 0.47, 0, 7); x.fill();
    x.strokeStyle = P.C.ink; x.lineWidth = w * 0.02; x.stroke();
    x.fillStyle = P.C.ink; x.beginPath(); x.arc(cx, cy, w * 0.37, 0, 7); x.fill();
    x.fillStyle = '#20263a'; x.beginPath(); x.arc(cx, cy, w * 0.33, 0, 7); x.fill();
    if (opts.chosen) { x.strokeStyle = P.C.paper; x.lineWidth = w * 0.05; x.beginPath(); x.arc(cx, cy, w * 0.42, 0, 7); x.stroke(); }
    drawIcon(x, r.id, cx, cy - h * 0.07, w * 0.15);
    x.fillStyle = P.C.paper; x.textAlign = 'center'; x.textBaseline = 'middle';
    const t = shortLabel(r); x.font = '800 ' + Math.round(w * (t.length > 7 ? 0.07 : 0.085)) + 'px ' + P.MONO;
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

/* ---------- the poster for a game ---------- */
export function gameSpec(game, client, og) {
  const st = client && client.st, all = st ? Object.values(st.totals).reduce((a, b) => a + b, 0) : 0;
  return {
    kicker: 'WHIP ROUND · PENNY SPINS', tag: 'PENNY SPINS', tagColor: P.C.signal,
    title: game.title, line: 'A penny a spin, nothing to win.', lineColor: P.C.signal, art: game.id,
    figure: og || !st ? { big: '0.05 tez a spin', small: 'About one US cent. Every penny goes in the hat.' }
      : { big: fmt(all) + (all === 1 ? ' spin' : ' spins'), small: 'in the hats so far' + (st.solo ? ' on this phone' : '') + ' · yours today: ' + fmt(st.today) },
    foot: 'PLEDGES ONLY · NOTHING TO WIN', url: 'pointcast.xyz/whip-round/spin/' + game.id
  };
}

/* ---------- the page around a game: the sharable, the game, the details, the rest ---------- */
export function buildPage({ toy, game, rounds, spinTez, spinNote, client, extra, shareLine }) {
  const page = document.querySelector('.wr-page') || document.body;
  const stage = document.getElementById('toy');
  const shareText = () => {
    const n = client.st.today;
    return (n ? 'I put ' + spinsText(n) + ' of pennies in the Whip Round hats today with the ' + game.title + '. ' : 'The ' + game.title + ' on Whip Round: ') + (shareLine ? shareLine() + ' ' : '') + RULE;
  };
  const shareData = () => ({ title: game.title + ' · Whip Round penny spins', text: shareText(), url: location.origin + '/whip-round/spin/' + game.id + '/' });

  const bar = $('header', 'wr-bar');
  const back = $('a', '', '← Penny spins'); back.href = '/whip-round/spin/';
  const mk = $('a', 'wr-markl'); mk.href = '/whip-round/'; mk.setAttribute('aria-label', 'Whip Round');
  mk.innerHTML = '<svg viewBox="0 0 30 20" aria-hidden="true"><ellipse cx="15" cy="15" rx="13.5" ry="4" fill="#c2311f" stroke="#16181d" stroke-width="1.6"/><path d="M7 14.5 C7 3 23 3 23 14.5Z" fill="#c2311f" stroke="#16181d" stroke-width="1.6"/><rect x="7.2" y="10.4" width="15.6" height="2.4" fill="#16181d"/></svg>';
  mk.appendChild(document.createTextNode('WHIP ROUND'));
  bar.append(back, mk);
  const h1 = $('h1', 'wr-sr', game.title + ' · Whip Round penny spins');
  const shareHost = $('section', 'is-short'); shareHost.setAttribute('aria-label', 'The poster for this game');
  const playPanel = $('section', 'wr-hatpanel sp-playpanel'); playPanel.id = 'play'; playPanel.tabIndex = -1; playPanel.setAttribute('aria-labelledby', 'sp-play-h');
  const head = $('div', 'wr-hathead'); const hh = $('h2', '', 'Play'); hh.id = 'sp-play-h';
  head.append(hh, $('span', 'wr-lab', 'Nothing to win'));
  const body = $('div', 'wr-hatbody');
  const col = $('div', 'wr-col sp-col');
  const panel = $('div', 'wr-panel sp-panel');
  page.prepend(bar, h1, shareHost, col);
  col.appendChild(playPanel);
  playPanel.append(head, stage, body);
  col.appendChild(panel);

  const act = $('section', 'wr-act sp-act'); act.setAttribute('aria-label', 'Your spins');
  const todayLine = $('p', 'sp-today'); todayLine.setAttribute('aria-live', 'polite');
  const soloLine = $('p', 'wr-solo', 'The shared board is not reachable, so your spins are counting on this phone only. Nothing here is counted anywhere else.'); soloLine.hidden = true;
  act.append(todayLine, soloLine);
  body.appendChild(act);

  const plain = $('section', 'wr-plain sp-rule'); plain.setAttribute('aria-label', 'Plain words');
  plain.append($('h2', '', 'Plain words'), $('p', 'sp-rule-big', RULE),
    $('p', '', spinNote + ' A spin is a pledge, a show of hands: no money moves, no wallet connects, and nobody owes anybody anything.'),
    $('p', '', 'Nothing comes back from a spin, and no stop is better than another. This is not an offer to sell anything, and there is no promise that anything gets bought.'));

  const hats = $('section', 'sp-hats wr-sec'); hats.setAttribute('aria-label', 'The hats');
  hats.appendChild($('h2', '', 'The hats, from penny spins'));
  const ul = $('ul', 'sp-hatlist'); const rows = {};
  rounds.forEach((r) => {
    const li = $('li'); const a = $('a'); a.href = '/whip-round/' + r.id + '/';
    const c = $('canvas', 'sp-hatpic'); c.width = c.height = 96; c.setAttribute('aria-hidden', 'true'); hatFace(r, rounds)(c.getContext('2d'), 96, 96);
    const t = $('span', 'sp-hatname', r.title); const n = $('span', 'sp-hatnum');
    a.append(c, t, n); li.appendChild(a); ul.appendChild(li); rows[r.id] = { li, n };
  });
  hats.appendChild(ul);

  const more = $('nav', 'sp-more wr-sec'); more.setAttribute('aria-label', 'More');
  more.appendChild($('h2', '', 'More penny spins'));
  const mul = $('ul', 'wr-tiles');
  GAMES.forEach((g) => {
    const li = $('li', 'wr-tile'); const a = $('a', g.id === game.id ? 'is-here' : ''); a.href = '/whip-round/spin/' + g.id + '/'; if (g.id === game.id) a.setAttribute('aria-current', 'page');
    const c = $('canvas'); c.width = c.height = 128; c.setAttribute('aria-hidden', 'true'); gameIcon(c.getContext('2d'), g.id, 128);
    a.append(c, $('b', '', g.title), $('span', '', g.id === game.id ? 'You are here. ' + g.line : g.line)); li.appendChild(a); mul.appendChild(li);
  });
  more.appendChild(mul);
  const links = $('p', 'wr-more');
  const l1 = $('a', '', 'All penny spins'); l1.href = '/whip-round/spin/';
  const l2 = $('a', '', 'All rounds'); l2.href = '/whip-round/';
  const l3 = $('a', '', 'The research'); l3.href = '/whip-round/research/';
  links.append(l1, l2, l3); more.appendChild(links);

  const foot = $('footer', 'wr-foot');
  foot.append($('p', '', FOOT), $('p', '', 'Spins are counted in tez, the currency of the Tezos blockchain, and stay on this page.'));

  panel.append(plain);
  if (extra) { extra.classList.add('wr-sec'); panel.appendChild(extra); }
  panel.append(hats, more, foot);

  const sharable = P.mountShare(shareHost, { name: 'whip-round-' + game.id, spec: () => gameSpec(game, client), share: shareData, chipIn: null, compact: true });
  P.mountDock({ watch: shareHost.querySelector('.wr-share-row'), avoid: [playPanel], chipIn: { href: '#play', label: 'Play' }, onShare: () => P.shareNow(shareData(), () => gameSpec(game, client), 'whip-round-' + game.id) });
  let posterKey = '';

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
    const k = JSON.stringify(st.totals) + st.today + st.solo;
    if (k !== posterKey) { posterKey = k; sharable.paint(); }
  }
  return { paint, panel: body };
}

/** A game's emblem for the tiles: the wheel, the capsule machine, the ball. */
export function gameIcon(x, id, s) {
  x.fillStyle = P.C.paper; x.fillRect(0, 0, s, s);
  if (id === 'wheel') P.wheel(x, s / 2, s * 0.54, s * 0.36, 1.6, 0.3);
  else if (id === 'capsule') {
    x.fillStyle = P.C.signal; x.fillRect(s * 0.3, s * 0.58, s * 0.4, s * 0.3); x.strokeStyle = P.C.ink; x.lineWidth = 3; x.strokeRect(s * 0.3, s * 0.58, s * 0.4, s * 0.3);
    x.beginPath(); x.arc(s / 2, s * 0.38, s * 0.25, 0, 7); x.fillStyle = P.C.paper; x.fill(); x.stroke();
    [[0.42, 0.42, P.C.mustard], [0.58, 0.36, P.C.blue], [0.48, 0.27, P.C.pitch]].forEach(([a, b, c]) => { x.beginPath(); x.arc(s * a, s * b, s * 0.07, 0, 7); x.fillStyle = c; x.fill(); x.lineWidth = 2; x.stroke(); });
  } else P.ball(x, s / 2, s / 2, s * 0.34, 1.6);
}

/* ---------- share-card mode: the 1200x630 poster alone ---------- */
export function cardMode(game) { P.cardPage(gameSpec(game, null, true)); }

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
