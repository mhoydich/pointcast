import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { CLOSES, PAGES, card, init, tokens } from '../contracts/v2/appendix/fill.mjs';

const at = (p) => new URL('../' + p, import.meta.url);
const read = (p) => JSON.parse(readFileSync(at(p), 'utf8'));
const ADMIN = 'tz1iyDzW5oQPwMfACg7gRZjRtJkbGCoYfgbq';
const CID = (c) => 'Qm' + c.repeat(44);
const four = ['a', 'b', 'c', 'd'].map(CID);

test('the compiled contract has claim and finish, and no way to mint around them', () => {
  const code = read('contracts/build/appendix/contract.json');
  const eps = [];
  const walk = (n) => { if (n.prim === 'or' && !n.annots?.length) n.args.forEach(walk); else if (n.prim === 'or') n.args.forEach(walk); else eps.push(n.annots?.[0]); };
  walk(code.find((x) => x.prim === 'parameter').args[0]);
  assert.ok(eps.includes('%claim') && eps.includes('%finish') && eps.includes('%transfer'), eps.join());
  assert.ok(!eps.some((e) => /mint|burn|pause|close|withdraw/i.test(e ?? '')), eps.join());
  const text = JSON.stringify(code);
  for (const e of ['ONE_EACH', 'NOT_THAT_ONE', 'CLOSED', 'IT_IS_FREE', 'NOT_ALL_THREE']) assert.ok(text.includes(e), e);
});

test('claims close on february 1 at midnight, pacific', () => {
  assert.equal(new Date(CLOSES * 1000).toISOString(), '2027-02-01T08:00:00.000Z');
});

test('the token json is free, CC0 and says who drew it, and only page d is the one nobody can claim', () => {
  const t = tokens(ADMIN, four);
  assert.equal(t.length, 4);
  t.forEach((x, i) => {
    assert.ok(x.name.startsWith(`appendix ${PAGES[i][0]}: `));
    assert.equal(x.artifactUri, `ipfs://${four[i]}`);
    assert.equal(x.formats[0].uri, x.artifactUri);
    assert.equal(x.rights, 'CC0-1.0');
    assert.deepEqual(x.royalties.shares, {});
    assert.match(x.description, /Claude, an AI/);
    assert.match(x.description, /Not part of Nouns DAO/);
    assert.equal(/Nobody can claim/.test(x.description), i === 3);
    // the words on the road signs are the game, so they stay out of the metadata
    assert.ok(!/\b(merge|yield|detour)\b/i.test(JSON.stringify(x)));
  });
  assert.match(card(four).description, /February 1, 2027/);
  assert.throws(() => tokens('nope', four));
  assert.throws(() => tokens(ADMIN, ['ipfs://' + four[0], ...four.slice(1)]));
});

test('the first storage starts empty, with four tokens that nobody holds', () => {
  const flat = (x) => (x.prim === 'Pair' ? [...x.args.slice(0, -1), ...flat(x.args.at(-1))] : [x]);
  const s = flat(init(ADMIN, four, CID('e')));
  assert.equal(s.length, 10);
  assert.deepEqual([s[2], s[3], s[4], s[7]], [{ prim: 'None' }, [], [], []]);
  assert.deepEqual(s[8].map((e) => e.args[1].int), ['0', '0', '0', '0']);
  assert.equal(Buffer.from(s[9][3].args[1].args[1][0].args[1].bytes, 'hex').toString(), `ipfs://${four[3]}`);
  assert.throws(() => init(ADMIN, four, 'x'));
});

test('the registry says it is written and not on the chain yet, or has a real address', () => {
  const c = read('src/data/contracts.json').appendix;
  assert.ok(c.mainnet === '' || /^KT1[1-9A-HJ-NP-Za-km-z]{33}$/.test(c.mainnet));
  for (const p of [c._notes.contract, c._notes.artifact, c._notes.fill]) assert.ok(existsSync(at(p)), p);
});
