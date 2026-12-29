// Read public Tezos storage only. No signer, account, configuration or writes.
// node scripts/check-contract-pauses.mjs          reproduce the published snapshot
// node scripts/check-contract-pauses.mjs --recent compare with a recent mainnet block
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { setTimeout as wait } from 'node:timers/promises';
import { checkpoint, contractPause } from '../src/lib/contract-pause.mjs';

const rpc = 'https://mainnet.smartpy.io/chains/main';
const index = 'https://api.tzkt.io/v1';
const names = ['profile_objects','seal_soulbound','seal_soulbound_v2','kennel_club','marketplace'];
const registry = JSON.parse(await readFile(new URL('../src/data/contracts.json', import.meta.url),'utf8'));

async function get(url) {
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(url, { method:'GET', credentials:'omit', redirect:'error',
      signal:AbortSignal.timeout(20000) });
    if (response.ok) return response.json();
    await response.body?.cancel();
    const retry = response.headers.get('retry-after');
    const delay = retry === null ? 1000 * 3 ** attempt : Number(retry) * 1000;
    if (attempt >= 2 || ![429, 502, 503, 504].includes(response.status) ||
        !Number.isFinite(delay) || delay > 20000 || delay < 0) {
      throw Error(`HTTP ${response.status} reading ${url}`);
    }
    await wait(Math.max(1000, delay));
  }
}

// These five storage types put %paused directly in a right-combed pair.
// Nodes can return the values as nested pairs or as one normalized tuple.
function fields(node, pair) {
  if (node?.prim !== pair || node.annots?.length || !node.args?.length) return [node];
  return [...node.args.slice(0,-1), ...fields(node.args.at(-1),pair)];
}

function pauseFromNode(script, storage) {
  const type = script.code.find(c=>c.prim==='storage')?.args[0];
  const schema = fields(type,'pair'), values = fields(storage,'Pair');
  const flag = field=>field?.prim==='bool' && field.annots?.includes('%paused');
  if (schema.length!==values.length || schema.filter(flag).length!==1) throw Error('Unexpected storage schema');
  const value = values[schema.findIndex(flag)]?.prim;
  if (value!=='False' && value!=='True') throw Error('Expected a boolean pause flag');
  return value==='True';
}

export async function checkPauses({ recent=false, read=get }={}) {
  if (await read(rpc+'/chain_id')!=='NetXdQprcVkpaWU') throw Error('Expected Tezos mainnet');
  // Leave a margin for the indexer. Pin both readers to the same block before reading storage.
  const level = recent ? (await read(rpc+'/blocks/head/header')).level-12 : checkpoint.level;
  if (!Number.isSafeInteger(level) || level<checkpoint.level) throw Error('Mainnet node predates the snapshot');
  const hash = await read(rpc+'/blocks/'+level+'/hash');
  if (typeof hash!=='string' || !/^B[1-9A-HJ-NP-Za-km-z]{50}$/.test(hash)) throw Error('Invalid block hash');
  const header = await read(rpc+'/blocks/'+hash+'/header');
  const block = await read(index+'/blocks/'+level+'?select=level,hash,timestamp');
  if (hash!==block.hash || level!==block.level || header.level!==level || typeof header.timestamp!=='string' ||
      Date.parse(block.timestamp)!==Date.parse(header.timestamp)) throw Error('Node and indexer disagree on the block');
  if (!recent && (hash!==checkpoint.hash || header.timestamp!==checkpoint.timestamp)) throw Error('Wrong historical block');

  const results = [];
  for (const key of names) {
    const address = registry[key].mainnet;
    const saved = contractPause(address);
    if (!saved.pauseObservation) throw Error(`${key} has no observation for this address`);
    const path = rpc+'/blocks/'+hash+'/context/contracts/'+address;
    const paused = pauseFromNode(await read(path+'/script'),await read(path+'/storage'));
    const indexed = await read(index+'/contracts/'+address+'/storage?level='+level);
    if (paused!==indexed.paused) throw Error(key+' storage disagrees');
    const transactions = await read(index+'/operations/transactions?target='+address+
      '&entrypoint=set_paused&status=applied&level.le='+level+'&sort.desc=id&limit=1&select=hash,level,status,parameter');
    if (!Array.isArray(transactions) || transactions.length>1) throw Error(key+' unexpected operation history');
    const change = transactions[0];
    if (change && (change.status!=='applied' || !Number.isSafeInteger(change.level) || change.level>level ||
      !/^o[1-9A-HJ-NP-Za-km-z]{50}$/.test(change.hash) || change.parameter?.entrypoint!=='set_paused' ||
      change.parameter.value!==paused)) throw Error(key+' switch operation disagrees');
    const operation = change ? 'https://tzkt.io/'+change.hash : null;
    const changed = saved.paused!==paused || saved.pauseObservation.operation!==operation;
    results.push({ key, address, paused, operation, changed });
  }
  return { level, hash, timestamp:header.timestamp, results };
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  try {
    const args=process.argv.slice(2);
    if (args.length>1 || (args.length===1 && args[0]!=='--recent')) throw Error('Use no options or --recent');
    const report=await checkPauses({recent:args.length===1});
    console.log('Tezos mainnet',report.level,report.timestamp,report.hash);
    for (const r of report.results) {
      console.log(r.key,r.address,'pause flag',r.paused?'on':'off',r.operation||'no set_paused receipt',r.changed?'CHANGED':'matches');
    }
    if (report.results.some(r=>r.changed)) process.exitCode=1;
  } catch (err) {
    console.error('Could not verify the registry.',err.message);
    process.exitCode=1;
  }
}
