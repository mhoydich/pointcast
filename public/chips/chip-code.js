// Paint Chips: shared code. A whole CC0 Noun painted in the colours of a board (or of any photo).
// The Nouns art is the Nouns DAO image data (CC0), served at /tapes/nouns.json.
window.ChipCode = (() => {
  const SITE = 'https://pointcast.xyz';
  const ROOM = '#paint-chips';
  const PARTS = ['b', 'a', 'h', 'g']; // body, accessory, head, glasses (drawn in this order)
  const PART_NAMES = { b: 'body', a: 'accessory', h: 'head', g: 'glasses' };

  const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
  const hexOk = h => /^#?[0-9a-f]{6}$/i.test(String(h || '')) ? '#' + String(h).replace('#', '').toLowerCase() : null;
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const hex = c => '#' + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const lum = c => (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255;
  const inkFor = h => lum(rgb(h)) > 0.55 ? '#1d1b18' : '#fbf8f2';

  // ---- Nouns data ----
  let nouns = null;
  function loadNouns() {
    if (!nouns) nouns = fetch('/tapes/nouns.json').then(r => r.json()).then(d => {
      const dec = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
      for (const k of PARTS) d[k] = d[k].map(([name, data]) => ({ name, data: dec(data) }));
      d.index = {}; for (const k of PARTS) d[k].forEach((p, i) => { d.index[p.name] = [k, i]; });
      return d;
    });
    return nouns;
  }
  async function randomTraits() { const d = await loadNouns(); return PARTS.map(k => Math.floor(Math.random() * d[k].length)); }
  async function traitsFromNames(names) { const d = await loadNouns(); return names.map((n, i) => (d.index[n] || [PARTS[i], 0])[1]); }
  async function traitNames(t) { const d = await loadNouns(); return PARTS.map((k, i) => (d[k][t[i] % d[k].length] || d[k][0]).name); }

  // 32x32 grid: for each pixel, the part on top and its original colour
  async function grid(t) {
    const d = await loadNouns();
    const part = new Array(1024).fill(null), col = new Array(1024).fill(null);
    PARTS.forEach((k, i) => {
      const p = d[k][t[i] % d[k].length] || d[k][0];
      const b = p.data, top = b[1], right = b[2], left = b[4];
      let x = left, y = top;
      for (let j = 5; j < b.length; j += 2) {
        let len = b[j]; const c = b[j + 1];
        while (len > 0) {
          const run = Math.min(len, right - x);
          if (c) for (let q = 0; q < run; q++) { const at = y * 32 + x + q; if (at >= 0 && at < 1024) { part[at] = k; col[at] = '#' + d.p[c]; } }
          x += run; len -= run;
          if (x >= right) { x = left; y++; }
        }
      }
    });
    return { part, col };
  }

  // Paint: keep each pixel's light and dark, take the hue from the chip.
  // Glasses keep their black and white eyes so the Noun still looks like a Noun.
  function paintPixel(orig, partKey, chip, medianL) {
    const o = rgb(orig), L = lum(o);
    if (!chip) { const g = Math.round(70 + L * 165); return hex([g, g, g * 0.98]); }
    if (partKey === 'g' && (L > 0.93 || L < 0.08)) return orig;
    const c = rgb(chip), dl = (L - medianL) * 0.9;
    return hex(dl >= 0 ? c.map(v => v + (255 - v) * dl) : c.map(v => v * (1 + dl)));
  }
  async function paintedGrid(t, paints) {
    const g = await grid(t);
    const med = {};
    for (const k of PARTS) {
      const ls = g.part.map((p, i) => p === k ? lum(rgb(g.col[i])) : null).filter(v => v != null).sort((a, b) => a - b);
      med[k] = ls.length ? ls[Math.floor(ls.length / 2)] : 0.5;
    }
    return { part: g.part, col: g.col.map((c, i) => c ? paintPixel(c, g.part[i], paints[g.part[i]], med[g.part[i]]) : null) };
  }
  async function nounCanvas(t, paints, { size = 320, bg = null } = {}) {
    // paints === null keeps the Noun's own colours
    const g = paints === null ? await grid(t) : await paintedGrid(t, paints || {});
    const c = document.createElement('canvas'); c.width = c.height = size;
    const x = c.getContext('2d'); const px = size / 32;
    if (bg) { x.fillStyle = bg; x.fillRect(0, 0, size, size); }
    g.col.forEach((h, i) => { if (h) { x.fillStyle = h; x.fillRect(Math.floor((i % 32) * px), Math.floor(Math.floor(i / 32) * px), Math.ceil(px), Math.ceil(px)); } });
    return { canvas: c, part: g.part };
  }

  // ---- palette from photos (all in the browser; photos are never uploaded) ----
  async function paletteFrom(files, k = 6) {
    const px = [];
    const c = document.createElement('canvas'); c.width = c.height = 48; const x = c.getContext('2d', { willReadFrequently: true });
    for (const f of [...files].slice(0, 12)) {
      const url = URL.createObjectURL(f);
      try {
        const im = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
        x.clearRect(0, 0, 48, 48); x.drawImage(im, 0, 0, 48, 48);
        const d = x.getImageData(0, 0, 48, 48).data;
        for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) px.push([d[i], d[i + 1], d[i + 2]]);
      } catch {} finally { URL.revokeObjectURL(url); }
    }
    if (!px.length) return [];
    const K = 10; let C = []; for (let j = 0; j < K; j++) C.push(px[Math.floor((j + 0.5) * px.length / K)].slice());
    let s;
    for (let it = 0; it < 12; it++) {
      s = C.map(() => [0, 0, 0, 0]);
      for (const p of px) { let b = 0, bd = 1e9; for (let j = 0; j < K; j++) { const dd = (p[0] - C[j][0]) ** 2 + (p[1] - C[j][1]) ** 2 + (p[2] - C[j][2]) ** 2; if (dd < bd) { bd = dd; b = j; } } const t = s[b]; t[0] += p[0]; t[1] += p[1]; t[2] += p[2]; t[3]++; }
      C = s.map((t, j) => t[3] ? [t[0] / t[3], t[1] / t[3], t[2] / t[3]] : C[j]);
    }
    const cands = C.map((col, j) => ({ h: hex(col), w: s[j][3] })).sort((a, b) => b.w - a.w).map(o => o.h);
    const sat = h => { const [r, g, b] = rgb(h).map(v => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b); return mx === mn ? 0 : (mx - mn) / (1 - Math.abs(mx + mn - 1)); };
    const dist = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
    const chosen = [];
    const acc = [...cands].sort((a, b) => sat(b) * (1 - Math.abs(lum(rgb(b)) - 0.5)) - sat(a) * (1 - Math.abs(lum(rgb(a)) - 0.5)));
    for (const h of [...acc.slice(0, 2), ...cands]) { if (chosen.length >= k) break; if (chosen.every(c => dist(h, c) > 48)) chosen.push(h); }
    for (const h of cands) { if (chosen.length >= k) break; if (!chosen.includes(h) && chosen.every(c => dist(h, c) > 20)) chosen.push(h); }
    return chosen.sort((a, b) => lum(rgb(a)) - lum(rgb(b)));
  }

  // a plain-words name for any colour
  function colorName(h) {
    const [r, g, b] = rgb(h).map(v => v / 255);
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    let hue = 0;
    if (d) { hue = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hue = (hue * 60 + 360) % 360; }
    const tone = l > 0.85 ? 'Paper' : l < 0.16 ? 'Night' : null;
    if (s < 0.14) return tone || (l > 0.62 ? 'Fog' : l > 0.4 ? 'Pewter' : 'Slate');
    const names = [[15, 'Tomato'], [38, 'Clay'], [55, 'Mustard'], [75, 'Lemon'], [150, 'Fern'], [185, 'Sea Glass'], [215, 'Harbor'], [255, 'Ballpoint'], [290, 'Plum'], [335, 'Rose'], [360, 'Tomato']];
    let n = names.find(([deg]) => hue < deg)[1];
    if (n === 'Clay' && l < 0.32) n = 'Cocoa';
    if (n === 'Mustard' && l < 0.4) n = 'Olive';
    const pre = l > 0.7 ? 'Pale ' : l < 0.3 ? 'Deep ' : '';
    return tone || pre + n;
  }

  // A good first painting for any palette: the strongest colour on the head, the darkest on the glasses,
  // the rest on body and accessory, and never the lightest chip (that one is the wall).
  function suggestPaint(cols) {
    const n = cols.length, idx = cols.map((_, i) => i);
    const sat = h => { const [r, g, b] = rgb(h).map(v => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b); return mx === mn ? 0 : (mx - mn) / (1 - Math.abs(mx + mn - 1)); };
    const byL = [...idx].sort((a, b) => lum(rgb(cols[a])) - lum(rgb(cols[b])));
    const wall = byL[n - 1];
    const usable = idx.filter(i => i !== wall);
    const head = [...usable].sort((a, b) => sat(cols[b]) - sat(cols[a]))[0];
    const glasses = byL.find(i => i !== head && i !== wall) ?? head;
    const rest = usable.filter(i => i !== head && i !== glasses);
    const body = rest[0] ?? glasses, acc = rest[1] ?? rest[0] ?? head;
    return [body, acc, head, glasses];
  }

  // ---- links for made chips ----
  function b64e(str) { const by = new TextEncoder().encode(str); let s = ''; for (const b of by) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function b64d(s) { const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/')); return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))); }
  function normalize(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const n = clean(raw.n, 32); if (!n) return null;
    const c = (Array.isArray(raw.c) ? raw.c : []).map(hexOk).filter(Boolean).slice(0, 6);
    if (c.length < 3) return null;
    const t = Array.isArray(raw.t) && raw.t.length === 4 ? raw.t.map(v => Math.max(0, Math.floor(+v) || 0)) : [0, 0, 0, 0];
    const p = (Array.isArray(raw.p) ? raw.p : []).slice(0, 4).map(v => (v == null || v === -1 || v === '') ? -1 : Math.max(-1, Math.min(c.length - 1, Math.floor(+v))));
    while (p.length < 4) p.push(-1);
    const names = (Array.isArray(raw.k) ? raw.k : []).slice(0, 6).map(s => clean(s, 20));
    let url = '';
    try { const u = new URL(String(raw.u || '')); if (u.protocol === 'https:' && raw.u.length < 300) url = u.href; } catch {}
    return { v: 1, n, f: clean(raw.f, 24), c, k: c.map((h, i) => names[i] || colorName(h)), t, p, u: url };
  }
  const encode = raw => b64e(JSON.stringify(normalize(raw)));
  function decode(h) { try { return normalize(JSON.parse(b64d(String(h || '').replace(/^#/, '')))); } catch { return null; } }
  const link = raw => `${SITE}/chips/play/#${encode(raw)}`;
  const shortLink = raw => link({ ...raw, k: [], u: '' });

  async function postToLoom(raw) {
    const url = link(raw);
    const body = `🎨 ${raw.n}${raw.f ? ` · from ${raw.f}` : ''}\n${raw.c.join(' ')}\n${url}`;
    const res = await fetch('/api/loom', { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action: 'append', to: ROOM, kind: 'link', from: { name: clean(raw.f || 'a chip maker', 40), kind: 'human' }, body }) });
    const j = await res.json().catch(() => ({}));
    if (!res.ok || j.ok === false) throw new Error(j.error || `HTTP ${res.status}`);
    return j;
  }
  async function readShelf(limit = 24) {
    const j = await (await fetch(`/api/loom?to=${encodeURIComponent(ROOM)}`)).json();
    const seen = new Set(), out = [];
    for (const m of [...(j.messages || [])].reverse()) {
      const hit = String(m.body || '').match(/\/chips\/play\/#([A-Za-z0-9_-]+)/);
      if (!hit || seen.has(hit[1])) continue;
      const raw = decode(hit[1]); if (!raw) continue;
      seen.add(hit[1]); out.push({ raw, hash: hit[1] });
      if (out.length >= limit) break;
    }
    return out;
  }

  return { SITE, ROOM, PARTS, PART_NAMES, suggestPaint, clean, hexOk, rgb, hex, lum, inkFor, loadNouns, randomTraits, traitsFromNames, traitNames, grid, nounCanvas, paletteFrom, colorName, normalize, encode, decode, link, shortLink, postToLoom, readShelf };
})();
