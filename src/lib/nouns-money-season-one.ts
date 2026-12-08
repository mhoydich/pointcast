/**
 * Nouns Money Season One — shared page data. The server rules live in
 * functions/_lib/nm-ledger.ts; VENUES here must match its list (a test checks).
 */
import data from '../data/nouns-money-season-one.json';

export interface SeasonNote { serial: string; code: string; nounId: number; ink: string }

export const SEASON_ONE_NOTES: SeasonNote[] = data.notes;
export const PAPER = data.paper;

export const VENUES = [
  { id: 'courts', label: 'the pickleball courts', short: 'courts' },
  { id: 'brewing', label: 'el segundo brewing', short: 'brewing' },
  { id: 'main-street', label: 'main street', short: 'main st' },
  { id: 'beach', label: 'the beach', short: 'beach' },
  { id: 'night-out', label: 'a night out', short: 'night out' },
  { id: 'somewhere-else', label: 'somewhere else', short: 'elsewhere' },
  { id: 'elsewhere', label: 'hand to hand', short: 'hand to hand' },
] as const;

export const TAGLINE = 'scan it · stamp it · pass it on';
export const FOOTER_LINE = 'collectible · not legal tender · no cash value · nouns art cc0 · not affiliated with nouns dao';

export const noteArt = (serial: string) => ({
  png: `/nouns-money/season-one/notes/${serial}.png`,
  webp: `/nouns-money/season-one/notes/${serial}.webp`,
});
export const stampArt = (venue: string) => `/nouns-money/season-one/stamps/${venue}.svg`;
