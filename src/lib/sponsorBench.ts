/**
 * Sponsor-a-Bench — focused donor surface for First Bench at Hilltop Park.
 * Intentionally separate from /commons so the ask stands alone and survives
 * link-shares without explaining the whole Commons framework.
 */

export const SPONSOR_BENCH = {
  pilot: 'First Bench',
  location: 'Hilltop Park, southwest corner — facing the marine layer',
  city: 'El Segundo',
  totalCost: 1800,
  costBreakdown: [
    { item: 'Bench (recycled-plastic slat, parks-spec)', cost: 950 },
    { item: 'Concrete pad and install', cost: 480 },
    { item: 'City permit + plaque', cost: 220 },
    { item: 'Marine Layer plaque engraving', cost: 150 },
  ],
  plaqueDraft: 'A bench for the marine layer.\nGifted by [donor name(s)] · 2026',
  steward: 'Marine Layer cohort',
  unlock: '2026-05-09 First Sit attendance + parks-department permit confirmed',
  contributionTiers: [
    { amount: 25, label: 'A breath', detail: 'Funds one square inch of bench. Name on the public ledger.' },
    { amount: 100, label: 'A plank', detail: 'Funds one slat. Name on the public ledger.' },
    { amount: 450, label: 'A leg', detail: 'Funds one bench leg + concrete. Name on the plaque if there is room.' },
    { amount: 1800, label: 'The whole bench', detail: 'Solo gift. Plaque names you (or whoever you choose).' },
  ],
  whyHere: 'The highest sit in town has no west-facing bench. A single bench turns a parking-lot view into a Marine Layer dawn-sit anchor and proves the give-back loop works at the smallest possible unit.',
  whatItIsNot: [
    'A naming-rights deal. The plaque is small, the location is fixed, the language is ours.',
    'A tax deduction (yet). The CLT shell entity for 501(c)(3) status is still in research; see /commons acquisition thesis Phase 2.',
    'A campaign. We are not optimizing for total dollars. We are pursuing one bench, well, with named gifts.',
  ],
} as const;
