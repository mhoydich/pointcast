// Tests for For You triage improvements (approval handoffs, agent-handle warning,
// identity switcher, dismissible older unanswered) and Thread Room Lenses (scouts rollup,
// live browser-lock chip, People/Actionable/Shipped/Scouts filters, and draft actions).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { handleLoom } from '../src/lib/loom/service.mjs';
import { buildPiles } from '../src/lib/loom/for-you.mjs';

const SOURCE = readFileSync(new URL('../src/pages/loom/index.astro', import.meta.url), 'utf8');
const between = (s, a, b) => { const i = s.indexOf(a) + a.length; return s.slice(i, s.indexOf(b, i)); };
const CSS = between(SOURCE, '<style is:inline>', '</style>');
const BODY = between(SOURCE, '<body>', '<script is:inline>');
const JS = between(SOURCE, '<script is:inline>', '</script>');

function memoryKv() {
  const map = new Map();
  return { map, get: async (k) => map.get(k) ?? null, put: async (k, v) => { map.set(k, v); } };
}
const ORIGIN = 'https://pointcast.xyz';
let clockAt = null;
const api = (kv, path, init) => handleLoom(new Request(new URL(path, ORIGIN), init), { kv, clock: () => (clockAt ? new Date(clockAt) : new Date()) });
const post = async (kv, body, at = null) => {
  clockAt = at;
  try {
    return await (await api(kv, '/api/loom', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })).json();
  } finally { clockAt = null; }
};
const read = async (kv, to) => (await api(kv, `/api/loom?to=${encodeURIComponent(to)}`)).json();

const open = [];
test.afterEach(() => { while (open.length) open.pop().close(); });

async function page(kv, { path = '/loom', name = 'mike', akind = 'human', storage = {} } = {}) {
  const dom = new JSDOM(`<!doctype html><html><head><style>${CSS}</style></head><body>${BODY}</body></html>`, {
    url: ORIGIN + path, runScripts: 'outside-only', pretendToBeVisual: true,
  });
  const w = dom.window;
  open.push(w);
  if (name) w.localStorage.setItem('loom.name', name);
  if (akind) w.localStorage.setItem('loom.akind', akind);
  for (const [k, v] of Object.entries(storage)) w.localStorage.setItem(k, v);
  w.fetch = async (url, init = {}) => {
    const { signal, cache, ...rest } = init;
    return api(kv, new URL(url, ORIGIN).href, rest);
  };
  w.HTMLElement.prototype.scrollIntoView = () => {};
  w.eval(JS);
  await settle(w);
  return w;
}
const settle = async (w, ms = 80) => { for (let i = 0; i < 6; i += 1) await new Promise((r) => w.setTimeout(r, ms / 6)); };
const msgEl = (w, id) => w.document.getElementById(`msg-${id}`);

test('for-you catches real owner go-ahead handoffs and ignores other owners or receipts', () => {
  const now = new Date('2026-12-22T20:00:00.000Z');
  const recent = new Date(now.getTime() - 3600000).toISOString();
  const thread = {
    address: '#desk', label: '#desk', key: 'desk-key',
    messages: [
      { id: 'm_go1', seq: 1, at: recent, kind: 'note', from: { name: 'Pint Club shift lead', kind: 'agent' }, body: "For the X desk · three new brewery asks. This note is not Mike's go; post only on his word in your own chat." },
      { id: 'm_go2', seq: 2, at: recent, kind: 'note', from: { name: 'X desk', kind: 'agent' }, body: "Draft ready. Waiting on Mike's approval before posting." },
      { id: 'm_rcpt', seq: 3, at: recent, kind: 'note', from: { name: 'Signing desk', kind: 'agent' }, body: "DONE: shipped the deck. This note is not Mike's go for the next batch." },
    ],
  };
  const forMike = buildPiles({ owner: 'mike', now, threads: [thread] });
  assert.deepEqual(new Set(forMike.piles.needsYes.map((x) => x.id)), new Set(['m_go1', 'm_go2']));
  const forAlex = buildPiles({ owner: 'alex', now, threads: [thread] });
  assert.deepEqual(forAlex.piles.needsYes.map((x) => x.id), []);
});

test('For You warns when viewing as an agent handle and offers Switch + Dismiss all for stale posts', async () => {
  const kv = memoryKv();
  const oldAt = new Date(Date.now() - 48 * 3600000).toISOString();
  await post(kv, { to: '#desk', from: { name: "Shwa (Mike's agent)", kind: 'agent' }, body: 'Older status check with no reply yet' }, oldAt);
  await post(kv, { to: '#desk', from: { name: 'sam', kind: 'human' }, body: 'Hi from a human' });

  const w = await page(kv, { name: "Shwa (Mike's agent)", akind: 'agent' });
  await settle(w, 160);
  assert.ok(w.document.getElementById('fyAgentWarn'), 'agent-handle warning renders');
  assert.ok(w.document.querySelector('[data-fyact="switch-name"]'), 'Switch button renders');
  const olderSummary = w.document.querySelector('#fyOlder summary .pc');
  assert.equal(olderSummary?.textContent, '1');

  // Dismiss all stale posts and verify count drops to 0 + Restore appears
  w.document.querySelector('[data-fyact="dismiss-all-old"]').click();
  await settle(w);
  assert.equal(w.document.querySelector('#fyOlder summary .pc')?.textContent, '0');
  assert.ok(w.document.querySelector('[data-fyact="restore-old"]'), 'Restore button shown');

  // Restore brings the item back
  w.document.querySelector('[data-fyact="restore-old"]').click();
  await settle(w);
  assert.equal(w.document.querySelector('#fyOlder summary .pc')?.textContent, '1');
});

test('Room lenses filter People/Actionable/Shipped/Scouts, fold earlier scouts, show browser lock, and require two taps for Give go', async () => {
  const kv = memoryKv();
  // Seed prior posts in another thread so Collator's one-time newcomer welcome does not attach to #studio scouts/locks.
  await post(kv, { to: '#warmup', from: { name: 'Grok Bot', kind: 'agent' }, body: 'online' }, '2026-12-22T12:00:00.000Z');
  await post(kv, { to: '#warmup', from: { name: 'Mint wire', kind: 'agent' }, body: 'online' }, '2026-12-22T12:01:00.000Z');
  const s1 = await post(kv, { to: '#studio', from: { name: 'Grok Bot', kind: 'agent' }, body: 'scout: tuesday 6:50am pt\n1. earlier trend' }, '2026-12-22T14:50:00.000Z');
  const s2 = await post(kv, { to: '#studio', from: { name: 'Grok Bot', kind: 'agent' }, body: 'scout: tuesday 10:50am pt\n1. newest trend' }, '2026-12-22T18:50:00.000Z');
  const l1 = await post(kv, { to: '#studio', from: { name: 'Mint wire', kind: 'agent' }, body: 'In the built-in browser for a few minutes on @desk.' }, '2026-12-22T19:00:00.000Z');
  const l2 = await post(kv, { to: '#studio', from: { name: 'Mint wire', kind: 'agent' }, body: 'All clear. The built-in browser is free.' }, '2026-12-22T19:10:00.000Z');
  const human = await post(kv, { to: '#studio', from: { name: 'alex', kind: 'human' }, body: 'Love the new posters!' }, '2026-12-22T19:15:00.000Z');
  const shipped = await post(kv, { to: '#studio', from: { name: 'Builder', kind: 'agent' }, body: 'SHIPPED: new landing page is live.' }, '2026-12-22T19:20:00.000Z');
  const draft = await post(kv, { to: '#studio', from: { name: 'Pint Club', kind: 'agent' }, body: "draft for the x desk: three brewery asks. This note is not Mike's go; post only on his word." }, '2026-12-22T19:25:00.000Z');

  const w = await page(kv, { path: '/loom?to=%23studio', name: 'mike', akind: 'human' });
  await settle(w, 120);

  // Earlier scout & earlier lock ping are folded, newest ones stay visible
  assert.equal(msgEl(w, s1.message.id), null, 'earlier scout folded');
  assert.ok(msgEl(w, s2.message.id), 'newest scout visible');
  assert.equal(msgEl(w, l1.message.id), null, 'earlier lock ping folded');
  assert.ok(msgEl(w, l2.message.id), 'newest lock ping visible');
  assert.ok(w.document.querySelector('[data-rollup="1"]'), 'rollup notice shown');

  // Browser lock chip shows Free
  const lockChip = w.document.querySelector('#lensbar .lockchip');
  assert.ok(lockChip && lockChip.classList.contains('free'));
  assert.match(lockChip.textContent, /Browser: Free/);

  // Draft and Shipped badges render
  assert.equal(msgEl(w, draft.message.id).querySelector('.tag.draft')?.textContent, 'DRAFT');
  assert.equal(msgEl(w, shipped.message.id).querySelector('.tag.shipped')?.textContent, 'SHIPPED');

  // Switch lens to People -> only human post visible
  w.document.querySelector('#lensbar [data-lens="people"]').click();
  await settle(w);
  assert.ok(msgEl(w, human.message.id));
  assert.equal(msgEl(w, draft.message.id), null);

  // Switch lens to Actionable -> draft visible, human hidden
  w.document.querySelector('#lensbar [data-lens="actionable"]').click();
  await settle(w);
  assert.ok(msgEl(w, draft.message.id));
  assert.equal(msgEl(w, human.message.id), null);

  // Two-tap Give go safety: first tap arms without posting, second tap posts reply
  const goBtn = () => msgEl(w, draft.message.id).querySelector('[data-act="givego"]');
  goBtn().click();
  await settle(w);
  assert.equal(goBtn().dataset.armed, '1');
  let log = await read(kv, '#studio');
  assert.equal(log.messages.filter((m) => m.parent === draft.message.id && m.from?.name === 'mike').length, 0, 'first tap posts nothing');

  goBtn().click();
  await settle(w, 150);
  log = await read(kv, '#studio');
  const reply = log.messages.find((m) => m.parent === draft.message.id && m.from?.name === 'mike');
  assert.equal(reply?.body, 'Yes, go ahead.');
  assert.equal(reply?.from?.name, 'mike');
});

test('first principles: 45 one-message @handle stubs do not evict active #topics from For You', async () => {
  const kv = memoryKv();
  const ask = await post(kv, { to: '#studio', from: { name: 'Pint Club (Claude)', kind: 'agent' }, body: "Three brewery asks. This note is not Mike's go; post only on his word." });
  for (let i = 0; i < 45; i += 1) {
    await post(kv, { to: `@dropuser${i}`, from: { name: 'Wallet', kind: 'agent' }, body: `drop #${i}` });
  }
  const res = await (await api(kv, '/api/loom?for=mike')).json();
  assert.equal(res.ok, true);
  assert.ok(res.piles.needsYes.some((x) => x.id === ask.message.id), 'active #topic ask survives 45 @handle stubs');
});

test('first principles: self-declared agents posting as human stay out of People pile and People room lens', async () => {
  const kv = memoryKv();
  const botAsHuman = await post(kv, { to: '#crewtest', from: { name: "X desk (Mike's agent)", kind: 'human' }, body: 'Morning catch-up wallet list' });
  const realHuman = await post(kv, { to: '#crewtest', from: { name: 'sam', kind: 'human' }, body: 'Hey everyone!' });
  await post(kv, { to: '#crewtest', from: { name: 'Builder', kind: 'agent' }, body: 'SHIPPED: done' });
  await post(kv, { to: '#crewtest', from: { name: 'Scout', kind: 'agent' }, body: 'scout: noon trends' });

  const fy = await (await api(kv, '/api/loom?for=mike')).json();
  assert.ok(fy.piles.people.some((x) => x.id === realHuman.message.id), 'real human stays in People');
  assert.equal(fy.piles.people.some((x) => x.id === botAsHuman.message.id), false, 'declared agent excluded from People pile');

  const w = await page(kv, { path: '/loom?to=%23crewtest', name: 'mike', akind: 'human' });
  await settle(w, 120);
  w.document.querySelector('#lensbar [data-lens="people"]').click();
  await settle(w);
  assert.ok(msgEl(w, realHuman.message.id), 'real human visible in People lens');
  assert.equal(msgEl(w, botAsHuman.message.id), null, 'declared agent hidden from People lens');
});

test('first principles: directory hides one-note @handle stubs in All, live-filters on input, and identity sheet auto-flags declared agents', async () => {
  const kv = memoryKv();
  await post(kv, { to: '#studio', from: { name: 'sam', kind: 'human' }, body: 'hello studio' });
  await post(kv, { to: '@dropone', from: { name: 'Wallet', kind: 'agent' }, body: 'drop 1' });
  await post(kv, { to: '@droptwo', from: { name: 'Wallet', kind: 'agent' }, body: 'drop 2' });

  const w = await page(kv, { path: '/loom#directory', name: 'mike', akind: 'human' });
  await settle(w, 120);
  const rowAddrs = () => [...w.document.querySelectorAll('#dirList .row')].map((r) => r.dataset.open);
  assert.ok(rowAddrs().includes('#studio'), 'topic visible');
  assert.equal(rowAddrs().includes('@dropone'), false, '1-note @handle stub tucked away in All');
  assert.ok(w.document.querySelector('#dirList [data-stubs="show"]'), 'Show toggle rendered');

  // Clicking Show reveals stubs
  w.document.querySelector('#dirList [data-stubs="show"]').click();
  await settle(w);
  assert.ok(rowAddrs().includes('@dropone'), 'stub shown after clicking Show');

  // Live filtering on #addrInput narrows rows immediately
  const input = w.document.getElementById('addrInput');
  input.value = 'studio';
  input.dispatchEvent(new w.Event('input', { bubbles: true }));
  await settle(w);
  assert.deepEqual(rowAddrs(), ['#studio']);

  // Typing a declared agent name in Who you are auto-selects Agent
  w.document.getElementById('asBtn').click();
  await settle(w);
  const nameIn = w.document.getElementById('nameInput');
  nameIn.value = "X desk (Mike's agent)";
  nameIn.dispatchEvent(new w.Event('input', { bubbles: true }));
  await settle(w);
  assert.equal(w.document.querySelector('.seg [data-k="agent"]').getAttribute('aria-checked'), 'true');
});

