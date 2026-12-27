// In or out? — everything anybody says.

import { aboutAs, inchText } from './balls.js';

const NAMES = {
  calendar: 'Calendar', calculator: 'Calculator', stapler: 'Stapler', coffee: 'Coffee', phone: 'Phone',
  mailbox: 'Mailbox', mouse: 'Mouse', mug: 'Mug', pencil: 'Pencil', laptop: 'Laptop',
};
export const nameOf = (noun) => NAMES[noun.name] || noun.name;

const pickFrom = (list, r) => list[Math.floor(r() * list.length) % list.length];

export function measureLine(ball) {
  const d = ball.d;
  if (ball.kind === 'serve') {
    if (ball.out) return 'It touched the kitchen line. On a serve, that’s out.';
    return `It cleared the kitchen line by ${inchText(d)}. That’s about ${aboutAs(d)}.`;
  }
  if (ball.out) return `It missed the line by ${inchText(d)}. That’s about ${aboutAs(d)}.`;
  if (d > 2) return 'It landed just inside the line.';
  return `It caught the line by ${inchText(d)}. That’s about ${aboutAs(d)}.`;
}

/** The three lines under the replay. */
export function verdict(ball, called, names, r) {
  const right = called === ball.out;
  const word = ball.out ? 'Out.' : 'In.';
  let head;
  if (right && ball.out) head = pickFrom(['Good call.', 'You saw it.', 'Right call.'], r);
  else if (right) head = pickFrom(['And you kept quiet.', 'Right not to say a word.', 'You let it play. Good.'], r);
  else if (!ball.out) head = `You robbed ${names.them[ball.hitterIndex ?? 0]}.`;
  else head = pickFrom(['You let it go.', `You gave ${names.them[ball.hitterIndex ?? 0]} that one.`], r);
  return { word, head, measure: measureLine(ball), right, kind: right ? 'right' : ball.out ? 'gave' : 'robbed' };
}

const STARES = [
  '“Your side, your call.”',
  '“No, no. It’s fine.”',
  '“Interesting.”',
  '“You’re sure, though.”',
  '“Really.”',
  '“That’s between you and the line.”',
  '“We’ll talk about it in the car.”',
  '“I’ll have my glasses looked at.”',
  '“Must have been the light.”',
];

const PARTNER_ROBBED = ['“I was looking the other way.”', '“I didn’t see it.”', '“Don’t look at me.”'];
const PARTNER_GAVE = ['“I had it out.”', '“I wasn’t going to say anything.”', '“It’s fine. It was out.”', '“Next time, maybe.”'];

/** What gets said across the net, after you've called a good ball out. */
export function stareLine(names, ball, nth, r) {
  if (nth % 3 === 2) return `${names.partner}: ${pickFrom(PARTNER_ROBBED, r)}`;
  return `${names.them[ball.hitterIndex ?? 0]}: ${STARES[(nth + Math.floor(r() * STARES.length)) % STARES.length]}`;
}

export function partnerLine(names, r) {
  return `${names.partner}: ${pickFrom(PARTNER_GAVE, r)}`;
}

export function tally(balls, calls) {
  let right = 0;
  let robbed = 0;
  let gave = 0;
  const along = [0, 0];
  const across = [0, 0];
  let closest = null;
  balls.forEach((b, i) => {
    const ok = calls[i] === b.out;
    if (ok) right += 1;
    else if (b.out) gave += 1;
    else robbed += 1;
    const view = b.kind === 'side' || b.kind === 'dink' ? along : across;
    view[1] += 1;
    if (ok) view[0] += 1;
    if (ok && b.kind !== 'serve') {
      const near = b.out ? -b.d - 1.46 : b.d;
      if (closest === null || near < closest.near) closest = { near, ball: b };
    }
  });
  return { right, robbed, gave, along, across, closest, total: balls.length };
}

const NUMBERS = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const count = (n, one, many) => `${NUMBERS[n] ?? n} ${n === 1 ? one : many}`;

const times = (n) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${count(n, '', '').trim()} times`);

export function endHead(t) {
  if (t.robbed === 0 && t.gave === 0) return 'Every one right. They’re going to ask you to ref.';
  if (t.robbed === 0) return `You robbed nobody, and let ${count(t.gave, 'out ball', 'out balls')} go.`;
  if (t.gave === 0) return `You robbed them ${times(t.robbed)}, and let nothing go.`;
  return `You robbed them ${times(t.robbed)}, and let ${count(t.gave, 'out ball', 'out balls')} go.`;
}

/** One true thing about how they did. HTML, because one of them has a link in it. */
export function insight(t) {
  if (t.robbed >= 2 && t.robbed > t.gave) {
    return 'You lean toward out. So do the professionals: in a study of 4,457 points at Wimbledon, the line judges got 83 wrong, and 70 of those were good balls called out. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2652013" target="_blank" rel="noopener">It’s how eyes work.</a>';
  }
  if (t.gave >= 2 && t.gave > t.robbed) return 'You lean toward in. That’s the friendly way to be wrong, and it’s the way the rulebook wants you to be.';
  const a = t.along[0] / Math.max(1, t.along[1]);
  const b = t.across[0] / Math.max(1, t.across[1]);
  if (t.along[1] > 2 && t.across[1] > 2 && a - b > 0.28) return `Looking along the line you got ${t.along[0]} of ${t.along[1]}. Looking across it, ${t.across[0]} of ${t.across[1]}.`;
  if (t.along[1] > 2 && t.across[1] > 2 && b - a > 0.28) return `The sidelines got you: ${t.along[0]} of ${t.along[1]}. Everywhere else, ${t.across[0]} of ${t.across[1]}.`;
  if (t.closest && t.closest.near < 0.6) return `Your best one: ball ${t.closest.ball.index + 1}. ${measureLine(t.closest.ball)}`;
  return '';
}

// Only right or wrong. Saying which way you were wrong would give your partner the answer.
export function strip(balls, calls) {
  return balls.map((b, i) => (calls[i] === b.out ? '🟡' : '⚪')).join('');
}

export function shareText(t, balls, calls, eyes, daily, loud = false) {
  const robbed = t.robbed === 0 ? 'Robbed nobody.' : `Robbed them ${times(t.robbed)}.`;
  return `In or out? I got ${t.right} of ${t.total}${daily ? ' on today’s ten' : ''}.\n${strip(balls, calls)}\n${eyes} eyes. ${robbed}${loud ? ' Called them out loud.' : ''} Your turn.`;
}
