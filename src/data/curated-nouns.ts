/**
 * curated-nouns — the canonical PointCast catalog of Visit Nouns seeds.
 *
 * The Visit Nouns FA2 contract on Tezos can mint 1,200 distinct seeds
 * (0–1199), matching noun.pics. PointCast's catalog samples 200 of those
 * deterministically — every 6th seed across the full range — so the
 * coverage is provably even and the list is reproducible.
 *
 * The featured wall on /nouns-exhibit picks 36 from this catalog with a
 * larger frame; the rest render as a tight grid below.
 */

export const TOTAL_POSSIBLE = 1200;
export const CATALOG_STEP = 6;

export const CATALOG: number[] = Array.from(
  { length: Math.floor(TOTAL_POSSIBLE / CATALOG_STEP) },
  (_, i) => i * CATALOG_STEP,
);

/** Seeds the portrait strip mints (curated-by-hand for character variety). */
export const PORTRAIT_SEEDS = [
  313, 523, 742, 1042, 1189,
   42,  167,  456,  678,  891, 980, 1100,
] as const;

/** Seeds the channel-card page uses (one per channel). */
export const CARD_SEEDS = [
  313, 523, 742, 1042, 1189,
  284, 387, 601,  808,  925,
] as const;

/** Featured wall: 36 hand-picked from across 0–1199, larger framed display. */
export const FEATURED_WALL = [
    17,   71,  105,  138,  199,  233,
   261,  305,  348,  379,  411,  437,
   471,  502,  549,  582,  618,  654,
   695,  729,  760,  791,  824,  857,
   905,  938,  971, 1009, 1058, 1078,
  1112, 1135, 1158, 1170, 1180, 1199,
] as const;

/** Curated unique = catalog ∪ portraits ∪ cards ∪ featured wall. */
export const CURATED_UNIQUE = (() => {
  const s = new Set<number>(CATALOG);
  PORTRAIT_SEEDS.forEach((n) => s.add(n));
  CARD_SEEDS.forEach((n) => s.add(n));
  FEATURED_WALL.forEach((n) => s.add(n));
  return s.size;
})();
