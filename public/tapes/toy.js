// Tape Toys: a little toy for each Mixtapes playlist. Wind it up, then press play.
// Plays go through /listen/<slug>?from=toy, which counts them (no visitor data) and opens Spotify.
(async () => {
  const DATA = JSON.parse(document.getElementById('tapes-data').textContent);
  const TAPES = DATA.tapes;
  const SLUG = document.body.dataset.tape || null;
  const CUSTOM = document.body.dataset.custom === '1';
  let tape = TAPES.find(t => t.slug === SLUG) || null;
  const $ = s => document.querySelector(s);
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- light per-browser memory (may be unavailable) ----
  const KEY = 'tapetoys:v1';
  const mem = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
  mem.wound = Array.isArray(mem.wound) ? mem.wound.filter(s => TAPES.some(t => t.slug === s)) : [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch {} };

  // ---- sound ----
  let ac = null;
  const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5];
  function tone(f, d = 0.15, type = 'sine', vol = 0.18, slide = 0.6, delay = 0) {
    if (mem.muted) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const t = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(Math.max(20, f * slide), t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + 0.03);
    } catch {}
  }
  const plop = (i = 0) => { const f = SCALE[i % SCALE.length]; tone(f * 1.5, 0.11, 'sine', 0.22, 0.45); tone(f, 0.2, 'triangle', 0.07, 1); };
  const tick = () => tone(2200, 0.025, 'square', 0.025, 0.9);
  const boing = () => { tone(180, 0.35, 'sine', 0.22, 2.4); tone(360, 0.2, 'triangle', 0.05, 1.8); };
  const chord = () => [0, 2, 4, 5, 7].forEach((n, i) => tone(SCALE[n], 0.5, 'triangle', 0.12, 1, i * 0.09));
  const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch {} };

  // ---- cassette drawing ----
  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  let uid = 0;
  function cassette(t, { small = false } = {}) {
    const id = 'c' + (++uid);
    const svg = el('svg', { viewBox: '-8 -8 416 266', role: 'img', 'aria-label': `A cassette tape called “${t.name}”` });
    const defs = el('defs', {}, svg);
    const gb = el('linearGradient', { id: id + 'g', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    el('stop', { offset: 0, 'stop-color': `color-mix(in srgb, ${t.hi} 70%, #fff)` }, gb);
    el('stop', { offset: 0.55, 'stop-color': t.hi }, gb);
    el('stop', { offset: 1, 'stop-color': `color-mix(in srgb, ${t.hi} 82%, #000)` }, gb);
    const fc = el('clipPath', { id: id + 'f' }, defs); el('rect', { x: 34, y: 30, width: 88, height: 88, rx: 16 }, fc);
    const wc = el('clipPath', { id: id + 'w' }, defs); el('rect', { x: 96, y: 146, width: 208, height: 66, rx: 33 }, wc);
    el('rect', { x: 0, y: 0, width: 400, height: 250, rx: 34, fill: `url(#${id}g)` }, svg);
    el('rect', { x: 2, y: 2, width: 396, height: 246, rx: 32, fill: 'none', stroke: 'rgba(0,0,0,.14)', 'stroke-width': 4 }, svg);
    el('rect', { x: 30, y: 6, width: 200, height: 9, rx: 4.5, fill: '#fff', opacity: 0.4 }, svg);
    el('rect', { x: 22, y: 20, width: 356, height: 112, rx: 18, fill: t.card }, svg);
    el('image', { href: t.figUrl || `/tapes/fig/${t.slug}.png`, x: 34, y: 30, width: 88, height: 88, 'clip-path': `url(#${id}f)`, preserveAspectRatio: 'xMidYMid slice', style: 'image-rendering:pixelated' }, svg);
    const fs = Math.max(19, Math.min(36, 470 / Math.max(6, t.name.length)));
    const name = el('text', { x: 136, y: 76, class: 'tname', 'data-fs': fs, 'font-family': 'Marker, cursive', 'font-size': fs, fill: t.ink }, svg);
    name.textContent = t.name;
    const sub = el('text', { x: 137, y: 104, 'font-family': 'Jost, sans-serif', 'font-weight': 700, 'font-size': 13, 'letter-spacing': 2.5, fill: t.hi }, svg);
    sub.textContent = t.sub || `${t.id} · C-${t.mins} · SIDE A`;
    // the face: the window, two reels for eyes, cheeks and a smile
    el('rect', { x: 96, y: 146, width: 208, height: 66, rx: 33, fill: t.ink, opacity: 0.92 }, svg);
    const spools = el('g', { 'clip-path': `url(#${id}w)` }, svg);
    const spL = el('circle', { cx: 150, cy: 179, r: 30, fill: '#7a4b2f' }, spools);
    const spR = el('circle', { cx: 250, cy: 179, r: 21, fill: '#7a4b2f' }, spools);
    const eyes = [150, 250].map(cx => {
      const g = el('g', { transform: `translate(${cx} 179)` }, svg);
      const blink = el('g', {}, g);
      const spin = el('g', {}, blink);
      el('circle', { r: 19, fill: '#fffdf8' }, spin);
      for (let k = 0; k < 6; k++) el('rect', { x: -2.5, y: -19, width: 5, height: 7, rx: 1.5, fill: t.ink, transform: `rotate(${k * 60})` }, spin);
      el('circle', { r: 8, fill: t.ink }, spin);
      el('circle', { cx: -5, cy: -6, r: 3.2, fill: '#fff' }, blink);
      return { blink, spin };
    });
    el('ellipse', { cx: 66, cy: 186, rx: 17, ry: 10, fill: '#ff6f86', opacity: 0.3 }, svg);
    el('ellipse', { cx: 334, cy: 186, rx: 17, ry: 10, fill: '#ff6f86', opacity: 0.3 }, svg);
    const smile = el('path', { d: 'M184 226 Q200 236 216 226', stroke: t.ink, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, svg);
    for (const [x, y] of [[20, 230], [380, 230], [200, 244]]) el('circle', { cx: x, cy: y, r: 4.5, fill: 'rgba(0,0,0,.22)' }, svg);
    return { svg, spL, spR, eyes, smile };
  }

  // shrink names that run off the label (needs the font loaded and the svg on the page)
  function fitNames() {
    for (const n of document.querySelectorAll('text.tname')) {
      const fs = +n.dataset.fs; n.setAttribute('font-size', fs);
      let w = 0; try { w = n.getComputedTextLength(); } catch {}
      if (w > 230) n.setAttribute('font-size', (fs * 230 / w).toFixed(1));
    }
  }
  const fitLater = () => { fitNames(); if (document.fonts) document.fonts.ready.then(fitNames); };

  // ---- shell: logo, sound, tray ----
  function chips(host) {
    for (const t of TAPES) {
      const a = document.createElement('a');
      a.className = 'chip' + (t.slug === SLUG ? ' here' : '') + (mem.wound.includes(t.slug) ? ' wound' : '');
      a.href = `/tapes/${t.slug}/`; a.style.setProperty('--c', t.hi); a.dataset.slug = t.slug;
      a.innerHTML = `<div class="mini"><img src="/tapes/fig/${t.slug}.png" alt=""></div><b class="star" aria-hidden="true">⭐</b><span></span>`;
      a.querySelector('span').textContent = t.name;
      a.setAttribute('aria-label', `${t.name}${mem.wound.includes(t.slug) ? ', wound up' : ''}`);
      host.appendChild(a);
    }
    const here = host.querySelector('.here');
    if (here) host.scrollLeft = here.offsetLeft - host.clientWidth / 2 + here.offsetWidth / 2;
  }
  const soundBtn = $('#sound');
  const paintSound = () => { soundBtn.textContent = mem.muted ? '🔇' : '🔊'; soundBtn.setAttribute('aria-pressed', mem.muted ? 'true' : 'false'); };
  soundBtn.addEventListener('click', () => { mem.muted = !mem.muted; save(); paintSound(); if (!mem.muted) plop(4); });
  paintSound();

  // ---- a tape someone made at /tapes/make/ (it lives in the link) ----
  if (CUSTOM) {
    const raw = window.TapeCode && TapeCode.decode(location.hash);
    tape = raw ? await TapeCode.toTape(raw) : null;
    if (!tape) {
      $('#stage').innerHTML = '<p class="broken">This tape link didn’t come through whole.<br><a href="/tapes/make/">Make a tape →</a></p>';
      return;
    }
    const root = document.documentElement.style;
    for (const k of ['field', 'card', 'ink', 'hi']) root.setProperty('--' + k, tape[k]);
    document.title = `${tape.name} · a tape from ${tape.from} · Tape Toys`;
    const tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.content = tape.field;
    $('#cname').textContent = tape.name;
    $('#ctag').textContent = tape.tag;
    const fill = (host, rows) => { host.textContent = ''; for (const [s, a] of rows) { const li = document.createElement('li'); li.textContent = s; if (a) { const sm = document.createElement('small'); sm.textContent = a; li.appendChild(sm); } host.appendChild(li); } };
    fill($('#sideA'), tape.a.length ? tape.a : [['(the songs are a surprise)', 'press play to find out']]);
    fill($('#sideB'), tape.b.length ? tape.b : [['(nothing listed)', '']]);
    $('#cfrom').textContent = `from ${tape.from}`;
    $('#cmins').textContent = tape.mins ? `C-${tape.mins}` : 'C-??';
    for (const a of [$('#play'), $('#skip')]) { a.href = tape.play; a.target = '_blank'; a.rel = 'noopener'; }
  }

  // ---- the shelf (index page) ----
  if (!tape) {
    const shelf = $('#shelf');
    const kinds = { pop: 'pop the keys', jelly: 'poke the jelly', wind: 'wind the reels', pull: 'pull the tape', breathe: 'breathe with it', lighters: 'light the crowd' };
    for (const t of TAPES) {
      const a = document.createElement('a');
      a.href = `/tapes/${t.slug}/`;
      a.appendChild(cassette(t, { small: true }).svg);
      const n = document.createElement('div'); n.textContent = t.name; a.appendChild(n);
      const s = document.createElement('small');
      s.textContent = mem.wound.includes(t.slug) ? '⭐ wound up' : kinds[t.toy];
      if (mem.wound.includes(t.slug)) s.className = 'w';
      a.appendChild(s); shelf.appendChild(a);
    }
    $('#count').textContent = `${mem.wound.length} of ${TAPES.length} wound up`;
    fitLater();
    const made = $('#madeShelf');
    if (made && window.TapeCode) {
      try {
        const list = await TapeCode.readShelf(30);
        if (!list.length) made.outerHTML = '<p class="foot">Nobody has added one yet. Be the first.</p>';
        for (const it of list) {
          const t = await TapeCode.toTape(it.raw);
          const a = document.createElement('a'); a.href = `/tapes/play/#${it.hash}`;
          a.appendChild(cassette(t, { small: true }).svg);
          const n = document.createElement('div'); n.textContent = t.name; a.appendChild(n);
          const sm = document.createElement('small'); sm.textContent = `from ${t.from} · ${TapeCode.TOY_NAMES[t.toy]}`; a.appendChild(sm);
          made.appendChild(a);
        }
        fitLater();
      } catch { made.outerHTML = '<p class="foot">The shelf didn’t load just now.</p>'; }
    }
    return;
  }

  // ---- one tape ----
  const stage = $('#stage'), hint = $('#hint'), notes = $('#notes');
  const box = $('#cass');
  const C = cassette(tape);
  box.appendChild(C.svg);
  fitLater();
  chips($('#tray'));

  const GOALS = { pop: 6, jelly: 8, wind: 3, pull: 5, breathe: 4, lighters: 12 };
  const HINTS = {
    pop: 'Pop all six deck keys.',
    jelly: 'Poke the tape. It’s soft.',
    wind: 'Wind it up: draw circles around the tape, like a pencil in the reel.',
    pull: 'Pull the loose tape down. Let it snap back.',
    breathe: 'Hold to breathe in. Let go to breathe out.',
    lighters: 'Light up the crowd.',
  };
  const goal = GOALS[tape.toy];
  let count = 0, done = false;
  hint.textContent = HINTS[tape.toy];

  const dots = $('#dots');
  for (let i = 0; i < goal; i++) dots.appendChild(document.createElement('span'));
  function paintLevel() {
    $('#lvl').textContent = mem.wound.length;
    $('#lvlname').textContent = `Level ${mem.wound.length}`;
    $('#lvlname').title = `${mem.wound.length} of ${TAPES.length} tapes wound up`;
    $('#lvlstep').textContent = done ? 'Wound up. Press play.' : `Wind it up · ${count} of ${goal}`;
    [...dots.children].forEach((d, i) => d.classList.toggle('on', i < count));
  }

  // springs for the cassette body
  const S = {};
  const spring = (name, x, k, d) => (S[name] = { x, v: 0, t: x, k, d });
  const wob = tape.toy === 'jelly';
  spring('sx', 1, wob ? 320 : 260, wob ? 5 : 13); spring('sy', 1, wob ? 320 : 260, wob ? 5 : 13);
  spring('rot', 0, 200, wob ? 6 : 12); spring('ty', 0, 220, 14);
  let reelA = 0, reelV = 0, spinning = false, happy = 0.2, p = 0, breath = 0;
  const squish = (s = 1) => { if (reduce) return; S.sy.v -= 4 * s; S.sx.v += 4 * s; S.ty.v += 90 * s; };

  function float(x, y, n = 1, big = false) {
    if (reduce) return;
    const r = stage.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'note';
      s.textContent = ['♪', '♫', '★', '♪', '•'][Math.floor(Math.random() * 5)];
      s.style.left = (x - r.left - 10 + (big ? (Math.random() - 0.5) * 260 : 0)) + 'px';
      s.style.top = (y - r.top - 16 + (big ? (Math.random() - 0.5) * 80 : 0)) + 'px';
      s.style.setProperty('--dx', ((Math.random() - 0.5) * (big ? 200 : 70)) + 'px');
      s.style.setProperty('--r', ((Math.random() - 0.5) * 60) + 'deg');
      if (big) s.style.color = [tape.hi, tape.ink, '#f2b632', '#ff6f86'][i % 4];
      s.style.animationDelay = (big ? Math.random() * 0.4 : 0) + 's';
      notes.appendChild(s);
      setTimeout(() => s.remove(), 1800);
    }
  }
  const center = () => { const r = box.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * 0.55, r }; };

  function step(x, y) {
    if (done) return;
    count++;
    plop(count + (tape.toy === 'pop' ? 0 : 2));
    buzz(8);
    reelV += 360;
    happy = Math.min(1, happy + 0.6 / goal);
    if (x == null) { const c = center(); x = c.x; y = c.y - c.r.height * 0.4; }
    float(x, y);
    if (tape.toy !== 'wind') p = count / goal;
    paintLevel();
    if (count >= goal) win();
  }

  function win() {
    done = true; spinning = true; happy = 1;
    if (!tape.custom && !mem.wound.includes(tape.slug)) { mem.wound.push(tape.slug); save(); }
    const chip = document.querySelector(`.chip[data-slug="${tape.slug}"]`);
    if (chip) chip.classList.add('wound');
    setTimeout(chord, 120); buzz([10, 40, 10]);
    const c = center(); float(c.x, c.y - 40, 22, true);
    squish(1.6);
    hint.textContent = 'Wound up. Now press play.';
    $('#play').classList.add('show');
    $('#skip').style.visibility = 'hidden';
    paintLevel();
    setTimeout(() => { const pl = $('#play'); pl.focus({ preventScroll: true }); const r = pl.getBoundingClientRect(); if (r.bottom > innerHeight) pl.scrollIntoView({ block: 'end', behavior: reduce ? 'auto' : 'smooth' }); }, 400);
  }

  // ---- the six toys ----
  const toys = {
    pop() {
      stage.classList.add('up');
      const keys = document.createElement('div'); keys.className = 'keys';
      ['◀◀', '▶', '▶▶', '■', '●', '⏏'].forEach((lab, i) => {
        const b = document.createElement('button'); b.className = 'key'; b.textContent = lab;
        b.setAttribute('aria-label', ['rewind', 'play', 'fast forward', 'stop', 'record', 'eject'][i] + ' key');
        b.addEventListener('click', e => {
          if (b.classList.contains('done') || done) { plop(i); squish(0.4); return; }
          b.classList.add('done'); squish(0.8); S.rot.v += (i - 2.5) * 6;
          const r = b.getBoundingClientRect(); step(r.left + r.width / 2, r.top);
        });
        keys.appendChild(b);
      });
      stage.appendChild(keys);
    },
    jelly() {
      box.tabIndex = 0; box.setAttribute('role', 'button'); box.setAttribute('aria-label', 'Poke the tape');
      const poke = (x, y) => {
        const c = center();
        const fx = x == null ? 0 : (x - c.x) / c.r.width;
        S.rot.v += fx * 220; S.sy.v -= 7; S.sx.v += 7; S.ty.v += 160;
        step(x, y);
        if (done) plop(Math.floor(Math.random() * 8));
      };
      box.addEventListener('pointerdown', e => poke(e.clientX, e.clientY));
      box.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); poke(); } });
    },
    wind() {
      let last = null, total = 0, sinceTick = 0;
      const turn = 2 * Math.PI;
      const move = (dAng, x, y) => {
        total += Math.abs(dAng); sinceTick += Math.abs(dAng);
        reelA += dAng * 180 / Math.PI * 2.2;
        if (!done) p = Math.min(1, total / (goal * turn));
        if (sinceTick > 0.5) { sinceTick = 0; tick(); }
        while (!done && count < Math.floor(total / turn)) step(x, y);
      };
      stage.addEventListener('pointerdown', e => {
        stage.setPointerCapture(e.pointerId);
        const c = center(); last = Math.atan2(e.clientY - c.y, e.clientX - c.x);
      });
      stage.addEventListener('pointermove', e => {
        if (last == null) return;
        const c = center(), a = Math.atan2(e.clientY - c.y, e.clientX - c.x);
        let d = a - last; if (d > Math.PI) d -= turn; if (d < -Math.PI) d += turn;
        last = a; move(d, e.clientX, e.clientY);
      });
      const end = () => { last = null; };
      stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
      box.tabIndex = 0; box.setAttribute('role', 'button'); box.setAttribute('aria-label', 'Wind the tape. Use the arrow keys.');
      box.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); move(0.6); }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(-0.6); }
      });
    },
    pull() {
      const rib = el('svg', { class: 'ribbon' }, stage);
      const path = el('path', { fill: 'none', stroke: '#6b4129', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, rib);
      const shine = el('path', { fill: 'none', stroke: 'rgba(255,255,255,.28)', 'stroke-width': 2, 'stroke-linecap': 'round' }, rib);
      const end = { x: 0, y: 24, vx: 0, vy: 0 };
      let drag = null, maxPull = 0;
      const anchor = () => { const s = stage.getBoundingClientRect(), r = box.getBoundingClientRect(); return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height * 0.955, s }; };
      S.ribbon = { draw() {
        const a = anchor(), w = 14;
        const ex = a.x + end.x, ey = a.y + end.y;
        const d = `M${a.x - w} ${a.y} C ${a.x - w} ${ey - 10}, ${ex - 24} ${ey}, ${ex} ${ey} C ${ex + 24} ${ey}, ${a.x + w} ${ey - 10}, ${a.x + w} ${a.y}`;
        path.setAttribute('d', d); shine.setAttribute('d', d);
      } };
      stage.addEventListener('pointerdown', e => {
        stage.setPointerCapture(e.pointerId);
        const a = anchor(); drag = { ox: e.clientX - a.s.left - (a.x + end.x), oy: e.clientY - a.s.top - (a.y + end.y) }; maxPull = 0;
        tone(500, 0.06, 'triangle', 0.05, 0.8);
      });
      stage.addEventListener('pointermove', e => {
        if (!drag) return;
        const a = anchor();
        const nx = Math.max(-140, Math.min(140, e.clientX - a.s.left - a.x - drag.ox));
        const ny = Math.max(10, Math.min(a.s.height - a.y - 12, e.clientY - a.s.top - a.y - drag.oy));
        reelA += (ny - end.y) * 2.5;
        if (Math.floor(ny / 30) !== Math.floor(end.y / 30)) tick();
        end.x = nx; end.y = ny; end.vx = end.vy = 0; maxPull = Math.max(maxPull, ny);
      });
      const letgo = e => {
        if (!drag) return; drag = null;
        if (maxPull > 90) { boing(); const s = stage.getBoundingClientRect(); const a = anchor(); step(s.left + a.x + end.x, s.top + a.y + end.y); squish(0.7); }
      };
      stage.addEventListener('pointerup', letgo); stage.addEventListener('pointercancel', letgo);
      S.ribbon.update = dt => {
        if (drag) return;
        const ax = -300 * end.x - 9 * end.vx, ay = -300 * (end.y - 24) - 9 * end.vy;
        end.vx += ax * dt; end.vy += ay * dt; end.x += end.vx * dt; end.y += end.vy * dt;
        if (end.y < 6) { end.y = 6; end.vy = Math.abs(end.vy) * 0.4; }
      };
      box.tabIndex = 0; box.setAttribute('role', 'button'); box.setAttribute('aria-label', 'Pull the tape');
      box.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); end.vy = 900; boing(); step(); } });
    },
    breathe() {
      stage.classList.add('up');
      const b = document.createElement('button'); b.className = 'hold'; b.textContent = 'hold to breathe in';
      stage.appendChild(b);
      let t0 = null, hum = null;
      const start = e => {
        if (e) e.preventDefault();
        if (t0 != null) return; t0 = performance.now(); b.classList.add('on'); b.textContent = 'in…';
        if (!mem.muted) try {
          ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
          const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = 196;
          o.frequency.linearRampToValueAtTime(294, ac.currentTime + 4); g.gain.value = 0.0001;
          g.gain.exponentialRampToValueAtTime(0.07, ac.currentTime + 0.4); o.connect(g).connect(ac.destination); o.start(); hum = { o, g };
        } catch {}
      };
      const stop = () => {
        if (t0 == null) return;
        const held = performance.now() - t0; t0 = null; b.classList.remove('on');
        if (hum) { try { hum.g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.9); hum.o.stop(ac.currentTime + 1); } catch {} hum = null; }
        if (held > 1600) { b.textContent = 'and out'; step(); } else { b.textContent = 'a little longer'; }
        setTimeout(() => { if (t0 == null) b.textContent = done ? 'breathe again' : 'hold to breathe in'; }, 1600);
      };
      b.addEventListener('pointerdown', start); b.addEventListener('pointerup', stop);
      b.addEventListener('pointerleave', stop); b.addEventListener('pointercancel', stop);
      b.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(e); });
      b.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') stop(); });
      b.addEventListener('contextmenu', e => e.preventDefault());
      S.breath = { update() { const target = t0 == null ? 0 : Math.min(1, (performance.now() - t0) / 4000); breath += (target - breath) * 0.08; } };
    },
    lighters() {
      stage.classList.add('dark', 'up');
      const g = document.createElement('div'); g.className = 'lighters';
      let lit = 0;
      for (let i = 0; i < 12; i++) {
        const b = document.createElement('button'); b.className = 'lighter'; b.setAttribute('aria-label', 'lighter ' + (i + 1));
        b.innerHTML = '<i></i><b></b>';
        b.style.transform = `translateY(${(i % 6) % 2 ? 6 : 0}px) rotate(${(Math.random() - 0.5) * 14}deg)`;
        b.addEventListener('click', () => {
          if (b.classList.contains('lit')) { b.classList.remove('lit'); lit--; tone(300, 0.08, 'triangle', 0.04, 0.5); return; }
          b.classList.add('lit'); lit++;
          tone(1400, 0.04, 'square', 0.03, 0.4); tone(260, 0.3, 'sine', 0.06, 1.6, 0.03);
          const r = b.getBoundingClientRect();
          if (!done) step(r.left + r.width / 2, r.top); else plop(lit);
        });
        g.appendChild(b);
      }
      stage.appendChild(g);
      S.sway = { update(now) { if (!reduce) S.rot.t = Math.sin(now / 520) * Math.min(lit, 12) * 0.45; } };
    },
  };
  stage.classList.add('toy-' + tape.toy);
  toys[tape.toy]();
  paintLevel();

  // ---- the loop ----
  let lastT = performance.now(), blinkAt = lastT + 2500, blinkUntil = 0;
  function frame(now) {
    const dt = Math.min(0.033, (now - lastT) / 1000); lastT = now;
    if (S.sway) S.sway.update(now);
    if (S.breath) S.breath.update();
    for (const k of ['sx', 'sy', 'rot', 'ty']) {
      const s = S[k]; const a = s.k * (s.t - s.x) - s.d * s.v; s.v += a * dt; s.x += s.v * dt;
    }
    const b = 1 + breath * 0.22;
    box.style.transform = `translateY(${S.ty.x - breath * 14}px) rotate(${S.rot.x}deg) scale(${S.sx.x * b}, ${S.sy.x * b})`;
    if (spinning) reelV = Math.max(reelV, 260);
    reelA += reelV * dt; reelV *= Math.pow(0.08, dt);
    C.eyes.forEach((e, i) => e.spin.setAttribute('transform', `rotate(${reelA + i * 17})`));
    const pp = spinning ? (0.5 + 0.5 * Math.sin(now / 900)) : p;
    C.spL.setAttribute('r', 20 + 13 * (1 - pp)); C.spR.setAttribute('r', 20 + 13 * pp);
    if (now > blinkAt) { blinkUntil = now + 130; blinkAt = now + 2600 + Math.random() * 3200; }
    const blink = now < blinkUntil ? 0.12 : 1;
    C.eyes.forEach(e => e.blink.setAttribute('transform', `scale(1 ${blink})`));
    const h = happy + breath * 0.3;
    const w = 16 + 6 * h;
    C.smile.setAttribute('d', `M${200 - w} 226 Q200 ${230 + 16 * h} ${200 + w} 226`);
    if (S.ribbon) { S.ribbon.update(dt); S.ribbon.draw(); }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  addEventListener('keydown', e => { if (e.key.toLowerCase() === 'm' && !e.target.closest('input,textarea')) soundBtn.click(); });
})();
