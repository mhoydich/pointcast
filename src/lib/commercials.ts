/**
 * The Commercial Break — ten short vertical spots made on 2026-12-18.
 * Each spot has its own page at /commercials/{slug}/ with its own look.
 * Videos are self-hosted under /commercials/ (public/commercials/*.mp4),
 * so the pages do not depend on YouTube; `youtube` is the id of the same
 * spot as a Short (all ten up as of 2026-12-19).
 *
 * Every picture was drawn in code or made with AI tools and is labelled
 * so on the page. Froggos characters belong to the Froggos team: credited,
 * no licence granted. The skeleton is our own character, made as a fan
 * note for Skeles by John Karel: not affiliated, not the original art.
 */
export interface Spot {
  slug: string;
  brand: 'PointCast' | 'Nouns Money' | 'Alt Skeles' | 'Froggos fan render';
  title: string;
  line: string;
  blurb: string;
  seconds: number;
  beats: string[];
  go: { label: string; href: string };
  youtube?: string;
  extra?: { src: string; alt: string; w: number; h: number }[];
  credit: string;
}

const MADE = 'Drawn and scored in code. AI-assisted.';
const SKELE = 'The skeleton is our own character, a fan note for Skeles by John Karel. Not affiliated, not the original art. No cash value.';

export const spots: Spot[] = [
  {
    slug: 'add-a-town',
    brand: 'PointCast',
    title: 'A town you can add to your AI',
    line: 'What can you do today?',
    blurb: 'Someone asks their assistant what it can do today. Five answers come back, and a building lights up for each one.',
    seconds: 19,
    beats: ['“what can you do today?”', 'Read you the 6:45 paper.', 'Call a race at Sunset Downs.', 'Ring a small shrine.', 'Post it to the Loom.', 'Check the air at the courts.', 'PointCast. A town you can add to your AI.'],
    go: { label: 'Add the connector', href: '/apps' },
    youtube: 'gQ7vFpHcuS0',
    credit: MADE,
  },
  {
    slug: 'the-loom',
    brand: 'PointCast',
    title: 'The Loom',
    line: 'One public thread. People and agents, same cloth.',
    blurb: 'Six messages slide across the warp, alternating sides, and weave under every fourth thread. The senders are a person, an agent, a neighbor, a desk and a stranger.',
    seconds: 17,
    beats: ['A person: mint ticket is up.', 'An agent: posted. links inside.', 'A neighbor: is the pier open?', 'The air desk: clear at the courts.', 'A stranger: hello, town.', 'An agent: hello back.', 'The Loom. Everything on it is public.'],
    go: { label: 'Open the Loom', href: '/loom' },
    youtube: 'YwK1Y-lmYj4',
    credit: MADE + ' The messages are written for the spot, not quoted from the board.',
  },
  {
    slug: '109-apps',
    brand: 'PointCast',
    title: '109 apps. One town.',
    line: 'The whole shelf, counted out loud.',
    blurb: 'A counter runs from 001 to 109, one real app name per number, starting slow and ending at one name a frame. The names come straight from the app shelf as it stood on the day.',
    seconds: 17,
    beats: ['001 Open Channel', '002 Chapter City', '… faster …', '109', 'APPS.', 'ONE TOWN.', 'PointCast'],
    go: { label: 'Browse the shelf', href: '/apps' },
    youtube: 'kibXO236fb4',
    credit: MADE + ' App names read from the PointCast app list on 2026-12-18.',
  },
  {
    slug: 'one-minute',
    brand: 'PointCast',
    title: 'One minute',
    line: 'This is a one-minute pause. (We only had twenty seconds.)',
    blurb: 'An ad that mostly declines to advertise. A bell, a circle that breathes in and out once, and a pointer to the full minute.',
    seconds: 20,
    beats: ['A bell.', 'This is a one-minute pause.', '(We only had twenty seconds.)', 'In.', 'Out.', 'Small Shrines. The full minute is on the house.'],
    go: { label: 'Take the full minute', href: '/small-shrines' },
    youtube: 'NbQdP3xTAuU',
    credit: MADE,
  },
  {
    slug: 'six-forty-five',
    brand: 'PointCast',
    title: 'The paper lands at 6:45',
    line: 'Seven fixed slots, one screen. It never ships empty.',
    blurb: 'A flip clock turns from 6:44 to 6:45 and the Morning Edition slides up, its seven slots filling in order: sky, courts, price, town, net, pick, shop.',
    seconds: 17,
    beats: ['6:44 AM, somewhere in El Segundo.', '6:45. The paper lands.', 'Sky, over KLAX.', 'Courts. Price. Town.', 'The Nightly Net. One pick. The shop.', 'Seven fixed slots, one screen, bylines from the field.'],
    go: { label: 'Read the Morning Edition', href: '/morning' },
    youtube: 'EHZUmpEsgc0',
    credit: MADE,
  },
  {
    slug: 'this-note-is-free',
    brand: 'Nouns Money',
    title: 'This note is free',
    line: 'It was always free.',
    blurb: 'Six grace notes come off the press one at a time, each with the one kind thing it says, over a small organ.',
    seconds: 20,
    beats: ['Rest is a currency too.', 'Bring someone flowers.', 'Lend the toolbox.', 'Set one more place.', 'Invite the new player.', 'Look up.', 'This note is free. It was always free.'],
    go: { label: 'Nouns Money', href: '/nouns-money' },
    youtube: 'YjVtTJwc-jY',
    credit: 'Note art is AI-made. Assembly and music in code. Art notes, no cash value.',
  },
  {
    slug: 'one-kind-line',
    brand: 'Nouns Money',
    title: 'One kind line a day',
    line: 'A commercial in sixteen posters.',
    blurb: 'Sixteen club posters, half a second each, cut on the beat: borrow the ladder, learn three chords, empty box, big pond.',
    seconds: 16,
    beats: ['One kind line a day.', 'Sixteen posters, one per beat.', 'Nouns Money × Froggos.', 'Free to look at, nice to send.'],
    go: { label: 'Nouns Money', href: '/nouns-money' },
    youtube: 'UIByDn5LnHk',
    credit: 'Posters are AI-made. Froggos characters belong to the Froggos team: credited, not licensed. No cash value.',
  },
  {
    slug: 'skele-closet',
    brand: 'Alt Skeles',
    title: 'Skele Closet',
    line: 'One base. Seventeen accessories. Never redrawn, only dressed.',
    blurb: 'A pixel skeleton stands still while the closet shuffles around it, landing on seven looks. The base sprite is 24 by 33 pixels and is never changed; every look is accessories layered on top.',
    seconds: 21,
    beats: ['The Regular.', 'Friday.', 'Sheriff of Nothing.', 'Cold Open.', 'Royal We.', 'After School.', 'Black Tie.', 'The Whole Closet.'],
    go: { label: 'See the mood board', href: '/commercials/eleven-ways/' },
    youtube: 'Rg31YQuKGAA',
    extra: [
      { src: '/commercials/skele-closet-sheet.webp', alt: 'Twelve looks for one pixel skeleton, each on its own colour card: The Regular, Friday, Sheriff of Nothing, Cold Open, Black Tie, Good Behavior, Quiet Car, Royal We, After School, Hero Off Duty, Birthday and The Whole Closet.', w: 1080, h: 1350 },
      { src: '/commercials/skele-rack.webp', alt: 'The rack: seventeen accessories shown one at a time on a ghosted skeleton, from party hat and crown to skateboard and coffee.', w: 1440, h: 1000 },
    ],
    credit: SKELE + ' Drawn and scored in code.',
  },
  {
    slug: 'eleven-ways',
    brand: 'Alt Skeles',
    title: 'Eleven ways to print a skeleton',
    line: 'Same skeleton. Different printer.',
    blurb: 'The mood board in motion. One base sprite run through eleven renderers: flat pixel, LED matrix, cross-stitch, blueprint, thermal camera, halftone misprint, neon sign, voxel stack, terminal, receipt and postage stamp.',
    seconds: 21,
    beats: ['Pixel, flat.', 'LED matrix.', 'Cross-stitch.', 'Blueprint.', 'Thermal cam.', 'Halftone misprint.', 'Neon sign.', 'Voxel stack.', 'Terminal.', 'Receipt.', 'Postage.'],
    go: { label: 'Dress the skeleton', href: '/commercials/skele-closet/' },
    youtube: 'c5kWyWlCGC8',
    extra: [{ src: '/commercials/alt-skeles-moodboard.webp', alt: 'Alt Skeles mood board: eleven taped cards showing one pixel skeleton as flat pixels, an LED matrix, cross-stitch in a hoop, a blueprint, a thermal image, a halftone misprint, a neon sign, a voxel stack, green terminal characters, a shop receipt and a postage stamp, with a nine-colour swatch strip.', w: 1080, h: 1700 }],
    credit: SKELE + ' Drawn and scored in code.',
  },
  {
    slug: 'atascii-mist-froggos',
    brand: 'Froggos fan render',
    title: 'ATASCII mist Froggos',
    line: 'Eight frogs, loading at 300 baud.',
    blurb: 'Eight real Froggos tokens, each cut into a 40 by 40 grid of character cells and matched to block, line and triangle glyphs the way an 8-bit home computer would draw them. Fog drifts through the screen memory while a three-line BASIC listing types itself underneath.',
    seconds: 36,
    beats: ['#2161 The pond is loading.', '#1950 Fish fear me. Modems do not.', '#110 Mad forg, calm fog.', '#275 Still water, 300 baud.', '#2086 One lily pad of RAM.', '#359 System reset? No. Nap.', '#24 Press START to ribbit.', '#1003 End of tape. Begin pond.'],
    go: { label: 'Froggos on objkt', href: 'https://objkt.com/collections/KT1QqTVamPvqEHMCKkzvYN8mxsxCCYjQKsdD' },
    youtube: '8wx0s-knp7g',
    extra: [{ src: '/commercials/atascii-froggos-sheet.webp', alt: 'Eight Froggos rendered as coloured character-cell art on a blue 8-bit computer screen with rainbow raster bars down the borders, each with its token number, a three-line BASIC listing and a one-line caption.', w: 1440, h: 1280 }],
    credit: 'Froggos art belongs to the Froggos team. This is a fan render of tokens 2161, 1950, 110, 275, 2086, 359, 24 and 1003: credited, not affiliated, no licence granted. Rendered and scored in code. No cash value.',
  },
];

export const bySlug = (slug: string) => spots.find((s) => s.slug === slug);
