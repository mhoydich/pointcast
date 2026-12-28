import assert from 'node:assert/strict';
import test from 'node:test';
import { onRequest } from '../functions/api/me/mh.ts';
import { MH } from '../public/sparrow-stations/pins.js';

const origin = 'https://pointcast.xyz';
function setup() {
  const records = new Map();
  for (const userId of ['ann', 'lee']) {
    records.set('user:' + userId, JSON.stringify({ userId, identities: [] }));
    records.set('session:' + userId, JSON.stringify({ userId, sessionToken: userId,
      expiresAt: new Date(Date.now() + 90000).toISOString() }));
  }
  const env = { USERS: {
    get: async key => records.get(key) ?? null,
    put: async (key, value) => records.set(key, value),
    delete: async key => records.delete(key),
  } };
  const run = async (who, method = 'GET', scope = '', more = {}, body) => {
    const request = new Request(origin + '/api/me/mh', { method, body, headers: {
      Origin: origin, 'X-PointCast-Account': scope, Cookie: 'pc_session=' + who, ...more,
    } });
    const result = await onRequest({ request, env });
    assert.equal(result.headers.get('cache-control'), 'private, no-store');
    return { status: result.status, ...await result.json() };
  };
  return { env, run, records };
}

test('account choice belongs to the signed-in listener and is independent of device files', async () => {
  const { run, records } = setup();
  const { scope, following } = await run('ann');
  assert.equal(following, false);
  assert.match(scope, /^[a-f0-9]{64}$/);
  assert.equal((await run('ann', 'PUT', scope)).following, true);
  assert.equal((await run('ann')).following, true);
  assert.equal((await run('lee')).following, false);
  assert.deepEqual([...records.values()].slice(4), [MH.genesis]);
  assert.equal((await run('lee', 'DELETE', scope)).status, 409);
  assert.equal((await run('ann')).following, true);
  assert.equal((await run('ann', 'DELETE', scope)).following, false);
  assert.equal((await run('ann')).following, false);
  assert.equal(records.size, 4);
});

test('a cookie alone cannot trigger a change and cross-origin requests cannot choose a user', async () => {
  const { run, records } = setup();
  const { scope } = await run('ann');
  assert.equal((await run('none')).signedIn, false);
  for (const method of ['PUT', 'DELETE']) {
    assert.equal((await run('none', method, scope)).status, 401);
    assert.equal((await run('ann', method)).status, 409);
    assert.equal((await run('ann', method, scope, { Origin: 'https://another.example' })).status, 403);
    assert.equal((await run('ann', method, scope, { 'Sec-Fetch-Site': 'same-site' })).status, 403);
    assert.equal((await run('ann', method, scope, {}, '{"subscriber": "lee"}')).status, 400);
  }
  assert.equal((await run('ann', 'POST', scope)).status, 405);
  assert.equal(records.size, 4);
});

test('no false success when the subscription service cannot store a choice', async () => {
  const { env, run } = setup();
  const { scope } = await run('ann');
  env.USERS.put = async () => { throw Error('unavailable'); };
  assert.equal((await run('ann', 'PUT', scope)).status, 503);
  assert.equal((await run('ann')).following, false);
  delete env.USERS;
  assert.equal((await run('ann')).status, 503);
});
