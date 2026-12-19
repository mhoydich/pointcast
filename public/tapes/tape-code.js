// Tape Toys: shared code for tapes that anyone makes at /tapes/make/.
// A made tape lives entirely in its link: /tapes/play/#<base64url JSON>. Nothing is stored on a server
// unless the maker chooses to post the link to the Loom (#tape-toys), which is public.
window.TapeCode = (() => {
  const SITE = 'https://pointcast.xyz';
  const ROOM = '#tape-toys';
  const PALETTES = [
    { name: 'brick', field: '#e7d7b4', card: '#fffaf0', ink: '#1f1d29', hi: '#c8462b' },
    { name: 'coffee', field: '#f4c95d', card: '#fffaf0', ink: '#2a1f1b', hi: '#6b3f1d' },
    { name: 'sunday', field: '#b9c7e4', card: '#fbfbf7', ink: '#1d2340', hi: '#2b5fb3' },
    { name: 'plum', field: '#d9c2df', card: '#fffaf3', ink: '#2a1d2b', hi: '#7a2f7a' },
    { name: 'tangerine', field: '#f2a65a', card: '#fff8ec', ink: '#2a1a12', hi: '#b13a1f' },
    { name: 'mint', field: '#9fe3d2', card: '#fffdf5', ink: '#1d2b26', hi: '#2f8a68' },
    { name: 'bubblegum', field: '#f0b7c3', card: '#fffaf8', ink: '#2b1a20', hi: '#c42b5c' },
    { name: 'night', field: '#2b2b2b', card: '#f4f1ea', ink: '#1c1c1c', hi: '#d9a53a' },
  ];
  const TOYS = ['pop', 'jelly', 'wind', 'pull', 'breathe', 'lighters'];
  const TOY_NAMES = { pop: 'pop the keys', jelly: 'poke the jelly', wind: 'wind the reels', pull: 'pull the tape', breathe: 'breathe with it', lighters: 'light the crowd' };
  const BGS = ['#d5d7e1', '#e1d7d5'];

  const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);

  function spotifyId(input) {
    const s = String(input || '').trim();
    const m = s.match(/playlist[/:]([A-Za-z0-9]{22})/) || s.match(/^([A-Za-z0-9]{22})$/);
    return m ? m[1] : null;
  }

  function b64urlEncode(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = ''; for (const b of bytes) bin += String.fromCharCode(b);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64urlDecode(s) {
    const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
    return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
  }

  // The tape, as typed by its maker. Short keys keep links (and QR codes) small.
  function normalize(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const s = spotifyId(raw.s); if (!s) return null;
    const n = clean(raw.n, 28); if (!n) return null;
    const t = Array.isArray(raw.t) && raw.t.length === 4 ? raw.t.map(x => Math.max(0, Math.floor(+x) || 0)) : [0, 0, 0, 0];
    const k = (Array.isArray(raw.k) ? raw.k : []).slice(0, 8).map(r => [clean(r?.[0], 48), clean(r?.[1], 40)]).filter(r => r[0]);
    const mins = Math.floor(+raw.m);
    return {
      v: 1, s, n, t, k,
      f: clean(raw.f, 24), g: clean(raw.g, 80),
      m: mins > 0 && mins < 1000 ? mins : 0,
      y: TOYS.includes(raw.y) ? raw.y : 'pop',
      c: Math.min(PALETTES.length - 1, Math.max(0, Math.floor(+raw.c) || 0)),
      b: raw.b ? 1 : 0,
    };
  }
  const encode = raw => b64urlEncode(JSON.stringify(normalize(raw)));
  function decode(hash) {
    try { return normalize(JSON.parse(b64urlDecode(String(hash || '').replace(/^#/, '')))); } catch { return null; }
  }
  const link = raw => `${SITE}/tapes/play/#${encode(raw)}`;
  // A shorter link for QR codes: the songs and the line about it are left out (the toy still plays the playlist).
  const shortLink = raw => link({ ...raw, k: [], g: '', m: 0 });
  const spotifyUrl = id => `https://open.spotify.com/playlist/${id}`;

  // ---- whole CC0 Nouns, drawn in the browser from the Nouns DAO image data ----
  let nouns = null;
  async function loadNouns() {
    if (!nouns) nouns = fetch('/tapes/nouns.json').then(r => r.json()).then(d => {
      const dec = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
      for (const k of ['b', 'a', 'h', 'g']) d[k] = d[k].map(([name, data]) => ({ name, data: dec(data) }));
      return d;
    });
    return nouns;
  }
  async function randomTraits() {
    const d = await loadNouns();
    return ['b', 'a', 'h', 'g'].map(k => Math.floor(Math.random() * d[k].length));
  }
  async function traitNames(t) {
    const d = await loadNouns();
    return ['b', 'a', 'h', 'g'].map((k, i) => (d[k][t[i] % d[k].length] || d[k][0]).name);
  }
  // Returns a 320x320 canvas with a whole Noun (all four traits) on its usual background.
  async function nounCanvas(t, bgIndex = 0, size = 320) {
    const d = await loadNouns();
    const c = document.createElement('canvas'); c.width = c.height = size;
    const x2 = c.getContext('2d');
    x2.fillStyle = BGS[bgIndex ? 1 : 0]; x2.fillRect(0, 0, size, size);
    const px = size / 32;
    ['b', 'a', 'h', 'g'].forEach((k, i) => {
      const part = d[k][t[i] % d[k].length] || d[k][0];
      const b = part.data; const top = b[1], right = b[2], left = b[4];
      let x = left, y = top;
      for (let j = 5; j < b.length; j += 2) {
        let len = b[j]; const col = b[j + 1];
        while (len > 0) {
          const run = Math.min(len, right - x);
          if (col) { x2.fillStyle = '#' + d.p[col]; x2.fillRect(Math.round(x * px), Math.round(y * px), Math.ceil(run * px), Math.ceil(px)); }
          x += run; len -= run;
          if (x >= right) { x = left; y++; }
        }
      }
    });
    return c;
  }

  // The shape toy.js draws: same fields as the fifteen house tapes.
  async function toTape(raw) {
    const p = PALETTES[raw.c];
    const fig = await nounCanvas(raw.t, raw.b);
    const half = Math.ceil(raw.k.length / 2);
    return {
      ...p,
      id: 'MY', slug: 'custom', custom: true, name: raw.n, playlist: raw.n, from: raw.f || 'someone',
      tag: raw.g || 'A tape somebody made for you.', mins: raw.m, toy: raw.y,
      a: raw.k.slice(0, half), b: raw.k.slice(half), credit: 'Whole CC0 Noun',
      figUrl: fig.toDataURL('image/png'), play: spotifyUrl(raw.s), raw, palette: p.name,
      sub: `FROM ${(raw.f || 'someone').toUpperCase()}${raw.m ? ` · C-${raw.m}` : ''}`,
    };
  }

  // Post a made tape to the public Loom room, so it shows on the community shelf.
  async function postToLoom(raw, name) {
    const url = link(raw);
    const body = `📼 ${raw.n}${raw.f ? ` · from ${raw.f}` : ''}${raw.g ? `\n${raw.g}` : ''}\n${url}`;
    const res = await fetch('/api/loom', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ action: 'append', to: ROOM, kind: 'link', from: { name: clean(name || raw.f || 'a tape maker', 40), kind: 'human' }, body }),
    });
    const j = await res.json().catch(() => ({}));
    if (!res.ok || j.ok === false) throw new Error(j.error || `HTTP ${res.status}`);
    return j;
  }
  async function readShelf(limit = 24) {
    const res = await fetch(`/api/loom?to=${encodeURIComponent(ROOM)}`);
    const j = await res.json();
    const seen = new Set(), out = [];
    for (const m of [...(j.messages || [])].reverse()) {
      const hit = String(m.body || '').match(/\/tapes\/play\/#([A-Za-z0-9_-]+)/);
      if (!hit || seen.has(hit[1])) continue;
      const raw = decode(hit[1]); if (!raw) continue;
      seen.add(hit[1]); out.push({ raw, hash: hit[1], at: m.at, by: m.from?.name });
      if (out.length >= limit) break;
    }
    return out;
  }

  return { SITE, ROOM, PALETTES, TOYS, TOY_NAMES, spotifyId, encode, decode, normalize, link, shortLink, spotifyUrl, loadNouns, randomTraits, traitNames, nounCanvas, toTape, postToLoom, readShelf, clean };
})();
