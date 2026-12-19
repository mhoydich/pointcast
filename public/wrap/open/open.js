// Unwrap: tear the paper off with your finger to find the gift.
(async () => {
  const W = window.WrapCode, C = window.ChipCode;
  const $ = s => document.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const r = W.decode(location.hash);
  if (!r) { $('#box').innerHTML = '<p class="broken">This gift link didn’t come through whole.<br><a href="/wrap/">Wrap a gift →</a></p>'; return; }

  const kind = r.l || W.giftKind(r.g);
  document.title = `${r.to ? `For ${r.to}` : 'A gift for you'} · Gift Wrap`;
  const p = C.suggestPaint(r.c), accent = r.c[p[2]], dark = r.c[0];
  document.documentElement.style.setProperty('--acc', accent);
  document.documentElement.style.setProperty('--dark', C.lum(C.rgb(dark)) < 0.35 ? dark : '#1d1b18');
  $('#to').textContent = r.to ? `For ${r.to}` : 'For you';
  $('#fr').textContent = r.fr ? `from ${r.fr}` : '';
  $('#msg').textContent = r.m || '';
  $('#kind').textContent = `Inside: ${kind}`;
  const go = $('#go'); go.href = r.g; go.textContent = `Open ${kind} →`;
  if (!/^https:\/\/(www\.)?pointcast\.xyz\//.test(r.g)) { go.target = '_blank'; go.rel = 'noopener'; }
  $('#hint').textContent = r.fr ? `${r.fr} wrapped you ${kind}. Tear the paper off.` : `Somebody wrapped you ${kind}. Tear the paper off.`;

  // ---- the paper ----
  const box = $('#box'), cv = $('#paper'), x = cv.getContext('2d', { willReadFrequently: true });
  let dpr = 1, w = 0, h = 0;
  async function draw() {
    const b = box.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1);
    w = b.width; h = b.height; cv.width = w * dpr; cv.height = h * dpr;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    await W.paper(x, w, h, r, { cell: Math.round(Math.min(w, h) / 4.2) });
    W.ribbon(x, w, h, accent);
  }
  await draw();
  box.classList.add('ready');

  // ---- sound: a little paper rip ----
  let ac = null, noise = null, mute = false;
  try { mute = JSON.parse(localStorage.getItem('giftwrap:muted') || 'false'); } catch {}
  function rip(strength = 1) {
    if (mute) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      if (!noise) { noise = ac.createBuffer(1, ac.sampleRate * 0.3, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length); }
      const s = ac.createBufferSource(); s.buffer = noise; s.playbackRate.value = 0.8 + Math.random() * 0.8;
      const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800 + Math.random() * 2400; f.Q.value = 0.8;
      const g = ac.createGain(); g.gain.value = 0.12 * strength;
      s.connect(f).connect(g).connect(ac.destination); s.start(); s.stop(ac.currentTime + 0.18);
    } catch {}
  }
  function chord() { if (mute) return; try { [523, 659, 784, 1047].forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.09; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.75); }); } catch {} }
  const sb = $('#sound'); const paintS = () => { sb.textContent = mute ? '🔇' : '🔊'; }; paintS();
  sb.addEventListener('click', () => { mute = !mute; try { localStorage.setItem('giftwrap:muted', JSON.stringify(mute)); } catch {} paintS(); });

  // ---- tearing ----
  let last = null, opened = false, torn = 0;
  function tearLine(a, b) {
    x.save(); x.globalCompositeOperation = 'destination-out'; x.lineCap = 'round'; x.lineJoin = 'round';
    const steps = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 10));
    x.beginPath(); x.moveTo(a[0], a[1]);
    for (let i = 1; i <= steps; i++) { const t = i / steps; x.lineTo(a[0] + (b[0] - a[0]) * t + (Math.random() - 0.5) * 14, a[1] + (b[1] - a[1]) * t + (Math.random() - 0.5) * 14); }
    x.lineWidth = Math.max(40, Math.min(w, h) * 0.13); x.stroke(); x.restore();
  }
  const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  cv.addEventListener('pointerdown', e => { if (opened) return; cv.setPointerCapture(e.pointerId); last = pos(e); tearLine(last, [last[0] + 1, last[1] + 1]); rip(0.7); box.classList.remove('wiggle'); });
  cv.addEventListener('pointermove', e => {
    if (!last || opened) return;
    const p2 = pos(e); const d = Math.hypot(p2[0] - last[0], p2[1] - last[1]);
    if (d < 4) return;
    tearLine(last, p2); torn += d; if (torn > 90) { torn = 0; rip(); try { navigator.vibrate && navigator.vibrate(5); } catch {} }
    last = p2;
  });
  const end = () => { last = null; check(); };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);

  function cleared() {
    const sw = Math.max(1, Math.floor(cv.width / 8)), sh = Math.max(1, Math.floor(cv.height / 8));
    const t = document.createElement('canvas'); t.width = sw; t.height = sh;
    const tx = t.getContext('2d'); tx.drawImage(cv, 0, 0, sw, sh);
    const d = tx.getImageData(0, 0, sw, sh).data; let gone = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] < 60) gone++;
    return gone / (sw * sh);
  }
  let tick = setInterval(() => { if (last) check(); }, 300);
  function check() {
    if (opened) return;
    const c = cleared();
    $('#pct').style.width = Math.min(100, Math.round(c / 0.55 * 100)) + '%';
    if (c > 0.55) open();
  }
  function open() {
    opened = true; clearInterval(tick);
    cv.classList.add('gone'); box.classList.add('open');
    chord(); try { navigator.vibrate && navigator.vibrate([10, 40, 20]); } catch {}
    $('#hint').textContent = 'Unwrapped.';
    $('#after').classList.add('show'); $('#auto').hidden = true;
    if (!reduce) confetti();
    setTimeout(() => go.focus({ preventScroll: true }), 500);
  }
  function confetti() {
    const b = box.getBoundingClientRect();
    for (let i = 0; i < 34; i++) {
      const s = document.createElement('i'); s.className = 'conf';
      s.style.left = (b.left + b.width / 2) + 'px'; s.style.top = (b.top + b.height / 2) + 'px';
      s.style.background = r.c[i % r.c.length];
      s.style.setProperty('--dx', ((Math.random() - 0.5) * 600) + 'px'); s.style.setProperty('--dy', (-140 - Math.random() * 320) + 'px'); s.style.setProperty('--r', ((Math.random() - 0.5) * 900) + 'deg');
      document.body.appendChild(s); setTimeout(() => s.remove(), 1700);
    }
  }
  // keyboard and no-drag fallback: tear it for them, strip by strip
  $('#auto').addEventListener('click', async () => {
    if (opened) return;
    for (let y = 0; y < h + 40 && !opened; y += Math.min(w, h) * 0.11) {
      tearLine([-20, y], [w + 20, y + (Math.random() - 0.5) * 30]); rip(); await new Promise(res => setTimeout(res, reduce ? 0 : 70));
    }
    check(); if (!opened) open();
  });
  if (!reduce) setTimeout(() => { if (!opened && !last) box.classList.add('wiggle'); }, 1600);
  let rt; addEventListener('resize', () => { if (opened) return; clearTimeout(rt); rt = setTimeout(draw, 200); });
})();
