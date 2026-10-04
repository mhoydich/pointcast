import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import evidence from './chain-observatory.json' with { type:'json' };
import { inspectRecording } from './chain-observatory-model.mjs';

export function observatoryPayload() {
  const payload=structuredClone(evidence);
  try {
    // Astro builds/dev start from the worktree root. Bundled import.meta.url
    // can point into an output chunk; never use it to locate source public/.
    const bytes=fs.readFileSync(path.resolve('public/chain/yard/snapshot.json'));
    const wasm=fs.readFileSync(path.resolve('public/chain/yard/verifier/pointcast_chain.wasm'));
    const digest=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
    if(digest(bytes)!==payload.recordingPin.contentSha256 || digest(wasm)!==payload.recordingPin.verifierSha256) throw new Error('Pinned recording or verifier changed; replace and review the evidence edition.');
    payload.developmentRecording={...payload.developmentRecording,...inspectRecording(JSON.parse(bytes.toString('utf8'))),integrityStatus:'pinned bytes match'};
  } catch(error) {
    payload.developmentRecording={...payload.developmentRecording,observedState:null,integrityStatus:'failed',integrityError:error.message,blocks:null,transactions:null,accounts:null,anchors:[]};
  }
  return payload;
}
