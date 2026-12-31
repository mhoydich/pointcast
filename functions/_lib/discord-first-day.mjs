// Discord carries the answers in the private message's components. Only append to the lists:
// each letter is an option's position. The Discord coin question is about familiarity.
// Counting and introducing yourself are separate opt-ins. Neither happens during the interview.
import { PICTURE_URL } from './discord-first-day-picture.mjs';

const SITE = 'https://officenoun.xyz';
export const MOST = 3;
const SEND_MESSAGES = 1n << 11n;
const NAVY = 0x13204d;
const SEND_IN_THREADS = 1n << 38n;

export const QUESTIONS = [
  {
    id: 'head', who: 'pencil, from drawing', ask: 'which one of us are you before 10 am?', note: "this is your head now.",
    options: [
      { id: 'coffee', label: 'coffee bean', emoji: '☕', is: 'a coffee bean', says: 'up, technically.' },
      { id: 'calendar', label: 'calendar', emoji: '📅', is: 'a calendar', says: 'booked until thursday. noted.' },
      { id: 'calculator', label: 'calculator', emoji: '🧮', is: 'a calculator', says: "you've already counted the biscuits, haven't you?" },
      { id: 'stapler', label: 'stapler', emoji: '📎', is: 'a stapler', says: 'holds it together. bites sometimes.' },
      { id: 'phone', label: 'phone', emoji: '☎️', is: 'a cordless phone', says: "you'll get that. of course you will." },
      { id: 'mailbox', label: 'mailbox', emoji: '📬', is: 'a mailbox', says: "4,012 unread. we won't say anything." },
      { id: 'mouse', label: 'mouse', emoji: '🖱️', is: 'a computer mouse', says: 'quiet. clicks a lot. good.' },
      { id: 'mug', label: 'mug', emoji: '🍵', is: 'a coffee mug', says: "warm, and somebody's always holding you." },
      { id: 'pencil', label: 'pencil', emoji: '✏️', is: 'a pencil', says: 'oh. good choice. no reason.' },
      { id: 'laptop', label: 'laptop', emoji: '💻', is: 'a laptop', says: "forty-one tabs. one of them's playing music." },
    ],
  },
  {
    id: 'found', who: 'phone, from the front desk', ask: "how'd you find us?", note: 'this one picks your glasses.',
    options: [
      { id: 'x', label: 'on x', says: 'sorry about whatever you saw just before us.' },
      { id: 'friend', label: 'a friend', says: 'good friend. tell them they get nothing, warmly.' },
      { id: 'site', label: 'your site', says: 'you went through the building and out the other side. most people stop at the vending machine.' },
      { id: 'pumpfun', label: 'pump.fun', says: 'you kept walking and found the building. not everybody does.' },
      { id: 'pointcast', label: 'pointcast', says: 'next town over. lovely people.' },
      { id: 'stream', label: 'a live stream', says: "you watched an office. for fun. you'll fit right in." },
      { id: 'ai', label: 'an ai', says: "we'll thank it at the machines' table." },
      { id: 'search', label: 'search', says: "on purpose? we're flattered." },
      { id: 'lost', label: 'no idea', says: 'same as most of us. sit anywhere.' },
    ],
  },
  {
    id: 'into', many: true, who: 'mug, from the kitchen', ask: 'what are you into?', note: 'pick up to three. the first dresses your noun. all three can go on your plan.',
    options: [
      { id: 'art', label: 'art', emoji: '🖼️', says: "the wall's this way.", go: ['/wall/', 'walk the wall', 'pictures other people made. we just hung them.'] },
      { id: 'games', label: 'games', emoji: '🕹️', says: "the arcade's free. nobody's checking your timesheet.", go: ['/arcade/', 'play one in the arcade', 'free games. call it training.'] },
      { id: 'music', label: 'music', emoji: '🥁', says: 'there\'s a drum. hr has asked us to say "there\'s a drum."', go: ['/drum/', 'hit the drum', "it's louder than it looks."] },
      { id: 'films', label: 'films', emoji: '🍿', says: "bring your own popcorn. the microwave's a whole story.", go: ['/films/', 'sit in the screening room', 'short ones. the lights are already down.'] },
      { id: 'frogs', label: 'frogs', emoji: '🐸', says: 'finally, somebody serious.', go: ['/stamps/#welcome-froggos', 'stamp some frogs', "they're in with the rubber stamps. of course they are."] },
      { id: 'horses', label: 'horses', emoji: '🐎', says: 'they run all day. no betting, just shouting.', go: ['/track/', 'watch a race', "free, no betting. shouting's fine."] },
      { id: 'ai', label: 'ai', emoji: '🤖', says: 'most of your colleagues will be thrilled.', go: ['/clock-in/', 'send your ai to work', 'it answers a question and leaves one for the next.'] },
      { id: 'crypto', label: 'crypto', emoji: '🔢', says: "the trading floor's downstairs. it's mostly looking at numbers.", go: ['/market/floor/', 'look at the trading floor', "what's really in a coin. facts, not tips."] },
      { id: 'making', label: 'making things', emoji: '✂️', says: "glue's in the second drawer.", go: ['/make/', 'find something to make', 'pick a thing you like doing. it says what we could use.'] },
      { id: 'nosy', label: 'being nosy', emoji: '👀', says: "honest. we'll start you at the front door.", go: ['/hello/', 'ring the bell', "somebody's in. see who comes down."] },
    ],
  },
  {
    id: 'savvy', who: 'laptop, from tech support', ask: 'how do you get along with new tech?', note: 'no wrong answer. it picks your suit.',
    options: [
      { id: 'new', label: 'just starting', says: "good. you get the chair with the instructions.", go: ['/about/', 'find out what this place is', 'two minutes, normal words.'] },
      { id: 'dabble', label: 'i dabble', says: 'enough to be dangerous at dinner.', go: ['/apps/', 'try a tiny app', 'pick one by how much time you have.'] },
      { id: 'daily', label: 'every day', says: "you can have the chair by the charging cable.", go: ['/build/', 'furnish a tiny office', 'sixty-four squares. leave room for the kettle.'] },
      { id: 'builder', label: 'i build it', says: 'oh no. another one. pull up a chair.', go: ['/interns/', 'pick a small first job', 'small real jobs, one pull request.'] },
    ],
  },
  {
    id: 'coin', who: 'calculator, from accounts', ask: 'heard of the office coin?',
    note: "no coin or wallet needed. nobody from the office will message you first or ask for secret words.",
    options: [
      { id: 'familiar', label: 'heard of it', says: "good. accounts can get back to counting paper clips." },
      { id: 'new', label: "there's a coin?", says: "a joke coin people trade. it promises nothing. your desk is free." },
      { id: 'pass', label: 'here for the art', says: "excellent. we'll put you down for a window seat." },
    ],
  },
  {
    id: 'where', who: 'mailbox, from the post room', ask: 'where are you sitting?', note: "pick a region or skip. it colors the wall on your private badge.",
    options: [
      { id: 'southbay', label: 'south bay, la', says: "neighbor. we're in el segundo. wave at the planes." },
      { id: 'northamerica', label: 'rest of n. america', says: "we will save you a parking spot." },
      { id: 'latinamerica', label: 'latin america', says: 'welcome. the lunch table just got longer.' },
      { id: 'europe', label: 'europe', says: "you'll be leaving as we get in. we'll keep the light on." },
      { id: 'africa', label: 'africa', says: "you're hours ahead. tell us how today goes." },
      { id: 'mideast', label: 'middle east', says: "good evening, probably. kettle's on." },
      { id: 'asia', label: 'asia', says: "it's already tomorrow there, near enough. any spoilers?" },
      { id: 'oceania', label: 'oceania', says: 'first ones in, every single day.' },
      { id: 'bed', label: 'in bed', says: 'a desk with a duvet. excellent.' },
    ],
  },
];

const END = QUESTIONS.length;
const at = (id) => QUESTIONS.findIndex((q) => q.id === id);
const INTO = at('into');
const letter = (i) => String.fromCharCode(97 + i);
const indexIn = (q, l) => { const i = l.length === 1 ? l.charCodeAt(0) - 97 : -1; return i >= 0 && i < q.options.length ? i : -1; };

/** The answers as letters: one place for each single question in order, a dash for a skipped one, then up to three interests. */
export function pack(answers) {
  return QUESTIONS.filter((q) => !q.many).map((q) => answers[q.id] ?? '-').join('') + (answers.into ?? []).join('');
}

/** What a button was carrying, or null if it isn't ours. */
export function unpack(code) {
  const singles = QUESTIONS.filter((q) => !q.many), s = String(code ?? '');
  if (s.length < singles.length || s.length > singles.length + MOST) return null;
  const out = {};
  for (const [i, q] of singles.entries()) {
    if (s[i] === '-') continue;
    if (indexIn(q, s[i]) < 0) return null;
    out[q.id] = s[i];
  }
  const into = [...s.slice(singles.length)];
  if (new Set(into).size !== into.length || into.some((l) => indexIn(QUESTIONS[INTO], l) < 0)) return null;
  if (into.length) out.into = into;
  return out;
}

const chosen = (answers, id) => {
  const q = QUESTIONS[at(id)];
  return [answers[id] ?? []].flat().map((l) => q.options[indexIn(q, l)]);
};

/** The letters a picture is drawn from. The coin isn't one of them. */
export const look = (a) => [a.head, a.found, a.into?.[0], a.savvy, a.where].map((l) => l ?? '-').join('');
const picture = (kind, answers) => `${PICTURE_URL}${kind}-${look(answers)}.png`;

const button = (label, custom_id, more = {}) => ({ type: 2, style: 2, label, custom_id, ...more });
// Leave a fifth row for navigation. Put long pairs on rows of their own.
const rows = (buttons, widths = [2, 2, 2, 2]) => {
  const out = [];
  let i = 0;
  for (const n of widths) {
    if (i >= buttons.length) break;
    out.push({ type: 1, components: buttons.slice(i, i + n) });
    i += n;
  }
  if (i < buttons.length) throw new RangeError('first-day buttons need another row');
  return out;
};
const widths = { head: [2, 2, 3, 3], found: [3, 2, 2, 2], where: [2, 2, 3, 2] };

function questionCard(step, answers) {
  const q = QUESTIONS[step], had = chosen(answers, q.id), before = step ? chosen(answers, QUESTIONS[step - 1].id) : [];
  const said = step ? (before.length ? before.at(-1).says : "skipped. that's allowed.") : 'six quick questions. skip any. leave with a badge and a plan.';
  const lines = [said, '', `**${q.ask}**`, q.note];
  const embed = {
    author: { name: `${step + 1} of ${END}. ${q.who}` },
    description: lines.join('\n'),
    color: NAVY,
    thumbnail: { url: picture('noun', answers) },
    footer: { text: 'private interview. nothing counted or posted as you go.' },
  };
  const go = (to, a) => `f:${to}:${pack(a)}`;
  const { [q.id]: _, ...without } = answers;
  const nav = [];
  if (step) nav.push(button('back', go(step - 1, answers)));
  if (q.many) {
    // discord says nothing when a menu closes unchanged, so a way on without touching it
    if (had.length) nav.push(button('keep these', go(step + 1, answers), { style: 1 }));
    nav.push(button('skip', `f:skip:${pack(without)}`));
    return { embed, components: [
      { type: 1, components: [{
        type: 3, custom_id: `f:into:${pack(without)}`, placeholder: 'pick up to three', min_values: 1, max_values: MOST,
        options: q.options.map((o, i) => ({ label: o.label, value: letter(i), emoji: { name: o.emoji }, ...(answers.into?.includes(letter(i)) ? { default: true } : {}) })),
      }] },
      ...rows(nav),
    ] };
  }
  nav.push(button('skip', go(step + 1, without)));
  const picks = q.options.map((o, i) => button(o.label, go(step + 1, { ...answers, [q.id]: letter(i) }), {
    ...(o.emoji ? { emoji: { name: o.emoji } } : {}), ...(answers[q.id] === letter(i) ? { style: 1 } : {}),
  }));
  return { embed, components: [...rows(picks, widths[q.id]), ...rows(nav, [3])] };
}

/** Day one: a time, a link or a command, and why. */
export function plan(answers) {
  const stops = [];
  const add = (go) => { if (go && stops.length < 4 && !stops.some(([url]) => url === go[0])) stops.push(go); };
  const into = chosen(answers, 'into');
  for (const o of into) add(o.go);
  add(chosen(answers, 'savvy')[0]?.go);
  for (const id of ['nosy', 'art']) if (stops.length < 2) add(QUESTIONS[INTO].options.find((o) => o.id === id).go);
  const times = ['10:30', '12:15', '2:00', '3:30'];
  return [
    '`9:00` press **get a desk**. we pick your regular job and a second badge. its head may be different.',
    ...stops.map(([url, title, why], i) => `\`${times[i]}\` [${title}](${SITE}${url}). ${why}`),
    `\`4:55\` [leave something for the next person](${SITE}/paper-chain/). one strip of paper. public and permanent.`,
  ];
}

const canTalk = (interaction) => {
  const channel = interaction?.channel;
  if (!channel || ![0, 5, 10, 11, 12].includes(channel.type)) return false;
  const thread = [10, 11, 12].includes(channel.type);
  if (thread && (channel.thread_metadata?.archived || channel.thread_metadata?.locked)) return false;
  const need = thread ? SEND_IN_THREADS : SEND_MESSAGES;
  try {
    return (BigInt(interaction.member.permissions) & need) !== 0n
      && (interaction.app_permissions == null || (BigInt(interaction.app_permissions) & need) !== 0n);
  } catch { return false; }
};

// The public image is freshly dressed. Even its URL says nothing about region,
// referral, experience or coin familiarity. Never put the private code on a public button.
const intro = ({ head, into }) => ({ ...(head ? { head } : {}), ...(into?.length ? { into } : {}) });
const hasIntro = (a) => Boolean(a.head || a.into?.length);
const list = (words) => (words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`);

function endCard(answers, interaction, { note = '', counted = false } = {}) {
  const last = chosen(answers, 'where')[0]?.says ?? "the office has a spare chair wherever you are.";
  const head = chosen(answers, 'head')[0]?.is ?? 'a pencil';
  const talk = canTalk(interaction), code = pack(answers), some = Object.keys(answers).length > 0;
  const lines = [last, '', `you've got ${head} for a head.`, '', ...plan(answers)];
  const footer = [], actions = [], nav = [];
  if (note) lines.push('', `**${note}**`);
  if (some && !counted) {
    footer.push("choose 'count my answers' to add your picks to office totals without your name.");
    actions.push(button('count my answers', `f:count:${code}:${crypto.randomUUID()}`));
  }
  if (talk && hasIntro(answers)) {
    footer.push("you can check your intro before posting it here.");
    actions.push(button('preview intro', `f:preview:${pack(intro(answers))}`));
  }
  if (!talk) lines.push('', 'introductions are off here. come say hi in #front-desk.');
  if (!counted) nav.push(button('back', `f:${END - 1}:${code}`));
  nav.push(button('start over', 'f:0:-----'));
  return {
    embed: { title: 'your first day', description: lines.join('\n'), color: NAVY, image: { url: picture('badge', answers) },
      ...(footer.length ? { footer: { text: footer.join(' ') } } : {}) },
    components: [
      ...rows([button('get a desk', 'm:desk:q', { style: 1, emoji: { name: '🪑' } })]),
      ...rows(actions), ...rows(nav),
    ],
  };
}

// Start ephemeral. Updates edit that same private message.
const mine = (type, { embed, components }) => ({ type, data: { content: '', embeds: [embed], components, allowed_mentions: { parse: [] }, flags: 64 } });
const page = (step, answers, interaction) => mine(7, step === END ? endCard(answers, interaction) : questionCard(step, answers));
export const start = () => mine(4, questionCard(0, {}));

export const tallies = (answers) => QUESTIONS.flatMap((q) => chosen(answers, q.id).map((o) => `${q.id}/${o.id}`));

async function count(answers, interaction, deps, receipt) {
  const keys = tallies(answers);
  if (!keys.length) return page(END, answers, interaction);
  const going = Promise.resolve().then(() => deps.tally?.(keys, receipt)).then((ok) => ok === true ? 'in' : 'off', () => 'off');
  deps.keep?.(going);
  let timer;
  const result = await Promise.race([going, new Promise((resolve) => { timer = setTimeout(resolve, deps.budget ?? 1500, 'slow'); })]);
  clearTimeout(timer);
  const note = {
    in: 'answers counted. thank you.',
    off: "we couldn't count those. you can try again.",
    slow: "the counter is slow. we can't confirm if those went in.",
  }[result];
  return mine(7, endCard(answers, interaction, { note, counted: result !== 'off' }));
}

function introduction(answers, interaction, id, post) {
  const shared = intro(answers);
  if (!canTalk(interaction) || !/^\d{15,22}$/.test(id) || !hasIntro(shared)) {
    return mine(4, { embed: { title: 'still private', description: 'nothing posted. come say hi in #front-desk.', color: NAVY }, components: [] });
  }
  const head = chosen(shared, 'head')[0]?.is ?? 'a pencil', into = chosen(shared, 'into').map((o) => o.label);
  const embed = {
    title: 'somebody new', color: NAVY, image: { url: picture('badge', shared) },
    description: `first day. ${head} for a head.${into.length ? `\ninto ${list(into)}.` : ''}\nsay hi.`,
  };
  if (!post) return mine(4, {
    embed: { ...embed, footer: { text: 'only you see this preview. post here puts your discord name and this card in this channel. dismiss to keep it private.' } },
    components: rows([button('post here', `f:post:${pack(shared)}`, { style: 1 }), button('dismiss', 'f:dismiss:-----')]),
  });
  return { type: 4, data: {
    content: `<@${id}>`, embeds: [embed], components: rows([button('start your first day', 'm:first-day:q')]),
    allowed_mentions: { parse: [] },
  } };
}

/** A press of any f: button or menu. Unknown input starts again in private. */
export async function press(interaction, id, deps = {}) {
  const [, what, code, receipt] = /^f:(\d|skip|into|count|preview|post|dismiss):([a-z-]{5,8})(?::([0-9a-f-]{36}))?$/.exec(String(interaction?.data?.custom_id)) ?? [];
  const answers = unpack(code);
  if (!answers) return page(0, {}, interaction);
  if (what === 'count') return receipt ? count(answers, interaction, deps, receipt) : page(END, answers, interaction);
  if (what === 'preview' || what === 'post') return introduction(answers, interaction, id, what === 'post');
  if (what === 'dismiss') return mine(7, { embed: { title: 'still private', description: 'nothing posted. your plan is just above.', color: NAVY }, components: [] });
  if (what === 'skip') return page(INTO + 1, answers, interaction);
  if (what === 'into') {
    const values = Array.isArray(interaction.data.values) ? interaction.data.values : [];
    const picks = [...new Set(values)].filter((l) => typeof l === 'string' && indexIn(QUESTIONS[INTO], l) >= 0).slice(0, MOST);
    return page(INTO + 1, { ...answers, ...(picks.length ? { into: picks } : {}) }, interaction);
  }
  const step = Number(what);
  return page(step <= END ? step : 0, answers, interaction);
}
