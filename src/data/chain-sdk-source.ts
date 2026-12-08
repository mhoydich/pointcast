/**
 * Where the SDK this site serves came from. Written by scripts/sync-chain-sdk.mjs: run it
 * (`node scripts/sync-chain-sdk.mjs`) to move to a newer SDK; do not edit by hand.
 * `node scripts/sync-chain-sdk.mjs --check` and tests/chain-app-sdksync.test.mjs fail when a
 * served copy is not exactly this file.
 *
 * The file is the pointcast-chain repo's sdk/pointcast-chain.js, copied byte for byte (it is
 * not edited and carries no note about the copy; this module is where the provenance lives).
 * `commit` is the repo's HEAD when it was copied; `lastChangedIn` is the last commit that
 * touched the file.
 */
export const SDK_SOURCE = {
  repo: 'pointcast-chain',
  path: 'sdk/pointcast-chain.js',
  commit: '81b2b21',
  commitFull: '81b2b213e43802992729f772789fe2dd66fdf403',
  commitDate: '2026-12-07',
  lastChangedIn: 'bac4e97',
  sha256: 'ffdf21d97aad1491ddf9f96f8a86d8a5c593061a6663ece5cac813fb5470236e',
  bytes: 184141,
  lines: 3956,
  copies: ['public/chain/sdk/pointcast-chain.js', 'public/chain/net/pointcast-chain.js', 'public/chain/first-mints/lib/pointcast-chain.js'],
} as const;

/** The size the pages print, in KB (1 KB = 1,000 bytes, as the file listing shows it). */
export const SDK_KB: number = Math.round(SDK_SOURCE.bytes / 1000);
