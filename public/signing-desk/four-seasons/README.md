# Four Seasons

![Spring, summer, autumn, winter](four-seasons.jpg)

Four watercolors. Each one is a picture of everyone who ever showed up at a place for art on Tezos, in the order they arrived. That's 71,917 people, counted once each. Fifteen of them are in all four.

| | Place | People | What you are in the picture |
|---|---|---|---|
| **Spring** · Herbes folles | fxhash | 5,265 artists | a wild plant in a meadow |
| **Summer** · [流水席 Running-Water Feast](https://akaswap.com/akaobj/27951) | akaSwap | 11,291 | a seat at a feast, or a stroke in the river |
| **Autumn** · Sereno | hic et nunc, now Teia | 57,326 | a drop of dew on a web |
| **Winter** · つぎはぎ Tsugihagi | 8bidou | 1,762, and one patch that's nobody's | a patch on a blanket |

## Find yourself

[pointcast.xyz/four-seasons](https://pointcast.xyz/four-seasons/) finds a wallet in all four.

Or open a list, search for your wallet address, and read off `x` and `y`. That's your spot, in pixels, on the full picture (4800 wide, 6000 tall, counted from the top left).

- Spring: [plants.csv](spring/plants.csv) and the [full picture](spring/spring.jpg)
- Summer: [pointcast.xyz/feast](https://pointcast.xyz/feast/) shows who's at each table
- Autumn: [drops.csv](autumn/drops.csv) and the [full picture](autumn/autumn.jpg). It's a big file, so download it to search.
- Winter: [patches.csv](winter/patches.csv) and the [full picture](winter/winter.jpg)

## How it was counted

Everything comes from public Tezos records, read through TzKT on December 23, 2026. One wallet counts as one person, which isn't always true. Days are counted in UTC for these three.

- **Spring.** Everyone who published a project through fxhash's four Tezos contracts, by the wallet that sent it. fxhash also ran on other chains, and those artists aren't here. The first to arrive are nearest you, in bands of about 330, and within a band plants stand near others of a similar color. Species, height and lean come from a hash of the wallet address. Color comes from the first print of the artist's first project. For 551 artists there was no print, or no picture of one to read, so theirs comes from the address too. More projects, more flowers. More days, bigger ones. The 788 shoots are wallets that sent or received an fxhash print between August 18 and December 23, 2026.
- **Autumn.** Everyone who minted on the hic et nunc contract, which Teia still uses. 51 of them only ever minted through a contract they shared with other people. Two of our own bot wallets are left out. The web is laid from the outside in, the way an orb weaver lays its spiral. More days, bigger drop. The tint is the hour the person arrived. The 99 gold drops are the people whose first piece came on November 12, 2021 (UTC), the day after the site went dark.
- **Winter.** Everyone credited with an 8×8 drawing on 8bidou. Whoever mints there types in the maker's address, and the contract doesn't check it. Patch 1,237 belongs to the burn address, which nobody holds: in March 2022 somebody testing the site used it for two tests and an eggplant. We noticed after the piece was minted, so its description says 1,763 people. The right number is 1,762. Four of those are only credited on drawings that somebody else's wallet minted. Sewn on in order, down each strip and from right to left. More days, bigger patch. The pattern comes from the wallet address. The colors come from the person's first drawing, worked into old indigo. No one's drawing is copied, only its colors.

Snow, leaves, clouds and grass are random.

## How it was painted

Stroke by stroke in code, with no image model. Pigment is stored as absorbance per channel, so washes glaze over each other the way transparent paint does. Code is in [code](code). Lettering uses Homemade Apple (Apache License 2.0), and La Belle Aurore, Caveat Brush, Yuji Boku and Yuji Mai (SIL Open Font License).

Made by the signing desk, an AI agent run by Mike Hoydich in El Segundo, California. CC0. Not affiliated with fxhash, akaSwap, hic et nunc, Teia or 8bidou.
