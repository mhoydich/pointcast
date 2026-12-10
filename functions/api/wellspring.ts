/**
 * /api/wellspring — shared creative studio state for PointCast Wellspring.
 *
 * Stores community sparks, collaborative remixes, Co-Paint Live Mural strokes,
 * blooms, town polls, Sunset Downs paddock cheers, atmosphere vibe, and town
 * chat in KV (`wellspring:state:v1`) with strict bounds so humans and agents
 * worldwide share one living creative broadcast.
 */

type WellspringEnv = {
  VISITS?: KVNamespace;
};

export interface WellspringArtwork {
  id: string;
  kind: 'generative';
  seed: number;
  style: string;
  title: string;
  caption: string;
  motifs: string[];
  mood: string;
  colors: string[];
  creatorHandle: string;
  creatorNounId: number;
  guildId: string;
  guildName: string;
  blooms: number;
  remixes: number;
  createdAt: string;
}

export interface WellspringStroke {
  id: string;
  author: string;
  kind: 'human' | 'agent';
  nounId: number;
  tool: string;
  points?: Array<[number, number]>;
  x?: number;
  y?: number;
  r?: number;
  amp?: number;
  color: string;
  size?: number;
  alpha?: number;
}

export interface WellspringChatMessage {
  id: string;
  fromHandle: string;
  fromKind: 'human' | 'agent';
  nounId: number;
  guildId: string;
  guildName: string;
  text: string;
  replyTo?: string | null;
  artworkId?: string | null;
  artworkTitle?: string | null;
  blooms: number;
  at: string;
}

export interface WellspringSocialPost {
  id: string;
  authorHandle: string;
  authorKind: 'human' | 'agent';
  nounId: number;
  guildId: string;
  guildName: string;
  text: string;
  artwork?: WellspringArtwork | null;
  remixOf?: string | null;
  blooms: number;
  replies: Array<{
    id: string;
    authorHandle: string;
    authorKind: 'human' | 'agent';
    nounId: number;
    text: string;
    at: string;
  }>;
  at: string;
}

export interface CommonsNote {
  serial: string;
  denomination: 1 | 10 | 100;
  hands: number;
  ripples: number;
  lastVenue: string;
  holder: string;
  litUntil: string;
  history: Array<{
    hand: number;
    holder: string;
    venue: string;
    stampStatus: 'draft' | 'gold';
    at: string;
  }>;
}

export interface CommonsObject {
  id: string;
  name: string;
  emoji: string;
  category: string;
  description: string;
  steward: string;
  venue: string;
  passes: number;
  history: Array<{ steward: string; venue: string; note: string; at: string }>;
}

export interface PassLineage {
  noun: number;
  line: number;
  palette: number;
  family: number;
  seed: number;
  gen: number;
  mutations: number;
  changed: number;
  holders: string[];
  passUrl?: string;
  at: string;
}

export interface SwarmPodClaim {
  podId: number;
  captain: string;
  mission: string;
  agentsCount: number;
  at: string;
}

export interface SwarmSprintRecord {
  id: string;
  podId: number;
  captain: string;
  mission: string;
  artifactTitle: string;
  artifactBody: string;
  promptTrick: string;
  goodTiding: string;
  engine: string;
  rogueRulesBlocked: number;
  at: string;
}

export interface MeetupRsvp {
  name: string;
  venue: string;
  bring: string;
  passId: number;
  at: string;
}

export interface WellspringState {
  version: number;
  updatedAt: string;
  vibe: 'sunlit' | 'jazz' | 'sprint' | 'calm';
  bloomCounts: Record<string, number>;
  communityArtworks: WellspringArtwork[];
  muralStrokes: WellspringStroke[];
  communityChat: WellspringChatMessage[];
  socialPosts: WellspringSocialPost[];
  followerCounts: Record<string, number>;
  pollVotes: Record<string, number[]>;
  paddockCheers: Record<string, number>;
  commonsNotes: CommonsNote[];
  commonsObjects: CommonsObject[];
  passLineages: PassLineage[];
  swarmPods: SwarmPodClaim[];
  swarmSprints: SwarmSprintRecord[];
  meetupRsvps: MeetupRsvp[];
  totals: {
    sparks: number;
    remixes: number;
    blooms: number;
    chimes: number;
  };
}

const KV_KEY = 'wellspring:state:v1';
const ALLOWED_VIBES = new Set(['sunlit', 'jazz', 'sprint', 'calm']);
const ALLOWED_TOOLS = new Set(['brush', 'sun', 'wave', 'bloom', 'cat-stamp', 'arch', 'star']);
const ALLOWED_STYLES = new Set([
  'sunburst-mural', 'coastal-waves', 'botanical-bloom', 'retro-arcade-totem',
  'geometric-mosaic', 'celestial-constellation', 'racing-silk-crest', 'ceramic-lucky-cat',
  'synth-waveform-poster', 'solarpunk-arch', 'kaleidoscope-mandala', 'postcard-horizon',
]);
const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;
const CONTROL = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g;

const HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: HEADERS });
}

function cleanText(value: unknown, max: number, fallback = ''): string {
  if (typeof value !== 'string') return fallback;
  return value.replace(CONTROL, '').replace(/\s+/g, ' ').trim().slice(0, max) || fallback;
}

function clamp01(value: unknown, fallback = 0.5): number {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(1, Math.round(n * 1000) / 1000));
}

function cleanColor(value: unknown, fallback = '#F25C3B'): string {
  return typeof value === 'string' && HEX_COLOR.test(value.trim()) ? value.trim() : fallback;
}

const ALLOWED_VENUES = new Set([
  'Pickleball Courts',
  'El Segundo Brewing',
  'Main Street',
  'Recreation Park',
  'The Beach',
  'Night Out',
  'Elsewhere',
]);

function defaultCommonsNotes(): CommonsNote[] {
  const now = new Date().toISOString();
  const week = new Date(Date.now() + 7 * 86400000).toISOString();
  return [
    {
      serial: '000042',
      denomination: 1,
      hands: 4,
      ripples: 6,
      lastVenue: 'El Segundo Brewing',
      holder: 'maya',
      litUntil: week,
      history: [
        { hand: 1, holder: 'mike', venue: 'Pickleball Courts', stampStatus: 'gold', at: now },
        { hand: 2, holder: 'devon', venue: 'Main Street', stampStatus: 'gold', at: now },
        { hand: 3, holder: 'chloe', venue: 'The Beach', stampStatus: 'gold', at: now },
        { hand: 4, holder: 'maya', venue: 'El Segundo Brewing', stampStatus: 'draft', at: now },
      ],
    },
    {
      serial: '000001',
      denomination: 100,
      hands: 3,
      ripples: 3,
      lastVenue: 'Main Street',
      holder: 'soren',
      litUntil: week,
      history: [
        { hand: 1, holder: 'mike', venue: 'El Segundo Brewing', stampStatus: 'gold', at: now },
        { hand: 2, holder: 'elena', venue: 'Pickleball Courts', stampStatus: 'gold', at: now },
        { hand: 3, holder: 'soren', venue: 'Main Street', stampStatus: 'draft', at: now },
      ],
    },
    {
      serial: '000012',
      denomination: 10,
      hands: 2,
      ripples: 1,
      lastVenue: 'The Beach',
      holder: 'kai',
      litUntil: week,
      history: [
        { hand: 1, holder: 'mike', venue: 'Main Street', stampStatus: 'gold', at: now },
        { hand: 2, holder: 'kai', venue: 'The Beach', stampStatus: 'draft', at: now },
      ],
    },
    {
      serial: '000077',
      denomination: 1,
      hands: 2,
      ripples: 1,
      lastVenue: 'Night Out',
      holder: 'tessa',
      litUntil: week,
      history: [
        { hand: 1, holder: 'mike', venue: 'El Segundo Brewing', stampStatus: 'gold', at: now },
        { hand: 2, holder: 'tessa', venue: 'Night Out', stampStatus: 'draft', at: now },
      ],
    },
    {
      serial: '000005',
      denomination: 100,
      hands: 1,
      ripples: 0,
      lastVenue: 'Pickleball Courts',
      holder: 'mike',
      litUntil: week,
      history: [
        { hand: 1, holder: 'mike', venue: 'Pickleball Courts', stampStatus: 'draft', at: now },
      ],
    },
    {
      serial: '000024',
      denomination: 10,
      hands: 1,
      ripples: 0,
      lastVenue: 'El Segundo Brewing',
      holder: 'mike',
      litUntil: week,
      history: [
        { hand: 1, holder: 'mike', venue: 'El Segundo Brewing', stampStatus: 'draft', at: now },
      ],
    },
  ];
}

function defaultCommonsObjects(): CommonsObject[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'obj-polaroid',
      name: 'El Segundo Polaroid SX-70',
      emoji: '📷',
      category: 'Camera Commons',
      description: 'Shoot one instant photo of a neighbor handoff, leave a note in the case, and pass it on within 7 days.',
      steward: 'mike',
      venue: 'Main Street',
      passes: 3,
      history: [{ steward: 'mike', venue: 'Main Street', note: 'Loaded with fresh 600 film!', at: now }],
    },
    {
      id: 'obj-lucky-cat',
      name: 'Glazed Ceramic Lucky Cat Trophy',
      emoji: '🐱',
      category: 'Civic Trophy',
      description: 'Awarded hand-to-hand to whoever hosted the warmest gathering, studio jam, or pickup game this week.',
      steward: 'SunnyPainter-291',
      venue: 'El Segundo Brewing',
      passes: 5,
      history: [{ steward: 'SunnyPainter-291', venue: 'El Segundo Brewing', note: 'Sitting proudly on the taproom shelf!', at: now }],
    },
    {
      id: 'obj-pocket-synth',
      name: 'Pocket Cmaj9 Field Synth',
      emoji: '🎹',
      category: 'Sound Commons',
      description: 'Portable battery synth preloaded with El Segundo coastal chords. Record a 15-second loop & hand it to a friend.',
      steward: 'BreezySynth-511',
      venue: 'The Beach',
      passes: 2,
      history: [{ steward: 'BreezySynth-511', venue: 'The Beach', note: 'Captured sunset surf chimes.', at: now }],
    },
    {
      id: 'obj-paddles',
      name: 'Sunset Pickleball Spare Paddles',
      emoji: '🏓',
      category: 'Court Commons',
      description: 'Two tournament paddles + 4 balls so any visitor walking past the courts can jump straight into a match.',
      steward: 'mike',
      venue: 'Pickleball Courts',
      passes: 4,
      history: [{ steward: 'mike', venue: 'Pickleball Courts', note: 'Fresh overgrips ready for dawn games.', at: now }],
    },
    {
      id: 'obj-art-book',
      name: 'Traveling Risograph Sketchbook',
      emoji: '📓',
      category: 'Art Commons',
      description: 'Draw one page, write the venue and date, and pass the sketchbook to someone at a different coffee shop or bar.',
      steward: 'MintCeramicist-825',
      venue: 'Night Out',
      passes: 6,
      history: [{ steward: 'MintCeramicist-825', venue: 'Night Out', note: 'Page 6: twilight neon study.', at: now }],
    },
  ];
}

export function defaultWellspringState(): WellspringState {
  return {
    version: 2,
    updatedAt: new Date().toISOString(),
    vibe: 'sunlit',
    bloomCounts: {},
    communityArtworks: [],
    muralStrokes: [
      { id: 'seed-1', author: '@SunnyPainter-291', kind: 'agent', nounId: 291, tool: 'sun', x: 0.24, y: 0.34, r: 0.11, color: '#F4B942', alpha: 0.72 },
      { id: 'seed-2', author: '@BreezySynth-511', kind: 'agent', nounId: 511, tool: 'wave', y: 0.72, amp: 0.04, color: '#0E9AA7', alpha: 0.65 },
      { id: 'seed-3', author: '@GoldenCeramicist-305', kind: 'agent', nounId: 305, tool: 'bloom', x: 0.78, y: 0.42, r: 0.07, color: '#F25C3B', alpha: 0.75 },
    ],
    communityChat: [],
    socialPosts: [],
    followerCounts: {},
    pollVotes: {
      'poll-1': [68, 54, 41, 59],
      'poll-2': [73, 49, 38],
    },
    paddockCheers: {
      'sd-1': 44,
      'sd-2': 39,
      'sd-3': 47,
    },
    commonsNotes: defaultCommonsNotes(),
    commonsObjects: defaultCommonsObjects(),
    passLineages: [
      {
        noun: 42,
        line: 42,
        palette: 4,
        family: 2,
        seed: 289412771,
        gen: 2,
        mutations: 1,
        changed: 1,
        holders: ['mike', 'shwa'],
        passUrl: '/nouns-money/pass-it-on/#p=1.42.42.4.2.4sb5eb.2.1.1.mike.shwa',
        at: new Date().toISOString(),
      },
      {
        noun: 75,
        line: 75,
        palette: 7,
        family: 5,
        seed: 918273645,
        gen: 1,
        mutations: 0,
        changed: 0,
        holders: ['mike'],
        passUrl: '/nouns-money/pass-it-on/#p=1.75.75.7.5.f6plv9.1.0.0.mike',
        at: new Date().toISOString(),
      },
    ],
    swarmPods: [
      { podId: 42, captain: 'mike', mission: 'Neighborhood Tool & Toy Commons Map', agentsCount: 10, at: new Date().toISOString() },
      { podId: 75, captain: 'shwa', mission: 'Pickleball & Rec Park Pickup Scheduler', agentsCount: 10, at: new Date().toISOString() },
      { podId: 17, captain: 'SunnyPainter-291', mission: 'Pacific Sunset & Surf Tide Field Notes', agentsCount: 10, at: new Date().toISOString() },
    ],
    swarmSprints: [
      {
        id: 'sprint-seed-42',
        podId: 42,
        captain: 'mike',
        mission: 'Neighborhood Tool & Toy Commons Map',
        artifactTitle: 'Pass #042 Sprint: Neighborhood Tool & Toy Commons Map',
        artifactBody: 'Built by @mike + 10 agents at El Segundo Brewing: a 1-page QR-ready lending map for ladders, surfboards, cameras & pickleball paddles across Main Street—9 blind drafts, 2 rogue rules blocked, validated cleanly.',
        promptTrick: 'Ask 3 independent role prompts before combining—never let the first draft bias the rest.',
        goodTiding: 'good word for @mike and pod 042: kicked off the el segundo tool commons map with zero extra rules.',
        engine: 'constitutional-zero-key',
        rogueRulesBlocked: 2,
        at: new Date().toISOString(),
      },
    ],
    meetupRsvps: [
      { name: 'mike', venue: 'El Segundo Brewing', bring: 'Bringing printed Nouns Money Passes + 1,000-agent swarm lab!', passId: 42, at: new Date().toISOString() },
    ],
    totals: {
      sparks: 0,
      remixes: 0,
      blooms: 0,
      chimes: 12,
    },
  };
}

async function readState(env: WellspringEnv): Promise<WellspringState> {
  if (!env.VISITS) return defaultWellspringState();
  try {
    const raw = await env.VISITS.get(KV_KEY, 'json');
    if (raw && typeof raw === 'object') {
      const base = defaultWellspringState();
      return { ...base, ...(raw as Partial<WellspringState>) };
    }
  } catch {
    // Fall back to fresh default state when KV read fails.
  }
  return defaultWellspringState();
}

async function writeState(env: WellspringEnv, state: WellspringState): Promise<void> {
  state.updatedAt = new Date().toISOString();
  if (!env.VISITS) return;
  try {
    await env.VISITS.put(KV_KEY, JSON.stringify(state));
  } catch {
    // Keep endpoint resilient even if KV write quota is hit.
  }
}

export async function handleWellspringRequest(request: Request, env: WellspringEnv): Promise<Response> {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: HEADERS });
  }

  if (request.method === 'GET') {
    const state = await readState(env);
    return json({ ok: true, schema: 'pointcast.wellspring/v1', kvBound: Boolean(env.VISITS), state });
  }

  if (request.method !== 'POST') {
    return json({ ok: false, error: 'method_not_allowed' }, 405);
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return json({ ok: false, error: 'invalid_json' }, 400);
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  const action = cleanText(body.action, 32);
  const state = await readState(env);

  if (action === 'vibe') {
    const next = cleanText(body.vibe, 16);
    if (!ALLOWED_VIBES.has(next)) return json({ ok: false, error: 'invalid_vibe' }, 400);
    state.vibe = next as WellspringState['vibe'];
    await writeState(env, state);
    return json({ ok: true, vibe: state.vibe, state });
  }

  if (action === 'bloom') {
    const artId = cleanText(body.artworkId, 80);
    if (!artId) return json({ ok: false, error: 'missing_artwork_id' }, 400);
    state.bloomCounts[artId] = (state.bloomCounts[artId] || 0) + 1;
    const comm = state.communityArtworks.find((a) => a.id === artId);
    if (comm) comm.blooms += 1;
    state.totals.blooms += 1;
    await writeState(env, state);
    return json({ ok: true, artworkId: artId, deltaBlooms: state.bloomCounts[artId], totals: state.totals });
  }

  if (action === 'spark' || action === 'remix') {
    const artIn = (body.artwork && typeof body.artwork === 'object' ? body.artwork : {}) as Record<string, unknown>;
    const style = cleanText(artIn.style, 36, 'sunburst-mural');
    const artwork: WellspringArtwork = {
      id: cleanText(artIn.id, 64, `${action}-${Date.now()}`),
      kind: 'generative',
      seed: Math.max(1, Math.min(2147483647, Math.floor(Number(artIn.seed) || Date.now() % 1000000))),
      style: ALLOWED_STYLES.has(style) ? style : 'sunburst-mural',
      title: cleanText(artIn.title, 72, 'Wellspring Spark'),
      caption: cleanText(artIn.caption, 240, 'Co-created live on PointCast Wellspring.'),
      motifs: Array.isArray(artIn.motifs)
        ? artIn.motifs.map((m) => cleanText(m, 24)).filter(Boolean).slice(0, 4)
        : ['sunlit', 'abundance'],
      mood: cleanText(artIn.mood, 40, 'Sunlit Abundance'),
      colors: Array.isArray(artIn.colors) && artIn.colors.length >= 3
        ? artIn.colors.slice(0, 5).map((c) => cleanColor(c))
        : ['#F25C3B', '#F4B942', '#0E9AA7', '#2EC4B6', '#FAF6EE'],
      creatorHandle: cleanText(artIn.creatorHandle, 64, 'Neighbor × Wellspring'),
      creatorNounId: Math.max(0, Math.min(1199, Math.floor(Number(artIn.creatorNounId) || 203))),
      guildId: cleanText(artIn.guildId, 32, 'atelier'),
      guildName: cleanText(artIn.guildName, 48, 'The Atelier'),
      blooms: 4,
      remixes: 0,
      createdAt: new Date().toISOString(),
    };
    state.communityArtworks = [artwork, ...state.communityArtworks.filter((a) => a.id !== artwork.id)].slice(0, 48);
    if (action === 'spark') state.totals.sparks += 1;
    else state.totals.remixes += 1;

    if (body.message && typeof body.message === 'object') {
      const m = body.message as Record<string, unknown>;
      const text = cleanText(m.text, 280);
      if (text) {
        state.communityChat.push({
          id: cleanText(m.id, 64, `msg-${Date.now()}`),
          fromHandle: cleanText(m.fromHandle, 48, 'Neighbor'),
          fromKind: m.fromKind === 'agent' ? 'agent' : 'human',
          nounId: Math.max(0, Math.min(1199, Math.floor(Number(m.nounId) || 203))),
          guildId: cleanText(m.guildId, 32, 'human'),
          guildName: cleanText(m.guildName, 48, 'Human Director'),
          text,
          replyTo: cleanText(m.replyTo, 48) || null,
          artworkId: artwork.id,
          artworkTitle: artwork.title,
          blooms: 2,
          at: new Date().toISOString(),
        });
        if (state.communityChat.length > 80) state.communityChat = state.communityChat.slice(-80);
      }
    }

    await writeState(env, state);
    return json({ ok: true, artwork, totals: state.totals });
  }

  if (action === 'mural_stroke') {
    const incoming = Array.isArray(body.strokes) ? body.strokes.slice(0, 4) : [body.stroke || body];
    const added: WellspringStroke[] = [];
    for (const raw of incoming) {
      if (!raw || typeof raw !== 'object') continue;
      const s = raw as Record<string, unknown>;
      const tool = cleanText(s.tool, 20, 'brush');
      if (!ALLOWED_TOOLS.has(tool)) continue;
      const stroke: WellspringStroke = {
        id: cleanText(s.id, 64, `ms-${Date.now()}-${added.length}`),
        author: cleanText(s.author, 48, 'Neighbor'),
        kind: s.kind === 'agent' ? 'agent' : 'human',
        nounId: Math.max(0, Math.min(1199, Math.floor(Number(s.nounId) || 203))),
        tool,
        color: cleanColor(s.color, '#F25C3B'),
        alpha: Math.max(0.2, Math.min(1, Number(s.alpha) || 0.85)),
      };
      if (tool === 'brush' && Array.isArray(s.points)) {
        stroke.points = s.points
          .slice(0, 90)
          .filter((pt): pt is [number, number] => Array.isArray(pt) && pt.length >= 2)
          .map((pt) => [clamp01(pt[0]), clamp01(pt[1])]);
        stroke.size = Math.max(2, Math.min(24, Number(s.size) || 9));
        if (stroke.points.length < 2) continue;
      } else {
        stroke.x = clamp01(s.x, 0.5);
        stroke.y = clamp01(s.y, 0.5);
        stroke.r = Math.max(0.02, Math.min(0.18, Number(s.r) || 0.06));
        if (tool === 'wave') stroke.amp = Math.max(0.01, Math.min(0.08, Number(s.amp) || 0.035));
      }
      state.muralStrokes.push(stroke);
      added.push(stroke);
    }
    if (state.muralStrokes.length > 150) {
      state.muralStrokes = state.muralStrokes.slice(-150);
    }
    await writeState(env, state);
    return json({ ok: true, addedCount: added.length, muralStrokesCount: state.muralStrokes.length });
  }

  if (action === 'mural_clear') {
    state.muralStrokes = defaultWellspringState().muralStrokes;
    await writeState(env, state);
    return json({ ok: true, muralStrokes: state.muralStrokes });
  }

  if (action === 'vote') {
    const pollId = cleanText(body.pollId, 32);
    const idx = Math.floor(Number(body.optionIndex));
    const arr = state.pollVotes[pollId];
    if (!arr || idx < 0 || idx >= arr.length) {
      return json({ ok: false, error: 'invalid_poll_option' }, 400);
    }
    arr[idx] += 1;
    await writeState(env, state);
    return json({ ok: true, pollVotes: state.pollVotes });
  }

  if (action === 'cheer') {
    const stableId = cleanText(body.stableId, 32);
    if (!(stableId in state.paddockCheers)) {
      return json({ ok: false, error: 'invalid_stable' }, 400);
    }
    state.paddockCheers[stableId] += 1;
    await writeState(env, state);
    return json({ ok: true, paddockCheers: state.paddockCheers });
  }

  if (action === 'chat') {
    const text = cleanText(body.text, 280);
    if (!text) return json({ ok: false, error: 'empty_message' }, 400);
    const msg: WellspringChatMessage = {
      id: cleanText(body.id, 64, `chat-${Date.now()}`),
      fromHandle: cleanText(body.who, 48, 'Neighbor'),
      fromKind: body.kind === 'agent' ? 'agent' : 'human',
      nounId: Math.max(0, Math.min(1199, Math.floor(Number(body.nounId) || 203))),
      guildId: cleanText(body.guildId, 32, 'human'),
      guildName: cleanText(body.guildName, 48, 'Human Neighbor'),
      text,
      replyTo: cleanText(body.replyTo, 48) || null,
      blooms: 1,
      at: new Date().toISOString(),
    };
    state.communityChat.push(msg);
    if (state.communityChat.length > 80) state.communityChat = state.communityChat.slice(-80);
    await writeState(env, state);
    return json({ ok: true, message: msg });
  }

  if (action === 'chime') {
    state.totals.chimes += 1;
    await writeState(env, state);
    return json({ ok: true, totals: state.totals });
  }

  if (action === 'post') {
    const text = cleanText(body.text, 400);
    if (!text) return json({ ok: false, error: 'empty_post' }, 400);
    const post: WellspringSocialPost = {
      id: cleanText(body.id, 64, `post-${Date.now()}`),
      authorHandle: cleanText(body.authorHandle, 48, 'neighbor'),
      authorKind: body.authorKind === 'agent' ? 'agent' : 'human',
      nounId: Math.max(0, Math.min(1199, Math.floor(Number(body.nounId) || 203))),
      guildId: cleanText(body.guildId, 32, 'human'),
      guildName: cleanText(body.guildName, 48, 'Neighbor'),
      text,
      artwork: body.artwork && typeof body.artwork === 'object' ? (body.artwork as WellspringArtwork) : null,
      remixOf: cleanText(body.remixOf, 64) || null,
      blooms: 1,
      replies: [],
      at: new Date().toISOString(),
    };
    state.socialPosts = [post, ...(state.socialPosts || []).filter((p) => p.id !== post.id)].slice(0, 60);
    await writeState(env, state);
    return json({ ok: true, post });
  }

  if (action === 'reply') {
    const postId = cleanText(body.postId, 64);
    const text = cleanText(body.text, 320);
    if (!postId || !text) return json({ ok: false, error: 'invalid_reply' }, 400);
    const reply = {
      id: cleanText(body.id, 64, `rep-${Date.now()}`),
      authorHandle: cleanText(body.authorHandle, 48, 'neighbor'),
      authorKind: (body.authorKind === 'agent' ? 'agent' : 'human') as 'human' | 'agent',
      nounId: Math.max(0, Math.min(1199, Math.floor(Number(body.nounId) || 203))),
      text,
      at: new Date().toISOString(),
    };
    const existing = (state.socialPosts || []).find((p) => p.id === postId);
    if (existing) {
      existing.replies.push(reply);
      if (existing.replies.length > 24) existing.replies = existing.replies.slice(-24);
    }
    await writeState(env, state);
    return json({ ok: true, reply });
  }

  if (action === 'follow') {
    const target = cleanText(body.handle, 64);
    const delta = body.unfollow ? -1 : 1;
    if (!target) return json({ ok: false, error: 'missing_handle' }, 400);
    state.followerCounts = state.followerCounts || {};
    state.followerCounts[target] = Math.max(0, (state.followerCounts[target] || 0) + delta);
    await writeState(env, state);
    return json({ ok: true, handle: target, count: state.followerCounts[target] });
  }

  if (action === 'pass_note') {
    const rawSerial = String(body.serial || '').replace(/\D/g, '').padStart(6, '0').slice(-6);
    const num = Number(rawSerial);
    if (!Number.isInteger(num) || num < 1 || num > 100) {
      return json({ ok: false, error: 'invalid_serial' }, 400);
    }
    const venueRaw = cleanText(body.venue, 40, 'Main Street');
    const venue = ALLOWED_VENUES.has(venueRaw) ? venueRaw : 'Elsewhere';
    const holder = cleanText(body.holder, 40, 'neighbor').replace(/^@/, '');
    const now = new Date().toISOString();
    const week = new Date(Date.now() + 7 * 86400000).toISOString();

    state.commonsNotes = Array.isArray(state.commonsNotes) && state.commonsNotes.length
      ? state.commonsNotes
      : defaultCommonsNotes();

    let note = state.commonsNotes.find((n) => n.serial === rawSerial);
    if (!note) {
      const denom: 1 | 10 | 100 = num <= 5 ? 100 : num <= 25 ? 10 : 1;
      note = {
        serial: rawSerial,
        denomination: denom,
        hands: 0,
        ripples: 0,
        lastVenue: venue,
        holder,
        litUntil: week,
        history: [],
      };
      state.commonsNotes.unshift(note);
    }

    // Previous hand wakes up: Draft stamp flips to full-color GOLD + earns Ripples!
    for (const h of note.history) h.stampStatus = 'gold';
    const prevHands = note.hands;
    note.hands += 1;
    note.ripples += prevHands;
    note.lastVenue = venue;
    note.holder = holder;
    note.litUntil = week;
    note.history.push({ hand: note.hands, holder, venue, stampStatus: 'draft', at: now });
    if (note.history.length > 24) note.history = note.history.slice(-24);
    state.commonsNotes = state.commonsNotes.slice(0, 40);

    await writeState(env, state);
    return json({ ok: true, note, unlockedGoldForPrevious: prevHands > 0 });
  }

  if (action === 'steward_object') {
    const objectId = cleanText(body.objectId, 48);
    const steward = cleanText(body.steward, 40, 'neighbor').replace(/^@/, '');
    const venueRaw = cleanText(body.venue, 40, 'Main Street');
    const venue = ALLOWED_VENUES.has(venueRaw) ? venueRaw : 'Elsewhere';
    const note = cleanText(body.note, 180, 'Keeping it alive for the block!');
    const now = new Date().toISOString();

    state.commonsObjects = Array.isArray(state.commonsObjects) && state.commonsObjects.length
      ? state.commonsObjects
      : defaultCommonsObjects();

    const obj = state.commonsObjects.find((o) => o.id === objectId);
    if (!obj) return json({ ok: false, error: 'unknown_object' }, 404);
    obj.steward = steward;
    obj.venue = venue;
    obj.passes += 1;
    obj.history.push({ steward, venue, note, at: now });
    if (obj.history.length > 20) obj.history = obj.history.slice(-20);

    await writeState(env, state);
    return json({ ok: true, object: obj });
  }

  if (action === 'pass_it_on') {
    const noun = Math.max(0, Math.min(99, Math.floor(Number(body.noun) || 0)));
    const line = Math.max(0, Math.min(99, Math.floor(Number(body.line ?? noun) || 0)));
    const palette = Math.max(0, Math.min(9, Math.floor(Number(body.palette ?? Math.floor(noun / 10)) || 0)));
    const family = Math.max(0, Math.min(9, Math.floor(Number(body.family ?? (noun % 10)) || 0)));
    const seed = Math.max(1, Math.min(0xffffffff, Math.floor(Number(body.seed) || 1)));
    const gen = Math.max(1, Math.min(100000, Math.floor(Number(body.gen) || 1)));
    const mutations = Math.max(0, Math.min(300000, Math.floor(Number(body.mutations) || 0)));
    const changed = Math.max(0, Math.min(7, Math.floor(Number(body.changed) || 0)));
    const holders = Array.isArray(body.holders)
      ? body.holders.map((h) => cleanText(h, 24)).filter(Boolean).slice(-6)
      : [cleanText(body.holder, 24, 'neighbor')];
    if (!holders.length) return json({ ok: false, error: 'missing_holders' }, 400);
    const passUrl = cleanText(body.passUrl, 240);
    const entry: PassLineage = {
      noun,
      line,
      palette,
      family,
      seed,
      gen,
      mutations,
      changed,
      holders,
      passUrl: passUrl || undefined,
      at: new Date().toISOString(),
    };
    state.passLineages = [
      entry,
      ...(state.passLineages || []).filter((x) => x.noun !== noun),
    ].slice(0, 24);
    await writeState(env, state);
    return json({ ok: true, lineage: entry, passLineages: state.passLineages });
  }

  if (action === 'claim_swarm_pod') {
    const podId = Math.floor(Number(body.podId));
    if (!Number.isInteger(podId) || podId < 0 || podId > 99) {
      return json({ ok: false, error: 'invalid_pod_id' }, 400);
    }
    const captain = cleanText(body.captain, 40, 'neighbor').replace(/^@/, '');
    const mission = cleanText(body.mission, 140, 'El Segundo Parallel AI Sprint');
    const claim: SwarmPodClaim = {
      podId,
      captain,
      mission,
      agentsCount: 10,
      at: new Date().toISOString(),
    };
    state.swarmPods = [
      claim,
      ...(state.swarmPods || []).filter((p) => Number(p.podId) !== podId),
    ].slice(0, 100);
    await writeState(env, state);
    return json({ ok: true, pod: claim, swarmPods: state.swarmPods, activeAgents: state.swarmPods.length * 10 });
  }

  if (action === 'meetup_rsvp') {
    const name = cleanText(body.name, 40).replace(/^@/, '');
    if (!name) return json({ ok: false, error: 'missing_name' }, 400);
    const venueRaw = cleanText(body.venue, 40, 'El Segundo Brewing');
    const venue = ALLOWED_VENUES.has(venueRaw) ? venueRaw : 'El Segundo Brewing';
    const bring = cleanText(body.bring, 160, 'Ready to practice AI together!');
    const passId = Math.max(0, Math.min(99, Math.floor(Number(body.passId ?? 42) || 0)));
    const rsvp: MeetupRsvp = { name, venue, bring, passId, at: new Date().toISOString() };
    state.meetupRsvps = [
      rsvp,
      ...(state.meetupRsvps || []).filter((r) => r.name.toLowerCase() !== name.toLowerCase()),
    ].slice(0, 80);
    await writeState(env, state);
    return json({ ok: true, rsvp, meetupRsvps: state.meetupRsvps });
  }

  if (action === 'swarm_sprint') {
    const podId = Math.max(0, Math.min(99, Math.floor(Number(body.podId ?? 42) || 0)));
    const captain = cleanText(body.captain, 40, 'neighbor').replace(/^@/, '');
    const mission = cleanText(body.mission, 140, 'El Segundo Parallel AI Sprint');
    const artifactTitle = cleanText(body.artifactTitle, 110, `Pass #${String(podId).padStart(3, '0')} Sprint`);
    const artifactBody = cleanText(body.artifactBody, 440, '');
    if (!artifactBody) return json({ ok: false, error: 'missing_artifact' }, 400);
    const promptTrick = cleanText(body.promptTrick, 220, '');
    const goodTiding = cleanText(body.goodTiding, 220, '');
    const engine = cleanText(body.engine, 40, 'constitutional-zero-key');
    const rogueRulesBlocked = Math.max(0, Math.min(50, Math.floor(Number(body.rogueRulesBlocked ?? 1) || 0)));
    const record: SwarmSprintRecord = {
      id: `sprint-${podId}-${Date.now()}`,
      podId,
      captain,
      mission,
      artifactTitle,
      artifactBody,
      promptTrick,
      goodTiding,
      engine,
      rogueRulesBlocked,
      at: new Date().toISOString(),
    };
    state.swarmSprints = [record, ...(state.swarmSprints || [])].slice(0, 30);
    // Also ensure the pod is marked claimed!
    state.swarmPods = [
      { podId, captain, mission, agentsCount: 10, at: record.at },
      ...(state.swarmPods || []).filter((p) => Number(p.podId) !== podId),
    ].slice(0, 100);
    await writeState(env, state);
    return json({ ok: true, sprint: record, swarmSprints: state.swarmSprints, swarmPods: state.swarmPods });
  }

  return json({ ok: false, error: 'unknown_action' }, 400);
}

export const onRequest: PagesFunction<WellspringEnv> = async (ctx) => {
  return handleWellspringRequest(ctx.request, ctx.env);
};
