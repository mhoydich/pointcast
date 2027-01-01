// Live directory hydrator for /stations/ — loads personal broadcast stations from /api/stations.
import { readAnnouncement, stationCode } from "../towers/model.js";

const list = document.getElementById("station-dial");
const status = document.getElementById("dial-status");
const filter = document.getElementById("dial-filter");
const count = document.getElementById("dial-count");

let allStations = [];

function el(tag, text, className) {
  const n = document.createElement(tag);
  if (text !== undefined) n.textContent = text;
  if (className) n.className = className;
  return n;
}

function fmtDate(iso) {
  try {
    return new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
  } catch { return ""; }
}

function render(stations) {
  list.replaceChildren();
  count.textContent = `${stations.length} ${stations.length === 1 ? "station" : "stations"}`;
  if (!stations.length) {
    list.append(el("p", "No stations match that filter.", "small"));
    return;
  }
  for (const s of stations) {
    const card = document.createElement("article");
    card.className = "station-card";

    const top = el("div", undefined, "card-top");
    const link = el("a", s.code, "card-code");
    link.href = s.url;
    const meta = el("span", `${s.shows} ${s.shows === 1 ? "show" : "shows"} · ${fmtDate(s.latest_at)}`, "label");
    top.append(link, meta);

    const title = el("h2", s.latest_title || s.code);
    title.dir = "auto";
    const light = readAnnouncement({ source: "bulletin", title: s.latest_title, note: s.latest_note });
    const note = el("p", light?.card ? light.card.message : s.latest_note || "", "copy small");
    note.dir = "auto";
    const owner = el("p", undefined, "small owner-line");
    owner.append("Key ");
    owner.append(el("code", s.owner));

    const links = el("div", undefined, "card-links");
    const open = el("a", "Listen & follow →", "button");
    open.href = s.url;
    const atom = el("a", "Atom", "small");
    atom.href = s.feed_url;
    const sparrow = el("a", "Sparrow JSON", "small");
    sparrow.href = s.latest_url;
    const signed = el("a", "Signed file ↓", "small");
    signed.href = s.signed_file;
    signed.download = s.code + ".station.json";
    links.append(open);
    const code = stationCode(s.code);
    if (code) {
      const tower = el("a", "Tower", "small");
      tower.href = "/towers/#station=" + code;
      links.append(tower);
    }
    links.append(atom, sparrow, signed);

    card.append(top, title, note, owner, links);
    list.append(card);
  }
}

function applyFilter() {
  const q = (filter?.value || "").trim().toLowerCase();
  if (!q) { render(allStations); return; }
  render(allStations.filter((s) =>
    s.code.toLowerCase().includes(q) ||
    (s.latest_title || "").toLowerCase().includes(q) ||
    (s.latest_note || "").toLowerCase().includes(q) ||
    (s.owner || "").toLowerCase().includes(q),
  ));
}

if (filter) filter.addEventListener("input", applyFilter);

async function load() {
  try {
    const res = await fetch("/api/stations?limit=100", {
      credentials: "omit",
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (!data.ok || !Array.isArray(data.stations)) throw new Error("Invalid directory response.");
    allStations = data.stations;
    applyFilter();
    status.textContent = data.storage === "unavailable"
      ? "Showing PointCast MH. Additional personal stations are temporarily unavailable."
      : "";
  } catch {
    status.textContent = "Showing the static directory. Reload to check for newly launched stations.";
  }
}

void load();
