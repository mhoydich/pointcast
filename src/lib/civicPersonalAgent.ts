/**
 * Civic Personal Agent — UES Shape #1 prototype.
 * One AI assistant per resident handling the bureaucratic stack.
 * Personal-data-vault architecture; civic-API adapters; cohort review.
 */

export const SURFACE_META = {
  title: 'Civic Personal Agent',
  subtitle: 'UES Shape #1 · One AI assistant per resident, handling the bureaucratic stack',
  thesis: 'A typical Los Angeles County household consumes hundreds of hours per year on bureaucratic interactions — permits, property tax, school-district forms, HOA notices, jury duty, DMV, parking citations, library renewals, water-bill anomalies, election ballots. Each interaction is individually trivial; collectively they are a tax on civic participation that disproportionately falls on the time-poor and the non-English-dominant. The Civic Personal Agent is the spec for one AI assistant per resident, scoped to handle the entire bureaucratic stack on the resident\'s behalf — not as a city-owned service that surveils, but as a personal scaffold that lives on the resident\'s device or in a personal-data vault. The resident retains the principal-agent relationship; the city stays in its lane.',
  authors: [
    { name: 'Michael Hoydich', dept: 'Department of Local Geography', email: 'mh@pointcast.xyz' },
    { name: 'The Marine Layer Cohort', dept: 'University of El Segundo', email: 'cohort@pointcast.xyz' },
  ],
  affiliation: 'University of El Segundo',
  paperNumber: 'UES-Shape-01',
  date: '2026-05-07',
  parentPaper: 'UES-WP-2026-11 The Forkable Radius',
};

export const PRINCIPLES = [
  'The resident is the principal. The agent acts on the resident\'s behalf, not the city\'s. Cities and the agent should not collude; they should interoperate.',
  'Personal data stays personal. The vault lives on the resident\'s device or in a resident-controlled cloud. The city sees only what the resident chooses to send.',
  'Civic APIs are public infrastructure. The work is to wrap existing public services (permits, DMV, schools, HOA notices) in adapters so the agent can read and write on behalf of the resident. The adapters are the unbuilt work; the underlying data is already public.',
  'Receipts go on the public ledger. When the agent files something on the resident\'s behalf, the action is logged to /commons as a Hours give-back (the resident did the underlying work; the agent saved them the time). Receipts over promises.',
  'Agents collaborate with cohort members, not against. The agent reads the cohort handbook, observes the give-back ledger, respects the Marine Layer no-headphones rule. The agent is part of the cohort, not a tool of one resident against another.',
  'Bureaucratic interactions translate. The agent uses the Civic Translation layer to read inbound notices in the resident\'s preferred language and to file outbound forms in English where required. The translation layer is the dependency.',
];

export type BureaucraticCategory = {
  number: number;
  category: string;
  examples: string[];
  hoursPerYear: string;
  agentTask: string;
  jurisdiction: string;
};

export const TWELVE_CATEGORIES: BureaucraticCategory[] = [
  { number: 1, category: 'Property tax', examples: ['Annual property-tax payment', 'Supplemental tax bills after sale or improvement', 'Homeowner\'s exemption', 'Senior / disabled exemption'], hoursPerYear: '~6 hr', agentTask: 'Track payment due dates. Pre-file exemptions. Read assessment notices. Flag anomalies (assessment increases >10%).', jurisdiction: 'LA County Assessor + Treasurer-Tax Collector' },
  { number: 2, category: 'Permits & inspections', examples: ['Building permits for ADUs / remodels', 'Tree-removal permits', 'Block-party permits', 'Special-event permits', 'Encroachment permits for sidewalk dining'], hoursPerYear: '~12 hr (when active)', agentTask: 'Identify required permits per project type. Pre-fill applications. Track inspection schedules. Coordinate with neighbors on shared permits (block parties).', jurisdiction: 'City of El Segundo + LA County Building & Safety' },
  { number: 3, category: 'School-district forms', examples: ['Annual enrollment / re-enrollment', 'Field-trip permission slips', 'Health screenings', 'Free/reduced-lunch eligibility', 'IEP and 504 plans', 'After-school enrollment'], hoursPerYear: '~20 hr per child', agentTask: 'Pre-fill recurring forms with stable household data. Track deadlines. Translate notices for non-English-dominant parents. Maintain household-side IEP records (the school\'s side is theirs).', jurisdiction: 'El Segundo Unified School District / LAUSD / charter networks' },
  { number: 4, category: 'HOA & neighborhood council', examples: ['HOA dues', 'HOA architectural-review submissions', 'Neighborhood-council ballot voting', 'Homeowner-association meeting minutes review'], hoursPerYear: '~8 hr', agentTask: 'Read meeting minutes; flag items relevant to resident (street parking, tree work, assessment changes). Prepare comment drafts. Track HOA-vs-city jurisdictional questions.', jurisdiction: 'Local HOA + LA Neighborhood Council system' },
  { number: 5, category: 'DMV', examples: ['Driver\'s license renewal', 'Vehicle registration', 'Real ID', 'Parking-disability placards', 'Address changes'], hoursPerYear: '~4 hr', agentTask: 'Track renewal deadlines. Pre-fill forms. Identify whether mail / online / in-person is required for the resident\'s situation. Schedule appointments.', jurisdiction: 'California DMV' },
  { number: 6, category: 'Parking citations & permits', examples: ['Citation contests', 'Resident parking permits', 'Beach parking', 'Street-sweeping schedule'], hoursPerYear: '~3 hr', agentTask: 'Read citations. Identify contestable citations (signage missing, time-stamp incorrect, location error). Draft contest letters. Track resident-permit renewal.', jurisdiction: 'City of El Segundo + LA Department of Transportation' },
  { number: 7, category: 'Jury duty', examples: ['Summons response', 'Postponement requests', 'Hardship requests', 'Day-of check-in'], hoursPerYear: '~1 hr (annual basis; the actual jury service hours are uncompensated time)', agentTask: 'Read summons. Track required response date. File postponement / hardship request when warranted. Confirm check-in protocol the morning of.', jurisdiction: 'LA County Superior Court' },
  { number: 8, category: 'Library, parks, recreation', examples: ['Library account renewals', 'Hold-pickup notices', 'Rec-program registration', 'Sports-league registration', 'Park-permit reservations'], hoursPerYear: '~5 hr', agentTask: 'Maintain household library accounts. Track holds and due dates. Pre-fill rec-program registrations during the open-enrollment window. Coordinate with Court Craft / Honey League / Marine Layer cohort schedules.', jurisdiction: 'El Segundo Public Library + Recreation Department + LA County Library' },
  { number: 9, category: 'Utilities & service', examples: ['DWP / SCE bill anomalies', 'Water-conservation rebates', 'Gas-line maintenance notices', 'Internet outage credits', 'Trash-collection special pickups'], hoursPerYear: '~6 hr', agentTask: 'Track billing anomalies (>15% month-over-month change). File rebate applications (turf replacement is real money). Coordinate special pickups.', jurisdiction: 'LADWP + SCE + SoCalGas + private utilities' },
  { number: 10, category: 'Voting & elections', examples: ['Voter registration', 'Mail-in ballot tracking', 'Ballot-measure summaries', 'Local candidate research', 'Polling-place identification'], hoursPerYear: '~8 hr (election years)', agentTask: 'Track election dates. Read ballot measures and translate (via /civic-translation). Surface candidate forums and platforms. Confirm ballot delivery and return.', jurisdiction: 'LA County Registrar-Recorder/County Clerk + California Secretary of State' },
  { number: 11, category: 'Health & insurance', examples: ['Annual benefits enrollment', 'EOB review for billing errors', 'Prior-authorization tracking', 'IEP (medical-side) coordination', 'Vaccination records', 'Direct-primary-care subscriptions'], hoursPerYear: '~12 hr', agentTask: 'Read EOBs and flag billing anomalies. Track prior-authorization windows. Maintain household vaccination records. Coordinate with cohort\'s health practices (when the cohort builds the neighborhood-health-cooperative shape).', jurisdiction: 'Insurance carriers + Covered California + private DPC' },
  { number: 12, category: 'Estate, trust, will', examples: ['Will updates after major life events', 'Trust funding tracking', 'Beneficiary designation reviews', 'Power-of-attorney documents', 'Advance directive'], hoursPerYear: '~3 hr (steady-state; major events add ~10 hr)', agentTask: 'Track which household documents exist and where. Notify on major life events (marriage, birth, death, home purchase). Coordinate with attorney for the human-only steps; handle the form-tracking.', jurisdiction: 'California probate / trust law + private attorney' },
];

export type ArchitectureLayer = { name: string; what: string; tech: string; uesProto: string };

export const FOUR_LAYERS: ArchitectureLayer[] = [
  { name: 'L1 — Personal Data Vault', what: 'The resident\'s data — household members, addresses, vehicles, properties, schools, account credentials, document scans. Encrypted at rest. Lives on the resident\'s device or in a resident-controlled cloud (e.g., iCloud private, Proton Drive, self-hosted Nextcloud). Never on a city server.', tech: 'Local SQLite + encrypted file store. Optional encrypted sync via the resident\'s chosen cloud.', uesProto: 'Goal Machine localStorage pattern (/goal); Commons give-back form localStorage pattern (/commons). Both prototype the data-stays-on-device principle.' },
  { name: 'L2 — Civic API Adapters', what: 'Per-jurisdiction wrappers around existing public services. Each adapter exposes a uniform interface (read-notices, file-form, track-status, schedule-appointment) regardless of whether the underlying service is a 21st-century API, a 1996-era web form, a fax line, or a paper-only process.', tech: 'TypeScript adapters per agency. Open source (CC0 / MIT). Cohort-maintained. The adapters are the principal unbuilt work.', uesProto: 'JSON mirrors at every UES surface (/commons.json, /geology.json, etc.) prototype the uniform-interface pattern. Adapters apply the same logic to government services.' },
  { name: 'L3 — Agent Reasoning', what: 'The AI layer that reads inbound notices, drafts outbound responses, schedules actions, and asks the resident for confirmation on actions above a threshold. Uses the personal-data-vault as context; uses the civic-API-adapters as tools.', tech: 'Local-first model where capable (small models on-device for routine triage); cohort-shared model for complex drafting; resident-controlled API key for cloud models when bandwidth requires.', uesProto: 'Goal Machine\'s daily-action engine and Marine Layer\'s artifact-per-sit pattern prototype the per-resident-cohort agent reasoning style.' },
  { name: 'L4 — Interface', what: 'Where the resident interacts with their agent. Voice and text both supported. Integrates with the resident\'s existing calendar, email, SMS. Does not require a new app to be downloaded if the resident does not want one.', tech: 'iMessage / SMS / WhatsApp / Email integration as primary surfaces. Optional web dashboard at /my-civic-agent (resident-only authenticated route). Voice via Apple Shortcuts / Siri / iOS automation.', uesProto: 'PointCast\'s general pattern of multi-surface interaction (web + JSON + agent-readable manifests) is the model.' },
];

export type PrivacyEthic = { name: string; rule: string };

export const PRIVACY_ETHICS: PrivacyEthic[] = [
  { name: 'Data minimization', rule: 'The agent stores only the minimum needed for its current tasks. Vehicle registration data is purged 30 days after the renewal completes; only the next renewal date is retained.' },
  { name: 'Resident consent on every disclosure', rule: 'Before the agent shares any data with a third party (city, school, HOA, insurance), the resident explicitly approves the disclosure. The default is do-not-share.' },
  { name: 'Audit log on every action', rule: 'Every action the agent takes — every form filed, every email sent, every appointment scheduled — is logged in a resident-readable audit. The resident can review and revoke at any time.' },
  { name: 'No surveillance back to the city', rule: 'The agent does not report the resident\'s aggregate data back to the city, the cohort, or any other party. The agent is the resident\'s tool, not theirs.' },
  { name: 'Cohort context is opt-in', rule: 'The resident can opt to share certain calendar context with the cohort (e.g., when they will be at the Marine Layer Plaza Dawn Sit). This is opt-in, scoped, and revocable. The default is do-not-share-with-cohort.' },
  { name: 'Right to delete', rule: 'The resident can delete the entire vault at any time. The agent ceases to function; no data persists. Deletion is the test that proves the data was always the resident\'s.' },
];

export type AdapterStatus = { jurisdiction: string; agency: string; status: 'shipping' | 'building' | 'designed' | 'speculative'; notes: string };

export const ADAPTER_REGISTRY: AdapterStatus[] = [
  { jurisdiction: 'El Segundo', agency: 'City of El Segundo · permits, parks, recreation', status: 'designed', notes: 'Manageable scope; small city; some online forms. First-fork target. Cohort builds first.' },
  { jurisdiction: 'LA County', agency: 'LA County Assessor · property tax', status: 'designed', notes: 'Public payment portal exists. Adapter wraps the portal; reads bills via mail-scan or email-forwarding.' },
  { jurisdiction: 'California', agency: 'California DMV', status: 'designed', notes: 'Online renewal exists; in-person required for some operations. Adapter automates online; flags in-person.' },
  { jurisdiction: 'LA County', agency: 'LA County Superior Court · jury duty', status: 'designed', notes: 'Online summons-response portal. Adapter reads summons (paper scan), files response, tracks postponements.' },
  { jurisdiction: 'El Segundo', agency: 'El Segundo Unified School District', status: 'speculative', notes: 'PowerSchool / similar SIS integration. Adapter requires per-district credential storage.' },
  { jurisdiction: 'Multiple', agency: 'LADWP / SCE / SoCalGas (utilities)', status: 'designed', notes: 'Existing online portals plus paper bills. Adapter reads bills, flags anomalies, files rebates.' },
  { jurisdiction: 'LA County', agency: 'LA County Registrar-Recorder · voter registration', status: 'designed', notes: 'Vote.org and CA SOS provide most of the data. Adapter wraps existing services.' },
  { jurisdiction: 'Local', agency: 'HOAs (per-association)', status: 'speculative', notes: 'Fragmented; thousands of HOAs in LA County, each with a different management company. Per-HOA adapter; cohort-maintained.' },
  { jurisdiction: 'LA County', agency: 'LA Public Library system', status: 'building', notes: 'OverDrive / Libby integration exists. Adapter consolidates household library accounts.' },
];

export type Practice = { name: string; cadence: string; detail: string };

export const PRACTICES: Practice[] = [
  { name: 'Weekly inbox triage', cadence: 'weekly, ~10 min', detail: 'The agent processes the resident\'s civic-related inbound items (mail scans, emails, SMS notices) and surfaces the items requiring resident decision. Most items are auto-handled or auto-archived.' },
  { name: 'Monthly audit review', cadence: 'monthly, ~15 min', detail: 'The resident reviews the audit log of agent actions for the prior month. Confirms accuracy. Flags any unexpected entries. The audit is the cohort\'s anti-surveillance discipline applied to one\'s own life.' },
  { name: 'Quarterly adapter sync', cadence: 'quarterly, ~30 min', detail: 'The resident updates the agent\'s adapter set (new agencies, retired ones). The cohort maintains a shared adapter registry; the resident pulls cohort updates and confirms.' },
  { name: 'Annual vault review', cadence: 'annual, ~1 hour', detail: 'Once per year, the resident reviews the entire personal-data vault. Purges unneeded data. Confirms credentials are current. Re-confirms the consent posture for each adapter.' },
];

export const REFERENCES = [
  { id: 'pointcast-forkable', cite: 'University of El Segundo. (2026). *The Forkable Radius*. UES-WP-2026-11. https://pointcast.xyz/forkable-radius' },
  { id: 'pointcast-coordinate', cite: 'University of El Segundo. (2026). *Coordinate*. https://pointcast.xyz/coordinate' },
  { id: 'pointcast-civic-translation', cite: 'University of El Segundo. (2026). *Civic Translation*. UES-Shape-06. https://pointcast.xyz/civic-translation' },
  { id: 'pointcast-mutual-aid', cite: 'University of El Segundo. (2026). *Mutual Aid Mesh*. UES-Shape-03. https://pointcast.xyz/mutual-aid-mesh' },
  { id: 'pointcast-goal', cite: 'University of El Segundo. (2026). *ONE GOAL machine*. https://pointcast.xyz/goal' },
  { id: 'pointcast-commons', cite: 'University of El Segundo. (2026). *PointCast Commons*. UES-WP-2026-02. https://pointcast.xyz/commons' },
  { id: 'solid-project', cite: 'Berners-Lee, T. (2018–continuing). *Solid: Decentralized Data Project*. solidproject.org. The personal-data-vault concept is consistent with the Solid spec.' },
  { id: 'eu-gdpr', cite: 'European Union. (2018). *General Data Protection Regulation (GDPR)*. The right-to-delete principle in this surface is GDPR-equivalent.' },
];

export const SURFACE_NOTES = {
  uesNote: 'This surface prototypes Shape #1 from The Forkable Radius. The agent itself is currently designed but not yet built; this page is the spec. With Civic Translation (Shape #6) and Mutual Aid Mesh (Shape #3) shipped this week, El Segundo\'s six-shape deployment is now five-shipping/building plus this one. Building begins on first cohort steward commitment.',
  invitation: 'If you live inside the 25-mile radius and want to be a cohort steward for the first Civic Personal Agent build — particularly if you have engineering chops, civic-tech experience, or experience with personal-data-vault projects (Solid, Inrupt, etc.) — email mh@pointcast.xyz. The role is approximately 4 hours per week for the first 90 days. Earns Custody-class give-back at /commons.',
};
