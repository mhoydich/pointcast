// "a billion desks": the rules. No Cloudflare, no database, no network.

export const TOTAL = 1_000_000_000;
export const KEPT_TOP = 999;
export const THINGS = 24;
export const NAME_MAX = 24;
export const LINE_MAX = 60;
export const SITS_A_DAY = 10;
export const CHANGES_A_DAY = 12;
export const WAVES_A_DAY = 60;
/** Lamps left on for other people. */
export const LAMPS_A_DAY = 40;
export const LAMPS_ASKED = 24;
/** Waving at the same desk again inside an hour is the same wave. */
export const WAVE_GAP = 3600;
export const WAVES_SHOWN = 6;
export const SITS_A_DAY_ALL = 20_000;
export const IN_SECONDS = 360;
export const SEEN_GAP = 180;
export const FLOOR_PAGE = 4000;
export const LATEST = 12;
/** How many lights you can see from outside. */
export const SKY = 1500;
export const MAX_BODY = 2048;
export const HOME = 'https://officenoun.xyz/desks/';
export const HIDDEN_URL = `${HOME}hidden.json`;
// Who already has one of the first 999, by number. The page reads the same file.
export const KEPT_URL = `${HOME}kept.json`;
export const LUNCHBOX = 10;
export const PLAIN_CARD = `${HOME}card.jpg`;
export const SITE = 'https://pointcast.xyz';
// Raise this when the drawing changes, so links get a new picture address.
export const CARD_VERSION = 1;

export const floorOf = (n) => Math.floor(n / 1_000_000);
export const rowOf = (n) => Math.floor(n / 1000) % 1000;
export const seatOf = (n) => n % 1000;
export const isKept = (n) => n <= KEPT_TOP;
export const commas = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/** The desks on either side in the same row, or null. */
export function beside(n) {
  const row = Math.floor(n / 1000);
  const at = (m) => (m >= 0 && m <= TOTAL && Math.floor(m / 1000) === row ? m : null);
  return { left: at(n - 1), right: at(n + 1) };
}

/** A desk number from JSON or a URL, 0 to a billion, or null. */
export function parseNumber(value) {
  if (typeof value === 'string') {
    if (!/^\d{1,10}$/.test(value)) return null;
    value = Number(value);
  }
  return Number.isInteger(value) && value >= 0 && value <= TOTAL ? value : null;
}

export function clean(text) {
  return String(text)
    .normalize('NFKC')
    .replace(/[\t\n\v\f\r\u0085\u2028\u2029]/g, ' ')
    .replace(/[\p{Cc}\p{Cf}\p{Cs}\u034f\u115f\u1160\u17b4\u17b5\u180b-\u180f\u2800\u3164\uffa0\ufe00-\ufe0f\u{e0100}-\u{e01ef}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const SHAPES = [
  /http/i,
  /(?<!\p{L})www(?!\p{L})/iu,
  /(^|[^.])\.[a-z]{2,12}(?![a-z])/i, // .com and friends; 3.14 and "wait..." pass
  /@[\p{L}\p{N}_]/u,
  /[1-9A-HJ-NP-Za-km-z]{32,}/,
  /0x[0-9a-f]{40}/i,
  /(tz[123]|KT1)[1-9A-HJ-NP-Za-km-z]{33}/,
  /\$\p{L}/u,
  /\p{Nd}(?:[\s().+\-\u2013\u2014]{0,3}\p{Nd}){8}/u,
];

const SCAMS = /\b(seed[\s-]*phrases?|private[\s-]*keys?|connect[\s-]*(your[\s-]*|my[\s-]*|the[\s-]*)?wallets?|air[\s-]?drops?|give[\s-]?aways?|dm[\s-]+me|whats[\s-]?app|telegram|100[\s]?x|guaranteed)\b/i;

const LOOKALIKES = { '\u0430': 'a', '\u0435': 'e', '\u043e': 'o', '\u0440': 'p', '\u0441': 'c', '\u0445': 'x', '\u0443': 'y', '\u0456': 'i', '\u0455': 's', '\u0458': 'j', '\u03b1': 'a', '\u03bf': 'o', '\u03b9': 'i', '\u0131': 'i' };
const plain = (s) => s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/./gu, (c) => LOOKALIKES[c] ?? c);
const fold = (s) => plain(s)
  .replace(/[!|](?=[\p{L}\p{N}])/gu, 'i')
  .replace(/0/g, 'o').replace(/[1l]/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's');

const OURS = ['office noun', 'officenoun', 'admin', 'moderator', 'support', 'official', 'front desk'].map((w) => fold(w).replace(/ /g, ''));
const OURS_ANYWHERE = [fold('officenoun')];

/** A name that pretends to be us. Whole words only, so "badminton" is just badminton. */
export function pretends(name) {
  const words = fold(name).match(/[\p{L}\p{N}]+/gu) ?? [];
  const all = words.join('');
  if (OURS_ANYWHERE.some((w) => all.includes(w))) return true;
  for (let i = 0; i < words.length; i++) {
    let run = '';
    for (let j = i; j < words.length && run.length < 20; j++) {
      run += words[j];
      if (OURS.includes(run) || OURS.includes(run.replace(/\d+$/, ''))) return true;
    }
  }
  return false;
}

// Slurs, in base64 so nobody has to read them.
export const BARRED = ['bmlnZ2Vy', 'bmlnZ2E=', 'ZmFnZ290', 'a2lrZQ==', 'c3BpYw==', 'Z29vaw==', 'd2V0YmFjaw==', 'dHJhbm55', 'cmV0YXJk', 'cmFnaGVhZA==', 'dG93ZWxoZWFk', 'cGFraQ==', 'YmVhbmVy', 'a3lrZQ==', 'bmlnbm9n', 'c2hlbWFsZQ=='];
const barred = new Set(BARRED.map((w) => atob(w)));
const leet = (s) => plain(s).replace(/[!|](?=\p{L})/gu, 'i').replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's');

/** Whole words only, so Scunthorpe and Essex are places. Also catches one spelt out l i k e this. */
export function slur(text) {
  const words = leet(text).match(/\p{L}+/gu) ?? [];
  const spelt = [];
  let run = '';
  for (const w of [...words, '']) {
    if (w.length === 1) run += w;
    else if (run) { spelt.push(run); run = ''; }
  }
  return [...words, ...spelt].some((w) => barred.has(w) || barred.has(w.replace(/e?s$/, '')) || barred.has(w.replace(/s$/, '')));
}

export const badWords = (text) => SHAPES.some((r) => r.test(text)) || SCAMS.test(text) || slur(text);

/** What somebody wants on their desk: { ok, name, line, thing } or { ok: false, why }. */
export function readDesk(body) {
  const no = (why) => ({ ok: false, why });
  if (typeof body.name !== 'string') return no('name');
  const name = clean(body.name);
  if (!name || [...name].length > NAME_MAX || !/[\p{L}\p{N}]/u.test(name)) return no('name');
  if (body.line != null && typeof body.line !== 'string') return no('line');
  const line = clean(body.line ?? '');
  if ([...line].length > LINE_MAX) return no('line');
  if (!Number.isInteger(body.thing) || body.thing < 0 || body.thing >= THINGS) return no('thing');
  if (badWords(name) || badWords(line) || pretends(name)) return no('words');
  return { ok: true, name, line, thing: body.thing };
}

/**
 * Why somebody left a lamp on for somebody else. It's only ever one of these, by
 * number, so there are no words to check and each page says it in its own language.
 */
export const BECAUSE = ['working tonight.', 'on the road.', 'a long way off.', 'had a long year.', 'thank you.', 'missed.', 'no reason.'];
export const lampLine = (by, because) => `left on by ${by || 'somebody'}. ${BECAUSE[because]}`;

/** A lamp for somebody: { ok, name, by, because, thing, line } or { ok: false, why }. */
export function readLamp(body) {
  const no = (why) => ({ ok: false, why });
  const by = body.by ?? '';
  if (typeof by !== 'string') return no('by');
  const from = clean(by);
  if ([...from].length > NAME_MAX || (from && !/[\p{L}\p{N}]/u.test(from))) return no('by');
  if (!Number.isInteger(body.because) || body.because < 0 || body.because >= BECAUSE.length) return no('because');
  const desk = readDesk({ name: body.name, line: '', thing: body.thing ?? 0 });
  if (!desk.ok) return desk;
  if (badWords(from) || pretends(from)) return no('words');
  return { ...desk, by: from, because: body.because, line: lampLine(from, body.because) };
}

/** The word in a lamp's link. Whoever has it can sit down. */
export const isPass = (v) => typeof v === 'string' && /^[\w-]{8,24}$/.test(v);

/**
 * Everything the card shows, and nothing else. `around` is { desk, left, right },
 * each a desk ({ name, thing }) or null.
 */
export function facts(n, around) {
  const sides = beside(n);
  const side = (m, desk) => {
    if (m === null) return { state: 'none' };
    if (isKept(m) && !desk) return { state: 'kept', n: m };
    return desk ? { state: 'lit', n: m, thing: desk.thing, name: desk.name, ...(desk.kind === 'lamp' ? { waiting: true } : {}) } : { state: 'dark', n: m };
  };
  const waiting = around.desk?.kind === 'lamp';
  const state = n === 0 ? 'front' : waiting ? 'lamp' : around.desk ? 'taken' : isKept(n) ? 'kept' : 'empty';
  return {
    n,
    state,
    ...(state === 'taken' || waiting ? { name: around.desk.name, thing: around.desk.thing } : {}),
    ...(waiting ? { by: around.lamp?.by ?? '' } : {}),
    left: side(sides.left, around.left),
    right: side(sides.right, around.right),
  };
}

export function cardHash(f) {
  const side = (s) => [s.state, s.thing ?? null, ...(s.waiting ? ['waiting'] : [])];
  const text = JSON.stringify([CARD_VERSION, f.n, f.state, f.name ?? null, f.thing ?? null, side(f.left), side(f.right)]);
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193) >>> 0;
  return h.toString(16).padStart(8, '0');
}

/** Grandma's already おばあちゃん. She doesn't need another one. */
const san = (x) => (/(さん|さま|様|ちゃん|くん|君|たん|先生|先輩|氏|殿)$/.test(x) ? x : `${x} さん`);
/** What a lamp's link says for itself. It goes to somebody else, so it's in the language of whoever left it. */
const LAMP = {
  en: { for: (x) => `for ${x}.`, on: 'the lamp’s on.', title: (x) => `there's a lamp on for ${x}.`, from: (x, f) => `${x || 'somebody'} left it on, on floor ${f}. it stays on.` },
  es: { for: (x) => `para ${x}.`, on: 'la lámpara está encendida.', title: (x) => `hay una lámpara encendida para ${x}.`, from: (x, f) => `la dejó encendida ${x || 'alguien'}, en el piso ${f}. no se apaga.` },
  pt: { for: (x) => `pra ${x}.`, on: 'a luz está acesa.', title: (x) => `tem uma luz acesa pra ${x}.`, from: (x, f) => `${x || 'alguém'} deixou acesa, no andar ${f}. ela não apaga.` },
  zh: { for: (x) => `for ${x}.`, on: 'the lamp’s on.', title: (x) => `有一盏灯为 ${x} 亮着。`, from: (x, f) => `${x || '有人'}在 ${f} 层留的灯，一直亮着。` },
  ja: { for: (x) => `for ${x}.`, on: 'the lamp’s on.', title: (x) => `${san(x)}のために、灯りがついています。`, from: (x, f) => `${x ? san(x) : '誰か'}が ${f} 階でつけておきました。消えません。` },
};
export const tongue = (l) => (Object.hasOwn(LAMP, l) ? l : 'en');
export const lampWords = (l) => LAMP[tongue(l)];

export function words(f, l = 'en') {
  const n = f.n, num = commas(n);
  if (f.state === 'lamp') return { title: lampWords(l).title(f.name), description: lampWords(l).from(f.by, commas(floorOf(n))), alt: `Desk ${num} at night. The chair is empty, the lamp is on, and there's a note for ${f.name}.` };
  if (f.state === 'front') return { title: 'the front desk.', description: 'ring the bell.', alt: 'The front desk at night.' };
  if (f.state === 'kept') return { title: `desk ${num} is kept.`, description: `it's for whoever had holiday special no. ${num}.`, alt: `Desk ${num} at night, kept, its lamp off.` };
  const roof = n === TOTAL;
  const place = roof ? "floor 1,000 is the roof. there's one desk on it." : `floor ${commas(floorOf(n))}, row ${rowOf(n)}, seat ${seatOf(n)}.`;
  const sides = [f.left, f.right].filter((s) => s.state !== 'none');
  const lit = sides.filter((s) => s.state === 'lit');
  if (f.state === 'taken') {
    if (isKept(n)) return { title: `desk ${num} is ${f.name}'s.`, description: `${place} it came with holiday special no. ${num}.`, alt: `Desk ${num} at night. ${f.name}'s lamp is on.` };
    let next = '';
    if (sides.length === 2) next = lit.length === 2 ? ' both desks next to it are taken.' : ' the desk next to it is empty.';
    else if (sides.length === 1) next = lit.length ? ' the desk next to it is taken.' : ' the desk next to it is empty.';
    return { title: `desk ${num} is ${f.name}'s.`, description: `${place}${next}`, alt: `Desk ${num} at night. ${f.name}'s lamp is on.` };
  }
  const description = roof ? place : lit.length ? `it's next to ${lit[0].name}. somebody should sit there.` : `${place.slice(0, -1)}. nobody has ever sat there.`;
  return { title: `desk ${num} is empty.`, description, alt: `Desk ${num} at night. Its lamp is off.` };
}

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** The page behind /d/<n>: tags for the unfurl, then on to officenoun.xyz. A lamp's link keeps its pass, or an app that tidies links would lose it. */
export function pageHtml(f, { pass = '', l = 'en' } = {}) {
  const lamp = f.state === 'lamp', q = lamp ? new URLSearchParams([...(isPass(pass) ? [['for', pass]] : []), ...(tongue(l) === 'en' ? [] : [['l', l]])]).toString() : '';
  const w = words(f, l), url = `${SITE}/d/${f.n}${q && `?${q}`}`, image = `${SITE}/og/desk.png?n=${f.n}&v=${cardHash(f)}${lamp && tongue(l) !== 'en' ? `&l=${l}` : ''}`, go = `${HOME}${q && `?${q}`}#${f.n}`;
  return `<!doctype html>
<html lang="${lamp ? tongue(l) : 'en'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${esc(w.title)}</title><meta name="description" content="${esc(w.description)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Office Noun"><meta property="og:title" content="${esc(w.title)}"><meta property="og:description" content="${esc(w.description)}">
<meta property="og:url" content="${esc(url)}"><meta property="og:image" content="${esc(image)}"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(w.alt)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@officenoun"><meta name="twitter:title" content="${esc(w.title)}"><meta name="twitter:description" content="${esc(w.description)}"><meta name="twitter:image" content="${esc(image)}"><meta name="twitter:image:alt" content="${esc(w.alt)}">
<meta http-equiv="refresh" content="0;url=${esc(go)}">
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:18px;padding:24px;background:#0b1533;color:#ffeecb;font:700 28px/1.2 Jost,Futura,"Avenir Next",system-ui,sans-serif;text-align:center}a{color:#ffb81f}</style></head>
<body><p>${esc(w.title)}</p><p><a id="go" href="${esc(go)}">go to the desk</a></p><script>location.replace(${JSON.stringify(HOME)}+location.search+'#${f.n}')</script></body></html>`;
}
