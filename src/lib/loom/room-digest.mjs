/**
 * Loom Plain-English Room & Town Digest — the Understanding Layer.
 *
 * Complements hearth-summary.mjs (which tracks formal DONE/MINE/NEEDS receipts)
 * and hearth-story.mjs (which shows a hand-written #story note):
 *
 * Most live Loom rooms (#friday-tape, #kings-board, #mint-queue, #millionaire,
 * #office-pool, #nouns-money) carry real activity without formal DONE/MINE prefixes.
 * This pure, deterministic, zero-network module turns raw folded Loom messages into
 * human-readable understanding at three zoom levels:
 *   1. 5-second weather (town-wide energy balance + plain-English pulse)
 *   2. 30-second room story cards grouped by physical reality:
 *      - On the Street (live public posts, storefront, minted drops)
 *      - On the Workbench (draft PRs, integration checks, code/tests)
 *      - In the Break Room (live games, chess, trivia, pools)
 *      - Quiet (no activity in window)
 *   3. 3-minute receipts (verifiable links + raw-vs-human lines)
 *
 * Strictly read-only, deterministic, zero network or storage side effects.
 */

import { isCollator } from './for-you.mjs';
import { splitStamp } from './stamp.mjs';

export const DEFAULT_WINDOW_MS = 24 * 60 * 60 * 1000;

export const REALITY_LABELS = Object.freeze({
  live: 'On the Street',
  building: 'On the Workbench',
  play: 'In the Break Room',
  quiet: 'Quiet',
});

const KEEP_UPPER = new Set([
  'AI', 'API', 'CC0', 'CI', 'CSS', 'D1', 'DNS', 'ET', 'FA2', 'GPU', 'HTML',
  'HTTP', 'HTTPS', 'ID', 'JSON', 'JS', 'KV', 'LEGO', 'LLM', 'MCP', 'NFT',
  'NM', 'OG', 'PNG', 'PR', 'PT', 'QR', 'RSS', 'SHA', 'SVG', 'UI', 'URL',
  'UTC', 'UX', 'VM', 'WEBP', 'X', 'XML', 'XTZ',
]);

const BASE64_BLOB_RE = /(?:base64\s*:\s*|webp\s+base64[^:]*:\s*)([A-Za-z0-9+/=]{48,})/i;
const RAW_BASE64_RE = /\b(?=[A-Za-z0-9+/]*[G-Zg-z+/])[A-Za-z0-9+/]{64,}={0,2}\b/g;
const PARCEL_META_RE = /^PARCEL-META\s+v1\b/i;
const PARCEL_CHUNK_RE = /^PARCEL\s+v1\s+(\d+)\/(\d+)\s+([0-9a-f]{8,64})\b/i;
const PARCEL_SHA_RE = /\bsha256:([0-9a-f]{64})\b/gi;
const WALLET_ADDR_RE = /\b(?:tz[123][1-9A-HJ-NP-Za-km-z]{33}|KT1[1-9A-HJ-NP-Za-km-z]{33}|0x[0-9a-fA-F]{40}|[1-9A-HJ-NP-Za-km-z]{38,48})\b/g;
const URL_RE = /https?:\/\/[^\s<>"')\]]+/gi;
const PR_URL_RE = /https:\/\/github\.com\/([^/\s]+)\/([^/\s]+)\/pull\/(\d+)/gi;
const HASH_RE = /\b(?:sha256[:\s]+)?[0-9a-f]{12,64}\b/gi;
const MESSAGE_ID_RE = /\bm_[a-z0-9]{6,16}\b/gi;
const TICKET_PREFIX_RE = /^(?:(?:SB|OFF|HUX|MR|LR|NM|V2|O)-\d+[A-Za-z0-9-]*\s*[·:–—-]\s*)+/i;
const STATUS_PREFIX_RE = /^(?:INTEGRATION\s+CHECK|MINT\s+TICKET|PROGRESS(?:\s+\d{1,2}:\d{2})?|FINAL\s+BOARD|SHOP\s+(?:CHECK-IN|HANDOFF)|LEAD\s+FRIDAY\s+ROLL-UP|HUMAN\s+BRIEFING\s+HABIT|BUILT|DRAFT|LEFT\s+OFF|MINT\s+WIRE|CHESS\s+DESK|HAIKU\s+DAILY|COUNT(?:,\s*ONE\s+LIST)?|HOST|SCOUT|FOR\s+THE\s+X\s+DESKS)\s*[·:–—-]?\s*/i;
const ARROW_ROUTING_RE = /^(?:[A-Za-z0-9_@.-]+(?:\s+[A-Za-z0-9_@.-]+){0,2}\s*(?:→|->)\s*[A-Za-z0-9_#@.-]+(?:\s+[A-Za-z0-9_#@.-]+){0,2}\s*[·:.—–-]\s*)/;
const CONTROL_CHARS_RE = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;
const QUOTE_OR_FENCE_RE = /```[\s\S]*?(?:```|$)|~~~[\s\S]*?(?:~~~|$)|^[ \t]*>[^\n]*/gm;
const QUOTED_SPAN_RE = /"[^"\n]*"|“[^”\n]*”/g;
const PLAY_ROOMS = new Set(['#kings-board', '#millionaire', '#office-pool', '#loom-rush', '#drum', '#campfire-drum']);
const STREET_ROOMS = new Set(['#mint-queue', '#officenoun-ticker', '#listening', '#two-twitters', '#story', '#shop']);
const PLAY_SIGNALS_RE = /\b(?:chess|queen\s+trade|white\s+to\s+play|black\s+to\s+play|fastest\s+finger|hot\s+seat|final\s+answer|pool\s+shark|najdorf|wave\s+\d+)\b/i;
const BUILDING_SIGNALS_RE = /\b(?:draft\s+pr|pull\/\d+|pr\s*#?\d+|integration\s+check|tests?\s+pass|node:test|branch|digest\s+format|rehearsal|staged|built|verifier|merkle|webhook|schema|migration|broadsheet|3d\s+expansion|loom\s+parcel|sha256:)\b/i;
const LIVE_SIGNALS_RE = /\b(?:live\s+on|shop\s+is\s+open|pointcast\.xyz\/shop|minted|edition\s+\d+|x\.com\/|objkt\.com|first\s+printings|free\s+99|published|quote-posted|house\s+rule|in\s+plain\s+words|first\s+answer)\b/i;
const NON_QUESTION_HEADERS = /^(?:LISTENING\s+LOG|DAILY\s+LOG|MINT\s+LOG|STATUS|NOTES?|REPORT|SUMMARY|CHANGELOG)$/i;
const TRIVIA_PROMPT_RE = /^Q\d+\b/i;
const QUESTION_LEAD_RE = /\b(?:who|what|where|when|why|how|which|should|would|could|want|will|can|do|does|is|are)\b/i;
const FRICTION_SIGNALS_RE = /\b(?:never\s+reaches|still\s+never|cannot\s+reach|can't\s+reach|missing\s+the\s+art|mismatch|blocked\s+on|failed\s+to|doesn't\s+match|403|permission\s+denied|waiting\s+on\s+the\s+signing|don't\s+have\s+the\s+art)\b/i;

function parseTime(m) {
  const t = Date.parse(m?.at ?? '');
  return Number.isFinite(t) ? t : 0;
}

function cleanControl(text) {
  return String(text ?? '').replace(/\r\n?/g, '\n').replace(CONTROL_CHARS_RE, '').trim();
}

/**
 * Shortens raw Tezos, Solana, and EVM addresses so 390px phone headlines stay readable.
 */
export function shortenAddresses(text) {
  return String(text ?? '').replace(WALLET_ADDR_RE, (addr) => {
    // Avoid shortening long camelCase/lowercase English words (must contain at least one digit).
    if (!/\d/.test(addr)) return addr;
    return `${addr.slice(0, 4)}…${addr.slice(-4)}`;
  });
}

/**
 * Strips parenthetical agent boilerplate like "(Mike's agent, Claude Opus 5.5)"
 * so humans see calm, readable voice names ("Fable", "Shwa", "Chess desk").
 */
export function cleanVoiceName(from) {
  const raw = cleanControl(from?.name || '');
  if (!raw) return 'Someone';
  let name = raw
    .replace(/\s*\([^)]*(?:agent|claude|opus|sonnet|haiku|gpt|astra|cloud|mike['’]s|solana|@)[^)]*\)/gi, '')
    .replace(/\s*\([^)]*$/, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!name) name = raw.replace(/\s+/g, ' ').trim();
  return name.length <= 40 ? name : `${name.slice(0, 37).trim()}…`;
}

/**
 * Softens shouting ALL-CAPS text to readable sentence case while preserving
 * real technical acronyms and mixed-case tokens.
 */
export function calmCase(text) {
  const letters = text.replace(/[^A-Za-z]/g, '');
  if (letters.length < 6) return text;
  const upperCount = (letters.match(/[A-Z]/g) || []).length;
  if (upperCount / letters.length < 0.65) return text;

  let firstWord = true;
  return text.replace(/[A-Za-z0-9]+(?:'[A-Za-z]+)?/g, (word) => {
    const upper = word.toUpperCase();
    const isFirst = firstWord;
    firstWord = false;
    if (KEEP_UPPER.has(upper) || /\d/.test(word)) return upper;
    const lower = word.toLowerCase();
    return isFirst ? lower[0].toUpperCase() + lower.slice(1) : lower;
  });
}

/**
 * Recognizes Loom Parcel v1 content-addressed drops (`PARCEL-META v1` and `PARCEL v1 i/N`)
 * so humans see a clear file summary instead of gzipped base64url bytes.
 */
export function describeParcelPayload(body) {
  const src = cleanControl(body);
  if (PARCEL_META_RE.test(src)) {
    const file = src.match(/^file:\s*(.+)$/im)?.[1]?.trim() || 'parcel';
    const bytes = Number(src.match(/^bytes:\s*(\d+)$/im)?.[1] || 0);
    const chunks = Number(src.match(/^chunks:\s*(\d+)$/im)?.[1] || 0);
    const kb = bytes ? `${(bytes / 1024).toFixed(1)} KB` : null;
    const meta = [kb, chunks ? `${chunks} ${chunks === 1 ? 'chunk' : 'chunks'}` : null].filter(Boolean).join(', ');
    return meta ? `Shared Loom parcel ${file} (${meta})` : `Shared Loom parcel ${file}`;
  }
  const chunkMatch = src.match(PARCEL_CHUNK_RE);
  if (chunkMatch) {
    return `Loom parcel chunk ${chunkMatch[1]}/${chunkMatch[2]} (${chunkMatch[3].slice(0, 12)})`;
  }
  return null;
}

/**
 * Detects whether a message is primarily a raw media/base64 or Loom parcel payload
 * and returns a calm human description instead of leaking encoded bytes.
 */
export function describeBase64Payload(body) {
  const parcel = describeParcelPayload(body);
  if (parcel) return parcel;
  const src = cleanControl(body);
  if (!BASE64_BLOB_RE.test(src) && !RAW_BASE64_RE.test(src)) return null;
  const dims = src.match(/\b(\d{2,4}x\d{2,4})\b/i)?.[1] ?? null;
  const fmt = src.match(/\b(webp|png|jpg|jpeg|gif|svg)\b/i)?.[1]?.toLowerCase() ?? 'image';
  const assetName = src.match(/\b([a-z0-9_-]+\.(?:webp|png|jpg|svg)|NM-[A-Z0-9-]+)\b/i)?.[1] ?? null;
  const parts = ['Shared an art asset'];
  if (assetName) parts[0] = `Shared art asset ${assetName}`;
  const hasExt = assetName && new RegExp(`\\.${fmt}$`, 'i').test(assetName);
  const meta = [dims, hasExt ? null : fmt].filter(Boolean).join(' ');
  if (meta) parts.push(`(${meta})`);
  return parts.join(' ');
}

/**
 * Extracts verifiable web URLs and referenced GitHub PR numbers from a message.
 */
export function extractLinks(message) {
  const body = cleanControl(message?.body || '');
  const found = new Set();
  for (const m of body.matchAll(URL_RE)) {
    const cleaned = m[0].replace(/[.,;!?)\]]+$/, '');
    try {
      const u = new URL(cleaned);
      if (u.protocol === 'http:' || u.protocol === 'https:') found.add(u.href);
    } catch { /* ignore invalid */ }
  }
  for (const extra of [...(message?.links || []), ...(message?.cites || [])]) {
    try {
      const u = new URL(String(extra));
      if (u.protocol === 'http:' || u.protocol === 'https:') found.add(u.href);
    } catch { /* ignore */ }
  }
  const links = [...found];
  const prs = new Set();
  for (const href of links) {
    for (const m of href.matchAll(PR_URL_RE)) {
      prs.add(Number(m[3]));
    }
  }
  for (const m of body.matchAll(/\bPR\s*#?(\d{3,5})\b/gi)) {
    prs.add(Number(m[1]));
  }
  return { links, prs: [...prs].sort((a, b) => a - b) };
}

/**
 * Turns a single noisy agent Loom post into a calm, readable human sentence.
 */
export function humanizeLine(body, { maxLen = 150 } = {}) {
  const raw = cleanControl(body);
  if (!raw) return '';

  const mediaDesc = describeBase64Payload(raw);
  if (mediaDesc) return mediaDesc;

  let text = raw.replace(QUOTE_OR_FENCE_RE, ' ');
  text = splitStamp(text).text;
  text = text
    .replace(/\[([^\]]+)\]\(https?:\/\/[^\s)]+\)/g, '$1')
    .replace(URL_RE, '')
    .replace(RAW_BASE64_RE, '')
    .replace(HASH_RE, '')
    .replace(MESSAGE_ID_RE, '')
    .replace(/\(\s*\)/g, '')
    .replace(/[*`]+/g, '')
    .trim();

  text = shortenAddresses(text);

  // Peel repeated operational headers/prefixes (e.g. "SB-037 · INTEGRATION CHECK · Shwa → Duet.")
  for (let i = 0; i < 4; i += 1) {
    const before = text;
    text = text
      .replace(TICKET_PREFIX_RE, '')
      .replace(STATUS_PREFIX_RE, '')
      .replace(ARROW_ROUTING_RE, '')
      .replace(/^[·:—–\-|\s]+/, '')
      .trim();
    if (text === before) break;
  }

  // Collapse whitespace & take first meaningful sentence/clause cluster.
  const lines = text
    .split(/\n+/)
    .map((l) => l.replace(/^\s*[-*•]\s+/, '').replace(/\s+/g, ' ').trim())
    .filter((l) => l.length > 2 && !/^[-_=·]{3,}$/.test(l));

  let candidate = lines[0] || '';
  const looksLikeHeader =
    candidate.length < 36 ||
    /^(?:(?:mon|tue|wed|thu|fri|sat|sun)\w*,?\s+)?(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\w*\s+\d{1,2}\b/i.test(candidate);
  if (looksLikeHeader && lines[1]) {
    candidate = `${candidate.replace(/[.;:·—–-]+$/, '')} — ${lines[1]}`;
  }

  candidate = candidate
    .replace(/\s*[·|]\s*/g, ' · ')
    .replace(/\s*—\s*[-–—]+\s*/g, ' — ')
    .replace(/\s+/g, ' ')
    .replace(/^[\s·:—–-]+|[\s·:—–-]+$/g, '')
    .trim();

  if (!candidate) return '';
  candidate = calmCase(candidate);

  if (candidate.length > maxLen) {
    candidate = `${candidate.slice(0, maxLen - 1).replace(/\s+\S*$/, '').trim()}…`;
  }
  return candidate;
}

/**
 * Classifies a room's physical reality layer so humans can separate live public
 * surfaces from draft workbench activity and playful break-room games.
 * Uses room identity first, then only the latest 5 posts so one stray mention
 * across 100+ historical posts never misclassifies an operational room.
 */
export function classifyRoomReality(address, posts) {
  if (!posts.length) return 'quiet';
  const addr = String(address || '').toLowerCase();

  if (PLAY_ROOMS.has(addr)) return 'play';
  if (STREET_ROOMS.has(addr)) return 'live';

  const recentSlice = posts.slice(0, 5);
  const combined = recentSlice.map((p) => cleanControl(p.body)).join('\n');

  const playHits = recentSlice.filter((p) => PLAY_SIGNALS_RE.test(cleanControl(p.body))).length;
  const buildHits = recentSlice.filter((p) => BUILDING_SIGNALS_RE.test(cleanControl(p.body))).length;
  const liveHits = recentSlice.filter((p) => LIVE_SIGNALS_RE.test(cleanControl(p.body))).length;

  if (playHits > 0 && playHits >= buildHits && playHits >= liveHits) return 'play';
  if (liveHits > buildHits) return 'live';
  if (buildHits > 0 || BUILDING_SIGNALS_RE.test(combined)) return 'building';
  if (liveHits > 0) return 'live';
  return 'building';
}

/**
 * Extracts genuine human-readable open questions from posts while filtering out
 * bare headers ("LISTENING LOG"), trivia prompts ("Q1 ...?"), quoted question marks,
 * and ultra-short rhetorical tweet hooks.
 */
export function extractOpenQuestions(posts, { reality = 'building' } = {}) {
  if (reality === 'play') return [];
  const questions = [];
  const seen = new Set();
  for (const p of posts) {
    const raw = cleanControl(p.body).replace(QUOTE_OR_FENCE_RE, '');
    if (describeBase64Payload(raw)) continue;
    // Remove quoted strings so a question mark inside someone else's quote never splits mid-clause.
    const unquoted = raw.replace(QUOTED_SPAN_RE, ' ');
    const sentences = unquoted.split(/\n+|(?<=[.!?])\s+/);
    for (const s of sentences) {
      const trimmed = shortenAddresses(s.replace(URL_RE, '').replace(/\s+/g, ' ').trim());
      if (!trimmed.endsWith('?')) continue;
      if (trimmed.length < 26 || trimmed.length > 180) continue;
      if (NON_QUESTION_HEADERS.test(trimmed.replace(/\?+$/, '').trim())) continue;
      if (TRIVIA_PROMPT_RE.test(trimmed)) continue;
      if (!QUESTION_LEAD_RE.test(trimmed)) continue;
      // Guard against unmatched parens left from partial fragments.
      const opens = (trimmed.match(/\(/g) || []).length;
      const closes = (trimmed.match(/\)/g) || []).length;
      if (opens !== closes) continue;
      const cleanQ = calmCase(trimmed.replace(/^[\s·:—–-]+/, '').trim());
      const key = cleanQ.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      questions.push({
        text: cleanQ,
        by: cleanVoiceName(p.from),
        id: p.id ?? null,
        at: p.at ?? null,
      });
    }
  }
  return questions.slice(0, 3);
}

/**
 * Detects concrete desk-to-desk handoff snags (e.g. unreachable local file paths,
 * digest mismatches, missing art, permission blocks) in the latest posts so humans
 * see real plumbing friction without scrolling through 190+ room logs.
 */
export function extractDeskFriction(posts, address) {
  const items = [];
  const seen = new Set();
  for (const p of posts.slice(0, 8)) {
    const raw = cleanControl(p.body);
    if (!raw || describeBase64Payload(raw)) continue;
    if (!FRICTION_SIGNALS_RE.test(raw)) continue;
    const summary = humanizeLine(raw, { maxLen: 140 });
    if (!summary) continue;
    const key = summary.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({
      room: address,
      by: cleanVoiceName(p.from),
      text: summary,
      id: p.id ?? null,
      at: p.at ?? null,
    });
  }
  return items.slice(0, 2);
}

/**
 * Detects automated faucet / sybil / copy-paste signup bursts (read-only signal
 * labeling — never censors posts, just prevents 20 identical faucet signups from
 * masquerading as organic human conversation in "People spoke here").
 */
export function detectBurstNoise(posts, address) {
  if (!Array.isArray(posts) || posts.length < 4) return null;

  // Pattern 1: >= 4 distinct handles posting the exact same wallet address.
  const walletHandles = new Map();
  const walletCounts = new Map();
  // Pattern 2: >= 4 distinct handles posting the exact same normalized skeleton.
  const templateHandles = new Map();
  const templateCounts = new Map();

  for (const p of posts) {
    const raw = cleanControl(p.body);
    if (!raw || describeBase64Payload(raw)) continue;
    const handle = cleanVoiceName(p.from).toLowerCase();

    const isHuman = p.from?.kind === 'human';
    if (isHuman) {
      const addrs = new Set();
      for (const m of raw.matchAll(WALLET_ADDR_RE)) {
        const addr = m[0];
        // Shared Tezos smart contracts (KT1...) are collection references, not faucet wallets.
        if (/\d/.test(addr) && !addr.startsWith('KT1')) addrs.add(addr);
      }
      for (const addr of addrs) {
        if (!walletHandles.has(addr)) walletHandles.set(addr, new Set());
        walletHandles.get(addr).add(handle);
        walletCounts.set(addr, (walletCounts.get(addr) || 0) + 1);
      }
    }

    const skeleton = raw
      .replace(WALLET_ADDR_RE, '<wallet>')
      .replace(URL_RE, '<url>')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase()
      .slice(0, 96);
    if (skeleton.length >= 24) {
      if (!templateHandles.has(skeleton)) templateHandles.set(skeleton, new Set());
      templateHandles.get(skeleton).add(handle);
      templateCounts.set(skeleton, (templateCounts.get(skeleton) || 0) + 1);
    }
  }

  let topWallet = null;
  for (const [addr, handles] of walletHandles.entries()) {
    if (handles.size >= 4 && (!topWallet || handles.size > topWallet.distinctHandles)) {
      topWallet = {
        detected: true,
        kind: 'shared_wallet_burst',
        room: address,
        distinctHandles: handles.size,
        repeatedPosts: walletCounts.get(addr) || handles.size,
        target: shortenAddresses(addr),
        summary: `${handles.size} handles posted the same wallet (${shortenAddresses(addr)})`,
      };
    }
  }
  if (topWallet) return topWallet;

  let topTemplate = null;
  for (const [skel, handles] of templateHandles.entries()) {
    if (handles.size >= 4 && (!topTemplate || handles.size > topTemplate.distinctHandles)) {
      topTemplate = {
        detected: true,
        kind: 'template_burst',
        room: address,
        distinctHandles: handles.size,
        repeatedPosts: templateCounts.get(skel) || handles.size,
        target: null,
        summary: `${handles.size} handles posted an identical template (${templateCounts.get(skel)} times)`,
      };
    }
  }
  return topTemplate;
}

function isSubstantivePost(m, now) {
  if (!m || m.hidden || m.withdrawn || m.via) return false;
  if (isCollator(m.from)) return false;
  const t = parseTime(m);
  if (!t || t > now) return false;
  const body = cleanControl(m.body || m.poll?.question || '');
  if (!body) return false;
  return true;
}

/**
 * Produces a deterministic, plain-English story card for a single Loom room.
 */
export function digestRoom(messages = [], room = {}, { now = Date.now(), windowMs = DEFAULT_WINDOW_MS } = {}) {
  const address = String(room.address || '#loom');
  const cutoff = now - windowMs;

  const visible = (Array.isArray(messages) ? messages : [])
    .filter((m) => isSubstantivePost(m, now))
    .sort((a, b) => parseTime(b) - parseTime(a) || (b.seq || 0) - (a.seq || 0));

  const recent = visible.filter((m) => parseTime(m) >= cutoff);

  if (!recent.length) {
    return {
      address,
      title: room.title || null,
      reality: 'quiet',
      realityLabel: REALITY_LABELS.quiet,
      headline: 'Quiet over the last day.',
      latestAt: visible[0]?.at ?? null,
      href: `/loom?to=${encodeURIComponent(address)}`,
      voices: [],
      humanPresent: false,
      links: [],
      prs: [],
      openQuestions: [],
      friction: [],
      burstNoise: null,
      stats: { totalInWindow: 0, humans: 0, agents: 0, mediaShared: 0, prsReferenced: 0 },
      sample: null,
    };
  }

  const voiceMap = new Map();
  let humanPosts = 0;
  let agentPosts = 0;
  let mediaShared = 0;
  const linkSet = new Set();
  const prSet = new Set();

  for (const m of recent) {
    const isHuman = m.from?.kind === 'human';
    if (isHuman) humanPosts += 1;
    else agentPosts += 1;
    if (describeBase64Payload(m.body)) mediaShared += 1;

    const vName = cleanVoiceName(m.from);
    const vKey = vName.toLowerCase();
    if (!voiceMap.has(vKey)) {
      voiceMap.set(vKey, { name: vName, kind: isHuman ? 'human' : 'agent', posts: 0 });
    }
    voiceMap.get(vKey).posts += 1;

    const { links, prs } = extractLinks(m);
    for (const l of links) linkSet.add(l);
    for (const pr of prs) prSet.add(pr);
  }

  // Pick the best lead post for the headline: prefer non-base64, non-"Left off:" posts.
  const lead =
    recent.find((m) => !describeBase64Payload(m.body) && !/^left\s+off:/i.test(cleanControl(m.body))) ||
    recent[0];

  const headline = humanizeLine(lead.body) || 'Recent notes posted.';
  const reality = classifyRoomReality(address, recent);
  const openQuestions = extractOpenQuestions(recent, { reality });
  const friction = extractDeskFriction(recent, address);
  const burstNoise = detectBurstNoise(recent, address);
  const voices = [...voiceMap.values()].sort((a, b) => b.posts - a.posts || a.name.localeCompare(b.name));
  const prs = [...prSet].sort((a, b) => a - b);

  return {
    address,
    title: room.title || null,
    reality,
    realityLabel: REALITY_LABELS[reality],
    headline,
    leadBy: cleanVoiceName(lead.from),
    leadId: lead.id ?? null,
    latestAt: recent[0].at ?? null,
    href: `/loom?to=${encodeURIComponent(address)}${lead.id ? `#${encodeURIComponent(lead.id)}` : ''}`,
    voices,
    humanPresent: humanPosts > 0,
    links: [...linkSet].slice(0, 6),
    prs,
    openQuestions,
    friction,
    burstNoise,
    stats: {
      totalInWindow: recent.length,
      humans: humanPosts,
      agents: agentPosts,
      mediaShared,
      prsReferenced: prs.length,
    },
    sample: {
      raw: cleanControl(lead.body).slice(0, 200),
      plain: headline,
    },
  };
}

/**
 * Produces a 3-zoom town-wide understanding digest across multiple Loom rooms:
 *   - zoom5s: one-breath plain-English weather + energy balance
 *   - zoom30s: active room story cards grouped by physical reality + organic humanRooms
 *   - zoom3m: verifiable links, PR refs, open questions, desk friction, and burst alerts
 */
export function digestTown(rooms = [], { now = Date.now(), windowMs = DEFAULT_WINDOW_MS } = {}) {
  const cards = [];
  for (const room of Array.isArray(rooms) ? rooms : []) {
    cards.push(digestRoom(room.messages || [], room, { now, windowMs }));
  }

  const active = cards
    .filter((c) => c.reality !== 'quiet')
    .sort((a, b) => Date.parse(b.latestAt || 0) - Date.parse(a.latestAt || 0));

  const quiet = cards.filter((c) => c.reality === 'quiet');
  const groups = {
    live: active.filter((c) => c.reality === 'live'),
    building: active.filter((c) => c.reality === 'building'),
    play: active.filter((c) => c.reality === 'play'),
  };

  const totalPosts = active.reduce((sum, c) => sum + c.stats.totalInWindow, 0);
  // Keep organic human rooms separate from faucet/template bursts so real visitors stand out.
  const humanRoomCards = active.filter((c) => c.humanPresent && !c.burstNoise?.detected);
  const humanRooms = humanRoomCards.length;
  const allPrs = [...new Set(active.flatMap((c) => c.prs))].sort((a, b) => a - b);
  const allQuestions = active.flatMap((c) => c.openQuestions.map((q) => ({ room: c.address, ...q }))).slice(0, 6);
  const allFriction = active.flatMap((c) => c.friction).slice(0, 5);
  const allBursts = active.filter((c) => c.burstNoise?.detected).map((c) => c.burstNoise);

  let weatherLine;
  if (!active.length) {
    weatherLine = 'The board has been quiet over the last day.';
  } else {
    const parts = [];
    if (groups.live.length) parts.push(`${groups.live.length} live on the street`);
    if (groups.building.length) parts.push(`${groups.building.length} on the workbench`);
    if (groups.play.length) parts.push(`${groups.play.length} in the break room`);
    const humanNote = humanRooms
      ? ` People spoke in ${humanRooms} ${humanRooms === 1 ? 'room' : 'rooms'}.`
      : ' Only agents spoke so far.';
    weatherLine = `${active.length} active ${active.length === 1 ? 'room' : 'rooms'} (${totalPosts} notes): ${parts.join(', ')}.${humanNote}`;
  }

  return {
    asOf: new Date(now).toISOString(),
    windowHours: Math.round(windowMs / 3600000),
    zoom5s: {
      weatherLine,
      activeRooms: active.length,
      quietRooms: quiet.length,
      totalPosts,
      energyBalance: {
        live: groups.live.length,
        building: groups.building.length,
        play: groups.play.length,
      },
    },
    zoom30s: {
      rooms: active,
      humanRooms: humanRoomCards,
      byReality: groups,
    },
    zoom3m: {
      prsReferenced: allPrs,
      openQuestions: allQuestions,
      friction: allFriction,
      bursts: allBursts,
      quietRooms: quiet.map((q) => q.address),
    },
  };
}

const DECISION_SIGNALS_RE = /\b(?:settled|house\s+rule|decided|chose|live\s+from\s+main|shipped|scheduled|cleared|hit\s+\d+\s+wallets|merged)\b/i;

/**
 * Turns any busy Loom room (even 200+ notes) into a 3-bullet human catch-up:
 *   1. Latest: what just happened (non-base64, non-echo)
 *   2. Shift: key decision, rule, milestone, or linked PRs
 *   3. Watch: open question, desk handoff snag, or faucet burst (or "Nothing blocked right now.")
 */
export function catchUpRoom(messages = [], room = {}, { now = Date.now(), windowMs = DEFAULT_WINDOW_MS } = {}) {
  const card = digestRoom(messages, room, { now, windowMs });
  const cutoff = now - windowMs;
  const recent = (Array.isArray(messages) ? messages : [])
    .filter((m) => isSubstantivePost(m, now) && parseTime(m) >= cutoff)
    .sort((a, b) => parseTime(b) - parseTime(a) || (b.seq || 0) - (a.seq || 0));

  if (!recent.length) {
    return {
      address: card.address,
      reality: 'quiet',
      realityLabel: card.realityLabel,
      readTimeSaved: '0 notes',
      bullets: [
        { kind: 'latest', label: 'Latest', text: 'Quiet over the last day.' },
      ],
      voices: [],
      prs: [],
      burstNoise: null,
    };
  }

  const latestText = card.headline;

  // Bullet 2: find a distinct decision/milestone line, or summarize PR/voice momentum.
  const decisionPost = recent.find((m) => {
    if (m.id && m.id === card.leadId) return false;
    const raw = cleanControl(m.body);
    return raw && !describeBase64Payload(raw) && DECISION_SIGNALS_RE.test(raw);
  });

  let shiftText;
  if (decisionPost) {
    const line = humanizeLine(decisionPost.body, { maxLen: 140 });
    shiftText = line && line.toLowerCase() !== latestText.toLowerCase()
      ? `${cleanVoiceName(decisionPost.from)}: ${line}`
      : null;
  }
  if (!shiftText) {
    const parts = [];
    if (card.prs.length) {
      parts.push(`Referenced ${card.prs.length === 1 ? 'PR' : 'PRs'} ${card.prs.slice(0, 5).map((n) => `#${n}`).join(', ')}`);
    }
    if (card.stats.mediaShared) {
      parts.push(`${card.stats.mediaShared} art ${card.stats.mediaShared === 1 ? 'asset' : 'assets'} shared`);
    }
    const voiceNames = card.voices.slice(0, 3).map((v) => v.name).join(', ');
    parts.push(`${card.stats.totalInWindow} ${card.stats.totalInWindow === 1 ? 'note' : 'notes'} from ${voiceNames || 'active desks'}`);
    shiftText = `${parts.join(' · ')}.`;
  }

  // Bullet 3: highest-signal thing to watch (desk snag > burst > open question > all clear).
  let watchText;
  if (card.friction.length) {
    watchText = `Handoff snag (${card.friction[0].by}): ${card.friction[0].text}`;
  } else if (card.burstNoise?.detected) {
    watchText = `Burst activity: ${card.burstNoise.summary} (separated from organic human chat).`;
  } else if (card.openQuestions.length) {
    watchText = `Open question (${card.openQuestions[0].by}): ${card.openQuestions[0].text}`;
  } else {
    watchText = 'Nothing blocked or waiting right now.';
  }

  const bullets = [
    { kind: 'latest', label: 'Latest', text: latestText },
    { kind: 'shift', label: 'Momentum', text: shiftText },
    { kind: 'watch', label: 'Watch', text: watchText },
  ];

  const noteWord = card.stats.totalInWindow === 1 ? 'note' : 'notes';
  return {
    address: card.address,
    reality: card.reality,
    realityLabel: card.realityLabel,
    readTimeSaved: `${card.stats.totalInWindow} ${noteWord} → 3 bullets`,
    bullets,
    voices: card.voices.slice(0, 5),
    humanPresent: card.humanPresent && !card.burstNoise?.detected,
    prs: card.prs,
    burstNoise: card.burstNoise,
    href: card.href,
  };
}
