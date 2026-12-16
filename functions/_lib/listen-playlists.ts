/**
 * Mixtapes: Mike's public Spotify playlists that have a poster on /chain/posters/ (Mixtapes and Mixtapes Vol. 2)
 * and a toy page at /tapes/<slug>/.
 * /listen/<slug> counts the visit and sends the person on to the playlist.
 */
export interface ListenPlaylist {
  slug: string;
  name: string;
  spotify: string;
}

export const LISTEN_PLAYLISTS: readonly ListenPlaylist[] = [
  { slug: 'working', name: 'working', spotify: '6vDy6Urkie8gcIiBDS2rxN' },
  { slug: 'post-call-coffee', name: 'cbg brittney lemon post call coffee', spotify: '0PcS91p9itI6fpNEblRfMN' },
  { slug: 'sunday-thinking', name: 'sunday thinking', spotify: '2P5RBVwIi1nmlhlZkzpPpc' },
  { slug: 'the-elizabeth-days', name: 'the elizabeth days', spotify: '5p2j1yI6UBZhy3HZO3t8Ye' },
  { slug: 'another-labor-day-weekend', name: 'another labor day weekend', spotify: '1vXXm3NjpqetTl7hiG5WIb' },
  { slug: 'doors-of-opportunity', name: 'doors of opportunity', spotify: '5A0im4TfsFCKKQGQLajMnD' },
  { slug: 'monday-go', name: 'Monday Go', spotify: '0n2eQbInuKL3AGXTYR2Tmc' },
  { slug: 'oh-baby', name: 'oh baby', spotify: '21KP7YC8JEtPlH8RYrIjvw' },
  // Mixtapes Vol. 2 (MX09–MX15)
  { slug: 'four-minute-reset', name: 'Alignment', spotify: '6ihRnvHgV5WIMcmWcebIR1' },
  { slug: 'stadium-late', name: 'An Innocent Man', spotify: '359YVnYqkk3QzdphhEXuYh' },
  { slug: 'three-loud-ones', name: 'About A Girl', spotify: '5el5H4wg1VphDFo6pHG9vZ' },
  { slug: 'two-treasures', name: 'National Treasures', spotify: '1BJepU9BIcPrpJaUMOMkNv' },
  { slug: 'tape-172', name: 'My Playlist #172', spotify: '0amXwm0cAQisfiKyq38nNX' },
  { slug: 'college-radio', name: 'What I Am', spotify: '17NfnTSEB74pvU77W4CLRw' },
  { slug: 'backstage', name: 'Turn The Page - Live', spotify: '3o6qnriJFQNRDxewrADtIR' },
];

/** Where the person came from. Anything else counts as "other". */
export const LISTEN_SOURCES = ['qr', 'wall', 'x', 'tumblr', 'loom', 'toy', 'other'] as const;
export type ListenSource = (typeof LISTEN_SOURCES)[number];

export interface ListenTally {
  total: number;
  from: Partial<Record<ListenSource, number>>;
  days: Record<string, number>;
}

export const LISTEN_KEY_PREFIX = 'listen:';
export const LISTEN_DAYS_KEPT = 60;

export function findPlaylist(slug: string): ListenPlaylist | undefined {
  return LISTEN_PLAYLISTS.find(p => p.slug === slug);
}

export function sourceOf(value: string | null): ListenSource {
  const v = (value || '').toLowerCase();
  return (LISTEN_SOURCES as readonly string[]).includes(v) ? (v as ListenSource) : 'other';
}

export function spotifyUrl(p: ListenPlaylist): string {
  return `https://open.spotify.com/playlist/${p.spotify}`;
}

/** Add one visit to a tally. Keeps the newest LISTEN_DAYS_KEPT days. */
export function addVisit(prev: ListenTally | null, source: ListenSource, day: string): ListenTally {
  const t: ListenTally = prev
    ? { total: prev.total || 0, from: { ...(prev.from || {}) }, days: { ...(prev.days || {}) } }
    : { total: 0, from: {}, days: {} };
  t.total += 1;
  t.from[source] = (t.from[source] || 0) + 1;
  t.days[day] = (t.days[day] || 0) + 1;
  const keep = Object.keys(t.days).sort().slice(-LISTEN_DAYS_KEPT);
  t.days = Object.fromEntries(keep.map(d => [d, t.days[d]]));
  return t;
}
