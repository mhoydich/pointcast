/**
 * Adventure Networks 2.0 — Season 1 operational spec.
 * The post-college cohort program run as a public Battler-style
 * tournament bracket on PointCast.
 */

export const SEASON_META = {
  title: 'Adventure Networks 2.0',
  subtitle: 'Season 1 · Summer/Fall 2026',
  thesis: 'A 12-week public tournament for 16 participants ages 18–22, run as a Battler-style bracket on PointCast. Eliminations shift participants to alumni track, not out of the cohort. Every project ships as an FA2 mint; every match is a public block. The protocol is the IP; the season is the deployment; the alumni network is the work.',
  authors: [
    { name: 'Michael Hoydich', dept: 'Department of Local Geography · AN2 Commissioner', email: 'mh@pointcast.xyz' },
    { name: 'The Marine Layer Cohort', dept: 'University of El Segundo', email: 'cohort@pointcast.xyz' },
  ],
  affiliation: 'University of El Segundo · Adventure Networks',
  publication: 'UES Working Papers in Civic Infrastructure, Vol. 1, No. 12',
  paperNumber: 'UES-WP-2026-12',
  date: '2026-05-07',
  predecessor: { name: 'Adventure Networks 2017–2022', interns: 300, range: '~300 interns across 2017–2022' },
};

export const SEASON_SHAPE = {
  format: 'Single-elimination bracket. 16 participants, 4 rounds, 3-week sprints per round.',
  participants: '16 participants ages 18–22, mixed: pre-college choosing-this-instead (4–6), college-summer-mode (4–6), recent-grad what-now-mode (4–6).',
  geography: 'Anchored physically in El Segundo (Network ES space when available, partner workspaces otherwise). Remote-tolerant with three required in-person convenings (kickoff, mid-season, finale).',
  cadence: 'Weekly Sports Desk rhythm — Thu project drop / Sat cohort sync / Mon demo + production-desk update.',
  eliminationRule: 'Eliminations shift participants to alumni track (still mentored, still publishing) rather than removing them from cohort. Bracket is theater; cohort is the product.',
};

export type Week = { week: number; phase: string; whatHappens: string; mintEvent?: string };

export const TWELVE_WEEK_CALENDAR: Week[] = [
  { week: 0, phase: 'Pre-season · Kickoff convening', whatHappens: 'Bracket reveal as PointCast block + on-chain mint. Mentor pairings announced. First sponsors confirmed. In-person kickoff at Plaza El Segundo or Network ES space.', mintEvent: 'Season Seed NFT (1/1 each, held by participants and sponsors)' },
  { week: 1, phase: 'Round of 16 · Match 1', whatHappens: '8 first-round matchups begin. Brief from sponsor. 3-week sprint to deliverable.', mintEvent: 'Bracket Reveal block (BTL channel)' },
  { week: 2, phase: 'Round of 16 · Match 2', whatHappens: 'Mid-sprint check-in. Mentor 1:1s. Production desk updates ship to /an2-production-desk.' },
  { week: 3, phase: 'Round of 16 · Match 3 · Demos', whatHappens: 'Public demo day. Judging by mentor panel + sponsor + agent eval. 8 advance.', mintEvent: 'Round 1 deliverable mints (8 FA2 editions, one per matchup winner)' },
  { week: 4, phase: 'Quarterfinals · Match 1', whatHappens: '4 matchups. Briefs harder. Deliverables more ambitious.' },
  { week: 5, phase: 'Quarterfinals · Match 2', whatHappens: 'Mid-sprint. Eliminated participants from R1 begin alumni-track projects in parallel.' },
  { week: 6, phase: 'Quarterfinals · Match 3 · Demos', whatHappens: 'Public demo day. 4 advance.', mintEvent: 'Quarterfinal deliverable mints (4 FA2 editions)' },
  { week: 7, phase: 'Semifinals · Match 1', whatHappens: '2 matchups. Mid-season convening Friday of Week 8.' },
  { week: 8, phase: 'Semifinals · Match 2 · Mid-season convening', whatHappens: 'In-person Friday: all participants (active + alumni track) gather. Sponsor mixer. Public progress report.' },
  { week: 9, phase: 'Semifinals · Match 3 · Demos', whatHappens: 'Public demo day. 2 finalists advance.', mintEvent: 'Semifinal deliverable mints (2 FA2 editions)' },
  { week: 10, phase: 'Final · Sprint 1', whatHappens: '2 finalists begin capstone project. Brief is the most ambitious of the season; sponsor = Mike + Network ES.' },
  { week: 11, phase: 'Final · Sprint 2', whatHappens: 'Capstone mid-sprint. Mentor support intensified.' },
  { week: 12, phase: 'Final · Finale convening', whatHappens: 'Public finale demo day. Champion crowned. Season retrospective. All 16 participants present in person.', mintEvent: 'Champion 1/1 mint + Finalist edition mint + All-Completer cohort mint' },
];

export type ChannelSurface = { path: string; purpose: string };

export const POINTCAST_SURFACES: ChannelSurface[] = [
  { path: '/an2-season-1', purpose: 'Season front door. Live bracket. Current round. This week\'s production-desk update.' },
  { path: '/an2-bracket', purpose: 'Visual tournament tree. Click any matchup → that match\'s block, deliverable, judges\' notes.' },
  { path: '/an2-production-desk', purpose: 'Weekly cadence updates. Demo videos embedded. Judge notes published. Sponsor placements.' },
  { path: '/an2-sponsorship-desk', purpose: 'Current sponsor packages, slot availability, calls open. Reservation-only flow per existing Sponsorship Desk pattern.' },
  { path: '/an2-alumni', purpose: 'Eliminated and graduated participants. Their ongoing work. Alumni-track projects.' },
  { path: '/an2-roster', purpose: 'All 16 participants. Bio, project, mentor pairing, current round status.' },
  { path: '/c/btl', purpose: 'Battler channel — primary publication channel. Round results, weekly snapshots, agent task drops.' },
  { path: '/c/esc', purpose: 'El Segundo channel — for AN2 projects anchored physically in the city.' },
];

export type SponsorPackage = { tier: string; price: number; slots: number | 'unlimited'; benefits: string };

export const SPONSOR_PACKAGES: SponsorPackage[] = [
  { tier: 'Round Sponsor', price: 5000, slots: 4, benefits: 'Owns one round\'s brief. Mentor-panel seat. Prominent placement on production desk for the round\'s 3-week duration. Holder-feed access. Right of first introduction to round\'s 8 advancing participants.' },
  { tier: 'Project Sponsor', price: 1500, slots: 8, benefits: 'Owns one matchup brief. Receives the deliverable. Smaller production-desk placement. Holder-feed access. Right of first introduction to that matchup\'s winner.' },
  { tier: 'Cohort Sponsor', price: 500, slots: 'unlimited', benefits: 'Treasury contribution. Holder-feed access. Early access to alumni-track participants for hiring. Listed on /an2-sponsorship-desk.' },
  { tier: 'Mentor Sponsor', price: 0, slots: 16, benefits: 'In-kind: senior mentors from Mike\'s network paired 1:2 with participants. Listed on /an2-roster. Mentor-panel judging seat.' },
];

export const TREASURY_TARGET = {
  totalRaise: '$50–80K target across S1',
  slots: { roundSponsors: 4, projectSponsors: 8, cohortSponsors: '5–15', mentorSponsors: 16 },
  split: [
    { category: 'Participant stipends', percent: 35, detail: '$1,500–2,000 each across 16 participants. Cash at season completion (full or alumni-track), prorated by completion week.' },
    { category: 'Programming, materials, convenings', percent: 25, detail: 'Three convenings (kickoff, mid-season, finale). Workspace rental. Demo-day catering. Materials budget for participant projects.' },
    { category: 'Prize pool', percent: 20, detail: 'Champion \\$5K cash + 1-year structured mentorship + introductions. Finalists \\$1.5K each. All-completers \\$500 each.' },
    { category: 'Production · PointCast operations', percent: 15, detail: 'Season producer (paid out of treasury, ~\\$15–20K for 5 months). Mentor coordinator part-time. Production-desk content.' },
    { category: 'Reserve', percent: 5, detail: 'Contingency for unexpected costs, late-sponsor reduction, participant emergency.' },
  ],
};

export const PARTICIPANT_ECONOMICS = {
  freeToApply: true,
  commitmentDeposit: 200,
  depositRefund: 'Full refund on completion (full or alumni-track). Forfeited only if participant withdraws before week 4 without notice.',
  stipend: '$1,500–2,000 paid at completion, prorated by week reached.',
  prizeEligibility: 'Champion \\$5K + mentorship year. Finalists \\$1.5K each. All-completers \\$500 each.',
  credentials: 'Each project deliverable is an FA2 mint owned by the participant. Resumes are downstream of mints.',
};

export type Differentiator = { property: string; detail: string };

export const DIFFERENTIATORS: Differentiator[] = [
  { property: 'Public bracket', detail: 'Everything visible. The cohort is not a closed Slack — it is a live tournament anyone can follow.' },
  { property: 'On-chain receipts', detail: 'Every project deliverable is a portable, verifiable FA2 credential. Resumes are downstream of mints.' },
  { property: 'Agent-collaborative', detail: 'Participants pair with AI agents on real projects via the existing Nouns Battler claim queue / agent task board patterns. They graduate having actually run human-agent teams.' },
  { property: 'Treasury-aligned', detail: 'Participants and sponsors share upside in season outputs. Not an extractive bootcamp model. Prize pool is a real \\$10–15K to the cohort.' },
  { property: 'Forkable protocol', detail: 'Season 1 is a proof; the protocol becomes the IP. Other communities run their own AN seasons in their own neighborhoods using the same surface set.' },
  { property: 'Eliminations are theater, not exit', detail: 'Bracket structure provides public stakes; alumni track ensures every participant ships a portfolio regardless of how far they advance.' },
];

export type LaunchTimingOption = { name: string; preSeasonStart: string; applicationsClose: string; kickoff: string; finale: string; rationale: string };

export const TIMING_OPTIONS: LaunchTimingOption[] = [
  { name: 'Full-scale Summer/Fall 2026', preSeasonStart: '2026-05-15 (sponsor outreach)', applicationsClose: '2026-06-26', kickoff: '2026-07-06', finale: '2026-09-28', rationale: 'Public bracket peak in August (slow news cycle, easy attention capture). Finale right before regular school year for the cohort that did not go to college. Recommended path for full S1.' },
  { name: 'Faster pilot (8 participants, 8 weeks)', preSeasonStart: '2026-05-15', applicationsClose: '2026-06-12', kickoff: '2026-06-22', finale: '2026-08-17', rationale: 'Smaller pilot to prove the substrate carries real load before raising full sponsorship. 8 participants, 2 sponsors, ~\\$20K. Right move if the goal is to validate before committing to a full S1.' },
];

export const REQUIREMENTS_FROM_MIKE = [
  { item: 'Time commitment', detail: '~8 hours/week during season; 20 hours/week setup during pre-season weeks (-8 through -1).' },
  { item: 'Sponsor confirmations', detail: 'At least 3 round sponsors confirmed before participant outreach. Do not open applications without sponsor base.' },
  { item: 'Producer hire', detail: '1 full-time season producer paid out of treasury (~\\$15–20K for 5 months). Job spec to publish at /an2-producer-call.' },
  { item: 'Mentor coordinator', detail: 'Part-time. Could be an AN 2017–2022 alumnus stepping back into the network.' },
  { item: 'Mentor recruitment', detail: '12–16 senior mentors from Mike\'s network. Adventure Networks alumni 2017–2022 are the obvious first call.' },
  { item: 'Workspace partnerships', detail: 'Network ES + 2–3 partner workspaces inside the radius for in-person convenings and ongoing work sessions.' },
];

export const REFERENCES = [
  { id: 'praxis', cite: 'Praxis Society. (Continuing). *Praxis Bootcamp and Cohort Program*. discoverpraxis.com.' },
  { id: 'an-2017-22', cite: 'Hoydich, M. (2017–2022). *Adventure Networks Internship Program*. ~300 interns across 5 years. Internal documentation, Network ES.' },
  { id: 'pointcast-labs', cite: 'University of El Segundo. (2026). *The Lab and the Radius* [series hub]. https://pointcast.xyz/labs' },
  { id: 'pointcast-forkable', cite: 'University of El Segundo. (2026). *The Forkable Radius: Parallel Civic Infrastructure for the 88-City Federation Problem*. UES-WP-2026-11. https://pointcast.xyz/forkable-radius' },
  { id: 'pointcast-commons', cite: 'University of El Segundo. (2026). *PointCast Commons: Acquisition Thesis*. UES-WP-2026-02. https://pointcast.xyz/commons' },
  { id: 'pointcast-marine-layer', cite: 'University of El Segundo. (2026). *Marine Layer: A Place-Based Meditative Program*. UES-WP-2026-01. https://pointcast.xyz/marine-layer' },
  { id: 'pointcast-parc', cite: 'University of El Segundo. (2026). *The Cathedral They Did Not Ship From: A Material History of Xerox PARC*. UES-WP-2026-09. https://pointcast.xyz/parc' },
  { id: 'pointcast-civic', cite: 'University of El Segundo. (2026). *Civic Layer: Show Up Before You Speak*. UES-WP-2026-03. https://pointcast.xyz/civic-layer' },
];

export const SEASON_NOTES = {
  uesNote: 'AN2 Season 1 is being scoped as of May 2026. This document is the operational spec; participant applications, sponsor packets, and the Production Desk template are forthcoming.',
  invitation: 'Sponsor inquiries: mh@pointcast.xyz. Mentor inquiries: same. Participant applications open after first 3 round sponsors are confirmed.',
};
