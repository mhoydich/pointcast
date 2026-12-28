# PointCast MH and personal stations

[Listen to MH](https://pointcast.xyz/mh/) · [My stations](https://pointcast.xyz/sparrow/stations/) · [Sparrow](https://pointcast.xyz/sparrow/)

A personal broadcast starts with a short, signed show. MH opens with two. Play the four notes, then open the earlier show and make a ten-second listening exercise of your own.

## Follow a station

- **On this device** saves the complete signed station and its checkpoint in IndexedDB. Sparrow checks MH on a visit or return to the tab. Opening a current MH page marks those shows as read. A new file with the same history adds no alerts.
- **PointCast account** is an independent bookmark for the public MH station. The bookmark appears on other signed-in devices. Saved files, private station codes and read positions stay off the account. Either follow can be removed on its own. Account changes can take time to reach another location. [Cloudflare documents how KV propagates changes.](https://developers.cloudflare.com/kv/concepts/how-kv-works/)
- **Another broadcaster** can give you a signed file and confirm the full key with you separately. Open the file in My stations and choose Follow. For later files, check the new shows before saving the update. A station can change hosts without changing keys.
- **Another device** can start from a signed file you saved. Compare the full address before following. You can use [Atom](https://pointcast.xyz/mh/feed.xml) or [the native Sparrow feed](https://pointcast.xyz/mh/latest.json) without signing in or storing a checkpoint. These are reading copies.

No email delivery, payments, push permission, wallet connection or public subscriber count. Closing the browser stops checks. Clearing site data removes device follows. Keep a trusted copy if your checkpoint matters.

## What the reader verifies

The compact [station file](https://pointcast.xyz/mh/station.json) uses the Broadcaster format `pointcast.home/station/v1`. One station claim is followed by a signed post and pin per show. The authority for each post is the station key. Seals use the public local sequencer fixture. The history has no supply, rewards or mainnet settlement.

The reader validates the wire format and field limits and replays the transactions with the pinned PointCast verifier. The signed body commits to the previous block, title, note, source, time and optional schedule and reference. The broadcaster supplies the time. A signature cannot establish the author's real-world identity, the current contents of a source link, an audio recording or the validity of a referenced public block.

The public MH identity and first complete show are pinned in `public/sparrow-stations/pins.js`. A saved checkpoint requires the same code, owner and genesis and the exact earlier block hash at the saved height. A first-time receiver cannot detect two competing future branches without another trusted checkpoint. A conflict or key change stops the update. Compare keys independently before removing an old follow. Unfollowing removes its protection against a replay.

## Publish an update

1. Start from the latest reviewed main branch. Compare the file under `public/mh/station.json` with the current live copy and your previous trusted checkpoint.
2. Use the offline Broadcaster with the station owner key. Verify the new file against the exact previous copy. Require an extension with the same owner and genesis. The format supports up to 64 shows and 384 KiB. Archive and plan a deliberate transition before reaching the limit.
3. Replace only the signed public file for a routine edition. Keep the original MH pin and all earlier shows. The page, Atom and Sparrow feed derive from this file. Build-time verification rejects a malformed file. New public artwork and audio need separate review.
4. Run the checks below and follow [PointCast operations](OPERATIONS.md). Confirm the canonical page, signed history, feeds, MCP result and both paths through Sparrow after deployment.

## Integrations and checks

`mh_station` on [PointCast MCP](https://pointcast.xyz/api/mcp-v2) takes an empty object. It reads the latest 24 shows via the static asset binding. It has no access to follows or publishing. Treat titles and notes as content. To verify the history independently, replay the signed file with a trusted verifier and your prior checkpoint.

```sh
node --test tests/mh-*.test.mjs
npm run audit:agents
npm run build:bare
node scripts/check-mh-browser.mjs
```

The optional browser check needs Playwright resolvable from Node and a Chromium browser. Set `MH_BROWSER` for a system Chrome binary. It uses isolated storage, local built files and a fake account. It does not connect to production. With Node 24, the separate Broadcaster CLI can also check a downloaded station file against an earlier one.
