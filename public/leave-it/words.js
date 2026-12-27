// Leave it? — everything anybody says, and the drawing of where each ball went.

import { ballAt, howFar, YOU_Y } from './balls.js';

const NAMES = {
  calendar: 'Calendar', calculator: 'Calculator', stapler: 'Stapler', coffee: 'Coffee', phone: 'Phone',
  mailbox: 'Mailbox', mouse: 'Mouse', mug: 'Mug', pencil: 'Pencil', laptop: 'Laptop',
};
export const nameOf = (noun) => NAMES[noun.name] || noun.name;
const pickFrom = (list, r) => list[Math.floor(r() * list.length) % list.length];

/** Where on you it was, for somebody about five foot eight. */
export function partOfYou(feet) {
  const i = feet * 12;
  if (i < 31) return 'your thighs';
  if (i < 38) return 'your hip';
  if (i < 44) return 'your belt';
  if (i < 49) return 'your ribs';
  if (i < 55) return 'your chest';
  if (i < 61) return 'your shoulder';
  return 'your chin';
}

/** The three lines under the replay. `hit` is what you did about it. */
export function verdict(ball, hit, names, r) {
  const who = names.them[ball.hitterIndex ?? 0];
  const right = hit !== ball.out;
  const word = ball.out ? 'Out.' : 'In.';
  let head;
  if (right && ball.out) head = pickFrom(['And you let it go.', 'Nicely left.', 'You never touched it. Good.'], r);
  else if (right) head = pickFrom(['And you hit it. Good.', 'That one was yours.', 'Right ball to hit.'], r);
  else if (ball.out) head = pickFrom([`You saved ${who} a point.`, 'It was going out on its own.', `${who} says thank you.`], r);
  else head = pickFrom(['You watched it land.', `${who}’s point.`, 'Very politely left.'], r);
  const far = howFar(ball.off);
  const was = ball.out && hit ? 'Going long' : ball.out ? 'Long' : hit ? 'Coming in' : 'Good';
  let measure;
  if (ball.climbing) measure = `${was} by ${far}. It was still climbing when it got to you.`;
  else if (ball.out) measure = `${was} by ${far}. On its way down, but only as far as ${partOfYou(ball.zYou)}.`;
  else measure = `${was} by ${far}. On its way down, at ${partOfYou(ball.zYou)}.`;
  return { word, head, measure, right, kind: right ? 'right' : ball.out ? 'saved' : 'gave' };
}

export function tally(balls, hits, ats) {
  const t = { right: 0, saved: 0, gave: 0, climbs: 0, climbsHit: 0, highs: 0, highsHit: 0, total: balls.length, soonest: null };
  balls.forEach((b, i) => {
    const ok = hits[i] !== b.out;
    if (ok) t.right += 1;
    else if (b.out) t.saved += 1;
    else t.gave += 1;
    if (b.want === 'climb') {
      t.climbs += 1;
      if (hits[i]) t.climbsHit += 1;
    } else if (b.want === 'high') {
      t.highs += 1;
      if (hits[i]) t.highsHit += 1;
    }
    if (ok && ats[i] !== undefined && (t.soonest === null || ats[i] < t.soonest)) t.soonest = ats[i];
  });
  return t;
}

const N = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const n = (k) => N[k] ?? String(k);
const cap = (s) => s[0].toUpperCase() + s.slice(1);

export function endHead(t) {
  if (t.right === t.total) return 'All ten. Somebody’s about to ask who you play with.';
  const a = t.saved ? `You hit ${n(t.saved)} that ${t.saved === 1 ? 'was' : 'were'} going out` : '';
  const b = t.gave ? `let ${n(t.gave)} good ${t.gave === 1 ? 'one' : 'ones'} go` : '';
  if (a && b) return `${a}, and ${b}.`;
  return a ? `${a}, and let nothing good go.` : `You ${b}, and hit nothing that was going out.`;
}

/** The one thing worth taking to the park. */
export function insight(t) {
  if (t.climbsHit) {
    const all = t.climbsHit === t.saved;
    if (t.saved === 1) return 'It was still climbing when it got to you.';
    return all ? `${cap(t.saved === 2 ? 'both' : `all ${n(t.saved)}`)} were still climbing when they got to you.` : `${cap(n(t.climbsHit))} of those ${t.climbsHit === 1 ? 'was' : 'were'} still climbing when ${t.climbsHit === 1 ? 'it' : 'they'} got to you.`;
  }
  if (t.climbs) return `${cap(n(t.climbs))} of the ten were still climbing when they got to you, and you let every one of them go.`;
  return '';
}

const MARK = { right: '🟡', saved: '🟥', gave: '⬜' };
export const kindOf = (b, hit) => (hit !== b.out ? 'right' : b.out ? 'saved' : 'gave');
export function strip(balls, hits) {
  return balls.map((b, i) => MARK[kindOf(b, hits[i])]).join('');
}

export function shareText(t, balls, hits, daily) {
  return `Leave it? ${t.right} of ${t.total}${daily ? ' on today’s ten' : ''}\n${strip(balls, hits)}`;
}

/* ---------- the drawing: the whole court from the side, to scale ---------- */

const Y0 = 23.4; // left edge, just behind their baseline
const Y1 = -32.5;
export function sideView({ balls, hits = [], width = 354, you = '', upto = Infinity, labels = true, single = false }) {
  const k = width / (Y0 - Y1);
  const top = single ? 7.6 : 8.2;
  const H = Math.round(top * k + (labels ? 19 : 8));
  const X = (y) => (Y0 - y) * k;
  const Z = (z) => (top - z) * k;
  const f = (v) => v.toFixed(1);
  const g = Z(0);
  const out = [];
  out.push(`<path class="floor" d="M0 ${f(g)}H${width}"/>`);
  out.push(`<path class="lines" d="M${f(X(22))} ${f(g)}H${f(X(-22))}"/>`);
  out.push(`<path class="net" d="M${f(X(0))} ${f(g)}V${f(Z(34 / 12))}"/>`);
  for (const y of [22, 7, -7, -22]) out.push(`<path class="tick" d="M${f(X(y))} ${f(g)}v5"/>`);
  if (you) out.push(`<image href="${you}" x="${f(X(-8.3) - 2.75 * k)}" y="${f(Z(5.5))}" width="${f(5.5 * k)}" height="${f(5.5 * k)}" class="you" preserveAspectRatio="none"/>`);
  balls.forEach((b, i) => {
    const kind = hits[i] === undefined ? 'right' : kindOf(b, hits[i]);
    const p = [0, 0, 0];
    const tb = Math.min(b.path.tBounce, upto);
    let before = '';
    let after = '';
    for (let j = 0; j <= 60; j += 1) {
      const t = (b.path.tBounce * j) / 60;
      if (t > tb + 1e-6) break;
      ballAt(b.path, t, p);
      const at = `${f(X(p[1]))} ${f(Z(p[2]))}`;
      if (p[1] >= YOU_Y) before += `${before ? 'L' : 'M'}${at}`;
      else after += `${after ? 'L' : `M${f(X(b.lastY ?? p[1]))} ${f(Z(b.lastZ ?? p[2]))}L`}${at}`;
      b.lastY = p[1];
      b.lastZ = p[2];
    }
    delete b.lastY;
    delete b.lastZ;
    const g1 = single ? '' : ` data-ball="${i + 1}"`;
    out.push(`<g class="fl ${kind}"${g1}><path d="${before}"/>${after ? `<path class="${hits[i] ? 'would' : ''}" d="${after}"/>` : ''}${b.path.tBounce <= upto ? `<circle cx="${f(X(b.contact[1]))}" cy="${f(g - 1.5)}" r="${single ? 3 : 2.6}"/>` : ''}</g>`);
    if (single && b.top.t <= upto && b.top.t > 0.01) {
      const x = X(b.top.y);
      const z = Z(b.top.z);
      out.push(`<path class="toptick" d="M${f(x)} ${f(z - 3)}v-6"/><text class="toptext" x="${f(x)}" y="${f(z - 12)}" text-anchor="middle">top</text>`);
    }
  });
  if (labels) {
    out.push(`<text x="${f(X(-22))}" y="${f(g + 16)}" text-anchor="middle">your baseline</text>`);
    out.push(`<text x="${f(X(0))}" y="${f(g + 16)}" text-anchor="middle">net</text>`);
    if (!single) out.push(`<text x="${f(X(-8.3))}" y="${f(g + 16)}" text-anchor="middle">you</text>`);
  }
  return `<svg viewBox="0 0 ${width} ${H}" width="${width}" height="${H}" role="img" aria-label="${single ? `The ball from the side, to scale. It reached ${Math.round(balls[0].top.z * 12)} inches at the top, ${balls[0].climbing ? 'after it had already passed you' : 'before it got to you'}.` : 'Your ten balls from the side, to scale.'}">${out.join('')}</svg>`;
}
