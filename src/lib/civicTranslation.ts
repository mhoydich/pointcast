/**
 * Civic Translation — UES Shape #6 prototype.
 *
 * Multilingual default for civic surfaces inside the 25-mile radius.
 * The pattern: every UES surface exposes a translation toggle in the
 * JSON mirror layer; AI translation runs on demand; primary cohort
 * languages are pre-cached. Federation across neighborhoods is via
 * shared schemas, so the pattern composes.
 */

export const SURFACE_META = {
  title: 'Civic Translation',
  subtitle: 'UES Shape #6 · Multilingual default for civic surfaces',
  thesis: 'Los Angeles County speaks 200+ languages. Civic infrastructure defaults to English. School communications, HOA notices, ballot measures, permit interfaces, emergency alerts — all systematically fail non-English-dominant residents. AI translation is now nearly free and nearly perfect; no neighborhood OS has wired it as a default. This surface is the prototype: a multilingual JSON-mirror toggle, twelve primary cohort languages pre-cached, an explicit position on translation ethics, and a small set of practices that bring the multilingual default into the existing UES surfaces (Commons, Marine Layer, Civic Layer, Geology, Common Forms).',
  authors: [
    { name: 'Michael Hoydich', dept: 'Department of Local Geography', email: 'mh@pointcast.xyz' },
    { name: 'The Marine Layer Cohort', dept: 'University of El Segundo', email: 'cohort@pointcast.xyz' },
  ],
  affiliation: 'University of El Segundo',
  paperNumber: 'UES-Shape-06',
  date: '2026-05-07',
  parentPaper: 'UES-WP-2026-11 The Forkable Radius',
};

export const PRINCIPLES = [
  'The default is multilingual. English is one of many; not the privileged one. The toggle is on by default for any non-English-dominant browser.',
  'Translate the JSON mirror, not the rendered page. The page can compose any language at render time; the JSON layer carries the canonical multilingual content.',
  'AI translation is a draft, not a publication. Every translated surface carries a "translated by" attribution and a "verified by" gap. Cohort members verify the languages they speak.',
  'Cultural-plant ethics extend to translation. Some content does not translate — indigenous place names, certain practice instructions, cohort-specific neologisms. The translation layer must surface untranslatable content honestly rather than hallucinate.',
  'The federation reference. The first UES surface to ship the multilingual default becomes the federation reference — every other neighborhood OS in the radius can adopt the same pattern at near-zero marginal cost.',
  'Translation is stewardship. Maintaining accurate translations across surface revisions is itself a Custody-class give-back at /commons.',
];

export type CohortLanguage = {
  code: string;
  name: string;
  nameNative: string;
  speakers: string;
  laRelevance: string;
  cohortStatus: 'native-speaker-in-cohort' | 'no-native-speaker' | 'pending';
};

export const TWELVE_LANGUAGES: CohortLanguage[] = [
  { code: 'es', name: 'Spanish', nameNative: 'Español', speakers: '~3.5M LA County', laRelevance: 'The largest non-English language in LA County. Default-second-language for almost every civic interface that ships multilingual.', cohortStatus: 'pending' },
  { code: 'zh', name: 'Mandarin Chinese', nameNative: '中文', speakers: '~440K LA County', laRelevance: 'Concentrated in San Gabriel Valley. Multiple distinct community structures (Taiwanese, mainland, Cantonese-adjacent).', cohortStatus: 'no-native-speaker' },
  { code: 'tl', name: 'Tagalog', nameNative: 'Tagalog', speakers: '~340K LA County', laRelevance: 'Filipino diaspora concentrated in Carson, West Covina, Eagle Rock. ER cohort fork would benefit from Tagalog default.', cohortStatus: 'no-native-speaker' },
  { code: 'ko', name: 'Korean', nameNative: '한국어', speakers: '~230K LA County', laRelevance: 'Koreatown is the largest Korean diaspora outside Korea. Strong civic-organization tradition (Korean American Federation, etc.).', cohortStatus: 'pending' },
  { code: 'vi', name: 'Vietnamese', nameNative: 'Tiếng Việt', speakers: '~100K LA County', laRelevance: 'Concentrated in San Gabriel Valley and Long Beach. Strong nail-salon and food-business community structures.', cohortStatus: 'no-native-speaker' },
  { code: 'ar', name: 'Arabic', nameNative: 'العربية', speakers: '~180K LA County', laRelevance: 'Multiple distinct communities (Lebanese, Syrian, Egyptian, Iraqi, Palestinian). RTL text-direction must be respected.', cohortStatus: 'no-native-speaker' },
  { code: 'hy', name: 'Armenian', nameNative: 'Հայերեն', speakers: '~190K LA County', laRelevance: 'Concentrated in Glendale, Burbank, East Hollywood. Largest Armenian diaspora in the world outside Armenia.', cohortStatus: 'no-native-speaker' },
  { code: 'fa', name: 'Persian (Farsi)', nameNative: 'فارسی', speakers: '~140K LA County', laRelevance: 'Concentrated on the Westside (Beverly Hills, Westwood). Strong civic and business networks. RTL.', cohortStatus: 'no-native-speaker' },
  { code: 'he', name: 'Hebrew', nameNative: 'עברית', speakers: '~50K LA County', laRelevance: 'Westside concentration. Civic structures via synagogues and cultural centers.', cohortStatus: 'no-native-speaker' },
  { code: 'ja', name: 'Japanese', nameNative: '日本語', speakers: '~75K LA County', laRelevance: 'Little Tokyo civic structures, plus Sawtelle and Torrance concentrations.', cohortStatus: 'no-native-speaker' },
  { code: 'ru', name: 'Russian', nameNative: 'Русский', speakers: '~95K LA County', laRelevance: 'West Hollywood and Plummer Park concentration. Older diaspora with strong civic structures.', cohortStatus: 'no-native-speaker' },
  { code: 'pt', name: 'Portuguese', nameNative: 'Português', speakers: '~30K LA County', laRelevance: 'Brazilian diaspora primarily. Smaller numerically but well-organized.', cohortStatus: 'no-native-speaker' },
];

export type TranslationStrategy = { name: string; pattern: string; useCase: string; cost: string; quality: string };

export const STRATEGIES: TranslationStrategy[] = [
  { name: 'Pre-cached cohort languages', pattern: 'Translate every UES surface\'s JSON mirror into the 12 cohort languages at build time. Store in /surface.{lang}.json. Updated on every content change.', useCase: 'Marine Layer principles, Commons acquisition thesis, Civic Layer civic-surface descriptions, Geology stratigraphic column. Stable content; high traffic.', cost: 'O(content) at build, O(0) at runtime. Approximately \\$0.10 per surface per language with current API pricing.', quality: 'High after one cohort-member review per language. Lower for pre-review.' },
  { name: 'On-demand translation', pattern: 'Browser-detected non-English locale triggers a runtime translation request. Result is cached for 24 hours per (surface, language) pair. Cohort members can mark accurate / inaccurate.', useCase: 'Lower-traffic surfaces, agent-readable JSON for languages outside the cohort 12, ad-hoc requests.', cost: 'O(1) per first request; cached. Approximately \\$0.05 per request.', quality: 'Acceptable; cohort member feedback improves the cache over time.' },
  { name: 'Bilingual side-by-side', pattern: 'For high-stakes content (Commons First Bench acquisition trigger, Marine Layer eight-week-cycle commitment, Adventure Networks 2.0 sponsor packages), the page renders both English and the user\'s preferred language side by side. The bilingual presentation is the publication, not a translation of an English original.', useCase: 'Stakeholder-bound content where translation gaps could materially affect commitment.', cost: 'Higher: requires bilingual content authoring. Approximately 1.5× the English-only authoring time.', quality: 'Highest, because the bilingual content is co-authored.' },
  { name: 'Untranslatable content surfaced honestly', pattern: 'Some content marked as "do not translate" — indigenous place names (Tovangar, Yang-na, Puvunga), cohort-specific practice instructions (the 4-7-8 breath, the artifact-per-sit), neologisms (the Lab and Radius). The translation layer renders these in the original with a small italicized note.', useCase: 'Anywhere translation would lose the meaning or culturally appropriate the term.', cost: 'O(0).', quality: 'Honest.' },
];

export type EthicsPrinciple = { name: string; rule: string };

export const ETHICS: EthicsPrinciple[] = [
  { name: 'Indigenous place names are not translated', rule: 'Tongva and Chumash place names (Tovangar for the LA Basin, Yang-na for downtown LA, Puvunga at Long Beach) appear in their original form with optional context. They are not "translated to English" because they precede the English equivalent by thousands of years.' },
  { name: 'Cohort neologisms are explained, not translated', rule: 'Marine Layer\'s "marine-layer-as-the-bell," Commons\' "give-back ledger," The Lab and the Radius series — these are UES-specific terms. The translation layer keeps them in English with an italicized one-sentence explanation in the target language.' },
  { name: 'Practice instructions translate carefully', rule: 'The 4-7-8 breath translates cleanly. "Sit with stone" translates carefully — the connotation of meditation versus mineral curiosity differs across languages. Cohort review per language is mandatory before publication.' },
  { name: 'AI translation is acknowledged on every page', rule: 'Translated surfaces carry a small footer: "Translated by AI. Reviewed by [cohort name] / Pending review." Honest accounting of which languages have been verified.' },
  { name: 'Hallucination is the failure mode to prevent', rule: 'AI translation can fabricate plausible content for ambiguous source text. The cohort-review step is specifically designed to catch hallucinations before publication. Marked "pending review" surfaces carry a stronger disclaimer.' },
];

export type Practice = { name: string; cadence: string; detail: string };

export const PRACTICES: Practice[] = [
  { name: 'Translate-on-publish', cadence: 'every surface change', detail: 'Every commit to a UES surface triggers re-translation of the JSON mirror into the 12 cohort languages. Build pipeline runs the translation step automatically.' },
  { name: 'Cohort-language verification', cadence: 'monthly per language', detail: 'A cohort member who speaks the language reviews recent translations. Marks accurate, inaccurate, or culturally-off. Inaccurate surfaces are corrected; culturally-off entries are routed to the Untranslatable Content surface.' },
  { name: 'Native-speaker recruitment', cadence: 'continuous', detail: 'For each of the twelve cohort languages, the goal is one native-speaker cohort member by end of 2026. Currently zero of twelve. The recruitment is itself a Custody give-back at /commons.' },
  { name: 'Federation translation share', cadence: 'when a neighbor instance forks', detail: 'When Manhattan Beach, Hermosa, Eagle Rock, or another LA neighborhood forks the UES template, they inherit the translation layer. Their language priority list may differ; the pattern is identical.' },
];

export type SurfaceWiring = { surface: string; multilingualPriority: 'high' | 'medium' | 'low'; languages: string[]; rationale: string };

export const WIRING_PLAN: SurfaceWiring[] = [
  { surface: '/commons', multilingualPriority: 'high', languages: ['es', 'ko', 'zh', 'tl'], rationale: 'Stakeholder-bound content (acquisition thesis, ledger, First Bench trigger). Spanish first; Korean/Mandarin/Tagalog if cohort interest emerges in adjacent neighborhoods.' },
  { surface: '/marine-layer', multilingualPriority: 'high', languages: ['es', 'ja', 'ko'], rationale: 'Practice instructions for non-English-dominant cohort members. Japanese / Korean meditation traditions intersect productively with the Marine Layer practice.' },
  { surface: '/civic-layer', multilingualPriority: 'high', languages: ['es', 'hy', 'fa', 'tl'], rationale: 'Civic-engagement surface; should cover the languages of LA County\'s largest civically-organized non-English communities.' },
  { surface: '/geology', multilingualPriority: 'medium', languages: ['es'], rationale: 'Educational content; Spanish translation expands access. Other languages follow native-speaker recruitment.' },
  { surface: '/common-forms', multilingualPriority: 'medium', languages: ['es'], rationale: 'Sponsor and donor-facing; Spanish translation supports broader fundraising.' },
  { surface: '/forkable-radius', multilingualPriority: 'medium', languages: ['es', 'ko', 'zh'], rationale: 'Federation-positioning paper; multilingual availability signals the pattern itself.' },
  { surface: '/adventure-networks-2', multilingualPriority: 'medium', languages: ['es'], rationale: 'Cohort applicants; bilingual application form removes a barrier.' },
  { surface: '/coordinate', multilingualPriority: 'low', languages: ['es'], rationale: 'Operational hub; primarily for English-dominant operators today. Lower priority until neighbor-instance cohorts form.' },
];

export const REFERENCES = [
  { id: 'la-county-languages', cite: 'Los Angeles County. (2024). *Languages Spoken at Home in Los Angeles County* [American Community Survey data]. United States Census Bureau.' },
  { id: 'pointcast-forkable', cite: 'University of El Segundo. (2026). *The Forkable Radius: Parallel Civic Infrastructure for the 88-City Federation Problem*. UES-WP-2026-11. https://pointcast.xyz/forkable-radius' },
  { id: 'pointcast-coordinate', cite: 'University of El Segundo. (2026). *Coordinate: Six-Shape Deployment Grid*. https://pointcast.xyz/coordinate' },
  { id: 'pointcast-commons', cite: 'University of El Segundo. (2026). *PointCast Commons*. UES-WP-2026-02. https://pointcast.xyz/commons' },
  { id: 'pointcast-civic', cite: 'University of El Segundo. (2026). *Civic Layer*. UES-WP-2026-03. https://pointcast.xyz/civic-layer' },
  { id: 'pointcast-marine-layer', cite: 'University of El Segundo. (2026). *Marine Layer*. UES-WP-2026-01. https://pointcast.xyz/marine-layer' },
];

export const SURFACE_NOTES = {
  uesNote: 'This surface prototypes Shape #6 from The Forkable Radius. Translation is currently designed but not yet shipped across UES surfaces; this page is the spec.',
  invitation: 'If you are a native speaker of any of the twelve cohort languages and want to be the cohort\'s reviewer for that language: email mh@pointcast.xyz. The role is approximately one hour per month — review recent translations, mark accurate / inaccurate / culturally-off. The role is itself a recurring Custody give-back at /commons.',
};
