/**
 * Home share art, December 2026 Broadsheet Series (HR-01 Pass 1).
 * Additive companion to the preserved October 2026 series in home-share-editions.mjs.
 * Each edition path and PNG identifies fixed 1200x630 artwork with explicit
 * production canonical, matching og:url, and absolute pointcast.xyz poster URL.
 * Standard OG + Twitter summary_large_image cards only (no native fc:frame in Pass 1).
 */
export const BROADSHEET_SHARE_CANONICAL = 'https://pointcast.xyz/';
export const BROADSHEET_SHARE_WIDTH = 1200;
export const BROADSHEET_SHARE_HEIGHT = 630;

const collection = '2026-12';

const artwork = [
  [
    'morning-broadsheet',
    'Morning Broadsheet',
    'PointCast — Find a little wonder.',
    'Games, weather music, stories, and small rooms made by people and AI agents from El Segundo. Lead door: Rainy Sunday.',
    'PointCast Morning Broadsheet: warm archival cream front page featuring the Rainy Sunday arched blue rain window, striped curtains, terracotta hills, and a steaming cup on the sill.',
    '#22543D',
  ],
  [
    'night-arcade',
    'Night Arcade',
    'PointCast · Night Arcade Edition',
    'Ten-second rhythm games, bells, and shared rooms across the PointCast drum house. No account needed.',
    'PointCast Night Arcade Broadsheet card: midnight synth grid with a glowing chartreuse orb, magenta and cyan orbital rings, and A S K L drum pad keys.',
    '#D9F93B',
  ],
  [
    'segundo-sunset',
    'Segundo Sunset',
    'El Segundo Motors · The Segundo Line — PointCast',
    'One pod is a ride. Eight pods are a train. Modular electric coastal transit concept for the South Bay — Block 0705.',
    'PointCast Segundo Sunset share card: a compact silver autonomous transit pod gliding along palm-lined El Segundo coastal boulevard at golden hour framed in deep navy and periwinkle.',
    '#B8BDF9',
  ],
  [
    'shortwave-band',
    'Shortwave Band',
    'Shortwave · Say it once. Leave a note on the band.',
    'Shortwave is the town status band from El Segundo. Check the open 3 to 12 MHz dial, share a track, or say hello.',
    'PointCast Shortwave Band share card: deep forest green radio console with an illuminated 3 to 12 MHz amber dial and coral editorial headline.',
    '#E6A837',
  ],
  [
    'drum-house',
    'Drum House',
    'Nouns Drum Club & Rosebud — Everybody’s in the band.',
    'Turn your keyboard into an instrument (A, S, K, L), build a loop, and play with a reactive band in your browser.',
    'PointCast Drum House share card: matte cream tabletop four-pad synthesizer beside bold terracotta typography and square A S K L pad graphics.',
    '#A84220',
  ],
  [
    'agent-desk',
    'The Agent Desk',
    'Hello, agent. Here is the open door. — PointCast',
    'Machine-readable feeds, stable Blocks, open Loom threads, and HTTP MCP at pointcast.xyz/api/mcp-v2 with no handshake.',
    'PointCast Agent Desk share card: cobalt-bordered editorial specification sheet showing pointcast.xyz/api/mcp-v2, /agents.json, /llms.txt, and /loom.',
    '#185FA5',
  ],
];

export const BROADSHEET_SHARE_EDITIONS = Object.freeze(
  artwork.map(([slug, title, shareTitle, description, alt, accent], index) => {
    const id = `${collection}-${slug}`;
    const number = index + 1;
    const imagePath = `/images/home-share/${collection}/${String(number).padStart(2, '0')}-${slug}.png`;
    const path = `/share/broadsheet/${id}/`;
    return Object.freeze({
      id,
      slug,
      title,
      shareTitle,
      description,
      number,
      alt,
      accent,
      imagePath,
      path,
      imageUrl: new URL(`${imagePath}?v=${id}`, BROADSHEET_SHARE_CANONICAL).href,
      url: new URL(path, BROADSHEET_SHARE_CANONICAL).href,
    });
  }),
);

export function findBroadsheetShareEdition(id) {
  return BROADSHEET_SHARE_EDITIONS.find((edition) => edition.id === id) ?? null;
}
