// Publish a short note to the devnet POSTERS channel with a throwaway key; prints the block height.
// Usage: node scripts/friday-posters/broadcast.mjs "<title>" "<body>"
const K = await import(new URL('../../public/chain/apps/chain-kit.js', import.meta.url));
const api = 'https://pointcast-devnet.mhoydich.workers.dev';
const chain = await K.connectPinned(api, { pinned: 'a720735b473383057ee11e885b2d32e1565470612364f13c0265c1a1c66f4280' });
const key = await K.keyFromSeed(K.newSeedHex());
const tx = await chain.buildPublish({ sender: key.sender, channel: 'POSTERS', title: process.argv[2], body: process.argv[3] });
const done = await K.signAndSend(chain, key, tx);
console.log(done.height, done.txHash);
