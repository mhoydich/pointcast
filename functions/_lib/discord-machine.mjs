// The office's Discord machine: eleven slash commands and their buttons, answered from a signed POST.
// Nothing is logged about who asked. /clock-in keeps a date and two counts under a hash, and a daily total, in KV:
// no name, no id, no server. /glue puts the two things somebody typed on the paper chain, which is public, and says so.
// Everything else somebody types only ever comes back as text.
// /first-day is six questions, and lives in discord-first-day.mjs. It keeps nothing unless they press "count me in".
// Pictures live in the Office Noun site repo, under public/machine/. The commands are registered from there too
// (mhoydich/officenoun, data/discord.json), so a new command needs both.

import { DISCORD_PUBLIC_KEY } from './discord-key.mjs';
import { BADGES } from './discord-badges.mjs';
import { readStrip } from './paper-chain.mjs';
import * as firstDay from './discord-first-day.mjs';

export const PICTURES = 'https://officenoun.xyz/machine/';
export const LIVE_NOW = 'https://live.officenoun.pages.dev/live/now';
export const CHANNEL = 'https://officenoun.xyz/live';
export const WALL = 'https://officenoun.xyz/wall/';
export const PAPER_CHAIN = 'https://officenoun.xyz/paper-chain/';
export const GLUE_BUDGET_MS = 2300;
export const MAX = { who: 60, what: 200, thing: 80, how: 80 };
// Fixed on purpose, not BADGES.length: the modulo decides everybody's desk, so raising this moves people.
export const DESKS = 120;
export const KV_BUDGET_MS = 1500;
const COLOR = { navy: 0x13204d, sun: 0xffb81f, coral: 0xff5f3f, mint: 0x79d3bd };
const MAX_BODY = 32 * 1024;

export const DICE = {
  '1-1': "snake eyes. the stapler saw it and won't say anything.", '1-2': 'three. you may leave three minutes early.',
  '1-3': 'four. one for each leg of the chair.', '1-4': 'five. there were five donuts. there are four.',
  '1-5': 'six. somebody says "good question" to you today.', '1-6': 'seven. you get the window seat.',
  '2-2': 'double two. a cup in each hand. use your elbow for the door.', '2-3': 'five. high.',
  '2-4': 'six. half a dozen donuts, in the kitchen, unattended.', '2-5': 'seven. the printer works first time.',
  '2-6': "eight. the wifi password's on the fridge.", '3-3': "double three. take the stairs, it's only three.",
  '3-4': "seven. there's still cake.", '3-5': "eight. you're excused from the eight o'clock. there wasn't one.",
  '3-6': "nine. that's when we open. no rush.", '4-4': 'double four. your chair goes down slowly, by itself, all day.',
  '4-5': 'nine. one for each life. spend one on a nap.', '4-6': 'ten. out of ten.',
  '5-5': "double five. that's a high ten.", '5-6': "eleven. that's one more than you needed.",
  '6-6': 'boxcars. somebody ring the bell.',
};

// Each one is baked into fortune-NN.jpg, so this list only grows at the end, with a new picture for each.
export const FORTUNES = [
  'the meeting will end early. act normal.',
  'a chair you like is about to be free.',
  'the printer has decided you are all right.',
  'someone saved you the corner piece.',
  'you will find the pen. it was in your hand.',
  'the next email can wait. it told us.',
  'your mug is exactly where you left it.',
  'a small task will finish itself while you stretch.',
  'the elevator is already on your floor.',
  'you will say the right thing, then stop talking.',
  'the good stapler returns to those who wait.',
  'nobody noticed. keep walking.',
  'your plant is rooting for you.',
  'a window seat opens up this week.',
  'the file is in the second place you look.',
  'today you may use the nice tape.',
  'somebody liked the thing you made.',
  'the coffee is still warm. barely. enough.',
  'you are allowed to close that tab.',
  'the question you were afraid to ask is a good one.',
  'lunch will be better than planned.',
  'a coworker will hold the door. let them.',
  'the draft is fine. send the draft.',
  'your desk will be clean for almost an hour.',
  'the reply you want is being typed slowly.',
  'you can leave the party when you like.',
  'a short walk has been approved.',
  'the cord you need is in the drawer of cords.',
  'your socks were a strong choice.',
  'one of your ideas is better than you think.',
  'the fan is pointed at you on purpose.',
  'it was not a reply all. breathe.',
  'you will get the last clean fork.',
  'the thing can be done on monday.',
  'someone is glad you came in.',
  'the sticky note still sticks.',
];

export const REASONS = [
  'it holds still when asked.', 'the corners are doing their best.', 'it has never once sent an email.',
  'we have seen better. we have seen it from here.', 'it matches nothing, confidently.', 'it would be missed, a little.',
  'it does the job and does not bring it up.', 'the color was a decision.', 'it wobbles, but with purpose.',
  'nobody knows who ordered it.', 'it fits in the drawer. that counts.', 'it has the energy of a tuesday.',
  'it was here before us and it shows.', 'it is mostly the shape it should be.', 'the stapler spoke well of it.',
  'it squeaks once, then behaves.', 'we would not move it for anyone.', 'it looks better from across the room.',
  'it came with no instructions and needed none.', 'it takes up exactly one spot.', 'it has a small flaw and no plans to fix it.',
  'it is good near a window.', 'the intern is very attached to it.', 'it has been borrowed and returned. rare.',
  'it smells faintly of the supply closet.', 'it is trying. you can tell.', 'we tested it by looking at it.',
  'it would survive the move.',
];

const MOODS = [
  [/\b(tired|sleepy|exhausted|drained|beat)\b/, 'noted. the couch is free and nobody is timing you.'],
  [/\b(sad|down|bad|rough|awful|terrible|lonely|low|blue)\b/, "noted. that's a heavy one. there's a chair here as long as you want it."],
  [/\b(busy|swamped|stressed|overwhelmed|anxious|frazzled)\b/, 'noted. one thing, then the next thing. the rest can stand in line.'],
  [/\b(angry|mad|annoyed|grumpy|frustrated|irritated)\b/, 'noted. the old printer is out back if you need somebody to glare at.'],
  [/\b(bored|meh|flat|whatever)\b/, 'noted. the paperclips need sorting by personality.'],
  [/\b(hungry|starving|snacky)\b/, 'noted. check the kitchen. act surprised.'],
  [/\b(happy|good|great|fine|excited|glad|proud|calm|ok|okay)\b/, 'noted. we will try not to disturb it.'],
];
const MOOD_ANY = ['noted. it goes on the board.', 'noted. we have filed it under today.', 'noted. the desk next to you says same.', 'noted. that is a real one.'];
const CRISIS = /\b(suicid\w*|kill (?:myself|me)|end (?:it all|my life)|want(?:ing)? to die|wanna die|self.?harm|hurt(?:ing)? myself)\b/i;
export const CRISIS_LINE = "that sounds really heavy, and you shouldn't have to hold it alone. please reach someone now: in the us, call or text 988. anywhere else, your local emergency number. a person you trust counts too.";

/** True for words that sound like somebody is in real trouble. */
export const inCrisis = (raw) => CRISIS.test(String(raw ?? '').replace(/’/g, "'"));

export const REFUSAL = 'we only do things. try a chair.';

/** Words somebody typed, made safe to say back: no pings, no links, no formatting, no invisible characters. */
export function clean(value, max) {
  let s = String(value ?? '').normalize('NFC')
    .replace(/<a?:(\w+):\d+>/g, '$1')                 // custom emoji keep their name
    .replace(/<(?:@[!&]?|#)\d+>/g, ' ')               // member, role and channel mentions
    .replace(/<\/[^>]*:\d+>|<t:[^>]*>|<id:[^>]*>/g, ' ')
    .replace(/[\p{Cc}\p{Cf}]+/gu, ' ')
    .replace(/@+\s*(everyone|here)\b/gi, ' ')
    .replace(/[@＠]/g, '')
    .replace(/\b[a-z][a-z0-9+.-]*:\/\/\S*/gi, '(link)')
    .replace(/\b(?:www\.|discord\.gg\/|discord(?:app)?\.com\/invite\/)\S*/gi, '(link)')
    .replace(/\b[\w-]+(?:\.[\w-]+)*\.(?:com|net|org|xyz|io|gg|co|app|me|ru|ly|fun|link)\b(?:\/\S*)?/gi, '(link)')
    .replace(/\s+/g, ' ').trim();
  const chars = [...s];
  if (chars.length > max) s = chars.slice(0, max - 1).join('').trimEnd() + '…';
  return s.replace(/[\\*_~`|>\[\]()#<:-]/g, '\\$&');
}

const PEOPLE = new Set(('me myself you yourself u he him she her they them we us everyone everybody someone somebody anyone nobody '
  + 'person people human guy girl man woman boy lady dude boss manager intern coworker colleague teacher doctor nurse neighbor neighbour '
  + 'mom mum dad mother father parent parents brother sister wife husband son daughter kid kids baby child friend girlfriend boyfriend partner '
  + 'roommate landlord ex ceo president mayor senator king queen pope').split(' '));
const NAMES = new Set(('james john robert michael mike william david richard joseph thomas charles chris christopher daniel matthew anthony '
  + 'steven andrew paul joshua kevin brian george timothy jason jeff jeffrey ryan jacob gary nicholas eric stephen larry justin scott brandon '
  + 'benjamin samuel sam alex alexander tyler aaron jose adam nathan henry peter pete zach kyle noah ethan jeremy sean '
  + 'mary patricia jennifer linda elizabeth barbara susan jessica sarah karen lisa nancy sandra ashley emily michelle amanda melissa '
  + 'stephanie rebecca laura helen amy anna angela ruth brenda nicole katherine emma samantha rachel janet maria heather diane julie '
  + 'olivia sophia taylor').split(' '));
// public figures people will try anyway
const FAMOUS = new Set('elon musk trump biden obama beyonce kanye zuckerberg bezos satoshi vitalik'.split(' '));
const COINS = new Set(('coin coins memecoin shitcoin altcoin token tokens crypto cryptocurrency bitcoin btc ethereum eth solana doge dogecoin '
  + 'shib pepe bonk wif xrp ada usdc usdt stablecoin tezos xtz tez nft nfts').split(' '));
const SMALL = new Set(['a', 'an', 'the', 'my', 'your', 'our', 'this', 'that', 'his', 'their', 'some', 'old', 'new']);

/** True for anything that looks like a person or a coin. A guess, on purpose a cautious one. */
export function notAThing(raw) {
  const s = String(raw ?? '');
  if (/<@[!&]?\d+>|(^|\s)[@＠]\w|@(everyone|here)/i.test(s)) return true;
  if (/\$[a-z]{2,}/i.test(s) || /\b0x[0-9a-f]{20,}\b/i.test(s) || /\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/.test(s)) return true;
  if (/^\s*(mr|mrs|ms|dr|prof)\.?\s+\p{L}/iu.test(s)) return true;
  const words = s.toLowerCase().replace(/[’']/g, "'").match(/[\p{L}\p{N}']+/gu) || [];
  if (!words.length) return false;
  const bare = words.map((w) => w.replace(/'s$/, ''));
  if (bare.some((w) => COINS.has(w)) || /\boffice\s?noun\b/i.test(s)) return true;
  // the head of the phrase decides: "my boss" is a person, "my boss's chair" is a chair
  const head = words[words.length - 1].replace(/'s$/, '');
  if (PEOPLE.has(head)) return true;
  const first = words.findIndex((w) => !SMALL.has(w));
  if (first >= 0 && PEOPLE.has(words[first]) && /^(from|in|who|at|next|over)$/.test(words[first + 1] || '')) return true;
  // a first name on its own, or with a surname. "sam's mug" is still a mug.
  return words.length <= 3 && words.some((w, i) => (NAMES.has(w.replace(/'s$/, '')) || FAMOUS.has(w.replace(/'s$/, ''))) && !(w.endsWith("'s") && i < words.length - 1));
}

/** A whole number from 0 to n-1 from the system's randomness, with no lean. */
export function pick(n, fill = (a) => crypto.getRandomValues(a)) {
  const limit = Math.floor(0x100000000 / n) * n;
  const a = new Uint32Array(1);
  do { fill(a); } while (a[0] >= limit);
  return a[0] % n;
}

const pad = (n) => String(n).padStart(2, '0');
const embed = (title, description, picture, color) => ({ title, description, color, image: { url: PICTURES + picture } });
export const reply = (e, { quiet = false } = {}) => ({
  type: 4,
  data: { embeds: [e], allowed_mentions: { parse: [] }, ...(quiet ? { flags: 64 } : {}) },
});

export function starLine(halves) {
  const full = Math.floor(halves / 2), half = halves % 2;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
}

async function whatIsOn(fetcher) {
  const down = embed('the channel', `the channel isn't answering. it's probably still on. ${CHANNEL}`, 'on.jpg', COLOR.navy);
  try {
    const res = await fetcher(LIVE_NOW, { signal: AbortSignal.timeout(1800), headers: { accept: 'application/json' } });
    if (!res.ok) return down;
    const show = await res.json();
    const title = clean(show?.title, 120).toLowerCase();
    if (!title) return down;
    const lines = [`on now: ${title}.`];
    const line = clean(show?.now?.line, 160).toLowerCase();
    if (line) lines.push(line);
    const next = Array.isArray(show.guide) ? show.guide.find((g) => Date.parse(g?.at) > Date.now()) : null;
    if (next) lines.push(`next: ${clean(next.title, 120).toLowerCase()}${next.local ? `, ${clean(next.local, 20)} el segundo time` : ''}.`);
    lines.push(CHANNEL);
    return embed('the channel', lines.join('\n'), 'on.jpg', COLOR.navy);
  } catch {
    return down;
  }
}

const linkButton = (label, url) => ({ type: 1, components: [{ type: 2, style: 5, label, url }] });

/** One picture off the office wall: something the office owns that somebody else made. */
async function offTheWall(fetcher, random) {
  const down = () => reply(embed('the wall', `the lights are off in there. try ${WALL}`, 'on.jpg', COLOR.navy), { quiet: true });
  try {
    const res = await fetcher(`${WALL}pieces.json`, { signal: AbortSignal.timeout(1800), headers: { accept: 'application/json' } });
    if (!res.ok) return down();
    const pieces = (await res.json()).pieces.filter((p) => /^KT1[1-9A-HJ-NP-Za-km-z]{33}$/.test(p?.c) && /^\d{1,80}$/.test(p?.t));
    if (!pieces.length) return down();
    const p = pieces[random(pieces.length)];
    const by = clean(p.by, 60);
    const out = reply({
      title: clean(p.name, 90) || 'untitled',
      description: by ? `by ${by}` : "there's no name on the wallet",
      color: COLOR.navy,
      image: { url: /^[a-z0-9-]+\.webp$/.test(p.pic) ? `${WALL}art/${p.pic}` : `https://assets.objkt.media/file/assets-003/${p.c}/${p.t}/thumb400` },
    });
    out.data.components = [{ type: 1, components: [
      { type: 2, style: 5, label: "the artist's page", url: `https://objkt.com/tokens/${p.c}/${p.t}` },
      { type: 2, style: 5, label: 'the wall', url: WALL },
    ] }];
    return out;
  } catch {
    return down();
  }
}

const UNSTUCK = {
  name: "that name won't stick. letters or numbers, 24 at most.",
  line: "that won't stick. something small, 70 letters at most.",
  words: "that one won't stick. no links, no coins, nothing unkind.",
  slow: "that's plenty of glue for one day. more tomorrow.",
  full: "the glue's run out for now. try later.",
};

/** Puts a strip on the public paper chain. `glue(who, strip)` is the chain's own; `keep` lets it finish if we've had to answer. */
async function glueOn(opts, id, { glue, keep = () => {}, glueBudget = GLUE_BUDGET_MS }) {
  const card = (text) => ({ title: 'the paper chain', description: text, color: COLOR.sun });
  const no = (why) => reply(card(UNSTUCK[why] ?? UNSTUCK.full), { quiet: true });
  if (inCrisis(opts.line) || inCrisis(opts.name)) return reply(embed('hey', CRISIS_LINE, 'mood.jpg', COLOR.mint), { quiet: true });
  const strip = readStrip({ name: opts.name, line: opts.line });
  if (!strip.ok) return no(strip.why);
  if (!glue || !id) return no('full');
  let timer;
  const going = Promise.resolve().then(() => glue(`discord:${id}`, strip)).catch(() => ({ why: 'full' }));
  keep(going);
  const done = await Promise.race([going, new Promise((resolve) => { timer = setTimeout(resolve, glueBudget, null); })]);
  clearTimeout(timer);
  if (!done) return reply(card(`the glue's slow today. it may be on already, so have a look before you try again. ${PAPER_CHAIN}`), { quiet: true });
  if (done.why) return no(done.why);
  const s = done.strip;
  const out = reply({ ...card(`${clean(s.line, 80)}\n${clean(s.name, 30)}`), title: `strip ${s.n}. it's on.`, footer: { text: `glued to ${String(s.prev).slice(0, 8)}, and now it's ${String(s.print).slice(0, 8)}` } });
  out.data.components = [linkButton('the whole chain', PAPER_CHAIN)];
  return out;
}

const userId = (interaction) => String(interaction?.member?.user?.id || interaction?.user?.id || '');

async function sha256(text) {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
}

/** Which badge is theirs, 0 to DESKS-1. The same id always lands on the same one. Two can share. That's offices. */
export async function deskFor(id) {
  return new DataView((await sha256(`office-noun-desk:${id}`)).buffer).getUint32(0) % DESKS;
}

async function desk(id) {
  const i = await deskFor(id);
  const [head, job] = BADGES[i];
  return reply(embed(`desk ${i + 1}`, `you're the one with ${head} for a head.\nyour job: ${job}.`, `badge-${String(i + 1).padStart(3, '0')}.jpg`, COLOR.navy));
}

const LA = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles', hourCycle: 'h23',
  year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
});

/** The office's clock: the time to show, and which day it counts as. A day starts at 4am in Los Angeles. */
export function officeTime(now) {
  const p = Object.fromEntries(LA.formatToParts(now).map((x) => [x.type, x.value]));
  const hour = Number(p.hour);
  // calendar arithmetic on the local date, so the daylight saving nights can't shift the line
  const date = Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day) - (hour < 4 ? 1 : 0));
  const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
  return { time: `${hour % 12 || 12}:${p.minute}`, today: iso(date), yesterday: iso(date - 86400000) };
}

// The first of each is the usual one.
export const IN_PLAIN = [
  "you're in. the coffee's down the hall.", "you're in. grab any chair.", "you're in. the door was open.",
  "you're in. mind the box by the printer.", "you're in. nobody saw you arrive. very smooth.", "you're in. the kettle's on.",
];
export const FIRST_IN = [
  "you're the first one in. the lights are on the left.", "you're the first one in. the coffee is yours to start.",
  "you're the first one in. pick the good chair.", "you're the first one in. it's very quiet. enjoy it.",
  "you're the first one in. the blinds are up to you.", "you're the first one in. the plants say morning.",
];
export const CAME_BACK = [
  "we kept your chair.", "your mug is where you left it.", "the plant held your spot.",
  "nobody touched your drawer.", "your sticky notes are still up.", "the stapler asked after you.",
];
export const ALREADY = [
  "you're already in. sit down.", "you're already in. the clock heard you.", "you're already in. once is plenty.",
  "you're already in. take your coat off.", "you're already in. we saw.", "you're already in. go get a coffee.",
];
const NTH = ['second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];

const count = (v) => (Number.isInteger(v) && v > 0 ? v : 0);

/** Reads and writes the two records. Says nothing about who: the key is a hash and the values are a date and counts. */
async function punch(kv, id, { today, yesterday }) {
  const key = `discord:clock:${[...(await sha256(`office-noun-clock:${id}`)).slice(0, 12)].map((b) => b.toString(16).padStart(2, '0')).join('')}`;
  const dayKey = `discord:clock-day:${today}`;
  const [me, day] = await Promise.all([kv.get(key, 'json'), kv.get(dayKey, 'json')]);
  if (me?.last === today) return { already: true };
  const run = me?.last === yesterday ? count(me.run) + 1 : 1;
  // not atomic: two people in the same second can lose a count, which is fine
  const n = count(day?.n) + 1;
  await Promise.all([
    kv.put(key, JSON.stringify({ last: today, run, days: count(me?.days) + 1 }), { expirationTtl: 40 * 86400 }),
    kv.put(dayKey, JSON.stringify({ n }), { expirationTtl: 8 * 86400 }),
  ]);
  return { ever: !me, back: Boolean(me) && me.last !== yesterday, run, n };
}

async function clockIn(id, { kv, now, random, budget }) {
  const when = officeTime(now);
  let got = null;
  if (kv && id) {
    let timer;
    try {
      // one budget for all of it, so a slow store can't run past Discord's three seconds
      got = await Promise.race([
        punch(kv, id, when),
        new Promise((resolve) => { timer = setTimeout(resolve, budget, null); }),
      ]);
    } catch {
      got = null;
    } finally {
      clearTimeout(timer);
    }
  }
  const card = (text) => embed(when.time, text, 'clock.jpg', COLOR.mint);
  const one = (list) => list[random(list.length)];
  if (!got) return reply(card(one(IN_PLAIN)));
  if (got.already) return reply(card(one(ALREADY)), { quiet: true });
  const first = got.n === 1 ? one(FIRST_IN) : '';
  if (got.ever) return reply(card(["you're in. that's your first day. the coffee's down the hall.", first].filter(Boolean).join('\n')));
  const lines = [];
  if (got.back) lines.push(`you're in. ${one(CAME_BACK)}`, first);
  else lines.push(first || `you're in. ${got.n} of us today.`);
  if (got.run > 1) lines.push(got.run <= 10 ? `${NTH[got.run - 2]} day in a row.` : `${got.run} days in a row.`);
  return reply(card(lines.filter(Boolean).join('\n')));
}

const BUTTONS = {
  dice: { what: 'dice', label: 'roll again', emoji: '🎲' },
  fortune: { what: 'fortune', label: 'another cookie', emoji: '🥠' },
  desk: { what: 'clock-in', label: 'clock in', emoji: '⏰' },
};

/** The answer to one slash command or button, with its button if it has one. Quiet answers keep their buttons quiet. */
async function answer(name, interaction, quiet, deps) {
  const res = await run(name, interaction, deps);
  if (quiet) res.data.flags = 64;
  if (Object.hasOwn(BUTTONS, name)) {
    const { what, label, emoji } = BUTTONS[name];
    res.data.components = [{ type: 1, components: [{ type: 2, style: 2, label, emoji: { name: emoji }, custom_id: `m:${what}${quiet ? ':q' : ''}` }] }];
  }
  return res;
}

const unknown = () => reply(embed('hm', "the machine doesn't know that one.", 'rate.jpg', COLOR.navy), { quiet: true });

/** `interaction` is Discord's object; only the command name and options are read, plus the user's id for desk and clock. */
export function command(interaction, deps) {
  if (interaction?.data?.name === 'first-day') return firstDay.start();
  return answer(interaction?.data?.name, interaction, false, deps);
}

/** A press of `m:WHAT` or `m:WHAT:q` gives what /WHAT gives, and :q means only they see it. */
export async function button(interaction, deps) {
  const pressed = String(interaction?.data?.custom_id);
  if (pressed === 'm:first-day:q' || pressed === 'm:first-day') return firstDay.start();
  if (pressed.startsWith('f:')) return firstDay.press(interaction, userId(interaction), deps);
  const m = /^m:(dice|fortune|desk|clock-in|what-is-on)(:q)?$/.exec(pressed);
  if (!m) return unknown();
  const res = await answer(m[1], interaction, Boolean(m[2]), deps);
  // discord says who used a slash command but not who pressed a button, so a public answer says whose it is.
  // allowed_mentions is empty, so it shows their name and pings nobody.
  const id = userId(interaction);
  if (!res.data.flags && /^\d{15,22}$/.test(id)) res.data.content = `<@${id}>`;
  return res;
}

async function run(name, interaction, { fetcher = fetch, random = pick, kv, now = Date.now(), budget = KV_BUDGET_MS, glue, keep, glueBudget } = {}) {
  const opts = Object.fromEntries((interaction?.data?.options || []).map((o) => [o.name, o.value]));
  if (name === 'desk') {
    const id = userId(interaction);
    return id ? desk(id) : unknown();
  }
  if (name === 'clock-in') return clockIn(userId(interaction), { kv, now, random, budget });
  if (name === 'dice') {
    const [a, b] = [random(6) + 1, random(6) + 1].sort((x, y) => x - y);
    return reply(embed(`${a} and ${b}`, DICE[`${a}-${b}`], `dice-${a}-${b}.jpg`, COLOR.coral));
  }
  if (name === 'fortune') {
    const i = random(FORTUNES.length);
    return reply(embed('a fortune', FORTUNES[i], `fortune-${pad(i + 1)}.jpg`, COLOR.sun));
  }
  if (name === 'rate') {
    const thing = clean(opts.thing, MAX.thing);
    if (notAThing(opts.thing)) return reply(embed('no rating', REFUSAL, 'rate.jpg', COLOR.navy));
    if (!thing) return reply(embed('no rating', 'we need a thing. try a chair.', 'rate.jpg', COLOR.navy));
    const halves = random(9) + 2;
    return reply(embed(`${starLine(halves)}  ${halves / 2} of 5`, `${thing.toLowerCase()}\n${REASONS[random(REASONS.length)]}`, 'rate.jpg', COLOR.mint));
  }
  if (name === 'mood') {
    const raw = String(opts.how ?? '');
    if (inCrisis(raw)) return reply(embed('hey', CRISIS_LINE, 'mood.jpg', COLOR.mint), { quiet: true });
    const how = clean(raw, MAX.how);
    const match = MOODS.find(([re]) => re.test(raw.toLowerCase()) && !/\b(not|no|never)\b|n't\b/i.test(raw));
    const answer = match ? match[1] : MOOD_ANY[random(MOOD_ANY.length)];
    return reply(embed('mood board', how ? `${how.toLowerCase()}\n${answer}` : answer, 'mood.jpg', COLOR.mint));
  }
  if (name === 'kudos') {
    const who = clean(opts.who, MAX.who) || 'somebody';
    const what = clean(opts.what, MAX.what) || 'being here';
    return reply(embed('kudos', `to ${who}, for ${what}\nit goes on the fridge.`, 'kudos.jpg', COLOR.sun));
  }
  if (name === 'what-is-on') return reply(await whatIsOn(fetcher));
  if (name === 'wall') return offTheWall(fetcher, random);
  if (name === 'glue') return glueOn(opts, userId(interaction), { glue, keep, glueBudget });
  return unknown();
}

const bytes = (hex) => (typeof hex === 'string' && hex.length % 2 === 0 && /^[0-9a-f]+$/i.test(hex))
  ? Uint8Array.from(hex.match(/../g), (b) => parseInt(b, 16)) : null;

/** Discord's signature: Ed25519 over the timestamp followed by the body exactly as it arrived. */
export async function verify(publicKeyHex, signatureHex, timestamp, body) {
  const key = bytes(String(publicKeyHex || '').trim()), sig = bytes(signatureHex);
  if (!key || key.length !== 32 || !sig || sig.length !== 64 || !timestamp) return false;
  try {
    const imported = await crypto.subtle.importKey('raw', key, { name: 'Ed25519' }, false, ['verify']);
    const head = new TextEncoder().encode(timestamp);
    const message = new Uint8Array(head.length + body.length);
    message.set(head); message.set(body, head.length);
    return await crypto.subtle.verify({ name: 'Ed25519' }, imported, sig, message);
  } catch {
    return false;
  }
}

const json = (value, status = 200) => new Response(JSON.stringify(value), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
});

export async function handle(request, env, deps) {
  if (request.method !== 'POST') return json({ error: 'post only' }, 405);
  if (Number(request.headers.get('content-length')) > MAX_BODY) return json({ error: 'too big' }, 413);
  const body = new Uint8Array(await request.arrayBuffer());
  if (body.length > MAX_BODY) return json({ error: 'too big' }, 413);
  const key = env?.DISCORD_PUBLIC_KEY || (deps?.publicKey ?? DISCORD_PUBLIC_KEY);
  const ok = await verify(key, request.headers.get('x-signature-ed25519'), request.headers.get('x-signature-timestamp'), body);
  if (!ok) return json({ error: 'bad signature' }, 401);
  let interaction;
  try { interaction = JSON.parse(new TextDecoder().decode(body)); } catch { return json({ error: 'bad body' }, 400); }
  if (interaction?.type === 1) return json({ type: 1 });
  const opts = { kv: env?.VISITS, ...deps };
  if (interaction?.type === 2) return json(await command(interaction, opts));
  if (interaction?.type === 3) return json(await button(interaction, opts));
  return json({ error: 'not a command' }, 400);
}
