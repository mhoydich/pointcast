import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { replayRecording } from '../scripts/lib/chain-observatory.mjs';
import { inspectRecording, assessMintState } from '../src/data/chain-observatory-model.mjs';
import { observatoryPayload } from '../src/data/chain-observatory.mjs';
const read=path=>fs.readFileSync(new URL(path,import.meta.url));
const bytes=read('../public/chain/yard/snapshot.json');
const wasm=read('../public/chain/yard/verifier/pointcast_chain.wasm');
const evidence=JSON.parse(read('../src/data/chain-observatory.json'));
const snapshot=JSON.parse(bytes);
const hash=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');

test('current pinned recording is dated, contiguous and independently replayed',async()=>{
  const result=await replayRecording(bytes,wasm,evidence.recordingPin);
  assert.equal(snapshot.recorded_at,'2026-10-03T19:31:59Z');
  assert.deepEqual([result.acceptedBlocks,result.transactions,result.anchors,result.accounts],[421,359,4,11]);
  assert.equal(result.tipHash,snapshot.status.tip_hash);
  assert.equal(result.stateRoot,snapshot.status.state_root);
});
test('null recorded operation references always stay unconfirmed',()=>{
  const result=inspectRecording(snapshot);
  assert.ok(result.anchors.every(a=>a.operationRef===null&&a.confirmationStatus==='unconfirmed'));
  const referenced=structuredClone(snapshot);referenced.anchors[0].op_ref='project-supplied-operation';
  assert.equal(inspectRecording(referenced).anchors[0].confirmationStatus,'operation reference supplied; network confirmation not checked');
});
test('modified recording hash and verifier hash fail before replay',async()=>{
  await assert.rejects(replayRecording(Buffer.from('{}'),wasm,evidence.recordingPin),/Recording hash mismatch/);
  await assert.rejects(replayRecording(bytes,Buffer.from('changed'),evidence.recordingPin),/Verifier hash mismatch/);
});
test('consensus verifier rejects modified block even when caller repins its bytes',async()=>{
  const changed=structuredClone(snapshot);changed.blocks[36].header.state_root='0'.repeat(64);
  const tampered=Buffer.from(JSON.stringify(changed));
  await assert.rejects(replayRecording(tampered,wasm,{...evidence.recordingPin,contentSha256:hash(tampered)}),/Consensus replay does not match/);
});
test('bad heights and final roots fail structural inspection',()=>{
  const changed=structuredClone(snapshot);changed.blocks[9].header.height=1;
  assert.throws(()=>inspectRecording(changed),/Non-contiguous/);
  changed.blocks[9].header.height=10;changed.status.state_root='changed';
  assert.throws(()=>inspectRecording(changed),/do not agree/);
});
test('manifest pause conflict remains separate from expired window',()=>{
  const kennel=evidence.contracts.find(c=>c.id==='kennelClub');
  const result=assessMintState(kennel.claimedState,{...kennel.observedState,today:{window:kennel.observedState.window,windowOpen:kennel.observedState.windowOpen}},Date.parse(evidence.editionAt));
  assert.deepEqual(result,{conflict:true,paused:false,windowOpen:false,expiredWindow:true,disabledReason:'Published mint window has ended'});
  assert.throws(()=>assessMintState({},null,Date.now()),/unavailable/);
});
test('public payload is bounded, dated and strips personal and collector data',()=>{
  const payload=observatoryPayload();
  assert.equal(payload.readOnly,true);assert.equal(payload.liveMonitoring,false);
  assert.equal(payload.productionArt.purchaseEnabled,false);
  assert.equal(payload.publicBotDevnet.observedState,null);
  assert.equal(payload.paymentReadiness.observedAt,null);
  assert.equal(payload.developmentRecording.integrityStatus,'pinned bytes match');
  for(const source of payload.sources) for(const key of ['id','publisher','canonicalUrl','evidenceClass','network','publishedAt','observedAt','referencePeriod','expiresAt','contentSha256','licenseStatus','licenseUrl','attribution','accessStatus','sourceStatus','fetchStatus','verificationLevel']) assert.ok(Object.hasOwn(source,key),`${source.id}: ${key}`);
  const text=JSON.stringify(payload);assert.ok(Buffer.byteLength(text)<40_000);
  assert.doesNotMatch(text,/"firstName"|"recent"|"sender_info"|"collector"|tz1[A-Za-z0-9]{30,}/);
});
test('Observatory client checks only fixed local GET files and contains no transaction UI',()=>{
  const source=read('../src/pages/chain/observatory.astro').toString();
  assert.match(source,/boundedBytes\('\/chain\/yard\/snapshot.json'/);
  assert.match(source,/boundedBytes\('\/chain\/yard\/verifier\/pointcast_chain.wasm'/);
  assert.match(source,/method:'GET',credentials:'omit',redirect:'error'/);
  assert.doesNotMatch(source,/setInterval|localStorage|sessionStorage|method:\s*['"]POST|BeaconWallet|@taquito|connectWallet|<iframe/);
});
