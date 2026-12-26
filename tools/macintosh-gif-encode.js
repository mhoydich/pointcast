// Renders MAC frames with sharp and encodes an 8-bit GIF (same LZW encoder as the VisiCalc lesson).
const MAC = require('./macintosh-gif.js'); const fs = require('fs');
const sharp = require(process.env.SHARP || 'sharp');
const N = JSON.parse(fs.readFileSync(__dirname + '/nouns20.json'));
(async () => {
  const W = MAC.W, H = MAC.H, NF = MAC.NF, frames = [], cache = {};
  const noun = async (k, px) => cache[k + px] || (cache[k + px] = await sharp(Buffer.from(N[k], 'base64')).resize(px, px, { kernel: 'nearest' }).png().toBuffer());
  for (let f = 0; f < NF; f++) {
    const c = MAC.scene(f); const comps = [];
    for (const n of c.nouns) comps.push({ input: await noun(n.k, n.px), left: Math.round(n.x), top: Math.round(n.y) });
    const img = sharp(Buffer.from(c.svg)).composite(comps).removeAlpha();
    if (process.argv[2] === 'stills' && [0, 6, 9, 17].includes(f)) await sharp(Buffer.from(c.svg)).composite(comps).png().toFile(__dirname + '/mac-f' + f + '.png');
    frames.push(await img.raw().toBuffer());
  }
  const cnt = new Map(); for (const d of frames) for (let p = 0; p < d.length; p += 9) { const k = (d[p] << 16) | (d[p + 1] << 8) | d[p + 2]; cnt.set(k, (cnt.get(k) || 0) + 1); }
  const pal = [...cnt.entries()].sort((a, b) => b[1] - a[1]).slice(0, 256).map(e => e[0]); while (pal.length < 256) pal.push(0);
  const memo = new Map(); const near = k => { let v = memo.get(k); if (v !== undefined) return v; const r = k >> 16, g = (k >> 8) & 255, b = k & 255; let bd = 1e9; for (let i = 0; i < 256; i++) { const q = pal[i]; const d = (r - (q >> 16)) ** 2 + (g - ((q >> 8) & 255)) ** 2 + (b - (q & 255)) ** 2; if (d < bd) { bd = d; v = i; if (!d) break; } } memo.set(k, v); return v; };
  const out = []; const w16 = v => out.push(v & 255, v >> 8);
  for (const ch of 'GIF89a') out.push(ch.charCodeAt(0)); w16(W); w16(H); out.push(0xF7, 0, 0); for (const q of pal) out.push(q >> 16, (q >> 8) & 255, q & 255);
  out.push(0x21, 0xFF, 0x0B); for (const ch of 'NETSCAPE2.0') out.push(ch.charCodeAt(0)); out.push(3, 1, 0, 0, 0);
  function lzw(idx) { const CLR = 256, EOI = 257; let size = 9, next = 258; let dict = new Map(); const bytes = []; let acc = 0, nb = 0; const put = c => { acc |= c << nb; nb += size; while (nb >= 8) { bytes.push(acc & 255); acc >>>= 8; nb -= 8; } }; put(CLR); let cur = idx[0]; for (let i = 1; i < idx.length; i++) { const k = idx[i]; const key = cur * 256 + k; const v = dict.get(key); if (v !== undefined) { cur = v; continue; } put(cur); if (next < 4096) { dict.set(key, next++); if (next > (1 << size) && size < 12) size++; } else { put(CLR); dict = new Map(); size = 9; next = 258; } cur = k; } put(cur); put(EOI); if (nb > 0) bytes.push(acc & 255); return bytes; }
  for (let f = 0; f < NF; f++) {
    const d = frames[f]; const idx = new Uint8Array(W * H); for (let p = 0; p < W * H; p++) idx[p] = near((d[p * 3] << 16) | (d[p * 3 + 1] << 8) | d[p * 3 + 2]);
    out.push(0x21, 0xF9, 4, 0); w16(MAC.delay(f)); out.push(0, 0); out.push(0x2C); w16(0); w16(0); w16(W); w16(H); out.push(0); out.push(8);
    const b = lzw(idx); for (let i = 0; i < b.length; i += 255) { const ch = b.slice(i, i + 255); out.push(ch.length); for (const x of ch) out.push(x); } out.push(0);
  }
  out.push(0x3B); fs.writeFileSync(__dirname + '/noun-school-025-macintosh.gif', Buffer.from(out));
  const m = await sharp(__dirname + '/noun-school-025-macintosh.gif', { animated: true }).metadata();
  console.log(out.length, 'bytes', m.pages, 'frames', m.width + 'x' + (m.height / m.pages));
})();
