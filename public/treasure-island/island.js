// Treasure Island: a new island every day. Twenty shovels, six chests, hot and cold.
// Each chest holds something real on PointCast. Bottles washed up on the beach are public Loom notes (#treasure-island).
(async () => {
  const C = window.ChipCode;
  const $ = s => document.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COLS = 16, ROWS = 12, SHOVELS = 20, CHESTS = 6, ROOM = '#treasure-island';
  const EPOCH = Date.parse('2026-12-16T08:00:00Z'); // Island #1: Wed Dec 16 2026, Pacific time
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
  const num = Math.max(1, Math.floor((Date.parse(today + 'T12:00:00Z') - EPOCH) / 864e5) + 1);

  // seeded random for the day's island
  let seed = 0; for (const ch of 'treasure' + today) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  // ---- the island ----
  const grid = []; // 'water' | 'sand' | 'grass' | 'forest' | 'rock'
  const bumps = Array.from({ length: 6 }, () => [2 + rnd() * (COLS - 4), 2 + rnd() * (ROWS - 4), 2 + rnd() * 3.5]);
  let peak = [0, 0, -1];
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
    const dx = (x - COLS / 2 + 0.5) / (COLS / 2), dy = (y - ROWS / 2 + 0.5) / (ROWS / 2);
    let h = 1.0 - 1.25 * Math.pow(Math.hypot(dx, dy * 1.1), 1.35);
    for (const [bx, by, r] of bumps) h += 0.26 * Math.max(0, 1 - Math.hypot(x - bx, y - by) / r);
    h += (rnd() - 0.5) * 0.3;
    if (h > peak[2]) peak = [x, y, h];
    grid.push(h < 0.3 ? 'water' : h < 0.43 ? 'sand' : h < 0.7 ? 'grass' : h < 0.9 ? 'forest' : 'rock');
  }
  // a little islet: Skeleton Island
  const sk = [rnd() < 0.5 ? 1 : COLS - 2, rnd() < 0.5 ? 1 : ROWS - 2];
  grid[sk[1] * COLS + sk[0]] = 'sand';
  const at = (x, y) => grid[y * COLS + x];
  const diggable = i => ['sand', 'grass', 'forest'].includes(grid[i]);

  // chests, spread out
  const chests = [];
  for (let tries = 0; chests.length < CHESTS && tries < 2000; tries++) {
    const i = Math.floor(rnd() * grid.length); if (!diggable(i)) continue;
    const x = i % COLS, y = Math.floor(i / COLS);
    if (chests.every(c => Math.abs(c % COLS - x) + Math.abs(Math.floor(c / COLS) - y) >= 3)) chests.push(i);
  }

  // what's in the chests: real things on PointCast, picked for the day
  const [tapes, boards] = await Promise.all([fetch('/tapes/tapes.json').then(r => r.json()).then(d => d.tapes).catch(() => []), fetch('/chips/chips.json').then(r => r.json()).then(d => d.boards).catch(() => [])]);
  const pool = [
    ...tapes.map(t => ({ icon: '📼', what: `the tape “${t.name}”`, href: `/tapes/${t.slug}/`, cta: 'Play it' })),
    ...boards.map(b => ({ icon: '🎨', what: `the paint chips for “${b.board}”`, href: `/chips/${b.slug}/`, cta: 'Paint it' })),
    { icon: '🎁', what: 'a roll of Noun wrapping paper', href: '/wrap/', cta: 'Wrap a gift' },
    { icon: '📈', what: 'this week’s charts', href: '/charts/', cta: 'See who’s number one' },
    { icon: '🕯', what: 'a window on the longest night', href: '/longest-night/', cta: 'Light it' },
    { icon: '🌐', what: 'a map of every colour', href: '/chips/space/', cta: 'Turn it around' },
  ];
  const loot = chests.map(() => pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
  const CREW = [
    ['the Captain', ['body-red', 'accessory-stripes-big-red', 'head-pirateship', 'glasses-square-black']],
    ['the Quartermaster', ['body-gold', 'accessory-bling-gold-ingot', 'head-treasurechest', 'glasses-square-red']],
    ['the Lookout', ['body-blue-sky', 'accessory-stripes-blue-med', 'head-island', 'glasses-square-black']],
    ['the Cook', ['body-orange', 'accessory-stripes-and-checks', 'head-goldcoin', 'glasses-square-red']],
    ['the Bosun', ['body-teal', 'accessory-bling-anchor', 'head-crab', 'glasses-square-black']],
    ['the Stowaway', ['body-grayscale-9', 'accessory-wave', 'head-whale', 'glasses-square-red']],
  ].sort(() => rnd() - 0.5);

  // ---- saved progress for today (this browser only) ----
  const KEY = 'treasureisland:' + today;
  let st = { dug: [], found: [] };
  try { st = { ...st, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} };
  let mute = false; try { mute = JSON.parse(localStorage.getItem('treasureisland:muted') || 'false'); } catch {}

  // ---- sound ----
  let ac = null;
  const ctx = () => { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; };
  function thunk() { if (mute) return; try { const a = ctx(), b = a.createBuffer(1, a.sampleRate * 0.2, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3); const s = a.createBufferSource(); s.buffer = b; const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700; const g = a.createGain(); g.gain.value = 0.5; s.connect(f).connect(g).connect(a.destination); s.start(); } catch {} }
  function coins() { if (mute) return; try { const a = ctx(); [1319, 1568, 1760, 2093, 1568, 2637].forEach((f, i) => { const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + i * 0.07; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.1, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35); o.connect(g).connect(a.destination); o.start(t); o.stop(t + 0.4); }); } catch {} }
  function splash() { if (mute) return; try { const a = ctx(), b = a.createBuffer(1, a.sampleRate * 0.6, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / d.length); const s = a.createBufferSource(); s.buffer = b; const f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; const g = a.createGain(); g.gain.value = 0.25; s.connect(f).connect(g).connect(a.destination); s.start(); } catch {} }
  const sb = $('#sound'); const paintS = () => { sb.textContent = mute ? '🔇' : '🔊'; }; paintS();
  sb.addEventListener('click', () => { mute = !mute; try { localStorage.setItem('treasureisland:muted', JSON.stringify(mute)); } catch {} paintS(); });

  // ---- bottles: public notes from the Loom room ----
  let bottles = [];
  const clean = t => { t = String(t || '').replace(/^🍾\s*/, '').trim(); if (/https?:|www\.|@\w/.test(t)) return ''; return t.slice(0, 120); };
  async function loadBottles() {
    try {
      const j = await (await fetch(`/api/loom?to=${encodeURIComponent(ROOM)}`)).json();
      const water = grid.map((g, i) => i).filter(i => grid[i] === 'water' && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const x = i % COLS + dx, y = Math.floor(i / COLS) + dy; return x >= 0 && y >= 0 && x < COLS && y < ROWS && at(x, y) !== 'water'; }));
      const msgs = (j.messages || []).filter(m => m && !m.parent && /^🍾/.test(String(m.body || '').trim())).map(m => ({ id: m.id, name: (m.from?.name || 'a sailor').slice(0, 40), note: clean(m.body), at: m.at })).filter(m => m.note).slice(-12);
      bottles = msgs.map((m, k) => ({ ...m, tile: water[(k * 7 + 3) % Math.max(1, water.length)] }));
    } catch { bottles = []; }
  }

  // ---- drawing ----
  const cv = $('#map'), x = cv.getContext('2d');
  let T = 40, dpr = 1;
  const COL = { water: '#7fb6c2', sand: '#e9d49a', grass: '#a9bf6e', forest: '#6f9a55', rock: '#a39a86' };
  function size() {
    const w = cv.parentElement.clientWidth; T = Math.floor(w / COLS); dpr = Math.min(2, devicePixelRatio || 1);
    cv.style.width = T * COLS + 'px'; cv.style.height = T * ROWS + 'px'; cv.width = T * COLS * dpr; cv.height = T * ROWS * dpr;
    draw();
  }
  let crewImgs = [];
  async function prepCrew() {
    crewImgs = await Promise.all(CREW.map(async ([, tr]) => (await C.nounCanvas(await C.traitsFromNames(tr), null, { size: 96, bg: '#e9d49a' })).canvas));
  }
  function draw() {
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    // parchment
    x.fillStyle = '#efe0bb'; x.fillRect(0, 0, T * COLS, T * ROWS);
    let s2 = 9; const r2 = () => (s2 = (s2 * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < grid.length; i++) {
      const gx = i % COLS, gy = Math.floor(i / COLS), t = grid[i];
      x.fillStyle = COL[t]; x.globalAlpha = t === 'water' ? 0.55 : 0.95;
      x.fillRect(gx * T, gy * T, T + 0.5, T + 0.5); x.globalAlpha = 1;
      if (t === 'water' && r2() < 0.35) { x.strokeStyle = 'rgba(40,80,95,.35)'; x.lineWidth = 1.5; x.beginPath(); const cx = gx * T + T * 0.3, cy = gy * T + T * 0.55; x.moveTo(cx, cy); x.quadraticCurveTo(cx + T * 0.15, cy - T * 0.15, cx + T * 0.3, cy); x.quadraticCurveTo(cx + T * 0.45, cy + T * 0.15, cx + T * 0.6, cy); x.stroke(); }
      if (t === 'forest') { x.fillStyle = '#3f6b38'; for (let k = 0; k < 2; k++) { const cx = gx * T + T * (0.3 + k * 0.4), cy = gy * T + T * 0.62; x.beginPath(); x.moveTo(cx, cy - T * 0.38); x.lineTo(cx + T * 0.18, cy); x.lineTo(cx - T * 0.18, cy); x.fill(); } }
      if (t === 'rock') { x.fillStyle = '#6e665a'; x.beginPath(); x.moveTo(gx * T + T * 0.15, gy * T + T * 0.8); x.lineTo(gx * T + T * 0.5, gy * T + T * 0.2); x.lineTo(gx * T + T * 0.85, gy * T + T * 0.8); x.fill(); }
      if (t === 'grass' && r2() < 0.25) { x.strokeStyle = '#6f8f45'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(gx * T + T * 0.45, gy * T + T * 0.7); x.lineTo(gx * T + T * 0.4, gy * T + T * 0.5); x.moveTo(gx * T + T * 0.5, gy * T + T * 0.7); x.lineTo(gx * T + T * 0.58, gy * T + T * 0.48); x.stroke(); }
    }
    // coastline ink
    x.strokeStyle = '#5a4630'; x.lineWidth = 2;
    for (let i = 0; i < grid.length; i++) {
      if (grid[i] === 'water') continue; const gx = i % COLS, gy = Math.floor(i / COLS);
      for (const [dx, dy, a, b, c, d] of [[0, -1, 0, 0, 1, 0], [0, 1, 0, 1, 1, 1], [-1, 0, 0, 0, 0, 1], [1, 0, 1, 0, 1, 1]]) {
        const nx = gx + dx, ny = gy + dy; if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS || at(nx, ny) === 'water') { x.beginPath(); x.moveTo((gx + a) * T, (gy + b) * T); x.lineTo((gx + c) * T, (gy + d) * T); x.stroke(); }
      }
    }
    // labels
    x.fillStyle = '#5a4630'; x.font = `${Math.max(10, T * 0.3)}px Marker, cursive`; x.textAlign = 'center';
    x.fillText('Spy-glass Hill', (peak[0] + 0.5) * T, (peak[1] - 0.15) * T + (peak[1] < 1 ? T * 1.3 : 0));
    x.textAlign = sk[0] > COLS / 2 ? 'right' : 'left'; x.fillText('Skeleton Island', sk[0] > COLS / 2 ? (sk[0] + 0.9) * T : (sk[0] + 0.1) * T, sk[1] < 2 ? (sk[1] + 1.55) * T : (sk[1] - 0.2) * T); x.textAlign = 'center';
    // compass
    const cx = T * (COLS - 1.2), cy = T * (ROWS - 1.3), r = T * 0.75;
    x.strokeStyle = '#5a4630'; x.lineWidth = 1.5; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke();
    x.fillStyle = '#b8402b'; x.beginPath(); x.moveTo(cx, cy - r); x.lineTo(cx + r * 0.2, cy); x.lineTo(cx - r * 0.2, cy); x.fill();
    x.fillStyle = '#5a4630'; x.beginPath(); x.moveTo(cx, cy + r); x.lineTo(cx + r * 0.2, cy); x.lineTo(cx - r * 0.2, cy); x.fill();
    x.font = `700 ${Math.max(9, T * 0.26)}px Jost`; x.fillText('N', cx, cy - r - 3);
    // bottles
    for (const b of bottles) { const gx = b.tile % COLS, gy = Math.floor(b.tile / COLS); x.font = `${T * 0.62}px serif`; x.fillText('🍾', (gx + 0.5) * T, (gy + 0.75) * T); }
    // digs
    for (const i of st.dug) {
      const gx = i % COLS, gy = Math.floor(i / COLS), px = gx * T, py = gy * T;
      const k = chests.indexOf(i);
      if (k >= 0) {
        x.fillStyle = '#7a4a22'; x.fillRect(px + T * 0.18, py + T * 0.38, T * 0.64, T * 0.44);
        x.fillStyle = '#e8b33c'; x.fillRect(px + T * 0.18, py + T * 0.52, T * 0.64, T * 0.06); x.fillRect(px + T * 0.46, py + T * 0.38, T * 0.08, T * 0.44);
        x.fillStyle = '#9c5d2b'; x.beginPath(); x.ellipse(px + T * 0.5, py + T * 0.38, T * 0.32, T * 0.14, 0, Math.PI, 0); x.fill();
        if (crewImgs[k]) { x.imageSmoothingEnabled = false; x.drawImage(crewImgs[k], px + T * 0.22, py - T * 0.12, T * 0.56, T * 0.56); }
      } else {
        x.fillStyle = 'rgba(70,45,20,.55)'; x.beginPath(); x.ellipse(px + T / 2, py + T * 0.58, T * 0.3, T * 0.18, 0, 0, 7); x.fill();
        x.strokeStyle = '#b8402b'; x.lineWidth = Math.max(2, T * 0.07); x.beginPath(); x.moveTo(px + T * 0.3, py + T * 0.3); x.lineTo(px + T * 0.7, py + T * 0.7); x.moveTo(px + T * 0.7, py + T * 0.3); x.lineTo(px + T * 0.3, py + T * 0.7); x.stroke();
        const h = heat(i); x.fillStyle = h.color; x.beginPath(); x.arc(px + T * 0.82, py + T * 0.18, T * 0.1, 0, 7); x.fill();
      }
    }
    // the edge of the parchment
    x.strokeStyle = '#5a4630'; x.lineWidth = 3; x.strokeRect(1.5, 1.5, T * COLS - 3, T * ROWS - 3);
    paintStatus();
  }

  // ---- digging ----
  const left = () => SHOVELS - st.dug.length;
  const foundN = () => st.dug.filter(i => chests.includes(i)).length;
  function heat(i) {
    const unfound = chests.filter(c => !st.dug.includes(c) || c === i);
    let d = 99; const gx = i % COLS, gy = Math.floor(i / COLS);
    for (const c of unfound) if (c !== i) d = Math.min(d, Math.abs(c % COLS - gx) + Math.abs(Math.floor(c / COLS) - gy));
    if (d <= 1) return { word: 'Burning hot', emoji: '🟥', color: '#d0302b' };
    if (d <= 3) return { word: 'Warm', emoji: '🟧', color: '#e8892b' };
    if (d <= 5) return { word: 'Cool', emoji: '🟨', color: '#e7c55a' };
    return { word: 'Cold', emoji: '🟦', color: '#4f86b8' };
  }
  const over = () => left() <= 0 || foundN() === CHESTS;
  function paintStatus() {
    $('#shovels').textContent = `${left()} shovel${left() === 1 ? '' : 's'} left`;
    $('#chests').textContent = `${foundN()} of ${CHESTS} chests`;
    $('#pips').innerHTML = Array.from({ length: SHOVELS }, (_, k) => `<i class="${k < st.dug.length ? 'used' : ''}"></i>`).join('');
    if (over()) endGame();
  }
  const say = t => { $('#say').textContent = t; };
  function dig(i) {
    if (over()) return;
    if (!diggable(i)) { const b = bottles.find(b => b.tile === i); if (b) return readBottle(b); say(grid[i] === 'rock' ? 'Solid rock. Try softer ground.' : 'That’s the sea. Dig on the island.'); return; }
    if (st.dug.includes(i)) { say('Already dug there.'); return; }
    st.dug.push(i); save(); thunk(); try { navigator.vibrate && navigator.vibrate(8); } catch {}
    const k = chests.indexOf(i);
    if (k >= 0) { coins(); draw(); showChest(k); }
    else { const h = heat(i); draw(); say(`${h.word}. ${left()} shovels left.`); }
  }
  cv.addEventListener('click', e => {
    const r = cv.getBoundingClientRect(); const gx = Math.floor((e.clientX - r.left) / T), gy = Math.floor((e.clientY - r.top) / T);
    if (gx < 0 || gy < 0 || gx >= COLS || gy >= ROWS) return;
    const b = bottles.find(b => b.tile === gy * COLS + gx); if (b) return readBottle(b);
    dig(gy * COLS + gx);
  });
  // keyboard: arrow keys move a cursor, Enter digs
  let cur = Math.floor(ROWS / 2) * COLS + Math.floor(COLS / 2);
  cv.addEventListener('keydown', e => {
    const mv = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -COLS, ArrowDown: COLS }[e.key];
    if (mv) { e.preventDefault(); cur = Math.max(0, Math.min(grid.length - 1, cur + mv)); draw(); const gx = cur % COLS, gy = Math.floor(cur / COLS); x.strokeStyle = '#1d1b18'; x.lineWidth = 3; x.strokeRect(gx * T + 2, gy * T + 2, T - 4, T - 4); say(`Row ${gy + 1}, column ${gx + 1}: ${grid[cur]}`); }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dig(cur); }
  });

  // ---- pop-ups ----
  const pop = $('#pop');
  function showChest(k) {
    const [who] = CREW[k], l = loot[k];
    $('#popArt').textContent = ''; if (crewImgs[k]) { const c = document.createElement('canvas'); c.width = c.height = 96; c.getContext('2d').drawImage(crewImgs[k], 0, 0); $('#popArt').appendChild(c); }
    $('#popK').textContent = `CHEST ${foundN()} OF ${CHESTS}`;
    $('#popT').textContent = `You found ${who}!`;
    $('#popB').textContent = `In the chest: ${l.icon} ${l.what}.`;
    const a = $('#popA'); a.hidden = false; a.href = l.href; a.textContent = `${l.cta} →`;
    pop.hidden = false; say(`${who} was buried there. ${left()} shovels left.`);
    if (!reduce) confetti();
  }
  function readBottle(b) {
    splash(); $('#popArt').textContent = '🍾'; $('#popK').textContent = 'A MESSAGE IN A BOTTLE';
    $('#popT').textContent = `From ${b.name}`; $('#popB').textContent = b.note; $('#popA').hidden = true; pop.hidden = false;
  }
  $('#popX').addEventListener('click', () => { pop.hidden = true; });
  function confetti() {
    const r = cv.getBoundingClientRect();
    for (let i = 0; i < 24; i++) { const s = document.createElement('i'); s.className = 'coin'; s.style.left = (r.left + r.width / 2) + 'px'; s.style.top = (r.top + r.height / 2) + 'px'; s.style.setProperty('--dx', ((Math.random() - 0.5) * 500) + 'px'); s.style.setProperty('--dy', (-120 - Math.random() * 280) + 'px'); document.body.appendChild(s); setTimeout(() => s.remove(), 1500); }
  }

  // ---- the end of the day's dig, and the share grid ----
  let ended = false;
  function endGame() {
    if (ended) return; ended = true;
    const f = foundN();
    $('#end').hidden = false;
    $('#endT').textContent = f === CHESTS ? `All ${CHESTS} chests in ${st.dug.length} digs!` : `${f} of ${CHESTS} chests found`;
    $('#endB').textContent = f === CHESTS ? 'The whole crew is accounted for. A new island washes up tomorrow.' : 'The rest stay buried. A new island washes up tomorrow.';
    const row = st.dug.map(i => chests.includes(i) ? '💰' : heat(i).emoji);
    const lines = []; for (let k = 0; k < row.length; k += 10) lines.push(row.slice(k, k + 10).join(''));
    const text = `Treasure Island #${num} 🏴‍☠️ ${f}/${CHESTS} chests, ${st.dug.length} digs\n${lines.join('\n')}`;
    $('#grid').textContent = text;
    $('#share').onclick = async () => {
      const url = 'https://pointcast.xyz/treasure-island/';
      try { if (navigator.share) { await navigator.share({ text, url }); return; } } catch { return; }
      try { await navigator.clipboard.writeText(`${text}\n${url}`); $('#share').textContent = 'Copied'; } catch {}
    };
    $('#post').href = `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent('https://pointcast.xyz/treasure-island/')}`;
    // show where the rest were
    for (const c of chests) if (!st.dug.includes(c)) { const gx = c % COLS, gy = Math.floor(c / COLS); x.strokeStyle = '#7a4a22'; x.setLineDash([3, 3]); x.lineWidth = 2; x.strokeRect(gx * T + 4, gy * T + 4, T - 8, T - 8); x.setLineDash([]); }
  }

  // ---- throw a bottle ----
  const dlg = $('#bottle');
  $('#throw').addEventListener('click', () => { dlg.hidden = false; $('#note').focus(); });
  $('#bCancel').addEventListener('click', () => { dlg.hidden = true; });
  $('#bForm').addEventListener('submit', async e => {
    e.preventDefault();
    const name = C.clean($('#bName').value, 40) || 'a sailor', note = C.clean($('#note').value, 120);
    if (!note) { $('#note').focus(); return; }
    const btn = $('#bSend'); btn.disabled = true; btn.textContent = 'Throwing…';
    try {
      const res = await fetch('/api/loom', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'append', to: ROOM, kind: 'note', from: { name, kind: 'human' }, body: `🍾 ${note}` }) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || j.ok === false) throw new Error(j.error || res.status);
      splash(); dlg.hidden = true; $('#note').value = '';
      await loadBottles(); draw(); say('Your bottle is in the water. Look for it on the shore.');
    } catch (err) { say(/429|rate|limit/i.test(String(err)) ? 'The sea is busy. Try again in a minute.' : 'The bottle didn’t make it. Try again in a moment.'); }
    finally { btn.disabled = false; btn.textContent = 'Throw it'; }
  });

  $('#num').textContent = `Island #${num} · ${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'America/Los_Angeles' })}`;
  await prepCrew(); await loadBottles();
  addEventListener('resize', size); size();
  if (!st.dug.length) say('Tap the island to dig. The dot on each hole says how close the nearest chest is.');
})();
