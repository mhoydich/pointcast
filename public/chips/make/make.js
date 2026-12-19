// Make paint chips: photos in, six chips out, a whole CC0 Noun painted in them, a toy link and a poster.
(() => {
  const C = window.ChipCode;
  const $ = s => document.querySelector(s);
  const form = $('#maker');
  const state = { c: [], k: [], t: [0, 0, 0, 0] };

  function raw() {
    const fd = new FormData(form);
    const names = [...document.querySelectorAll('.cname')].map(i => i.value);
    return C.normalize({ n: fd.get("n"), f: fd.get("f"), u: fd.get("u"), c: state.c, k: names, t: state.t, p: [-1, -1, -1, -1] });
  }

  function chipsUI() {
    const host = $('#chipset'); host.textContent = '';
    state.c.forEach((c, i) => {
      const row = document.createElement('div'); row.className = 'crow';
      row.innerHTML = `<input type="color" value="${c}" aria-label="Chip ${i + 1} colour"><input class="cname" type="text" maxlength="20" aria-label="Chip ${i + 1} name">`;
      row.querySelector('.cname').value = state.k[i] || C.colorName(c);
      row.querySelector('[type=color]').addEventListener('input', e => { state.c[i] = e.target.value; const nm = row.querySelector('.cname'); if (!nm.dataset.typed) nm.value = C.colorName(e.target.value); draw(); });
      row.querySelector('.cname').addEventListener('input', e => { e.target.dataset.typed = '1'; draw(); });
      host.appendChild(row);
    });
  }

  $('#photos').addEventListener('change', async e => {
    const files = e.target.files; if (!files || !files.length) return;
    $('#msg').textContent = 'Reading the colours…';
    const pal = await C.paletteFrom(files, 6);
    if (pal.length < 3) { $('#msg').textContent = 'Couldn’t read enough colours from that. Try another photo.'; return; }
    state.c = pal; state.k = pal.map(C.colorName);
    chipsUI(); draw();
  });
  $('#sample').addEventListener('click', () => {
    state.c = ['#2a2f32', '#3172a3', '#d36b2c', '#8a806d', '#e9c46a', '#f1ece4']; state.k = state.c.map(C.colorName);
    chipsUI(); draw();
  });
  $('#roll').addEventListener('click', async () => { state.t = await C.randomTraits(); draw(); });

  // ---- poster on a canvas (1080 x 1350), same layout as the house cards ----
  const P = $('#poster'), X = P.getContext('2d');
  function fit(text, font, size, maxW, min = 18) { let s = size; X.font = font.replace('$', s); while (X.measureText(text).width > maxW && s > min) { s -= 2; X.font = font.replace('$', s); } return s; }
  function wrap(text, maxW) { const w = text.split(' '), out = []; let l = ''; for (const x of w) { const t = l ? l + ' ' + x : x; if (X.measureText(t).width > maxW && l) { out.push(l); l = x; } else l = t; } if (l) out.push(l); return out; }
  let drawing = 0;
  async function draw() {
    const my = ++drawing;
    const r = raw(); const ok = !!r;
    const cols = state.c.length ? state.c : ['#c9c3bb', '#a59e95', '#8a8279', '#6f675f', '#d8d2ca', '#efebe5'];
    const names = r ? r.k : cols.map(C.colorName);
    const p = C.suggestPaint(cols);
    const paints = state.c.length ? { b: cols[p[0]], a: cols[p[1]], h: cols[p[2]], g: cols[p[3]] } : {};
    const { canvas } = await C.nounCanvas(state.t, paints, { size: 600, bg: cols[cols.length - 1] });
    if (my !== drawing) return;
    const title = (r && r.n) || String(new FormData(form).get('n') || '').trim() || 'your chips';
    const from = (r && r.f) || String(new FormData(form).get('f') || '').trim();
    const field = cols[Math.min(3, cols.length - 1)], hi = cols[p[2]];
    X.clearRect(0, 0, 1080, 1350);
    X.fillStyle = field; X.fillRect(0, 0, 1080, 1350);
    X.fillStyle = '#fbf8f2'; X.fillRect(48, 48, 984, 1254);
    X.fillStyle = '#2a2521'; X.font = '700 20px Jost'; try { X.letterSpacing = '4px'; } catch {}
    X.fillText('NOUNS MONEY · ', 88, 96); const w1 = X.measureText('NOUNS MONEY · ').width;
    X.fillStyle = hi; X.fillText('PAINT CHIPS', 88 + w1, 96); X.fillStyle = '#2a2521'; X.textAlign = 'right'; X.fillText('MY', 992, 96); X.textAlign = 'left';
    try { X.letterSpacing = '0px'; } catch {}
    X.imageSmoothingEnabled = false; X.drawImage(canvas, 88, 140, 600, 600);
    X.strokeStyle = '#2a2521'; X.lineWidth = 3; X.strokeRect(88, 140, 600, 600);
    const g = X.createRadialGradient(383, 130, 2, 388, 136, 16); g.addColorStop(0, '#fff'); g.addColorStop(0.25, '#e8483b'); g.addColorStop(1, '#a8231a');
    X.fillStyle = g; X.beginPath(); X.arc(388, 136, 15, 0, 7); X.fill();
    // strip
    const sx = 702, sw = 290, sy = 140, sh = 860;
    X.fillStyle = '#fbf8f2'; X.fillRect(sx, sy, sw, 54); X.fillStyle = field; X.beginPath(); X.arc(sx + sw / 2, sy + 27, 13, 0, 7); X.fill();
    const cell = (sh - 54) / cols.length;
    cols.forEach((c, i) => {
      const y = sy + 54 + i * cell; X.fillStyle = c; X.fillRect(sx, y, sw, cell);
      X.fillStyle = C.inkFor(c); X.font = '700 24px Jost'; X.fillText(String(names[i] || '').slice(0, 20), sx + 16, y + cell - 40);
      X.font = '500 16px Jost'; try { X.letterSpacing = '2px'; } catch {} X.fillText(c.toUpperCase(), sx + 16, y + cell - 16); try { X.letterSpacing = '0px'; } catch {}
    });
    X.strokeStyle = '#2a2521'; X.lineWidth = 3; X.strokeRect(sx, sy, sw, sh);
    // title + line
    X.save(); X.translate(88, 820); X.rotate(-1.2 * Math.PI / 180); X.fillStyle = '#2a2521';
    fit(title, '$px Marker', 64, 600, 30);
    const lines = wrap(title, 600).slice(0, 3); lines.forEach((l, i) => X.fillText(l, 0, i * 66)); X.restore();
    X.fillStyle = '#3d3631'; X.font = '500 27px Jost';
    X.fillText(from ? `Paint chips from ${from}.` : 'Six colours, one whole Noun.', 90, 1080);
    // QR
    try {
      const target = ok ? C.shortLink(r) : `${C.SITE}/chips/make/`;
      const q = qrcode(0, 'L'); q.addData(target); q.make();
      const n = q.getModuleCount(), cellq = Math.floor(236 / (n + 8)), size = cellq * n, pad = cellq * 4;
      const qx = 992 - pad - size, qy = 1262 - pad - size; if (qy - pad < 1086) { /* keep clear of the strip */ }
      X.fillStyle = '#fff'; X.fillRect(qx - pad, qy - pad, size + 2 * pad, size + 2 * pad);
      X.strokeStyle = '#2a2521'; X.strokeRect(qx - pad, qy - pad, size + 2 * pad, size + 2 * pad);
      X.fillStyle = '#111'; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (q.isDark(i, j)) X.fillRect(qx + j * cellq, qy + i * cellq, cellq, cellq);
      X.fillStyle = hi; X.font = '34px Marker'; X.textAlign = 'right'; X.fillText('scan to', qx - pad - 22, qy + size / 2 - 4); X.fillText('paint it', qx - pad - 22, qy + size / 2 + 34); X.textAlign = 'left';
    } catch {}
    X.fillStyle = '#5b524b'; X.font = '500 14px Jost'; try { X.letterSpacing = '1px'; } catch {}
    ['MADE AT POINTCAST.XYZ/CHIPS/MAKE', 'COLOURS READ FROM PHOTOS IN THE BROWSER', 'WHOLE CC0 NOUN · ART NOTE, NO CASH VALUE, CC0.'].forEach((l, i) => X.fillText(l, 90, 1214 + i * 22));
    try { X.letterSpacing = '0px'; } catch {}

    const on = ok;
    for (const b of document.querySelectorAll('.needs')) b.toggleAttribute('disabled', !on);
    if (!ok) {
      $('#msg').textContent = !state.c.length ? 'Add a photo (or try the sample) to get your chips.' : 'Give your chips a name.';
      $('#link').value = ''; return;
    }
    const url = C.link(r);
    $('#msg').textContent = 'Ready. Try it, share it, or add it to the shelf.';
    $('#link').value = url; $('#try').href = url;
    $('#x').href = `https://x.com/intent/post?text=${encodeURIComponent(`I made paint chips: “${r.n}” 🎨 pick up a chip and paint the Noun`)}&url=${encodeURIComponent(url)}`;
  }
  form.addEventListener('input', e => { if (!e.target.matches('#photos')) draw(); });
  form.addEventListener('submit', e => e.preventDefault());
  $('#copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('#link').value); $('#copy').textContent = 'Copied'; } catch { $('#link').select(); } setTimeout(() => { $('#copy').textContent = 'Copy link'; }, 1600); });
  $('#download').addEventListener('click', () => {
    const r = raw(); if (!r) return;
    P.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `paint-chips-${r.n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'mine'}.png`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800); }, 'image/png');
  });
  $('#shelf').addEventListener('click', async () => {
    const r = raw(); if (!r) return;
    const b = $('#shelf'); b.disabled = true; b.textContent = 'Adding…';
    try { await C.postToLoom(r); b.textContent = 'On the shelf ✓'; $('#msg').innerHTML = 'Added. It’s on the <a href="/chips/#made">shelf</a> and in the Loom room <a href="/loom?to=%23paint-chips">#paint-chips</a>.'; }
    catch (e) { b.disabled = false; b.textContent = 'Add to the shelf'; $('#msg').textContent = /rate|429|limited/i.test(String(e)) ? 'The shelf is busy. Try again in a few minutes.' : 'Couldn’t add it just now. Your link still works.'; }
  });

  (async () => {
    if (document.fonts) { try { await Promise.all(['40px Marker', '500 20px Jost', '700 20px Jost'].map(f => document.fonts.load(f))); } catch {} }
    state.t = await C.randomTraits(); draw();
  })();
})();
