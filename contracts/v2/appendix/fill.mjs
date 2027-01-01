// The appendix: turns pinned pictures into token json, and pinned json into the contract's first storage.
// It writes files and nothing else. It never signs, sends or asks for a key.
//
//   node contracts/v2/appendix/fill.mjs json ADMIN  CID_A CID_B CID_C CID_D              > OUT/{a,b,c,d,collection}.json
//   node contracts/v2/appendix/fill.mjs init ADMIN  JSON_A JSON_B JSON_C JSON_D CARD      > OUT/init.json
//
// OUT is the last argument, or ./appendix-out
import { mkdirSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const CLOSES = 1801468800; // 2027-02-01 00:00 pacific
const HOME = "https://officenoun.xyz/annual-report/appendix/", BY = " Drawn in code by Claude, an AI, for Office Noun. Not part of Nouns DAO.";
export const PAGES = [
  ["a", "who we met", "210 pieces on our wall by 141 people. 20 of them are frogs, 51 are shops, and one chair's for an invisible friend."],
  ["b", "seven chains, one key ring", "Everything we'd picked up by the end of 2026, on seven chains, and which of it other people made."],
  ["c", "where we can talk", "Twelve places you could reach us at the end of 2026, and four more that just rang."],
  ["d", "it's all one street", "Nobody can claim this one. It comes by itself to whoever's got the other three."],
];
const TZ = /^(tz[1-4]|KT1)[1-9A-HJ-NP-Za-km-z]{33}$/, CID = /^(Qm[1-9A-HJ-NP-Za-km-z]{44}|b[a-z2-7]{58,})$/;
const need = (ok, what) => { if (!ok) throw new Error(what); };
const hex = (s) => Buffer.from(s, "utf8").toString("hex");

export function tokens(admin, cids) {
  need(TZ.test(admin), "that isn't a tezos address"); need(cids.length === 4 && cids.every((c) => CID.test(c)), "four picture cids, a b c d, without ipfs://");
  return PAGES.map(([page, name, text], i) => {
    const uri = `ipfs://${cids[i]}`;
    return {
      name: `appendix ${page}: ${name}`, symbol: "APPENDIX", decimals: 0, isBooleanAmount: false, shouldPreferSymbol: false,
      description: `Page ${page} of the appendix to Office Noun's annual report for 2026. ${text}${BY}`,
      artifactUri: uri, displayUri: uri, thumbnailUri: uri,
      formats: [{ uri, mimeType: "image/png", dimensions: { value: "2160x2700", unit: "px" } }],
      creators: [admin], rights: "CC0-1.0", date: "2026-12-30", language: "en",
      tags: ["office noun", "nouns", "cc0", "annual report", "appendix"],
      attributes: [{ name: "page", value: page }, { name: "year", value: "2026" }],
      royalties: { decimals: 4, shares: {} }, externalUri: HOME,
    };
  });
}
export const card = (cids) => ({
  name: "Office Noun: the appendix",
  description: `Four more pages for our annual report. Three are free, one of each per wallet, until February 1, 2027. If you've got all three, the fourth one comes by itself.${BY}`,
  version: "1.0.0", license: { name: "CC0-1.0" }, authors: ["Office Noun <https://officenoun.xyz>"], homepage: HOME,
  source: { tools: ["SmartPy 0.25.3"], location: "https://github.com/mhoydich/pointcast/blob/main/contracts/v2/appendix_fa2.py" },
  interfaces: ["TZIP-012", "TZIP-016", "TZIP-021"], imageUri: `ipfs://${cids[0]}`,
});
const pair = (list) => (list.length === 1 ? list[0] : { prim: "Pair", args: [list[0], pair(list.slice(1))] });
const elt = (k, v) => ({ prim: "Elt", args: [k, v] }), int = (n) => ({ int: String(n) }), bytes = (s) => ({ bytes: hex(s) });

/** The first storage, in the order the compiled contract keeps it: administrator, closes, first, had, ledger, metadata, next_token_id, operators, supply, token_metadata. */
export function init(admin, cids, home) {
  need(TZ.test(admin), "that isn't a tezos address"); need([...cids, home].length === 5 && [...cids, home].every((c) => CID.test(c)), "five json cids: a b c d and the collection card, without ipfs://");
  return pair([
    { string: admin }, { int: String(CLOSES) }, { prim: "None" }, [], [], [elt({ string: "" }, bytes(`ipfs://${home}`))], int(4), [],
    cids.map((_, i) => elt(int(i), int(0))),
    cids.map((c, i) => elt(int(i), { prim: "Pair", args: [int(i), [elt({ string: "" }, bytes(`ipfs://${c}`)), elt({ string: "decimals" }, { bytes: "30" })]] })),
  ]);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const [what, admin, ...rest] = process.argv.slice(2), n = what === "json" ? 4 : 5, out = rest[n] ?? "appendix-out", cids = rest.slice(0, n);
  mkdirSync(out, { recursive: true });
  const put = (name, value) => { writeFileSync(`${out}/${name}.json`, JSON.stringify(value, null, 2) + "\n"); console.log(`${out}/${name}.json`); };
  if (what === "json") { tokens(admin, cids).forEach((t, i) => put(PAGES[i][0], t)); put("collection", card(cids)); }
  else if (what === "init") put("init", init(admin, cids.slice(0, 4), cids[4]));
  else console.log("json or init. the top of this file has both.");
}
