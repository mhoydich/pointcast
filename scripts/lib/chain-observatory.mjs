import fs from 'node:fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { PointcastVerifier, parseJson } from '../../public/chain/yard/verifier/verify.js';
import { inspectRecording } from '../../src/data/chain-observatory-model.mjs';

export async function replayRecording(snapshotBytes, wasmBytes, pin) {
  const digest = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
  if (digest(snapshotBytes) !== pin.contentSha256) throw new Error('Recording hash mismatch; no replay result accepted.');
  if (digest(wasmBytes) !== pin.verifierSha256) throw new Error('Verifier hash mismatch; no replay started.');
  const snapshot = parseJson(snapshotBytes.toString('utf8'));
  const structure = inspectRecording(snapshot);
  const verifier = await PointcastVerifier.load(wasmBytes);
  verifier.call('verifier.new', { params: snapshot.params, genesis: snapshot.status.genesis_hash });
  const result = verifier.call('verifier.push', { blocks: snapshot.blocks });
  if (result.fault || result.height !== snapshot.status.height || result.block_hash !== snapshot.status.tip_hash || result.state_root !== snapshot.status.state_root) throw new Error('Consensus replay does not match the recorded tip and root.');
  return {checkedAt:new Date().toISOString(),acceptedBlocks:result.height,transactions:structure.transactions,anchors:structure.anchors.length,accounts:structure.accounts,tipHash:result.block_hash,stateRoot:result.state_root,snapshotSha256:pin.contentSha256,verifierSha256:pin.verifierSha256,scope:'Consistency of pinned recorded development data under its own consensus verifier; no network confirmation, value or audited security.'};
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const data=JSON.parse(fs.readFileSync(new URL('../../src/data/chain-observatory.json',import.meta.url)));
  const result=await replayRecording(fs.readFileSync(new URL('../../public/chain/yard/snapshot.json',import.meta.url)),fs.readFileSync(new URL('../../public/chain/yard/verifier/pointcast_chain.wasm',import.meta.url)),data.recordingPin);
  console.log(JSON.stringify(result,null,2));
}
