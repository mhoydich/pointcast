/**
 * /carry, with a pretend network and a pretend wallet. Nothing here reaches the internet, opens a
 * real wallet or sends anything. Every address is made up: a repeated byte with a valid checksum.
 */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { TezosToolkit, createTransferOperation } from '@taquito/taquito';
import { b58Encode, PrefixV2 } from '@taquito/utils';
import * as carry from '../src/lib/carry.ts';
import { mountCarry } from '../src/scripts/carry.ts';
import { isNoindexPath } from '../src/lib/seo-rules.mjs';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

const KINDS = { tz1: 'Ed25519PublicKeyHash', tz2: 'Secp256k1PublicKeyHash', tz3: 'P256PublicKeyHash', tz4: 'BLS12_381PublicKeyHash', KT1: 'ContractHash', sr1: 'SmartRollupHash' };
/** A made-up address of the right shape: person(3) is always the same nobody. */
const person = (n, kind = 'tz1') => {
  const bytes = new Uint8Array(20).fill(9);
  bytes[18] = n >> 8;
  bytes[19] = n & 255;
  return b58Encode(bytes, PrefixV2[KINDS[kind]]);
};
const OWNER = person(1000, 'tz2');
const [ANN, BEA, CAL] = [person(1), person(2, 'tz2'), person(3, 'tz4')];
const crowd = (count, from = 1) => Array.from({ length: count }, (_, i) => person(from + i));
const typo = (address) => address.slice(0, 20) + (address[20] === 'a' ? 'b' : 'a') + address.slice(21);
const HASH = `oo${'1'.repeat(49)}`;

let nextSeq = 1;
const post = (body, over = {}) => ({
  id: `m_${String(nextSeq).padStart(8, '0')}`, seq: nextSeq++, kind: 'note', via: null, hidden: false, body,
  from: { name: carry.LIST_AUTHOR, kind: 'agent', verified: false }, ...over,
});
const listPost = (lines, over) => post(['EL SEGUNDO LIST', ...lines].join('\n'), over);
const noNames = async () => new Map();
const peopleFrom = async (lines) => carry.checkList(carry.readList([listPost(lines)]), noNames);

// ── amounts ──────────────────────────────────────────────────────────────────

test('100 tokens is 10,000,000 units at five decimals, with no rounding on the way', () => {
  assert.equal(carry.TOKENS_EACH, 100);
  assert.equal(carry.TOKEN_DECIMALS, 5);
  assert.equal(carry.UNITS_EACH, 10_000_000n);
  assert.equal(carry.toUnits(0), 0n);
  assert.equal(carry.toUnits(Number.MAX_SAFE_INTEGER), 900719925474099100000n);
  for (const bad of [0.5, -1, NaN, Infinity]) assert.throws(() => carry.toUnits(bad), RangeError);
  assert.equal(carry.fromUnits(1_590_000_000_000n), '15,900,000');
  assert.equal(carry.fromUnits(1_250_000n), '12.5');
  assert.equal(carry.fromUnits(1n), '0.00001');
  assert.equal(carry.fromUnits(0n), '0');
});

test('the fee is rounded up, never down', () => {
  assert.equal(carry.feeWords(605), 'less than 0.01 tez');
  assert.equal(carry.feeWords(58_397), 'about 0.06 tez');
  assert.equal(carry.feeWords(1_770_065), 'about 1.78 tez');
});

// ── addresses ────────────────────────────────────────────────────────────────

test('every kind of address passes, and one wrong letter anywhere fails', () => {
  for (const kind of ['tz1', 'tz2', 'tz3', 'tz4', 'KT1']) {
    const good = person(7, kind);
    assert.equal(good.slice(0, 3), kind);
    assert.equal(carry.isAddress(good), true, kind);
    for (let i = 0; i < good.length; i += 1) {
      const wrong = good.slice(0, i) + (good[i] === 'x' ? 'y' : 'x') + good.slice(i + 1);
      assert.equal(carry.isAddress(wrong), false, `${kind}, letter ${i + 1}`);
    }
  }
});

test('things that look close are still turned away', () => {
  for (const wrong of ['', 'tz1', ANN.slice(0, -1), `${ANN}1`, ` ${ANN}`, `${ANN}\n`, ANN.toLowerCase(), person(1, 'sr1'), `${person(1, 'KT1')}%transfer`, `0x${'a'.repeat(40)}`, 'So11111111111111111111111111111111111111112']) {
    assert.equal(carry.isAddress(wrong), false, JSON.stringify(wrong));
  }
});

// ── reading the list ─────────────────────────────────────────────────────────

test('reads one address per line, with or without a name, oldest post first', () => {
  const later = listPost([`cal | ${CAL}`]);
  const early = listPost([ANN, `bea | ${BEA}`], { seq: 0 });
  const lines = carry.readList([later, early]);
  assert.deepEqual(lines.map(({ name, written }) => [name, written]), [['', ANN], ['bea', BEA], ['cal', CAL]]);
  assert.deepEqual(lines.map((line) => line.post), [early.id, early.id, later.id]);
});

test('only list posts by the X desk count, and never the shortened copies the board makes', () => {
  const messages = [
    listPost([ANN], { from: { name: 'Somebody else' } }),
    listPost([ANN], { from: { name: 'X desk (Mike’s agent)' } }), // a curly apostrophe is a different name
    listPost([ANN], { hidden: true }),
    listPost([ANN], { via: { address: '#another-room' } }),
    post(`no header here\n${ANN}`),
    post(`we will post an EL SEGUNDO LIST soon\n${ANN}`),
    post('EL SEGUNDO LIST'),
    { id: 'm_broken' }, null, 'words',
  ];
  assert.deepEqual(carry.readList(messages), []);
  for (const nothing of [undefined, null, {}, 'words']) assert.deepEqual(carry.readList(nothing), []);
});

test('words around the list are left alone, but a line inside it is never lost quietly', () => {
  const body = `morning. three today.\r\n\r\nEL SEGUNDO LIST:\r\n\r\n  ann  |  ${ANN}  \r\nnot an address\r\n\r\n${BEA}\r\ncal | oops\r\n\r\nX desk (Mike's agent), claude`;
  assert.deepEqual(
    carry.readList([post(body)]).map(({ name, written }) => [name, written]),
    [['ann', ANN], ['', 'not an address'], ['', BEA], ['cal', 'oops']],
  );
});

test('a name can’t hide anything: invisible and backwards letters go, and only the last bar counts', () => {
  const [line] = carry.readList([listPost([`a\u202eb\u200bc | ${BEA} | ${ANN}`])]);
  assert.equal(line.written, ANN);
  assert.equal(line.name, `a b c | ${BEA}`.slice(0, 40));
  assert.doesNotMatch(line.name, /[\u200b-\u202e]/);
});

test('somebody copying the desk’s name and format with bad addresses gets nobody onto the list', async () => {
  const bad = [typo(ANN), ANN.slice(0, 30), `${ANN.slice(0, 12)}…`, person(1, 'sr1'), `0x${'b'.repeat(40)}`, `${person(1, 'KT1')}%transfer`, `<img src=x onerror=alert(1)>`, `a | `, `${ANN} ${BEA}`];
  const people = await peopleFrom(bad);
  assert.equal(people.length, bad.length, 'every bad line is still shown');
  assert.ok(people.every((one) => one.address === '' && one.problem));
  assert.deepEqual(carry.sortOut(people).ready, []);
  assert.equal(carry.sortOut(people).cannot.length, bad.length);
  assert.match(people[0].problem, /mistake in this address/);
  assert.match(people[4].problem, /ethereum/);
  assert.match(people[7].problem, /no address on this line/);
});

// ── .tez names ───────────────────────────────────────────────────────────────

test('.tez names become addresses, and what the name service says is checked too', async () => {
  const lines = carry.readList([listPost(['Ann.TEZ', 'bea | pay.bea.tez', 'nobody.tez', 'junk.tez', 'раypal.tez', ANN])]);
  let asked;
  const people = await carry.checkList(lines, async (names) => {
    asked = names;
    return new Map([['ann.tez', ANN], ['pay.bea.tez', BEA], ['junk.tez', typo(CAL)]]);
  });
  assert.deepEqual(asked, ['ann.tez', 'pay.bea.tez', 'nobody.tez', 'junk.tez']); // the lookalike with cyrillic letters is never asked about
  assert.deepEqual(people.map((one) => one.address), [ANN, BEA, '', '', '', ANN]);
  assert.equal(people[0].tezName, 'ann.tez');
  assert.match(people[2].problem, /doesn’t point at an address/);
  assert.match(people[3].problem, /doesn’t point at an address/);
  assert.match(people[4].problem, /can’t look up/);
});

test('when names can’t be looked up, only the names are stuck', async () => {
  const people = await carry.checkList(carry.readList([listPost(['ann.tez', BEA])]), async () => { throw new Error('down'); });
  assert.match(people[0].problem, /couldn’t look this name up/);
  assert.equal(people[1].address, BEA);
});

test('names are asked for fifty at a time, unexpired ones only', async () => {
  const names = Array.from({ length: 51 }, (_, i) => `n${i}.tez`);
  const calls = [];
  const found = await carry.lookUpNames(names, async (url, init) => {
    const { query, variables } = JSON.parse(init.body);
    calls.push([url, init.method, query, variables.names.length]);
    return Response.json({ data: { domains: { items: variables.names.map((name) => ({ name, address: name === 'n0.tez' ? null : ANN })) } } });
  });
  assert.deepEqual(calls.map((call) => call[3]), [50, 1]);
  assert.match(calls[0][2], /first: 50/);
  assert.match(calls[0][2], /validity: VALID/);
  assert.equal(found.size, 50, 'a name that points nowhere is left out');
  await assert.rejects(carry.lookUpNames(['a.tez'], async () => Response.json({ errors: [{ message: 'no' }] })));
  await assert.rejects(carry.lookUpNames(['a.tez'], async () => new Response('', { status: 502 })));
});

// ── who is left ──────────────────────────────────────────────────────────────

test('repeats, people already paid, the owner and the token’s own contract all come off', async () => {
  const lines = carry.readList([listPost([ANN, `again | ${ANN}`, 'ann.tez', BEA, CAL, OWNER, carry.TOKEN_CONTRACT])]);
  const people = await carry.checkList(lines, async () => new Map([['ann.tez', ANN]]));
  const { ready, already, twice, cannot } = carry.sortOut(people, { owner: OWNER, paid: new Set([BEA]) });
  assert.deepEqual(ready.map((one) => one.address), [ANN, CAL]);
  assert.deepEqual(already.map((one) => one.address), [BEA]);
  assert.deepEqual(twice.map((one) => one.written), [ANN, 'ann.tez']);
  assert.deepEqual(cannot.map((one) => one.problem), ['this is the wallet you’re sending from', 'this is the token’s own contract. anything sent here is stuck']);
});

// ── the public record ────────────────────────────────────────────────────────

const HEAD = 5000;
/** A pretend board, node, TzKT and Tezos Domains. Change its fields as a test goes along. */
function pretendNet(over = {}) {
  const net = {
    messages: [], paid: [], names: {}, balance: '1590000000000', level: HEAD, waiting: [], down: [], asked: [],
    fetch: async (input, init) => {
      const url = String(input);
      net.asked.push(url);
      if (net.down.some((part) => url.includes(part))) throw new TypeError('Failed to fetch');
      if (url === '/api/loom?to=%23mint-queue') return Response.json({ ok: true, messages: net.messages });
      if (url.endsWith('/chains/main/mempool/pending_operations?validation_pass=3')) {
        const operation = (source) => ({ hash: HASH, contents: [{ kind: 'transaction', source, destination: carry.TOKEN_CONTRACT }] });
        // A refused operation is over. It stays on the node's list for a while, and stops nobody.
        return Response.json({ validated: [operation(person(77)), ...net.waiting.map(operation)], refused: [operation(OWNER)], outdated: [operation(OWNER)], branch_refused: [], branch_delayed: [], unprocessed: [] });
      }
      if (url.endsWith('/chains/main/blocks/head/header')) return Response.json({ level: HEAD });
      const headers = { 'tzkt-level': String(net.level) };
      if (url.includes('/v1/tokens/balances?')) return Response.json(net.balance === null ? [] : [net.balance], { headers });
      if (url.includes('/v1/tokens/transfers?')) {
        const ask = new URL(url).searchParams;
        const after = Number(ask.get('offset.cr') ?? 0);
        const rows = net.paid.map((row, i) => ({ id: i + 1, to: { address: row }, amount: '10000000' }));
        return Response.json(rows.filter((row) => row.id > after).slice(0, Number(ask.get('limit'))), { headers });
      }
      if (url === 'https://api.tezos.domains/graphql') {
        const { names } = JSON.parse(init.body).variables;
        return Response.json({ data: { domains: { items: names.filter((name) => net.names[name]).map((name) => ({ name, address: net.names[name] })) } } });
      }
      throw new Error(`nobody expected ${url}`);
    },
    ...over,
  };
  return net;
}

test('reads the balance and everybody already paid, for this token and this wallet only', async () => {
  const net = pretendNet({ paid: crowd(2500) });
  const facts = await carry.readWallet(OWNER, net.fetch);
  assert.equal(facts.balance, 1_590_000_000_000n);
  assert.equal(facts.paid.size, 2500, 'all three pages');
  const tzkt = net.asked.filter((url) => url.startsWith('https://api.tzkt.io/'));
  assert.equal(tzkt.length, 4);
  for (const url of tzkt) {
    const ask = new URL(url).searchParams;
    assert.equal(ask.get('token.contract'), carry.TOKEN_CONTRACT);
    assert.equal(ask.get('token.tokenId'), '0', 'the same contract holds artworks under other ids');
    assert.equal(ask.get('from') ?? ask.get('account'), OWNER);
  }
  assert.equal((await carry.readWallet(OWNER, pretendNet({ balance: null }).fetch)).balance, 0n);
});

const atOnce = async () => {};
test('no answer, a late answer or a strange answer from TzKT all mean: don’t know', async () => {
  const answers = (body, init) => async (url) => (String(url).includes('tzkt.io/v1') ? new Response(body, init) : Response.json({ level: HEAD }));
  const fresh = { headers: { 'tzkt-level': String(HEAD) } };
  const look = (fetcher, owner = OWNER) => carry.readWallet(owner, fetcher, atOnce);
  await assert.rejects(look(pretendNet({ down: ['api.tzkt.io'] }).fetch), /fetch/);
  await assert.rejects(look(pretendNet({ down: ['blocks/head'] }).fetch), /fetch/);
  await assert.rejects(look(answers('busy', { status: 503, ...fresh })), /503/);
  await assert.rejects(look(answers('[]')), /behind/, 'no level to check');
  await assert.rejects(look(answers('{}', fresh)), /can’t read/);
  await assert.rejects(look(answers('[{"id":1}]', fresh)), 'a row with no amount');
  await assert.rejects(look(pretendNet().fetch, 'tz1nobody'), /not a wallet address/);
  await assert.rejects(look(pretendNet({ level: HEAD - 1 }).fetch), /behind/);
});

test('waits for TzKT to have the newest block before believing it', async () => {
  const net = pretendNet({ level: HEAD - 1 });
  let waits = 0;
  const facts = await carry.readWallet(OWNER, net.fetch, async () => {
    waits += 1;
    if (waits === 2) { net.level = HEAD; net.paid = [ANN]; } // the block with the last batch in it arrives
  });
  assert.equal(waits, 2);
  assert.deepEqual([...facts.paid], [ANN]);
});

test('stops while this wallet still has something waiting to get into a block', async () => {
  const net = pretendNet({ waiting: [OWNER] });
  await assert.rejects(carry.readWallet(OWNER, net.fetch, atOnce), (error) => error instanceof carry.CarryStop && /on its way already/.test(error.message));
  await carry.readWallet(ANN, net.fetch, atOnce); // somebody else's is no reason to stop
  await carry.readWallet(OWNER, pretendNet({ waiting: [OWNER], down: ['mempool'] }).fetch, atOnce); // nor is a node that won't say
  assert.deepEqual(net.asked.slice(0, 1).map((url) => url.includes('mempool')), [true], 'the waiting room is looked at first');
});

// ── the one operation ────────────────────────────────────────────────────────

const THREE = [ANN, BEA, CAL];
const batch = (over = {}) => ({ owner: OWNER, recipients: THREE, balance: 1_590_000_000_000n, paid: new Set(), ...over });

test('three people make one transfer entry, from the owner, with three equal lines in it', () => {
  assert.deepEqual(carry.transferParams(OWNER, THREE), [{
    from_: OWNER,
    txs: [
      { to_: ANN, token_id: 0, amount: '10000000' },
      { to_: BEA, token_id: 0, amount: '10000000' },
      { to_: CAL, token_id: 0, amount: '10000000' },
    ],
  }]);
});

test('what the wallet is handed: one call to transfer, zero tez, encoded for this contract’s own type', async () => {
  const parameter = JSON.parse(await read('tests/fixtures/el-segundo-parameter.json')); // read from the chain, 23 December 2026
  const entrypoints = {};
  (function walk(node) {
    if (node.annots?.[0]) entrypoints[node.annots[0].slice(1)] = node;
    if (node.prim === 'or') node.args.forEach(walk);
  }(parameter.args[0]));
  const handed = [];
  const toolkit = new TezosToolkit({
    getContract: async () => ({ script: { code: [parameter, { prim: 'storage', args: [{ prim: 'unit' }] }, { prim: 'code', args: [[]] }], storage: { prim: 'Unit' } } }),
    getEntrypoints: async () => ({ entrypoints }),
  });
  toolkit.setWalletProvider({
    getPKH: async () => OWNER,
    mapTransferParamsToWalletParams: async (params) => {
      const { fee, gas_limit, storage_limit, ...operation } = await createTransferOperation(await params());
      return operation;
    },
    sendOperations: async (operations) => { handed.push(operations); throw { type: 'error', errorType: 'ABORTED_ERROR' }; }, // the owner says no
  });

  const said = await carry.sendBatch(batch(), {
    account: async () => ({ address: OWNER, network: 'mainnet' }),
    contract: (address) => toolkit.wallet.at(address),
  }).catch(carry.readWalletError);

  const line = (to) => ({ prim: 'Pair', args: [{ string: to }, { prim: 'Pair', args: [{ int: '0' }, { int: '10000000' }] }] });
  assert.deepEqual(handed, [[{
    kind: 'transaction',
    amount: '0',
    destination: carry.TOKEN_CONTRACT,
    parameters: { entrypoint: 'transfer', value: [{ prim: 'Pair', args: [{ string: OWNER }, [line(ANN), line(BEA), line(CAL)]] }] },
  }]]);
  assert.deepEqual(said, { sent: 'no', words: 'nothing was sent.' });
});

/** Counts every time anything is asked of it. `answer` is what the owner does. */
function pretendWallet({ address = OWNER, network = 'mainnet', answer = 'yes', status = 'applied', fee = 58_397 } = {}) {
  const wallet = {
    address, network, answer, status, sends: [], connects: 0,
    connect: async () => { wallet.connects += 1; if (wallet.answer === 'no wallet') throw { errorType: 'ABORTED_ERROR' }; },
    account: async () => (wallet.address ? { address: wallet.address, network: wallet.network } : null),
    forget: async () => { wallet.address = ''; },
    fee: async () => { if (fee instanceof Error) throw fee; return fee; },
    contract: async (contract) => ({
      methodsObject: {
        transfer: (params) => ({
          send: async (options) => {
            wallet.sends.push({ contract, params, options });
            if (wallet.answer !== 'yes') throw wallet.answer;
            return { opHash: HASH, confirmation: async () => { if (wallet.status === 'lost') throw new Error('timed out'); }, status: async () => wallet.status };
          },
        }),
        update_operators: () => assert.fail('operators are never touched'),
      },
    }),
  };
  return wallet;
}

test('refuses before the wallet is asked', async () => {
  const refusals = [
    [{ balance: 29_999_999n }, /holds 299.99999 el segundo, and this needs 300/],
    [{ recipients: [] }, /nobody to send to/],
    [{ recipients: crowd(101) }, /101 people. one send carries 100/],
    [{ recipients: [ANN, BEA, ANN] }, /on here twice/],
    [{ recipients: [ANN, OWNER] }, /can’t be used/],
    [{ recipients: [ANN, carry.TOKEN_CONTRACT] }, /can’t be used/],
    [{ recipients: [ANN, typo(BEA)] }, /can’t be used/],
    [{ paid: new Set([BEA]) }, /already got theirs/],
    [{ owner: '' }, /connect your wallet first/],
  ];
  for (const [over, words] of refusals) {
    const wallet = pretendWallet();
    const said = await carry.sendBatch(batch(over), wallet).catch(carry.readWalletError);
    assert.equal(said.sent, 'no');
    assert.match(said.words, words);
    assert.match(said.words, /^nothing was sent\. /);
    assert.deepEqual(wallet.sends, [], String(words));
  }
  assert.equal(carry.whyNotSend(batch({ recipients: crowd(100), balance: 1_000_000_000n })), '', 'exactly a hundred, with exactly enough, is fine');
});

test('refuses when the wallet isn’t the one that was checked', async () => {
  for (const [wallet, words] of [
    [pretendWallet({ address: ANN }), /your wallet changed/],
    [pretendWallet({ address: '' }), /your wallet changed/],
    [pretendWallet({ network: 'ghostnet' }), /test network/],
    [{ ...pretendWallet(), sends: [], account: async () => { throw new Error('gone'); } }, /your wallet changed/],
    [{ ...pretendWallet(), sends: [], contract: async () => { throw new Error('offline'); } }, /couldn’t read the token’s contract/],
    [{ ...pretendWallet(), sends: [], contract: async () => ({ methodsObject: {} }) }, /couldn’t read the token’s contract/],
  ]) {
    const said = await carry.sendBatch(batch(), wallet).catch(carry.readWalletError);
    assert.equal(said.sent, 'no');
    assert.match(said.words, words);
    assert.deepEqual(wallet.sends, []);
  }
});

// ── what comes back ──────────────────────────────────────────────────────────

test('says "nothing was sent" only when that’s certain', () => {
  assert.deepEqual(carry.readWalletError({ type: 'error', errorType: 'ABORTED_ERROR' }), { sent: 'no', words: 'nothing was sent.' }); // how the wallet library really throws it
  assert.deepEqual(carry.readWalletError(new Error('[ABORTED_ERROR]:The action was aborted by the user.')), { sent: 'no', words: 'nothing was sent.' });
  assert.equal(carry.readWalletError({ errorType: 'TRANSACTION_INVALID_ERROR' }).sent, 'no');
  assert.equal(carry.readWalletError(Object.assign(new Error('x'), { name: 'BeaconWalletNotInitialized' })).sent, 'no');
  const lostSignal = new DOMException('The operation was aborted.', 'AbortError'); // a dropped connection is not a "no"
  for (const unclear of [{ errorType: 'BROADCAST_ERROR' }, { errorType: 'UNKNOWN_ERROR' }, { errorType: 'toString' }, lostSignal, new TypeError('Failed to fetch'), undefined, 'words']) {
    const said = carry.readWalletError(unclear);
    assert.equal(said.sent, 'unsure');
    assert.doesNotMatch(said.words, /nothing was sent/);
  }
});

test('an operation can be in a block and still have failed', async () => {
  const operation = (status, confirmation = async () => {}) => ({ opHash: HASH, confirmation, status: async () => status });
  assert.equal(await carry.waitForOne(operation('applied')), 'landed');
  for (const status of ['failed', 'backtracked', 'skipped']) assert.equal(await carry.waitForOne(operation(status)), 'refused');
  assert.equal(await carry.waitForOne(operation('unknown')), 'unsure');
  assert.equal(await carry.waitForOne(operation('applied', async () => { throw new Error('timed out'); })), 'unsure');
  let blocks;
  await carry.waitForOne(operation('applied', async (count) => { blocks = count; }));
  assert.equal(blocks, 1);
});

test('a "no" from the node is worth stopping for, a failed lookup isn’t', () => {
  const node = (message) => Object.assign(new Error(message), { name: 'TezosOperationError' });
  assert.match(carry.chainSaysNo(node('FA2_INSUFFICIENT_BALANCE')), /doesn’t hold enough/);
  assert.match(carry.chainSaysNo(node('TOKEN_PAUSED')), /paused/);
  assert.match(carry.chainSaysNo(node('(temporary) proto.026.contract.cannot_pay_storage_fee')), /enough tez/);
  assert.match(carry.chainSaysNo(node('SOMETHING_NEW')), /SOMETHING_NEW/);
  assert.equal(carry.chainSaysNo(new TypeError('Failed to fetch')), '');
});

// ── the page itself ──────────────────────────────────────────────────────────

const PAGE = await read('src/pages/carry.astro');
/** The page's real markup, with the constants filled in the way Astro would. */
const MARKUP = PAGE.match(/<main data-carry>[\s\S]*<\/main>/)[0]
  .replace(/=\{`([^`]*)`\}/g, '="$1"')
  .replace(/=\{(\w+)\}/g, '="$1"')
  .replace(/\{(\w+)\}/g, (_, name) => String(carry[name]));

async function openPage({ net, wallet = pretendWallet() }) {
  const { window } = new JSDOM(`<!doctype html><body>${MARKUP}</body>`, { url: 'https://pointcast.xyz/carry/' });
  const root = window.document.querySelector('[data-carry]');
  const $ = (name) => root.querySelector(`[data-${name}]`);
  // Every pause is over at once, but still takes a turn, so the order of things stays real.
  await mountCarry(root, { fetcher: net.fetch, wallet: async () => wallet, wait: () => new Promise((done) => { setImmediate(done); }) });
  const settle = async () => { for (let i = 0; i < 40; i += 1) await new Promise((done) => { setImmediate(done); }); };
  const press = async (name) => { $(name).click(); await settle(); };
  const shown = (name) => { for (let node = $(name); node && node !== root; node = node.parentElement) if (node.hidden) return false; return true; };
  const ticks = () => [...root.querySelectorAll('[data-people] input')];
  return { window, root, $, press, settle, shown, ticks, wallet, text: (name) => $(name).textContent.replace(/\s+/g, ' ').trim() };
}

test('the whole way through: read, connect, look, one yes, done', async () => {
  const net = pretendNet({ messages: [listPost([`ann | ${ANN}`, BEA, 'cal | cal.tez', `dee | ${person(4)}`])], names: { 'cal.tez': CAL }, paid: [person(4)] });
  const page = await openPage({ net });
  assert.equal(page.text('list-says'), '4 people.');
  assert.equal(page.shown('send'), false, 'nothing to press until a wallet is connected');
  assert.equal(page.shown('other-wallet'), false);
  for (const address of [ANN, BEA, CAL]) assert.ok(page.text('people').includes(address), 'all 36 letters are on the page');
  assert.match(page.text('people'), /cal\.tez points at/);
  assert.equal(page.wallet.connects, 0, 'the page never opens a wallet by itself');

  await page.press('connect');
  assert.equal(page.shown('other-wallet'), true);
  assert.equal(page.text('owner'), OWNER);
  assert.equal(page.text('contract'), carry.TOKEN_CONTRACT);
  assert.equal(page.text('balance'), '15,900,000 el segundo');
  assert.equal(page.text('count'), '3 people');
  assert.equal(page.text('total'), '300 el segundo');
  assert.equal(page.text('fee'), 'about 0.06 tez');
  assert.match(page.text('taken-off'), /already sent to: 1/);
  assert.equal(page.text('send'), 'send 100 to each of 3 people');
  assert.deepEqual(page.wallet.sends, [], 'connecting sends nothing');

  await page.press('send');
  assert.deepEqual(page.wallet.sends, [{ contract: carry.TOKEN_CONTRACT, params: carry.transferParams(OWNER, [ANN, BEA, CAL]), options: { amount: 0, mutez: true } }]);
  assert.equal(page.text('says'), 'done. 3 people got 100 el segundo each.');
  assert.equal(page.text('receipt'), HASH);
  assert.equal(page.root.querySelector('[data-receipt] a').href, `https://tzkt.io/${HASH}`);
  assert.equal(page.text('why-not'), 'that’s everybody on the list.');
  assert.equal(page.$('send').disabled, true);
  await page.press('send');
  assert.equal(page.wallet.sends.length, 1, 'the same people can’t be sent to twice, even before TzKT catches up');
});

test('saying no in the wallet', async () => {
  const page = await openPage({ net: pretendNet({ messages: [listPost(THREE)] }), wallet: pretendWallet({ answer: { type: 'error', errorType: 'ABORTED_ERROR' } }) });
  await page.press('connect');
  await page.press('send');
  assert.equal(page.text('says'), 'nothing was sent.');
  assert.equal(page.text('receipt'), '');
  assert.equal(page.$('send').disabled, false, 'and it can be tried again');
});

test('saying no to connecting', async () => {
  const page = await openPage({ net: pretendNet({ messages: [listPost(THREE)] }), wallet: pretendWallet({ answer: 'no wallet' }) });
  await page.press('connect');
  assert.equal(page.text('says'), 'not connected. nothing was sent.');
  assert.equal(page.shown('send'), false);
});

test('changing to a different wallet lets go of the first and checks the second', async () => {
  const net = pretendNet({ messages: [listPost(THREE)] });
  const wallet = pretendWallet();
  const page = await openPage({ net, wallet });
  await page.press('connect');
  const plain = wallet.connect;
  wallet.connect = async () => { assert.equal(wallet.address, '', 'the first one was let go'); wallet.address = BEA; await plain(); };
  await page.press('other-wallet');
  assert.equal(page.text('owner'), BEA);
  assert.equal(page.text('count'), '2 people');
  assert.ok(net.asked.at(-1).includes(`from=${BEA}`), 'and who already got theirs is asked about the new one');
  await page.press('send');
  assert.deepEqual(wallet.sends[0].params, carry.transferParams(BEA, [ANN, CAL]));
});

test('a lost answer is never called a "no"', async () => {
  const page = await openPage({ net: pretendNet({ messages: [listPost(THREE)] }), wallet: pretendWallet({ answer: new TypeError('Failed to fetch') }) });
  await page.press('connect');
  await page.press('send');
  assert.match(page.text('says'), /can’t tell if it went/);
  assert.equal(page.root.querySelector('[data-receipt] a').href, `https://tzkt.io/${OWNER}`);
  assert.equal(page.shown('send'), false, 'no second press until TzKT has been read again');
  assert.equal(page.shown('check-again'), true);
});

test('no TzKT, no sending: at the start, and at the last moment', async () => {
  const net = pretendNet({ messages: [listPost(THREE)], down: ['api.tzkt.io'] });
  const page = await openPage({ net });
  await page.press('connect');
  assert.match(page.text('says'), /can’t read tzkt right now/);
  assert.equal(page.shown('send'), false);
  assert.equal(page.text('count'), '…', 'no headcount while nobody can say who already got theirs');

  net.down = [];
  await page.press('check-again');
  assert.equal(page.shown('send'), true);

  net.level = HEAD - 1; // it stopped keeping up while the page was open
  await page.press('send');
  assert.match(page.text('says'), /^nothing was sent\. we can’t read tzkt/);
  assert.deepEqual(page.wallet.sends, []);
});

test('somebody who got theirs while the page was open comes off, and nothing goes until it’s pressed again', async () => {
  const net = pretendNet({ messages: [listPost(THREE)] });
  const page = await openPage({ net });
  await page.press('connect');
  net.paid.push(BEA); // sent from another phone
  await page.press('send');
  assert.match(page.text('says'), /^nothing was sent\. 1 person got theirs/);
  assert.deepEqual(page.wallet.sends, []);
  await page.press('send');
  assert.deepEqual(page.wallet.sends[0].params, carry.transferParams(OWNER, [ANN, CAL]));
});

test('a page that forgot what it sent still can’t send it twice', async () => {
  const net = pretendNet({ messages: [listPost(THREE)] });
  const before = await openPage({ net, wallet: pretendWallet({ answer: new TypeError('Failed to fetch') }) });
  await before.press('connect');
  await before.press('send');
  net.waiting = [OWNER]; // it did go out, and then the phone reloaded the page

  const page = await openPage({ net });
  await page.press('connect');
  assert.match(page.text('says'), /your wallet has something on its way already/);
  assert.equal(page.shown('send'), false);

  net.waiting = [];
  net.paid = [...THREE]; // now it's in a block
  await page.press('check-again');
  assert.equal(page.text('why-not'), 'that’s everybody on the list.');
  assert.deepEqual(page.wallet.sends, []);
});

test('unticked people are left out', async () => {
  const page = await openPage({ net: pretendNet({ messages: [listPost(THREE)] }) });
  await page.press('connect');
  page.ticks()[1].click();
  await page.settle();
  assert.equal(page.text('send'), 'send 100 to each of 2 people');
  await page.press('read-again');
  assert.deepEqual(page.ticks().map((tick) => tick.checked), [true, false, true], 'and stay that way when the board is read again');
  await page.press('send');
  assert.deepEqual(page.wallet.sends[0].params, carry.transferParams(OWNER, [ANN, CAL]));
});

test('more than a hundred is refused, and offered a hundred at a time', async () => {
  const everybody = crowd(130);
  const net = pretendNet({ messages: [listPost(everybody.slice(0, 50)), listPost(everybody.slice(50, 100)), listPost(everybody.slice(100))] });
  const page = await openPage({ net });
  await page.press('connect');
  assert.match(page.text('why-not'), /130 people. one send carries 100/);
  assert.equal(page.$('send').disabled, true);
  await page.press('send');
  assert.deepEqual(page.wallet.sends, []);

  await page.press('first-batch');
  assert.equal(page.text('count'), '100 people, 30 next time');
  await page.press('send');
  assert.deepEqual(page.wallet.sends[0].params, carry.transferParams(OWNER, everybody.slice(0, 100)));

  assert.equal(page.text('send'), 'send 100 to each of 30 people', 'the rest are next');
  await page.press('send');
  assert.deepEqual(page.wallet.sends[1].params, carry.transferParams(OWNER, everybody.slice(100)));
});

test('too little to go round, nobody on the list, and a "no" from the node', async () => {
  const poor = await openPage({ net: pretendNet({ messages: [listPost(THREE)], balance: '20000000' }) });
  await poor.press('connect');
  assert.match(poor.text('why-not'), /holds 200 el segundo, and this needs 300/);
  assert.equal(poor.$('send').disabled, true);

  const empty = await openPage({ net: pretendNet() });
  assert.equal(empty.text('list-says'), 'nobody’s on the list yet.');
  await empty.press('connect');
  assert.equal(empty.$('send').disabled, true);

  const no = Object.assign(new Error('TOKEN_PAUSED'), { name: 'TezosOperationError' });
  const paused = await openPage({ net: pretendNet({ messages: [listPost(THREE)] }), wallet: pretendWallet({ fee: no }) });
  await paused.press('connect');
  assert.match(paused.text('why-not'), /paused/);
  assert.equal(paused.$('send').disabled, true);
  assert.equal(paused.shown('check-again'), true);

  for (const page of [poor, empty, paused]) {
    await page.press('send');
    assert.deepEqual(page.wallet.sends, []);
  }
});

test('no fee estimate is no reason to stop: the wallet has its own', async () => {
  const page = await openPage({ net: pretendNet({ messages: [listPost(THREE)] }), wallet: pretendWallet({ fee: new TypeError('Failed to fetch') }) });
  await page.press('connect');
  assert.equal(page.text('fee'), 'your wallet will show it');
  assert.equal(page.$('send').disabled, false);
});

test('the board being down is said out loud', async () => {
  const net = pretendNet({ messages: [listPost(THREE)], down: ['/api/loom'] });
  const page = await openPage({ net });
  assert.match(page.text('list-says'), /can’t read the board/);
  await page.press('connect');
  assert.equal(page.$('send').disabled, true);
  net.down = [];
  await page.press('read-again');
  assert.equal(page.$('send').disabled, false);
});

test('an operation that lands but fails puts people back; one we lose sight of doesn’t', async () => {
  const failed = await openPage({ net: pretendNet({ messages: [listPost(THREE)] }), wallet: pretendWallet({ status: 'failed' }) });
  await failed.press('connect');
  await failed.press('send');
  assert.match(failed.text('says'), /the chain said no, so no el segundo moved/);
  assert.equal(failed.ticks().length, 3);

  const lost = await openPage({ net: pretendNet({ messages: [listPost(THREE)] }), wallet: pretendWallet({ status: 'lost' }) });
  await lost.press('connect');
  await lost.press('send');
  assert.match(lost.text('says'), /haven’t seen it land yet/);
  assert.equal(lost.text('receipt'), HASH);
  assert.equal(lost.ticks().length, 0);
  assert.equal(lost.$('send').disabled, true);
});

test('a changed wallet has to be connected and checked again; a repeat of old news changes nothing', async () => {
  const wallet = pretendWallet();
  const page = await openPage({ net: pretendNet({ messages: [listPost(THREE)] }), wallet });
  await page.press('connect');
  // PointCast repeats the address somebody signed in with each time the tab comes back into view.
  page.window.dispatchEvent(new page.window.CustomEvent('pc:wallet-change', { detail: { address: ANN } }));
  await page.settle();
  assert.equal(page.text('owner'), OWNER);
  wallet.address = ANN; // changed behind the page's back
  await page.press('send');
  assert.match(page.text('says'), /nothing was sent\. your wallet changed/);
  assert.deepEqual(wallet.sends, []);
  assert.equal(page.shown('connect'), true, 'the way back in is right there');

  await page.press('connect');
  assert.equal(page.text('owner'), ANN);
  assert.equal(page.text('count'), '2 people', 'ann doesn’t send to herself');
  wallet.address = OWNER; // changed, and this time the site heard about it
  page.window.dispatchEvent(new page.window.CustomEvent('pc:wallet-change'));
  await page.settle();
  assert.equal(page.shown('connect'), true);
  assert.equal(page.shown('send'), false);
});

test('names from the board are shown as words, never run as a page', async () => {
  const page = await openPage({ net: pretendNet({ messages: [listPost([`<img src=x onerror=alert(1)> | ${ANN}`, '<script>alert(2)</script>'], { id: 'javascript:alert(3)' })] }) });
  assert.equal(page.root.querySelectorAll('img, script').length, 0);
  assert.match(page.text('people'), /<img src=x onerror=alert\(1\)>/);
  for (const link of page.root.querySelectorAll('.post')) assert.equal(link.href, 'https://pointcast.xyz/loom?to=%23mint-queue');
});

// ── where it lives ───────────────────────────────────────────────────────────

test('it’s unlisted: noindex, in no sitemap or llms file, and skipped by the directories that build themselves', async () => {
  assert.equal(isNoindexPath('/carry/'), true);
  assert.equal(isNoindexPath('/carry'), true);
  assert.match(PAGE, /<meta name="robots" content="noindex, nofollow" \/>/);
  assert.match(await read('src/lib/explore.ts'), /const SKIP = new Set\(\[[^\]]*'carry'/);
  assert.match(await read('src/lib/everything.ts'), /if \(path === '\.\.\/pages\/carry\.astro'\) continue;/);
  for (const path of ['src/pages/sitemap-discovery.xml.ts', 'public/llms.txt', 'src/pages/agents.json.ts', 'src/pages/index.astro', 'src/scripts/chrome/footer-bar.ts']) {
    assert.doesNotMatch(await read(path), /["'(/]carry\/?["')]/, path);
  }
});

test('it says what it is, asks for no secret, and has no way to do anything but transfer', async () => {
  assert.match(PAGE, /this page can’t send anything by itself\. your wallet asks you first\./);
  const code = (await Promise.all(['src/lib/carry.ts', 'src/lib/carry-wallet.ts', 'src/scripts/carry.ts'].map(read))).join('\n');
  const everything = `${code}\n${PAGE}\n${await read('tests/carry.test.mjs')}`;
  assert.doesNotMatch(PAGE, /<input|<textarea|type="password"/i);
  assert.doesNotMatch(code, /update_operators|\.(?:originate|batch|sign|requestSignPayload|connectKukai)\(|innerHTML|insertAdjacentHTML/);
  assert.doesNotMatch(code, /new BeaconWallet/, 'one shared wallet client, in src/lib/tezos.ts');
  // The only address written down anywhere is the token's own contract.
  assert.deepEqual([...new Set(everything.match(/(?:tz[1-4]|KT1)[1-9A-HJ-NP-Za-km-z]{33}/g))], [carry.TOKEN_CONTRACT]);
});
