/**
 * The only place /carry touches a wallet. It borrows PointCast's one shared Beacon client in
 * ./tezos, the same one the bar at the bottom of the site casts with (Kukai, Temple and friends).
 *
 * Connecting here asks for permission to ask, and nothing else. connectKukai() would also ask for
 * a sign-in signature, so this uses connectKukaiForSigning(), which stops at the permission.
 */
import { TezosToolkit } from '@taquito/taquito';
import { TOKEN_CONTRACT, type CarryWallet } from './carry';
import { connectKukaiForSigning, pointCastWallet, tezosClient } from './tezos';

export const carryWallet: CarryWallet = {
  connect: connectKukaiForSigning,

  // Never localStorage or the pc:wallet-change event: those repeat the address somebody signed in
  // with, which may not be the wallet that's connected.
  async account() {
    const account = await (await pointCastWallet()).client.getActiveAccount();
    return account ? { address: account.address, network: account.network?.type } : null;
  },

  async forget() {
    await (await pointCastWallet()).clearActiveAccount();
  },

  async contract(address) {
    return (await tezosClient()).wallet.at(address);
  },

  // Taquito remembers the first address it sees, so after a change of wallet the shared toolkit would
  // price the old one. This makes a fresh toolkit on the same node and the same wallet. The node only
  // tries the call out; nothing is signed or sent.
  async fee(params) {
    const asking = new TezosToolkit((await tezosClient()).rpc);
    asking.setWalletProvider(await pointCastWallet());
    const contract = await asking.contract.at(TOKEN_CONTRACT);
    const cost = await asking.estimate.contractCall(contract.methodsObject.transfer(params));
    return cost.suggestedFeeMutez + cost.burnFeeMutez;
  },
};
