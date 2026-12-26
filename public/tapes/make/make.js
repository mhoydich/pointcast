// Make a tape: any Spotify playlist becomes a Tape Toy and a printable poster.
(() => {
  const T = window.TapeCode;
  const $ = s => document.querySelector(s);
  const form = $('#maker');
  const state = { t: [0, 0, 0, 0], b: 0, c: 0, y: 'pop' };
  let fig = null;

  // swatches and toy choices
  const sw = $('#swatches');
  T.PALETTES.forEach((p, i) => {
    const l = document.createElement('label'); l.className = 'swatch'; l.style.setProperty('--c', p.hi); l.style.setProperty('--f', p.field); l.title = p.name;
    l.innerHTML = `<input type="radio" name="c" value="${i}"${i === 0 ? ' checked' : ''}><span></span><b class="sr">${p.name}</b>`;
    sw.appendChild(l);
  });
  const ty = $('#toys');
  T.TOYS.forEach((k, i) => {
    const l = document.createElement('label'); l.className = 'pill';
    l.innerHTML = `<input type="radio" name="y" value="${k}"${i === 0 ? ' checked' : ''}><span>${T.TOY_NAMES[k]}</span>`;
    ty.appendChild(l);
  });

  function raw() {
    const fd = new FormData(form);
    const k = String(fd.get('tracks') || '').split('\n').map(l => l.trim()).filter(Boolean).slice(0, 8)
      .map(l => { const m = l.split(/\s+[—–-]\s+|\s+by\s+/i); return [m[0], m.slice(1).join(' ')]; });
    return T.normalize({ s: fd.get('s'), n: fd.get('n'), f: fd.get('f'), g: fd.get('g'), m: fd.get('m'), k, t: state.t, b: state.b, c: +fd.get('c'), y: fd.get('y') });
  }

  async function roll() {
    state.t = await T.randomTraits(); state.b = Math.random() < 0.5 ? 0 : 1;
    fig = await T.nounCanvas(state.t, state.b);
    const names = await T.traitNames(state.t);
    $('#traits').textContent = names.map(n => n.replace(/^(body|accessory|head|glasses)-/, '')).join(' · ');
    const fc = $('#fig'); fc.getContext('2d').clearRect(0, 0, 160, 160); fc.getContext('2d').drawImage(fig, 0, 0, 160, 160);
    draw();
  }
  $('#roll').addEventListener('click', () => { roll(); });

  // ---- the poster (1080 x 1350), drawn on a canvas ----
  const P = $('#poster'), X = P.getContext('2d');
  function fitText(text, font, size, maxW, min = 20) {
    let s = size; X.font = `${font.replace('$', s)}`;
    while (X.measureText(text).width > maxW && s > min) { s -= 2; X.font = font.replace('$', s); }
    return s;
  }
  function wrap(text, maxW, maxLines) {
    const words = text.split(' '); const lines = []; let line = '';
    for (const w of words) { const t = line ? line + ' ' + w : w; if (X.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }
    if (line) lines.push(line);
    return lines.slice(0, maxLines);
  }
  function draw() {
    const r = raw(); const ok = !!r;
    const msg = $('#msg');
    const p = T.PALETTES[r ? r.c : (+new FormData(form).get('c') || 0)];
    const name = (r && r.n) || String(new FormData(form).get('n') || '').trim() || 'your tape';
    const from = (r && r.f) || String(new FormData(form).get('f') || '').trim() || 'someone';
    const tag = (r && r.g) || 'A tape somebody made for you.';
    const tracks = r ? r.k : [];
    const mins = r && r.m ? r.m : null;
    X.save(); X.clearRect(0, 0, 1080, 1350);
    X.fillStyle = p.field; X.fillRect(0, 0, 1080, 1350);
    // spine
    X.fillStyle = p.hi; X.fillRect(48, 48, 96, 1254);
    X.save(); X.translate(96, 675); X.rotate(-Math.PI / 2); X.fillStyle = '#fffaf0'; X.textAlign = 'center'; X.textBaseline = 'middle';
    fitText(name, '$px Marker', 46, 1000); X.fillText(name, 0, 4); X.restore();
    X.fillStyle = '#fffaf0'; X.font = '700 20px Jost'; X.textAlign = 'center';
    X.fillText(mins ? `C-${mins}` : 'C-??', 96, 1280); X.fillText('MY', 96, 84);
    // card
    X.fillStyle = p.card; X.fillRect(168, 48, 864, 1254);
    X.strokeStyle = p.ink; X.lineWidth = 3; X.strokeRect(168, 48, 864, 1254);
    X.textAlign = 'left'; X.fillStyle = p.ink; X.font = '700 20px Jost';
    try { X.letterSpacing = '3px'; } catch {}
    X.fillText('NOUNS MONEY · TAPE TOYS', 204, 92);
    try { X.letterSpacing = '0px'; } catch {}
    X.fillStyle = p.hi; X.font = '500 20px Jost'; X.textAlign = 'right'; X.fillText('pointcast.xyz/tapes', 996, 92); X.textAlign = 'left';
    // C badge
    X.fillStyle = p.hi; X.font = '700 118px Jost'; X.fillText(mins ? `C-${mins}` : 'C-?', 200, 222);
    X.fillStyle = p.ink; X.font = '700 22px Jost'; try { X.letterSpacing = '3px'; } catch {} X.fillText('MINUTES OF MUSIC', 204, 262); try { X.letterSpacing = '0px'; } catch {}
    // from / to / date
    [['FROM', from], ['TO', 'you'], ['DATE', 'whenever']].forEach(([k, v], i) => {
      const y = 350 + i * 58;
      X.fillStyle = p.hi; X.font = '700 15px Jost'; X.fillText(k, 204, y);
      X.fillStyle = p.ink; fitText(v, '$px Marker', 34, 210, 18); X.fillText(v, 270, y);
      X.fillRect(204, y + 14, 290, 2);
    });
    // figure
    if (fig) { X.imageSmoothingEnabled = false; X.drawImage(fig, 616, 128, 380, 380); }
    X.strokeStyle = p.ink; X.lineWidth = 3; X.strokeRect(616, 128, 380, 380);
    // title
    X.save(); X.translate(204, 610); X.rotate(-1.6 * Math.PI / 180); X.fillStyle = p.ink;
    const hs = fitText(name, '$px Marker', 92, 790, 40); X.fillText(name, 0, 0); X.restore();
    let y = 610 + 30;
    X.fillStyle = p.ink; X.fillRect(204, y, 792, 2);
    y += 44; X.font = '500 27px Jost';
    for (const l of wrap(tag, 792, 2)) { X.fillText(l, 204, y); y += 36; }
    // sides
    y += 22;
    const half = Math.ceil(tracks.length / 2); const cols = [tracks.slice(0, half), tracks.slice(half)];
    ['SIDE A', 'SIDE B'].forEach((label, ci) => {
      const x = 204 + ci * 410; let yy = y;
      X.fillStyle = p.hi; X.font = '700 19px Jost'; try { X.letterSpacing = '4px'; } catch {} X.fillText(label, x, yy); try { X.letterSpacing = '0px'; } catch {}
      yy += 40;
      const rows = cols[ci].length ? cols[ci] : [[ci ? '(nothing listed)' : '(a surprise)', ci ? '' : 'press play to find out']];
      for (const [s, a] of rows) {
        X.fillStyle = p.ink; fitText(s, '500 $px Jost', 28, 380, 16); X.fillText(s, x, yy);
        if (a) { X.globalAlpha = 0.7; fitText(a, '500 $px Jost', 19, 380, 12); X.fillText(a, x, yy + 26); X.globalAlpha = 1; }
        X.globalAlpha = 0.2; X.fillRect(x, yy + 40, 380, 1.5); X.globalAlpha = 1;
        yy += 66;
      }
    });
    // QR
    const url = ok ? T.link(r) : 'https://pointcast.xyz/tapes/make/';
    const target = ok ? T.shortLink(r) : url;
    try {
      const q = qrcode(0, 'L'); q.addData(target); q.make();
      const n = q.getModuleCount(), cell = Math.floor(270 / (n + 8)), size = cell * n, pad = cell * 4;
      const qx = 996 - pad - size, qy = 1268 - pad - size;
      X.fillStyle = '#fff'; X.fillRect(qx - pad, qy - pad, size + 2 * pad, size + 2 * pad);
      X.strokeStyle = p.ink; X.lineWidth = 3; X.strokeRect(qx - pad, qy - pad, size + 2 * pad, size + 2 * pad);
      X.fillStyle = '#111';
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (q.isDark(i, j)) X.fillRect(qx + j * cell, qy + i * cell, cell, cell);
      X.fillStyle = p.hi; X.font = '38px Marker'; X.textAlign = 'right';
      X.fillText('scan to', qx - pad - 26, qy + size / 2 - 6); X.fillText('press play', qx - pad - 26, qy + size / 2 + 38); X.textAlign = 'left';
    } catch {}
    X.globalAlpha = 0.8; X.fillStyle = p.ink; X.font = '500 14px Jost';
    ['MADE AT POINTCAST.XYZ/TAPES/MAKE · WHOLE CC0 NOUN', 'ART NOTE, NO CASH VALUE, CC0.', 'MUSIC PLAYS ON SPOTIFY.'].forEach((l, i) => X.fillText(l, 204, 1220 + i * 22));
    X.globalAlpha = 1; X.restore();

    // outputs
    const on = ok && fig;
    for (const b of document.querySelectorAll('.needs')) b.toggleAttribute('disabled', !on);
    if (!ok) {
      const s = T.spotifyId(new FormData(form).get('s'));
      msg.textContent = !String(new FormData(form).get('s') || '').trim() ? 'Paste a Spotify playlist link to start.' : !s ? 'That doesn’t look like a Spotify playlist link yet.' : 'Give your tape a name.';
      $('#link').value = ''; return;
    }
    msg.textContent = 'Ready. Try it, share it, or add it to the shelf.';
    $('#link').value = url;
    $('#try').href = url;
    const text = `I made a tape: “${r.n}” 📼 wind it up, then press play`;
    $('#x').href = `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
  }
  form.addEventListener('input', draw);
  form.addEventListener('submit', e => e.preventDefault());

  $('#copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('#link').value); $('#copy').textContent = 'Copied'; }
    catch { $('#link').select(); $('#copy').textContent = 'Select and copy'; }
    setTimeout(() => { $('#copy').textContent = 'Copy link'; }, 1800);
  });
  $('#download').addEventListener('click', () => {
    const r = raw(); if (!r) return;
    P.toBlob(b => {
      const a = document.createElement('a'); a.href = URL.createObjectURL(b);
      a.download = `tape-${r.n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'mine'}.png`;
      document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    }, 'image/png');
  });
  $('#shelf').addEventListener('click', async () => {
    const r = raw(); if (!r) return;
    const b = $('#shelf'); b.disabled = true; b.textContent = 'Adding…';
    try {
      await T.postToLoom(r, r.f);
      b.textContent = 'On the shelf ✓';
      $('#msg').innerHTML = 'Added. It’s on the <a href="/tapes/#made">community shelf</a> and in the Loom room <a href="/loom?to=%23tape-toys">#tape-toys</a>.';
    } catch (e) {
      b.disabled = false; b.textContent = 'Add to the shelf';
      $('#msg').textContent = /rate|429|limited/i.test(String(e)) ? 'The shelf is busy. Try again in a few minutes.' : 'Couldn’t add it just now. Your link still works.';
    }
  });

  const go = async () => { if (document.fonts) { try { await Promise.all(['40px Marker', '500 20px Jost', '700 20px Jost'].map(f => document.fonts.load(f))); } catch {} } await roll(); };
  go();
})();
