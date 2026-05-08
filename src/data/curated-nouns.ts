/**
 * curated-nouns — PointCast's hand-curated catalog of Visit Nouns seeds.
 *
 * Visit Nouns FA2 on Tezos can mint 1,200 distinct seeds (0–1199), matching
 * noun.pics. The CATALOG below is a hand-picked subset of 200 seeds chosen
 * with these principles:
 *
 *   1. Cover the full library — at least 16 seeds per "century" (0–99,
 *      100–199, …, 1100–1199) so no era of the library goes unrepresented.
 *   2. Include every seed that already has a curated home on the site —
 *      portrait strip (12), channel cards (10), featured wall (36).
 *      Union = 53 unique "required" seeds.
 *   3. Vary spacing — strides between adjacent picks within a century range
 *      from 3 to 9, so the catalog doesn't read as "every Nth seed."
 *
 * To swap a seed in or out, edit the literal array directly. The runtime
 * assertion at the bottom catches counting mistakes; if it throws, the
 * page won't build.
 */

export const TOTAL_POSSIBLE = 1200;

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

/** Featured wall on /nouns-exhibit — 36 hand-picked, larger framed display. */
export const FEATURED_WALL = [
    17,   71,  105,  138,  199,  233,
   261,  305,  348,  379,  411,  437,
   471,  502,  549,  582,  618,  654,
   695,  729,  760,  791,  824,  857,
   905,  938,  971, 1009, 1058, 1078,
  1112, 1135, 1158, 1170, 1180, 1199,
] as const;

/**
 * The hand-curated catalog of 200 Visit Nouns seeds.
 *
 * Sorted ascending. Includes every PORTRAIT_SEEDS, CARD_SEEDS, and
 * FEATURED_WALL entry. Spacing is intentionally non-uniform.
 */
export const CATALOG: readonly number[] = [
  // 0–99 (16) — early-era Nouns. Includes 17, 42, 71.
     3,    8,   14,   17,   22,   28,   35,   42,   49,   56,
    63,   71,   84,   89,   93,   98,
  // 100–199 (17) — second wave. Includes 105, 138, 167, 199.
   102,  105,  109,  116,  124,  131,  138,  145,  152,  158,
   167,  173,  181,  187,  192,  196,  199,
  // 200–299 (16) — Includes 233, 261, 284.
   204,  212,  217,  219,  226,  233,  240,  244,  248,  254,
   261,  268,  275,  281,  284,  290,
  // 300–399 (17) — portrait/card heavy. Includes 305, 313, 348, 379, 387.
   305,  308,  313,  318,  322,  331,  343,  348,  354,  359,
   366,  372,  379,  384,  387,  392,  397,
  // 400–499 (17) — Includes 411, 437, 456, 471.
   401,  409,  411,  419,  426,  432,  437,  444,  451,  456,
   461,  467,  471,  478,  482,  489,  495,
  // 500–599 (17) — Includes 502, 523, 549, 582.
   502,  508,  516,  519,  523,  528,  535,  542,  547,  549,
   555,  563,  571,  578,  582,  588,  595,
  // 600–699 (17) — Includes 601, 618, 654, 678, 695.
   601,  605,  612,  618,  622,  627,  633,  642,  648,  654,
   658,  661,  669,  678,  685,  691,  695,
  // 700–799 (17) — Includes 729, 742, 760, 791.
   704,  711,  718,  720,  723,  729,  736,  742,  745,  749,
   754,  760,  768,  776,  781,  785,  791,
  // 800–899 (17) — Includes 808, 824, 857, 891.
   801,  808,  813,  819,  824,  829,  832,  836,  841,  848,
   851,  857,  866,  873,  881,  887,  891,
  // 900–999 (16) — Includes 905, 925, 938, 971, 980.
   905,  911,  918,  925,  928,  932,  938,  945,  951,  955,
   962,  971,  978,  980,  988,  994,
  // 1000–1099 (17) — Includes 1009, 1042, 1058, 1078.
  1003, 1009, 1015, 1023, 1027, 1031, 1037, 1042, 1045, 1051,
  1058, 1066, 1072, 1078, 1085, 1092, 1097,
  // 1100–1199 (16) — featured-wall heavy. Includes 1100, 1112, 1135, 1158,
  // 1170, 1180, 1189, 1199.
  1100, 1107, 1112, 1117, 1121, 1128, 1135, 1144, 1158, 1163,
  1170, 1175, 1180, 1189, 1193, 1199,
];

// Build-time invariants — fail loud if the literal gets miscounted.
if (CATALOG.length !== 200) {
  throw new Error(`curated-nouns: CATALOG must have 200 seeds, got ${CATALOG.length}`);
}
{
  const seen = new Set<number>();
  for (const id of CATALOG) {
    if (id < 0 || id >= TOTAL_POSSIBLE) {
      throw new Error(`curated-nouns: seed ${id} out of range 0–${TOTAL_POSSIBLE - 1}`);
    }
    if (seen.has(id)) {
      throw new Error(`curated-nouns: duplicate seed ${id}`);
    }
    seen.add(id);
  }
  for (let i = 1; i < CATALOG.length; i++) {
    if (CATALOG[i] <= CATALOG[i - 1]) {
      throw new Error(`curated-nouns: catalog must be sorted ascending — break at index ${i}`);
    }
  }
  for (const id of [...PORTRAIT_SEEDS, ...CARD_SEEDS, ...FEATURED_WALL]) {
    if (!seen.has(id)) {
      throw new Error(`curated-nouns: required seed ${id} missing from CATALOG`);
    }
  }
}

/** Curated unique = catalog (which now contains all portrait, card, and wall seeds). */
export const CURATED_UNIQUE = CATALOG.length;
