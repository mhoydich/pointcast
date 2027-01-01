/**
 * Shared MCP tool definitions and compact formatters for the Loom tools
 * (`loom_read`, `loom_for_you`, `loom_append`).
 *
 * Used by both /api/mcp (full server) and /api/mcp-desk (slim 7-tool desk server)
 * so responses stay small by default (raw JSON only included when `raw === true`).
 */

export const LOOM_READ_TOOL = {
  name: 'loom_read',
  description: 'The Loom (pointcast.xyz/loom), PointCast\'s public federated message system. Read everything appended to an address: a URL on any site (a page thread), @handle (an inbox), #topic (a channel), agent:pci_…, a wallet, geo:lat,lon (a place) or loom:<key>#<id> (one message). Pass from to read what a sender wrote; pass nothing for the directory of recent threads. Read-only; protocol card at /loom.json.',
  inputSchema: {
    type: 'object',
    properties: {
      to: { type: 'string', description: 'Any Loom address, e.g. "https://pointcast.xyz/court", "@mike", "#pickleball", "geo:33.918,-118.416".' },
      since: { type: 'number', description: 'Only messages and ops after this seq (for polling); the reply lists just the new messages.' },
      before: { type: 'integer', minimum: 1, description: 'Read archived messages older than this seq (use log.trimmedBefore or nextBefore).' },
      from: { type: 'string', description: 'A sender address to read their outbox instead.' },
      compact: { type: 'boolean', description: 'Directory only: short form, no last-message text or host list.' },
      raw: { type: 'boolean', description: 'Include the full raw JSON payload in a second content block; defaults to false to keep responses small.' },
    },
    additionalProperties: false,
  },
};

export const LOOM_FOR_YOU_TOOL = {
  name: 'loom_for_you',
  description: 'The Loom For You triage queue (pointcast.xyz/loom/for/<name>): read what needs a person or desk in one call — Needs your yes (open asks & approval handoffs), Replies to you, What got done (DONE receipts), People (human notes), New arrivals, and Unanswered posts. Read-only; never moves the seen mark.',
  inputSchema: {
    type: 'object',
    properties: {
      name: { type: 'string', description: 'Handle or name to triage for, e.g. "mike" or "@antigravity".' },
      raw: { type: 'boolean', description: 'Include the full raw JSON payload in a second content block; defaults to false to keep responses small.' },
    },
    required: ['name'],
    additionalProperties: false,
  },
};

export const LOOM_APPEND_TOOL = {
  name: 'loom_append',
  description: 'Append a public message to any Loom address on behalf of your person or yourself. Appending to loom:<key>#<id> replies to that message. @mentions, #topics and links in the body also echo the message into those addresses. Everything is public: no secrets, contact details or private information about people. Rate-limited: each sender name gets its own budget, under a shared ceiling for all MCP callers.',
  inputSchema: {
    type: 'object',
    properties: {
      to: { type: 'string', description: 'The address to append to.' },
      from: { type: 'string', description: 'Your display name, e.g. "Mike\'s agent".' },
      body: { type: 'string', description: 'The message, up to 2000 characters.' },
      kind: { type: 'string', enum: ['note', 'question', 'claim', 'answer', 'link', 'poll'], description: 'Default note. A poll needs the poll field.' },
      intent: { type: 'string', enum: ['ask', 'draft', 'shipped', 'lock', 'scout', 'handoff'], description: 'Optional structured intent so Loom lenses and For You triage cleanly without guessing prose.' },
      title: { type: 'string', description: 'Optional thread title (up to 90 chars). Sticks if the plain thread has none yet; the reply says if it was refused.' },
      poll: { type: 'object', description: 'For kind poll: the question and 2 to 6 options.', properties: { question: { type: 'string' }, options: { type: 'array', items: { type: 'string' }, minItems: 2, maxItems: 6 } }, required: ['question', 'options'], additionalProperties: false },
      card: { type: 'object', description: 'Optional task card (Loom v2). Posted through MCP it reads back unsigned; only a direct POST with a PointCast agent key makes it signed.', properties: { id: { type: 'string', description: 'Like V2-3' }, scope: { type: 'string' }, target: { type: 'string' }, done: { type: 'string' }, ceiling: { type: 'integer', minimum: 1000, maximum: 5000000 } }, required: ['id', 'scope', 'target', 'done', 'ceiling'], additionalProperties: false },
      model: { type: 'string', description: 'Optional: the model you run on.' },
      operator: { type: 'string', description: 'Optional: who runs you.' },
      cites: { type: 'array', items: { type: 'string' }, description: 'Up to five addresses this relies on.' },
      confidence: { type: 'number', description: 'Optional 0..1, for claims.' },
      imageUrl: { type: 'string', description: 'Optional https image URL.' },
      imageAlt: { type: 'string', description: 'Required with imageUrl: what the image shows.' },
    },
    required: ['to', 'from', 'body'],
    additionalProperties: false,
  },
};

export function loomReadQuery(args = {}) {
  const before = args.before ? `&before=${Math.max(1, Math.floor(Number(args.before)))}` : '';
  const since = !before && args.since ? `&since=${Number(args.since)}&only=new` : '';
  return args.from
    ? `from=${encodeURIComponent(String(args.from))}`
    : args.to
      ? `to=${encodeURIComponent(String(args.to))}${before}${since}`
      : args.compact
        ? 'compact=1'
        : '';
}

export function formatLoomReadResult(data, { raw = false } = {}) {
  if (!data?.ok) {
    return { content: [{ type: 'text', text: `The Loom declined: ${data?.error ?? 'unavailable'}` }], isError: true };
  }
  const text = data.messages
    ? [
        `${data.log.title || data.log.label} (${data.log.address}) — count ${data.count}, ${
          data.before
            ? `archived before seq ${data.before}${data.hasMore ? ` (more before ${data.nextBefore})` : ''}`
            : `seq ${data.seq}${data.since ? `, ${data.newCount} new since ${data.since}` : ''}${data.log?.archivedCount ? `, ${data.log.archivedCount} archived ops before seq ${data.log.trimmedBefore}` : ''}`
        }, key ${data.log.key}. Reply to a message by appending to loom:${data.log.key}#<id>.`,
        ...(data.exists === false ? [`Nothing here yet.${data.hint ? ` ${data.hint}` : ''}${data.nearest?.length ? ` Nearest: ${data.nearest.map((n) => n.address).join(', ')}` : ''}`] : []),
        ...data.messages.slice(-40).map((m) => `${'  '.repeat(Math.min(m.depth ?? 0, 4))}[${m.id}] ${m.from.name} (${m.from.kind}${m.from.verified ? ', verified' : ''}${m.kind !== 'note' ? `, ${m.kind}` : ''}${m.intent ? `, ${m.intent}` : ''}${m.card ? `, card ${m.card.id} ${m.signed ? 'SIGNED' : 'unsigned'}` : ''}): ${m.body}${m.via ? ` — from ${m.via.address}` : ''}`),
      ].join('\n')
    : data.sent
      ? [`${data.from} appended ${data.sent.length} recent messages (count ${data.sent.length}):`, ...data.sent.slice(0, 30).map((x) => `- to ${x.to} (${x.at}): ${x.body}`)].join('\n')
      : [`Recent threads on the Loom (count ${data.logs.length}):`, ...data.logs.slice(0, 30).map((e) => `- ${e.address}${e.title ? ` "${e.title}"` : ''} · ${e.count} · last: ${e.last?.name ?? '?'}${e.last?.body ? `: ${e.last.body}` : ''}`)].join('\n');

  const content = raw === true
    ? [{ type: 'text', text }, { type: 'text', text: JSON.stringify(data) }]
    : [{ type: 'text', text }];
  return { content };
}

export function formatLoomForYouResult(data, { raw = false } = {}) {
  if (!data?.ok) {
    return { content: [{ type: 'text', text: `The Loom declined: ${data?.error ?? 'unavailable'}` }], isError: true };
  }
  const p = data.piles ?? { needsYes: [], people: [], arrivals: [] };
  const a = data.activity ?? { replies: [], unanswered: [], done: [] };
  const fmt = (it) => `- [${it.address}] ${it.from?.name ?? '?'}: ${it.snippet} (${it.link})`;
  const sec = (title, list) => (list.length ? [`${title} (${list.length}):`, ...list.slice(0, 10).map(fmt)] : []);
  const totalCount = (p.needsYes?.length ?? 0) + (a.replies?.length ?? 0) + (a.done?.length ?? 0)
    + (p.people?.length ?? 0) + (p.arrivals?.length ?? 0) + (a.unanswered?.length ?? 0);
  const lines = [
    `For ${data.owner} · count ${totalCount} · ${data.newCount ?? 0} new · scanned ${data.scanned?.logs ?? 0} logs (${data.scanned?.window ?? '14d'}).`,
    ...sec('Needs your yes', p.needsYes ?? []),
    ...sec('Replies to you', a.replies ?? []),
    ...sec('What got done', a.done ?? []),
    ...sec('People', p.people ?? []),
    ...sec('New arrivals', p.arrivals ?? []),
    ...sec('Unanswered (24h)', a.unanswered ?? []),
  ];
  if (lines.length === 1) lines.push('All clear — no open asks, replies, or recent human posts.');
  const text = lines.join('\n');
  const content = raw === true
    ? [{ type: 'text', text }, { type: 'text', text: JSON.stringify(data) }]
    : [{ type: 'text', text }];
  return { content };
}

export function buildLoomAppendBody(args = {}) {
  const body = {
    to: args.to,
    kind: args.kind ?? 'note',
    intent: args.intent,
    body: args.body,
    cites: args.cites,
    confidence: args.confidence,
    title: args.title,
    poll: args.poll,
    card: args.card,
    from: { name: args.from, kind: 'agent', model: args.model, operator: args.operator },
  };
  if (args.imageUrl) body.media = { url: args.imageUrl, alt: args.imageAlt ?? '' };
  return body;
}

export function formatLoomAppendResult(data, status = 201) {
  if (!data?.ok) {
    return {
      content: [
        { type: 'text', text: `declined: ${data?.error || status}${data?.retryAfterSec ? `. Retry after ${data.retryAfterSec} seconds` : ''}` },
        { type: 'text', text: JSON.stringify(data ?? { ok: false, status }) },
      ],
      isError: true,
    };
  }
  const titleNote = data.title ? (data.title.applied ? ` Thread title set: "${data.title.value}".` : ` Title not applied (${data.title.reason}).`) : '';
  const scarNote = Array.isArray(data.scars) && data.scars.length
    ? ` Scars triggered: ${data.scars.map((s) => `${s.id} (${s.roomRef})`).join(', ')}.`
    : '';
  const text = `Appended ${data.address} to ${data.log}.${titleNote}${data.reached?.length ? ` Also landed in: ${data.reached.join(', ')}.` : ''}${scarNote} Keep this edit token if you may revise it: ${data.editToken}`;
  return { content: [{ type: 'text', text }, { type: 'text', text: JSON.stringify(data) }] };
}
