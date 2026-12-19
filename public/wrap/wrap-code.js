// Gift Wrap: wrap a tape, a set of paint chips or a playlist in Noun wrapping paper.
// The whole gift lives in its link (/wrap/open/#…). Nothing is stored on a server.
window.WrapCode = (() => {
  const C = window.ChipCode;
  const SITE = 'https://pointcast.xyz';
  const STYLES = ['grid', 'half-drop', 'confetti', 'stripes'];
  const PRESETS = [
    { name: 'Candy Cane', c: ['#1d1b18', '#b8242c', '#2f6b4f', '#e7c55a', '#f4efe6'] },
    { name: 'Midnight Mail', c: ['#141a33', '#2b5fb3', '#c8462b', '#e9c46a', '#f1ece4'] },
    { name: 'Mint Tin', c: ['#1d2b26', '#2f8a68', '#9fe3d2', '#f2a65a', '#fffdf5'] },
    { name: 'Gold Leaf', c: ['#2a2117', '#8a5a20', '#d9a53a', '#f0d27a', '#fbf6e8'] },
  ];

  // Gifts may only point at PointCast, Spotify playlists or Pinterest boards.
  function giftOk(u) {
    try {
      const x = new URL(String(u || '').trim());
      if (x.protocol !== 'https:' || x.href.length > 1400) return null;
      const h = x.hostname.replace(/^www\./, '');
      if (h === 'pointcast.xyz' || h === 'open.spotify.com' || h === 'pinterest.com' || /\.pinterest\.com$/.test(h)) return x.href;
    } catch {}
    return null;
  }
  function giftKind(u) {
    if (!u) return 'a gift';
    if (/\/tapes\//.test(u)) return 'a tape';
    if (/\/chips\//.test(u)) return 'paint chips';
    if (/open\.spotify\.com\/playlist/.test(u)) return 'a playlist';
    if (/pinterest\.com/.test(u)) return 'a board';
    return 'a gift';
  }
  function b64e(str) { const by = new TextEncoder().encode(str); let s = ''; for (const b of by) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function b64d(s) { const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/')); return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))); }
  function normalize(r) {
    if (!r || typeof r !== 'object') return null;
    const g = giftOk(r.g); if (!g) return null;
    const c = (Array.isArray(r.c) ? r.c : []).map(C.hexOk).filter(Boolean).slice(0, 6);
    if (c.length < 3) return null;
    const t = Array.isArray(r.t) && r.t.length === 4 ? r.t.map(v => Math.max(0, Math.floor(+v) || 0)) : [0, 0, 0, 0];
    return { v: 1, g, c, t, s: Math.max(0, Math.min(STYLES.length - 1, Math.floor(+r.s) || 0)), to: C.clean(r.to, 24), fr: C.clean(r.fr, 24), m: C.clean(r.m, 140), l: C.clean(r.l, 40) };
  }
  const encode = r => b64e(JSON.stringify(normalize(r)));
  const decode = h => { try { return normalize(JSON.parse(b64d(String(h || '').replace(/^#/, '')))); } catch { return null; } };
  const link = r => `${SITE}/wrap/open/#${encode(r)}`;

  // ---- the paper ----
  async function tile(r, cell) {
    const p = C.suggestPaint(r.c);
    const { canvas } = await C.nounCanvas(r.t, { b: r.c[p[0]], a: r.c[p[1]], h: r.c[p[2]], g: r.c[p[3]] }, { size: cell });
    return canvas;
  }
  // Paints a repeating paper onto ctx over w x h.
  async function paper(ctx, w, h, r, { cell = 120, seed = 7 } = {}) {
    const cols = r.c, bg = cols[cols.length - 1], acc = cols[C.suggestPaint(cols)[2]];
    ctx.save(); ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    const n = await tile(r, cell);
    ctx.imageSmoothingEnabled = false;
    let rnd = seed; const rand = () => (rnd = (rnd * 16807) % 2147483647) / 2147483647;
    const gap = cell * 1.55, style = STYLES[r.s];
    if (style === 'stripes') {
      for (let x = -h; x < w + h; x += cell * 1.1) { ctx.fillStyle = cols[1 % cols.length]; ctx.globalAlpha = 0.22; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + cell * 0.35, 0); ctx.lineTo(x + cell * 0.35 - h, h); ctx.lineTo(x - h, h); ctx.fill(); }
      ctx.globalAlpha = 1;
    }
    for (let y = -cell, row = 0; y < h + cell; y += gap, row++) {
      for (let x = -cell, col = 0; x < w + cell; x += gap, col++) {
        let dx = x, dy = y, rot = 0, s = cell;
        if (style === 'half-drop') dy += (col % 2) * gap / 2;
        if (style === 'confetti') { dx += (rand() - 0.5) * gap * 0.6; dy += (rand() - 0.5) * gap * 0.6; rot = (rand() - 0.5) * 0.9; s = cell * (0.6 + rand() * 0.55); }
        if (style === 'stripes' && (row + col) % 2) continue;
        ctx.save(); ctx.translate(dx + s / 2, dy + s / 2); ctx.rotate(rot); ctx.drawImage(n, -s / 2, -s / 2, s, s); ctx.restore();
        if (style !== 'confetti' && (row + col) % 2 === 0) { ctx.fillStyle = acc; ctx.globalAlpha = 0.85; star(ctx, dx + gap * 0.82, dy + gap * 0.75, cell * 0.08); ctx.globalAlpha = 1; }
      }
    }
    ctx.restore();
  }
  function star(ctx, x, y, r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); }
  function ribbon(ctx, w, h, color) {
    const rw = Math.max(18, Math.min(w, h) * 0.07);
    ctx.save(); ctx.fillStyle = color;
    ctx.fillRect(w / 2 - rw / 2, 0, rw, h); ctx.fillRect(0, h / 2 - rw / 2, w, rw);
    ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(w / 2 - rw / 2 + rw * 0.15, 0, rw * 0.15, h); ctx.fillRect(0, h / 2 - rw / 2 + rw * 0.15, w, rw * 0.15);
    ctx.fillStyle = color; const cx = w / 2, cy = h / 2, L = rw * 2.4;
    for (const sgn of [-1, 1]) { ctx.beginPath(); ctx.ellipse(cx + sgn * L * 0.55, cy - rw * 0.2, L * 0.6, rw * 0.95, sgn * -0.35, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.beginPath(); ctx.arc(cx, cy, rw * 0.7, 0, 7); ctx.fill();
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(cx, cy, rw * 0.6, 0, 7); ctx.fill();
    ctx.restore();
  }

  return { SITE, STYLES, PRESETS, giftOk, giftKind, normalize, encode, decode, link, paper, ribbon, tile };
})();
