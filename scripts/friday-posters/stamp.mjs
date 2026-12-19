// Stamp a manifest's SHA-256 on the PointCast devnet with a throwaway key; writes receipt.json.
// Usage: node scripts/friday-posters/stamp.mjs <manifest.json> <receipt.json> "<note>"
import { readFileSync, writeFileSync } from 'node:fs';
const root = new URL('../../public/chain/apps/', import.meta.url);
const K = await import(new URL('chain-kit.js', root)); const N = await import(new URL('notary.js', root));
const api = 'https://pointcast-devnet.mhoydich.workers.dev';
const pinned = 'a720735b473383057ee11e885b2d32e1565470612364f13c0265c1a1c66f4280';
const [, , file, out, note] = process.argv;
const h = await N.hashFile(new Uint8Array(readFileSync(file)));
const chain = await K.connectPinned(api, { pinned }); const net = K.makeNet(api);
const key = await K.keyFromSeed(K.newSeedHex());
const r = await N.stampHash({ chain, net, key, sha256: h.sha256, bytes: h.bytes, name: 'manifest.json', note });
writeFileSync(out, JSON.stringify(r.receipt, null, 2) + '\n');
console.log(r.height, r.txHash, key.sender);
