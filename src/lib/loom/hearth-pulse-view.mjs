/**
 * Pure, XSS-safe view helpers & bounded read-only loader for /loom/hearth/pulse.
 *
 * Strictly read-only (GET /api/loom?compact=1 + top active topic rooms), zero
 * writes, zero approval buttons. All untrusted text is escaped via hearth.mjs `esc`.
 */

import { ago, esc, roomHref } from './hearth.mjs';
import { DEFAULT_WINDOW_MS, digestTown } from './room-digest.mjs';

export const DEFAULT_PULSE_LIMIT = 14;
export const PULSE_CONCURRENCY = 3;

async function fetchJson(request, url) {
  const res = await request(url, {
    headers: { accept: 'application/json' },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`Loom read failed (${res.status})`);
  const data = await res.json();
  if (!data || data.ok !== true) throw new Error('Loom read failed');
  return { data, serverTime: Date.parse(res.headers?.get?.('date') ?? '') };
}

/**
 * Fetches the top active Loom topic rooms in bounded parallel batches and runs
 * digestTown() to produce the 3-zoom understanding snapshot.
 */
export async function readPulseDigest({
  request = fetch,
  limit = DEFAULT_PULSE_LIMIT,
  concurrency = PULSE_CONCURRENCY,
  now,
  windowMs = DEFAULT_WINDOW_MS,
  preferApi = true,
} = {}) {
  // Fast path: single-request read-only JSON twin (/api/loom-pulse).
  if (preferApi) {
    try {
      const hours = Math.max(1, Math.min(168, Math.round(windowMs / 3600000)));
      const { data } = await fetchJson(
        request,
        `/api/loom-pulse?limit=${encodeURIComponent(limit)}&hours=${encodeURIComponent(hours)}`,
      );
      if (data?.digest?.zoom5s && data?.digest?.zoom30s && data?.digest?.zoom3m) {
        return {
          digest: data.digest,
          unavailable: Array.isArray(data.unavailable) ? data.unavailable : [],
          checkedRooms: Number(data.checkedRooms) || 0,
          source: 'api',
        };
      }
    } catch { /* fall back gracefully to client-side room reads */ }
  }

  const { data, serverTime } = await fetchJson(request, '/api/loom?compact=1');
  if (!Array.isArray(data.logs)) throw new Error('Room directory unavailable');

  const asOf = now ?? (Number.isFinite(serverTime) ? serverTime : Date.now());
  const cutoff = asOf - windowMs;
  const candidates = data.logs
    .filter((entry) => entry && entry.kind === 'topic' && Date.parse(entry.updatedAt || '') >= cutoff)
    .sort((a, b) => Date.parse(b.updatedAt || '') - Date.parse(a.updatedAt || ''))
    .slice(0, Math.max(1, Math.min(24, limit)));

  const rooms = [];
  const unavailable = [];
  let cursor = 0;

  async function worker() {
    while (cursor < candidates.length) {
      const entry = candidates[cursor++];
      try {
        const { data: roomData } = await fetchJson(
          request,
          `/api/loom?to=${encodeURIComponent(entry.address)}`,
        );
        if (Array.isArray(roomData.messages)) {
          rooms.push({
            address: entry.address,
            title: entry.title || null,
            messages: roomData.messages,
          });
        } else {
          unavailable.push(entry.address);
        }
      } catch {
        unavailable.push(entry.address);
      }
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, candidates.length || 1) }, () => worker());
  await Promise.all(workers);

  const digest = digestTown(rooms, { now: asOf, windowMs });
  return { digest, unavailable, checkedRooms: candidates.length, source: 'fallback' };
}

function safeHref(href, fallbackRoom) {
  return /^(https?:\/\/|\/(?!\/))/i.test(String(href || '')) ? href : roomHref(fallbackRoom || '#loom');
}

export function renderEnergyBar(energyBalance = { live: 0, building: 0, play: 0 }) {
  const live = Number(energyBalance.live) || 0;
  const building = Number(energyBalance.building) || 0;
  const play = Number(energyBalance.play) || 0;
  const total = live + building + play;
  if (!total) return '';

  const pct = (n) => Math.round((n / total) * 100);
  return `
    <div class="pulse-bar" role="img" aria-label="${esc(`${live} on the street, ${building} on the workbench, ${play} in the break room`)}">
      ${live ? `<span class="pulse-seg live" style="width:${pct(live)}%"></span>` : ''}
      ${building ? `<span class="pulse-seg building" style="width:${pct(building)}%"></span>` : ''}
      ${play ? `<span class="pulse-seg play" style="width:${pct(play)}%"></span>` : ''}
    </div>
    <div class="pulse-legend">
      <span><i class="pulse-dot live"></i>On the Street (${live})</span>
      <span><i class="pulse-dot building"></i>On the Workbench (${building})</span>
      <span><i class="pulse-dot play"></i>In the Break Room (${play})</span>
    </div>
  `.trim();
}

export function renderPeopleFirst(humanRooms = [], now = Date.now()) {
  if (!humanRooms.length) return '';
  return humanRooms.map((card) => {
    const people = card.voices.filter((v) => v.kind === 'human').map((v) => v.name).slice(0, 3).join(', ') || 'a visitor';
    const when = card.latestAt ? ago(card.latestAt, now) : '';
    return `<li class="pulse-person-item">
      <a class="hearth-brief-text" href="${esc(safeHref(card.href, card.address))}">${esc(card.address)} · ${esc(card.headline)}</a>
      <span class="hearth-meta">${esc(people)} spoke${when ? ` · ${esc(when)}` : ''}</span>
    </li>`;
  }).join('');
}

export function renderRoomCards(rooms = [], { now = Date.now(), mode = 'plain', filter = 'all' } = {}) {
  const list = rooms.filter((r) => filter === 'all' || r.reality === filter);
  if (!list.length) {
    return `<p class="hearth-quiet">No active rooms in this layer over the last day.</p>`;
  }
  return list.map((card) => {
    const bodyText = mode === 'raw' && card.sample?.raw ? card.sample.raw : card.headline;
    const voices = card.voices.slice(0, 3).map((v) => v.name).join(', ');
    const noteWord = card.stats.totalInWindow === 1 ? 'note' : 'notes';
    const when = card.latestAt ? ago(card.latestAt, now) : '';
    const prs = card.prs.length ? ` · PR ${card.prs.slice(0, 4).map((n) => `#${n}`).join(', ')}` : '';
    const tagExtra = card.burstNoise?.detected ? ' · burst' : card.humanPresent ? ' · human' : '';
    return `<article class="pulse-card pulse-${esc(card.reality)}">
      <div class="pulse-card-top">
        <a class="pulse-room" href="${esc(roomHref(card.address))}">${esc(card.address)}</a>
        <span class="pulse-tag">${esc(card.realityLabel)}${tagExtra}</span>
      </div>
      <a class="pulse-line ${mode === 'raw' ? 'is-raw' : ''}" href="${esc(safeHref(card.href, card.address))}">${esc(bodyText)}</a>
      <p class="hearth-meta">${esc(voices || 'Someone')} · ${card.stats.totalInWindow} ${noteWord}${when ? ` · ${esc(when)}` : ''}${esc(prs)}</p>
    </article>`;
  }).join('');
}

export function renderFrictionList(friction = [], now = Date.now()) {
  if (!friction.length) return '';
  return friction.map((item) => {
    const href = roomHref(item.room) + (item.id ? `#${encodeURIComponent(item.id)}` : '');
    const when = item.at ? ago(item.at, now) : '';
    return `<li class="pulse-friction-item">
      <a class="hearth-brief-text" href="${esc(href)}">${esc(item.text)}</a>
      <span class="hearth-meta">${esc(item.room)} · ${esc(item.by)}${when ? ` · ${esc(when)}` : ''}</span>
    </li>`;
  }).join('');
}

export function renderBurstsList(bursts = []) {
  if (!bursts.length) return '';
  return bursts.map((b) => `
    <li class="pulse-burst-item">
      <a class="hearth-brief-text" href="${esc(roomHref(b.room))}">${esc(b.room)} · ${esc(b.summary)}</a>
      <span class="hearth-meta">${esc(b.kind.replace(/_/g, ' '))} · separated from organic human voices</span>
    </li>
  `.trim()).join('');
}

export function renderQuestionsList(questions = [], now = Date.now()) {
  if (!questions.length) return '';
  return questions.map((q) => {
    const href = roomHref(q.room) + (q.id ? `#${encodeURIComponent(q.id)}` : '');
    const when = q.at ? ago(q.at, now) : '';
    return `<li>
      <a class="hearth-brief-text" href="${esc(href)}">${esc(q.text)}</a>
      <span class="hearth-meta">${esc(q.room)} · ${esc(q.by)}${when ? ` · ${esc(when)}` : ''}</span>
    </li>`;
  }).join('');
}
