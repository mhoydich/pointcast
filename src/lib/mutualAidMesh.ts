/**
 * Mutual Aid Mesh — UES Shape #3 prototype.
 *
 * Persistent dormant infrastructure that activates under climate /
 * fire / earthquake / coastal flooding pressure. The post-Palisades
 * and Eaton fire networks of January 2025 demonstrated the pattern;
 * they then evaporated within months. This surface is the spec for
 * pre-built dormant infrastructure that lies inactive most of the
 * time and activates correctly under pressure.
 */

export const SURFACE_META = {
  title: 'Mutual Aid Mesh',
  subtitle: 'UES Shape #3 · Dormant infrastructure for the next pressure event',
  thesis: 'The Palisades and Eaton fires of January 2025 demonstrated that emergent neighborhood mutual-aid networks were faster and better-targeted than institutional response — and then mostly evaporated within months. The next major event will rediscover the same ad-hoc patterns from scratch unless persistent infrastructure exists in advance. This surface is the spec for the Mutual Aid Mesh: an opt-in skill / resource registry, a communication backbone independent of any single platform, light governance for who gets help first, and an explicit dormant-by-default activation protocol. Insurance-shaped: small contribution from everyone, coverage when needed.',
  authors: [
    { name: 'Michael Hoydich', dept: 'Department of Local Geography', email: 'mh@pointcast.xyz' },
    { name: 'The Marine Layer Cohort', dept: 'University of El Segundo', email: 'cohort@pointcast.xyz' },
  ],
  affiliation: 'University of El Segundo',
  paperNumber: 'UES-Shape-03',
  date: '2026-05-07',
  parentPaper: 'UES-WP-2026-11 The Forkable Radius',
};

export const PRINCIPLES = [
  'Dormant by default. The mesh activates under pressure events; in normal operation, it is a quiet registry that consumes negligible attention.',
  'Pre-built, not improvised. The 2025 Palisades and Eaton networks worked because residents made them work in the moment. The next event should not require improvisation. Build the registry, the protocols, and the trust structure before the event.',
  'Communication backbone is platform-independent. The mesh must work when LADWP power is out, when cell service is degraded, when one or more big-tech platforms are offline. SMS fallback. HAM radio handoff. Printed phone tree. All three.',
  'Light governance. Who gets help first is a real question that real neighbors will face. The protocol is published in advance; cohort agrees in calm times; the protocol holds during pressure.',
  'Mesh-of-meshes federation. Manhattan Beach, Hermosa, Eagle Rock, and other neighbors run their own meshes; cross-mesh handoff for events that span multiple radii (a major fire crossing jurisdictional boundaries; a Coastal flood affecting the entire South Bay).',
  'The annual drill is the practice. The mesh runs one full activation drill per year (not real but rehearsed). Without the drill, the mesh degrades silently and is not ready when needed.',
];

export type RiskProfile = {
  name: string; likelihood: string; severity: string;
  meshActivation: string; uesRelevance: string;
};

export const SIX_RISK_PROFILES: RiskProfile[] = [
  { name: 'Major fire (Santa Ana driven)', likelihood: 'Statistically certain within 24 months. The Palisades fire was January 7, 2025; the Eaton fire was January 7, 2025. The next is not a matter of if.', severity: 'Catastrophic. Loss of homes, displacement of households, multi-week recovery period.', meshActivation: 'Skill registry activated within hours. Resource registry (water, generators, transportation, lodging) within 12 hours. Communication backbone validated before grid loss if possible.', uesRelevance: 'Eagle Rock and Highland Park are highest-risk inside the radius (foothill geography, chaparral fuel load). El Segundo and South Bay coast lower direct fire risk but may host displaced residents.' },
  { name: 'Major earthquake (Newport-Inglewood Fault)', likelihood: 'Statistically possible at any time. The 1933 Long Beach M6.4 was on this fault. Recurrence interval is approximately 100 years.', severity: 'Catastrophic. Newport-Inglewood runs through El Segundo (see /geology Newport-Inglewood deep-dive). Old un-retrofitted soft-story buildings most at risk.', meshActivation: 'Skill registry within minutes (medical, structural, search-and-rescue). Resource registry within hours. Communication backbone tested at activation.', uesRelevance: 'El Segundo is on the fault trace. Cohort building inventory (which buildings are retrofitted, which are not) is a Phase 0 mapping task that should be done now in calm times.' },
  { name: 'Coastal flooding (storm surge + sea-level rise)', likelihood: 'Increasing year over year. King-tide events combined with storm fronts produce minor flooding annually; major flooding statistically every 5–10 years.', severity: 'Moderate to major depending on event. El Porto, Imperial Beach, Manhattan Beach Strand, Hermosa Pier all at risk.', meshActivation: 'Resource registry (sandbags, pumps, lodging) within 12 hours. Skill registry (structural inspection, electrical safety) within 24 hours.', uesRelevance: 'Strand-based businesses and coastal residents at greatest risk. Vista del Mar bluffs already retreating measurably (Geology field walk #4).' },
  { name: 'Heat wave (extended)', likelihood: 'Annual. Increasing in duration and severity.', severity: 'Major for elderly, low-income, and unhoused. LA County heat-related deaths approximately 200/year and rising.', meshActivation: 'Resource registry (cooling centers, fans, water) before forecast event. Skill registry (transportation for elderly cohort members) at activation.', uesRelevance: 'Lower-income inland neighborhoods (Eagle Rock, Highland Park) higher-risk than coastal. Marine Layer cohort\'s Geology track Plate I (cooling effect of marine layer) is comparative anchor.' },
  { name: 'Major power outage (PSPS or grid failure)', likelihood: 'Increasing. PSPS events are now annual; grid failure during fire / heat / earthquake is the cascade scenario.', severity: 'Moderate; major during pressure event combinations.', meshActivation: 'Communication backbone tested. Resource registry (generators, batteries, solar charging) within 6 hours.', uesRelevance: 'Block-level solar+battery cooperatives (Forkable Radius adjacent shape) substantially mitigate. Cohort inventory of who has what generator capacity is a Phase 0 task.' },
  { name: 'Pandemic / public health', likelihood: 'Lower frequency than fire/quake but high impact when present (2020).', severity: 'Major to catastrophic depending on event.', meshActivation: 'Skill registry (medical, mental health, errands-for-vulnerable). Communication backbone for misinformation triage. Resource registry (PPE, food delivery, medication delivery).', uesRelevance: 'The 2020-22 pod boom (referenced in education thinking) was a half-built mutual-aid mesh that worked while it was being built. Pre-building reduces the half-built tax next time.' },
];

export type RegistryComponent = { name: string; what: string; storage: string; activation: string };

export const REGISTRY_COMPONENTS: RegistryComponent[] = [
  { name: 'Skill registry', what: 'Cohort members opt-in to declare skills relevant to pressure events: medical (MD, RN, EMT, first-aid trained), structural (engineer, contractor, retrofitter), electrical, plumbing, transportation (truck, van, motorcycle, e-bike), HAM radio, languages, mental health, child care, elder care, animal handling.', storage: 'Browser-local on each cohort member\'s device, with a privacy-preserving aggregation: the skill list is public, the assignment of skills to people is private until activation.', activation: 'On declared activation, cohort members opt to surface their skills publicly for the duration of the event. Skills returned to private state on de-activation.' },
  { name: 'Resource registry', what: 'Physical assets cohort members are willing to share under pressure: water (gallons), generators (W and runtime), batteries (kWh), solar capacity, transportation, lodging (number of beds), trucks/vans, ladders, tools, satellite phone, HAM equipment, medical supplies (epipens, AEDs, naloxone).', storage: 'Same browser-local + privacy-preserving aggregation pattern.', activation: 'On activation, the cohort can query "who has X within Y miles" and the resource holder is notified to confirm availability.' },
  { name: 'Communication backbone', what: 'A platform-independent communication path that works under degraded conditions. Three layers: SMS group (works on cell when available), HAM radio handoff (cohort member with HAM license is the bridge), printed phone tree (works when everything else fails).', storage: 'Phone tree printed and distributed annually at the cohort drill. SMS group dormant in calm times, activated by trigger. HAM frequency and call signs documented in cohort handbook.', activation: 'Trigger is a cohort steward declaring activation via any of the three layers. The other two layers come online within hours.' },
  { name: 'Light governance protocol', what: 'Published in advance; agreed in calm times. Who gets help first: declared elderly cohort members, declared mobility-limited members, declared minor children, then by need-stated-publicly, then by random allocation when need is roughly equal.', storage: 'Cohort handbook PDF and /mutual-aid-mesh page. Reviewed and ratified at the annual drill.', activation: 'On activation, the protocol is the protocol. No relitigation under pressure.' },
];

export type ActivationLevel = { level: 'L0' | 'L1' | 'L2' | 'L3' | 'L4'; name: string; trigger: string; whatHappens: string };

export const ACTIVATION_LEVELS: ActivationLevel[] = [
  { level: 'L0', name: 'Dormant', trigger: 'Default state. No active event.', whatHappens: 'Mesh is a passive registry. Annual drill. Quarterly steward check-in. Otherwise the mesh consumes negligible attention.' },
  { level: 'L1', name: 'Watch', trigger: 'A pressure event is forecast or possible within 72 hours (Red Flag Warning, named storm offshore, heat advisory, public-health early signal).', whatHappens: 'Cohort stewards check the mesh. Resource registry confirmed. Communication backbone tested via SMS ping. Skill registry available but not yet surfaced publicly.' },
  { level: 'L2', name: 'Standby', trigger: 'Pressure event is imminent (within 12 hours) or has begun in adjacent geography.', whatHappens: 'Cohort members notified. Skill and resource registries surfaced publicly. SMS group becomes active. Phone tree pre-positioned. HAM bridge confirmed available.' },
  { level: 'L3', name: 'Active', trigger: 'Pressure event has begun inside the cohort radius. Real households affected.', whatHappens: 'Full mesh online. Need-stating protocol active. Resource matching by light governance. Communication backbone primary path: SMS where available, HAM where SMS down, phone tree where both down. Hourly steward check-ins.' },
  { level: 'L4', name: 'Crisis', trigger: 'Pressure event exceeds cohort capacity. Multi-mesh coordination required.', whatHappens: 'Federation handoff: adjacent meshes (Manhattan Beach, Hermosa, Eagle Rock if applicable) activated. County / city institutional coordination engaged. Cohort role becomes triage and translation between institutional and household scales.' },
];

export type CohortDrill = { stage: string; duration: string; activity: string };

export const ANNUAL_DRILL: CohortDrill[] = [
  { stage: 'Pre-drill (2 weeks ahead)', duration: '2 weeks', activity: 'Cohort stewards announce drill date. Skill and resource registries refreshed. Phone tree updated. Print run for the cohort handbook (annual paper version).' },
  { stage: 'Drill day · Stage 1 · Watch', duration: '1 hour', activity: 'L0 → L1 transition simulated. SMS ping to entire cohort; response rate measured. HAM bridge confirms in.' },
  { stage: 'Drill day · Stage 2 · Standby', duration: '1 hour', activity: 'L1 → L2. Skill and resource registries surfaced publicly. Phone tree pre-positioned. One simulated need stated; matching protocol runs.' },
  { stage: 'Drill day · Stage 3 · Active', duration: '2 hours', activity: 'L2 → L3. Three simulated household needs (elderly check-in, structural inspection, water resupply). Cohort works the matching protocol in real time.' },
  { stage: 'Drill day · Stage 4 · Federation', duration: '1 hour', activity: 'L3 → L4. Cross-mesh handoff to adjacent simulated mesh (could be a sister cohort in Manhattan Beach if active, otherwise simulated by Mike). Institutional coordination simulated.' },
  { stage: 'Drill day · Stage 5 · Debrief', duration: '1 hour', activity: 'What worked. What did not. What needs to be in the cohort handbook before next year. Updated handbook posted to /mutual-aid-mesh within one week.' },
];

export const REFERENCES = [
  { id: 'palisades-eaton-2025', cite: 'CalFire. (2025). *Palisades and Eaton Fire Incident Reports*. Sacramento, CA. Includes mutual-aid network observations.' },
  { id: 'la-county-emergency', cite: 'Los Angeles County Office of Emergency Management. (Continuing). *Disaster Preparedness Resources*. lacounty.gov/emergency.' },
  { id: 'la-fire-department', cite: 'Los Angeles Fire Department. (Continuing). *Community Emergency Response Team (CERT) Program*. cert-la.com.' },
  { id: 'klinenberg-2002', cite: 'Klinenberg, E. (2002). *Heat Wave: A Social Autopsy of Disaster in Chicago*. University of Chicago Press. Documents the role of social infrastructure in disaster mortality.' },
  { id: 'pointcast-forkable', cite: 'University of El Segundo. (2026). *The Forkable Radius*. UES-WP-2026-11. https://pointcast.xyz/forkable-radius' },
  { id: 'pointcast-coordinate', cite: 'University of El Segundo. (2026). *Coordinate: Six-Shape Deployment Grid*. https://pointcast.xyz/coordinate' },
  { id: 'pointcast-fire', cite: 'University of El Segundo. (2026). *Fire — UES Track 11*. https://pointcast.xyz/fire' },
  { id: 'pointcast-geology', cite: 'University of El Segundo. (2026). *Geology — UES Track 08* (Newport-Inglewood Fault deep-dive). https://pointcast.xyz/geology' },
];

export const SURFACE_NOTES = {
  uesNote: 'This surface prototypes Shape #3 from The Forkable Radius. The mesh is currently designed but not yet operational; this page is the spec. Cohort registration opens after the first stewards complete the protocol training (forthcoming).',
  invitation: 'If you live inside the 25-mile radius and want to be a Mutual Aid Mesh steward for your block / neighborhood / cohort: email mh@pointcast.xyz. The role is approximately one hour per quarter in calm times, plus the annual drill, plus availability during activation. The role earns Custody-class give-back at /commons (4 weight per quarter).',
};
