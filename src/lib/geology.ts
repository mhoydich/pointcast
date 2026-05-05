/**
 * Geology — UES Track 08, the ground beneath the marine layer.
 *
 * Three scales (local · national · global), eight stones paired to Nouns
 * via noun.pics seed, four field walks tied to Marine Layer locations,
 * and a small set of practices that bridge mineralogy to attention.
 *
 * "Take only photographs. Leave only ledger entries."
 */

export type Stone = {
  slug: string;
  name: string;
  mineralogy: string;
  scale: 'local' | 'national' | 'global';
  whereToFind: string;
  metaphysicalProperty: string;
  nounSeed: number; // 0–1199, maps to https://noun.pics/{seed}.svg
  pairingNote: string;
};

export const STONES: Stone[] = [
  {
    slug: 'sand-silica',
    name: 'Sand · silica',
    mineralogy: 'Wind-sorted quartz grains, ~99% SiO₂. Manhattan Beach Sand Dunes formation, Pleistocene aeolian.',
    scale: 'local',
    whereToFind: 'El Porto sand at low tide. Imperial Avenue dunes. The ground under your house if you live in El Segundo.',
    metaphysicalProperty: 'Amplification and clarity. The substrate everything else is built on. A patient material that became a circuit board only after we learned to see what it was.',
    nounSeed: 137,
    pairingNote: 'Noun 137 carries the original PointCast mainnet smoke-test mint. The mineral and the receipt rhyme.',
  },
  {
    slug: 'obsidian',
    name: 'Obsidian',
    mineralogy: 'Volcanic glass — rhyolitic lava cooled too fast to crystallize. Conchoidal fracture; sharper than surgical steel at the edge.',
    scale: 'national',
    whereToFind: 'Glass Mountain (Modoc Plateau), Mono-Inyo Craters, Coso volcanic field. None inside the radius — but the obsidian arrowheads pulled from Ballona predate the city by 5,000 years.',
    metaphysicalProperty: 'Protection, grounding, scrying mirror. A stone that asks you to look at yourself before you ask it for anything.',
    nounSeed: 7,
    pairingNote: 'Black-and-glass aesthetic. A mineral that already looks like an icon.',
  },
  {
    slug: 'serpentine',
    name: 'Serpentine',
    mineralogy: 'Hydrated magnesium silicate, formed when oceanic crust gets dragged into a subduction zone and squeezed back up. California state rock.',
    scale: 'national',
    whereToFind: 'Coast Ranges throughout California — Marin headlands, New Idria, Diablo Range. Closest exposure to the radius is in the Santa Monica Mountains backside.',
    metaphysicalProperty: 'Kundalini and earth-energy. The rock that remembers being seafloor. Asbestos-bearing varieties are reminders that not every metaphysical property is benign.',
    nounSeed: 42,
    pairingNote: 'Green-glasses Noun. The state rock under glasses tinted to match.',
  },
  {
    slug: 'granite',
    name: 'Granite',
    mineralogy: 'Coarse-grained intrusive — quartz, feldspar, mica. The Sierra Nevada batholith was assembled over ~100 million years from rising plutons.',
    scale: 'national',
    whereToFind: 'Sierra Nevada (Yosemite, Whitney). Tile facade of the Bradbury Building. The countertop in someone\'s kitchen on Whiting.',
    metaphysicalProperty: 'Stability and foundation. The mineral your civic buildings are clad in. A reminder that even bedrock was magma once.',
    nounSeed: 256,
    pairingNote: 'Cool-grey palette. The Noun looks like it could clad a courthouse.',
  },
  {
    slug: 'tourmaline',
    name: 'Tourmaline',
    mineralogy: 'Complex boron silicate. Pyroelectric — actually generates a charge when heated. Comes in every color, including bicolor "watermelon" crystals.',
    scale: 'national',
    whereToFind: 'Pala District, San Diego County (~120mi from El Segundo). The Stewart Mine has been open since the 1890s.',
    metaphysicalProperty: 'Protection and "electric" energy — and uniquely, this metaphysical claim is partly literal. Tourmaline really does generate an electrical charge under temperature change. The folklore got there first.',
    nounSeed: 333,
    pairingNote: 'Pink/multi-color Noun. A stone that is its own rainbow.',
  },
  {
    slug: 'labradorite',
    name: 'Labradorite',
    mineralogy: 'Plagioclase feldspar with internal lamellae that interfere with light to produce labradorescence — that flash of blue/gold/green/copper.',
    scale: 'global',
    whereToFind: 'Labrador (the type locality). Madagascar. Finland. A few jewelry shops on Main Street that did not ask where the stone came from.',
    metaphysicalProperty: 'Aurora and transformation. The stone that hides until it is held at the right angle. A small reminder that some things only show themselves to attention.',
    nounSeed: 512,
    pairingNote: 'Iridescent palette. A Noun that looks different the longer you look.',
  },
  {
    slug: 'hematite',
    name: 'Hematite',
    mineralogy: 'Iron oxide. Earth\'s Banded Iron Formations were laid down 2.5 billion years ago when cyanobacteria first oxygenated the ocean — the stone that records the Great Oxidation Event.',
    scale: 'global',
    whereToFind: 'Minnesota Iron Range, Western Australia, Brazil. And on Mars, where it gives the planet its color.',
    metaphysicalProperty: 'Grounding and blood-iron resonance. The mineral whose name shares a root with hemoglobin. The first time the Earth nearly killed itself with its own success was an iron oxide event.',
    nounSeed: 666,
    pairingNote: 'Red/dark palette. Iron and rust as a Noun.',
  },
  {
    slug: 'calcite',
    name: 'Calcite',
    mineralogy: 'Calcium carbonate. Limestone is mostly biogenic — fossilized plankton and reef. Cement (the binder under LAX runways) is calcined limestone.',
    scale: 'local',
    whereToFind: 'Every concrete sidewalk in El Segundo. Every coastline cliff with white bands. The mineral your bones are not made of but rhyme with.',
    metaphysicalProperty: 'Clearing and light amplification. Iceland-spar calcite literally doubles whatever you look at through it (double refraction). A stone that taught optics to physicists.',
    nounSeed: 888,
    pairingNote: 'White/light palette. The Noun as plankton-fossil archive.',
  },
];

export type Scale = {
  level: 'local' | 'national' | 'global';
  label: string;
  span: string;
  features: string[];
};

export const GEOLOGICAL_SCALES: Scale[] = [
  {
    level: 'local',
    label: '25-mile radius',
    span: 'Last ~2 million years; visible from a bench.',
    features: [
      'Manhattan Beach Sand Dunes formation — Pleistocene aeolian deposits, the relict dunes our houses sit on.',
      'Ballona Wetlands estuarine sediment — the river\'s memory before LAX.',
      'Palos Verdes uplifted marine terraces — visible from El Porto on a clear day; each terrace is a former sea level.',
      'LAX bluffs — Pleistocene sandstone, slowly eroding into the Pacific.',
      'Newport–Inglewood Fault — runs north–south through the radius; the ground is not metaphor.',
    ],
  },
  {
    level: 'national',
    label: 'California',
    span: 'Last ~250 million years; visible from a road trip.',
    features: [
      'Sierra Nevada batholith — granite plutons assembled over 100 million years.',
      'Coast Ranges — Franciscan mélange, accreted seafloor and ocean-island fragments scraped off a subducting slab.',
      'San Andreas Fault — Pacific Plate sliding north against the North American Plate at ~35 mm/year.',
      'Channel Islands — drowned summits of the Transverse Range; sea-level rise is the editor.',
      'Mojave volcanic field — Pisgah, Amboy, the lava that did not become Mount St. Helens.',
    ],
  },
  {
    level: 'global',
    label: 'The Earth and its company',
    span: '4.5 billion years; visible from orbit and from imagination.',
    features: [
      'Pacific Ring of Fire — the subduction trench-and-arc system El Segundo is one quiet edge of.',
      'Banded Iron Formations (2.5 Bya) — Earth\'s oxygen catastrophe written in rust layers.',
      'Pangaea breakup (~200 Mya) — the moment the Atlantic began.',
      'The Anthropocene strata — plastic, fly ash, concrete, and Cs-137 in sediment cores from 1950 onward.',
      'Mars hematite plains — geology continues without us, on a planet we are sending rovers to.',
    ],
  },
];

export type FieldWalk = {
  slug: string; title: string; place: string;
  read: string; bring: string; take: string;
};

export const FIELD_WALKS: FieldWalk[] = [
  { slug: 'el-porto-sand-layers', title: 'Read the sand layers', place: 'El Porto Beach at low tide', read: 'Look for heavy-mineral concentrations (the dark bands of magnetite and ilmenite the waves sort by density). Read the cross-bedding in the dune toe.', bring: 'A magnet, a phone camera, a sharpened sense of patience.', take: 'A photograph. Nothing else.' },
  { slug: 'imperial-pleistocene-dune', title: 'Stand on a Pleistocene dune', place: 'Imperial Avenue overlook, top of the dunes', read: 'You are standing on aeolian sand that arrived ~10,000–125,000 years ago. The Pacific was twenty miles further out then.', bring: 'A jacket. The marine layer rolls in cold.', take: 'A note about what you imagine the view looked like at the Last Glacial Maximum.' },
  { slug: 'palos-verdes-uplift', title: 'Read the Palos Verdes uplift', place: 'Hilltop Park, looking south toward the peninsula', read: 'Each terrace on the peninsula is a former sea level, raised by tectonic uplift faster than the ocean could erode it.', bring: 'Binoculars if you have them.', take: 'A count of distinct terrace surfaces you can see.' },
  { slug: 'vista-del-mar-cliff-retreat', title: 'See active sea-cliff retreat', place: 'Vista del Mar bluffs, walking south from Dockweiler', read: 'The bluff face is losing inches per year. Notice fresh exposures, slumped vegetation, the line where the road has been moved inland over decades.', bring: 'Sturdy shoes; do not approach the edge.', take: 'A photograph of one fresh exposure for the field-walk log.' },
];

export const GEOLOGY_PRACTICES = [
  { name: 'Stone in pocket', detail: 'Pick a stone from a place inside the radius. Carry it for one week. Return it to within ten feet of where you found it. Notice what changed in your attention.' },
  { name: 'Sit with stone', detail: 'For one Marine Layer week, sit your daily 10 minutes with a single named stone in your hand. Do not think about it. Just hold it.' },
  { name: 'Read the layer', detail: 'On any cliff, sand bank, or road cut inside the radius, spend ten minutes reading the visible stratigraphy as if it were a paragraph written by time. Younger above, older below.' },
];

export const GEOLOGY_PRINCIPLES = [
  'The ground is older than the meditation. Sit on it accordingly.',
  'A stone\'s metaphysical property is half its mineralogy and half the human trying to listen. Honor both halves.',
  'Local stones over imported crystals. Sand from El Porto outranks rose quartz from Madagascar for our purposes.',
  'Take only photographs. Leave only ledger entries. The radius is a museum without a gift shop.',
  'The Newport–Inglewood Fault runs through the radius. The ground is not metaphor.',
  'Time is the rare material here. A bench is a year of stewardship; a granite ridge is one hundred million.',
  'Nouns are stones too. Each one we pair with a mineral is a way of saying: this object has properties we are listening for.',
];
