// Everything here is read in the visitor's browser: Office Noun's list from this folder and officenoun.xyz, anybody else's from objkt's public index and IPFS.
const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
const num = (n, one, many) => `${n.toLocaleString("en")} ${n === 1 ? one : many || one + "s"}`;
const SHARED = new Set(["KT1RJ6PbjHpwc3M5rw5s2Nbmefwbuwbdxton", "KT1XaCf6gkjFnKg3QmPfn6gep53moMvjkj1E", "KT1AFq5XorPduoYyWxs5gEyrFK6fVjJVbtCj", "KT1LjmAdYQCLBjwv4S2oFkEzyHVkomAf5MrW"]); // one contract, thousands of artists
const token = (c, t) => c === "solana" ? `https://magiceden.io/item-details/${t}` : `https://objkt.com/tokens/${c}/${t}`;
const CIRCLE = "QmNrhZHUaEqxhyLfqoq1mtHSipkWHeT31LNHb1QEbDHgnc"; // the stand-in that thousands of 2021 pieces carry as their small picture
// objkt's picture server turns other sites away, so somebody else's pieces come from the artist's own files on IPFS, and our gifts from where we keep them. No file: the piece shows its name.
const OPEN = /^https:\/\/(?:cdn\.jsdelivr\.net|officenoun\.xyz|pointcast\.xyz|nounsmoney\.xyz)\/[\w./%@+-]+$/;
const file = (u) => { const m = /^ipfs:\/\/(?:ipfs\/)?([\w./-]+)$/.exec(u || ""); return m ? (m[1].startsWith(CIRCLE) ? "" : "https://ipfs.filebase.io/ipfs/" + m[1]) : OPEN.test(u || "") || /^data:image\//.test(u || "") ? u : ""; };
const json = async (url, init) => { const r = await fetch(url, init); if (!r.ok) throw new Error(String(r.status)); return r.json(); };
let sets = [], office = null, back = 0;

const hung = (p) => ({ name: p.name, by: p.by, at: p.at, url: token(p.c, p.t), pic: `https://officenoun.xyz/wall/art/${p.pic}`, w: p.w, h: p.h, small: `https://officenoun.xyz/wall/small/${p.pic}`, key: p.c + "/" + p.t });

function gaps(set) { // what a set is still missing
  if (set.empty) return set.empty.filter((x) => !set.pieces.some((p) => p.need === x.need));
  if (!set.goal) return [];
  const have = new Set(set.pieces.map((p) => p.name.match(new RegExp(set.goal.match))?.[1]));
  return set.goal.want.filter((x) => !have.has(x)).map((x) => ({ name: set.goal.label + x, line: "Still looking" }));
}
const tally = (set) => set.goal ? `${set.goal.want.length - gaps(set).length} of ${set.goal.want.length}` : set.empty ? `${set.pieces.length} of ${set.empty.length}` : String(set.pieces.length);

function picture(p, small) {
  const said = () => el("span", "said", p.name), first = small ? p.small || p.pic : p.pic || p.big; if (!first) return said(); // a big file is only fetched in a tray somebody opened
  const img = el("img"); img.alt = ""; img.loading = "lazy"; img.decoding = "async"; img.src = first;
  img.onerror = () => { if (p.small && img.src !== p.pic) { img.src = p.pic; return; } img.replaceWith(said()); };
  return img;
}
function slot(set, p) { const s = el("div", "s" + (set.plates ? " plate" : "")); s.append(set.plates ? p.name : picture(p, true)); return s; }

function room() {
  const list = $("trays"); list.replaceChildren();
  for (const set of sets) {
    const miss = gaps(set), all = set.pieces.length + miss.length, box = el("div", "box"), show = all > 8 ? 7 : 8, take = miss.length ? Math.max(show - Math.min(miss.length, 3), 0) : show;
    if (!all) continue;
    const got = set.pieces.slice(0, take); for (const p of got) box.append(slot(set, p));
    const open = miss.slice(0, show - got.length); for (const m of open) box.append(el("div", "s out", m.name));
    const left = all - got.length - open.length; if (left > 0) box.append(el("div", "s rest", "+" + left));
    const item = el("article", "t"), a = el("a"), h = el("h2"); a.href = "#" + set.id;
    h.append(el("b", "", set.name), el("span", "", tally(set))); a.append(box, h); item.append(a, el("p", "", set.say)); list.append(item);
  }
}
function look(set, p) {
  const d = $("piece"), img = d.querySelector("img"), cap = d.querySelector("figcaption"); cap.replaceChildren();
  const src = p.big || p.pic; img.hidden = !src; if (src) { img.src = src; img.alt = p.name; } img.style.imageRendering = p.w && p.w <= 128 ? "pixelated" : "";
  img.onerror = () => { img.hidden = true; };
  cap.append(el("strong", "", p.name)); if (p.by || p.line) cap.append(el("p", "", [p.by && "by " + p.by, p.line].filter(Boolean).join(". ")));
  const a = el("a", "more", "Where it lives"); a.href = p.url; a.target = "_blank"; a.rel = "noopener"; cap.append(a); d.showModal();
}
function tray(set) {
  const box = $("tray"), h = el("h2"), ul = el("ul", "g"), home = el("a", "back", "All the trays"); box.replaceChildren(); home.href = "#";
  h.append(el("b", "", set.name), el("span", "", tally(set))); box.append(home, h, el("p", "", set.say));
  if (set.more) { const p = el("p"), a = el("a", "", set.more[1]); a.href = set.more[0]; p.append(a); box.append(p); }
  for (const p of set.pieces) {
    const li = el("li"), b = el(set.plates ? "a" : "button", set.plates ? "p" : ""), pic = el("div", "pic" + (set.plates ? " plate" : ""));
    if (set.plates) { b.href = p.url; b.target = "_blank"; b.rel = "noopener"; pic.append(p.name); } else { pic.append(picture(p)); b.onclick = () => look(set, p); }
    b.append(pic); if (!set.plates) b.append(el("strong", "", p.name)); if (p.by && !set.plates) b.append(el("i", "", p.by)); li.append(b); ul.append(li);
  }
  for (const m of gaps(set)) {
    const li = el("li", "out"), b = el(m.url ? "a" : "div", m.url ? "p" : ""); if (m.url) b.href = m.url;
    b.append(el("div", "pic", m.name), el("i", "", m.line || "")); li.append(b); ul.append(li);
  }
  box.append(ul);
}
function turn() {
  let id = ""; try { id = decodeURIComponent(location.hash.slice(1)); } catch {}
  const set = sets.find((s) => s.id === id), was = !$("tray").hidden;
  if (set && !was) back = scrollY;
  for (const x of ["trays", "who", "find"]) $(x).hidden = !!set;
  $("both").hidden = !!set || !$("both").childElementCount; $("tray").hidden = !set;
  if (set) { tray(set); scrollTo(0, 0); } else if (was) scrollTo(0, back);
}

async function officeRoom() {
  office = await json("/collections/officenoun.json"); let wall = [], ok = true;
  try { wall = (await json(office.wall)).pieces; } catch { ok = false; }
  const used = new Set(office.sets.flatMap((s) => s.wall || []));
  const list = office.sets.map((s) => ({ ...s, pieces: [...(s.pieces || []), ...(s.wall ? wall.filter((p) => s.wall.includes(p.c)) : s.rest ? wall.filter((p) => !used.has(p.c)) : []).map(hung)] }));
  for (const s of list.filter((x) => x.wallet)) { // fills in by itself when the wallet picks one up
    try {
      const codes = [...new Set(s.empty.map((x) => x.need.split("/")[0]))], held = await json(`https://api.tzkt.io/v1/tokens/balances?account=${s.wallet}&token.contract.in=${codes}&balance.gt=0&select=token`);
      s.pieces = s.empty.flatMap((x) => { const [c, t] = x.need.split("/"), h = held.find((b) => b.contract.address === c && (!t || b.tokenId === t)); return h ? [{ ...x, by: "PointCast", url: token(c, h.tokenId), pic: file(h.metadata?.displayUri || h.metadata?.thumbnailUri) }] : []; });
    } catch {}
  }
  return { list, ok };
}
const QL = "https://data.objkt.com/v3/graphql", Q = "query($w:String!){token_holder(where:{holder_address:{_eq:$w},quantity:{_gt:0}},order_by:{last_incremented_at:desc_nulls_last},limit:500){token{name fa_contract token_id thumbnail_uri display_uri content_rating flag fa{name} creators{creator_address holder{alias}}}}}";
async function theirRoom(who) {
  let address = who;
  if (/\.tez$/i.test(who)) address = (await json(`https://api.tzkt.io/v1/domains?name=${encodeURIComponent(who.toLowerCase())}&select=address`))[0]?.address; // [{ address: "tz1…" }]
  if (!/^(tz[1-4]|KT1)[1-9A-HJ-NP-Za-km-z]{33}$/.test(address || "")) return null;
  const got = await json(QL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ query: Q, variables: { w: address } }) });
  if (!got.data) throw new Error("objkt");
  const groups = new Map(), people = new Set(), held = new Set(); let count = 0;
  for (const { token: t } of got.data.token_holder) {
    if (t.content_rating === "mature" || (t.flag && t.flag !== "none") || !t.name) continue;
    const c = t.fa_contract, makers = t.creators || [], maker = makers.length === 1 ? makers[0] : null, by = maker?.holder?.alias || "";
    makers.forEach((m) => people.add(m.creator_address)); held.add(c + "/" + t.token_id); count++;
    const shared = SHARED.has(c), id = shared && maker ? maker.creator_address : c, name = shared && maker ? by || "Somebody without a name" : t.fa?.name || "No name on the box";
    if (!groups.has(id)) groups.set(id, { id, name, say: "", pieces: [], c });
    groups.get(id).pieces.push({ name: t.name, by, url: token(c, t.token_id), pic: file(t.thumbnail_uri), big: file(t.display_uri) || file(t.thumbnail_uri) });
  }
  const list = [...groups.values()].sort((a, b) => b.pieces.length - a.pieces.length), big = list.filter((g) => g.pieces.length > 1), one = list.filter((g) => g.pieces.length === 1).flatMap((g) => g.pieces);
  if (one.length) big.push({ id: "one-of-each", name: "One of each", say: "", pieces: one });
  return { list: big, count, people, held, full: got.data.token_holder.length === 500 };
}
function together(theirs, room) { // what they and the office both like
  const same = room.list.flatMap((s) => s.pieces).filter((p) => p.key && theirs.held.has(p.key)), names = [...new Set(Object.entries(office.artists).filter(([a]) => theirs.people.has(a)).map(([, n]) => n))], box = $("both");
  box.append(el("h2", "", names.length ? `You and the office both collect ${num(names.length, "artist")}` : "You and the office don’t collect any of the same artists yet"));
  if (names.length) box.append(el("p", "", names.slice(0, 12).join(", ") + (names.length > 12 ? `, and ${names.length - 12} more` : "") + "."));
  if (same.length) box.append(el("p", "", `You both own ${same.slice(0, 4).map((p) => p.name).join(", ")}${same.length > 4 ? `, and ${same.length - 4} more` : ""}.`));
}

async function start() {
  const who = (new URLSearchParams(location.search).get("who") || "").trim().slice(0, 60);
  try {
    if (!who || /^officenoun(\.tez)?$/i.test(who)) {
      const { list, ok } = await officeRoom(); sets = list; const all = list.flatMap((s) => s.pieces);
      $("count").textContent = ok ? `${num(all.length, "piece")} from ${num(new Set(all.map((p) => p.by).filter(Boolean)).size, "maker")}, in ${list.length} trays. An office run by AIs bought them, mostly for small change.` : "The Tezos trays wouldn’t open just now. Try again in a minute.";
    } else {
      $("wallet").value = who; $("face").hidden = true; $("name").textContent = /\.tez$/i.test(who) ? who : who.slice(0, 6) + "…" + who.slice(-4); document.title = $("name").textContent + " — Collections — PointCast";
      const home = await officeRoom().catch(() => null), theirs = await theirRoom(who);
      if (!theirs) { $("count").textContent = "We couldn’t find that wallet. Check the spelling, or paste the address that starts with tz."; return; }
      sets = theirs.list; $("count").textContent = theirs.count ? `${theirs.full ? "The newest " : ""}${num(theirs.count, "piece")} from ${num(theirs.people.size, "maker")}. Copy this page’s address to show somebody.` : "There’s no art in this wallet yet.";
      if (home && theirs.count) together(theirs, home);
    }
    room(); turn();
  } catch { $("count").textContent = "The trays wouldn’t open just now. Try again in a minute."; }
}
$("shut").onclick = () => $("piece").close(); $("piece").onclick = (e) => { if (e.target === $("piece")) $("piece").close(); };
addEventListener("hashchange", turn); start();
