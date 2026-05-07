/**
 * Manhattan Beach — first concrete fork of the El Segundo template.
 * Companion to /coordinate (where MB is the named first fork candidate)
 * and /forkable-radius (the L0-L4 federation protocol that makes this
 * fork possible). This surface is the Manhattan-Beach-instance overlay
 * showing what's inherited from ES, what's MB-specific, and what the
 * local Land would build first.
 */

export const INSTANCE_META = {
  title: 'Manhattan Beach',
  subtitle: 'First concrete fork of the El Segundo template',
  thesis: 'Manhattan Beach is the natural first fork from the El Segundo reference instance: adjacent geography, shared coastal corridor (the Strand connects ES to MB to Hermosa to Redondo as a continuous 22-mile linear park), compatible scale (~35,000 vs. ~17,000), and strong existing voluntary-association culture (volleyball, surf, MB Education Foundation, MB Recreation programs). This page is the Manhattan-Beach-instance overlay: the El Segundo template forked, the MB-specific terrain mapped, the six-shape stack scoped, and the local-Land role explicitly open.',
  authors: [
    { name: 'Michael Hoydich (UES Convener)', dept: 'Department of Local Geography', email: 'mh@pointcast.xyz' },
    { name: 'Manhattan Beach Land', dept: '(open · awaiting local commitment)', email: '(forthcoming)' },
  ],
  affiliation: 'Manhattan Beach instance · co-administered with University of El Segundo',
  paperNumber: 'UES-Fork-MB-01',
  date: '2026-05-07',
  parentPaper: 'UES-WP-2026-11 The Forkable Radius',
};

export const MB_SNAPSHOT = {
  population: '~35,000',
  geography: 'South Bay coast, immediately south of El Segundo. ~3.9 sq mi of incorporated city. Approximately 21 mi southwest of downtown LA via I-405 and Sepulveda Blvd.',
  borders: 'El Segundo (north), Hermosa Beach (south), Redondo Beach (south-southeast), Hawthorne (east), Pacific Ocean (west).',
  medianIncome: '~$200K (above South Bay median, well above LA County median).',
  techDensity: 'High — significant Apple, Google, Skechers, and Beach Cities tech corridor presence within 5 miles.',
  beachCorridor: 'Approximately 2.0 mi of Strand frontage, connecting north into El Segundo Beach and south into Hermosa.',
  parksAcres: '~150 acres total parkland; Polliwog Park, Sand Dune Park, Manhattan Heights Park as principal anchors.',
  existingCivic: 'MB Recreation Department, MB Education Foundation, Surfrider South Bay chapter, MB Beach Sports volleyball association, North End Neighborhood Association.',
};

export const INHERITED_FROM_ES = [
  { item: 'The 25-mile radius commitment', detail: 'Manhattan Beach inherits the radius pattern. The MB instance\'s radius is also 25 miles, centered on MB rather than ES. The two radii overlap by approximately 95%; together they cover essentially the same coastal South Bay + adjacent inland geography.' },
  { item: 'The six-shape framework', detail: 'Civic Personal Agent · Neighborhood OS · Mutual Aid Mesh · Civic Micro-Treasury · Voluntary Association Infrastructure · Civic Translation Layer. All six are adopted by reference; MB-specific implementations follow.' },
  { item: 'The Commons Acquisition Thesis Phase 0–4', detail: 'Map → Steward → Vehicle → First Parcel → Open Hours. MB starts at Phase 0 (mapping) regardless of how mature ES is, because the local stewardship circle has not yet formed.' },
  { item: 'The give-back ledger six categories', detail: 'Hours · Dollars · Objects · Easement · Expertise · Custody. Same six categories. MB ledger is separate from ES ledger but federates via shared schemas.' },
  { item: 'The Marine Layer eight-week practice template', detail: 'The eight-week place-based meditative cycle is adopted as the cohort-formation pattern. MB sit locations are MB-specific (see below).' },
  { item: 'The Common Forms architectural plan template', detail: 'Twelve commissions across three tiers, ranging from $1.8K bench to $400K pavilion. MB instance customizes site selection while inheriting the form vocabulary.' },
  { item: 'JSON mirrors at every endpoint', detail: 'The federation protocol L1 — every MB surface exposes its data at /commons.json, /coordinate.json, etc., on the manhattanbeach.pointcast.xyz subdomain (or equivalent path).' },
  { item: 'CC0 / MIT licensing on all templates', detail: 'No proprietary IP between ES and MB. Forks are free; improvements should flow back to the shared template repo.' },
];

export const MB_SPECIFIC_TERRAIN = [
  { feature: 'The Strand', uesAnalogue: 'Plaza El Segundo (the First Sit anchor)', mbDifference: 'The Strand is a continuous 22-mile linear park / bike path stretching from Will Rogers State Beach to Torrance. The MB section is approximately 2 miles. Higher daily foot traffic than any El Segundo plaza; provides natural cross-instance connection points to Hermosa and Redondo.' },
  { feature: 'Manhattan Beach Pier + Roundhouse Aquarium', uesAnalogue: 'Marine Layer Week 8 (Pier Closer) anchor, already cross-referenced', mbDifference: 'The pier is the MB civic icon in a way no single ES landmark equals. Any MB Marine Layer cohort cycle should anchor at the pier, with the existing Roundhouse partnership as a natural civic-host candidate.' },
  { feature: 'Polliwog Park', uesAnalogue: 'Library Park (Marine Layer Week 4 — Library Quiet Hour)', mbDifference: 'Polliwog has a 1.4-acre lake, an amphitheater, and existing MB Botanical Garden infrastructure. Stronger ecological complexity than Library Park; first natural site for the Honey League Pollinator Garden commission.' },
  { feature: 'Sand Dune Park', uesAnalogue: 'Imperial Avenue Dunes overlook (Marine Layer Week 3 — Imperial Blue Hour)', mbDifference: 'Sand Dune Park has a regulated 100-ft sand-dune climb (free at off-peak; reservation required during peak hours). Offers a place-based practice site that combines the dune-substrate connection with a physical-fitness practice the ES sit-only practice does not.' },
  { feature: 'MB Education Foundation', uesAnalogue: 'No direct ES analogue', mbDifference: 'MBEF raises ~$5M/year for MBUSD via its annual gala and grants programs. A mature voluntary-association infrastructure already exists. The MB instance should partner rather than compete; the Education Foundation could anchor Shape #5 (Voluntary Association) without modification.' },
  { feature: 'Skechers, Apple, Google office presence', uesAnalogue: 'Network El Segundo + LAX corridor (partial)', mbDifference: 'MB has higher daytime knowledge-worker density than ES. The Civic Personal Agent (Shape #1) cohort recruitment is likely faster in MB given the existing tech-employee population.' },
  { feature: 'Higher real estate cost', uesAnalogue: 'ES is cheaper than MB by ~30%', mbDifference: 'The Common Forms commission C1 (Free Pavilion at a Corner Lot) is more expensive in MB. The trigger condition (100 logged give-backs) is unchanged but the cost band shifts: $500-700K rather than the ES $350-500K. Plan accordingly.' },
];

export type ShapeStatus = {
  number: number;
  name: string;
  mbStatus: 'forming' | 'speculative' | 'building' | 'shipping' | 'dormant';
  startingPoint: string;
  firstNinetyDays: string;
};

export const MB_SIX_SHAPES: ShapeStatus[] = [
  { number: 1, name: 'Civic Personal Agent', mbStatus: 'speculative', startingPoint: 'No existing MB-specific civic-AI infrastructure. The civic-API adapters built for ES (LA County Assessor, CA DMV, LA Court, LADWP) all apply to MB without modification — same county, same state, same utility.', firstNinetyDays: 'MB-specific adapters needed: City of MB permits & parks, MB Unified School District, MB Recreation programs, MB-specific HOAs. Approximately 4 adapters × 10-20 hours each = 40-80 hours of cohort engineering work.' },
  { number: 2, name: 'Neighborhood OS', mbStatus: 'forming', startingPoint: 'The North End Neighborhood Association and similar block-level structures are partial protos. The cohort-cap-12 Marine Layer pattern adapts directly. Polliwog Park and the MB Pier are the natural cohort gathering anchors.', firstNinetyDays: 'Recruit first 5-9 Manhattan Beach cohort members. Run first MB Marine Layer eight-week cycle at the MB Pier (versus ES Plaza). Establish the MB Commons ledger at /commons (MB instance) with the same six give-back categories.' },
  { number: 3, name: 'Mutual Aid Mesh', mbStatus: 'dormant', startingPoint: 'Post-Palisades and Eaton 2025 informal networks emerged in MB and dissipated. No persistent infrastructure exists. Coastal flooding and earthquake (Newport-Inglewood Fault runs through MB just as it runs through ES) are the principal risks.', firstNinetyDays: 'Phase 0 mapping: skill registry intake from first MB cohort, resource registry, communication backbone (SMS group + HAM bridge candidate identification). The annual drill is queued for Year 2.' },
  { number: 4, name: 'Civic Micro-Treasury', mbStatus: 'speculative', startingPoint: 'No MB-specific Commons-equivalent. The MB Pier, the Strand, Polliwog Park, and Sand Dune Park all have potential as treasury anchors. Higher median household income than ES suggests faster fundraising potential per cohort member.', firstNinetyDays: 'Establish MB Commons ledger as first deliverable. Pick a "First Bench" pilot site — likely the MB Pier base or the Strand at the 30th Street access. Cost band $2-3K (slightly higher than ES First Bench given MB construction costs). Trigger threshold: 25 ledger weight.' },
  { number: 5, name: 'Voluntary Association Infrastructure', mbStatus: 'forming', startingPoint: 'Strongest existing infrastructure of the six shapes. MB Beach Sports volleyball, MBEF, Surfrider South Bay, MB Recreation programming all exist. The Squeeze pickleball cooperative pattern from Mike\'s broader work could extend naturally.', firstNinetyDays: 'Catalog existing MB voluntary associations. Identify 2-3 that would benefit from the templated Marine Layer / Court Craft / Honey League stack (membership, scheduling, treasury, light governance). Offer the template; do not compete with existing structures.' },
  { number: 6, name: 'Civic Translation Layer', mbStatus: 'speculative', startingPoint: 'MB is English-dominant; lower priority than for Highland Park or Eagle Rock. However, Spanish-speaking Recreation program participants and a notable Japanese-American historical population justify a translation toggle for at least Spanish (es) and Japanese (ja).', firstNinetyDays: 'Inherit the ES Civic Translation infrastructure as-is. Wire the MB JSON mirrors to expose es / ja translation toggles. Native-speaker cohort reviewer recruitment. Lower priority than shapes 2, 4, 5 for the first 90 days.' },
];

export const FIRST_NINETY_DAYS_PLAN = [
  { week: '0', milestone: 'Local Land identified', detail: 'A founder-figure inside Manhattan Beach commits to ~8 hours/week for 90 days. The role is coordinator, demonstration-walker, and stewardship-circle convener. Without this role filled, none of the rest happens.' },
  { week: '1-2', milestone: 'Forkable Radius reading', detail: 'Local Land reads /forkable-radius (the framework), /coordinate (the deployment grid context), and the four prior Lab and Radius case papers. Total reading time approximately 4 hours.' },
  { week: '3-4', milestone: 'First MB cohort recruitment', detail: 'Recruit 5-9 Manhattan Beach residents willing to commit to a Marine Layer eight-week cycle plus monthly Commons stewardship. The cohort cap is 12; the floor for a cycle is 5.' },
  { week: '5-6', milestone: 'First MB sit at the Pier', detail: 'Adapted Marine Layer Week 1 sit at the Manhattan Beach Pier base, predawn, before commerce wakes. Same 4-7-8 breath protocol; same artifact requirement. The MB pier replaces the ES Plaza as the cohort\'s anchor location.' },
  { week: '7-8', milestone: 'MB Commons ledger live', detail: 'A separate MB ledger surface (manhattanbeach.pointcast.xyz/commons or equivalent path) goes live with the same six give-back categories. First five seed receipts logged from the first cohort.' },
  { week: '9-10', milestone: 'First Bench site identified', detail: 'Cohort identifies the MB First Bench pilot site. Most likely candidates: the MB Pier base, the Strand at 30th Street, Polliwog Park overlook. Cost band $2-3K. Parks-department conversation begins.' },
  { week: '11-12', milestone: 'Federation handshake with ES', detail: 'MB instance opens its JSON mirrors at predictable paths. ES instance subscribes; MB instance subscribes to ES. The federation council adds MB as the second active instance. Quarterly meeting cadence begins.' },
  { week: '13', milestone: 'Public review and decision', detail: 'Local Land reports on the first 90 days. Cohort decides: continue (most likely), restart (if recruitment fell short), or honestly retire (if the MB instance is not the right form). The decision is published on /manhattan-beach as a status update.' },
];

export const STRAND_CORRIDOR_OPPORTUNITY = {
  thesis: 'The Marvin Braude Bike Trail (the Strand) is a 22-mile linear park stretching from Will Rogers State Beach in the north to Torrance Beach in the south. It connects El Segundo, Manhattan Beach, Hermosa Beach, and Redondo Beach as a continuous coastal corridor that no other South Bay infrastructure provides. The Strand is the natural physical substrate for cross-instance federation: the four neighborhoods\' instances meet on the Strand, share the Strand, and could collectively maintain it.',
  whatThisEnables: [
    'Cross-instance Marine Layer cohort gatherings — quarterly four-instance sits at predetermined Strand mile markers.',
    'Federated Mutual Aid Mesh activation drills — the Strand is the obvious egress corridor when inland evacuation is required.',
    'Shared Common Forms commissions — bench rings every 0.5 mile, signage cooperatives, observation deck handoff at the El Segundo / Manhattan Beach city-line.',
    'A Strand-wide give-back ledger — each instance contributes; coastal stewardship is the cross-instance Custody category.',
    'The annual federation council meeting takes place at the MB Pier — the geographic midpoint of the four-instance corridor.',
  ],
  parallelToCases: 'Edison\'s Pennsylvania Railroad mainline + Bell Labs\' DL&W Railroad were 25-mile corridors connecting the lab to Manhattan financiers. Polaroid\'s Cambridge five-mile radius held the lab to MIT. The Strand is the Pacific-coast equivalent: a 22-mile linear corridor that turns four municipalities into one functional federation if the four instances choose to make it so.',
};

export const REFERENCES = [
  { id: 'pointcast-forkable', cite: 'University of El Segundo. (2026). *The Forkable Radius*. UES-WP-2026-11. https://pointcast.xyz/forkable-radius' },
  { id: 'pointcast-coordinate', cite: 'University of El Segundo. (2026). *Coordinate · Six-Shape Deployment Grid*. https://pointcast.xyz/coordinate' },
  { id: 'pointcast-commons', cite: 'University of El Segundo. (2026). *PointCast Commons*. UES-WP-2026-02. https://pointcast.xyz/commons' },
  { id: 'pointcast-marine-layer', cite: 'University of El Segundo. (2026). *Marine Layer*. UES-WP-2026-01. https://pointcast.xyz/marine-layer' },
  { id: 'pointcast-common-forms', cite: 'University of El Segundo. (2026). *Common Forms · Civic Architecture Plan*. https://pointcast.xyz/common-forms' },
  { id: 'pointcast-mutual-aid', cite: 'University of El Segundo. (2026). *Mutual Aid Mesh*. UES-Shape-03. https://pointcast.xyz/mutual-aid-mesh' },
  { id: 'pointcast-civic-translation', cite: 'University of El Segundo. (2026). *Civic Translation*. UES-Shape-06. https://pointcast.xyz/civic-translation' },
  { id: 'pointcast-civic-personal-agent', cite: 'University of El Segundo. (2026). *Civic Personal Agent*. UES-Shape-01. https://pointcast.xyz/civic-personal-agent' },
  { id: 'mb-city', cite: 'City of Manhattan Beach. (Continuing). *City Services and Programs*. citymb.info.' },
  { id: 'mbef', cite: 'Manhattan Beach Education Foundation. (Continuing). *Programs and Funding*. mbef.org.' },
  { id: 'la-county-strand', cite: 'Los Angeles County Department of Beaches and Harbors. (Continuing). *Marvin Braude Bike Trail · The Strand*. beaches.lacounty.gov.' },
];

export const INSTANCE_NOTES = {
  uesNote: 'This page is the Manhattan Beach instance scaffold. The MB instance is currently in Phase 0 (mapping) and will remain so until a local Land commits to the role. The framework is fully forkable; the deployment is awaiting human commitment.',
  invitation: 'If you live in Manhattan Beach and want to be the local Land for the first concrete fork — the founder-figure who runs the first 90 days, recruits the first cohort, and convenes the stewardship circle — email mh@pointcast.xyz with one paragraph on what brings you to this and what shape you would start with. The role is approximately 8 hours per week for 90 days. After Day 90, the MB instance is yours to administer, federate, or honestly retire.',
};
