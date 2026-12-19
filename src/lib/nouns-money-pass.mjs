// Nouns Money Pass: 100 versions, one per official Noun (0-99).
//
// A pass is not a banknote: no denominations, no numerals of value. Each
// version pairs one Noun with one line about the future of money, a palette
// and a generative back pattern. Family = id % 10 and palette = floor(id / 10),
// so all 100 backs are different combinations, and a seeded random source
// varies the pattern inside each.
//
// Front: the Noun in a window, the line as the headline, who it is issued to.
// Back: the full-bleed pattern, the line again, and a QR that reopens the pass.
//
// Noun art: public/images/nouns-money/pass/noun-NNN.svg, extracted unchanged
// by scripts/build-nouns-pass-art.mjs. Pure ES module: no DOM, no network;
// the page passes in the Noun SVG text and the QR path.

export const PASS_W = 1400;
export const PASS_H = 700;
export const PASS_COUNT = 100;
export const PASS_NAME_MAX = 24;
export const PASS_ORIGIN = 'https://pointcast.xyz';
export const PASS_PATH = '/nouns-money/pass/';

export const FUTURE_LINES = [
  'Money that says thank you.', 'Money you can hand to a stranger.', 'Money that remembers who helped.', 'Money that moves at the speed of a wave.', 'Money with a sense of humor.',
  'Money that grows when it is shared.', 'Money that belongs to the block.', 'Money you can read like a story.', 'Money that waits for you.', 'Money that never asks for a password.',
  'Money made of good days.', 'Money that tips the bus driver.', 'Money that funds the weird idea.', 'Money that shows its work.', 'Money that sleeps in the open.',
  'Money that keeps its promises.', 'Money you can fold into a paper plane.', 'Money that knows the neighbors.', 'Money that plants trees.', 'Money with no fine print.',
  'Money that votes with you.', 'Money that splits the bill fairly.', 'Money you would frame.', 'Money that pays the artist first.', 'Money that travels light.',
  'Money that makes room at the table.', 'Money that can be a gift again.', 'Money for the commons.', 'Money that hums like a radio.', 'Money that learns your language.',
  'Money that is mostly kindness.', 'Money that closes the loop.', 'Money that a kid can explain.', 'Money that outlives the hype.', 'Money that hands you the keys.',
  'Money that shows up on time.', 'Money with a public diary.', 'Money that rounds up for good.', 'Money you can carry in a song.', 'Money that is proud of where it went.',
  'Money that does not need a bank.', 'Money that starts a club.', 'Money that pays forward.', 'Money in every color.', 'Money that feels like a high five.',
  'Money that keeps the lights on.', 'Money that is a little bit art.', 'Money that is easy to say yes to.', 'Money that ends the argument.', 'Money that asks what you need.',
  'Money built in public.', 'Money that settles in a second.', 'Money that lends a ladder.', 'Money that sees the small stuff.', 'Money with good manners.',
  'Money you can trust in the dark.', 'Money that is never just a number.', 'Money that sponsors the long shot.', 'Money that brings people outside.', 'Money with an open door.',
  'Money that leaves a trail of thanks.', 'Money that saves a seat.', 'Money that is kind to beginners.', 'Money that carries a message.', 'Money that respects your time.',
  'Money that funds the library.', 'Money that is fun to receive.', 'Money that cannot fake kindness.', 'Money that knows when to rest.', 'Money for makers.',
  'Money that pays in sunshine.', 'Money that unlocks the gate.', 'Money that tells the truth.', 'Money with a home address.', 'Money that is shared by design.',
  'Money that a whole town can hold.', 'Money that powers the festival.', 'Money that is gentle with mistakes.', 'Money that turns strangers into crews.', 'Money that keeps receipts for love.',
  'Money that lives in your pocket and online.', 'Money that is earned by showing up.', 'Money that listens first.', 'Money that ships the prototype.', 'Money that dances.',
  'Money that has your back.', 'Money that makes the first move.', 'Money that is CC0 at heart.', 'Money for the next hundred years.', 'Money that is half map, half memory.',
  'Money that celebrates the helpers.', 'Money that is never alone.', 'Money that returns the favor.', 'Money you can see through.', 'Money that starts conversations.',
  'Money that feels like home.', 'Money that is yours to remix.', 'Money that opens the future.', 'Money that is just getting started.', 'Money that we make together.',
];

/** Ten palettes: bg, ink (text and lines), accent, and whether the paper is dark. */
export const PALETTES = [
  { key: 'ice', bg: '#EAF2FB', ink: '#1D3F8A', accent: '#3D8BF0', dark: false },
  { key: 'linen', bg: '#F6EFE6', ink: '#B5361F', accent: '#E8912B', dark: false },
  { key: 'mint', bg: '#E8F6EF', ink: '#14594A', accent: '#22A87C', dark: false },
  { key: 'lilac', bg: '#ECE8FA', ink: '#3B2FA0', accent: '#8F6BFF', dark: false },
  { key: 'sand', bg: '#F4EEDC', ink: '#3D4A23', accent: '#B8901C', dark: false },
  { key: 'graphite', bg: '#1C1F26', ink: '#F2F2EE', accent: '#7CF2C8', dark: true },
  { key: 'coral', bg: '#FBE9E4', ink: '#A92D25', accent: '#F2643F', dark: false },
  { key: 'night', bg: '#0F2438', ink: '#E6F0FF', accent: '#5CC8FF', dark: true },
  { key: 'citrus', bg: '#F3F6DE', ink: '#2B3A12', accent: '#8FA800', dark: false },
  { key: 'rose', bg: '#F8E6EE', ink: '#6A1F4A', accent: '#E0508F', dark: false },
];

export const FAMILIES = ['rosette', 'contours', 'flow', 'halftone', 'orbits', 'moire', 'ledger', 'mosaic', 'ridges', 'spiral'];

export const pad3 = (n) => String(n).padStart(3, '0');
export function clampId(v) {
  if (v === null || v === undefined || !/^\d{1,3}$/.test(String(v))) return null;
  const n = Number(v);
  return n < PASS_COUNT ? n : null;
}
export function version(id) {
  return { id, noun: id, line: FUTURE_LINES[id], family: FAMILIES[id % 10], palette: PALETTES[Math.floor(id / 10)] };
}
export const nounSrc = (id) => `/images/nouns-money/pass/noun-${pad3(id)}.svg`;

export function cleanName(raw) {
  return String(raw ?? '')
    .normalize('NFKC')
    .replace(/[^\p{L}\p{N} .,'&!?@#-]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, PASS_NAME_MAX);
}

export function passUrl(id, name, origin = PASS_ORIGIN) {
  const q = new URLSearchParams({ v: String(id) });
  const n = cleanName(name);
  if (n) q.set('n', n);
  return `${origin}${PASS_PATH}?${q}`;
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const SANS = "Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif";
const MONO = "'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace";

/** Deterministic random numbers per version (mulberry32). */
export function rng(seed) {
  let a = (seed * 2654435761) >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f1 = (n) => n.toFixed(1);
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

/** Pattern artwork for one version, drawn into a W x H box. */
export function pattern(id, W = PASS_W, H = PASS_H) {
  const { family, palette } = version(id);
  return patternFrom({ family, palette, seed: id + 1 }, W, H);
}

/** Pattern artwork from explicit genes: a family name, a palette and a seed. */
export function patternFrom({ family, palette: p, seed }, W = PASS_W, H = PASS_H) {
  const r = rng(seed);
  const ink = p.ink, acc = p.accent;
  const line = (d, c, w, o) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`;
  let out = '';
  switch (family) {
    case 'rosette': {
      for (let k = 0; k < 3; k++) {
        const cx = W * (0.2 + r() * 0.6), cy = H * (0.25 + r() * 0.5), R = Math.round(180 + r() * 160);
        const rr = Math.round(30 + r() * 60), d = 40 + r() * 100, turns = Math.min(rr / gcd(R, rr), 40);
        let path = '';
        for (let i = 0; i <= 1600; i++) {
          const t = (i / 1600) * Math.PI * 2 * turns;
          const x = cx + (R - rr) * Math.cos(t) + d * Math.cos(((R - rr) / rr) * t);
          const y = cy + (R - rr) * Math.sin(t) - d * Math.sin(((R - rr) / rr) * t);
          path += `${i ? 'L' : 'M'}${f1(x)} ${f1(y)}`;
        }
        out += line(path, k ? acc : ink, 1, 0.35);
      }
      break;
    }
    case 'contours': {
      for (let c = 0; c < 3; c++) {
        const cx = W * (0.1 + r() * 0.8), cy = H * (0.1 + r() * 0.8), wob = 2 + Math.floor(r() * 4), ph = r() * 6;
        for (let k = 1; k < 16; k++) {
          let path = '';
          for (let i = 0; i <= 120; i++) {
            const a = (i / 120) * Math.PI * 2;
            const rad = k * 24 * (1 + 0.1 * Math.sin(a * wob + ph + k * 0.15));
            path += `${i ? 'L' : 'M'}${f1(cx + rad * Math.cos(a))} ${f1(cy + rad * Math.sin(a) * 0.8)}`;
          }
          out += line(path + 'Z', k % 5 ? ink : acc, 1.3, 0.3);
        }
      }
      break;
    }
    case 'flow': {
      const fx = 0.004 + r() * 0.006, fy = 0.004 + r() * 0.006, ph = r() * 6;
      for (let k = 0; k < 60; k++) {
        let x = -20, y = (k / 60) * H * 1.2 - H * 0.1, path = `M${f1(x)} ${f1(y)}`;
        for (let s = 0; s < 90; s++) {
          const a = Math.sin(x * fx + ph) + Math.cos(y * fy + k * 0.05);
          x += 18; y += a * 9;
          path += `L${f1(x)} ${f1(y)}`;
        }
        out += line(path, k % 5 ? ink : acc, 1.3, 0.32);
      }
      break;
    }
    case 'halftone': {
      const cx = W * (0.25 + r() * 0.5), cy = H * (0.3 + r() * 0.4), step = 22 + Math.round(r() * 8);
      for (let y = step / 2; y < H; y += step) {
        for (let x = step / 2; x < W; x += step) {
          const dd = Math.hypot(x - cx, y - cy) / Math.hypot(W, H);
          const rad = Math.max(0.6, (step / 2) * (1 - dd * 1.6) * (0.75 + 0.25 * Math.sin(x * 0.03 + y * 0.02)));
          out += `<circle cx="${x}" cy="${y}" r="${f1(rad)}" fill="${dd < 0.22 ? acc : ink}" opacity="0.32"/>`;
        }
      }
      break;
    }
    case 'orbits': {
      const cx = W * (0.35 + r() * 0.3), cy = H / 2;
      for (let k = 0; k < 28; k++) {
        const rx = 60 + k * 26, ry = rx * (0.28 + r() * 0.2), rot = (k * 13 + r() * 20) % 180;
        out += `<ellipse cx="${f1(cx)}" cy="${cy}" rx="${rx}" ry="${f1(ry)}" transform="rotate(${f1(rot)} ${f1(cx)} ${cy})" fill="none" stroke="${k % 6 ? ink : acc}" stroke-width="1.2" opacity="0.32"/>`;
      }
      out += `<circle cx="${f1(cx)}" cy="${cy}" r="${f1(14 + r() * 20)}" fill="${acc}" opacity="0.8"/>`;
      break;
    }
    case 'moire': {
      const a = [W * (0.3 + r() * 0.15), H * 0.5], b = [W * (0.55 + r() * 0.15), H * (0.3 + r() * 0.4)];
      for (let k = 1; k < 60; k++) {
        out += `<circle cx="${f1(a[0])}" cy="${f1(a[1])}" r="${k * 14}" fill="none" stroke="${ink}" stroke-width="1.6" opacity="0.22"/>`;
        out += `<circle cx="${f1(b[0])}" cy="${f1(b[1])}" r="${k * 14}" fill="none" stroke="${acc}" stroke-width="1.6" opacity="0.28"/>`;
      }
      break;
    }
    case 'ledger': {
      let x = 0;
      while (x < W) {
        const w = 2 + Math.floor(r() * 14), h = H * (0.25 + r() * 0.75);
        out += `<rect x="${x}" y="${f1(H - h)}" width="${w}" height="${f1(h)}" fill="${r() < 0.15 ? acc : ink}" opacity="${r() < 0.5 ? 0.18 : 0.3}"/>`;
        x += w + 2 + Math.floor(r() * 10);
      }
      break;
    }
    case 'mosaic': {
      const s = 35;
      for (let y = 0; y < H; y += s) {
        for (let x = 0; x < W; x += s) {
          const v = r();
          if (v < 0.45) continue;
          out += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${v > 0.9 ? acc : ink}" opacity="${v > 0.9 ? 0.55 : f1((v - 0.4) * 0.45)}"/>`;
        }
      }
      break;
    }
    case 'ridges': {
      const peaks = Array.from({ length: 4 }, () => [W * (0.2 + r() * 0.6), 40 + r() * 140, 60 + r() * 120]);
      for (let k = 0; k < 30; k++) {
        const base = 70 + k * 21;
        let path = '';
        for (let x = 0; x <= W; x += 10) {
          let lift = 0;
          for (const [px, ph, pw] of peaks) lift += ph * Math.exp(-(((x - px) / pw) ** 2)) * (0.5 + 0.5 * Math.sin(k * 0.7 + px));
          lift += Math.sin(x * 0.05 + k) * 3;
          path += `${x ? 'L' : 'M'}${x} ${f1(base - lift * 0.6)}`;
        }
        out += `<path d="${path}L${W} ${H}L0 ${H}Z" fill="${p.bg}" stroke="${k % 7 ? ink : acc}" stroke-width="1.3" stroke-opacity="0.5"/>`;
      }
      break;
    }
    case 'spiral': {
      const cx = W * (0.3 + r() * 0.4), cy = H * (0.35 + r() * 0.3), arms = 3 + Math.floor(r() * 4);
      for (let a = 0; a < arms; a++) {
        let path = '';
        for (let i = 0; i <= 500; i++) {
          const t = i / 500, ang = t * Math.PI * 8 + (a / arms) * Math.PI * 2, rad = t * 760;
          path += `${i ? 'L' : 'M'}${f1(cx + rad * Math.cos(ang))} ${f1(cy + rad * Math.sin(ang))}`;
        }
        out += line(path, a ? ink : acc, 2.2, 0.32);
      }
      break;
    }
  }
  return out;
}

function wrap(text, max) {
  const lines = [''];
  for (const w of text.split(' ')) {
    const cur = lines[lines.length - 1];
    if (cur && (cur + ' ' + w).length > max) lines.push(w);
    else lines[lines.length - 1] = cur ? cur + ' ' + w : w;
  }
  return lines;
}

/** Strip the outer <svg> of a standalone Noun art file, keeping the art body unchanged. */
export const nounBody = (svgText) => String(svgText || '').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');

/**
 * Front: Noun window, the line as the headline, issued-to block.
 * @param {{ id: number, name?: string, date?: string, nounSvg: string }} o
 */
export function buildFrontSvg({ id, name = '', date = '', nounSvg }) {
  const v = version(id), p = v.palette, n = cleanName(name);
  const lines = wrap(v.line, 18);
  const size = lines.length > 3 ? 50 : 60;
  const dim = 'opacity="0.72"';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PASS_W} ${PASS_H}" width="${PASS_W}" height="${PASS_H}">
<defs><clipPath id="fc${id}"><rect width="${PASS_W}" height="${PASS_H}"/></clipPath><clipPath id="fw${id}"><rect x="64" y="64" width="572" height="572" rx="30"/></clipPath></defs>
<g clip-path="url(#fc${id})">
<rect width="${PASS_W}" height="${PASS_H}" fill="${p.bg}"/>
<g opacity="0.5">${pattern(id)}</g>
<rect x="680" y="0" width="${PASS_W - 680}" height="${PASS_H}" fill="${p.bg}" opacity="0.86"/>
<rect x="52" y="52" width="596" height="596" rx="38" fill="#ffffff"/>
<g clip-path="url(#fw${id})"><svg x="64" y="64" width="572" height="572" viewBox="0 0 320 320" shape-rendering="crispEdges">${nounBody(nounSvg)}</svg></g>
<text x="720" y="104" font-size="22" font-family="${MONO}" font-weight="600" fill="${p.accent}" letter-spacing="4">NOUNS MONEY · PASS</text>
${lines.map((l, i) => `<text x="718" y="${f1(190 + i * size * 1.08)}" font-size="${size}" font-family="${SANS}" font-weight="800" fill="${p.ink}" letter-spacing="-1">${esc(l)}</text>`).join('\n')}
<rect x="720" y="470" width="600" height="2" fill="${p.ink}" opacity="0.35"/>
<text x="720" y="512" font-size="17" font-family="${MONO}" fill="${p.ink}" ${dim} letter-spacing="3">ISSUED TO</text>
<text x="720" y="556" font-size="40" font-family="${SANS}" font-weight="700" fill="${p.ink}">${esc(n || 'Anyone')}</text>
<text x="720" y="598" font-size="17" font-family="${MONO}" fill="${p.ink}" ${dim} letter-spacing="2">NOUN ${v.noun}${date ? ' · ' + esc(date) : ''}</text>
<text x="720" y="640" font-size="16" font-family="${MONO}" fill="${p.ink}" ${dim} letter-spacing="1">COLLECTIBLE ART · NOT LEGAL TENDER · CC0 NOUNS ART</text>
</g>
</svg>`;
}

// Keep a square, four-module quiet zone inside the white panel on every export.
export function passQrGeometry(box, modules) {
  const scale = box / (modules + 8);
  return { inset: 4 * scale, scale };
}

/**
 * Back: the version's pattern full bleed, the line, and a QR that reopens the pass.
 * @param {{ id: number, qr: { path: string, size: number } }} o
 */
export function buildBackSvg({ id, qr }) {
  const v = version(id), p = v.palette;
  const qrBox = 330, qrX = 1012, qrY = 100;
  const { inset, scale } = passQrGeometry(qrBox, qr.size);
  const lines = wrap(v.line, 24);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PASS_W} ${PASS_H}" width="${PASS_W}" height="${PASS_H}">
<defs><clipPath id="bc${id}"><rect width="${PASS_W}" height="${PASS_H}"/></clipPath></defs>
<g clip-path="url(#bc${id})">
<rect width="${PASS_W}" height="${PASS_H}" fill="${p.bg}"/>
${pattern(id)}
<rect x="40" y="40" width="${PASS_W - 80}" height="${PASS_H - 80}" rx="24" fill="none" stroke="${p.ink}" stroke-width="2" opacity="0.45"/>
<rect x="80" y="80" width="560" height="${66 + lines.length * 46}" rx="16" fill="${p.bg}" opacity="0.92"/>
<text x="108" y="124" font-size="20" font-family="${MONO}" font-weight="600" fill="${p.accent}" letter-spacing="4">THE FUTURE OF MONEY</text>
${lines.map((l, i) => `<text x="106" y="${172 + i * 46}" font-size="38" font-family="${SANS}" font-weight="800" fill="${p.ink}">${esc(l)}</text>`).join('\n')}
<rect x="${qrX - 20}" y="${qrY - 20}" width="${qrBox + 40}" height="${qrBox + 96}" rx="26" fill="${p.bg}" opacity="0.92"/>
<rect x="${qrX}" y="${qrY}" width="${qrBox}" height="${qrBox}" fill="#fff"/>
<path transform="translate(${qrX + inset} ${qrY + inset}) scale(${scale})" d="${qr.path}" fill="none" stroke="#111" shape-rendering="crispEdges"/>
<text x="${qrX + qrBox / 2}" y="${qrY + qrBox + 52}" font-size="20" font-family="${MONO}" font-weight="600" fill="${p.ink}" text-anchor="middle" letter-spacing="3">SCAN · OPEN THIS PASS</text>
<rect x="80" y="${PASS_H - 128}" width="720" height="52" rx="12" fill="${p.bg}" opacity="0.92"/>
<text x="104" y="${PASS_H - 95}" font-size="16" font-family="${MONO}" fill="${p.ink}" letter-spacing="1.5">NOUNS MONEY · ${v.family.toUpperCase()} · ${p.key.toUpperCase()} · NOT LEGAL TENDER</text>
</g>
</svg>`;
}
