import { isJsonRecord, X402_CHAIN_ID } from '../../src/lib/x402.ts';

const RPC = 'https://node.mainnet.etherlink.com';
const TRANSFER_TOPIC = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';
const HASH = /^0x[0-9a-f]{64}$/i;
const ADDRESS = /^0x[0-9a-f]{40}$/i;
const QUANTITY = /^0x(?:0|[1-9a-f][0-9a-f]{0,63})$/i;
const ZERO_ADDRESS = '0x' + '0'.repeat(40);
const MAX_UINT256 = (1n << 256n) - 1n;
const MAX_RPC_BYTES = 131_072;
const RPC_TIMEOUT_MS = 5_000;

export type StandaloneTransferTerms = {
  tx: string;
  payer: string;
  payTo: string;
  asset: string;
  amountUnits: string;
};

function lowerHex(value: unknown, pattern: RegExp) {
  return typeof value === 'string' && pattern.test(value) ? value.toLowerCase() : null;
}

function addressTopic(address: string) {
  return '0x' + address.slice(2).padStart(64, '0');
}

async function readRpcResult(response: Response, id: number): Promise<unknown> {
  if (!response.ok || response.redirected || Number(response.headers.get('Content-Length')) > MAX_RPC_BYTES) {
    throw new Error('rpc-unavailable');
  }
  const reader = response.body?.getReader();
  if (!reader) throw new Error('rpc-empty');
  const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: false });
  let size = 0;
  let text = '';
  try {
    for (;;) {
      const part = await reader.read();
      if (part.done) break;
      size += part.value.byteLength;
      if (size > MAX_RPC_BYTES) throw new Error('rpc-too-large');
      text += decoder.decode(part.value, { stream: true });
    }
    const data: unknown = JSON.parse(text + decoder.decode());
    if (!isJsonRecord(data) || data.jsonrpc !== '2.0' || data.id !== id || data.error != null
      || !Object.hasOwn(data, 'result')) throw new Error('rpc-invalid');
    return data.result;
  } catch (error) {
    void reader.cancel().catch(() => {});
    throw error;
  } finally {
    reader.releaseLock();
  }
}

/** Independently prove the finalized transfer for an exact server-journaled settlement. */
export async function verifyStandaloneTransfer(terms: StandaloneTransferTerms, fetcher: typeof fetch = fetch): Promise<boolean> {
  const tx = lowerHex(terms.tx, HASH);
  const payer = lowerHex(terms.payer, ADDRESS);
  const payTo = lowerHex(terms.payTo, ADDRESS);
  const asset = lowerHex(terms.asset, ADDRESS);
  if (!tx || !payer || !payTo || !asset || [payer, payTo, asset].includes(ZERO_ADDRESS)
    || typeof terms.amountUnits !== 'string' || !/^[1-9][0-9]{0,77}$/.test(terms.amountUnits)) return false;
  const amount = BigInt(terms.amountUnits);
  if (amount > MAX_UINT256) return false;

  const signal = AbortSignal.timeout(RPC_TIMEOUT_MS);
  let id = 0;
  async function rpc(method: 'eth_chainId' | 'eth_getTransactionReceipt' | 'eth_getBlockByNumber', params: unknown[]) {
    const requestId = ++id;
    const response = await fetcher(RPC, {
      method: 'POST', redirect: 'manual', signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: requestId, method, params }),
    });
    // Manual redirect handling works across Cloudflare compatibility versions.
    if (response.status >= 300 && response.status < 400) throw new Error('rpc-redirect');
    return readRpcResult(response, requestId);
  }

  try {
    const chainId = lowerHex(await rpc('eth_chainId', []), QUANTITY);
    if (!chainId || BigInt(chainId) !== BigInt(X402_CHAIN_ID)) return false;

    const receipt = await rpc('eth_getTransactionReceipt', [tx]);
    if (!isJsonRecord(receipt) || receipt.status !== '0x1' || lowerHex(receipt.transactionHash, HASH) !== tx
      || !Array.isArray(receipt.logs)) return false;
    const blockNumber = lowerHex(receipt.blockNumber, QUANTITY);
    const blockHash = lowerHex(receipt.blockHash, HASH);
    const transactionIndex = lowerHex(receipt.transactionIndex, QUANTITY);
    if (!blockNumber || !blockHash || !transactionIndex) return false;

    const finalized = await rpc('eth_getBlockByNumber', ['finalized', false]);
    if (!isJsonRecord(finalized)) return false;
    const finalizedNumber = lowerHex(finalized.number, QUANTITY);
    const finalizedHash = lowerHex(finalized.hash, HASH);
    if (!finalizedNumber || !finalizedHash || BigInt(finalizedNumber) < BigInt(blockNumber)
      || (finalizedNumber === blockNumber && finalizedHash !== blockHash)) return false;

    // Read the canonical block after observing finality so a pre-finality branch cannot satisfy the check.
    const canonical = await rpc('eth_getBlockByNumber', [blockNumber, false]);
    const index = BigInt(transactionIndex);
    if (!isJsonRecord(canonical) || lowerHex(canonical.number, QUANTITY) !== blockNumber
      || lowerHex(canonical.hash, HASH) !== blockHash || !Array.isArray(canonical.transactions)
      || index >= BigInt(canonical.transactions.length) || lowerHex(canonical.transactions[Number(index)], HASH) !== tx) return false;

    const from = addressTopic(payer);
    const to = addressTopic(payTo);
    const data = '0x' + amount.toString(16).padStart(64, '0');
    const matches = receipt.logs.filter((log: unknown) => isJsonRecord(log)
      && log.removed === false && lowerHex(log.transactionHash, HASH) === tx
      && lowerHex(log.blockHash, HASH) === blockHash && lowerHex(log.blockNumber, QUANTITY) === blockNumber
      && lowerHex(log.transactionIndex, QUANTITY) === transactionIndex && lowerHex(log.logIndex, QUANTITY) !== null
      && lowerHex(log.address, ADDRESS) === asset && Array.isArray(log.topics) && log.topics.length === 3
      && lowerHex(log.topics[0], HASH) === TRANSFER_TOPIC && lowerHex(log.topics[1], HASH) === from
      && lowerHex(log.topics[2], HASH) === to && lowerHex(log.data, HASH) === data);
    return matches.length === 1;
  } catch {
    return false;
  }
}
