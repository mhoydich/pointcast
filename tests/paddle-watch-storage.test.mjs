import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { createServer } from 'vite';

import { decodeBase64Json, encodeBase64Json } from '../src/lib/x402.ts';

const payer = '0x3333333333333333333333333333333333333333';
const query = { watch: 'rpm-jade', since: '2026-11-29' };
const emptyQuery = { ...query, since: '2026-11-30' };

async function migratedDatabase(t) {
  const sql = new DatabaseSync(':memory:');
  t.after(() => sql.close());
  const directory = new URL('../migrations/auth/', import.meta.url);
  const files = (await readdir(directory)).filter(name => name.endsWith('.sql')).sort();
  for (const file of files) sql.exec(await readFile(new URL(file, directory), 'utf8'));

  function prepare(query, args = []) {
    return {
      bind: (...params) => prepare(query, params),
      first: async () => sql.prepare(query).get(...args) ?? null,
      async run() { return this.execute(); },
      execute() {
        const { changes } = sql.prepare(query).run(...args);
        return { success: true, meta: { changes: Number(changes) } };
      },
    };
  }
  const d1 = {
    prepare,
    batch(statements) {
      sql.exec('BEGIN');
      try {
        const results = statements.map(statement => statement.execute());
        sql.exec('COMMIT');
        return results;
      } catch (error) {
        sql.exec('ROLLBACK');
        throw error;
      }
    },
  };
  return { sql, d1 };
}

function mockAuthorization(rail, terms, nonce) {
  const accepted = terms.accepts[0];
  const now = Math.floor(Date.now() / 1000);
  const payload = rail === 'base'
    ? { authorization: {
      from: payer, to: accepted.payTo, value: accepted.amount,
      validAfter: String(now - 5), validBefore: String(now + 30), nonce: '0x' + nonce.toString(16).padStart(64, '0'),
    } }
    : { permit2Authorization: {
      from: payer, permitted: { token: accepted.asset, amount: accepted.amount },
      spender: '0xB6FD384A0626BfeF85f3dBaf5223Dd964684B09E', nonce: String(nonce), deadline: String(now + 30),
      witness: { to: accepted.payTo, validAfter: String(now), extra: '0x' },
    } };
  return encodeBase64Json({
    x402Version: 2, accepted, resource: terms.resource, extensions: terms.extensions,
    payload: { ...payload, signature: '0x' + '11'.repeat(65) },
  });
}

for (const rail of ['etherlink', 'base']) {
  test(`Paddle Watch on ${rail} persists free and paid decisions against the real SQLite schema`, async t => {
    const { sql, d1 } = await migratedDatabase(t);
    const server = await createServer({ configFile: false, appType: 'custom', logLevel: 'error' });
    t.after(() => server.close());
    const { handleEtherlinkOracle, handleBaseOracle } = await server.ssrLoadModule('/functions/_lib/oracle-kit.ts');
    const statusRoute = await server.ssrLoadModule('/functions/api/actions/[id].ts');
    const { PADDLE_ORACLE } = await server.ssrLoadModule('/functions/_lib/oracles/paddles.ts');
    const { privateKey, publicKey } = generateKeyPairSync('ed25519');
    const env = {
      AUTH_DB: d1, X402_MODE: 'test',
      X402_RECEIPT_SK: privateKey.export({ type: 'pkcs8', format: 'der' }).toString('base64'),
      CDP_API_KEY_ID: 'sqlite-watch', CDP_API_KEY_SECRET: 'test-only',
    };
    let settlements = 0;
    const settled = network => ({
      success: true, network, payer, transaction: '0x' + (++settlements).toString(16).padStart(64, '0'),
    });
    t.mock.method(globalThis, 'fetch', async url => {
      assert.equal(rail, 'etherlink');
      assert.equal(String(url), 'https://exp-faci.bubbletez.com/settle');
      return Response.json(settled('eip155:42793'));
    });
    const options = {
      expectedPublicKey: publicKey.export({ type: 'spki', format: 'der' }).subarray(-32).toString('base64'),
      facilitator: {
        getSupported: () => ({ kinds: [{ x402Version: 2, scheme: 'exact', network: 'eip155:8453' }], extensions: ['bazaar'], signers: {} }),
        verify: () => ({ isValid: true, payer }),
        settle: () => settled('eip155:8453'),
      },
      authorizationUsed: async () => true,
    };
    function request(input, signature, { enabled = true, spec = PADDLE_ORACLE } = {}) {
      const runtime = enabled ? { ...env, X402_PADDLE_WATCH_ENABLED: 'true' } : env;
      const headers = signature ? { 'Payment-Signature': signature } : {};
      if (rail === 'base') {
        const req = new Request('https://pointcast.xyz/api/oracle/paddles?' + new URLSearchParams(input), { headers });
        return handleBaseOracle(spec, req, runtime, options);
      }
      const req = new Request('https://pointcast.xyz/api/agent/oracle', { method: 'POST', headers, body: JSON.stringify(input) });
      return handleEtherlinkOracle(spec, req, runtime, options);
    }

    const paused = await request(query, null, { enabled: false });
    assert.equal(paused.status, 503);
    assert.equal((await paused.json()).code, 'watch_sales_paused');
    const empty = await request(emptyQuery, null, { enabled: false });
    assert.equal(empty.status, 200);
    assert.equal((await empty.json()).state, 'no_published_changes');
    assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM paddle_watch_intents').get().n, 0);

    const offer = await request(query);
    assert.equal(offer.status, 402);
    const terms = decodeBase64Json(offer.headers.get('Payment-Required'));
    const emptySignature = mockAuthorization(rail, terms, 1);
    const noChangesAtPurchase = {
      ...PADDLE_ORACLE,
      conditionalOffer: {
        ...PADDLE_ORACLE.conditionalOffer,
        empty: () => ({ paddle: query.watch, since: query.since, matched: 0, state: 'no_published_changes' }),
      },
    };
    const first = await request(query, emptySignature, { spec: noChangesAtPurchase });
    assert.equal(first.status, 200);
    assert.equal((await first.json()).state, 'no_published_changes');
    const afterUpdate = await request(query, emptySignature);
    assert.equal(afterUpdate.status, 200);
    assert.equal((await afterUpdate.json()).transactionSent, false);
    assert.equal((await request(emptyQuery, emptySignature)).status, 409);
    assert.equal(settlements, 0);

    const payment = mockAuthorization(rail, terms, 2);
    const pair = await Promise.all([request(query, payment), request(query, payment)]);
    assert.ok(pair.some(response => response.status === 200));
    assert.ok(pair.every(response => [200, 202].includes(response.status)));
    const paid = await pair.find(response => response.status === 200).json();
    const recovered = await request(query, payment, { enabled: false });
    assert.equal(recovered.status, 200);
    assert.deepEqual((await recovered.json()).result, paid.result);
    assert.equal(settlements, 1);

    const rows = sql.prepare('SELECT * FROM splits').all();
    assert.equal(rows.length, 1);
    assert.match(rows[0].receipt_hash, /^[a-f0-9]{64}$/);
    assert.deepEqual([rows[0].action, rows[0].amount_units, rows[0].house_units, rows[0].network_units], ['oracle', 10000, 5000, 5000]);
    assert.equal(sql.prepare("SELECT COUNT(*) AS n FROM paddle_watch_intents WHERE status='succeeded'").get().n, 2);
    assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM paid_action_intents').get().n, 0);

    const intents = sql.prepare("SELECT id, result_json FROM paddle_watch_intents WHERE status = 'succeeded'").all();
    for (const { id, result_json } of intents) {
      assert.match(id, /^pwi_[0-9a-f]{32}$/);
      const response = await statusRoute.onRequestGet({ env, params: { id } });
      assert.equal(response.status, 200);
      const status = await response.json();
      assert.equal(status.charged, JSON.parse(result_json).state !== 'no_published_changes');
      assert.equal(status.result, undefined);
      assert.equal(status.receipt, undefined);
    }

    // Two workers may serve different register snapshots during a rollout. A credential gets one outcome.
    const racing = mockAuthorization(rail, terms, 4);
    const competing = await Promise.all([
      request(query, racing, { spec: noChangesAtPurchase }), request(query, racing),
    ]);
    const final = await request(query, racing);
    assert.equal(final.status, 200);
    const finalFree = (await final.json()).state === 'no_published_changes';
    for (const response of competing) {
      assert.ok([200, 202].includes(response.status));
      if (response.status === 200) assert.equal((await response.json()).state === 'no_published_changes', finalFree);
    }
    const splitCount = finalFree ? 1 : 2;
    assert.equal(settlements, splitCount);
    assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM splits').get().n, splitCount);

    if (rail === 'base') {
      // A split write failure must roll back the delivery state in the same D1 batch.
      sql.exec("CREATE TRIGGER failed_split BEFORE INSERT ON splits BEGIN SELECT RAISE(ABORT, 'simulated failure'); END;");
      const pendingPayment = mockAuthorization(rail, terms, 3);
      const interrupted = await request(query, pendingPayment);
      assert.equal(interrupted.status, 202);
      assert.equal((await interrupted.json()).reason, 'delivery_ledger_unavailable');
      assert.equal(sql.prepare("SELECT COUNT(*) AS n FROM paddle_watch_intents WHERE status='settling'").get().n, 1);
      const pending = await request(query, pendingPayment);
      assert.equal(pending.status, 202);
      assert.equal((await pending.json()).reason, 'transfer_confirmation_required');
      assert.equal(settlements, splitCount + 1);
      assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM splits').get().n, splitCount);
    }

    // An installation missing the new migration can still serve free reads and must fail closed on signed requests.
    const countBeforeMissingTable = settlements;
    sql.exec('DROP TABLE paddle_watch_intents');
    const storageMissing = await request(query, payment);
    assert.equal(storageMissing.status, 503);
    assert.equal((await storageMissing.json()).code, 'watch_ledger_unavailable');
    const pausedWithoutStorage = await request(query, null, { enabled: false });
    assert.equal(pausedWithoutStorage.status, 503);
    assert.equal((await pausedWithoutStorage.json()).code, 'watch_sales_paused');
    const emptyWithoutStorage = await request(emptyQuery, null, { enabled: false });
    assert.equal(emptyWithoutStorage.status, 200);
    assert.equal((await emptyWithoutStorage.json()).transactionSent, false);
    const missingStatus = await statusRoute.onRequestGet({ env, params: { id: intents[0].id } });
    assert.equal(missingStatus.status, 503);
    assert.equal((await missingStatus.json()).code, 'watch_ledger_unavailable');
    assert.equal(settlements, countBeforeMissingTable);
  });
}
