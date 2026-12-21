/**
 * Get Hired: a name in, a whole CC0 Noun with an office job out.
 * Pure and deterministic, shared by the page (/hired), the share card
 * (/og/hired.png) and the tests. The same name, head and roll always give the
 * same hire. Combinations are ours; these are not numbered on-chain Nouns.
 */
export const ART = '/nouns-money/workshop/assets/image-data.json';
/** Heads left off the shelf: drug and alcohol objects, so any age can play. */
const SKIP = new Set(['weed', 'pill', 'peyote', 'beer', 'wine', 'wine-barrel', 'pipe', 'chainsaw', 'bomb', 'undead']);

/** [ink field, badge accent] pairs. Text on every field is the dark ink, contrast 4.5+. */
export const FIELDS = ['#f6c945', '#ff9a76', '#8fd3c1', '#a9c7f5', '#f3a6c0', '#c5d86d', '#e8b4f0', '#f2b36b'];
export const INK = '#1b1a2e';

/** [job, first-day task]. Every task is small, kind, free, and done with a real person. */
export const JOBS = [
  ['head of good mornings', 'say good morning to someone you usually nod at'],
  ['snack diplomat', 'share a snack with somebody today'],
  ['keeper of the good pens', 'write one thank you note by hand'],
  ['director of returned calls', 'call back the person you keep meaning to call'],
  ['chief compliment officer', 'tell one person exactly what they did well'],
  ['window seat coordinator', 'give somebody the good seat'],
  ['elevator small talk lead', 'ask a neighbor how their week is going'],
  ['minister of plants', 'water something that needs it'],
  ['vp of holding the door', 'hold the door for the next three people'],
  ['lost mug investigator', 'return one thing you borrowed'],
  ['playlist manager', 'send a friend one song and say why'],
  ['birthday archivist', 'write down one birthday you always forget'],
  ['senior good listener', 'let somebody finish the whole story'],
  ['lunch table architect', 'invite one more person to lunch'],
  ['printer whisperer', 'help someone with a thing that keeps jamming'],
  ['deputy of early fridays', 'let somebody go home on time'],
  ['stairwell acoustics lead', 'sing one line where it echoes'],
  ['head of second chances', 'try again with something you gave up on'],
  ['new person greeter', 'learn one new name today'],
  ['sticky note poet', 'leave a kind note where someone will find it'],
  ['chief of quiet hours', 'give somebody ten minutes of peace'],
  ['umbrella lender', 'lend something out without asking when'],
  ['archivist of small wins', 'tell someone about a small win, then ask for theirs'],
  ['corridor weather reporter', 'step outside and describe the sky to a friend'],
  ['meeting shortener', 'give everybody back five minutes'],
  ['thank you department', 'thank someone whose job nobody notices'],
  ['head of soup', 'bring something warm to somebody'],
  ['photocopier portraitist', 'send a friend an old photo of the two of you'],
  ['question desk clerk', 'ask someone older how they learned their job'],
  ['credit where due officer', 'say out loud whose idea it was'],
  ['break room librarian', 'pass along a book you loved'],
  ['after hours stargazer', 'look up tonight and tell someone what you saw'],
];

/** Letters, digits, spaces and . _ - ' only, 24 at most. No links, no markup, no invisible characters. */
export function cleanName(raw) {
  return String(raw ?? '').normalize('NFKC').replace(/^@+/, '').replace(/[^\p{L}\p{M}\p{N} ._'-]/gu, '')
    .replace(/\s+/g, ' ').trim().slice(0, 24).trim();
}

/** FNV-1a with a final mix, so near-identical names land far apart. */
export function hash(text) {
  let h = 2166136261;
  for (const c of new TextEncoder().encode(text)) h = Math.imul(h ^ c, 16777619);
  h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
  return (h ^ (h >>> 16)) >>> 0;
}

export const headName = (file) => file.replace(/^head-/, '');
export const headLabel = (name) => name.replace(/-/g, ' ');
export const headsOf = (art) => art.images.heads.map((h) => headName(h.filename)).filter((n) => !SKIP.has(n));

export function hire(art, rawName, { head = '', roll = 0 } = {}) {
  const name = cleanName(rawName) || 'new hire';
  const r = Math.min(999, Math.max(0, Number.parseInt(roll, 10) || 0));
  const seed = `${name.toLowerCase()}|${r}`;
  const pick = (salt, n) => hash(`${salt}|${seed}`) % n;
  const heads = headsOf(art);
  const chosen = heads.includes(head) ? head : '';
  const [job, task] = JOBS[pick('job', JOBS.length)];
  const headId = chosen || heads[pick('head', heads.length)];
  const traits = [
    art.images.bodies[pick('body', art.images.bodies.length)],
    art.images.accessories[pick('accessory', art.images.accessories.length)],
    art.images.heads.find((h) => headName(h.filename) === headId),
    art.images.glasses[pick('glasses', art.images.glasses.length)],
  ];
  return { name, roll: r, head: headId, chosen, job, task, desk: 100 + pick('desk', 9900), field: FIELDS[pick('field', FIELDS.length)], traits };
}

/** Decode the official run-length parts into {x, y, w, color} runs on the 32 by 32 grid. */
export function runs(art, traits) {
  const out = [];
  for (const { data } of traits) {
    const d = data.replace(/^0x/, ''), at = (i) => Number.parseInt(d.slice(i, i + 2), 16);
    const top = at(2), right = at(4), left = at(8);
    let x = left, y = top;
    for (let i = 10; i < d.length; i += 4) {
      let len = at(i); const color = at(i + 2);
      while (len > 0) {
        const w = Math.min(len, right - x);
        if (color) out.push({ x, y, w, color: `#${art.palette[color]}` });
        x += w; len -= w;
        if (x === right) { x = left; y += 1; }
      }
    }
  }
  return out;
}

export function nounSvg(art, h, { x = 0, y = 0, scale = 10 } = {}) {
  return `<g shape-rendering="crispEdges">${runs(art, h.traits).map((q) => `<rect x="${x + q.x * scale}" y="${y + q.y * scale}" width="${q.w * scale}" height="${scale}" fill="${q.color}"/>`).join('')}</g>`;
}

/** The shareable address: only what is needed to rebuild the same hire. */
export function hirePath(h) {
  const q = new URLSearchParams({ n: h.name });
  if (h.chosen) q.set('h', h.chosen);
  if (h.roll) q.set('v', String(h.roll));
  return `/hired?${q}`;
}

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function wrap(text, max) {
  const lines = [''];
  for (const word of text.split(' ')) {
    const last = lines.length - 1;
    if (lines[last] && (`${lines[last]} ${word}`).length > max) lines.push(word); else lines[last] = `${lines[last]} ${word}`.trim();
  }
  return lines;
}

/** 1200 by 630 share card. The card fonts are Latin only, so other scripts show their desk number instead. */
export function cardSvg(art, h, { blank = false } = {}) {
  const latin = /^[\u0020-\u007e\u00a0-\u00ff]+$/.test(h.name);
  const shown = blank ? 'your name here' : latin ? h.name : `desk ${h.desk}`;
  const size = shown.length > 17 ? 50 : shown.length > 11 ? 64 : 88;
  const T = (x, y, s, t, w = 700, f = 'Inter') => `<text x="${x}" y="${y}" font-family="${f}" font-weight="${w}" font-size="${s}" fill="${INK}"${w > 500 ? ` stroke="${INK}" stroke-width="${(s * 0.045).toFixed(1)}" stroke-linejoin="round"` : ''}>${esc(t)}</text>`;
  const job = wrap(blank ? 'a job, a desk, a whole noun' : h.job, 22);
  const task = wrap(blank ? 'everybody gets hired. takes ten seconds.' : h.task, 37);
  let y = 196;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="${h.field}"/>`;
  s += `<rect x="0" y="0" width="560" height="630" fill="#ffffff" opacity=".34"/>${nounSvg(art, h, { x: 24, y: 118, scale: 16 })}`;
  s += T(620, 92, 30, blank ? 'NOW HIRING: EVERYBODY' : 'HIRED', 800);
  s += T(620, y, size, shown, 800); y += 62;
  for (const line of job) { s += T(620, y, 42, line, 500); y += 50; }
  y = Math.max(y + 34, 400);
  s += `<rect x="620" y="${y - 40}" width="516" height="4" fill="${INK}"/>` + T(620, y + 12, 24, blank ? 'free, no wallet, yours to keep' : 'first task', 700); y += 56;
  for (const line of task) { s += T(620, y, 27, line, 500); y += 36; }
  s += T(620, 584, 24, `${blank ? '' : `desk ${h.desk} · `}pointcast.xyz/hired`, 500, 'JetBrains Mono Variable');
  return `${s}</svg>`;
}
