export type SouthBayTeamKind = 'location' | 'sponsor';

export interface SouthBayCoords {
  lat: number;
  lng: number;
}

export interface SouthBayColors {
  primary: string;
  accent: string;
  ink: string;
}

export interface SouthBayTeam {
  slug: string;
  name: string;
  shortCode: string;
  kind: SouthBayTeamKind;
  entrySeed: string;
  tagline: string;
  coords: SouthBayCoords;
  colors: SouthBayColors;
  nouns: number[];
  turfBg: string;
  turfCue: string;
  lore: string;
  sponsorLine?: string;
  activation?: string;
}

export interface SouthBayBracketLane {
  code: string;
  region: string;
  topSlug: string;
  bottomSlug: string;
  wildcardSlug: string;
  call: string;
}

export interface SouthBaySlateGame {
  id: string;
  slot: string;
  field: string;
  homeSlug: string;
  awaySlug: string;
  headline: string;
  lowerThird: string;
}

interface RawSouthBayTeam {
  slug: string;
  name: string;
  shortCode: string;
  kind: SouthBayTeamKind;
  entrySeed: string;
  tagline: string;
  coords: SouthBayCoords;
  colors: SouthBayColors;
  turfCue: string;
  turfScene: TurfScene;
  lore: string;
  sponsorLine?: string;
  activation?: string;
}

type TurfScene =
  | 'refinery'
  | 'manhattan-pier'
  | 'hermosa-strand'
  | 'redondo-harbor'
  | 'torrance-smog'
  | 'westchester-lmu'
  | 'hawthorne-boosters'
  | 'inglewood-forum'
  | 'playa-wetlands'
  | 'venice-boardwalk'
  | 'santa-monica-pier'
  | 'culver-studios'
  | 'lawndale-underdogs'
  | 'gardena-tortilleria'
  | 'palos-verdes-bluffs'
  | 'long-beach-pyramid'
  | 'smog-city'
  | 'el-porto'
  | 'offset-coffee'
  | 'spacex'
  | 'mattel'
  | 'common-space'
  | 'standing-room'
  | 'two-guns';

export const SOUTH_BAY_RADIUS_MILES = 25;

export const SOUTH_BAY_CENTER = {
  label: 'El Segundo broadcast circle',
  lat: 33.9192,
  lng: -118.4165,
};

export const SOUTH_BAY_MAP_BOUNDS = {
  north: 34.04,
  south: 33.74,
  west: -118.53,
  east: -118.1,
};

const locationTeams: RawSouthBayTeam[] = [
  {
    slug: 'el-segundo-refiners',
    name: 'El Segundo Refiners',
    shortCode: 'ESR',
    kind: 'location',
    entrySeed: '01',
    tagline: 'Chevron-blue dunes, runway grit, and ESCU capital heat.',
    coords: { lat: 33.919, lng: -118.417 },
    colors: { primary: '#005EB8', accent: '#F9F5D7', ink: '#071522' },
    turfCue: 'Chevron refinery silhouette, dune berm, mid-century blocks',
    turfScene: 'refinery',
    lore: 'Home base team. They play slow until the refinery lights come on, then every possession smells like jet fuel and salt air.',
  },
  {
    slug: 'manhattan-beach-pier-kings',
    name: 'Manhattan Beach Pier Kings',
    shortCode: 'MBK',
    kind: 'location',
    entrySeed: '02',
    tagline: 'Pier money, dune workouts, and volleyball shoulders.',
    coords: { lat: 33.884, lng: -118.411 },
    colors: { primary: '#00A6D6', accent: '#FFD200', ink: '#071522' },
    turfCue: 'Pier legs, gold sand, volleyball net',
    turfScene: 'manhattan-pier',
    lore: 'They arrive with clean sunglasses and leave with sand in every stat column.',
  },
  {
    slug: 'hermosa-strand',
    name: 'Hermosa Strand',
    shortCode: 'HMS',
    kind: 'location',
    entrySeed: '03',
    tagline: 'Pier Plaza noise with AVP muscle memory.',
    coords: { lat: 33.862, lng: -118.4 },
    colors: { primary: '#FF5A1F', accent: '#00C2A8', ink: '#1A130A' },
    turfCue: 'Strand lane, plaza lights, beach-volley court',
    turfScene: 'hermosa-strand',
    lore: 'A sideline that never sits down. Every rally gets louder, every block asks for a replay.',
  },
  {
    slug: 'redondo-harbor',
    name: 'Redondo Harbor',
    shortCode: 'RDH',
    kind: 'location',
    entrySeed: '04',
    tagline: 'King Harbor boats, seaside village neon, fishermen patience.',
    coords: { lat: 33.844, lng: -118.392 },
    colors: { primary: '#006F99', accent: '#FF3F34', ink: '#061D28' },
    turfCue: 'Harbor slips, little boats, fish counter sign',
    turfScene: 'redondo-harbor',
    lore: 'They do not sprint. They troll the lane, drag the match into deep water, then cash the last hit.',
  },
  {
    slug: 'torrance-smog',
    name: 'Torrance Smog',
    shortCode: 'TRS',
    kind: 'location',
    entrySeed: '05',
    tagline: 'Beer turf, Mitsuwa runs, aerospace overflow, gray sky pressure.',
    coords: { lat: 33.835, lng: -118.34 },
    colors: { primary: '#546A7B', accent: '#FFCB05', ink: '#0B1014' },
    turfCue: 'Smog bank, tanks, Mitsuwa red sign',
    turfScene: 'torrance-smog',
    lore: 'A low ceiling team. They make clean teams cough and turn every field into an industrial park.',
  },
  {
    slug: 'westchester-lmu',
    name: 'Westchester LMU',
    shortCode: 'LMU',
    kind: 'location',
    entrySeed: '06',
    tagline: 'Loyola hill, chapel red, parking moats around the high ground.',
    coords: { lat: 33.97, lng: -118.418 },
    colors: { primary: '#8C1D40', accent: '#FDB515', ink: '#210714' },
    turfCue: 'LMU hill, bell tower, parking moat',
    turfScene: 'westchester-lmu',
    lore: 'They own elevation. If the match tilts uphill, the visitor bench starts reading campus maps.',
  },
  {
    slug: 'hawthorne-boosters',
    name: 'Hawthorne Boosters',
    shortCode: 'HWB',
    kind: 'location',
    entrySeed: '07',
    tagline: 'SpaceX shadows, Tesla sparks, NWA bass in the street grid.',
    coords: { lat: 33.916, lng: -118.352 },
    colors: { primary: '#111111', accent: '#00E0FF', ink: '#F7FBFF' },
    turfCue: 'Rocket stack, shop grid, bass-wave street marks',
    turfScene: 'hawthorne-boosters',
    lore: 'A launch-window team with garage torque. Give them one opening and the whole bracket hears the ignition.',
  },
  {
    slug: 'inglewood-forum',
    name: 'Inglewood Forum',
    shortCode: 'ING',
    kind: 'location',
    entrySeed: '08',
    tagline: 'SoFi dome glare, Hollywood Park ghosts, Kia Forum echo.',
    coords: { lat: 33.953, lng: -118.342 },
    colors: { primary: '#4026B3', accent: '#FFC72C', ink: '#130B33' },
    turfCue: 'SoFi oval, Forum drum, Hollywood Park blocks',
    turfScene: 'inglewood-forum',
    lore: 'Big venue energy. They make first-round games feel like a halftime show with elbows.',
  },
  {
    slug: 'playa-del-rey-wetlands',
    name: 'Playa del Rey Wetlands',
    shortCode: 'PDR',
    kind: 'location',
    entrySeed: '09',
    tagline: 'Bird sanctuary lanes, sleeper bluffs, Drinker-level misdirection.',
    coords: { lat: 33.955, lng: -118.448 },
    colors: { primary: '#2F9E44', accent: '#3BC9DB', ink: '#092314' },
    turfCue: 'Wetland reeds, bluffs, little flight shapes',
    turfScene: 'playa-wetlands',
    lore: 'Quiet until the reeds move. They win matches by making the favorite look around one beat too late.',
  },
  {
    slug: 'venice-boardwalk',
    name: 'Venice Boardwalk',
    shortCode: 'VEN',
    kind: 'location',
    entrySeed: '10',
    tagline: 'Skate bowl weirdness, drum-circle tempo, boardwalk side quests.',
    coords: { lat: 33.985, lng: -118.469 },
    colors: { primary: '#FF00A8', accent: '#00FFCC', ink: '#190018' },
    turfCue: 'Skate bowl, palm blocks, drum-circle tiles',
    turfScene: 'venice-boardwalk',
    lore: 'Nothing lines up, which is the point. Venice turns fundamentals into a public performance.',
  },
  {
    slug: 'santa-monica-pier',
    name: 'Santa Monica Pier',
    shortCode: 'SMP',
    kind: 'location',
    entrySeed: '11',
    tagline: 'Ferris wheel lights, Third Street noise, tourist trap clutch.',
    coords: { lat: 34.01, lng: -118.496 },
    colors: { primary: '#FF2F92', accent: '#24C6DC', ink: '#260017' },
    turfCue: 'Ferris wheel, pier arcade, ocean blocks',
    turfScene: 'santa-monica-pier',
    lore: 'A bright-lights team. They look chaotic until the wheel clicks into a perfect bracket.',
  },
  {
    slug: 'culver-city-studios',
    name: 'Culver City Studios',
    shortCode: 'CCS',
    kind: 'location',
    entrySeed: '12',
    tagline: 'Sony lot discipline, film-history edits, backlot trick plays.',
    coords: { lat: 34.021, lng: -118.397 },
    colors: { primary: '#1E40AF', accent: '#FFDB00', ink: '#07133B' },
    turfCue: 'Studio gate, camera, film strip',
    turfScene: 'culver-studios',
    lore: 'They storyboard the match, shoot the upset twice, and save the clean take for the recap.',
  },
  {
    slug: 'lawndale-underdogs',
    name: 'Lawndale Underdogs',
    shortCode: 'LWD',
    kind: 'location',
    entrySeed: '13',
    tagline: 'Sleeper district, cheap seats, spiteful fourth-quarter math.',
    coords: { lat: 33.887, lng: -118.352 },
    colors: { primary: '#6C2BD9', accent: '#FF6B00', ink: '#16062E' },
    turfCue: 'Motel sign, strip-mall lane, upset arrow',
    turfScene: 'lawndale-underdogs',
    lore: 'Every bracket forgets them once. That is usually enough.',
  },
  {
    slug: 'gardena-tortilleria',
    name: 'Gardena Tortilleria',
    shortCode: 'GAR',
    kind: 'location',
    entrySeed: '14',
    tagline: 'Quiet powerhouse with hot stacks and no wasted possessions.',
    coords: { lat: 33.889, lng: -118.308 },
    colors: { primary: '#C1121F', accent: '#2EC4B6', ink: '#2A0308' },
    turfCue: 'Tortilla stack, red storefront, power-line calm',
    turfScene: 'gardena-tortilleria',
    lore: 'Plainspoken and brutal. They feed the lane, keep the line moving, and send favorites home hungry.',
  },
  {
    slug: 'palos-verdes-bluffs',
    name: 'Palos Verdes Bluffs',
    shortCode: 'PVB',
    kind: 'location',
    entrySeed: '15',
    tagline: 'Peninsula cliffs, hilltop gates, expensive wind off the edge.',
    coords: { lat: 33.77, lng: -118.392 },
    colors: { primary: '#0B6E4F', accent: '#F6D365', ink: '#041E15' },
    turfCue: 'Bluff cliff, waves, hilltop flag',
    turfScene: 'palos-verdes-bluffs',
    lore: 'They play with altitude and denial. The visitor sees ocean, then realizes there is no easy way down.',
  },
  {
    slug: 'long-beach-pyramid',
    name: 'Long Beach Pyramid',
    shortCode: 'LBP',
    kind: 'location',
    entrySeed: '16',
    tagline: 'Port cranes, Queen Mary wake, pyramid at the edge of the circle.',
    coords: { lat: 33.783, lng: -118.114 },
    colors: { primary: '#0033A0', accent: '#FFD100', ink: '#06123D' },
    turfCue: 'Blue pyramid, port cranes, Queen Mary slab',
    turfScene: 'long-beach-pyramid',
    lore: 'The edge seed nobody wants. They bring port weight and a building shaped like a final boss.',
  },
];

const sponsorTeams: RawSouthBayTeam[] = [
  {
    slug: 'smog-city-brewing',
    name: 'Smog City Brewing',
    shortCode: 'SCB',
    kind: 'sponsor',
    entrySeed: 'S1',
    tagline: 'IPA empire sends hop-tinted Nouns through Torrance haze.',
    coords: { lat: 33.848, lng: -118.334 },
    colors: { primary: '#66B32E', accent: '#F7EA00', ink: '#10220B' },
    turfCue: 'Hop cones, tanks, green smog banner',
    turfScene: 'smog-city',
    lore: 'Sponsor wildcard with a bitter finish. If they steal a lane, the whole desk turns green.',
    sponsorLine: 'Presented by hop fog and a very serious tap list.',
    activation: 'Smog City lower-third, hop-green Noun cards, Torrance beer-turf upset watch.',
  },
  {
    slug: 'el-porto-surf-crew',
    name: 'El Porto Surf Crew',
    shortCode: 'EPS',
    kind: 'sponsor',
    entrySeed: 'S2',
    tagline: 'North Manhattan surf zone breaks the bracket sideways.',
    coords: { lat: 33.9, lng: -118.42 },
    colors: { primary: '#0077BE', accent: '#FFFFFF', ink: '#051A28' },
    turfCue: 'Big wave, board rack, jetty blocks',
    turfScene: 'el-porto',
    lore: 'They do not own the sand. They own the set. The bracket waits for the wave count.',
    sponsorLine: 'Presented by the early paddle-out before the parking lot fills.',
    activation: 'Surf-report ticker, blue-white noun rack, wave delay timeout.',
  },
  {
    slug: 'offset-coffee',
    name: 'Offset Coffee',
    shortCode: 'OFS',
    kind: 'sponsor',
    entrySeed: 'S3',
    tagline: 'Inglewood and Westchester caffeine lane with orange-cup speed.',
    coords: { lat: 33.959, lng: -118.371 },
    colors: { primary: '#FF6B00', accent: '#111111', ink: '#1A0A00' },
    turfCue: 'Espresso cup, orange sign, bean tiles',
    turfScene: 'offset-coffee',
    lore: 'A sponsor wildcard that makes every early slot playable. Their bench has no off switch.',
    sponsorLine: 'Presented by the second espresso before a 6:20 PT slate.',
    activation: 'Coffee-run clock, orange shot meter, wake-up call on close games.',
  },
  {
    slug: 'spacex-hawthorne',
    name: 'SpaceX Hawthorne',
    shortCode: 'SPX',
    kind: 'sponsor',
    entrySeed: 'S4',
    tagline: 'Falcon stack, grid fins, and Hawthorne launch-window violence.',
    coords: { lat: 33.921, lng: -118.327 },
    colors: { primary: '#101820', accent: '#D0D7DE', ink: '#F3F8FF' },
    turfCue: 'Falcon 9 silhouette, gantry, grid fins',
    turfScene: 'spacex',
    lore: 'They wait on telemetry, then light the whole lower bracket.',
    sponsorLine: 'Presented by launch commit, no scrub unless the field explodes.',
    activation: 'Falcon-stack intro, countdown ticker, grid-fin comeback graphic.',
  },
  {
    slug: 'mattel-tower',
    name: 'Mattel Tower',
    shortCode: 'MTL',
    kind: 'sponsor',
    entrySeed: 'S5',
    tagline: 'El Segundo toy HQ throws pink plastic power at the bracket.',
    coords: { lat: 33.92, lng: -118.39 },
    colors: { primary: '#FF1493', accent: '#FFFFFF', ink: '#290018' },
    turfCue: 'Pink tower, toy blocks, Barbie HQ signal',
    turfScene: 'mattel',
    lore: 'A glossy wildcard in a loud toy-box shell. Do not confuse pink with polite.',
    sponsorLine: 'Presented by the tower where plastic becomes canon.',
    activation: 'Pink tower wipe, toy-block noun bench, toyetic upset packaging.',
  },
  {
    slug: 'common-space-brewery',
    name: 'Common Space Brewery',
    shortCode: 'CSB',
    kind: 'sponsor',
    entrySeed: 'S6',
    tagline: 'Hawthorne patio gravity with orange cans and neighbor-table heat.',
    coords: { lat: 33.916, lng: -118.352 },
    colors: { primary: '#FF5F1F', accent: '#35D07F', ink: '#1C0900' },
    turfCue: 'Brewery tanks, patio tables, common-room stripe',
    turfScene: 'common-space',
    lore: 'They turn a neutral venue into a shared table and then steal the tab.',
    sponsorLine: 'Presented by the Hawthorne round that becomes three rounds.',
    activation: 'Patio cam, orange-can sponsor bug, community table challenge.',
  },
  {
    slug: 'the-standing-room',
    name: 'The Standing Room',
    shortCode: 'TSR',
    kind: 'sponsor',
    entrySeed: 'S7',
    tagline: 'Redondo hidden burger counter feeds the wildcard line.',
    coords: { lat: 33.838, lng: -118.385 },
    colors: { primary: '#D7263D', accent: '#FFD166', ink: '#26050B' },
    turfCue: 'Burger counter, tucked-away sign, harbor tile',
    turfScene: 'standing-room',
    lore: 'No seats, no wasted space, no clean path through the paint.',
    sponsorLine: 'Presented by a burger line that knows exactly what it is doing.',
    activation: 'Hidden-counter lower third, burger-stack replay, Redondo harbor feed.',
  },
  {
    slug: 'two-guns-espresso',
    name: 'Two Guns Espresso',
    shortCode: 'TGE',
    kind: 'sponsor',
    entrySeed: 'S8',
    tagline: 'Manhattan and El Segundo espresso handles with beach-lot tempo.',
    coords: { lat: 33.901, lng: -118.394 },
    colors: { primary: '#111318', accent: '#00B3B8', ink: '#F5FBFC' },
    turfCue: 'Two espresso handles, teal cup, beach stripe',
    turfScene: 'two-guns',
    lore: 'A tiny shop-card with a loud motor. The sponsor read is short because the team is already moving.',
    sponsorLine: 'Presented by two shots and one clean exit onto Sepulveda.',
    activation: 'Teal espresso bug, two-shot timeout, beach commute clock.',
  },
];

export const SOUTH_BAY_TEAMS: SouthBayTeam[] = [...locationTeams, ...sponsorTeams].map((team) => ({
  ...team,
  nouns: nounSeedsFor(team.slug),
  turfBg: renderTurf(team.turfScene, team.colors, team.name),
}));

export const SOUTH_BAY_LOCATION_TEAMS = SOUTH_BAY_TEAMS.filter((team) => team.kind === 'location');
export const SOUTH_BAY_SPONSOR_TEAMS = SOUTH_BAY_TEAMS.filter((team) => team.kind === 'sponsor');

export const SOUTH_BAY_TEAM_BY_SLUG = Object.fromEntries(SOUTH_BAY_TEAMS.map((team) => [team.slug, team])) as Record<
  string,
  SouthBayTeam
>;

export const SOUTH_BAY_BRACKET_LANES: SouthBayBracketLane[] = [
  {
    code: 'DUNE-01',
    region: 'Chevron Dune',
    topSlug: 'el-segundo-refiners',
    bottomSlug: 'manhattan-beach-pier-kings',
    wildcardSlug: 'mattel-tower',
    call: 'Toy tower buys into the home-base lane.',
  },
  {
    code: 'PIER-02',
    region: 'Harbor Strand',
    topSlug: 'hermosa-strand',
    bottomSlug: 'redondo-harbor',
    wildcardSlug: 'the-standing-room',
    call: 'Burger counter crashes the pier-to-harbor argument.',
  },
  {
    code: 'SMOG-03',
    region: 'Torrance-Gardena Belt',
    topSlug: 'torrance-smog',
    bottomSlug: 'gardena-tortilleria',
    wildcardSlug: 'smog-city-brewing',
    call: 'Hop fog settles over the quiet powerhouse.',
  },
  {
    code: 'LAUNCH-04',
    region: 'Launch Dome',
    topSlug: 'hawthorne-boosters',
    bottomSlug: 'inglewood-forum',
    wildcardSlug: 'spacex-hawthorne',
    call: 'Falcon stack enters the SoFi shadow bracket.',
  },
  {
    code: 'BLUFF-05',
    region: 'Airport Bluff',
    topSlug: 'westchester-lmu',
    bottomSlug: 'playa-del-rey-wetlands',
    wildcardSlug: 'offset-coffee',
    call: 'Orange cup speed tries to wake the wetlands.',
  },
  {
    code: 'WHEEL-06',
    region: 'North Beach Weird',
    topSlug: 'venice-boardwalk',
    bottomSlug: 'santa-monica-pier',
    wildcardSlug: 'el-porto-surf-crew',
    call: 'Surf crew waits for the Ferris wheel to blink.',
  },
  {
    code: 'BACKLOT-07',
    region: 'Backlot Undercard',
    topSlug: 'culver-city-studios',
    bottomSlug: 'lawndale-underdogs',
    wildcardSlug: 'two-guns-espresso',
    call: 'Espresso wildcard edits the sleeper script.',
  },
  {
    code: 'EDGE-08',
    region: 'Peninsula Port Edge',
    topSlug: 'palos-verdes-bluffs',
    bottomSlug: 'long-beach-pyramid',
    wildcardSlug: 'common-space-brewery',
    call: 'Hawthorne patio table gets sent to the edge of the circle.',
  },
];

export const SOUTH_BAY_FEATURE_WIRE = [
  {
    label: 'Home Signal',
    title: 'El Segundo is the capital, but not the whole map',
    body: 'The bracket is drawn around a 25-mile broadcast circle: refinery, pier, aerospace, harbor, port, studio lots, bluffs, and sponsor counters all share one table.',
  },
  {
    label: 'Format Desk',
    title: 'Sponsor wildcards are not ads, they are mini gangs',
    body: 'Eight local businesses enter as noisy bracket trespassers with their own noun seeds, turf art, sponsor reads, and rivalry lanes.',
  },
  {
    label: 'Asset Rule',
    title: 'Every starter is a real noun.pics Noun',
    body: 'No procedural stand-ins. The page points straight at noun.pics/{seed}.svg and lets the CC0 sprites carry the roster.',
  },
  {
    label: 'Geo Desk',
    title: 'The local map is intentionally rough',
    body: 'This is not GIS software. It is a loud desk map that tells an agent where each team lives relative to El Segundo.',
  },
];

export function getSouthBayTeam(slug: string): SouthBayTeam {
  const team = SOUTH_BAY_TEAM_BY_SLUG[slug];
  if (!team) throw new Error(`Unknown South Bay Battler team: ${slug}`);
  return team;
}

export function nounPicsUrl(seed: number): string {
  return `https://noun.pics/${seed}.svg`;
}

export function teamMapPoint(team: Pick<SouthBayTeam, 'coords'>): { x: number; y: number } {
  const x =
    ((team.coords.lng - SOUTH_BAY_MAP_BOUNDS.west) / (SOUTH_BAY_MAP_BOUNDS.east - SOUTH_BAY_MAP_BOUNDS.west)) * 100;
  const y =
    ((SOUTH_BAY_MAP_BOUNDS.north - team.coords.lat) / (SOUTH_BAY_MAP_BOUNDS.north - SOUTH_BAY_MAP_BOUNDS.south)) * 100;
  return {
    x: clamp(round1(x), 2, 98),
    y: clamp(round1(y), 2, 98),
  };
}

export function pacificDateKey(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export function buildSouthBaySlate(date = new Date(), count = 6): SouthBaySlateGame[] {
  const dateKey = pacificDateKey(date);
  const shuffled = shuffle(SOUTH_BAY_TEAMS, hashString(`southbay-slate:${dateKey}`));
  const fields = ['Chevron Dune', 'Pier Plaza', 'Harbor Slip', 'Smog Court', 'Runway Lot', 'Bluff Gate'];
  const slots = ['5:10 PT', '6:20 PT', '7:30 PT', '8:40 PT', '9:50 PT', '10:30 PT'];

  return Array.from({ length: count }, (_, index) => {
    const home = shuffled[index * 2];
    const away = shuffled[index * 2 + 1];
    const field = fields[index % fields.length];
    return {
      id: `${dateKey}-${index + 1}`,
      slot: slots[index % slots.length],
      field,
      homeSlug: home.slug,
      awaySlug: away.slug,
      headline: `${home.shortCode} vs ${away.shortCode} from ${field}`,
      lowerThird: `${home.name} brings ${home.turfCue.toLowerCase()} into ${away.name}'s ${away.kind === 'sponsor' ? 'sponsor' : 'regional'} lane.`,
    };
  });
}

function nounSeedsFor(slug: string): number[] {
  let state = hashString(`southbay-nouns:${slug}`);
  const seeds: number[] = [];
  while (seeds.length < 5) {
    state = mix(state + 0x9e3779b9 + seeds.length);
    const seed = state % 1200;
    if (!seeds.includes(seed)) seeds.push(seed);
  }
  return seeds;
}

function hashString(input: string): number {
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mix(value: number): number {
  let next = value >>> 0;
  next ^= next >>> 16;
  next = Math.imul(next, 2246822507);
  next ^= next >>> 13;
  next = Math.imul(next, 3266489909);
  next ^= next >>> 16;
  return next >>> 0;
}

function shuffle<T>(items: T[], seed: number): T[] {
  const out = [...items];
  let state = seed || 1;
  for (let index = out.length - 1; index > 0; index -= 1) {
    state = mix(state + index);
    const swapIndex = state % (index + 1);
    [out[index], out[swapIndex]] = [out[swapIndex], out[index]];
  }
  return out;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

function renderTurf(scene: TurfScene, colors: SouthBayColors, title: string): string {
  const sky = sceneSky(scene);
  const ground = sceneGround(scene);
  const label = escapeXml(title);
  const base = [
    `<rect width="320" height="180" fill="${sky}" />`,
    `<rect x="0" y="108" width="320" height="72" fill="${ground}" />`,
    `<path d="M0 108 L64 78 L160 108 L96 142 Z" fill="${colors.accent}" opacity="0.88" />`,
    `<path d="M160 108 L236 82 L320 112 L236 150 Z" fill="${colors.primary}" opacity="0.9" />`,
    `<path d="M64 142 L160 108 L236 150 L132 178 Z" fill="#111318" opacity="0.16" />`,
  ].join('');

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" role="img" aria-label="${label} pixel turf" shape-rendering="crispEdges">`,
    `<title>${label} pixel turf</title>`,
    base,
    sceneMarkup(scene, colors),
    `<rect x="8" y="8" width="104" height="20" fill="#111318" />`,
    `<text x="14" y="23" fill="${colors.accent}" font-size="11" font-family="monospace">${escapeXml(teamTinyLabel(title))}</text>`,
    `</svg>`,
  ].join('');
}

function teamTinyLabel(name: string): string {
  return name
    .split(' ')
    .map((word) => word[0] || '')
    .join('')
    .slice(0, 5)
    .toUpperCase();
}

function sceneSky(scene: TurfScene): string {
  if (scene === 'torrance-smog' || scene === 'smog-city') return '#B6C0C6';
  if (scene === 'spacex' || scene === 'hawthorne-boosters') return '#07111F';
  if (scene === 'venice-boardwalk') return '#7D2CFF';
  if (scene === 'santa-monica-pier') return '#FFB3D9';
  if (scene === 'long-beach-pyramid') return '#47B7FF';
  if (scene === 'palos-verdes-bluffs') return '#83D8FF';
  return '#48C9FF';
}

function sceneGround(scene: TurfScene): string {
  if (scene === 'refinery' || scene === 'manhattan-pier' || scene === 'hermosa-strand' || scene === 'el-porto') return '#F2C96D';
  if (scene === 'redondo-harbor' || scene === 'long-beach-pyramid' || scene === 'santa-monica-pier') return '#0877B8';
  if (scene === 'playa-wetlands') return '#5F9F45';
  if (scene === 'palos-verdes-bluffs') return '#1F8E64';
  if (scene === 'gardena-tortilleria') return '#F1D179';
  return '#404858';
}

function sceneMarkup(scene: TurfScene, colors: SouthBayColors): string {
  switch (scene) {
    case 'refinery':
      return `
        <rect x="28" y="76" width="196" height="14" fill="#005EB8" />
        <rect x="42" y="46" width="18" height="44" fill="#E6F4FF" />
        <rect x="74" y="36" width="14" height="54" fill="#E6F4FF" />
        <rect x="116" y="54" width="20" height="36" fill="#E6F4FF" />
        <rect x="166" y="42" width="12" height="48" fill="#E6F4FF" />
        <rect x="38" y="92" width="160" height="8" fill="#003D79" />
        <rect x="88" y="64" width="98" height="8" fill="#003D79" />
        <rect x="181" y="32" width="10" height="32" fill="#003D79" />
        <rect x="191" y="24" width="10" height="10" fill="#FF6B00" />
        <rect x="201" y="30" width="8" height="8" fill="#FFD200" />
        <rect x="26" y="128" width="84" height="12" fill="#F7F1B9" />
        <rect x="110" y="120" width="74" height="12" fill="#F7F1B9" />
        <text x="222" y="88" fill="#071522" font-size="13" font-family="monospace">ESCU</text>
      `;
    case 'manhattan-pier':
      return `
        <rect x="0" y="104" width="320" height="22" fill="#00A6D6" />
        <rect x="44" y="78" width="206" height="10" fill="#6B3E19" />
        <rect x="60" y="88" width="8" height="42" fill="#6B3E19" />
        <rect x="104" y="88" width="8" height="42" fill="#6B3E19" />
        <rect x="148" y="88" width="8" height="42" fill="#6B3E19" />
        <rect x="192" y="88" width="8" height="42" fill="#6B3E19" />
        <rect x="236" y="88" width="8" height="42" fill="#6B3E19" />
        <rect x="52" y="136" width="86" height="5" fill="#111318" />
        <rect x="92" y="116" width="5" height="30" fill="#111318" />
        <rect x="58" y="119" width="74" height="4" fill="#FFFFFF" />
        <rect x="150" y="132" width="12" height="12" fill="#FFD200" />
        <rect x="170" y="120" width="12" height="12" fill="#FFD200" />
        <text x="184" y="70" fill="#071522" font-size="12" font-family="monospace">PIER</text>
      `;
    case 'hermosa-strand':
      return `
        <rect x="22" y="118" width="174" height="34" fill="#F7D882" />
        <rect x="48" y="124" width="108" height="22" fill="#FF5A1F" />
        <rect x="98" y="112" width="5" height="40" fill="#111318" />
        <rect x="54" y="127" width="96" height="4" fill="#FFFFFF" />
        <rect x="202" y="76" width="76" height="18" fill="#00C2A8" />
        <rect x="210" y="52" width="60" height="24" fill="#FF5A1F" />
        <rect x="222" y="94" width="8" height="38" fill="#5B2A12" />
        <rect x="250" y="94" width="8" height="38" fill="#5B2A12" />
        <rect x="34" y="90" width="72" height="10" fill="#00C2A8" />
        <text x="215" y="68" fill="#FFFFFF" font-size="11" font-family="monospace">PLAZA</text>
      `;
    case 'redondo-harbor':
      return `
        <rect x="0" y="100" width="320" height="80" fill="#006F99" />
        <rect x="34" y="120" width="82" height="12" fill="#FFFFFF" />
        <rect x="52" y="108" width="38" height="12" fill="#FF3F34" />
        <rect x="70" y="94" width="4" height="26" fill="#5B2A12" />
        <rect x="142" y="130" width="72" height="10" fill="#F7F1B9" />
        <rect x="156" y="116" width="42" height="14" fill="#FFFFFF" />
        <rect x="230" y="72" width="58" height="26" fill="#FF3F34" />
        <rect x="236" y="98" width="8" height="46" fill="#5B2A12" />
        <rect x="274" y="98" width="8" height="46" fill="#5B2A12" />
        <text x="236" y="90" fill="#FFFFFF" font-size="10" font-family="monospace">KING</text>
        <rect x="22" y="154" width="278" height="6" fill="#8AD7FF" />
      `;
    case 'torrance-smog':
      return `
        <rect x="0" y="44" width="92" height="14" fill="#76838F" />
        <rect x="74" y="36" width="116" height="16" fill="#76838F" />
        <rect x="176" y="48" width="88" height="14" fill="#76838F" />
        <rect x="48" y="86" width="38" height="48" fill="#FFCB05" />
        <rect x="94" y="78" width="42" height="56" fill="#546A7B" />
        <rect x="150" y="92" width="58" height="42" fill="#546A7B" />
        <rect x="222" y="98" width="68" height="36" fill="#C1121F" />
        <text x="229" y="120" fill="#FFFFFF" font-size="10" font-family="monospace">MITSUWA</text>
        <rect x="42" y="134" width="250" height="9" fill="#111318" />
      `;
    case 'westchester-lmu':
      return `
        <rect x="0" y="112" width="320" height="20" fill="#8C1D40" />
        <rect x="54" y="88" width="118" height="24" fill="#FDB515" />
        <rect x="88" y="52" width="26" height="60" fill="#8C1D40" />
        <rect x="94" y="42" width="14" height="10" fill="#FDB515" />
        <rect x="205" y="108" width="84" height="28" fill="#2D3142" />
        <rect x="215" y="116" width="16" height="8" fill="#FFFFFF" />
        <rect x="242" y="116" width="16" height="8" fill="#FFFFFF" />
        <rect x="34" y="140" width="250" height="8" fill="#111318" />
        <text x="62" y="105" fill="#210714" font-size="12" font-family="monospace">LMU HILL</text>
      `;
    case 'hawthorne-boosters':
      return `
        <rect x="150" y="24" width="20" height="96" fill="#E7EEF8" />
        <rect x="144" y="48" width="32" height="12" fill="#00E0FF" />
        <rect x="140" y="118" width="40" height="18" fill="#FF3B30" />
        <rect x="132" y="136" width="12" height="20" fill="#FFD200" />
        <rect x="176" y="136" width="12" height="20" fill="#FFD200" />
        <rect x="42" y="116" width="76" height="10" fill="#00E0FF" />
        <rect x="48" y="132" width="52" height="8" fill="#FF2D55" />
        <rect x="206" y="90" width="82" height="42" fill="#111111" />
        <text x="213" y="116" fill="#00E0FF" font-size="12" font-family="monospace">BOOST</text>
      `;
    case 'inglewood-forum':
      return `
        <rect x="42" y="84" width="134" height="50" fill="#4026B3" />
        <rect x="54" y="74" width="110" height="14" fill="#FFC72C" />
        <rect x="198" y="78" width="90" height="58" fill="#C83E4D" />
        <rect x="210" y="62" width="66" height="16" fill="#FFC72C" />
        <rect x="216" y="96" width="54" height="12" fill="#111318" />
        <rect x="24" y="142" width="270" height="8" fill="#111318" />
        <text x="74" y="116" fill="#FFFFFF" font-size="16" font-family="monospace">SoFi</text>
        <text x="214" y="74" fill="#130B33" font-size="10" font-family="monospace">FORUM</text>
      `;
    case 'playa-wetlands':
      return `
        <rect x="22" y="118" width="266" height="22" fill="#3BC9DB" />
        <rect x="36" y="88" width="8" height="42" fill="#2F9E44" />
        <rect x="58" y="78" width="8" height="52" fill="#2F9E44" />
        <rect x="82" y="92" width="8" height="38" fill="#2F9E44" />
        <rect x="228" y="82" width="54" height="28" fill="#D8B16A" />
        <rect x="246" y="66" width="36" height="16" fill="#B08442" />
        <rect x="126" y="62" width="22" height="8" fill="#111318" />
        <rect x="148" y="58" width="14" height="4" fill="#111318" />
        <rect x="160" y="62" width="22" height="8" fill="#111318" />
        <text x="196" y="137" fill="#092314" font-size="10" font-family="monospace">WETLANDS</text>
      `;
    case 'venice-boardwalk':
      return `
        <rect x="0" y="122" width="320" height="26" fill="#F7C66A" />
        <rect x="56" y="94" width="90" height="42" fill="#00FFCC" />
        <rect x="70" y="108" width="62" height="16" fill="#7D2CFF" />
        <rect x="188" y="74" width="18" height="56" fill="#623A1C" />
        <rect x="174" y="64" width="46" height="10" fill="#00FFCC" />
        <rect x="220" y="112" width="14" height="14" fill="#FF00A8" />
        <rect x="240" y="104" width="14" height="14" fill="#00FFCC" />
        <rect x="260" y="112" width="14" height="14" fill="#FFD200" />
        <text x="56" y="88" fill="#FFFFFF" font-size="12" font-family="monospace">SKATE</text>
      `;
    case 'santa-monica-pier':
      return `
        <rect x="32" y="112" width="230" height="10" fill="#6B3E19" />
        <rect x="48" y="122" width="8" height="34" fill="#6B3E19" />
        <rect x="118" y="122" width="8" height="34" fill="#6B3E19" />
        <rect x="190" y="122" width="8" height="34" fill="#6B3E19" />
        <rect x="222" y="44" width="56" height="56" fill="#24C6DC" />
        <rect x="242" y="34" width="16" height="76" fill="#111318" />
        <rect x="212" y="64" width="76" height="14" fill="#FF2F92" />
        <rect x="236" y="46" width="10" height="10" fill="#FFD200" />
        <rect x="260" y="86" width="10" height="10" fill="#FFD200" />
        <rect x="84" y="84" width="74" height="28" fill="#FF2F92" />
        <text x="92" y="103" fill="#FFFFFF" font-size="12" font-family="monospace">PIER</text>
      `;
    case 'culver-studios':
      return `
        <rect x="40" y="78" width="208" height="58" fill="#1E40AF" />
        <rect x="52" y="58" width="184" height="20" fill="#FFDB00" />
        <rect x="70" y="94" width="34" height="42" fill="#07133B" />
        <rect x="124" y="94" width="34" height="42" fill="#07133B" />
        <rect x="178" y="94" width="34" height="42" fill="#07133B" />
        <rect x="256" y="72" width="40" height="40" fill="#111318" />
        <rect x="268" y="84" width="16" height="16" fill="#FFDB00" />
        <rect x="42" y="144" width="242" height="8" fill="#111318" />
        <text x="78" y="73" fill="#07133B" font-size="11" font-family="monospace">STUDIOS</text>
      `;
    case 'lawndale-underdogs':
      return `
        <rect x="42" y="88" width="96" height="44" fill="#6C2BD9" />
        <rect x="52" y="76" width="76" height="14" fill="#FF6B00" />
        <rect x="166" y="98" width="98" height="34" fill="#2D3142" />
        <rect x="176" y="108" width="18" height="10" fill="#F7F1B9" />
        <rect x="206" y="108" width="18" height="10" fill="#F7F1B9" />
        <rect x="236" y="108" width="18" height="10" fill="#F7F1B9" />
        <rect x="66" y="142" width="174" height="8" fill="#111318" />
        <text x="58" y="88" fill="#FFFFFF" font-size="10" font-family="monospace">UPSET</text>
        <text x="172" y="94" fill="#FF6B00" font-size="10" font-family="monospace">STRIP</text>
      `;
    case 'gardena-tortilleria':
      return `
        <rect x="34" y="82" width="136" height="54" fill="#C1121F" />
        <rect x="48" y="64" width="108" height="20" fill="#2EC4B6" />
        <rect x="206" y="102" width="58" height="8" fill="#F8E2A0" />
        <rect x="198" y="112" width="74" height="8" fill="#F8E2A0" />
        <rect x="190" y="122" width="90" height="8" fill="#F8E2A0" />
        <rect x="182" y="132" width="106" height="8" fill="#F8E2A0" />
        <rect x="52" y="98" width="30" height="38" fill="#2A0308" />
        <rect x="96" y="100" width="48" height="18" fill="#F8E2A0" />
        <text x="54" y="78" fill="#2A0308" font-size="10" font-family="monospace">TORTILLA</text>
      `;
    case 'palos-verdes-bluffs':
      return `
        <rect x="0" y="126" width="320" height="54" fill="#0A6EB8" />
        <rect x="42" y="88" width="182" height="50" fill="#0B6E4F" />
        <rect x="118" y="72" width="140" height="26" fill="#F6D365" />
        <rect x="210" y="50" width="6" height="38" fill="#111318" />
        <rect x="216" y="50" width="28" height="12" fill="#FFFFFF" />
        <rect x="56" y="138" width="220" height="8" fill="#FFFFFF" />
        <rect x="86" y="150" width="180" height="8" fill="#83D8FF" />
        <text x="124" y="91" fill="#041E15" font-size="10" font-family="monospace">BLUFFS</text>
      `;
    case 'long-beach-pyramid':
      return `
        <rect x="0" y="116" width="320" height="64" fill="#006CB7" />
        <path d="M72 124 L148 42 L224 124 Z" fill="#0033A0" />
        <path d="M148 42 L224 124 L246 130 L166 52 Z" fill="#001E60" />
        <rect x="244" y="78" width="10" height="54" fill="#FFD100" />
        <rect x="266" y="64" width="10" height="68" fill="#FFD100" />
        <rect x="254" y="72" width="42" height="8" fill="#FFD100" />
        <rect x="36" y="134" width="74" height="14" fill="#FFFFFF" />
        <rect x="46" y="120" width="44" height="14" fill="#D9D9D9" />
        <text x="112" y="115" fill="#FFD100" font-size="12" font-family="monospace">PYRAMID</text>
      `;
    case 'smog-city':
      return `
        <rect x="0" y="42" width="112" height="14" fill="#66B32E" />
        <rect x="72" y="34" width="126" height="16" fill="#66B32E" />
        <rect x="44" y="88" width="44" height="54" fill="#F7EA00" />
        <rect x="102" y="78" width="44" height="64" fill="#66B32E" />
        <rect x="164" y="88" width="44" height="54" fill="#F7EA00" />
        <rect x="224" y="106" width="52" height="28" fill="#10220B" />
        <rect x="232" y="92" width="12" height="14" fill="#66B32E" />
        <rect x="250" y="88" width="12" height="18" fill="#66B32E" />
        <text x="54" y="136" fill="#10220B" font-size="10" font-family="monospace">SMOG CITY</text>
      `;
    case 'el-porto':
      return `
        <rect x="0" y="92" width="320" height="46" fill="#0077BE" />
        <rect x="40" y="82" width="70" height="18" fill="#FFFFFF" />
        <rect x="84" y="72" width="52" height="18" fill="#0077BE" />
        <rect x="132" y="82" width="60" height="18" fill="#FFFFFF" />
        <rect x="210" y="112" width="54" height="8" fill="#111318" />
        <rect x="228" y="92" width="8" height="20" fill="#111318" />
        <rect x="236" y="88" width="36" height="6" fill="#FFFFFF" />
        <rect x="46" y="142" width="160" height="8" fill="#F2C96D" />
        <text x="218" y="136" fill="#051A28" font-size="10" font-family="monospace">EL PORTO</text>
      `;
    case 'offset-coffee':
      return `
        <rect x="64" y="82" width="88" height="54" fill="#FF6B00" />
        <rect x="78" y="66" width="62" height="18" fill="#111111" />
        <rect x="194" y="80" width="52" height="52" fill="#FFFFFF" />
        <rect x="246" y="94" width="22" height="24" fill="#FFFFFF" />
        <rect x="202" y="88" width="36" height="16" fill="#FF6B00" />
        <rect x="44" y="142" width="226" height="8" fill="#111111" />
        <rect x="42" y="108" width="10" height="10" fill="#111111" />
        <rect x="280" y="118" width="10" height="10" fill="#111111" />
        <text x="82" y="80" fill="#FFFFFF" font-size="10" font-family="monospace">OFFSET</text>
      `;
    case 'spacex':
      return `
        <rect x="154" y="18" width="18" height="108" fill="#D0D7DE" />
        <rect x="148" y="42" width="30" height="10" fill="#101820" />
        <rect x="146" y="74" width="34" height="10" fill="#101820" />
        <rect x="138" y="126" width="50" height="18" fill="#D0D7DE" />
        <rect x="132" y="144" width="12" height="22" fill="#FF6B00" />
        <rect x="182" y="144" width="12" height="22" fill="#FF6B00" />
        <rect x="58" y="118" width="74" height="12" fill="#D0D7DE" />
        <rect x="76" y="82" width="10" height="36" fill="#D0D7DE" />
        <text x="204" y="112" fill="#D0D7DE" font-size="15" font-family="monospace">SPACEX</text>
      `;
    case 'mattel':
      return `
        <rect x="76" y="46" width="76" height="92" fill="#FF1493" />
        <rect x="92" y="32" width="44" height="14" fill="#FFFFFF" />
        <rect x="88" y="62" width="16" height="14" fill="#FFFFFF" />
        <rect x="120" y="62" width="16" height="14" fill="#FFFFFF" />
        <rect x="88" y="90" width="16" height="14" fill="#FFFFFF" />
        <rect x="120" y="90" width="16" height="14" fill="#FFFFFF" />
        <rect x="198" y="110" width="32" height="32" fill="#FFFFFF" />
        <rect x="236" y="94" width="32" height="48" fill="#FF1493" />
        <rect x="50" y="144" width="230" height="8" fill="#111318" />
        <text x="84" y="44" fill="#FF1493" font-size="10" font-family="monospace">MATTEL</text>
      `;
    case 'common-space':
      return `
        <rect x="42" y="86" width="46" height="56" fill="#35D07F" />
        <rect x="100" y="78" width="46" height="64" fill="#FF5F1F" />
        <rect x="158" y="86" width="46" height="56" fill="#35D07F" />
        <rect x="218" y="122" width="58" height="12" fill="#111318" />
        <rect x="228" y="108" width="10" height="14" fill="#111318" />
        <rect x="258" y="108" width="10" height="14" fill="#111318" />
        <rect x="230" y="98" width="36" height="8" fill="#FF5F1F" />
        <rect x="54" y="146" width="210" height="8" fill="#111318" />
        <text x="52" y="136" fill="#1C0900" font-size="10" font-family="monospace">COMMON SPACE</text>
      `;
    case 'standing-room':
      return `
        <rect x="54" y="76" width="120" height="60" fill="#D7263D" />
        <rect x="70" y="60" width="88" height="18" fill="#FFD166" />
        <rect x="204" y="100" width="62" height="8" fill="#FFD166" />
        <rect x="196" y="110" width="78" height="10" fill="#D7263D" />
        <rect x="204" y="122" width="62" height="8" fill="#FFD166" />
        <rect x="72" y="96" width="82" height="10" fill="#26050B" />
        <rect x="72" y="112" width="82" height="10" fill="#26050B" />
        <rect x="48" y="144" width="236" height="8" fill="#111318" />
        <text x="74" y="73" fill="#26050B" font-size="10" font-family="monospace">STANDING</text>
      `;
    case 'two-guns':
      return `
        <rect x="80" y="82" width="42" height="52" fill="#00B3B8" />
        <rect x="198" y="82" width="42" height="52" fill="#00B3B8" />
        <rect x="92" y="68" width="18" height="14" fill="#F5FBFC" />
        <rect x="210" y="68" width="18" height="14" fill="#F5FBFC" />
        <rect x="122" y="96" width="22" height="18" fill="#111318" />
        <rect x="240" y="96" width="22" height="18" fill="#111318" />
        <rect x="42" y="142" width="236" height="8" fill="#00B3B8" />
        <rect x="42" y="154" width="236" height="8" fill="#F5FBFC" />
        <text x="98" y="132" fill="#F5FBFC" font-size="10" font-family="monospace">TWO SHOTS</text>
      `;
    default:
      return '';
  }
}

function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    const replacements: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&apos;',
    };
    return replacements[char] || char;
  });
}
