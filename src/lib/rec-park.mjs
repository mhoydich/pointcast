// The square carries conversation. Only a current, on-site Field Report can
// answer the rack question. A Rec registration count describes a future event.
import { dropinOccurrences } from '../../functions/_lib/courts-feed.mjs';

export const PARK_ID = 'el-segundo';
export const LOCATION_ID = '7527b987-0f0b-473e-9680-0c90758f6dcd';
export const PROGRAM_ID = '501e4d7f-d81f-461c-9746-6baa9458a9e1';
export const PROGRAM_URL = 'https://www.rec.us/programs/' + PROGRAM_ID;
export const QUESTION = 'Anyone at El Segundo Rec Park? How many paddles are waiting? Reply with #recpark or check the court station. https://pointcast.xyz/shortwave/switchboard/';
export const CALL_MS = 10 * 60_000;
export const PARK_TIME = 'America/Los_Angeles';
const localDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: PARK_TIME, year: 'numeric', month: '2-digit', day: '2-digit',
});

export const dayAtPark = (ms) => localDate.format(ms);

const rack = new Map([
  ['0', 'Empty rack'],
  ['1-4', '1–4 paddles'],
  ['5-8', '5–8 paddles'],
  ['9+', '9+ paddles'],
  ['booked', 'No open court'],
]);

export function courtSignal(feed, now) {
  const court = feed?.courts?.find(c => c?.id === PARK_ID);
  const wait = court?.live?.readings?.wait;
  if (!wait || !rack.has(wait.value)) return null;
  if (!Number.isInteger(wait.support) || wait.support < 1) return null;
  if (wait.status !== (wait.support === 1 ? 'single' : 'agree')) return null;
  const at = Date.parse(feed.serverTime);
  const until = Date.parse(wait.liveUntil);
  if (!Number.isFinite(at) || at > now + 60_000 || now - at > 120_000) return null;
  if (!Number.isFinite(until) || until <= now || until <= at) return null;
  if (!Number.isInteger(wait.ageMin) || wait.ageMin < 0 || wait.ageMin >= 45) return null;
  const age = wait.ageMin + Math.floor(Math.max(0, now - at) / 60_000);
  if (age >= 45 || until - at > 46 * 60_000) return null;
  return { title: rack.get(wait.value), support: wait.support, age, until };
}

// Replies are deliberately unverified. Never interpret free text as a count.
export function townLine(posts, now) {
  const recent = posts.filter(p => {
    const age = now - Date.parse(p?.at);
    return age >= 0 && age < CALL_MS && ['page', 'bar'].includes(p.via)
      && typeof p.text === 'string' && /(?:^|\s)#recpark(?![\p{L}\p{N}_-])/iu.test(p.text);
  }).sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  const question = recent.find(p => p.text === QUESTION);
  const message = recent.find(p => p.text !== QUESTION && (!question || Date.parse(p.at) > Date.parse(question.at)));
  return { question, message };
}

function levelOf(name) {
  const match = /^(3\.0|3\.5|Advanced)\b/i.exec(name);
  if (match) return match[1].toLowerCase() === 'advanced' ? 'Advanced' : match[1];
  return name.slice(0, 48);
}

// A successful empty program (including cancellations) wins over the stored
// schedule. Never interpret a section-wide openSlots field as a session count.
export function recSessions(payload) {
  const data = payload?.data;
  if (!Array.isArray(data?.sections) || data.programName !== 'Drop-in Pickleball') {
    throw new Error('Unexpected Rec program');
  }
  const result = [];
  const seen = new Set();
  for (const section of data.sections) {
    if (section.status !== 'ACTIVE' || section.canceledAt) continue;
    if (typeof section.name !== 'string' || !Array.isArray(section.sessions)) throw new Error('Unexpected section');
    for (const session of section.sessions) {
      if (session.locationId !== LOCATION_ID || session.canceledAt || !session.id || seen.has(session.id)) continue;
      const start = Date.parse(session.startsAt);
      const end = Date.parse(session.endsAt);
      if (!Number.isFinite(start) || !(end > start)) continue;
      seen.add(session.id);
      const { participantCount, capacity } = session;
      const known = Number.isInteger(participantCount) && participantCount >= 0
        && Number.isInteger(capacity) && capacity > 0;
      const fee = Number.isInteger(section.defaultPrice) && section.defaultPrice >= 0
        ? '$' + (section.defaultPrice / 100).toFixed(section.defaultPrice % 100 ? 2 : 0) : '';
      result.push({
        level: levelOf(section.name), start, end, fee,
        count: known ? participantCount : null, capacity: known ? capacity : null,
      });
    }
  }
  return result.sort((a, b) => a.start - b.start);
}

export function postedSessions(blocks, now) {
  const day = dayAtPark(now);
  return blocks.filter(b => b.kind === 'dropin' && b.confidence === 'verified')
    .flatMap(b => dropinOccurrences(b, day, 28).map(occurrence => ({
      level: levelOf(b.label), start: Date.parse(occurrence.start), end: Date.parse(occurrence.end),
      fee: b.fee, count: null, capacity: null, checked: b.checked,
    }))).sort((a, b) => a.start - b.start);
}
