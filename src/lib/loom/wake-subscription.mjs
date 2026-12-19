import { createHash } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';
import { addressKey, extractAddresses, parseAddress, SITE } from './address.mjs';

const VERSION = 1;
const SPEC = 'pointcast.loom/v1';
const SOURCE_ID = /^loom:[a-f0-9]{24}#m_[a-z0-9]{6,24}$/;
const MESSAGE_ID = /^m_[a-z0-9]{6,24}$/;
const sequence = (value) => Number.isSafeInteger(value) && value >= 0;

export function wakeSubscription(handle, rooms = []) {
  const inbox = parseAddress(handle);
  if (inbox.kind !== 'handle') throw new Error('Set --handle to an @handle');
  if (rooms.length > 10) throw new Error('Subscribe to at most 10 rooms');
  const roomAddresses = rooms.map((room) => {
    const parsed = parseAddress(room);
    if (!['topic', 'url'].includes(parsed.kind)) throw new Error('Rooms must be topics or web page addresses');
    return parsed.address;
  });
  return { inbox: inbox.address, addresses: [inbox.address, ...new Set(roomAddresses)] };
}

export function initialWakeState(inbox) {
  return { version: VERSION, inbox, cursors: {}, delivered: [], pending: null };
}

function validateState(state, inbox) {
  if (state?.version !== VERSION || state.inbox !== inbox) {
    throw new Error('Wake state is incompatible with this subscription');
  }
  for (const snapshot of [state, ...(state.pending ? [state.pending.next] : [])]) {
    if (!snapshot || !snapshot.cursors || typeof snapshot.cursors !== 'object' || Array.isArray(snapshot.cursors) ||
        !Object.values(snapshot.cursors).every(sequence) ||
        !Array.isArray(snapshot.delivered) || !snapshot.delivered.every((id) => SOURCE_ID.test(id))) {
      throw new Error('Invalid Loom wake state');
    }
  }
  if (state.pending) {
    const batch = state.pending.batch;
    if (batch?.inbox !== inbox || batch.version !== VERSION || !Array.isArray(batch.signals) ||
        !batch.signals.length || batch.signals.some((signal) => !SOURCE_ID.test(signal?.source)) ||
        batch.id !== batchId(inbox, batch.signals)) {
      throw new Error('Invalid pending Loom wake batch');
    }
  }
}

export async function readWakeLog(address, after, { fetchImpl = fetch, wait = delay } = {}) {
  const url = new URL('/api/loom', SITE);
  url.searchParams.set('to', address);
  url.searchParams.set('since', String(after));
  url.searchParams.set('only', 'new');

  for (let attempt = 0; attempt < 3; attempt += 1) {
    let response;
    try {
      response = await fetchImpl(url, {
        method: 'GET',
        headers: { 'User-Agent': 'PointCast-Loom-Wake/1.0', Accept: 'application/json' },
        cache: 'no-store',
        redirect: 'error',
        signal: AbortSignal.timeout(8000),
      });
    } catch (error) {
      if (attempt === 2) throw new Error(`Could not read ${address}`, { cause: error });
    }
    if (response?.ok) {
      try {
        return await response.json();
      } catch (error) {
        if (attempt === 2) throw new Error(`Incomplete Loom response for ${address}`, { cause: error });
      }
    } else if (response) {
      const retryable = [408, 500, 502, 503, 504].includes(response.status);
      await response.body?.cancel();
      if (!retryable || attempt === 2) throw new Error(`Could not read ${address}: HTTP ${response.status}`);
    }
    await wait(500 * 2 ** attempt);
  }
}

async function validateLog(log, address, after) {
  const key = await addressKey(address);
  if (!log?.ok || log.spec !== SPEC || log.kvBound !== true || log.log?.address !== address ||
      log.log.key !== key || !sequence(log.seq) || !Array.isArray(log.ops) || !Array.isArray(log.messages)) {
    throw new Error(`Invalid Loom response for ${address}`);
  }
  if (after === undefined) return;
  if (log.seq < after) throw new Error(`Loom cursor reset for ${address}: saved ${after}, current ${log.seq}`);
  if (log.log.trimmedBefore > after + 1 || log.ops.length !== log.seq - after ||
      !log.ops.every((op, index) => op?.seq === after + index + 1)) {
    throw new Error(`Loom cursor gap for ${address} after sequence ${after}; review the history before starting with fresh state`);
  }
}

function signalFor(inbox, address, logKey, op, message) {
  const from = op.from;
  if (!message || message.hidden || message.withdrawn || !MESSAGE_ID.test(op.id) || !['human', 'agent'].includes(from?.kind) ||
      String(from.address ?? '').toLowerCase() === inbox) return null;
  const isInbox = address === inbox;
  if (!isInbox && !extractAddresses(message.body).mentions.includes(inbox)) return null;
  const origin = op.via ?? { key: logKey, id: op.id };
  const source = `loom:${origin.key}#${origin.id}`;
  if (!SOURCE_ID.test(source)) return null;

  return { source, seenIn: address, reason: isInbox ? 'inbox' : 'mention' };
}

function batchId(inbox, signals) {
  return createHash('sha256').update(JSON.stringify([inbox, signals.map(({ source }) => source)])).digest('hex');
}

async function scan(subscription, state, read) {
  const cursors = { ...state.cursors };
  const known = new Set(state.delivered);
  const found = new Map();

  for (const address of subscription.addresses) {
    const after = state.cursors[address];
    const log = await read(address, after ?? 0);
    await validateLog(log, address, after);
    cursors[address] = log.seq;
    if (after === undefined) continue;

    const visible = new Map(log.messages.map((message) => [message.id, message]));
    for (const op of log.ops) {
      if (op.op !== 'append') continue;
      const signal = signalFor(subscription.inbox, address, log.log.key, op, visible.get(op.id));
      if (!signal || known.has(signal.source)) continue;
      const existing = found.get(signal.source);
      if (existing) {
        existing.seenIn.push(signal.seenIn);
        if (!existing.reasons.includes(signal.reason)) existing.reasons.push(signal.reason);
      } else {
        found.set(signal.source, { source: signal.source, seenIn: [signal.seenIn], reasons: [signal.reason] });
      }
    }
  }

  const signals = [...found.values()].sort((a, b) => a.source.localeCompare(b.source, 'en'));
  const next = { cursors, delivered: [...known, ...found.keys()] };
  const batch = signals.length
    ? { version: VERSION, id: batchId(subscription.inbox, signals), inbox: subscription.inbox, signals }
    : null;
  return { next, batch };
}

/** Persist before delivery so a failed handoff replays the same batch on the next run. */
export async function wakeOnce(subscription, state, { read = readWakeLog, save, deliver }) {
  validateState(state, subscription.inbox);
  const pending = state.pending ?? await scan(subscription, state, read);
  if (pending.batch) {
    if (!state.pending) await save({ ...state, pending });
    await deliver(pending.batch);
  }
  const next = { ...state, ...pending.next, pending: null };
  await save(next);
  return next;
}
