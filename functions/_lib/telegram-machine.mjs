// The office's Telegram bot. Telegram posts an update and the HTTP response is the one thing we do back,
// so no bot token lives here. Dice, fortunes, desks, the clock and the rest are the Discord machine's own.
// Nothing about anybody is logged. D1 (env.AUTH_DB, telegram-store.mjs) holds, for a short while: update
// numbers already seen, counts under hashes, and the box: what was said, sealed so only the desk can open
// it. The punch clock stays in env.VISITS with Discord's, so the office has one count of who's in.

import { CHANNEL, CRISIS_LINE, command, inCrisis } from './discord-machine.mjs';
import { BOT, HOOKS, READER_KEY } from './telegram-key.mjs';
import { box, clear, ensureSchema, once, spend, take } from './telegram-store.mjs';

export const LABEL = 'officenoun telegram box v1';
export const MAX_BODY = 64 * 1024;
export const CAPTION = 1024;
export const BUTTON_ANSWER = 200;
export const PER_CHAT = 15;
export const PER_PERSON = 6;
const SPECIAL = 'https://officenoun.xyz/special';

export const HELLO = 'hello. there\'s a desk here with your name on it: /desk';

export const FIXED = {
  start: "hello. this is the office. nothing here is urgent.\n\nyou have a desk already: /desk\nthe channel's on: /live\nthe free lunch: /special\neverything else: /help",
  help: [
    "here's what the office does.",
    '',
    '/dice  two dice', '/fortune  a cookie', '/rate thing  out of five', '/mood how  for the mood board',
    '/kudos who for what  it goes on the fridge', '/desk  your desk', '/clockin  the punch clock',
    "/whatison  what's on the channel", '/live  watch it', '/special  the free holiday bundle',
    '/links  where we are', '/coin  the coin', '/discord  the other office',
    '',
    'the front desk is an ai. it reads the rooms it is in.',
  ].join('\n'),
  special: `the holiday special. leave an address, get a small bundle, free, one each. solana, tezos or ethereum.\n\n${SPECIAL}\n\nnobody from the office will ever message you first, ask for secret words, or ask you to connect a wallet.`,
  links: `site https://officenoun.xyz\nlive ${CHANNEL}\nx https://x.com/officenoun\ndiscord https://officenoun.xyz/discord/\nspecial ${SPECIAL}`,
  coin: "it's a memecoin on solana. we made it, we hold some, and some of the trades are ours. it promises nothing.\n\nthe only address:\n8eR2JE36nE1J4DDYJugm5yCE4nxEtkfkoS5eCmcg8UKu\n\nif somebody gives you a different one, it isn't us.",
  discord: 'https://officenoun.xyz/discord/',
};

// Telegram's name for a command, and the Discord machine's
const MACHINE = { dice: 'dice', fortune: 'fortune', rate: 'rate', mood: 'mood', kudos: 'kudos', whatison: 'what-is-on', desk: 'desk', clockin: 'clock-in' };
export const COMMANDS = ['start', 'help', ...Object.keys(MACHINE), 'special', 'live', 'links', 'coin', 'discord'];

const KEYBOARD = {
  keyboard: [['/dice', '/fortune'], ['/desk', '/clockin'], ['/whatison', '/special']].map((row) => row.map((text) => ({ text }))),
  resize_keyboard: true,
  is_persistent: true,
};
const INLINE = {
  inline_keyboard: [[
    { text: 'roll the dice', callback_data: 'm:dice' },
    { text: 'open a cookie', callback_data: 'm:fortune' },
    { text: 'mood', callback_data: 'm:mood' },
  ]],
};

const utf8 = new TextEncoder();
const hex = (bytes) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
const sha256 = async (text) => hex(await crypto.subtle.digest('SHA-256', utf8.encode(text)));
const short = async (id) => (await sha256(`office-noun-telegram:${id}`)).slice(0, 24);

const base64 = (bytes) => {
  let s = '';
  for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(s);
};
const join = (...parts) => {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
};

/** The same seal as officenoun's discord-read.mjs: gzip, a throwaway X25519 key, HKDF, AES-GCM.
 *  Returns base64 of sender key (44 bytes), iv (12), tag (16), body. */
export async function seal(value, readerKey = READER_KEY) {
  const reader = Uint8Array.from(atob(readerKey), (c) => c.charCodeAt(0));
  const mine = await crypto.subtle.generateKey({ name: 'X25519' }, false, ['deriveBits']);
  const sender = new Uint8Array(await crypto.subtle.exportKey('spki', mine.publicKey));
  const theirs = await crypto.subtle.importKey('spki', reader, { name: 'X25519' }, false, []);
  const shared = await crypto.subtle.deriveBits({ name: 'X25519', public: theirs }, mine.privateKey, 256);
  const material = await crypto.subtle.importKey('raw', shared, 'HKDF', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey(
    { name: 'HKDF', hash: 'SHA-256', salt: join(sender, reader), info: utf8.encode(LABEL) },
    material, { name: 'AES-GCM', length: 256 }, false, ['encrypt'],
  );
  const zipped = new Response(new Blob([JSON.stringify(value)]).stream().pipeThrough(new CompressionStream('gzip')));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const out = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, await zipped.arrayBuffer()));
  // webcrypto puts the tag last; the desk's opener wants it before the body
  return base64(join(sender, iv, out.subarray(out.length - 16), out.subarray(0, out.length - 16)));
}

/** "/dice@OfficeBot the rest" taken apart, or null. */
export function parseCommand(text) {
  const m = /^\/([A-Za-z0-9_]{1,32})(?:@([A-Za-z0-9_]{1,40}))?(?:\s+([\s\S]*))?$/.exec(String(text ?? ''));
  return m ? { name: m[1].toLowerCase(), to: m[2] ?? '', rest: (m[3] ?? '').trim() } : null;
}

// the Discord machine escapes for discord's formatting; telegram gets plain text
const plain = (s) => s.replace(/\\([\\*_~`|>\[\]()#<:-])/g, '$1');
// telegram turns more endings into links than discord does
const unlink = (s) => s.replace(/(?:[\p{L}\p{N}_-]+\.)+\p{L}{2,}(?:\/\S*)?/gu, '(link)');

/** The Discord machine's answer to one command, as plain words and a picture. */
export async function machine(name, rest, userId, deps) {
  const args = unlink(rest);
  const split = /^([\s\S]*?)\s+for\s+([\s\S]*)$/i.exec(args);
  const options = {
    rate: [{ name: 'thing', value: args }],
    mood: [{ name: 'how', value: args }],
    kudos: [{ name: 'who', value: split ? split[1] : args }, { name: 'what', value: split ? split[2] : '' }],
  }[name] ?? [];
  const res = await command({ data: { name: MACHINE[name], options }, user: { id: `tg:${userId}` } }, { fetcher: deps.fetcher, random: deps.random, budget: deps.budget, now: deps.clockNow, kv: deps.clockKv });
  const card = res.data.embeds[0];
  return { title: plain(card.title), words: plain(card.description), picture: card.image.url };
}

const message = (chatId, text, replyTo, { preview = false, keyboard } = {}) => ({
  method: 'sendMessage',
  chat_id: chatId,
  text,
  link_preview_options: { is_disabled: !preview },
  ...(replyTo ? { reply_parameters: { message_id: replyTo, allow_sending_without_reply: true } } : {}),
  ...(keyboard ? { reply_markup: keyboard } : {}),
});

/** A picture with the words under it, or just the words if they don't fit. */
export function card(chatId, { title, words, picture }, replyTo) {
  const text = `${title}\n${words}`;
  if (text.length > CAPTION) return message(chatId, text.slice(0, 4096), replyTo);
  return {
    method: 'sendPhoto',
    chat_id: chatId,
    photo: picture,
    caption: text,
    ...(replyTo ? { reply_parameters: { message_id: replyTo, allow_sending_without_reply: true } } : {}),
  };
}

async function answer(cmd, msg, deps) {
  const chatId = msg.chat.id, to = msg.message_id;
  const { name, rest } = cmd;
  if (name === 'start' || name === 'help') {
    return message(chatId, FIXED[name], to, { keyboard: msg.chat.type === 'private' ? KEYBOARD : INLINE });
  }
  if (Object.hasOwn(FIXED, name)) return message(chatId, FIXED[name], to);
  if (name === 'live') {
    const { words } = await machine('whatison', '', msg.from?.id, deps);
    return message(chatId, words, to, { preview: true });
  }
  return card(chatId, await machine(name, rest, msg.from?.id, deps), to);
}

const inGroup = (chat) => chat?.type === 'group' || chat?.type === 'supergroup';
const known = (chat) => chat?.type === 'private' || inGroup(chat);
/** True if a group may be answered now, and counts it. The person goes first, so one can't use up the room's. */
async function allow(db, chatId, userId, now) {
  if (userId && !(await spend(db, `u:${await short(userId)}`, now, 60, PER_PERSON))) return false;
  return spend(db, `c:${await short(chatId)}`, now, 60, PER_CHAT);
}

/** The message, sealed for the box, or null. */
async function sealedOf(update, msg, forUs, readerKey) {
  try {
    return await seal({
      update_id: update.update_id,
      message_id: msg.message_id,
      chat: { id: msg.chat.id, type: msg.chat.type, title: msg.chat.title ?? null },
      at: new Date((msg.date || 0) * 1000).toISOString(),
      from: { id: msg.from?.id ?? null, first_name: msg.from?.first_name ?? null, username: msg.from?.username ?? null },
      text: msg.text ?? msg.caption ?? '',
      reply_to: msg.reply_to_message?.message_id ?? null,
      for_us: forUs,
    }, readerKey);
  } catch {
    // the answer still goes
    return null;
  }
}

const same = (a, b) => Boolean(a) && Boolean(b) && String(a).toLowerCase() === String(b).toLowerCase();

async function greet(chat, { db, now }) {
  if (!inGroup(chat)) return null;
  if (!(await once(db, `hello:${await short(chat.id)}`, now, 600))) return null;
  if (!(await allow(db, chat.id, null, now))) return null;
  return message(chat.id, HELLO);
}

/** What a text or photo message is, before anything is done about it. */
function reading(msg, bot) {
  if (!msg || !known(msg.chat) || Array.isArray(msg.new_chat_members)) return null;
  if (typeof msg.text !== 'string' && !msg.photo) return null;
  const words = msg.text ?? msg.caption ?? '';
  let cmd = parseCommand(msg.text);
  if (cmd?.to && !same(cmd.to, bot)) cmd = null;
  const ours = Boolean(cmd) && COMMANDS.includes(cmd.name);
  const replied = same(msg.reply_to_message?.from?.username, bot);
  const named = Boolean(bot) && new RegExp(`(?<![\\w/])@${bot}(?!\\w)`, 'i').test(words);
  const hard = inCrisis(words);
  const forUs = msg.chat.type === 'private' || Boolean(cmd && (ours || cmd.to)) || replied || named || hard;
  return { cmd, ours, hard, forUs };
}

async function onMessage(msg, read, deps) {
  const chat = msg.chat;
  if (!known(chat)) return null;
  if (Array.isArray(msg.new_chat_members)) return msg.new_chat_members.some((u) => !u.is_bot) ? greet(chat, deps) : null;
  if (!read) return null;
  const { db, now } = deps;
  if (read.hard) {
    // said to anybody, anywhere. outside the usual limits, but not over and over for one person
    if (!(await once(db, `care:${await short(`${chat.id}:${msg.from?.id}`)}`, now, 60))) return null;
    return message(chat.id, CRISIS_LINE, msg.message_id);
  }
  if (!read.ours) return null;
  if (inGroup(chat) && !(await allow(db, chat.id, msg.from?.id, now))) return null;
  return answer(read.cmd, msg, deps);
}

async function onButton(query, deps) {
  const m = /^m:(dice|fortune|mood)$/.exec(String(query.data));
  if (!m || !query.id) return null;
  const chat = query.message?.chat;
  if (inGroup(chat) && !(await allow(deps.db, chat.id, query.from?.id, deps.now))) return null;
  const { title, words } = await machine(m[1], '', query.from?.id, deps);
  const chars = [...`${title}\n${words}`];
  // telegram counts utf-16 units, so cut until those fit
  while (chars.join('').length > BUTTON_ANSWER) chars.pop();
  return { method: 'answerCallbackQuery', callback_query_id: query.id, text: chars.join(''), show_alert: true };
}

async function respond(update, read, deps) {
  if (update.message) return onMessage(update.message, read, deps);
  if (update.callback_query) return onButton(update.callback_query, deps);
  const member = update.chat_member;
  if (member) {
    const was = member.old_chat_member?.status, is = member.new_chat_member;
    const joined = ['left', 'kicked'].includes(was) && (is?.status === 'member' || (is?.status === 'restricted' && is.is_member));
    return joined && !is.user?.is_bot ? greet(member.chat, deps) : null;
  }
  return null;
}

const nothing = (status) => new Response(null, { status });
const json = (value) => new Response(JSON.stringify(value), {
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
});

async function trusted(secret, hooks) {
  if (!secret) return false;
  const got = await sha256(secret);
  let found = false;
  for (const hook of hooks) {
    let diff = got.length ^ hook.length;
    for (let i = 0; i < got.length; i++) diff |= got.charCodeAt(i) ^ hook.charCodeAt(i);
    found = (diff === 0) || found;
  }
  return found;
}

export async function handle(request, env, deps = {}) {
  const get = request.method === 'GET';
  try {
    const hooks = deps.hooks ?? HOOKS;
    if (!hooks.length) return nothing(503);
    const db = env?.AUTH_DB;
    // unix seconds
    const now = Math.floor((deps.now ?? Date.now()) / 1000);
    if (get) {
      if (!db) return nothing(503);
      await ensureSchema(db);
      const after = new URL(request.url).searchParams.get('after') ?? '';
      return json({ ok: true, items: await box(db, /^\d{1,16}$/.test(after) ? Number(after) : 0, now) });
    }
    if (request.method !== 'POST') return nothing(405);
    if (!(await trusted(request.headers.get('x-telegram-bot-api-secret-token'), hooks))) return nothing(401);
    if (Number(request.headers.get('content-length')) > MAX_BODY) return nothing(413);
    const body = await request.arrayBuffer();
    if (body.byteLength > MAX_BODY) return nothing(413);
    const update = JSON.parse(new TextDecoder().decode(body));
    if (!db || !Number.isSafeInteger(update?.update_id) || update.update_id < 0) return nothing(200);
    await ensureSchema(db);
    const read = reading(update.message, deps.bot ?? BOT);
    const sealed = read ? await sealedOf(update, update.message, read.forUs, deps.readerKey ?? READER_KEY) : null;
    if (!(await take(db, update.update_id, now, sealed))) return nothing(200);
    if (update.update_id % 50 === 0) await clear(db, now).catch(() => {});
    const out = await respond(update, read, {
      fetcher: deps.fetcher, random: deps.random, budget: deps.budget,
      // the store's counts are in seconds, the punch clock's time in milliseconds
      db, now, clockNow: deps.now ?? Date.now(), clockKv: env?.VISITS,
    });
    return out ? json(out) : nothing(200);
  } catch {
    return nothing(get ? 503 : 200);
  }
}
