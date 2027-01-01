import assert from 'node:assert/strict';
import test from 'node:test';
import { checkPauses } from '../scripts/check-contract-pauses.mjs';
import { checkpoint, contractPause } from '../src/lib/contract-pause.mjs';

// No public network traffic. Mix right-combed storage types and flattened values,
// with a second unrelated boolean so that position alone is insufficient.
function fixture({ reason, flipped = false, level = checkpoint.level } = {}) {
  const hash = level === checkpoint.level ? checkpoint.hash : 'B' + 'z'.repeat(50);
  const timestamp = new Date(Date.parse(checkpoint.timestamp) + (level - checkpoint.level) * 6000)
    .toISOString().replace('.000Z', 'Z');
  return async input => {
    const url = new URL(input);
    const path = url.pathname;
    if (path.endsWith('/chain_id')) return reason === 'network' ? 'testnet' : 'NetXdQprcVkpaWU';
    if (path.endsWith('/head/header')) return { level: level + 12 };
    if (path.endsWith('/blocks/' + level + '/hash')) return hash;
    if (path.endsWith('/blocks/' + hash + '/header')) return { level, timestamp };
    if (path === '/v1/blocks/' + level) return { level, timestamp, hash: reason === 'fork' ? 'fork' : hash };
    if (path.endsWith('/transactions')) {
      assert.equal(url.searchParams.get('level.le'), String(level));
      assert.equal(url.searchParams.get('status'), 'applied');
      assert.equal(url.searchParams.get('entrypoint'), 'set_paused');
      const address = url.searchParams.get('target');
      const op = contractPause(address).pauseObservation.operation;
      if (!op && !flipped) return [];
      return [{ hash: flipped ? 'o' + 'a'.repeat(50) : op.split('/').at(-1),
        level: reason === 'future' ? level + 1 : level - 1, status: 'applied',
        parameter: { entrypoint: 'set_paused', value: reason === 'receipt' ? !flipped : flipped } }];
    }
    if (url.hostname === 'api.tzkt.io' && path.endsWith('/storage')) {
      assert.equal(url.searchParams.get('level'), String(level));
      return { paused: reason === 'index' ? !flipped : flipped };
    }
    assert.ok(path.startsWith('/chains/main/blocks/' + hash + '/context/contracts/'));
    if (path.endsWith('/script')) {
      const flag = { prim: 'bool', annots: ['%paused'] };
      const item = { prim: 'pair', args: [{ prim: 'nat' }, flag] };
      const type = { prim: 'pair', args: [reason === 'schema' ? flag : { prim: 'bool' }, item] };
      return { code: [{ prim: 'storage', args: [type] }] };
    }
    if (path.endsWith('/storage')) return { prim: 'Pair', args: [
      { prim: 'True' }, { int: '42' }, { prim: flipped ? 'True' : 'False' }
    ] };
    assert.fail('Unexpected public read ' + input);
  };
}

test('replays all documented switches and does not invent a receipt for an untouched flag', async () => {
  const report = await checkPauses({ read: fixture() });
  assert.equal(report.hash, checkpoint.hash);
  assert.equal(report.level, checkpoint.level);
  assert.equal(new Set(report.results.map(row => row.address)).size, 5);
  assert.ok(report.results.every(row => !row.paused && !row.changed));
  assert.equal(report.results.filter(row => row.operation === null).length, 1);
});

test('compares a later block without rewriting the saved observations', async () => {
  const level = checkpoint.level + 60;
  const report = await checkPauses({ recent: true, read: fixture({ flipped: true, level }) });
  assert.equal(report.level, level);
  assert.ok(report.results.every(row => row.paused && row.changed && !contractPause(row.address).paused));
});

test('rejects mismatched public sources, malformed flags and receipts after the block', async () => {
  for (const [reason, error] of [
    ['network', /mainnet/], ['fork', /disagree on the block/], ['index', /storage disagrees/],
    ['schema', /storage schema/], ['receipt', /operation disagrees/], ['future', /operation disagrees/],
  ]) await assert.rejects(checkPauses({ read: fixture({ reason }) }), error);
});
