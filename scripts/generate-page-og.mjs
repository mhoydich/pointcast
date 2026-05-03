#!/usr/bin/env node
/**
 * Generate OG cards for standalone PointCast pages (not blocks).
 *
 * Output: public/images/og/
 *   ├── marine-layer.png
 *   ├── commons.png
 *   ├── first-sit.png
 *   ├── sponsor-a-bench.png
 *   └── civic-layer.png
 *
 * Design: white bg, accent bar (page-specific color), kicker mono, h1 sans,
 * standfirst smaller sans, "pointcast.xyz/{slug}" url stamp bottom-right.
 * SVG → sharp → PNG, same toolchain as scripts/generate-og-images.mjs.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const OUT_DIR = path.resolve(process.cwd(), 'public/images/og');
const W = 1200, H = 630;

const PAGES = [
  {
    slug: 'marine-layer',
    accent: '#2c4d6e',
    accentSoft: '#eef4fa',
    kicker: 'UES TRACK 07 · MARINE LAYER',
    title: 'The fog is the curriculum.',
    standfirst: 'A meditative program of eight place-based sittings inside the 25-mile El Segundo radius.',
  },
  {
    slug: 'commons',
    accent: '#2d5a3d',
    accentSoft: '#ecf3ee',
    kicker: 'POINTCAST COMMONS · GIVE-BACK LAYER',
    title: 'Access first. Ownership last.',
    standfirst: 'A registry of common spaces inside the 25-mile radius, a wishlist with triggers, and a give-back ledger that earns the right to acquire.',
  },
  {
    slug: 'first-sit',
    accent: '#2c4d6e',
    accentSoft: '#eef4fa',
    kicker: 'MARINE LAYER · FIRST SIT · 2026-05-09',
    title: 'Plaza, north fountain bench, before commerce wakes.',
    standfirst: 'Saturday May 9, 6:00 AM. Cohort cap 12. Browser-local RSVP. The room assembles itself.',
  },
  {
    slug: 'sponsor-a-bench',
    accent: '#6f4f14',
    accentSoft: '#fff4dc',
    kicker: 'FIRST BENCH · HILLTOP PARK · $1,800',
    title: 'One bench. One corner. Four ways in.',
    standfirst: 'A west-facing bench at the southwest corner of Hilltop Park. Public bench, no naming-rights deal.',
  },
  {
    slug: 'civic-layer',
    accent: '#534ab7',
    accentSoft: '#ecebf6',
    kicker: 'UES TRACK 04 · CIVIC LAYER',
    title: 'Show up before you speak.',
    standfirst: 'Six civic surfaces inside the 25-mile radius and an eight-week literacy sequence. The packet is the curriculum; the meeting is the test.',
  },
];

function xmlEscape(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function wrap(text, maxChars) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    if (!line) { line = w; continue; }
    if ((line + ' ' + w).length <= maxChars) line += ' ' + w;
    else { lines.push(line); line = w; }
  }
  if (line) lines.push(line);
  return lines;
}

function svgFor({ slug, accent, accentSoft, kicker, title, standfirst }) {
  const titleLines = wrap(title, 26);
  const standLines = wrap(standfirst, 56);
  const titleStartY = 240;
  const titleLineHeight = 84;

  const titleEls = titleLines.slice(0, 3).map((line, i) => `
    <text x="80" y="${titleStartY + i * titleLineHeight}" font-family="Inter, system-ui, sans-serif" font-size="72" font-weight="500" fill="#12110e">${xmlEscape(line)}</text>
  `).join('');

  const standStartY = titleStartY + Math.min(titleLines.length, 3) * titleLineHeight + 24;
  const standEls = standLines.slice(0, 3).map((line, i) => `
    <text x="80" y="${standStartY + i * 36}" font-family="Inter, system-ui, sans-serif" font-size="26" fill="#48474a">${xmlEscape(line)}</text>
  `).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#ffffff"/>
  <rect x="0" y="0" width="14" height="${H}" fill="${accent}"/>
  <rect x="0" y="${H - 90}" width="${W}" height="90" fill="${accentSoft}"/>
  <text x="80" y="130" font-family="JetBrains Mono, monospace" font-size="24" letter-spacing="3" fill="${accent}">${xmlEscape(kicker)}</text>
  ${titleEls}
  ${standEls}
  <text x="80" y="${H - 32}" font-family="JetBrains Mono, monospace" font-size="22" fill="${accent}">pointcast.xyz/${slug}</text>
  <text x="${W - 80}" y="${H - 32}" font-family="JetBrains Mono, monospace" font-size="22" fill="${accent}" text-anchor="end">2026-05-02</text>
</svg>`;
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  for (const page of PAGES) {
    const svg = svgFor(page);
    const out = path.join(OUT_DIR, `${page.slug}.png`);
    await sharp(Buffer.from(svg)).png().toFile(out);
    console.log(`✓ ${path.relative(process.cwd(), out)}`);
  }
  console.log(`Generated ${PAGES.length} OG cards in ${path.relative(process.cwd(), OUT_DIR)}/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
