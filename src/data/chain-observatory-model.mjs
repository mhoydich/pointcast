// Structural inspection only. The existing Block Yard consensus verifier owns replay.
export function inspectRecording(snapshot) {
  if (!snapshot || snapshot.format !== 'pointcast-chain-snapshot/v1' || !Array.isArray(snapshot.blocks) || !snapshot.blocks.length || !snapshot.params || !snapshot.status || !Array.isArray(snapshot.anchors) || !Array.isArray(snapshot.accounts)) throw new Error('Not a supported recorded development snapshot.');
  let transactions=0;
  for (const [index, block] of snapshot.blocks.entries()) {
    if (block?.header?.height !== index+1 || !Array.isArray(block.txs)) throw new Error('Non-contiguous height or malformed transaction list.');
    transactions+=block.txs.length;
  }
  const last=snapshot.blocks.at(-1);
  if (snapshot.status.height!==snapshot.blocks.length || last.header.state_root!==snapshot.status.state_root || snapshot.status.accounts!==snapshot.accounts.length || !Number.isFinite(Date.parse(snapshot.recorded_at))) throw new Error('Recording counts, root or date do not agree with status.');
  const anchors=snapshot.anchors.map(anchor=>({height:anchor.payload.height,blockHash:anchor.payload.block_hash,stateRoot:anchor.payload.state_root,operationRef:anchor.op_ref??null,recordedStatus:anchor.status,confirmationStatus:anchor.op_ref?'operation reference supplied; network confirmation not checked':'unconfirmed',evidenceRefs:['yard-recording']}));
  return {recordedAt:snapshot.recorded_at,blocks:snapshot.blocks.length,transactions,accounts:snapshot.accounts.length,anchors,genesis:snapshot.status.genesis_hash,tipHash:snapshot.status.tip_hash,stateRoot:snapshot.status.state_root};
}

export function assessMintState(manifest, runtime, at) {
  if (!manifest || !runtime || typeof runtime.paused!=='boolean' || typeof runtime.today?.windowOpen!=='boolean' || !Number.isFinite(at)) throw new Error('Mint observation unavailable or malformed.');
  const close=Date.parse(runtime.today.window?.closeAt);
  return {conflict:typeof manifest.paused==='boolean'&&manifest.paused!==runtime.paused,paused:runtime.paused,windowOpen:runtime.today.windowOpen,expiredWindow:Number.isFinite(close)&&close<=at,disabledReason:Number.isFinite(close)&&close<=at?'Published mint window has ended':runtime.paused?'Contract is paused':!runtime.today.windowOpen?'Mint window is closed':'Observatory is read-only'};
}
