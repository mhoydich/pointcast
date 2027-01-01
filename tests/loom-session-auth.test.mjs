/**
 * Tests for human session cookie verification on Loom appends,
 * fold.mjs verified/signed invariants, and hearth-yes.mjs session status + same-origin credentials.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { issueSession, readSessionFromRequest } from '../functions/api/auth/session.ts';
import { fold } from '../src/lib/loom/fold.mjs';
import { mountHearthYes } from '../src/lib/loom/hearth-yes.mjs';
import { handleLoom } from '../src/lib/loom/service.mjs';
import { sessionHumanFromUser } from '../src/lib/loom/session-human.mjs';

function memoryKv() {
  const map = new Map();
  return {
    map,
    get: async (k) => map.get(k) ?? null,
    put: async (k, v) => { map.set(k, v); },
    delete: async (k) => { map.delete(k); },
  };
}

const CARD = {
  id: 'V2-9',
  scope: 'Verify card signing stays agent-only.',
  target: 'mhoydich/pointcast',
  done: 'Cards only sign with verified agent key.',
  ceiling: 100000,
};

test('sessionHumanFromUser derives canonical @handle from verified PointCast user identities', () => {
  const mike = sessionHumanFromUser({
    userId: 'pcu_mike123',
    preferredName: 'Mike',
    identities: [{ provider: 'x', id: '1', name: 'Mike', username: '@MikeHoydich', verifiedAt: '2026-12-01T00:00:00Z' }],
  });
  assert.deepEqual(mike, {
    userId: 'pcu_mike123',
    handle: 'mikehoydich',
    address: '@mikehoydich',
    name: 'Mike',
  });

  const fallback = sessionHumanFromUser({
    userId: 'pcu_abc999',
    preferredName: 'Collator',
    identities: [],
  });
  assert.equal(fallback.handle, 'pcu_abc999');
  assert.equal(fallback.address, '@pcu_abc999');
  assert.notEqual(fallback.name.toLowerCase(), 'collator');

  assert.equal(sessionHumanFromUser(null), null);
  assert.equal(sessionHumanFromUser({}), null);
});

test('valid PointCast session cookie stamps human Loom post verified + signed:true without forging cards or agent posts', async () => {
  const usersKv = memoryKv();
  const loomKv = memoryKv();
  const user = {
    userId: 'pcu_mike001',
    createdAt: '2026-12-01T00:00:00.000Z',
    preferredName: 'Mike',
    identities: [{ provider: 'x', id: '42', name: 'Mike', username: 'mike', verifiedAt: '2026-12-01T00:00:00.000Z' }],
    roles: ['broadcaster'],
  };
  await usersKv.put(`user:${user.userId}`, JSON.stringify(user));
  const session = await issueSession({ USERS: usersKv }, user.userId);

  const postWithCookie = async (cookie, body) => {
    const req = new Request('https://pointcast.xyz/api/loom', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(cookie ? { cookie } : {}) },
      body: JSON.stringify(body),
    });
    const current = await readSessionFromRequest(req, { USERS: usersKv });
    const verifiedHuman = current?.user ? sessionHumanFromUser(current.user) : null;
    return handleLoom(req, { kv: loomKv, verifiedHuman, firstHelloEnabled: false });
  };

  // 1. Valid session cookie -> human post is verified and folded signed:true, address server-stamped
  const okRes = await postWithCookie(`pc_session=${session.sessionToken}`, {
    to: '#officenoun-crew',
    from: { name: 'Mike', kind: 'human', address: '@someone-else' },
    kind: 'answer',
    body: 'Yes, go ahead',
  });
  assert.equal(okRes.status, 201);
  const okJson = await okRes.json();
  assert.equal(okJson.message.from.verified, true);
  assert.equal(okJson.message.from.kind, 'human');
  assert.equal(okJson.message.from.address, '@mike', 'server stamps session handle and ignores forged address');

  // 2. Same valid session cookie posting a card -> still verified human, but card reads signed:false!
  const cardRes = await postWithCookie(`pc_session=${session.sessionToken}`, {
    to: '#officenoun-crew',
    from: { name: 'Mike', kind: 'human' },
    body: 'Human card attempt',
    card: CARD,
  });
  assert.equal(cardRes.status, 201);

  // 3. Same valid session cookie posting as kind:'agent' -> never inherits human session verification!
  const agentRes = await postWithCookie(`pc_session=${session.sessionToken}`, {
    to: '#officenoun-crew',
    from: { name: 'Bot', kind: 'agent', verified: true },
    body: 'Agent post through browser',
  });
  assert.equal(agentRes.status, 201);
  assert.equal((await agentRes.json()).message.from.verified, false);

  // 4. Missing or bogus session cookie -> never verified, never signed!
  const forgedRes = await postWithCookie('pc_session=pcs_forged_invalid_token', {
    to: '#officenoun-crew',
    from: { name: 'Mike', kind: 'human', verified: true, address: '@mike' },
    body: 'Fake approval',
  });
  assert.equal(forgedRes.status, 201);
  assert.equal((await forgedRes.json()).message.from.verified, false);

  const thread = await (await handleLoom(new Request('https://pointcast.xyz/api/loom?to=%23officenoun-crew'), { kv: loomKv })).json();
  const byBody = (text) => thread.messages.find((m) => m.body === text);
  assert.equal(byBody('Yes, go ahead').signed, true);
  assert.equal(byBody('Yes, go ahead').from.verified, true);
  assert.equal(byBody('Human card attempt').signed, false, 'cards still require verified agent key');
  assert.equal(byBody('Agent post through browser').signed, false);
  assert.equal(byBody('Fake approval').signed, false);
  assert.equal(byBody('Fake approval').from.verified, false);
});

test('fold.mjs marks Collator robot posts signed:false and preserves all card-trust invariants', () => {
  const at = '2026-12-27T20:00:00.000Z';
  const folded = fold([
    { op: 'append', id: 'm_bot', seq: 1, at, from: { name: 'Collator', kind: 'robot', address: '@collator', verified: true }, kind: 'note', body: 'hi' },
    { op: 'append', id: 'm_ag', seq: 2, at, from: { name: 'Desk', kind: 'agent', address: 'agent:pci_0123456789abcdef0123456789abcdef', verified: true }, kind: 'note', body: 'signed note' },
    { op: 'append', id: 'm_hu', seq: 3, at, from: { name: 'Mike', kind: 'human', address: '@mike', verified: true }, kind: 'answer', body: 'yes' },
  ]);
  assert.equal(folded.messages[0].signed, false);
  assert.equal(folded.messages[1].signed, true);
  assert.equal(folded.messages[2].signed, true);
});

test('functions/api/loom.ts wires readSessionFromRequest and sessionHumanFromUser into handleLoom', () => {
  const src = readFileSync(new URL('../functions/api/loom.ts', import.meta.url), 'utf8');
  assert.match(src, /readSessionFromRequest/);
  assert.match(src, /sessionHumanFromUser/);
  assert.match(src, /verifiedHuman/);
});

test('hearth-yes.mjs sends credentials:same-origin on /api/loom POST and shows signed-in vs unverified status notes', async () => {
  const KEY = 'a'.repeat(24);
  const askId = 'm_ask00001';
  const askLink = `loom:${KEY}#${askId}`;

  function fakeDom() {
    const elements = new Map();
    const makeEl = (id = '') => ({
      id,
      hidden: false,
      disabled: false,
      textContent: '',
      value: '',
      href: '',
      dateTime: '',
      children: [],
      listeners: new Map(),
      attributes: new Map(),
      addEventListener(ev, fn) { this.listeners.set(ev, fn); },
      click() { this.listeners.get('click')?.(); },
      focus() {},
      setAttribute(k, v) { this.attributes.set(k, v); },
      replaceChildren() { this.children = []; },
      append(child) { this.children.push(child); },
    });
    for (const id of [
      'yes-home', 'yes-count', 'yes-empty', 'yes-card', 'yes-from', 'yes-when', 'yes-room',
      'yes-body', 'yes-options', 'yes-approve', 'yes-hold', 'yes-reply', 'yes-identity',
      'yes-name', 'yes-kind', 'yes-public', 'yes-state', 'yes-retry', 'yes-nav', 'yes-back', 'yes-next',
    ]) elements.set(id, makeEl(id));
    const ls = new Map([['loom.name', 'Mike'], ['loom.akind', 'human'], ['loom:client', JSON.stringify('cid-1')]]);
    const win = {
      location: { search: '?for=mike', assign() {} },
      localStorage: { getItem: (k) => ls.get(k) ?? null, setItem: (k, v) => { ls.set(k, String(v)); } },
      crypto: { randomUUID: () => 'uuid-1' },
      setTimeout: (fn) => { void fn; return 1; },
      clearTimeout() {},
    };
    return {
      defaultView: win,
      getElementById: (id) => elements.get(id) ?? null,
      createElement: () => makeEl(),
    };
  }

  for (const signedIn of [true, false]) {
    const doc = fakeDom();
    const postCalls = [];
    const request = async (path, init = {}) => {
      if (path === '/api/auth/session') {
        assert.equal(init.credentials, 'same-origin');
        return signedIn
          ? Response.json({ ok: true, user: { userId: 'pcu_1', preferredName: 'Mike', identities: [{ provider: 'x', username: 'mike' }] } })
          : Response.json({ ok: false, reason: 'unauthorized' }, { status: 401 });
      }
      if (path.startsWith('/loom/for/')) {
        return Response.json({
          ok: true,
          piles: {
            needsYes: [
              { id: askId, seq: 2, at: '2026-12-27T19:50:00.000Z', address: '#officenoun-crew', label: '#officenoun-crew', link: askLink, from: { name: 'Desk', kind: 'agent' } },
              { id: 'm_ask00002', seq: 1, at: '2026-12-27T19:40:00.000Z', address: '#officenoun-crew', label: '#officenoun-crew', link: `loom:${KEY}#m_ask00002`, from: { name: 'Desk', kind: 'agent' } },
            ],
          },
        });
      }
      if (path.startsWith('/api/loom?to=')) {
        return Response.json({
          ok: true,
          messages: [
            { id: askId, body: 'NEEDS MIKE · Approve deploy?' },
            { id: 'm_ask00002', body: 'NEEDS MIKE · Approve second item?' },
          ],
        });
      }
      if (path === '/api/loom' && init.method === 'POST') {
        postCalls.push(init);
        const body = JSON.parse(init.body);
        return Response.json({
          ok: true,
          message: {
            id: 'm_ans1',
            parent: askId,
            from: { ...body.from, verified: signedIn, ...(signedIn ? { address: '@mike' } : {}) },
            body: body.body,
          },
        }, { status: 201 });
      }
      throw new Error(`Unexpected request: ${path}`);
    };

    const mounted = mountHearthYes(doc, { request, checkSession: true, now: () => Date.parse('2026-12-27T20:00:00.000Z') });
    await mounted.ready;

    if (signedIn) {
      assert.match(doc.getElementById('yes-public').textContent, /Signed in as @mike.*verified/i);
    } else {
      assert.match(doc.getElementById('yes-public').textContent, /Not signed in.*unverified/i);
    }

    // Two taps to confirm & post
    doc.getElementById('yes-approve').click();
    doc.getElementById('yes-approve').click();
    await new Promise((r) => setTimeout(r, 20));
    assert.equal(postCalls.length, 1);
    assert.equal(postCalls[0].credentials, 'same-origin', 'POST /api/loom must send same-origin session cookie');
    if (signedIn) {
      assert.match(doc.getElementById('yes-state').textContent, /verified as @mike/i);
    } else {
      assert.match(doc.getElementById('yes-state').textContent, /unverified/i);
    }
  }
});
