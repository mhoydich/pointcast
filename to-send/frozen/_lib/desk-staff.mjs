// The Noun for a number, ported from officenoun's /billion/staff.js, so desk n
// has the same whole Noun as employee n. `data` is desk-staff-data.json.

function roll(n) {
  let s = (Math.imul(n, 2654435761) ^ 0x9E3779B9) >>> 0;
  const r = [];
  for (let i = 0; i < 4; i++) {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1) >>> 0;
    t = (t ^ (t + Math.imul(t ^ (t >>> 7), t | 61))) >>> 0;
    r.push(((t ^ (t >>> 14)) >>> 0) / 4294967296);
  }
  return r;
}

export function parts(data, n) {
  const r = roll(n), m = data.images;
  return [m.bodies, m.accessories, m.heads, m.glasses].map((a, i) => a[Math.floor(r[i] * a.length)]);
}

/** A whole Noun, 32 by 32, as rgba bytes. */
export function pixels(data, n) {
  const out = new Uint8ClampedArray(4096);
  const rgb = data.palette.map((h) => (h ? [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) : null));
  for (const [, h] of parts(data, n)) {
    const b = (i) => parseInt(h.slice(i * 2, i * 2 + 2), 16);
    const right = b(2), left = b(4), len = h.length / 2;
    let x = left, y = b(1);
    for (let i = 5; i + 1 < len; i += 2) {
      const run = b(i), c = b(i + 1) ? rgb[b(i + 1)] : null;
      for (let k = 0; k < run; k++) {
        if (c && x < 32 && y < 32) out.set([c[0], c[1], c[2], 255], (y * 32 + x) * 4);
        if (++x >= right) { x = left; y++; }
      }
    }
  }
  return out;
}
