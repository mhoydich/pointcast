#!/usr/bin/env node
/**
 * Nouns Money Season One — passport stamps, one SVG per venue.
 *
 * A passport-stamp ring (venue name + "nouns money · season one" on the ring)
 * around a small pixel motif in Nouns style: the CC0 noggles on top, a venue
 * picture under them. @nouns/assets isn't a dependency here, so the noggles and
 * motifs are hand-drawn pixel grids in the same spirit (CC0, like the rest).
 *
 * Writes public/nouns-money/season-one/stamps/<venue>.svg. Idempotent.
 *   node scripts/build-nouns-money-season-one-stamps.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const OUT = fileURLToPath(new URL('../public/nouns-money/season-one/stamps/', import.meta.url));

// Noggles: R = frame red, W = lens white, K = lens black.
const NOGGLES = [
  '...RRRRR.RRRRR',
  'RRRRWWKRRRWWKR',
  'R..RWWKR.RWWKR',
  '...RRRRR.RRRRR',
];

const VENUES = [
  {
    id: 'courts', label: 'PICKLEBALL COURTS', ink: '#1f6f5c', rot: -8,
    motif: [
      '....YYY...',
      '...YYYYY..',
      '...YYYYY..',
      '....YYY...',
      'BBBB......',
      'BBBBB.....',
      'BBBBB.....',
      '.BBB......',
      '..T.......',
      '...T......',
    ],
    pal: { Y: '#e8d33a', B: '#1f6f5c', T: '#6b4a2b' },
  },
  {
    id: 'brewing', label: 'EL SEGUNDO BREWING', ink: '#a5561c', rot: 6,
    motif: [
      '.WWWWWW...',
      'WWWWWWWW..',
      'AAAAAAAA..',
      'AAAAAAAAGG',
      'AAAAAAAA.G',
      'AAAAAAAA.G',
      'AAAAAAAAGG',
      'AAAAAAAA..',
      'GGGGGGGG..',
    ],
    pal: { W: '#fbf7ea', A: '#e3a33a', G: '#a5561c' },
  },
  {
    id: 'main-street', label: 'MAIN STREET', ink: '#3b4a8c', rot: -4,
    motif: [
      '....RR....',
      '...RRRR...',
      '..RRRRRR..',
      '.RRRRRRRR.',
      '.SSSSSSSS.',
      '.SBBSSBBS.',
      '.SBBSSBBS.',
      '.SSSDDSSS.',
      '.SSSDDSSS.',
      'GGGGGGGGGG',
    ],
    pal: { R: '#c2412d', S: '#e9dcc0', B: '#3b4a8c', D: '#6b4a2b', G: '#7a7a7a' },
  },
  {
    id: 'beach', label: 'THE BEACH', ink: '#1d6fa5', rot: 9,
    motif: [
      '......YY..',
      '.....YYYY.',
      '.....YYYY.',
      '......YY..',
      '..........',
      '.W...W....',
      'WBW.WBW.WB',
      'BBBBBBBBBB',
      'BBBBBBBBBB',
      'SSSSSSSSSS',
    ],
    pal: { Y: '#f2b632', W: '#ffffff', B: '#1d6fa5', S: '#e7cf96' },
  },
  {
    id: 'night-out', label: 'A NIGHT OUT', ink: '#4b2f7a', rot: -10,
    motif: [
      '..MMM.....',
      '.MMM....S.',
      'MMM....SSS',
      'MMM.....S.',
      'MMM.......',
      'MMMM......',
      '.MMMM...S.',
      '..MMMM....',
      '....S.....',
      '..........',
    ],
    pal: { M: '#e9e2b8', S: '#f2b632' },
  },
  {
    id: 'somewhere-else', label: 'SOMEWHERE ELSE', ink: '#7a3b5c', rot: 4,
    motif: [
      '....R.....',
      '...RRR....',
      '..RRRRR...',
      '....R.....',
      '.CCCCCC...',
      'CC....CC..',
      'C..NN..C..',
      'C..NN..C..',
      'CC....CC..',
      '.CCCCCC...',
    ],
    pal: { R: '#c2412d', C: '#7a3b5c', N: '#222222' },
  },
  {
    id: 'elsewhere', label: 'HAND TO HAND', ink: '#5a5a52', rot: -6,
    motif: [
      '..........',
      '.HH...HH..',
      'HHHH.HHHH.',
      'HHHHHHHHH.',
      'HHHHHHHHH.',
      '.HHHHHHH..',
      '..HHHHH...',
      '...HHH....',
      '....H.....',
      '..........',
    ],
    pal: { H: '#d9534f' },
  },
];

const NOG_PAL = { R: '#d6311e', W: '#ffffff', K: '#000000' };

function pixels(grid, pal, x0, y0, px) {
  const out = [];
  grid.forEach((row, y) => {
    [...row].forEach((c, x) => {
      if (pal[c]) out.push(`<rect x="${x0 + x * px}" y="${y0 + y * px}" width="${px}" height="${px}" fill="${pal[c]}"/>`);
    });
  });
  return out.join('');
}

function stamp(v) {
  const px = 5;
  const nog = pixels(NOGGLES, NOG_PAL, 100 - (14 * px) / 2, 54, px);
  const motif = pixels(v.motif, v.pal, 100 - (10 * px) / 2, 82, px);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200" role="img" aria-labelledby="t">
<title id="t">${v.label.toLowerCase()} — nouns money season one passport stamp</title>
<defs><path id="ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"/></defs>
<g transform="rotate(${v.rot} 100 100)" fill="none" stroke="${v.ink}">
<circle cx="100" cy="100" r="94" stroke-width="4"/>
<circle cx="100" cy="100" r="86" stroke-width="1.5" stroke-dasharray="3 3"/>
<circle cx="100" cy="100" r="62" stroke-width="2"/>
<text font-family="ui-monospace, Menlo, monospace" font-size="12.5" letter-spacing="2" fill="${v.ink}" stroke="none"><textPath href="#ring" startOffset="25%" text-anchor="middle">${v.label}</textPath></text>
<text font-family="ui-monospace, Menlo, monospace" font-size="9" letter-spacing="2" fill="${v.ink}" stroke="none"><textPath href="#ring" startOffset="75%" text-anchor="middle">NOUNS MONEY · SEASON ONE</textPath></text>
<g stroke="none" shape-rendering="crispEdges">${nog}${motif}</g>
</g>
</svg>
`;
}

mkdirSync(OUT, { recursive: true });
for (const v of VENUES) writeFileSync(`${OUT}${v.id}.svg`, stamp(v));
console.log(`wrote ${VENUES.length} stamps to public/nouns-money/season-one/stamps/`);
