/**
 * Paint Chips: Mike's Pinterest boards that have a paint-chip card at /chips/<slug>/.
 * /pin/<slug> counts one human visit (no visitor data), then sends it on to the board.
 * The tally shape and helpers are shared with the Mixtapes listen counter.
 */
export { addVisit, sourceOf, type ListenTally as PinTally } from './listen-playlists.ts';

export interface PinBoard { slug: string; name: string; url: string }

export const PIN_BOARDS: readonly PinBoard[] = [
  { slug: 'the-color-department-for-friendly-machines', name: "The Color Department for Friendly Machines", url: 'https://www.pinterest.com/hoydich/the-color-department-for-friendly-machines/' },
  { slug: 'household-labor-law-for-imaginary-machines', name: "Household Labor Law for Imaginary Machines", url: 'https://www.pinterest.com/hoydich/household-labor-law-for-imaginary-machines/' },
  { slug: 'future-office', name: "Future Office", url: 'https://www.pinterest.com/hoydich/future-office/' },
  { slug: 'vintage-posters', name: "Vintage Posters", url: 'https://www.pinterest.com/hoydich/vintage-posters/' },
  { slug: 'notbooks-for-the-future', name: "Notbooks for the Future", url: 'https://www.pinterest.com/hoydich/notbooks-for-the-future/' },
  { slug: 'easy-bake-oven-recipes', name: "Easy Bake Oven Recipes", url: 'https://www.pinterest.com/hoydich/easy-bake-oven-recipes/' },
  { slug: 'shells-serial-color-the-public-tide', name: "Shells, Serial Color & the Public Tide", url: 'https://www.pinterest.com/hoydich/shells-serial-color-the-public-tide/' },
  { slug: 'california-signal-wall', name: "California Signal Wall", url: 'https://www.pinterest.com/hoydich/california-signal-wall/' },
];

export const PIN_KEY_PREFIX = 'pin:';

export function findBoard(slug: string): PinBoard | undefined {
  return PIN_BOARDS.find(b => b.slug === slug);
}
