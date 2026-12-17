// Paint Chips: pick up a chip, paint the Noun. Paint all four parts and the board opens.
(async () => {
  const C = window.ChipCode;
  const DATA = JSON.parse(document.getElementById('chips-data').textContent);
  const BOARDS = DATA.boards;
  const $ = s => document.querySelector(s);
  const body = document.body;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // per-browser memory (may be unavailable)
  const KEY = 'paintchips:v1';
  const mem = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
  mem.done = Array.isArray(mem.done) ? mem.done.filter(s => BOARDS.some(b => b.slug === s)) : [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch {} };

  // sound
  let ac = null;
  const NOTES = [392, 440, 523.25, 587.33, 659.25, 783.99, 880, 1046.5];
  function tone(f, d = 0.15, type = 'sine', vol = 0.16, slide = 0.6, delay = 0) {
    if (mem.muted) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f * slide), t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + 0.03);
    } catch {}
  }
  const pick = i => { tone(NOTES[i % 8] * 2, 0.08, 'triangle', 0.12, 1.4); };
  const splat = i => { tone(NOTES[i % 8], 0.22, 'sine', 0.2, 0.5); tone(NOTES[i % 8] * 1.5, 0.12, 'triangle', 0.05, 0.8, 0.03); };
  const nope = () => tone(160, 0.12, 'square', 0.04, 0.8);
  const chord = () => [0, 2, 4, 5, 7].forEach((n, i) => tone(NOTES[n], 0.6, 'triangle', 0.1, 1, i * 0.08));
  const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch {} };

  const sb = $('#sound');
  const paintSound = () => { if (!sb) return; sb.textContent = mem.muted ? '🔇' : '🔊'; sb.setAttribute('aria-pressed', mem.muted ? 'true' : 'false'); };
  if (sb) sb.addEventListener('click', () => { mem.muted = !mem.muted; save(); paintSound(); if (!mem.muted) pick(3); });
  paintSound();

  function trayChips(host, here) {
    if (!host) return;
    for (const b of BOARDS) {
      const a = document.createElement('a');
      a.className = 'tchip' + (b.slug === here ? ' here' : '') + (mem.done.includes(b.slug) ? ' done' : '');
      a.href = `/chips/${b.slug}/`;
      a.innerHTML = `<span class="sw">${b.colors.map(c => `<i style="background:${c}"></i>`).join('')}</span><b class="star" aria-hidden="true">⭐</b><span class="nm"></span>`;
      a.querySelector('.nm').textContent = b.short;
      host.appendChild(a);
    }
    const h = host.querySelector('.here'); if (h) host.scrollLeft = h.offsetLeft - host.clientWidth / 2 + h.offsetWidth / 2;
  }

  // ---- the shelf (index) ----
  const shelf = $('#shelf');
  if (shelf) {
    for (const b of BOARDS) {
      const t = await C.traitsFromNames(b.traits);
      const { canvas } = await C.nounCanvas(t, { b: b.colors[b.paint.b], a: b.colors[b.paint.a], h: b.colors[b.paint.h], g: b.colors[b.paint.g] }, { size: 192, bg: b.colors[5] });
      const a = document.createElement('a'); a.href = `/chips/${b.slug}/`; a.className = 'card-s';
      a.innerHTML = `<div class="strip">${b.colors.map(c => `<i style="background:${c}"></i>`).join('')}</div>`;
      a.prepend(canvas);
      const n = document.createElement('div'); n.className = 'nm'; n.textContent = b.board; a.appendChild(n);
      const s = document.createElement('small'); s.textContent = mem.done.includes(b.slug) ? '⭐ painted' : `${b.id} · ${b.pins} pins`; a.appendChild(s);
      shelf.appendChild(a);
    }
    const count = $('#count'); if (count) count.textContent = `${mem.done.length} of ${BOARDS.length} painted`;
    const made = $('#madeShelf');
    if (made) {
      try {
        const list = await C.readShelf(30);
        if (!list.length) made.outerHTML = '<p class="foot">Nobody has added one yet. Be the first.</p>';
        for (const it of list) {
          const r = it.raw;
          const sug = C.suggestPaint(r.c); const paints = {}; C.PARTS.forEach((k, i) => { paints[k] = r.p[i] >= 0 ? r.c[r.p[i]] : r.c[sug[i]]; });
          const { canvas } = await C.nounCanvas(r.t, paints, { size: 192, bg: r.c[r.c.length - 1] });
          const a = document.createElement('a'); a.href = `/chips/play/#${it.hash}`; a.className = 'card-s';
          a.innerHTML = `<div class="strip">${r.c.map(c => `<i style="background:${c}"></i>`).join('')}</div>`;
          a.prepend(canvas);
          const n = document.createElement('div'); n.className = 'nm'; n.textContent = r.n; a.appendChild(n);
          const s = document.createElement('small'); s.textContent = r.f ? `from ${r.f}` : 'made at /chips/make'; a.appendChild(s);
          made.appendChild(a);
        }
      } catch { made.outerHTML = '<p class="foot">The shelf didn’t load just now.</p>'; }
    }
    return;
  }

  // ---- one board (a house board, or one someone made) ----
  let B;
  const custom = body.dataset.custom === '1';
  if (custom) {
    const raw = C.decode(location.hash);
    if (!raw) { $('#cork').innerHTML = '<p class="broken">This paint-chip link didn’t come through whole.<br><a href="/chips/make/">Make your own →</a></p>'; return; }
    B = { id: 'MY', slug: 'custom', board: raw.n, short: raw.n, colors: raw.c, names: raw.k, url: raw.u, from: raw.f, raw,
      traitsIdx: raw.t, line: raw.f ? `Paint chips from ${raw.f}.` : 'Paint chips somebody made for you.' };
    document.title = `${raw.n} · Paint Chips`;
    $('#bname').textContent = raw.n; $('#bline').textContent = B.line;
    $('#bmeta').textContent = raw.f ? `from ${raw.f} · whole CC0 Noun` : 'whole CC0 Noun';
    const bl = $('#blist'); raw.c.forEach((c, i) => { const d = document.createElement('div'); d.innerHTML = `<i style="background:${c}"></i><span><b></b><small>${c.toUpperCase()}</small></span>`; d.querySelector('b').textContent = raw.k[i]; bl.appendChild(d); });
  } else {
    B = BOARDS.find(b => b.slug === body.dataset.board);
    B.traitsIdx = await C.traitsFromNames(B.traits);
  }
  const root = document.documentElement.style;
  const light = B.colors[B.colors.length - 1], dark = B.colors[0];
  root.setProperty('--paper', light); root.setProperty('--ink', C.lum(C.rgb(dark)) < 0.3 ? dark : '#1d1b18');
  root.setProperty('--hi', B.colors[custom ? C.suggestPaint(B.colors)[2] : B.paint.g]);

  // chips on the cork
  const chipsHost = $('#chips');
  const chipEls = B.colors.map((col, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip';
    b.style.setProperty('--c', col); b.style.setProperty('--r', ((i * 37) % 9 - 4) + 'deg');
    b.innerHTML = `<i class="pin" aria-hidden="true"></i><span class="sw"></span><span class="lab"><b></b><small>${col.toUpperCase()}</small></span>`;
    b.querySelector('b').textContent = B.names[i] || C.colorName(col);
    b.setAttribute('aria-label', `Pick up ${B.names[i] || C.colorName(col)}`);
    b.addEventListener('click', () => grab(i));
    chipsHost.appendChild(b);
    return b;
  });

  // the Noun
  const wrap = $('#noun'), hint = $('#hint');
  let paints = { b: null, a: null, h: null, g: null }, partMap = [], brush = null, won = false;
  const qp = new URLSearchParams(location.search).get('p');
  if (custom) C.PARTS.forEach((k, i) => { const v = B.raw.p[i]; if (v >= 0) paints[k] = B.colors[v]; });
  else if (qp && /^[0-5]{4}$/.test(qp)) C.PARTS.forEach((k, i) => { paints[k] = B.colors[+qp[i]] || null; });

  async function draw(pop) {
    const { canvas, part } = await C.nounCanvas(B.traitsIdx, paints, { size: 640 });
    partMap = part; canvas.id = 'nc'; canvas.setAttribute('aria-hidden', 'true');
    wrap.querySelector('canvas')?.remove(); wrap.prepend(canvas);
    if (pop && !reduce) { wrap.classList.remove('pop'); void wrap.offsetWidth; wrap.classList.add('pop'); }
    paintProgress();
  }
  const painted = () => C.PARTS.filter(k => paints[k]).length;

  function paintProgress() {
    const n = painted();
    const dots = $('#dots'); dots.textContent = '';
    for (let i = 0; i < 4; i++) { const s = document.createElement('span'); if (paints[C.PARTS[i]]) { s.className = 'on'; s.style.background = paints[C.PARTS[i]]; } dots.appendChild(s); }
    $('#lvl').textContent = mem.done.length;
    $('#step').textContent = won ? 'Painted!' : `${n} of 4 painted`;
    const share = $('#share');
    if (share) {
      const idx = C.PARTS.map(k => paints[k] ? B.colors.indexOf(paints[k]) : -1);
      share.dataset.url = custom ? C.link({ ...B.raw, p: idx }) : `${C.SITE}/chips/${B.slug}/${idx.every(v => v >= 0) ? `?p=${idx.join('')}` : ''}`;
    }
  }

  const dot = $('#dot');
  function grab(i) {
    if (brush === i) { brush = null; chipEls[i].classList.remove('up'); dot.hidden = true; body.classList.remove('loaded'); hint.textContent = 'Pick up a chip.'; return; }
    chipEls.forEach(c => c.classList.remove('up'));
    brush = i; chipEls[i].classList.add('up'); pick(i); buzz(6);
    dot.style.background = B.colors[i]; dot.hidden = false; body.classList.add('loaded');
    hint.textContent = `Now tap a part of the Noun: body, accessory, head or glasses.`;
  }
  addEventListener('pointermove', e => { if (!dot.hidden) { dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; } }, { passive: true });

  function paintPart(k, x, y) {
    if (brush == null) {
      nope(); hint.textContent = 'Pick up a chip first.';
      if (!reduce) chipEls.forEach((c, i) => { c.classList.remove('wig'); void c.offsetWidth; c.classList.add('wig'); });
      return;
    }
    paints[k] = B.colors[brush]; splat(brush); buzz(10);
    if (x != null) ripple(x, y, B.colors[brush]);
    draw(true).then(() => {
      hint.textContent = painted() < 4 ? `${C.PART_NAMES[k][0].toUpperCase() + C.PART_NAMES[k].slice(1)} painted ${B.names[brush] || ''}. ${4 - painted()} to go.` : hint.textContent;
      if (painted() === 4 && !won) win();
    });
  }
  function ripple(x, y, col) {
    if (reduce) return;
    const r = document.createElement('span'); r.className = 'ripple'; r.style.left = x + 'px'; r.style.top = y + 'px'; r.style.background = col;
    document.body.appendChild(r); setTimeout(() => r.remove(), 700);
  }
  wrap.addEventListener('click', e => {
    const c = wrap.querySelector('canvas'); const r = c.getBoundingClientRect();
    const gx = Math.floor((e.clientX - r.left) / r.width * 32), gy = Math.floor((e.clientY - r.top) / r.height * 32);
    let k = partMap[gy * 32 + gx] || null;
    if (!k) { for (const [dx, dy] of [[0, 1], [1, 0], [0, -1], [-1, 0], [1, 1], [-1, -1]]) { k = partMap[(gy + dy) * 32 + gx + dx]; if (k) break; } }
    if (!k) { nope(); hint.textContent = 'That’s the wall. Tap the Noun.'; return; }
    paintPart(k, e.clientX, e.clientY);
  });
  document.querySelectorAll('[data-part]').forEach(b => b.addEventListener('click', () => paintPart(b.dataset.part)));

  function confetti() {
    if (reduce) return;
    const r = wrap.getBoundingClientRect();
    for (let i = 0; i < 26; i++) {
      const s = document.createElement('i'); s.className = 'conf';
      s.style.left = (r.left + r.width / 2) + 'px'; s.style.top = (r.top + r.height * 0.4) + 'px';
      s.style.background = B.colors[i % B.colors.length];
      s.style.setProperty('--dx', ((Math.random() - 0.5) * 520) + 'px'); s.style.setProperty('--dy', (-120 - Math.random() * 260) + 'px');
      s.style.setProperty('--r', ((Math.random() - 0.5) * 720) + 'deg'); s.style.animationDelay = (Math.random() * 0.15) + 's';
      document.body.appendChild(s); setTimeout(() => s.remove(), 1600);
    }
  }
  function win(quiet) {
    won = true;
    if (!custom && !mem.done.includes(B.slug)) { mem.done.push(B.slug); save(); }
    const tc = document.querySelector(`.tchip[href="/chips/${B.slug}/"]`); if (tc) tc.classList.add('done');
    if (!quiet) { chord(); buzz([10, 40, 10]); confetti(); wrap.classList.add('happy'); }
    hint.textContent = custom ? 'Painted.' : 'Painted. The board is open.';
    $('#go').classList.add('show'); $('#after').classList.add('show');
    brush = null; chipEls.forEach(c => c.classList.remove('up')); dot.hidden = true; body.classList.remove('loaded');
    paintProgress();
  }

  // buttons after painting
  $('#download').addEventListener('click', async () => {
    const size = 1080, cv = document.createElement('canvas'); cv.width = cv.height = size;
    const x = cv.getContext('2d');
    x.fillStyle = light; x.fillRect(0, 0, size, size);
    const { canvas } = await C.nounCanvas(B.traitsIdx, paints, { size: 800 });
    x.imageSmoothingEnabled = false; x.drawImage(canvas, 140, 40);
    const w = size / B.colors.length;
    B.colors.forEach((c, i) => { x.fillStyle = c; x.fillRect(i * w, 880, w + 1, 200); });
    x.fillStyle = C.inkFor(B.colors[0]); x.font = '700 30px Jost, sans-serif'; x.fillText(`PAINT CHIPS · ${B.board}`.slice(0, 60).toUpperCase(), 32, 1040);
    cv.toBlob(bl => { const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = `paint-chips-${B.slug}.png`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800); }, 'image/png');
  });
  $('#share').addEventListener('click', async () => {
    const url = $('#share').dataset.url;
    try { if (navigator.share) { await navigator.share({ title: `${B.board} · Paint Chips`, url }); return; } } catch { return; }
    try { await navigator.clipboard.writeText(url); $('#share').textContent = 'Link copied'; } catch { prompt('Copy this link', url); }
    setTimeout(() => { $('#share').textContent = 'Share my colours'; }, 1800);
  });
  if (custom) {
    const go = $('#go');
    if (B.url) { go.href = B.url; go.textContent = '📌 Open their board'; go.target = '_blank'; go.rel = 'noopener'; $('#skip').href = B.url; }
    else { go.href = '/chips/make/'; go.textContent = '🎨 Make your own chips'; $('#skip').remove(); }
  }

  trayChips($('#tray'), custom ? null : B.slug);
  await draw(false);
  if (painted() === 4) win(true);
  else hint.textContent = 'Pick up a chip.';
})();
