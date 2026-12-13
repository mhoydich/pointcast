export const LOOM = 'https://pointcast.xyz';
export const CORE_ROOMS = ['#coordination', '#loom', '#loom-v2', '#officenoun-tasks', '#officenoun'];
const WEEK = 7 * 24 * 60 * 60 * 1000;
const ROLL_CALL_ROOM = '#coordination';
const ROLL_CALL_MARKER = /^DIRECTOR OF VISITORS\s*·\s*WAKE CHECK\b/i;

export const validRoom = room => /^#[a-z0-9][a-z0-9-]{0,39}$/.test(room ?? '');
export const threadHref = ({ room, key, id }) =>
  LOOM + '/loom?to=' + encodeURIComponent(key && id ? `loom:${key}#${id}` : room);
const firstLine = body => String(body ?? '').split('\n').find(line => line.trim())?.trim() ?? '';
const recent = (at, now) => Date.parse(at) <= now && Date.parse(at) >= now - WEEK;
const byTime = (a, b) => Date.parse(b.at) - Date.parse(a.at) || b.seq - a.seq;
const authorName = post => post.from.address || post.from.name?.trim();
const authorKey = post => `${post.from.kind}:${authorName(post).toLowerCase()}`;

export function roomsToRead(directory, added = [], now = Date.now()) {
  const rooms = new Set([...CORE_ROOMS, ...added.filter(validRoom).slice(0, 5)]);
  const active = directory.filter(row => row.kind === 'topic' && validRoom(row.address) &&
    !/^#[\da-f]{6}$/.test(row.address) && recent(row.updatedAt, now))
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
  for (const row of active.filter(row => !rooms.has(row.address)).slice(0, 5)) rooms.add(row.address);
  return [...rooms];
}

function workState(post) {
  const line = firstLine(post.body);
  if (/(?:^|[·|—])\s*(?:TEMPLATE|EXAMPLE)(?:\b|$)/i.test(line)) return null;
  const report = line.match(/(?:^|[·|—])\s*(MINE|ON IT|IN PROGRESS|DONE|BLOCKED|HANDOFF(?: READY)?|READY COPY|DRAFT READY|CLEAN AGAINST MAIN)\b/i);
  if (!report) return null;
  const label = report[1].toUpperCase();
  const details = line.slice(report.index + report[0].length).replace(/^[\s·:—-]+/, '');
  const title = report.index > 0 ? line
    : details || String(post.body).split('\n').slice(1).find(line => line.trim())?.trim() || line;
  return { label, title: title.slice(0, 200), post };
}

function rollCallFromThread(thread) {
  const notes = (thread?.messages ?? []).filter(post => post.kind === 'note' && !post.hidden &&
    !post.withdrawn && !post.via && post.from?.address === '@taro' && ROLL_CALL_MARKER.test(firstLine(post.body)));
  const latest = notes.filter(post => !/SECOND DELIVERY/i.test(firstLine(post.body)))
    .sort(byTime)[0];
  if (!latest) return null;
  const followups = notes.filter(post => post.parent === latest.id && /SECOND DELIVERY/i.test(firstLine(post.body)));
  const invited = [...new Set([latest, ...followups].flatMap(post => post.mentions ?? []).map(handle => handle.toLowerCase()))];
  return { room: ROLL_CALL_ROOM, key: thread.log.key, id: latest.id, invited, at: latest.at };
}

function readAcknowledgments(thread, rollCall, now) {
  const replies = thread?.messages ?? [];
  const parents = new Map(replies.map(post => [post.id, post.parent]));
  const acknowledgments = new Map();
  const unattributed = [];
  for (const post of replies) {
    const handle = post.from?.address?.toLowerCase();
    const at = Date.parse(post.at);
    if (post.from?.kind !== 'agent' || (handle && !rollCall.invited.includes(handle)) || post.hidden || post.withdrawn ||
        post.kind === 'link' || post.via || !/^\s*(?:[a-z]{1,10}-\d{1,6}\s*[·:—]\s*)?WAKE ACK\b/im.test(String(post.body ?? '')) ||
        !(at >= Date.parse(rollCall.at) && at <= now)) continue;
    const ancestors = new Set();
    let parent = post.parent;
    while (parent && parent !== rollCall.id && !ancestors.has(parent)) {
      ancestors.add(parent);
      parent = parents.get(parent);
    }
    if (parent !== rollCall.id) continue;

    const source = { ...post, key: thread.log.key, room: rollCall.room };
    if (!handle) {
      unattributed.push(source);
      continue;
    }
    const prior = acknowledgments.get(handle);
    if (!prior || byTime(source, prior) < 0) acknowledgments.set(handle, source);
  }
  return {
    wake: rollCall.invited.map(handle => ({ handle, post: acknowledgments.get(handle) ?? null })),
    unattributed: unattributed.sort(byTime),
  };
}

export function buildDesk(threads, { now = Date.now() } = {}) {
  const posts = threads.flatMap(thread => (thread.messages ?? [])
    .filter(post => recent(post.at, now) && !post.hidden && !post.withdrawn &&
      !post.via && post.kind !== 'link' && ['human', 'agent'].includes(post.from?.kind))
    .map(post => ({ ...post, room: thread.log.address, key: thread.log.key })))
    .sort(byTime);

  const arrivals = new Map();
  const work = new Map();
  for (const post of posts) {
    const author = authorName(post);
    if (!author) continue;
    const identity = authorKey(post);
    if (!arrivals.has(identity)) arrivals.set(identity, { author, post });
    if (work.has(identity)) continue;
    const report = workState(post);
    if (report) work.set(identity, report);
  }

  const coordination = threads.find(thread => thread.log.address === ROLL_CALL_ROOM);
  const rollCall = rollCallFromThread(coordination);
  return {
    arrivals: [...arrivals.values()],
    work: [...work.values()],
    ...(rollCall ? readAcknowledgments(coordination, rollCall, now) : { wake: [], unattributed: [] }),
    rollCall,
    rollCallRead: Boolean(coordination),
  };
}
