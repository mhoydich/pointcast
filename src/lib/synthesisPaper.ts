/**
 * The Lab and the Radius: A Synthesis — UES Working Paper 2026-10.
 * The closing paper of the multi-part series. Twelve principles for the
 * 25-mile radius drawn from Menlo Park (1876–1886), Bell Labs (1925–1984),
 * Polaroid (1937–2008), and Xerox PARC (1970–).
 */

export const PAPER_META = {
  title: 'The Lab and the Radius: A Synthesis',
  shortTitle: 'Synthesis',
  authors: [
    { name: 'Michael Hoydich', dept: 'Department of Local Geography', email: 'mh@pointcast.xyz' },
    { name: 'The Marine Layer Cohort', dept: 'University of El Segundo', email: 'cohort@pointcast.xyz' },
  ],
  affiliation: 'University of El Segundo',
  publication: 'UES Working Papers in Material Culture, Vol. 1, No. 10',
  paperNumber: 'UES-WP-2026-10',
  date: '2026-05-07',
  series: { name: 'The Lab and the Radius', position: '5 of 5 · synthesis', hub: '/labs' },
  doi: '10.0000/ues.workingpaper.10',
};

export const ABSTRACT = `This paper closes *The Lab and the Radius* series. Across four prior installments we documented Edison\'s Menlo Park (UES-WP-2026-06, 25-mile radius), Bell Labs (UES-WP-2026-07, 25-mile radius), the Polaroid Lab (UES-WP-2026-08, 5-mile radius), and Xerox PARC (UES-WP-2026-09, < 1-mile radius) as four case studies in geographically-concentrated industrial research. We now extract twelve principles for local-network design under the PointCast 25-mile radius, organized by phase of practice: three principles each for Phase 0 (Map), Phase 1 (Steward), Phase 2 (Vehicle), and Phase 3 (First Parcel). Each principle cites at least one of the four cases. We close with the unified observation that the four labs share a single structural feature — concentrated invention paired with one of three transmission strategies (Edison\'s patent system, Bell\'s open publication, Polaroid\'s vertical integration; PARC alone failed to choose) — and that the University\'s 25-mile radius commitment is, comparatively, the most generous of the five geographies and therefore the most demanding of explicit transmission discipline.`;

export type PaperSection = { number: string; title: string; body: string[]; footnotes?: { mark: string; text: string }[] };

export type Principle = {
  number: number;
  phase: 'Phase 0' | 'Phase 1' | 'Phase 2' | 'Phase 3';
  phaseLabel: string;
  name: string;
  rule: string;
  cases: string[];
  uesProgram: string;
};

export const TWELVE_PRINCIPLES: Principle[] = [
  // Phase 0 — Map
  { number: 1, phase: 'Phase 0', phaseLabel: 'Map', name: 'Choose a radius before you choose a project', rule: 'The radius is the medium. Edison chose 25 miles from Manhattan because it was the smallest geography that retained network access to financiers, suppliers, and freight. Land chose 5 miles because it was the smallest geography that supported vertical integration of chemistry, optics, design, and demonstration. PARC defaulted to <1 mile and discovered that smaller is not always better. Pick the radius first; the projects that fit will reveal themselves.', cases: ['Menlo Park', 'Polaroid', 'PARC'], uesProgram: 'PointCast Commons · 25-mile participation radius held deliberately' },
  { number: 2, phase: 'Phase 0', phaseLabel: 'Map', name: 'The team is the principal instrument', rule: 'Edison\'s ~40 muckers, Polaroid\'s 50-person Cambridge team, PARC\'s ~50 principal researchers — the small-team scale is consistent across cases. Bell Labs at peak ~25,000 produced its breakthroughs through cells of 5–15 working in adjacent offices on the Long Hallway. The instrument is not the building; it is who you have on the bench at 6 AM.', cases: ['Menlo Park', 'Bell Labs', 'Polaroid', 'PARC'], uesProgram: 'Marine Layer cohort cap-12 · Adventure Networks 2.0 cohort 16' },
  { number: 3, phase: 'Phase 0', phaseLabel: 'Map', name: 'Memory architecture is not optional', rule: 'Menlo Park kept ~3,500 dual-signed notebooks across ten years. Bell Labs published in BSTJ. Polaroid maintained the Cambridge archive. PARC produced internal technical reports (and lost much of the institutional memory when the diaspora began in 1980). The University\'s artifact-per-sit and give-back-ledger practices are the modern descendants of the notebook tradition.', cases: ['Menlo Park', 'Bell Labs', 'Polaroid', 'PARC'], uesProgram: 'Marine Layer artifact log · Commons give-back ledger · all JSON mirrors at /commons.json /geology.json /marine-layer.json' },
  // Phase 1 — Steward
  { number: 4, phase: 'Phase 1', phaseLabel: 'Steward', name: 'Cadence is the generative constraint', rule: 'Edison\'s "minor every ten days, major every six months" rule produced the bulb work. Bell Labs ran 15–20-year time horizons on patient capital. Polaroid ran 4–7-year cycles per major product (the SX-70 took four years from contract to launch). PARC ran 3–6-year cycles per breakthrough. The dual-cadence structure (small ticks under big arcs) is universal across the four cases.', cases: ['Menlo Park', 'Bell Labs', 'Polaroid', 'PARC'], uesProgram: 'Marine Layer eight-week cycle · Commons First Bench 90-day · Civic Layer 8-week · Goal machine three horizons (30/90/365)' },
  { number: 5, phase: 'Phase 1', phaseLabel: 'Steward', name: 'Cross-disciplinary collision is engineerable', rule: 'Bell Labs\' 720-foot Long Hallway forced encounter as architectural fact. Polaroid\'s 100-yard primary radius forced encounter through walking distance. PARC\'s single building forced encounter through stair-climbing. The mechanism is not corporate org chart; it is physical proximity engineered for involuntary contact. The University\'s plaza-bench-Imperial-Library-Hilltop circuit is a similar collision instrument at smaller scale.', cases: ['Bell Labs', 'Polaroid', 'PARC'], uesProgram: 'Marine Layer rotating sit locations · Common Forms commission C1 (Free Pavilion at a Corner Lot) as deliberate collision architecture' },
  { number: 6, phase: 'Phase 1', phaseLabel: 'Steward', name: 'A demonstration walk converts visitors', rule: 'Polaroid\'s 12-stop 45-minute Land walk through 549 Memorial Drive converted prospective customers and journalists into Polaroid believers. PARC had no equivalent walk for its corporate parent in Stamford; the December 1979 Steve Jobs visit demonstrated that the format works on visitors who are not the corporate parent. Bell Labs had open publication as its asynchronous walk-equivalent. The University\'s First Sit (75 minutes, five stops) is a deliberate down-scaling of Land\'s walk.', cases: ['Polaroid', 'PARC'], uesProgram: 'First Sit 75-min five-stop format · Marine Layer eight-week recruitment cycle · Adventure Networks 2.0 kickoff convening' },
  // Phase 2 — Vehicle
  { number: 7, phase: 'Phase 2', phaseLabel: 'Vehicle', name: 'Choose your transmission strategy explicitly', rule: 'The four cases used three transmission strategies: Edison patented and licensed (~1,093 personal patents); Bell Labs published openly under regulated-monopoly cover; Polaroid integrated vertically and shipped under one corporate roof. PARC chose none of the three explicitly and the inventions migrated to Apple, 3Com, Adobe, Microsoft. The University\'s open-publication policy (JSON mirrors, CC0 templates, agent-readable surfaces) is the Bell Labs strategy adapted to the AI-native era.', cases: ['Menlo Park', 'Bell Labs', 'Polaroid', 'PARC'], uesProgram: 'JSON mirrors at every endpoint · Forkable Radius L0–L4 federation protocol · /forkable-radius integration thesis' },
  { number: 8, phase: 'Phase 2', phaseLabel: 'Vehicle', name: 'Patient capital exceeds anxious capital', rule: 'Bell Labs\' 15–20-year time horizon under AT&T\'s regulated rate base produced compounding work the quarterly-returns market cannot. Polaroid\'s founder-owned structure permitted Land to spend approximately half of his working hours on personal research for forty years. The University\'s funding source is cohort commitment, not monopoly rent — the principle is recoverable through a different funding architecture.', cases: ['Bell Labs', 'Polaroid'], uesProgram: 'Commons CLT shell entity (UES-WP-2026-02 Phase 2 trigger) · cohort time-horizon discipline · Marine Layer eight-week recurrence' },
  { number: 9, phase: 'Phase 2', phaseLabel: 'Vehicle', name: 'Distance kills transmission', rule: 'PARC\'s 3,000-mile separation from Xerox HQ in Stamford was structural to the transmission failure. Polaroid\'s 5-mile radius held the corporate authority next to the inventive cohort and the result was forty-five years of aesthetic coherence. The principle is precise: the inventive cohort and the corporate-authority-to-ship must share a radius. The University holds 25 miles for both. The Commons CLT shell entity, when filed, will sit inside the same radius as the Marine Layer cohort.', cases: ['Polaroid', 'PARC'], uesProgram: 'Forkable Radius federation rule · Commons CLT co-located with cohort · /civic-layer cross-municipal coordination protocols' },
  // Phase 3 — First Parcel
  { number: 10, phase: 'Phase 3', phaseLabel: 'First Parcel', name: 'Every lab needs a Land', rule: 'Polaroid had Edwin Land — founder, principal scientist, demonstration-walker, and corporate-decision-maker, all in one person, all in Cambridge. PARC had Pake (research administrator), Taylor (lab director), and Kay (visionary) — none of them the corporate-decision-maker. The structural absence of an internal Land at PARC was the root cause of the transmission failure. The University\'s rotating stewardship model (Sitter → Bell → Place → Layer) is structured to produce internal Lands rather than to import them.', cases: ['Polaroid', 'PARC'], uesProgram: 'Marine Layer rotating stewardship · Adventure Networks 2.0 commissioner role · Common Forms architectural commissioning' },
  { number: 11, phase: 'Phase 3', phaseLabel: 'First Parcel', name: 'Build the smallest useful unit first', rule: 'Edison built one lab building before he built six. Polaroid started in a single Cambridge garage. PARC started with a single floor of Building 1. Every lab in the series began at the smallest scale that produced a real artifact, then scaled. The University\'s First Bench at Hilltop ($1,800) is the smallest useful unit; it precedes the Common Forms Pavilion (C1, $400K).', cases: ['Menlo Park', 'Polaroid', 'PARC'], uesProgram: 'Common Forms commission ladder A1 → C2 · First Bench pilot · Sponsor a Bench surface · The Squeeze pickleball cooperative as proof of voluntary-association proto' },
  { number: 12, phase: 'Phase 3', phaseLabel: 'First Parcel', name: 'Open hours are the test', rule: 'A parcel acquired by the cohort and never opened to the public is an extracted asset. The Commons acquisition thesis Phase 4 ("Open Hours") makes this rule explicit: no new acquisitions until the first parcel has documented public open hours. Polaroid\'s Brattle Street demonstration store kept open hours for forty-five years. Bell Labs\' open-publication policy was a kind of open hours at scale. The Long Hallway was open hours for cross-disciplinary collision. The University inherits the Polaroid model: the test of the parcel is whether it is open.', cases: ['Bell Labs', 'Polaroid'], uesProgram: 'Commons Phase 4 (Open Hours) · Common Forms C2 (Main Street Civic Room) · all PointCast surfaces as agent-readable open hours' },
];

export const SECTIONS: PaperSection[] = [
  {
    number: '1',
    title: 'Introduction',
    body: [
      'Across the four prior installments of *The Lab and the Radius*, we documented industrial research labs at four geographic scales: 25 miles (Edison\'s Menlo Park, 1876–1886), 25 miles again (Bell Labs Murray Hill, 1925–1984), 5 miles (the Polaroid Lab in Cambridge, 1937–2008), and less than one mile (Xerox PARC at 3333 Coyote Hill Road, 1970–). The four cases produced, between them, the phonograph, the practical incandescent bulb, the transistor, information theory, the laser, the cosmic microwave background discovery, Unix, the C programming language, the SX-70 instant camera, polarizing film, the Alto personal computer, the graphical user interface, Ethernet, the laser printer, the Bravo WYSIWYG word processor, and PostScript.[1]',
      'This paper extracts twelve principles for local-network design under the University of El Segundo\'s 25-mile radius, organized by Commons Acquisition Thesis phase: three principles each for Phase 0 (Map), Phase 1 (Steward), Phase 2 (Vehicle), and Phase 3 (First Parcel). Each principle cites at least one of the four lab cases as evidence; each principle names at least one specific UES program where the principle is currently being practiced or scoped.',
      'We close with a unifying observation about transmission strategy and an explicit comparison of the University\'s 25-mile commitment to the four historical cases.',
    ],
    footnotes: [
      { mark: '1', text: 'See UES-WP-2026-06 (Menlo Park), UES-WP-2026-07 (Bell Labs), UES-WP-2026-08 (Polaroid), and UES-WP-2026-09 (PARC) for the full case-by-case treatment.' },
    ],
  },
  {
    number: '2',
    title: 'Phase 0 — Map · The first three principles',
    body: [
      'Phase 0 is mapping. The Commons acquisition thesis names this phase as the work that precedes any acquisition: the public registry of existing commons, the give-back ledger, the absence of fundraising. Three principles govern this phase, drawn from the four lab cases.',
      '<strong>Principle 01 — Choose a radius before you choose a project.</strong> The radius is the medium of the work, not its constraint. Edison chose 25 miles from Manhattan because it was the smallest geography that retained network access to financiers, suppliers, and freight while permitting round-the-clock operations. Land chose 5 miles in Cambridge because it was the smallest geography that supported vertical integration of chemistry, optics, design, and demonstration. PARC defaulted to less than one mile from Stanford and discovered that smaller is not always better — the radius that produces invention may not produce transmission. The University\'s commitment to 25 miles is, in this comparative frame, the most generous of the five geographies and therefore the most demanding of explicit transmission discipline.',
      '<strong>Principle 02 — The team is the principal instrument.</strong> Edison\'s ~40 muckers, Polaroid\'s 50-person Cambridge team, and PARC\'s ~50 principal researchers are consistent in scale. Bell Labs at its peak of ~25,000 produced its breakthroughs through cells of 5–15 working in adjacent offices along the Long Hallway. The instrument is not the building; it is who is on the bench at 6 AM. The University\'s Marine Layer cohort cap of 12 and the Adventure Networks 2.0 cohort of 16 are within the historical band.',
      '<strong>Principle 03 — Memory architecture is not optional.</strong> Menlo Park kept approximately 3,500 dual-signed research notebooks across ten years. Bell Labs published in the Bell System Technical Journal. Polaroid maintained the Cambridge archive. PARC produced internal technical reports — and lost much of the institutional memory when the diaspora began in 1980 because the memory architecture was internal-only. The University\'s artifact-per-sit and give-back-ledger practices are the modern descendants of the notebook tradition; the JSON mirrors at every endpoint are the open-publication adaptation.',
    ],
  },
  {
    number: '3',
    title: 'Phase 1 — Steward · Three more principles',
    body: [
      'Phase 1 is stewardship. The cohort is named, the practice is regular, the artifacts accumulate. Three principles drawn from the cases.',
      '<strong>Principle 04 — Cadence is the generative constraint.</strong> Edison\'s "minor every ten days, major every six months" rule produced the bulb work. Bell Labs ran 15–20-year time horizons on patient capital. Polaroid ran 4–7-year cycles per major product (the SX-70 took four years from contract to launch). PARC ran 3–6-year cycles per breakthrough (the Alto took approximately three from concept to first boot). The dual-cadence structure — small ticks under big arcs — is universal across the four cases. The University\'s Marine Layer eight-week cycle, Commons First Bench 90-day pilot, Civic Layer eight-week literacy sequence, and Goal machine three-horizon scaffold are all instances of the same pattern.',
      '<strong>Principle 05 — Cross-disciplinary collision is engineerable.</strong> Bell Labs\' 720-foot Long Hallway forced encounter as architectural fact. Polaroid\'s 100-yard primary radius forced encounter through walking distance. PARC\'s single building forced encounter through stair-climbing. The mechanism is not corporate organization chart; it is physical proximity engineered for involuntary contact. The University\'s plaza-bench-Imperial-Library-Hilltop circuit is a similar collision instrument at smaller scale.',
      '<strong>Principle 06 — A demonstration walk converts visitors.</strong> Polaroid\'s 12-stop 45-minute Land walk through 549 Memorial Drive converted prospective customers and journalists into Polaroid believers. PARC had no equivalent walk for its corporate parent in Stamford; the December 1979 Steve Jobs visit demonstrated that the format works on visitors who are not the corporate parent (and the future walked out the door with him). Bell Labs had open publication as its asynchronous walk-equivalent: any researcher in the world could read the BSTJ. The University\'s First Sit (75 minutes, five stops, predawn at Plaza El Segundo) is a deliberate down-scaling of Land\'s walk.',
    ],
  },
  {
    number: '4',
    title: 'Phase 2 — Vehicle · Three more principles',
    body: [
      'Phase 2 is the legal-vehicle phase. The cohort opens a community land trust shell entity, accepts its first easement gift, formalizes governance. Three principles.',
      '<strong>Principle 07 — Choose your transmission strategy explicitly.</strong> The four cases used three transmission strategies. Edison patented and licensed: he held approximately 1,093 personal U.S. patents and licensed them through clear contracts to General Electric and others. Bell Labs published openly under regulated-monopoly cover: the 1956 AT&T Consent Decree formalized free transistor licensing, but the open-publication culture predated and outlasted the decree. Polaroid integrated vertically and shipped under one corporate roof: the SX-70 went from chemistry to retail demonstration without leaving Cambridge. PARC chose none of the three explicitly — and the inventions migrated to Apple, 3Com, Adobe, and Microsoft. The University\'s open-publication policy (JSON mirrors, CC0 templates, agent-readable surfaces) is the Bell Labs strategy adapted to the AI-native era.',
      '<strong>Principle 08 — Patient capital exceeds anxious capital.</strong> Bell Labs\' 15–20-year time horizon under AT&T\'s regulated rate base produced compounding work that the quarterly-returns market structurally cannot. Polaroid\'s founder-owned structure permitted Land to spend approximately half of his working hours on personal research for forty years. The University\'s funding source is cohort commitment, not monopoly rent — the principle is recoverable through a different funding architecture (give-back ledger, CLT shell entity, treasury-backed cohort programs).',
      '<strong>Principle 09 — Distance kills transmission.</strong> PARC\'s 3,000-mile separation from Xerox HQ in Stamford was structural to the transmission failure. Polaroid\'s 5-mile radius held the corporate authority next to the inventive cohort and produced forty-five years of aesthetic coherence. The principle is precise: the inventive cohort and the corporate-authority-to-ship must share a radius. The University holds 25 miles for both. The Commons CLT shell entity, when filed, will sit inside the same radius as the Marine Layer cohort.',
    ],
  },
  {
    number: '5',
    title: 'Phase 3 — First Parcel · The closing three principles',
    body: [
      'Phase 3 is the first acquisition. The cohort is mature, the vehicle is filed, the right parcel becomes available. Three principles for the work.',
      '<strong>Principle 10 — Every lab needs a Land.</strong> Polaroid had Edwin Land — founder, principal scientist, demonstration-walker, and corporate-decision-maker, all in one person, all in Cambridge. PARC had Pake (research administrator), Taylor (lab director), and Kay (visionary) — three first-rate humans, none of them the corporate-decision-maker. The structural absence of an internal Land at PARC was the root cause of the transmission failure. The University\'s rotating stewardship model (Sitter → Bell → Place → Layer) is structured to produce internal Lands rather than to import them.',
      '<strong>Principle 11 — Build the smallest useful unit first.</strong> Edison built one lab building before he built six. Polaroid started in a single Cambridge garage. PARC started with a single floor of Building 1 at 3333 Coyote Hill Road. Every lab in the series began at the smallest scale that produced a real artifact, then scaled. The University\'s First Bench at Hilltop ($1,800) is the smallest useful unit; it precedes the Common Forms Pavilion (commission C1, $400K) by years and possibly by phases.',
      '<strong>Principle 12 — Open hours are the test.</strong> A parcel acquired by the cohort and never opened to the public is an extracted asset. The Commons acquisition thesis Phase 4 makes this rule explicit: no new acquisitions until the first parcel has documented public open hours. Polaroid\'s Brattle Street demonstration store kept open hours for forty-five years. Bell Labs\' open-publication policy was a kind of open hours at scale. The Long Hallway was open hours for cross-disciplinary collision. The University inherits the Polaroid model: the test of the parcel is whether it is open.',
    ],
  },
  {
    number: '6',
    title: 'The Unifying Observation',
    body: [
      'The four cases share a single structural feature that is more important than any of the principles individually: <em>concentrated invention paired with an explicit transmission strategy</em>. Edison patented. Bell Labs published. Polaroid integrated. PARC failed to choose, and lost the inventions to companies that did.',
      'The University of El Segundo\'s 25-mile commitment is, comparatively, the most generous of the five geographies (the four cases plus UES). This generosity is double-edged. It permits a wider range of partners, suppliers, and federation neighbors to be inside the radius — which Menlo Park could afford because the financiers were in lower Manhattan and PARC could not afford because the financiers were in Stamford. It also makes transmission discipline more demanding, because the inventive cohort and the corporate-authority-to-ship must remain genuinely co-located across a larger geographic area than at any of the four historical cases.',
      'The University\'s answer is a particular configuration: open publication as the default transmission strategy (per Bell Labs), plus vertical integration of the institutional shell (per Polaroid — the CLT and the cohort co-located), plus the Polaroid-style demonstration walk adapted to a 75-minute First Sit at a public plaza, plus the Edison-style memory architecture in the form of artifact-per-sit and the give-back ledger. We are taking a piece from each of the four cases and assembling them inside the 25-mile radius.',
      'Whether this configuration produces, across a forty-five-year arc, the kind of compounding work that Polaroid produced — or the kind of asymmetrically-rewarded invention that PARC produced without transmission — is the experiment we are running. The four cases are the precedent. The radius is the medium. The cohort is the instrument. The bench is the smallest useful unit. The walk is the recruitment. The notebook is the receipt. The CLT is the vehicle. The open hours are the test.',
    ],
  },
  {
    number: '7',
    title: 'Conclusion',
    body: [
      'This concludes *The Lab and the Radius*. Five papers across four months: Menlo Park, Bell Labs, Polaroid, Xerox PARC, and this synthesis. Twelve principles, organized by phase. Each principle a piece of inheritance from the four cases; each principle currently in practice or in scope at the University.',
      'The series is itself a Polaroid demonstration walk. Five stops. Each stop a paper. The visitor (the reader of any paper in the series) can walk the path actually or imaginatively. The walk takes approximately four hours of reading at a normal pace. We have tried to make it photographable in any weather including the marine layer.',
      'Anyone of any cohort can stand at Plaza El Segundo at 6:00 AM on a Saturday and see the marine layer roll in. The bench is the bench. The notebook is the notebook. The cadence is the cadence. The radius is the radius. <em>The work begins where you are standing.</em>',
    ],
  },
];

export type Reference = { id: string; cite: string };

export const REFERENCES: Reference[] = [
  { id: 'ues-menlo-park', cite: 'University of El Segundo. (2026). *A Minor Invention Every Ten Days: A Material History of Edison\'s Menlo Park*. UES-WP-2026-06. https://pointcast.xyz/menlo-park' },
  { id: 'ues-bell-labs', cite: 'University of El Segundo. (2026). *The Long Hallway: A Material History of Bell Labs*. UES-WP-2026-07. https://pointcast.xyz/bell-labs' },
  { id: 'ues-polaroid', cite: 'University of El Segundo. (2026). *Land\'s Vertical: A Material History of the Polaroid Lab*. UES-WP-2026-08. https://pointcast.xyz/polaroid-lab' },
  { id: 'ues-parc', cite: 'University of El Segundo. (2026). *The Cathedral They Did Not Ship From: A Material History of Xerox PARC*. UES-WP-2026-09. https://pointcast.xyz/parc' },
  { id: 'ues-labs-hub', cite: 'University of El Segundo. (2026). *The Lab and the Radius* [series hub]. https://pointcast.xyz/labs' },
  { id: 'ues-commons', cite: 'University of El Segundo. (2026). *PointCast Commons: Acquisition Thesis*. UES-WP-2026-02. https://pointcast.xyz/commons' },
  { id: 'ues-marine-layer', cite: 'University of El Segundo. (2026). *Marine Layer: A Place-Based Meditative Program*. UES-WP-2026-01. https://pointcast.xyz/marine-layer' },
  { id: 'ues-forkable', cite: 'University of El Segundo. (2026). *The Forkable Radius: Parallel Civic Infrastructure for the 88-City Federation Problem*. UES-WP-2026-11. https://pointcast.xyz/forkable-radius' },
  { id: 'ues-an2', cite: 'University of El Segundo. (2026). *Adventure Networks 2.0: Season 1 Operational Spec*. UES-WP-2026-12. https://pointcast.xyz/adventure-networks-2' },
  { id: 'ues-common-forms', cite: 'University of El Segundo. (2026). *Common Forms: A Civic Architecture Plan for the 25-Mile Radius*. UES-WP-2026-11. https://pointcast.xyz/common-forms' },
];

export const PAPER_NOTES = {
  uesNote: 'UES Working Papers are non-peer-reviewed publications of the University of El Segundo. Comments to mh@pointcast.xyz.',
  acknowledgments: 'This synthesis paper depends on the four prior case studies in the series. The authors thank the historians whose institutional histories made this work possible: Israel (1998) and Carlat (2004) on Menlo Park; Gertner (2012) on Bell Labs; McElheny (1998), Wensberg (1987), and Bonanos (2012) on Polaroid; Hiltzik (1999) and Smith & Alexander (1988) on PARC. The Marine Layer cohort provided the predawn discussion at Plaza El Segundo that produced the unifying observation in Section 6.',
  closingNote: 'The series is itself a Polaroid demonstration walk. Five stops, approximately four hours at a normal reading pace. Photographable in any weather including the marine layer. The work begins where you are standing.',
};
