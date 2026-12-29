import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { checkpoint, contractPause } from '../src/lib/contract-pause.mjs';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');

test('Kennel Club mainnet FA2 is registered consistently across contract discovery surfaces', async () => {
  const [contractText, agents, status, block] = await Promise.all([
    read('src/data/contracts.json'),
    read('src/pages/agents.json.ts'),
    read('src/pages/status.astro'),
    read('src/content/blocks/0583.json'),
  ]);
  const contracts = JSON.parse(contractText);
  assert.deepEqual(contracts.kennel_club.mainnet, 'KT1JWNAKyiWVsbfNrHBQuuBDaGRBYqfehwdq');
  assert.equal(contracts.kennel_club.status, 'Deployed on mainnet. Check the mint window separately.');
  assert.doesNotMatch(contracts.seal_soulbound_v2.status, /awaiting.*unpause/i);
  assert.equal(contracts.kennel_club.mintPriceMutez, 1_000_000);
  assert.equal(contracts.kennel_club.tokenIdConvention, 'day - 1');
  const series = JSON.parse(await read('src/data/kennel-club-september-sitting.json'));
  assert.equal(series.status, contracts.kennel_club.status);
  assert.equal(series.mint.contractAddress, contracts.kennel_club.mainnet);
  assert.equal(series.mint.priceMutez, 1_000_000);
  assert.match(agents, /kennelClub:/);
  assert.match(agents, /kennelClubMint: 'https:\/\/pointcast\.xyz\/api\/kennel-club\/mint'/);
  assert.match(agents, /mintState: kennelClub \? 'https:\/\/pointcast\.xyz\/api\/kennel-club\/mint' : null/);
  assert.match(status, /'Kennel Club FA2', contracts\.kennel_club\.mainnet/);
  assert.match(status, /pauseObservation\.storage/);
  assert.doesNotMatch(status, /paused until unpause/);
  assert.doesNotMatch(agents, /\/paused\/i\.test/);
  for (const field of ['address', 'kennelClub', 'marketplace']) assert.ok(agents.includes('...contractPause('+field+')'));
  const blockData = JSON.parse(block);
  assert.equal(blockData.type, 'MINT');
  assert.match(blockData.body, /The mint is live at 1 ꜩ per sitting\./);
  assert.deepEqual(blockData.companions.find((item) => item.id === 'https://tzkt.io/KT1JWNAKyiWVsbfNrHBQuuBDaGRBYqfehwdq'), {
    id: 'https://tzkt.io/KT1JWNAKyiWVsbfNrHBQuuBDaGRBYqfehwdq',
    label: 'The contract on TzKT',
    surface: 'external',
  });
});

test('pause observations are bound to specific addresses, separate from mint or issuer permission', async () => {
  const contracts = JSON.parse(await read('src/data/contracts.json'));
  assert.equal(checkpoint.hash, 'BM3Lm8tp4xMNAYBtTYS9S64stWijemdzvMYnRg2myJjyvkzNLjG');
  assert.equal(checkpoint.level, 16454857);
  assert.equal(checkpoint.timestamp, '2026-12-29T18:37:55Z');
  for (const key of ['profile_objects','seal_soulbound','seal_soulbound_v2','marketplace','kennel_club']) {
    const address=contracts[key].mainnet;
    const { paused, pauseObservation }=contractPause(address);
    assert.equal(paused,false,key);
    assert.equal(pauseObservation.storage,`https://api.tzkt.io/v1/contracts/${address}/storage?level=16454857`);
    if (key==='marketplace') assert.equal(pauseObservation.operation,null);
    else assert.match(pauseObservation.operation,/^https:\/\/tzkt\.io\/o[A-Za-z0-9]{50}$/);
  }
  for (const missing of [null, '', 'unknown', contracts.coffee_mugs.mainnet, contracts.visit_nouns.mainnet,
    contracts.postcards.mainnet, contracts.seal_soulbound_v2.mainnet.toLowerCase()]) {
    assert.deepEqual(contractPause(missing), { paused:null, pauseObservation:null });
  }
});
