/**
 * Coordinate — the operational hub. Six-shape × six-neighborhood
 * deployment grid showing what's shipping, building, designed, dormant
 * across the parallel-civic-infrastructure stack.
 *
 * Companion surface to /forkable-radius (UES-WP-2026-11). The Forkable
 * Radius paper names the six shapes and the principles; this hub
 * tracks the live deployment status across the LA County radius.
 */

export const HUB_META = {
  title: 'Coordinate',
  subtitle: 'Six shapes × six neighborhoods · live deployment grid',
  tagline: 'Where the parallel-civic-infrastructure stack is shipping, building, designed, or dormant.',
  thesis: 'The Forkable Radius paper proposes that LA County\'s 88-city federation problem is solved not by consolidation but by federation of small, well-stewarded local instances running compatible parallel-civic-infrastructure stacks. This hub is the live deployment grid: six neighborhoods (or proxies for them), six parallel-system shapes, and the current shipping/building/designed/dormant status of each cell. The grid is updated as stewardship circles in each neighborhood take on each shape.',
  authors: [
    { name: 'Michael Hoydich', dept: 'Department of Local Geography', email: 'mh@pointcast.xyz' },
    { name: 'The Marine Layer Cohort', dept: 'University of El Segundo', email: 'cohort@pointcast.xyz' },
  ],
  affiliation: 'University of El Segundo',
};

export type Neighborhood = {
  slug: string;
  name: string;
  population: string;
  geography: string;
  stewardshipStatus: 'active' | 'forming' | 'dormant' | 'speculative';
  cohortContact?: string;
};

export const NEIGHBORHOODS: Neighborhood[] = [
  { slug: 'el-segundo', name: 'El Segundo', population: '~17,000', geography: 'South Bay coast, 25 mi SW of LA. The reference instance.', stewardshipStatus: 'active', cohortContact: 'Marine Layer Cohort · mh@pointcast.xyz' },
  { slug: 'manhattan-beach', name: 'Manhattan Beach', population: '~35,000', geography: 'South Bay coast, immediately south of El Segundo.', stewardshipStatus: 'forming', cohortContact: 'TBD — first cohort fork candidate' },
  { slug: 'hermosa-beach', name: 'Hermosa Beach', population: '~19,000', geography: 'South Bay coast, south of Manhattan Beach.', stewardshipStatus: 'speculative', cohortContact: 'TBD' },
  { slug: 'eagle-rock', name: 'Eagle Rock', population: '~33,000 (LA neighborhood)', geography: 'NE Los Angeles, foothill geography.', stewardshipStatus: 'dormant', cohortContact: 'TBD' },
  { slug: 'highland-park', name: 'Highland Park', population: '~58,000 (LA neighborhood)', geography: 'NE Los Angeles, foothill geography, adjacent to Eagle Rock.', stewardshipStatus: 'dormant', cohortContact: 'TBD' },
  { slug: 'venice', name: 'Venice', population: '~40,000', geography: 'Westside coast, 15 mi N of El Segundo.', stewardshipStatus: 'speculative', cohortContact: 'TBD' },
];

export type SystemShape = {
  slug: string;
  number: number;
  name: string;
  oneLiner: string;
  uesProtoUrl?: string;
};

export const SHAPES: SystemShape[] = [
  { slug: 'civic-personal-agent', number: 1, name: 'Civic Personal Agent', oneLiner: 'One AI assistant per resident handling the bureaucratic stack.' },
  { slug: 'neighborhood-os', number: 2, name: 'Neighborhood OS', oneLiner: 'Block-scale coordination surface — events, mutual aid, treasury, governance.', uesProtoUrl: '/commons' },
  { slug: 'mutual-aid-mesh', number: 3, name: 'Mutual Aid Mesh', oneLiner: 'Dormant infrastructure that activates under climate / fire / earthquake pressure.' },
  { slug: 'civic-micro-treasury', number: 4, name: 'Civic Micro-Treasury', oneLiner: 'Block-scale pooled money for shared goods. The bench, the parklet, the camera.', uesProtoUrl: '/commons' },
  { slug: 'voluntary-association', number: 5, name: 'Voluntary Association Infrastructure', oneLiner: 'Templated stack for running clubs, sports leagues, cohort programs.', uesProtoUrl: '/marine-layer' },
  { slug: 'civic-translation', number: 6, name: 'Civic Translation Layer', oneLiner: 'Multilingual default for every civic-information surface.' },
];

export type DeploymentCell = {
  neighborhood: string;
  shape: string;
  status: 'shipping' | 'building' | 'designed' | 'dormant' | 'speculative';
  detail: string;
  contact?: string;
};

// 6 neighborhoods × 6 shapes = 36 cells
export const DEPLOYMENT_GRID: DeploymentCell[] = [
  // El Segundo — the reference instance
  { neighborhood: 'el-segundo', shape: 'civic-personal-agent', status: 'designed', detail: 'Goal Machine + Commons ledger + Civic Layer prototype the parts. /civic-agent surface is the next UES sprint.', contact: 'mh@pointcast.xyz' },
  { neighborhood: 'el-segundo', shape: 'neighborhood-os', status: 'shipping', detail: 'PointCast Commons (/commons), Common Forms (/common-forms), Marine Layer cohort (/marine-layer) compose into the Neighborhood OS prototype. Twelve commissions across three tiers in the Common Forms plan.', contact: 'mh@pointcast.xyz' },
  { neighborhood: 'el-segundo', shape: 'mutual-aid-mesh', status: 'designed', detail: 'Commons stewardship circle structure is the base; mutual-aid activation layer is scoped but not built. Next: dormant-infrastructure protocol layer.' },
  { neighborhood: 'el-segundo', shape: 'civic-micro-treasury', status: 'shipping', detail: 'PointCast Commons give-back ledger is live. First Bench at Hilltop ($1,800) is the pilot acquisition. CLT shell entity scoped for Phase 2 trigger.', contact: 'mh@pointcast.xyz' },
  { neighborhood: 'el-segundo', shape: 'voluntary-association', status: 'shipping', detail: 'Marine Layer (8-week cohort cycle), Court Craft (pickleball), Honey League, Adventure Networks 2.0 (Summer/Fall 2026). The Squeeze pickleball cooperative is the proof point.', contact: 'mh@pointcast.xyz' },
  { neighborhood: 'el-segundo', shape: 'civic-translation', status: 'designed', detail: 'No UES proto yet — El Segundo is small and English-dominant. Pattern is portable: any UES surface can expose a translation toggle in JSON mirror layer.' },

  // Manhattan Beach — first fork candidate
  { neighborhood: 'manhattan-beach', shape: 'civic-personal-agent', status: 'speculative', detail: 'No active stewardship circle. The civic-agent pattern would fork from El Segundo with city-specific permit / parks / school-district adapters.' },
  { neighborhood: 'manhattan-beach', shape: 'neighborhood-os', status: 'speculative', detail: 'Manhattan Beach is the natural first fork from the El Segundo template. Commons surface set is templated and CC0; a block captain could deploy in 48 hours.' },
  { neighborhood: 'manhattan-beach', shape: 'mutual-aid-mesh', status: 'dormant', detail: 'Post-Palisades infrastructure briefly emerged in 2025; not persistent. Hermosa, Manhattan, and Redondo all candidates for shared mesh given the unified beach geography.' },
  { neighborhood: 'manhattan-beach', shape: 'civic-micro-treasury', status: 'speculative', detail: 'Manhattan Beach has no Commons-equivalent. The MB Pier, the Strand, and the Recreation department all have potential but no stewardship circle. First-fork candidate.' },
  { neighborhood: 'manhattan-beach', shape: 'voluntary-association', status: 'forming', detail: 'Multiple existing associations (volleyball culture, surf community, MB Education Foundation). Templated stack would consolidate. The Squeeze model already informally referenced.' },
  { neighborhood: 'manhattan-beach', shape: 'civic-translation', status: 'speculative', detail: 'English-dominant; lower priority. Worth fork-considering if a Spanish-speaking subcohort emerges via Recreation programs.' },

  // Hermosa Beach
  { neighborhood: 'hermosa-beach', shape: 'civic-personal-agent', status: 'speculative', detail: 'No active stewardship circle.' },
  { neighborhood: 'hermosa-beach', shape: 'neighborhood-os', status: 'speculative', detail: 'Smaller than Manhattan; tight-knit. Strong fork candidate via shared beach-corridor identity with MB.' },
  { neighborhood: 'hermosa-beach', shape: 'mutual-aid-mesh', status: 'dormant', detail: 'Could share infrastructure with MB and Redondo across the beach corridor.' },
  { neighborhood: 'hermosa-beach', shape: 'civic-micro-treasury', status: 'speculative', detail: 'Pier Plaza events and the Greenbelt are potential micro-treasury anchors.' },
  { neighborhood: 'hermosa-beach', shape: 'voluntary-association', status: 'forming', detail: 'Beach volleyball culture is the dominant existing association. Surf, running, climbing all under-infrastructured.' },
  { neighborhood: 'hermosa-beach', shape: 'civic-translation', status: 'speculative', detail: 'English-dominant.' },

  // Eagle Rock
  { neighborhood: 'eagle-rock', shape: 'civic-personal-agent', status: 'dormant', detail: 'No active stewardship circle. Eagle Rock has strong arts-community informal coordination but no formal civic-agent infrastructure.' },
  { neighborhood: 'eagle-rock', shape: 'neighborhood-os', status: 'dormant', detail: 'Center for the Arts Eagle Rock is a partial proto. Would benefit from a Commons-equivalent surface set anchored to Colorado Blvd / Yosemite Park.' },
  { neighborhood: 'eagle-rock', shape: 'mutual-aid-mesh', status: 'dormant', detail: 'Foothill geography means meaningful fire risk. Eaton Fire 2025 was approximately 2 mi NE of the Eagle Rock boundary. Strong rationale for mesh build-out.' },
  { neighborhood: 'eagle-rock', shape: 'civic-micro-treasury', status: 'dormant', detail: 'Eagle Rock Plaza, Yosemite Park, Eagle Rock Recreation Center all candidates. ER Neighborhood Council exists; treasury layer would pair well.' },
  { neighborhood: 'eagle-rock', shape: 'voluntary-association', status: 'forming', detail: 'Arts community (Center for the Arts) is the strongest. Running, biking (Tour de NELA), kids\' programming all under-infrastructured.' },
  { neighborhood: 'eagle-rock', shape: 'civic-translation', status: 'dormant', detail: 'Significant Filipino, Latino, and Armenian populations. Strong rationale for translation-layer pilot here.' },

  // Highland Park
  { neighborhood: 'highland-park', shape: 'civic-personal-agent', status: 'dormant', detail: 'No active stewardship circle.' },
  { neighborhood: 'highland-park', shape: 'neighborhood-os', status: 'dormant', detail: 'Strong neighborhood identity, gentrification tensions, mixed cohort interest. Templated OS could support both legacy-resident and new-resident cohorts.' },
  { neighborhood: 'highland-park', shape: 'mutual-aid-mesh', status: 'dormant', detail: 'Shared foothill geography with Eagle Rock; same rationale. Mesh could span both neighborhoods.' },
  { neighborhood: 'highland-park', shape: 'civic-micro-treasury', status: 'dormant', detail: 'Sycamore Grove, Hermon Park, Eldred St. (LA\'s steepest) all candidates. Strong NHC infrastructure could partner.' },
  { neighborhood: 'highland-park', shape: 'voluntary-association', status: 'forming', detail: 'Skate, music, food cultures all strong. Templated stack would help formalize informal associations.' },
  { neighborhood: 'highland-park', shape: 'civic-translation', status: 'dormant', detail: 'Significant Latino population (~70%); strong rationale for Spanish-default infrastructure.' },

  // Venice
  { neighborhood: 'venice', shape: 'civic-personal-agent', status: 'speculative', detail: 'High tech-density; civic-agent adoption rate could be highest in LA County here.' },
  { neighborhood: 'venice', shape: 'neighborhood-os', status: 'speculative', detail: 'Venice has multiple competing existing structures (VNC, OPCC, Boardwalk associations). Templated OS would have to compete or compose.' },
  { neighborhood: 'venice', shape: 'mutual-aid-mesh', status: 'dormant', detail: 'Coastal flooding risk plus homelessness coordination — both real, both under-infrastructured.' },
  { neighborhood: 'venice', shape: 'civic-micro-treasury', status: 'speculative', detail: 'Boardwalk, canals, Abbott Kinney all candidates. Existing business-improvement districts are the partial analogue.' },
  { neighborhood: 'venice', shape: 'voluntary-association', status: 'forming', detail: 'Strong existing skate, surf, basketball, art scenes. Templated stack would help consolidate scheduling and treasury.' },
  { neighborhood: 'venice', shape: 'civic-translation', status: 'speculative', detail: 'Significant non-English-dominant subcohort; multilingual default could pilot well.' },
];

export const STATUS_LEGEND: Array<{ status: string; color: string; meaning: string }> = [
  { status: 'shipping', color: '#2d6a3d', meaning: 'Live and operating. Has a stewardship circle. Receiving give-backs / participants / projects.' },
  { status: 'building', color: '#d4a534', meaning: 'Active development. Has a stewardship circle. First public surface within 90 days.' },
  { status: 'designed', color: '#3a4a8a', meaning: 'Spec exists, no active build. UES proto cited. Awaiting cohort or trigger condition.' },
  { status: 'forming', color: '#b85a3a', meaning: 'Stewardship circle forming. Some existing infrastructure to build from. No public surface yet.' },
  { status: 'dormant', color: '#5a5450', meaning: 'No active circle. Pattern is applicable. Awaits a Land — a founder-figure inside the neighborhood willing to start.' },
  { status: 'speculative', color: '#a8a39a', meaning: 'Pattern fit unclear. May or may not match the neighborhood\'s existing structures. Worth exploring before committing.' },
];

export const HOW_TO_FORK = [
  { step: 1, action: 'Find the stewardship Land', detail: 'Every fork starts with a single founder-figure inside the neighborhood willing to commit ~8 hours/week. The role is local Land, in the Polaroid sense — the person who walks visitors through the stack and converts them.' },
  { step: 2, action: 'Read the Forkable Radius paper', detail: '/forkable-radius. The six-shape framework, seven design principles, L0–L4 federation protocol. About a 25-minute read.' },
  { step: 3, action: 'Choose one shape to start', detail: 'Pick the shape with strongest existing local infrastructure to build on. For most South Bay neighborhoods, this is Voluntary Association (running clubs, sports, etc.). For NE LA, this may be Mutual Aid Mesh given fire risk. For most others, Neighborhood OS is the Commons-equivalent starter.' },
  { step: 4, action: 'Fork the El Segundo template', detail: 'Clone the relevant lib + page from PointCast (CC0). Swap geography, names, contact. Deploy in a weekend. Surface goes live; first cohort recruitment begins.' },
  { step: 5, action: 'Open the JSON mirror', detail: 'Every forked instance must expose its data at predictable paths (/commons.json, /events.json, /mutual-aid.json). Federation reads via simple HTTP GET.' },
  { step: 6, action: 'Join the federation council', detail: 'Quarterly. One representative per active instance. Decides only on cross-instance protocol changes. Until the council is real, the federation is a coordination Slack channel.' },
];

export const COORDINATE_NOTES = {
  uesNote: 'This grid is updated as stewardship circles form. Last updated: 2026-05-07. Comments to mh@pointcast.xyz.',
  invitation: 'If you are inside one of the six neighborhoods (or a different LA-area neighborhood) and want to be the local Land for a shape: email mh@pointcast.xyz with the neighborhood, the shape, and what you think you can ship in 90 days. The grid will update.',
};
