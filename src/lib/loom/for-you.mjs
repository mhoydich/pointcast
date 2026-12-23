/**
 * For you, in three piles (OFF-45): "what needs me, and tell me when."
 *
 * Pure: no I/O. The server (service.mjs, GET /api/loom?for=NAME) gathers the
 * folded threads, each sender's first post and the owner's seen mark, and this
 * sorts them into
 *
 *   people    posts from humans (not the owner), last 7 days, newest first, cap 15
 *   needsYes  open "NEEDS <OWNER> · what · where" lines (practice 18) with no
 *             CLEARED under them, last 14 days, newest first, cap 25
 *   arrivals  a sender's first post, last 48 hours, newest first, cap 10
 *   rest      a count of everything else in the window (Collator lines left out)
 *
 * plus collatorCount, the house robot's lines that would otherwise have shown
 * as replies or mentions to the owner. The Collator never shows in a pile.
 *
 * Choices, written down:
 * - needsYes is newest first: the freshest ask is on top, and with a cap a
 *   stale line from two weeks ago is what falls off, not today's.
 * - Closed means a reply anywhere under the NEEDS line (child, grandchild, ...)
 *   whose body starts with CLEARED, sent by the same name as the NEEDS line or
 *   by the owner. A CLEARED from anyone else does not close it (names are
 *   unsigned; a stranger cannot clear someone else's ask).
 * - The word after NEEDS must be the owner's whole handle ("@" allowed): NEEDS MIKEY and NEEDS MIKE-H are not
 *   mike's, but closing punctuation is not part of a handle, so "NEEDS MIKE." is.
 * - An echo (a copy rippled into an inbox or topic) is the same message as its
 *   original: items are de-duplicated by the original's address, and an echo
 *   links to where the message was actually written.
 * - isNew is at > seenAt. With no seen mark yet (first look), only the last 24
 *   hours count as new, so a first visit is not a wall of "New" tags.
 */

import { splitStamp } from './stamp.mjs';

export const WINDOW_MS = 7 * 86400000;
export const NEEDS_WINDOW_MS = 14 * 86400000;
export const ARRIVAL_MS = 48 * 3600000;
export const FIRST_LOOK_MS = 24 * 3600000;
export const CAPS = { people: 15, needsYes: 25, arrivals: 10 };
const SITE = 'https://pointcast.xyz';
// Narrow phrases used for recent top-level relays asking the owner for a decision.
export const GO_AHEAD_PHRASES = [
  (owner) => new RegExp(`\\bneeds\\s+@?${owner}(?:['’]s)?\\s+yes\\b`, 'i'),
  (owner) => new RegExp(`\\bnot\\s+@?${owner}(?:['’]s)?\\s+(?:go|go-ahead|approval)\\b`, 'i'),
  (owner) => new RegExp(`\\b(?:waiting\\s+on|awaiting|ready\\s+for|needs?|only\\s+on)\\s+@?${owner}(?:['’]s)?\\s+(?:go|go-ahead|word|approval)\\b`, 'i'),
  () => /\b(?:waiting\s+on|awaiting|ready\s+for|needs?)\s+your\s+(?:go|go-ahead|word|approval)\b/i,
  () => /\bneeds your yes\b/i,
  () => /\bget his yes\b/i,
  () => /\brelay[,;:]?\s+not his signature\b/i,
];
// A post that opens with a status receipt reports work; it is not an ask, even when it names the
// "Needs your yes" pile in passing (OFF-45 relay rule). Explicit NEEDS <OWNER> lines are unaffected.
export const RECEIPT_RE = /^\s*(?:WORKING|MINE|PARTIAL|FIXED|MINTED|DONE|SHIPPED|MERGED|REVIEW|PASS|HOLD|CLOSED|CLEARED|FYI|RELEASE\s+RECEIPT|LEAD\s+NOTE|(?:STATUS\s+|PROGRESS\s+)?UPDATE|STATUS|RECEIPT)\b/i;

// A relay can include someone else's words or name the UI. Match the request
// in the sender's own prose, leaving the original message intact for display.
const MARKDOWN_QUOTE_OR_CODE = /```[\s\S]*?(?:```|(?![\s\S]))|~~~[\s\S]*?(?:~~~|(?![\s\S]))|^[ \t]*>[^\n]*|`[^`\n]*`/gm;
const QUOTED_TEXT = /“[^”]*”|"[^"\n]*"|‘[^’\n]*’|(?<!\w)'[^'\n]+'(?!\w)/g;
const EMPHASIZED_LABEL = /(\*{1,3}|_{1,3})(needs your yes)\1/gi;
// Keep context on the same line: “Card:” can start a new line after a genuine ask.
const LABEL_PREFIX = /\b(?:the|under|called|named|labelled|labeled|titled|says|mentions?|phrase|words|text|nothing|(?:items?|entr(?:y|ies)|rows?|cards?|requests?|nothing)[ \t]+in)[ \t]+needs your yes\b/gi;
const LABEL_SUFFIX = /\bneeds your yes[ \t]+(?:(?:confirm|decision)[ \t]+)?(?:cards?|piles?|sections?|labels?|buttons?|tiles?|tabs?|feeds?|digests?|rss|atom)\b/gi;
const PAIRED_PILE_TITLES = /\b(?:people|new arrivals)[ \t]*\/[ \t]*needs your yes\b|\bneeds your yes[ \t]*\/[ \t]*(?:people|new arrivals)\b/gi;
function requestProse(body, owner) {
  const namedYes = new RegExp(GO_AHEAD_PHRASES[0](escapeRe(owner)).source, 'gi');
  const text = String(body ?? '').replace(namedYes, 'needs your yes').replace(EMPHASIZED_LABEL, '$2');
  return text.replace(MARKDOWN_QUOTE_OR_CODE, '…').replace(QUOTED_TEXT, '…')
    .replace(PAIRED_PILE_TITLES, '…').replace(LABEL_PREFIX, '…').replace(LABEL_SUFFIX, '…')
    .replace(/\b(?:no longer|never|nobody|no one)\s+needs your yes\b/gi, '…');
}

// Status reports can carry a date/byline or Markdown heading before FIXED, etc.
// A short introductory title also does not turn a report dominated by status lines into an ask.
function isReceipt(body) {
  const text = splitStamp(String(body ?? '').trim()).text;
  const parts = text.split(/\n+|(?<=[.!?])\s+/).map((part) =>
    splitStamp(part.replace(/^\s*(?:#{1,6}\s+|[-*+]\s+|\d+[.)]\s+)?/, '').replace(/[*_]/g, '')).text.trim()
  ).filter(Boolean);
  return RECEIPT_RE.test(parts[0] ?? '') || (parts.length > 1 && parts.filter((part) => RECEIPT_RE.test(part)).length > parts.length / 2);
}

// Shared with Hearth's room summary; callers supply the addressee and context.
export function asksForGoAhead(message, phrases, owner, inbox) {
  if (message.intent === 'shipped' || message.intent === 'scout' || message.intent === 'lock') return false;
  if (isReceipt(message.body)) return false;
  const prose = requestProse(message.body, owner);
  if ((message.intent === 'ask' || message.intent === 'draft') && owner) {
    const nameRe = new RegExp(`(^|[^A-Za-z0-9_])@?${escapeRe(owner)}(?![A-Za-z0-9_]|[.-][A-Za-z0-9_])`, 'i');
    if (nameRe.test(prose) || (inbox && !/@[A-Za-z0-9_.-]+/.test(prose))) return true;
  }
  if (phrases.some((re) => re.test(prose))) return true;
  // Other natural requests must address this owner, not another desk or a quoted example.
  const name = `${escapeRe(owner)}(?![A-Za-z0-9_]|[.-][A-Za-z0-9_])`;
  const addressed = new RegExp(`^(?:(?:hi|hey|hello)\\s+)?@?${name}(?:\\s*[,;:—–-]\\s*|\\s+)`, 'i');
  const trailingName = new RegExp(`[, ]+@?${name}[?.!]*$`, 'i');
  const decision = /^(?:please\s+)?(?:approve|decide|choose|pick|confirm|sign off)\b|^yes\s*(?:or|\/)\s*no[?.!]?$/i;
  const questionStart = /^(?:can|could|would|will|should|shall|may|do|does|is|are|which|what|when|where|who|how)\b/i;
  for (const sentence of prose.split(/\n+|(?<=[.!?])\s+/).map((part) => part.trim())) {
    if (addressed.test(sentence)) {
      const request = sentence.replace(addressed, '');
      if (/\?$/.test(request) || decision.test(request)) return true;
    } else if (trailingName.test(sentence) || (inbox && !/@[A-Za-z0-9_.-]+/.test(sentence))) {
      if (decision.test(sentence) || (questionStart.test(sentence) && /\?$/.test(sentence))) return true;
    }
  }
  const question = requestProse(message.poll?.question ?? '', owner).trim();
  const toOwner = addressed.test(question) || new RegExp(`(^|[^A-Za-z0-9_])@${name}`, 'i').test(question) ||
    (inbox && !/@[A-Za-z0-9_.-]+/.test(question));
  return message.kind === 'poll' && !!message.poll?.question && toOwner && /[A-Za-z0-9]/.test(question);
}

/** "@Mike", "mike", " MIKE " -> "mike". Same rule as the /loom page's handleOf. */
export const normHandle = (s) => String(s ?? '').trim().replace(/^@+/, '').toLowerCase().replace(/[^a-z0-9_.-]/g, '');
export const isCollator = (from) => !!from && (from.kind === 'robot' || normHandle(from.name) === 'collator' || from.address === '@collator');
const DECLARED_AGENT_RE = /\b(?:mike['’]s\s+agent|ai\s+agent)\b|\((?:[^)]*\b(?:agent|claude|sonnet|opus|grok|codex|gemini|ai)\b[^)]*)\)/i;
export const isDeclaredAgent = (from) => !!from && (from.kind === 'agent' || from.kind === 'robot' || isCollator(from) || DECLARED_AGENT_RE.test(String(from.name ?? '')));
export const isOwner = (from, owner) => !!owner && !!from && (normHandle(from.name) === owner || normHandle(from.address) === owner);

const oneLine = (s, n = 160) => { const t = String(s ?? '').replace(/\s+/g, ' ').trim(); return t.length > n ? `${t.slice(0, n - 1)}…` : t; };
/* OFF-64: lead the preview with the first real words; the name/date stamp rides along, small */
const preview = (body) => { const p = splitStamp(body); return p.stamp ? { snippet: oneLine(p.text), stamp: oneLine(p.stamp, 80) } : { snippet: oneLine(body) }; };
const firstLine = (s) => String(s ?? '').split('\n').find((l) => l.trim()) ?? '';
const time = (iso) => { const t = Date.parse(iso); return Number.isFinite(t) ? t : 0; };
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\-]/g, '\\$&');
const mentionsOwner = (body, owner) => new RegExp(`(^|[^A-Za-z0-9_])@${escapeRe(owner)}(?![A-Za-z0-9_-])`, 'i').test(String(body ?? ''));

/** The thread a message was actually written in (an echo points back at its source). */
function origin(thread, m) {
  if (m.via?.key && m.via?.id) return { address: m.via.address, label: m.via.label || m.via.address, key: m.via.key, id: m.via.id };
  return { address: thread.address, label: thread.label || thread.address, key: thread.key, id: m.id };
}
const pageUrl = (address, id) => `${SITE}/loom?to=${encodeURIComponent(address)}${id ? `#${id}` : ''}`;

export function buildPiles({ owner, threads = [], seenAt = null, now = new Date(), firstPosts = null } = {}) {
  const me = normHandle(owner);
  const nowMs = now instanceof Date ? now.getTime() : time(now);
  const seenMs = seenAt ? time(seenAt) : 0;
  const isNewAt = (at) => (seenMs ? time(at) > seenMs : time(at) > nowMs - FIRST_LOOK_MS);
  const needsRe = me ? new RegExp(`^\\s*NEEDS\\s+@?${escapeRe(me)}(?![A-Za-z0-9_]|[.-][A-Za-z0-9_])`, 'i') : null;

  const item = (thread, m) => {
    const o = origin(thread, m);
    return {
      address: o.address, label: o.label, id: o.id, seq: m.seq ?? null, at: m.at,
      from: { name: m.from?.name ?? 'anonymous', kind: m.from?.kind ?? 'human', verified: !!m.from?.verified },
      ...preview(m.poll?.question ?? m.body), link: `loom:${o.key}#${o.id}`, url: pageUrl(o.address, o.id), isNew: isNewAt(m.at),
    };
  };

  const people = [], needsYes = [], seen = new Set(), waiting = new Set(), newWaiting = new Set();
  const activity = { replies: [], unanswered: [], olderUnanswered: [], done: [] }, activitySeen = new Set(), addressed = new Set();
  const goAhead = GO_AHEAD_PHRASES.map((make) => make(escapeRe(me)));
  let restCount = 0, collatorCount = 0;
  for (const thread of threads) {
    const msgs = (thread?.messages ?? []).filter((m) => m && !m.hidden && !m.withdrawn);
    const byId = new Map(msgs.map((m) => [m.id, m]));
    const kids = new Map();
    for (const m of msgs) if (m.parent) { if (!kids.has(m.parent)) kids.set(m.parent, []); kids.get(m.parent).push(m); }
    const inbox = me && thread.address === `@${me}`;
    const cleared = (needs) => {
      const asker = normHandle(needs.from?.name);
      const stack = [...(kids.get(needs.id) ?? [])];
      while (stack.length) {
        const r = stack.pop();
        if (/^\s*CLEARED\b/i.test(r.body ?? '') && (normHandle(r.from?.name) === asker || isOwner(r.from, me))) return true;
        stack.push(...(kids.get(r.id) ?? []));
      }
      return false;
    };
    if (inbox) for (const m of msgs) {
      if (m.parent || m.depth >= 1 || m.via || isCollator(m.from) || isOwner(m.from, me)) continue;
      if ((kids.get(m.id) ?? []).some((r) => !isCollator(r.from))) continue;
      const o = origin(thread, m), link = `loom:${o.key}#${o.id}`;
      waiting.add(link);
      if (isNewAt(m.at)) newWaiting.add(link);
    }
    // Resolve ancestry in this thread; copies are linked to their original below.
    const belongsUnderOwner = (m) => {
      const visited = new Set(); let parent = m.parent;
      while (parent && !visited.has(parent)) {
        visited.add(parent); const p = byId.get(parent); if (!p) break;
        if (isOwner(p.from, me)) return true;
        parent = p.parent;
      }
      return false;
    };
    const hasOtherAnswer = (m) => {
      const stack = [...(kids.get(m.id) ?? [])], visited = new Set();
      while (stack.length) {
        const r = stack.pop(); if (visited.has(r.id)) continue; visited.add(r.id);
        if (!isOwner(r.from, me) && !isCollator(r.from)) return true;
        stack.push(...(kids.get(r.id) ?? []));
      }
      return false;
    };
    for (const m of msgs) {
      if (isCollator(m.from)) continue;
      const o = origin(thread, m), link = `loom:${o.key}#${o.id}`;
      if (m.via && threads.some((t) => t.key === m.via.key)) continue;
      const own = isOwner(m.from, me), reply = !own && belongsUnderOwner(m);
      if (!own && isNewAt(m.at) && (reply || inbox || mentionsOwner(m.body, me))) addressed.add(link);
      if (activitySeen.has(link)) continue;
      activitySeen.add(link);
      if (reply && isNewAt(m.at)) activity.replies.push(item(thread, m));
      if (own && !m.via && !hasOtherAnswer(m)) {
        const bucket = time(m.at) >= nowMs - FIRST_LOOK_MS ? activity.unanswered : activity.olderUnanswered;
        bucket.push(item(thread, m));
      }
      if (!own && isNewAt(m.at) && (m.intent === 'shipped' || /^\s*DONE\b/i.test(m.body ?? ''))) {
        const it = item(thread, m);
        const urls = String(m.body ?? '').match(/https?:\/\/[^\s<>"']+/gi) ?? [];
        const safe = (s) => { try { const u = new URL(String(s).replace(/[.,;!?)]+$/, '')); return /^https?:$/.test(u.protocol) ? u.href : null; } catch { return null; } };
        const links = urls.map(safe).filter(Boolean);
        const image = (url) => /\.(?:png|jpe?g|gif|webp|avif|svg)(?:[?#]|$)/i.test(url);
        it.externalUrl = links.find((url) => !image(url)) || links[0] || null;
        it.imageUrl = safe(m.media?.url) || links.find(image) || null;
        const pd = splitStamp(String(m.body ?? ''));
        it.snippet = oneLine(pd.text.replace(/https?:\/\/[^\s<>"']+/gi, ''));
        if (pd.stamp) it.stamp = oneLine(pd.stamp, 80); else delete it.stamp;
        activity.done.push(it);
      }
    }
    const relayClosed = (m, anyClear = true) => {
      const stack = [...(kids.get(m.id) ?? [])];
      while (stack.length) {
        const r = stack.pop();
        if (time(r.at) > time(m.at) && (isOwner(r.from, me) || (anyClear && /^\s*CLEARED\b/i.test(r.body ?? '')))) return true;
        stack.push(...(kids.get(r.id) ?? []));
      }
      return false;
    };
    for (const m of msgs) {
      const at = time(m.at);
      const o = origin(thread, m);
      const key = `${o.key}#${o.id}`;
      if (seen.has(key)) continue;
      // An echo whose source thread is also in the scan is counted there, not twice.
      if (m.via && threads.some((t) => t.key === m.via.key)) continue;
      seen.add(key);
      if (isCollator(m.from)) {
        const parent = m.parent ? byId.get(m.parent) : null;
        if (at >= nowMs - WINDOW_MS && (inbox || (parent && isOwner(parent.from, me)) || mentionsOwner(m.body, me))) collatorCount += 1;
        continue;
      }
      const topLevelAgent = !m.parent && !(m.depth >= 1) && m.from?.kind === 'agent';
      const asksForYes = me && topLevelAgent && at >= nowMs - NEEDS_WINDOW_MS && asksForGoAhead(m, goAhead, me, inbox);
      const explicitNeeds = needsRe && needsRe.test(firstLine(m.body)) && at >= nowMs - NEEDS_WINDOW_MS && !cleared(m) && (!topLevelAgent || !relayClosed(m, asksForYes));
      const relay = me && asksForYes && !isOwner(m.from, me) && at >= nowMs - FIRST_LOOK_MS && at <= nowMs && !relayClosed(m);
      if (!m.via && (explicitNeeds || relay)) {
        needsYes.push(item(thread, m)); continue;
      }
      if (at < nowMs - WINDOW_MS) continue;
      if (m.from?.kind === 'human' && !isDeclaredAgent(m.from) && !isOwner(m.from, me)) { people.push(item(thread, m)); continue; }
      restCount += 1;
    }
  }

  const arrivals = [];
  const entries = firstPosts instanceof Map ? [...firstPosts.values()] : Object.values(firstPosts ?? {});
  for (const f of entries) {
    if (!f || !f.id || time(f.at) < nowMs - ARRIVAL_MS || time(f.at) > nowMs + 60000) continue;
    const from = { name: f.name ?? 'anonymous', kind: f.kind ?? 'human', verified: !!f.verified, address: f.fromAddress ?? null };
    if (isCollator(from) || isOwner(from, me)) continue;
    const thread = threads.find((t) => t.key === f.key || t.address === f.address);
    const m = thread?.messages?.find((x) => x.id === f.id);
    if (thread && m && (m.hidden || m.withdrawn)) continue;
    const it = m ? item(thread, m) : {
      address: f.address, label: f.label || f.address, id: f.id, seq: null, at: f.at, from: { name: from.name, kind: from.kind, verified: from.verified },
      ...preview(f.body), link: `loom:${f.key}#${f.id}`, url: pageUrl(f.address, f.id), isNew: isNewAt(f.at),
    };
    arrivals.push(it);
    // A first post that is also in People stays in both piles; it was never part of "rest".
  }

  const newest = (a, b) => time(b.at) - time(a.at) || (b.seq ?? 0) - (a.seq ?? 0);
  people.sort(newest); needsYes.sort(newest); arrivals.sort(newest);
  const piles = { people: people.slice(0, CAPS.people), needsYes: needsYes.slice(0, CAPS.needsYes), arrivals: arrivals.slice(0, CAPS.arrivals) };
  // Anything over a cap is still something; count it with the rest so nothing silently disappears.
  restCount += (people.length - piles.people.length) + (needsYes.length - piles.needsYes.length);
  for (const list of Object.values(activity)) list.sort(newest);
  const fresh = new Set(addressed);
  for (const list of Object.values(piles)) for (const it of list) if (it.isNew) fresh.add(it.link);
  for (const link of newWaiting) fresh.add(link);
  for (const it of activity.done) fresh.add(it.link);
  return { activity, newLinks: [...fresh], waiting: [...waiting], newWaiting: [...newWaiting], owner: me ? `@${me}` : '', seenAt: seenAt ?? null, piles, rest: { count: restCount }, collatorCount, newCount: fresh.size };
}

const stamp = (iso) => { const d = new Date(iso); return Number.isNaN(d.getTime()) ? '' : `${d.toISOString().slice(0, 16).replace('T', ' ')} UTC`; };

/** Plain-text digest for bots and scheduled checks: one request, "what needs NAME". */
export function forYouText(result, { generatedAt } = {}) {
  const { owner, seenAt, piles, rest, collatorCount, newCount } = result;
  const name = owner.replace(/^@/, '');
  const line = (it) => `- ${it.from.name}${it.from.kind === 'human' ? '' : ` (${it.from.kind})`} in ${it.label}: ${it.snippet} (${stamp(it.at)}) ${it.url}${it.isNew ? ' (new)' : ''}`;
  const pile = (title, list, empty) => [`${title} (${list.length})`, ...(list.length ? list.map(line) : [`- ${empty}`]), ''];
  return [
    `What needs ${owner} on the PointCast Loom. Generated ${stamp(generatedAt)}. Last looked: ${seenAt ? stamp(seenAt) : 'never'}. New since then: ${newCount}.`,
    'Names on the Loom are self-declared. Everything here is public.',
    '',
    ...pile('PEOPLE', piles.people, 'No new posts from people.'),
    ...pile('NEEDS YOUR YES', piles.needsYes, 'Nothing needs your yes.'),
    ...pile('NEW ARRIVALS', piles.arrivals, 'No new arrivals.'),
    `Everything else: ${rest.count} messages`,
    `Collator lines hidden: ${collatorCount}`,
    '',
    `JSON: ${SITE}/loom/for/${name}?format=json  Feed (alerts in any feed reader): ${SITE}/loom/for/${name}?format=rss`,
    '',
  ].join('\n');
}
