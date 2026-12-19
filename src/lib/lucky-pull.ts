import { MichelsonMap } from '@taquito/taquito';
import { connectKukai, tezosClient } from './tezos';

// Lucky Pull buys one existing objkt listing at its listed price. The buyer
// pays the seller through objkt's own marketplace contract; PointCast takes
// nothing and holds nothing. Parameter shapes below were read from each
// contract's fulfill_ask entrypoint on TzKT (2026-12-17).
const OBJKT_OLD = 'KT1FvqJwEDWb1Gwc55Jd1jjTHRVWbYKUUpyq'; // fulfill_ask(nat)
const OBJKT_V2 = 'KT1WvzYHCNBvDSdwafTHv7nJ1dWmZ8GCYuuC'; // fulfill_ask({ask_id, proxy})
const OBJKT_V6 = 'KT1SwbTqhSKF6Pdokiu1K4Fpi17ahPPzmt1X'; // fulfill_ask({ask_id, amount, proxy_for, condition_extra, referrers})

export const LUCKY_PULL_MARKETS = [OBJKT_OLD, OBJKT_V2, OBJKT_V6];
export const LUCKY_PULL_MAX_MUTEZ = 50_000_000;

export async function buyListing(input: { marketplace: string; askId: number; priceMutez: number }) {
  const { marketplace, askId, priceMutez } = input;
  if (!LUCKY_PULL_MARKETS.includes(marketplace)) throw new Error('UNSUPPORTED_MARKETPLACE');
  if (!Number.isSafeInteger(askId) || askId < 0) throw new Error('INVALID_ASK');
  if (!Number.isSafeInteger(priceMutez) || priceMutez < 0 || priceMutez > LUCKY_PULL_MAX_MUTEZ) throw new Error('INVALID_PRICE');

  const owner = await connectKukai();
  const tezos = await tezosClient();
  const contract = await tezos.wallet.at(marketplace);
  const fulfill = (contract.methodsObject as any).fulfill_ask;
  if (typeof fulfill !== 'function') throw new Error('NO_FULFILL_ASK');

  let call;
  if (marketplace === OBJKT_OLD) call = fulfill(askId);
  else if (marketplace === OBJKT_V2) call = fulfill({ ask_id: askId, proxy: null });
  else call = fulfill({ ask_id: askId, amount: 1, proxy_for: null, condition_extra: null, referrers: new MichelsonMap() });

  const operation = await call.send({ amount: priceMutez, mutez: true });
  return { owner, opHash: operation.opHash as string };
}
