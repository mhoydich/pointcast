/**
 * Civic Layer — UES Track 04 deep-dive page.
 *
 * Track 04 in University of El Segundo is "How El Segundo actually works:
 * city meetings, planning, airport edges, water, schools, parks, and local
 * decisions." This module gives that track its own page so it can bridge
 * UES learning sessions to real Commons stewardship — civic literacy that
 * earns ledger weight.
 */

export type CivicSurface = {
  slug: string;
  name: string;
  who: string;
  cadence: string;
  format: string;
  goodFirstStep: string;
};

export const CIVIC_SURFACES: CivicSurface[] = [
  {
    slug: 'city-council',
    name: 'El Segundo City Council',
    who: '5 elected councilmembers + the mayor (rotated by council vote).',
    cadence: 'First and third Tuesdays, 6:00 PM at City Hall.',
    format: 'Open public comment. Agenda posted 72 hours ahead at elsegundo.org. Most decisions are routine; the interesting items are rezonings, capital budgets, and parks.',
    goodFirstStep: 'Read one agenda packet front to back. Show up to one meeting in person. Do not speak. Just observe the rhythm.',
  },
  {
    slug: 'planning-commission',
    name: 'Planning Commission',
    who: '5 commissioners appointed by city council.',
    cadence: 'Second and fourth Thursdays, 5:30 PM at City Hall.',
    format: 'Reviews land-use proposals, conditional use permits, and zoning variances before they reach council. Where land actually gets reshaped.',
    goodFirstStep: 'Pick one upcoming proposal in the packet. Walk to the parcel. Decide what you think before reading the staff recommendation.',
  },
  {
    slug: 'parks-and-recreation',
    name: 'Recreation, Parks & Library Commission',
    who: '7 commissioners appointed by city council.',
    cadence: 'Second Wednesday of each month, 7:00 PM at the Recreation Park Joslyn Center.',
    format: 'Stewards the park system, library, recreation programs. Where bench donations, pickleball court additions, and programming requests get discussed.',
    goodFirstStep: 'Bring up the dawn-sit bench wishlist at public comment after three months of Marine Layer attendance.',
  },
  {
    slug: 'esusd-school-board',
    name: 'El Segundo Unified School District Board',
    who: '5 elected trustees.',
    cadence: 'Second and fourth Tuesdays, 7:00 PM at the District Office.',
    format: 'Schools, school properties, and the LAX-edge sound mitigation conversations that overlap with city land-use questions.',
    goodFirstStep: 'Attend one meeting where a school property is on the agenda. Notice which decisions stay inside the district vs. cross over to city.',
  },
  {
    slug: 'lax-roundtable',
    name: 'LAX/Community Noise Roundtable',
    who: '~30 representatives from cities and agencies around LAX.',
    cadence: 'Quarterly, location rotates.',
    format: 'The only forum where flight-path decisions get aired publicly. El Segundo gets one seat at the table; bring a notebook.',
    goodFirstStep: 'Attend one meeting after the Marine Layer Week 5 Flight-Path Sit. The contrast teaches the politics.',
  },
  {
    slug: 'coastal-commission',
    name: 'California Coastal Commission',
    who: '12 commissioners appointed by Governor, Senate, Assembly.',
    cadence: 'Monthly meetings, two-day agendas, location rotates statewide.',
    format: 'Where Coastal Act enforcement happens, including beach-access easements. Most relevant when wishlist item "beach-access easement" gets a real candidate path.',
    goodFirstStep: 'Watch one meeting via livestream. Notice the rhythm of staff recommendations vs. commission deliberations.',
  },
];

export const CIVIC_LITERACY_SEQUENCE = [
  { week: 1, action: 'Pick one of the six surfaces above. Read one full agenda packet end to end.' },
  { week: 2, action: 'Attend one meeting in person. Sit in the back. Take notes. Do not speak.' },
  { week: 3, action: 'Walk one parcel that is on an upcoming agenda. Form an opinion before reading staff recs.' },
  { week: 4, action: 'Read one staff report you disagree with. Write down why in one paragraph. Do not send it anywhere.' },
  { week: 5, action: 'Attend a second meeting on the same surface. Notice what changed since you started paying attention.' },
  { week: 6, action: 'Make one public comment. Two sentences. About one specific thing. Then sit down.' },
  { week: 7, action: 'Talk to one person who has been showing up to that surface for years. Ask: what should I be watching that I am not?' },
  { week: 8, action: 'Decide whether this surface is one you keep watching, or one you hand off to a different steward in the cohort.' },
];

export const CIVIC_LAYER_PRINCIPLES = [
  'Show up before you speak. Three meetings of silence outranks one meeting of opinion.',
  'The packet is the curriculum. Read it; the meeting is just the test.',
  'Walk the parcel. Decisions read differently when you have stood on the corner.',
  'Public comment is a courtesy, not a strategy. If you have to say it three times, you are not doing the underlying work.',
  'Civic stewardship is one of the slowest forms of give-back. Custody-month weight applies (4 weight per month of consistent attendance).',
];
