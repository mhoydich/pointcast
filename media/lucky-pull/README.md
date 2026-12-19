# Lucky Pull graphics

The page at /lucky-pull/ reads `manifest.json` from this folder on the main branch and shows whatever it lists.

- `marquee`: one banner per machine, keyed by machine id (`free`, `froggos`, `skeles`, `dozen`, `neonz`, `gogos`, `ottez`). 1200x400, WebP or PNG, 150 KB or less.
- `cardBack`: one square image shown on the card while a machine is loading. 1000x1000.
- `social`: 1200x630 share image (not wired to the page yet).

Values are file names in this folder, for example `"froggos": "froggos-marquee.webp"`.

Rules: original art only. Do not copy characters, logos or art from Froggos, Skeles, Tez Dozen, NEONZ, GOGOs or Ottez. Whole Nouns from the CC0 Nouns assets are fine; noggles on their own are not. No prices and no "buy" in any image.

## Tickets (promo NFTs)

`tickets` lists the Lucky Pull poster set in `nfts/`: seven whole Nouns from the CC0 Nouns assets, one per machine. The page shows them in a strip. After a piece is minted, add where it lives so the strip links to it:

```json
{ "id": "froggos", "name": "Froggos machine", "file": "nfts/lucky-pull-froggos.png",
  "links": { "objkt": "https://objkt.com/tokens/KT.../1", "teia": "https://teia.art/objkt/123", "akaswap": "https://akaswap.com/akaobj/456" } }
```

Only links on objkt.com, teia.art and akaswap.com are shown. Mint tickets for the set are on the Loom in #mint-queue.
