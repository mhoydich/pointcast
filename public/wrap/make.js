// Gift Wrap maker: pick what's inside, pick the paper, write the tag.
(async () => {
  const W = window.WrapCode, C = window.ChipCode;
  const $ = s => document.querySelector(s);
  const form = $('#maker');
  const [tapes, chips] = await Promise.all([fetch('/tapes/tapes.json').then(r => r.json()).then(d => d.tapes), fetch('/chips/chips.json').then(r => r.json()).then(d => d.boards)]);

  // what's inside
  const sel = $('#gift');
  const og1 = document.createElement('optgroup'); og1.label = 'Tape Toys (a playlist inside a toy)';
  for (const t of tapes) og1.appendChild(new Option(`📼 ${t.name}`, `https://pointcast.xyz/tapes/${t.slug}/`));
  const og2 = document.createElement('optgroup'); og2.label = 'Paint Chips (a board to paint)';
  for (const b of chips) og2.appendChild(new Option(`🎨 ${b.board}`, `https://pointcast.xyz/chips/${b.slug}/`));
  const og3 = document.createElement('optgroup'); og3.label = 'Something else';
  og3.appendChild(new Option('🔗 Paste a link…', 'own'));
  sel.append(og1, og2, og3);
  const own = $('#own'), ownWrap = $('#ownWrap');
  const qs = new URLSearchParams(location.search).get('gift');
  if (qs && W.giftOk(qs)) { const has = [...sel.options].find(o => o.value === W.giftOk(qs)); if (has) sel.value = has.value; else { sel.value = 'own'; own.value = qs; } }

  // palettes
  const pals = [{ name: 'Match the gift', c: null }, ...W.PRESETS, ...chips.map(b => ({ name: b.short, c: b.colors }))];
  const ph = $('#pals');
  pals.forEach((p, i) => {
    const l = document.createElement('label'); l.className = 'pal'; l.title = p.name;
    l.innerHTML = `<input type="radio" name="pal" value="${i}"${i === 0 ? ' checked' : ''}><span class="sw">${(p.c || ['#ddd', '#bbb', '#999']).map(c => `<i style="background:${c}"></i>`).join('')}</span><small></small>`;
    l.querySelector('small').textContent = p.name; ph.appendChild(l);
  });
  const sh = $('#styles');
  W.STYLES.forEach((s, i) => { const l = document.createElement('label'); l.className = 'pill'; l.innerHTML = `<input type="radio" name="s" value="${i}"${i === 0 ? ' checked' : ''}><span>${s}</span>`; sh.appendChild(l); });

  let traits = await C.randomTraits();
  $('#roll').addEventListener('click', async () => { traits = await C.randomTraits(); draw(); });

  function giftUrl() { return sel.value === 'own' ? W.giftOk(own.value) : sel.value; }
  function colours() {
    const i = +new FormData(form).get('pal'); if (pals[i].c) return pals[i].c;
    const g = giftUrl() || '';
    const t = tapes.find(t => g.includes(`/tapes/${t.slug}/`)); if (t) return [t.ink, t.hi, t.field, t.card].filter((v, k, a) => a.indexOf(v) === k);
    const b = chips.find(b => g.includes(`/chips/${b.slug}/`)); if (b) return b.colors;
    return W.PRESETS[0].c;
  }
  function raw() {
    const fd = new FormData(form);
    return W.normalize({ g: giftUrl(), c: colours(), t: traits, s: +fd.get('s'), to: fd.get('to'), fr: fd.get('fr'), m: fd.get('m') });
  }

  const pv = $('#preview'), px = pv.getContext('2d');
  let n = 0;
  async function draw() {
    ownWrap.hidden = sel.value !== 'own';
    const my = ++n;
    const r = raw() || W.normalize({ g: 'https://pointcast.xyz/tapes/', c: colours(), t: traits, s: +new FormData(form).get('s') });
    pv.width = 960; pv.height = 720;
    await W.paper(px, 960, 720, r, { cell: 170 });
    if (my !== n) return;
    const p = C.suggestPaint(r.c); W.ribbon(px, 960, 720, r.c[p[2]]);
    // the tag
    px.save(); px.translate(640, 470); px.rotate(-0.12);
    px.fillStyle = '#fffdf6'; px.strokeStyle = '#1d1b18'; px.lineWidth = 3;
    px.beginPath(); px.moveTo(0, 0); px.lineTo(230, 0); px.lineTo(260, 55); px.lineTo(230, 110); px.lineTo(0, 110); px.closePath(); px.fill(); px.stroke();
    px.beginPath(); px.arc(232, 55, 9, 0, 7); px.stroke();
    px.fillStyle = '#1d1b18'; px.font = '30px Marker'; px.fillText((r.to ? `for ${r.to}` : 'for you').slice(0, 16), 16, 48);
    px.font = '500 20px Jost'; px.fillText((r.fr ? `from ${r.fr}` : '').slice(0, 22), 18, 84);
    px.restore();
    const ok = !!raw();
    for (const b of document.querySelectorAll('.needs')) b.toggleAttribute('disabled', !ok);
    if (!ok) { $('#msg').textContent = sel.value === 'own' ? 'Paste a PointCast, Spotify playlist or Pinterest link.' : 'Pick what goes inside.'; $('#link').value = ''; return; }
    const url = W.link(raw());
    $('#link').value = url; $('#try').href = url;
    $('#msg').textContent = 'Wrapped. Send the link: they tear the paper off to open it.';
  }
  form.addEventListener('input', draw); form.addEventListener('change', draw); form.addEventListener('submit', e => e.preventDefault());

  $('#copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('#link').value); $('#copy').textContent = 'Copied'; } catch { $('#link').select(); } setTimeout(() => { $('#copy').textContent = 'Copy link'; }, 1600); });
  $('#share').addEventListener('click', async () => {
    const r = raw(); if (!r) return; const url = W.link(r);
    try { if (navigator.share) { await navigator.share({ title: r.to ? `For ${r.to}` : 'A gift for you', text: 'Tear the paper off 🎁', url }); return; } } catch { return; }
    window.open(`https://x.com/intent/post?text=${encodeURIComponent('I wrapped you something 🎁 tear the paper off')}&url=${encodeURIComponent(url)}`, '_blank', 'noopener');
  });
  const save = (canvas, name) => canvas.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800); }, 'image/png');
  $('#sheet').addEventListener('click', async () => {
    const r = raw() || W.normalize({ g: 'https://pointcast.xyz/wrap/', c: colours(), t: traits, s: +new FormData(form).get('s') });
    const c = document.createElement('canvas'); c.width = 2550; c.height = 3300; // US letter at 300 dpi
    await W.paper(c.getContext('2d'), 2550, 3300, r, { cell: 360 });
    save(c, 'nouns-wrapping-paper.png');
  });
  $('#tag').addEventListener('click', async () => {
    const r = raw(); if (!r) return;
    const c = document.createElement('canvas'); c.width = 1500; c.height = 900; const x = c.getContext('2d');
    const p = C.suggestPaint(r.c);
    await W.paper(x, 1500, 900, r, { cell: 150 });
    x.fillStyle = '#fffdf6'; x.fillRect(90, 90, 1320, 720); x.strokeStyle = '#1d1b18'; x.lineWidth = 6; x.strokeRect(90, 90, 1320, 720);
    x.fillStyle = r.c[p[2]]; x.font = '700 30px Jost'; try { x.letterSpacing = '6px'; } catch {} x.fillText('GIFT WRAP · POINTCAST', 150, 170); try { x.letterSpacing = '0px'; } catch {}
    x.fillStyle = '#1d1b18'; x.font = '110px Marker'; x.fillText(r.to ? `for ${r.to}` : 'for you', 150, 320);
    x.font = '500 48px Jost'; if (r.fr) x.fillText(`from ${r.fr}`, 156, 400);
    x.font = '500 34px Jost'; const words = (r.m || '').split(' '); let line = '', y = 480;
    for (const wd of words) { const t = line ? line + ' ' + wd : wd; if (x.measureText(t).width > 760 && line) { x.fillText(line, 156, y); y += 46; line = wd; } else line = t; } if (line) x.fillText(line, 156, y);
    x.font = '700 30px Jost'; x.fillText(`Inside: ${W.giftKind(r.g)} · scan to unwrap`, 156, 760);
    const q = qrcode(0, 'L'); q.addData(W.link({ ...r, m: '' })); q.make();
    const nq = q.getModuleCount(), cell = Math.floor(400 / (nq + 8)), size = cell * nq, pad = cell * 4, qx = 1350 - size - pad, qy = 450 - size / 2;
    x.fillStyle = '#fff'; x.fillRect(qx - pad, qy - pad, size + pad * 2, size + pad * 2); x.fillStyle = '#111';
    for (let i = 0; i < nq; i++) for (let j = 0; j < nq; j++) if (q.isDark(i, j)) x.fillRect(qx + j * cell, qy + i * cell, cell, cell);
    save(c, 'gift-tag.png');
  });
  if (document.fonts) { try { await Promise.all(['40px Marker', '500 20px Jost', '700 20px Jost'].map(f => document.fonts.load(f))); } catch {} }
  draw();
})();
