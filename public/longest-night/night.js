// Longest Night: a building of windows. Each light is one public Loom message in #longest-night.
(async () => {
  const C = window.ChipCode;
  const $ = s => document.querySelector(s);
  const ROOM = '#longest-night';
  const SOLSTICE = Date.parse('2026-12-21T20:50:00Z'); // Royal Museums Greenwich: 21 Dec 2026, 20:50 UTC
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WARM = [['#3b2414', '#f2a93b', '#ffd36e', '#c8572b', '#fff1c9'], ['#2a1d2b', '#e8794a', '#ffcf7a', '#b13a5a', '#fff4dc'], ['#1d2340', '#f3b34c', '#ffe08f', '#d0602f', '#fff6e0'], ['#2b2117', '#f6c454', '#ffe7a3', '#9a4a2a', '#fffaf0']];

  // countdown
  function tickClock() {
    const ms = SOLSTICE - Date.now();
    if (ms > 0) {
      const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
      $('#clock').textContent = `${d ? `${d} day${d > 1 ? 's' : ''}, ` : ''}${h} hour${h === 1 ? '' : 's'}, ${m} minute${m === 1 ? '' : 's'} to the solstice`;
      $('#when').textContent = 'Mon Dec 21 · 12:50 pm Pacific · 20:50 UTC';
    } else if (ms > -864e5 * 2) { $('#clock').textContent = 'The solstice has passed. The days get longer from here.'; $('#when').textContent = 'Mon Dec 21 · 12:50 pm Pacific'; }
    else { $('#clock').textContent = 'The days are getting longer.'; $('#when').textContent = 'Lights from the longest night, 2026'; }
  }
  tickClock(); setInterval(tickClock, 30000);

  // sound
  let ac = null, mute = false;
  try { mute = JSON.parse(localStorage.getItem('longestnight:muted') || 'false'); } catch {}
  const sb = $('#sound'); const paintS = () => { sb.textContent = mute ? '🔇' : '🔔'; }; paintS();
  sb.addEventListener('click', () => { mute = !mute; try { localStorage.setItem('longestnight:muted', JSON.stringify(mute)); } catch {} paintS(); if (!mute) bell(660); });
  function bell(f = 523) {
    if (mute) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      [1, 2.76, 5.4].forEach((k, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = 'sine'; o.frequency.value = f * k; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12 / (i + 1), t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4 / (i + 1)); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 2.5); });
    } catch {}
  }

  // the lights
  const hash = s => {
    let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
    h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; // spread the bits
    return h >>> 0;
  };
  function cleanWish(body) {
    let t = String(body || '').replace(/^🕯\s*/, '').trim();
    if (/https?:|www\.|@\w/.test(t)) t = '';
    return t.slice(0, 80) || 'a light';
  }
  let lights = [];
  async function load() {
    try {
      const j = await (await fetch(`/api/loom?to=${encodeURIComponent(ROOM)}`)).json();
      lights = (j.messages || []).filter(m => m && m.id && !m.parent && /^🕯/.test(String(m.body || '').trim())).map(m => ({ id: m.id, name: (m.from?.name || 'a neighbor').slice(0, 40), wish: cleanWish(m.body), at: m.at }));
    } catch { lights = []; }
  }

  const bld = $('#building');
  const cols = () => (innerWidth < 560 ? 5 : 8);
  let order = [];
  async function render(fresh) {
    const d = await C.loadNouns();
    const n = lights.length, c = cols();
    const total = Math.max(c * 6, Math.ceil((n + c * 2) / c) * c);
    // a stable scattered order, so the building lights up like a real one
    order = Array.from({ length: total }, (_, i) => i).sort((a, b) => hash('w' + a) - hash('w' + b));
    bld.style.setProperty('--cols', c);
    bld.textContent = '';
    const slots = new Array(total).fill(null);
    lights.forEach((l, i) => { slots[order[i % total]] = l; });
    for (let i = 0; i < total; i++) {
      const w = document.createElement('button'); w.type = 'button'; w.className = 'win';
      const l = slots[i];
      if (l) {
        w.classList.add('lit'); if (fresh && l.id === fresh) w.classList.add('new');
        const hh = hash(l.id), pal = WARM[hh % WARM.length];
        const t = ['b', 'a', 'h', 'g'].map((k, j) => (hash(l.id + k) % d[k].length));
        const p = C.suggestPaint(pal);
        const { canvas } = await C.nounCanvas(t, { b: pal[p[0]], a: pal[p[1]], h: pal[p[2]], g: pal[p[3]] }, { size: 64 });
        w.appendChild(canvas);
        w.setAttribute('aria-label', `A light from ${l.name}: ${l.wish}`);
        w.addEventListener('click', () => showWish(l, w));
        w.style.setProperty('--d', `${(hh % 40) / 10}s`);
      } else {
        w.setAttribute('aria-label', 'A dark window. Light it.');
        w.addEventListener('click', () => openForm());
      }
      bld.appendChild(w);
    }
    $('#count').textContent = n === 1 ? '1 window lit' : `${n} windows lit`;
    const feed = $('#feed'); feed.textContent = '';
    for (const l of [...lights].reverse().slice(0, 12)) { const li = document.createElement('li'); li.innerHTML = '<b></b> <span></span>'; li.querySelector('b').textContent = l.name; li.querySelector('span').textContent = l.wish; feed.appendChild(li); }
    if (!n) feed.innerHTML = '<li class="quiet">No lights yet. Be the first.</li>';
  }

  const tip = $('#tip');
  function showWish(l, w) {
    tip.hidden = false; $('#tipName').textContent = l.name; $('#tipWish').textContent = l.wish;
    $('#tipAt').textContent = l.at ? new Date(l.at).toLocaleString('en-US', { weekday: 'short', hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles' }) + ' PT' : '';
    const r = w.getBoundingClientRect(), s = $('#scene').getBoundingClientRect();
    tip.style.left = Math.max(8, Math.min(s.width - 248, r.left - s.left + r.width / 2 - 120)) + 'px'; tip.style.top = (r.top - s.top - 8) + 'px';
    bell(392 + (hash(l.id) % 5) * 66);
  }
  document.addEventListener('click', e => { if (!e.target.closest('.win.lit') && !e.target.closest('#tip')) tip.hidden = true; });

  // light a window
  const dlg = $('#light');
  function openForm() { dlg.hidden = false; $('#wish').focus(); }
  $('#lightBtn').addEventListener('click', openForm);
  $('#cancel').addEventListener('click', () => { dlg.hidden = true; });
  $('#lightForm').addEventListener('submit', async e => {
    e.preventDefault();
    const name = C.clean($('#name').value, 40) || 'a neighbor', wish = C.clean($('#wish').value, 80);
    const btn = $('#send'); btn.disabled = true; btn.textContent = 'Lighting…';
    try {
      const res = await fetch('/api/loom', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'append', to: ROOM, kind: 'note', from: { name, kind: 'human' }, body: `🕯 ${wish || 'a light'}` }) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || j.ok === false) throw new Error(j.error || res.status);
      const id = j.message?.id || ('m_' + Date.now());
      lights.push({ id, name, wish: cleanWish(wish), at: new Date().toISOString() });
      dlg.hidden = true; $('#wish').value = '';
      await render(id); bell(784);
      if (!reduce) { const nw = bld.querySelector('.win.new'); if (nw) nw.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      $('#status').textContent = 'Your window is lit. Thank you.';
    } catch (err) {
      $('#status').textContent = /429|rate|limit/i.test(String(err)) ? 'Lots of lights going on right now. Try again in a minute.' : 'That didn’t go through. Try again in a moment.';
    } finally { btn.disabled = false; btn.textContent = 'Light it'; }
  });

  await load(); await render();
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => render(), 250); });
  setInterval(async () => { const before = lights.length; await load(); if (lights.length !== before) render(); }, 60000);
})();
