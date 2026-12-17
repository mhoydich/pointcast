import { connectKukai, getActiveAddress, tezosClient } from './tezos';

// Pull for the Pot sends plain tez transfers here. It is the same wallet the
// University of El Segundo fund uses (Mike Hoydich's), until the pot has a
// wallet of its own. Nothing is ever paid back to the sender.
export const POT_WALLET = 'tz2FjJhB1gb9Xc2qNB7QgFkdBZkGCCRMxdFw';
export const POT_AMOUNTS = [0.5, 1, 2];

export async function potActiveAddress() {
  return getActiveAddress();
}

export async function connectPotWallet() {
  return connectKukai();
}

export async function contributeToPot(amount: number) {
  if (!POT_AMOUNTS.includes(amount)) throw new Error('INVALID_CONTRIBUTION_AMOUNT');
  const owner = await connectKukai();
  const tezos = await tezosClient();
  const operation = await tezos.wallet.transfer({ to: POT_WALLET, amount }).send();
  return { owner, opHash: operation.opHash };
}
