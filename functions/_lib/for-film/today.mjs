/**
 * A question a day, the same one for everybody, on El Segundo time. pointcast.xyz/icebreakers/ opens on it, and
 * pointcast.xyz/icebreakers/today.json has it and the next six, each with its words, its video and what's in the picture, for anybody who posts.
 * Every day of the week has a list of its own, so a tuesday can be tacos. It's five weeks before one comes round again.
 */
import { ASKS } from './asks.mjs';
import { clipOf } from './clip-files.mjs';
import { DECK, front } from './deck.mjs';
import { SITE, askPath } from './film.mjs';

export const WEEK = {
  sunday: ['walk', 'song', 'slept', 'taught', 'dinner'],
  monday: ['cafe', 'bird', 'job', 'mugs', 'how'],
  tuesday: ['tacos', 'hotdog', 'expert', 'pineapple', 'call'],
  wednesday: ['window', 'minutes', 'cats', 'view', 'ate'],
  thursday: ['saturday', 'cake', 'six', 'weather', 'couch'],
  friday: ['movie', 'real', 'board', 'laugh', 'ride'],
  saturday: ['pickleball', 'beach', 'toolong', 'went', 'swim'],
};
const DAYS = Object.keys(WEEK), count = (day) => Math.round(Date.parse(`${day}T00:00:00Z`) / 864e5) + 4; // days since a sunday, december 28 1969
const FIRST = Math.floor(count('2026-12-27') / 7);
/** what day it is there, as 2026-12-26 */
export function dayThere(now = new Date()) { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now).map((x) => [x.type, x.value])); return `${p.year}-${p.month}-${p.day}`; }
export const after = (day, n) => new Date(Date.parse(`${day}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
export const weekdayOf = (day) => DAYS[count(day) % 7];
export function questionOn(day) { const list = WEEK[weekdayOf(day)], n = Math.floor(count(day) / 7) - FIRST; return list[((n % list.length) + list.length) % list.length]; }

/** who's in it, for somebody who can't see it */
export function altOf(id) {
  const q = ASKS[id], words = `the words “${front(DECK[id])}”`;
  return q.sides ? `Two little pixel characters in square glasses float through a changing sky. One is ${q.answers[0][2]}, the other is ${q.answers[1][2]}. At the end, ${words}` : `A little pixel character with a coffee mug for a head floats through a changing sky. At the end ${q.who} in square glasses turns up beside it, and ${words}`;
}
const entry = (day) => { const id = questionOn(day), c = clipOf(id), question = front(DECK[id]); return { date: day, weekday: weekdayOf(day), question, post: question, link: SITE + askPath({ say: id }), ...(c && { video: SITE + c.file, bytes: c.bytes }), picture: `${SITE}/og/icebreakers/${DECK[id].slug}.png`, alt: altOf(id) }; };
export const feed = (day = dayThere()) => ({ about: 'One question a day, the same one for everybody, on El Segundo time. Free to post. The videos have sound. The link takes answers.', page: `${SITE}/icebreakers/`, today: entry(day), next: Array.from({ length: 6 }, (_, i) => entry(after(day, i + 1))) });
