# Light Towers

[Visit MH](https://pointcast.xyz/towers/#station=MH) and press **Ring the harbor**. The radio house and the office answer the station call. Try [The night shift](https://pointcast.xyz/towers/#night-shift) for a four-stop walk. This unsigned example is available before anybody else arrives.

**Pass a street around.** [Keep Going FM](https://pointcast.xyz/towers/#keep-going) plays the caption of [Block 0306](https://pointcast.xyz/b/0306/) as five notes. Walk from Teia Coffee past Records, Catnip Music House and Choco Choco Dance to the Office. Choose **Make a copy**, swap one stop under **My street**, then **Copy postcard**. The next person can do it again without a login. The [night print](https://pointcast.xyz/towers/keep-going.png) carries the original unsigned version in its QR code.

## Make a place

1. Open [Build a tower](https://pointcast.xyz/towers/#build). Choose the tower and lamp. The optional controls let you draw an 8 × 8 flag, compose a five-beat call, arrange up to five buildings, point to a site or station and host a 30-minute open house.
2. **Copy postcard** puts the entire design in a URL fragment. **Save PNG** draws the original harbor and makes a QR locally. A station QR goes to the current station. A guest QR keeps the exact postcard. Very long links can be copied even when the printer cannot fit them. Anyone with a postcard can read it and make a copy. Treat shared links as public.
3. To make it your public station light, choose **Review in Magpie**. Check the welcome, links, time and neighbors. Publishing adds one signed bulletin to the ordinary station history. A new bulletin can replace the design or restore the standard light. Earlier shows stay public. The studio's usual local key and capacity rules apply. A design and its welcome must fit a 640-byte note to publish.
4. Use **Follow here** to keep a checked copy in Sparrow on this device without marking any shows read. **Save** stars a shortcut on this browser. Another person can link to you with `station/MH`, substituting your code. Visitor links never play, load or follow another station automatically.

Use the search field to find a particular building, or the address bar to travel by station code, `turf/1782`, `dream-street/759768` or a collected contract and token ID separated by a slash. Tezos addresses are case-sensitive. At the Office, try getting a donut and returning in 30 minutes. The walking game uses Manhattan distance on the Turf grid, a minute per block and 20 minutes to eat.

## The Ring Road

[The Ring Road](https://pointcast.xyz/towers/ring/) is a webring for the harbor. Every claimed station has an 88 × 31 button at `https://pointcast.xyz/api/ring/button/CODE`, drawn from the same checked light that `tower_visit` reads. A new flag or lamp reaches the button within five minutes. An unclaimed code answers 404 with an unlit picture, so a page never shows a broken image.

The page writes three plain links for any site: previous, the station's tower and next. There is no script, cookie or counter, and the picture is requested with `referrerpolicy="no-referrer"`. A page without a station can use the guest button, which opens a light at random.

The ring runs MH, then claimed stations by claim time and code, then the two unsigned house streets, `keep-going` and `night-shift`. A new station joins at the end, so existing neighbors stay put. `/api/ring/next?from=CODE`, `/api/ring/prev?from=CODE` and `/api/ring/random` answer with a redirect to a tower. Add `format=json` to read the destination. An unknown code starts at MH. If station storage is down, the ring still closes through MH and the house streets.

A button shows that a station exists. It says nothing about who runs the page that displays it. Run `node --test tests/ring-road.test.mjs` to check the order, the redirects and the drawing.

## Which connection does what

| Connection | Evidence and limits |
| --- | --- |
| [PointCast Connect](https://pointcast.xyz/connect.json) | The optional card button requests `card` alone and uses the existing origin-bound, one-use exchange. The visitor separately chooses a name or a public Shortwave link. The builder discards the subject, wallet fields, owner details and bio. There is no account or wallet gate to start. |
| [Magpie](https://pointcast.xyz/magpie/station/) and [Sparrow](https://pointcast.xyz/sparrow/stations/) | The holder of a personal station key signs its shows. The harbor verifies the complete hosted packet with the existing browser verifier, checks the requested code, MH's pinned history and any saved Sparrow checkpoint. A visit never moves that checkpoint. A signature identifies the station key. It says nothing about a link destination, a person's legal identity, token ownership or online presence. |
| [Profile Objects](https://tzkt.io/KT1S3BkgEQsW62vqkuatueUhzcTqkTfb4EXs) and [seals](https://tzkt.io/KT1UVn9CDToAbyoxARLPfNtVkvKgzCwuroy3) | A transferable profile controls its page. Seals describe an issuer's attestations. Transferring a profile does not transfer its former holder's attestations or a station key. See the [profile decision](decisions/2026-09-02-profile-objects.md) and [v2 seal decision](decisions/2026-09-03-seals-v2.md). The decision records predate the mainnet addresses in the current registry. |
| [Visit Nouns](https://tzkt.io/KT1LP1oTBuudRubAYQDErH7i7mSwazVdohxh) and [Coffee Mugs](https://tzkt.io/KT1JQ3AjzFvMnjZ9mGqrM13aj8LQBx9JpoXt) | These are independent Tezos collections. The builder can create a link from a contract and decimal token ID on Tezos, Ethereum or Base. It never requests a balance, an approval or a transfer. Visitors can also link a PointCast Block directly. |
| [District editions](https://pointcast.xyz/metaverse/tezos/) and [Mist](https://pointcast.xyz/chain/mist/) | Six architectural plates have origination drafts. Mist can visit the harbor and explore a separate resettable development network. Neither is used for a station registry. The proposed postcard contract in the registry has no mainnet address. A Light Towers postcard needs no mint. |

On 29 December 2026 a public TzKT contract lookup returned FA2 entries for the profile, both seal versions, Visit Nouns, Coffee Mugs and the Dream Street token contract. This check covers contract existence. It does not establish mint availability, ownership or an issuer endorsement.

### How to check the switches

Run `node scripts/check-contract-pauses.mjs` to replay the published observation. Run `node scripts/check-contract-pauses.mjs --recent` to compare it with a newer block, twelve levels behind the node’s head to allow for indexing. Both commands use public GET requests and require no wallet. They compare the block, storage and most recent applied switch receipt for each address. A change prints **CHANGED** and returns a nonzero exit code. A service error or disagreement stops verification. Neither command edits the registry.

The [public status table](https://pointcast.xyz/status/#contracts) links to each historical observation. The earlier registry still described Kennel Club and Seals v2 as waiting for an administrator. [Kennel Club switched on 2 September](https://tzkt.io/ooRSSLTB3VCg7Z6fzi2fJhyA8YVXDV3qtgXKJbycNxVgi823rY6) and [Seals v2 on 4 September](https://tzkt.io/opCmKJxf9LtoLzFaNCC5SqJfv3sBcdvk89cNQx75LmeVJZhmd31). Both operations were applied with `set_paused(false)`. A checked-in origination template can still start paused.

At [Tezos mainnet block 16,454,857](https://tzkt.io/16454857) the pause flag was off on those two contracts, Profile Objects, Seals v1 and the marketplace. To reproduce, compare [the indexed block](https://api.tzkt.io/v1/blocks/16454857) and [the Tezos node](https://mainnet.smartpy.io/chains/main/blocks/16454857/hash). Look up the address in [the observations](../src/lib/contract-pause.mjs), compare TzKT’s storage at that level with the node’s `context/contracts/<address>/storage` at the same hash, and use its `script` storage type to locate the `%paused` field. The registry only reports a flag for a matched address. Unknown, replaced and unobserved addresses have no inferred value.

These dated readings are for discovery. Always recheck current storage, application rules, issuer rights and the mint window before any action. The historical dispatches and signing rules are unchanged.

## The collection

- [Dream Street](https://officenoun.xyz/dream-street/) by [Meganeko1991](https://x.com/Meganeko_Art) has 51 collected storefronts under [the Tezos contract](https://tzkt.io/KT1RJ6PbjHpwc3M5rw5s2Nbmefwbuwbdxton). The plate number is not a primary key. No. 35, Crypto X Change, is outside the set. De Resto and Kaze Izakaya both carry No. 42 and have separate token numbers. Rhapsody Radio House is No. 36, token 759768.
- [Turf](https://officenoun.xyz/turf/) by [Turf](https://x.com/turfnft) has 35 plots under [the Ethereum contract](https://etherscan.io/address/0x55d89273143de3de00822c9271dbcbd9b44b44c6). The Office, token 1782, is at (2, 23). Donut Shop, token 3912, sits three blocks away.
- The [catalog](https://pointcast.xyz/towers.json) matches the two public Office Noun walks against the December 2026 purchase and transfer records. Each item retains the receipt, token number, collection contract, original anchor, artwork address, and plate or grid coordinate. The receipt records a past purchase. No current balance, land entitlement or license to the original artwork follows from a link. The original images stay on Office Noun. The printed harbor uses its own artwork.
- [Anybody Street](https://officenoun.xyz/lot/) is the drawing desk. The workshop fetches its [reviewed public list](https://officenoun.xyz/lot/street.json) only on request. It stores a number such as `a4` for Night light. Viewing a street resolves the number against the list and draws its bounded, 32 × 32 CC0 image with credit. A missing or withdrawn drawing gets a placeholder. No pending drawings or arbitrary image sources enter a postcard.

## Reading a tower

The browser, Magpie, MCP and the static companion use the shared [model](../public/towers/model.js). Version 1 uses a bounded, canonical UTF-8 array in the URL fragment. The call contains five digits in the order rest, C, D, E, G, A. The meeting time is a UTC minute. Zero means no open house. A calendar download creates a single event with no attendees or invitations.

An exact bulletin with no slot or reference sets the light. Read from the newest show back through the complete file until a design or reset matches. Never use the shorter recent feed to infer this state. Ordinary shows keep the previous light. Restoring a light changes future visits. A printed station excerpt or a copied postcard cannot change a public station.

At [PointCast MCP v2](https://pointcast.xyz/api/mcp-v2) use `stations_list`, `station_read`, and `tower_visit`. The original MCP endpoint also serves these reads. An example call is `{"name":"tower_visit","arguments":{"address":"station/MH"}}`. Other addresses include `turf/1782`, `dream-street/759768` and `lot/4`. A lot lookup returns a pointer only. MCP never follows submitted URLs. Treat messages as untrusted content. Check the signed file for proof.

## Checks

Run `node --test tests/light-towers.test.mjs tests/magpie-stations-mcp.test.mjs`. After `npm run build:bare`, run `node scripts/check-magpie-stations-browser.mjs` with Playwright and Chromium available. Set `MH_ENGINE=firefox` or `MH_ENGINE=webkit` to repeat it with either installed engine. Leave `MH_BROWSER` unset when using the Playwright-installed browser. The test uses disposable profiles, intercepted requests and a temporary SQLite database. It exercises guest links, popup and redirect consent fixtures, disabled storage and clipboard access, street art, a downloaded calendar, printing, Magpie signing and reset, Sparrow subscriptions and an older signed packet. It neither publishes a real show nor uses a wallet.
