import assert from 'node:assert/strict';
import test from 'node:test';

import {
  LIMITS,
  canAppendHand,
  cleanContact,
  cleanTz,
  handleClaim,
  handleLedger,
  handleMirrored,
  handlePassport,
  handlePending,
  handleRestore,
  ledgerView,
  normalizeSerial,
  passesGiven,
} from '../functions/_lib/nm-ledger.ts';

// Nouns Money Season One: claim rules for the hands ledger.

class FakeKV {
  constructor() { this.map = new Map(); }
  async get(key, type) {
    const v = this.map.get(key);
    if (v == null) return null;
    return type === 'json' ? JSON.parse(v) : v;
  }
  async put(key, value) { this.map.set(key, String(value)); }
}

const envWith = (extra = {}) => ({ NM_LEDGER: new FakeKV(), PC_RATES_KV: new FakeKV(), ...extra });

function claimReq(body, { ip = '10.0.0.1', cookie } = {}) {
  const headers = { 'Content-Type': 'application/json', 'CF-Connecting-IP': ip };
  if (cookie) headers.Cookie = cookie;
  return new Request('https://pointcast.xyz/api/nm/claim', { method: 'POST', headers, body: JSON.stringify(body) });
}

const cookieOf = (res) => (res.headers.get('Set-Cookie') ?? '').split(';')[0];

let clock = Date.parse('2027-01-10T18:00:00Z');
const tick = (sec = LIMITS.noteCooldownSec + 1) => (clock += sec * 1000);

async function claim(env, body, opts) {
  const res = await handleClaim(claimReq(body, opts), env, clock);
  return { res, data: await res.json(), cookie: cookieOf(res) || opts?.cookie };
}

test('serials normalize to six digits and stay inside 1..100', () => {
  assert.equal(normalizeSerial('42'), '000042');
  assert.equal(normalizeSerial('NM27-000100'), '000100');
  assert.equal(normalizeSerial('000000'), null);
  assert.equal(normalizeSerial('101'), null);
  assert.equal(normalizeSerial('../x'), null);
});

test('optional fields validate without being required', () => {
  assert.equal(cleanTz(''), null);
  assert.equal(cleanTz('tz1VSUr8wwNhLAzempoch5d6hLRiTh8Cjcjb'), 'tz1VSUr8wwNhLAzempoch5d6hLRiTh8Cjcjb');
  assert.equal(cleanTz('Mike.TEZ'), 'mike.tez');
  assert.equal(cleanTz('0xabc'), false);
  assert.deepEqual(cleanContact('+1 (310) 555-0100'), { value: '+13105550100', kind: 'phone' });
  assert.equal(cleanContact('nope'), false);
});

test('first scan creates a passport, sets an httpOnly cookie and shows the restore link once', async () => {
  const env = envWith();
  const { res, data } = await claim(env, { serial: '42', name: 'ana', venue: 'courts' });
  assert.equal(res.status, 200);
  assert.equal(data.appended, true);
  assert.equal(data.note.hands, 1);
  assert.equal(data.note.trip[0].name, 'ana');
  assert.equal(data.note.trip[0].venue, 'courts');
  assert.match(res.headers.get('Set-Cookie'), /nm_passport=p_[0-9a-f]{16}\.[0-9a-f]{48}; .*HttpOnly; Secure/);
  assert.match(data.restoreUrl, /#restore=p_/);
  assert.equal(JSON.stringify(data).includes('"pid"'), false, 'passport ids never go public');
});

test('no self-claim: the current holder scanning again adds no hand', async () => {
  const env = envWith();
  const first = await claim(env, { serial: 7 });
  tick();
  const again = await claim(env, { serial: 7 }, { cookie: first.cookie });
  assert.equal(again.data.appended, false);
  assert.equal(again.data.reason, 'already-yours');
  assert.equal(again.data.note.hands, 1);
  assert.equal(again.data.restoreUrl, undefined, 'existing passport is reused');
});

test('holder change: a different passport appends the next hand, then the first can take it back', async () => {
  const env = envWith();
  const a = await claim(env, { serial: 9, name: 'a' }, { ip: '1.1.1.1' });
  tick();
  const b = await claim(env, { serial: 9, name: 'b', venue: 'brewing' }, { ip: '2.2.2.2' });
  assert.equal(b.data.appended, true);
  assert.equal(b.data.note.hands, 2);
  assert.deepEqual(b.data.note.trip.map((h) => h.hand), [1, 2]);
  tick();
  const back = await claim(env, { serial: 9 }, { ip: '1.1.1.1', cookie: a.cookie });
  assert.equal(back.data.appended, true);
  assert.equal(back.data.note.hands, 3);
});

test('a note that just moved has a short cooldown', async () => {
  const env = envWith();
  await claim(env, { serial: 11 }, { ip: '1.1.1.1' });
  tick(5);
  const fast = await claim(env, { serial: 11 }, { ip: '2.2.2.2' });
  assert.equal(fast.res.status, 429);
  assert.ok(fast.data.retryAfter > 0);
});

test('rate limit per passport and per IP', async () => {
  const env = envWith();
  const first = await claim(env, { serial: 1 }, { ip: '3.3.3.3' });
  let last;
  for (let i = 0; i < LIMITS.claimPerPassportPer10Min + 1; i += 1) {
    last = await claim(env, { serial: 1 }, { ip: '3.3.3.3', cookie: first.cookie });
  }
  assert.equal(last.res.status, 429, 'passport bucket trips');

  const env2 = envWith();
  let res;
  for (let i = 0; i < LIMITS.newPassportPerIpPerHour + 1; i += 1) {
    tick();
    res = (await claim(env2, { serial: 2 }, { ip: '4.4.4.4' })).res;
  }
  assert.equal(res.status, 429, 'new-passport bucket trips per IP');
});

test('passes given counts times a note you held was later claimed by someone else', async () => {
  const env = envWith();
  const a = await claim(env, { serial: 20, name: 'a' }, { ip: '1.1.1.1' });
  tick();
  const b = await claim(env, { serial: 20, name: 'b' }, { ip: '2.2.2.2' });
  tick();
  await claim(env, { serial: 20, name: 'c' }, { ip: '5.5.5.5' }); // b passed to c
  tick();
  await claim(env, { serial: 21 }, { ip: '1.1.1.1', cookie: a.cookie });
  tick();
  await claim(env, { serial: 21 }, { ip: '2.2.2.2', cookie: b.cookie }); // a passed to b

  const passport = async (cookie) => (await (await handlePassport(new Request('https://x/api/nm/passport', { headers: { Cookie: cookie } }), env)).json()).passport;
  const pa = await passport(a.cookie);
  const pb = await passport(b.cookie);
  assert.equal(pa.passesGiven, 2);
  assert.deepEqual(pa.passedOn.sort(), ['000020', '000021']);
  assert.equal(pb.passesGiven, 1);
  assert.deepEqual(pb.holding, ['000021']);
  assert.equal(pb.stamps.length, 2);

  // pure version agrees
  const notes = [
    { serial: '000001', hands: [{ pid: 'x' }, { pid: 'y' }, { pid: 'x' }, { pid: 'z' }] },
  ];
  assert.equal(passesGiven(notes, 'x'), 2);
  assert.equal(passesGiven(notes, 'z'), 0);
});

test('canAppendHand on an empty note always appends', () => {
  assert.deepEqual(canAppendHand({ serial: '000001', hands: [] }, 'p', 0), { ok: true, append: true });
});

test('ledger: zero state without the binding, top lists with it', async () => {
  const empty = await (await handleLedger({}, clock)).json();
  assert.equal(empty.degraded, true);
  assert.equal(empty.notes.length, 100);
  assert.equal(empty.totals.hands, 0);
  const closed = await handleClaim(claimReq({ serial: 1 }), {}, clock);
  assert.equal(closed.status, 503);

  const now = Date.parse('2027-02-01T00:00:00Z');
  const view = ledgerView([
    { serial: '000001', hands: [
      { pid: 'a', name: 'ana', venue: 'courts', t: now - 9 * 86400000 },
      { pid: 'b', name: null, venue: 'brewing', t: now - 8 * 86400000 },
    ] },
    { serial: '000002', hands: [
      { pid: 'a', name: 'ana', venue: 'elsewhere', t: now - 3600000 },
      { pid: 'c', name: 'cy', venue: 'brewing', t: now - 60000 },
      { pid: 'd', name: 'di', venue: 'beach', t: now },
    ] },
  ], now);
  assert.equal(view.top.longestTrip[0].serial, '000002');
  assert.equal(view.top.mostPassedVenue[0].venue, 'brewing');
  assert.deepEqual(view.top.mostPassesGiven[0], { name: 'ana', passes: 2 });
  assert.deepEqual(view.top.quietNotes.map((n) => n.serial), ['000001']);
});

test('restore link moves a passport to a new device', async () => {
  const env = envWith();
  const first = await claim(env, { serial: 30 });
  const token = first.data.restoreUrl.split('#restore=')[1];
  const res = await handleRestore(new Request('https://x/api/nm/restore', { method: 'POST', headers: { 'CF-Connecting-IP': '9.9.9.9' }, body: JSON.stringify({ token }) }), env);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('Set-Cookie'), /^nm_passport=/);
  const bad = await handleRestore(new Request('https://x/api/nm/restore', { method: 'POST', body: JSON.stringify({ token: token.slice(0, -2) + '00' }) }), env);
  assert.equal(bad.status, 404);
});

test('chain bridge: pending lists unmirrored hands; mirrored needs the desk secret', async () => {
  const env = envWith({ NM_DESK_SECRET: 'desk-secret-under-test' });
  await claim(env, { serial: 50, tz: 'tz1VSUr8wwNhLAzempoch5d6hLRiTh8Cjcjb' }, { ip: '1.1.1.1' });
  tick();
  await claim(env, { serial: 50 }, { ip: '2.2.2.2' });
  const pending = (await (await handlePending(env)).json()).pending;
  assert.equal(pending.length, 2);
  assert.equal(pending[0].tz, 'tz1VSUr8wwNhLAzempoch5d6hLRiTh8Cjcjb');
  assert.equal(pending[0].passport_index, null);
  assert.ok(Number.isInteger(pending[1].passport_index));

  const op = 'o' + '1'.repeat(50);
  const post = (secret) => new Request('https://x/api/nm/mirrored', {
    method: 'POST',
    headers: secret ? { 'X-NM-Desk-Secret': secret } : {},
    body: JSON.stringify({ items: [{ serial: '000050', hand: 1, op }, { serial: '000050', hand: 9, op }] }),
  });
  assert.equal((await handleMirrored(post(null), env)).status, 401);
  assert.equal((await handleMirrored(post('wrong'), env)).status, 401);
  const ok = await (await handleMirrored(post('desk-secret-under-test'), env)).json();
  assert.equal(ok.marked, 1);
  assert.equal(ok.rejected.length, 1);
  const after = (await (await handlePending(env)).json()).pending;
  assert.deepEqual(after.map((p) => p.hand), [2]);
});

test('page venues match the server venues, and every note has art', async () => {
  const { VENUES: serverVenues } = await import('../functions/_lib/nm-ledger.ts');
  const { readFile, access } = await import('node:fs/promises');
  const src = await readFile(new URL('../src/lib/nouns-money-season-one.ts', import.meta.url), 'utf8');
  const pageIds = [...src.matchAll(/\{ id: '([a-z-]+)'/g)].map((m) => m[1]);
  assert.deepEqual(pageIds, serverVenues.map((v) => v.id));
  const data = JSON.parse(await readFile(new URL('../src/data/nouns-money-season-one.json', import.meta.url), 'utf8'));
  assert.equal(data.notes.length, 100);
  for (const n of data.notes) {
    await access(new URL(`../public/nouns-money/season-one/notes/${n.serial}.png`, import.meta.url));
    await access(new URL(`../public/nouns-money/season-one/notes/${n.serial}.webp`, import.meta.url));
  }
  for (const v of serverVenues) await access(new URL(`../public/nouns-money/season-one/stamps/${v.id}.svg`, import.meta.url));
});

test('season one copy stays honest: no price, value or banking words', async () => {
  const { readFile } = await import('node:fs/promises');
  const { scanText } = await import('../src/lib/nouns-money/honest-copy.mjs');
  const FOOTER = 'collectible · not legal tender · no cash value · nouns art cc0 · not affiliated with nouns dao';
  const files = [
    'src/pages/n/[serial].astro',
    'src/pages/nouns-money/season-one/index.astro',
    'src/pages/nouns-money/season-one/passport.astro',
    'src/layouts/NmSeasonOneLayout.astro',
    'src/lib/nouns-money-season-one.ts',
    'src/scripts/nm-season-one.ts',
  ];
  for (const f of files) {
    const text = (await readFile(new URL(`../${f}`, import.meta.url), 'utf8'))
      .replace(/<style[\s\S]*?<\/style>/g, '')
      .replace(/\/\*[\s\S]*?\*\//g, '');
    const hits = scanText(text, { approved: [FOOTER] });
    assert.deepEqual(hits.map((h) => h.match), [], f);
  }
});

test('a new passport keeps its cookie and link even when the note is cooling down', async () => {
  const env = envWith();
  await claim(env, { serial: 60 }, { ip: '1.1.1.1' });
  tick(3);
  const waiting = await claim(env, { serial: 60 }, { ip: '2.2.2.2' });
  assert.equal(waiting.res.status, 429);
  assert.match(waiting.res.headers.get('Set-Cookie'), /^nm_passport=/);
  assert.match(waiting.data.restoreUrl, /#restore=/);
  tick();
  const retry = await claim(env, { serial: 60 }, { ip: '2.2.2.2', cookie: waiting.cookie });
  assert.equal(retry.data.appended, true);
  assert.equal(retry.data.restoreUrl, undefined);
  assert.equal(retry.data.passport.index, 2, 'same passport, no orphan');
});
