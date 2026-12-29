// Portable, versioned data only. No HTML, remote resources, executable programs or wallet state.
// This module also runs in the read-only MCP tool and in Magpie before signing.
import { plot, office, radio } from "./places.js";

export const HOME = "https://pointcast.xyz/towers/";
export const PREFIX = HOME + "#light=";
export const DESIGNS = ["Lighthouse", "Radio mast", "Observatory", "Windmill"];
export const LAMPS = [
  ["Butter", "#ffdb74"], ["Coral", "#ff9475"], ["Mint", "#7ef1cd"],
  ["Sky", "#8ed8ff"], ["Lilac", "#cfb3ff"], ["Rose", "#ffacd1"],
];
export const CALLS = ["13542", "43125", "21035", "54231", "31415", "15253"];
export const FLAGS = ["0066ffff7e3c1800", "183c187eff181818", "0018244281422418", "1824429999422418"];
export const NEW = Object.freeze({
  name: "My light", message: "Come over when the lights come on.", design: 0, lamp: 0,
  call: CALLS[0], flag: FLAGS[0], plots: Object.freeze([radio, office]), link: "", meet: 0,
});
// An unsigned example, available even when there are no public stations yet.
export const NIGHT_SHIFT = Object.freeze({
  name:"The night shift", design:1, lamp:2, flag:"003c427e5a663c00", call:"53021",
  message:"Start at Rhapsody Radio House. Pass the Night light en route to the Office. Can you get a donut and be back in 30 min?",
  plots:Object.freeze([radio, "a4", office, "t3912"]), link:"", meet:0,
});
// Block 0306's entire caption, "12345", doubles as a five-note call.
// This is an ordinary remixable postcard, with no station key or reserved call sign.
export const KEEP_GOING = Object.freeze({
  name:"Keep Going FM", design:1, lamp:2, flag:"0101050515155555", call:"12345",
  message:"Start at Teia Coffee. Pick a record, play five notes and dance to the Office. Swap one stop and pass it on.",
  plots:Object.freeze(["d727996","a8","d589408","d692102",office]), link:"https://pointcast.xyz/b/0306/", meet:0,
});
export const RESET = Object.freeze({
  source: "bulletin", title: "Light Tower · Return to the standard light",
  note: "Restore my station’s standard light. " + HOME + "#default",
});
const utf8 = new TextEncoder();
const badText = /[\p{Cc}\p{Cs}\u061c\u200b\u200e\u200f\u2028-\u202e\u2066-\u2069\ufeff]/u;
export const bytes = text => utf8.encode(text).length;
export function stationCode(value) {
  return typeof value === "string" && /^[a-zA-Z0-9]{1,16}$/.test(value) ? value.toUpperCase() : null;
}

function check(test, message = "This postcard is damaged or uses a different version.") {
  if (!test) throw Error(message);
}

function plain(value, max, field) {
  check(typeof value === "string" && value.trim() === value && !badText.test(value) && Array.from(value).length <= max,
    "Use up to " + max + " plain characters for " + field + ".");
  return value;
}

// Accept ordinary public links or a compact contract/token pair. Never fetch either one.
// Keep token IDs as decimal strings, including uint256s outside the safe integer range.
export function tokenLink(chain, contract, id) {
  check(typeof contract === "string" && typeof id === "string" && /^(0|[1-9][0-9]{0,77})$/.test(id), "Use a decimal token ID.");
  if (chain === "tezos") {
    check(/^KT1[1-9A-HJ-NP-Za-km-z]{33}$/.test(contract), "Enter a Tezos KT1 contract.");
    return "https://objkt.com/tokens/" + contract + "/" + id;
  }
  check((chain === "ethereum" || chain === "base") && /^0x[0-9a-fA-F]{40}$/.test(contract),
    "Enter an Ethereum or Base 0x contract.");
  check(BigInt(id) < 2n ** 256n, "That token ID is too large.");
  return "https://opensea.io/item/" + chain + "/" + contract.toLowerCase() + "/" + id;
}

export function door(value) {
  if (value === "") return "";
  plain(value, 1800, "your link");
  if (/^#?\d{1,4}$/.test(value)) return "https://pointcast.xyz/b/" + value.replace("#", "").padStart(4, "0") + "/";
  const neighbor = /^(?:pc:\/\/)?station\/([a-zA-Z0-9]{1,16})$/i.exec(value);
  if (neighbor) return HOME + "#station=" + stationCode(neighbor[1]);
  const token = /^(?:(tezos|ethereum|base):)?(KT1\w+|0x\w+)[/ ]([0-9]+)$/i.exec(value);
  if (token) return tokenLink(token[1]?.toLowerCase() || (token[2].startsWith("KT1") ? "tezos" : "ethereum"), token[2], token[3]);
  let url;
  try { url = new URL(value); } catch {}
  const message = "Use https://, station/MH, a Block number or a contract/token pair.";
  check(url?.protocol === "https:" && /^https:\/\//i.test(value) && !/[\s\\]/u.test(value) &&
    !url.username && !url.password && !url.port && url.hostname.includes(".") &&
    !/(?:^|\.)(?:localhost|local|internal|lan)$/.test(url.hostname) &&
    !/^\d+\.\d+\.\d+\.\d+$/.test(url.hostname) && !url.hostname.endsWith("."), message);
  check(url.href.length <= 1800, "Choose a shorter web link.");
  return url.href;
}

function fields(card) {
  check(card && typeof card === "object");
  const { name, message, design, lamp, call, flag, plots, link, meet } = card;
  check(plain(name, 36, "the tower name").length > 0, "Give your light a name.");
  plain(message, 120, "the welcome");
  check(Number.isInteger(design) && DESIGNS[design] && Number.isInteger(lamp) && LAMPS[lamp]);
  check(typeof call === "string" && /^[0-5]{5}$/.test(call) && call !== "00000", "Give your call at least one note.");
  check(typeof flag === "string" && /^[0-9a-f]{16}$/.test(flag));
  check(Array.isArray(plots) && plots.length <= 5 && plots.every(p => plot(p)) && new Set(plots).size === plots.length,
    "Choose up to five different buildings.");
  check(Number.isSafeInteger(meet) && (meet === 0 || (meet >= 26297280 && meet < 68374080)), "Choose a valid time before 2100.");
  return [name, message, design, lamp, call, flag, plots, door(link), meet];
}

export function encode(card) {
  return "1." + btoa(String.fromCharCode(...utf8.encode(JSON.stringify(fields(card)))))
    .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decode(payload) {
  check(typeof payload === "string" && payload.length <= 3900 && /^1\.[A-Za-z0-9_-]+$/.test(payload));
  let parts;
  try {
    const raw = atob(payload.slice(2).replace(/-/g, "+").replace(/_/g, "/"));
    parts = JSON.parse(new TextDecoder("utf8", { fatal: true }).decode(Uint8Array.from(raw, s => s.charCodeAt(0))));
  } catch { throw Error("This postcard is unreadable. Ask for a fresh link."); }
  check(Array.isArray(parts) && parts.length === 9);
  const [name, message, design, lamp, call, flag, plots, link, meet] = parts;
  const card = { name, message, design, lamp, call, flag, plots, link, meet };
  check(encode(card) === payload);
  return card;
}

export function announcement(card) {
  const url = PREFIX + encode(card);
  return { title: "Light Tower · " + card.name, note: (card.message ? card.message + " " : "") + url, source: "bulletin" };
}

export function stationDraft(payload) {
  if (payload === "default") return RESET;
  const draft = announcement(decode(payload));
  check(bytes(draft.note) <= 640, "Shorten the welcome or link to fit one 640-byte show.");
  return draft;
}

// A valid postcard by itself is never an identity. Only look up a station light
// after checking its signed packet. A later ordinary broadcast keeps that light.
export function readAnnouncement(show) {
  if (show?.source !== "bulletin" || show.slot != null || show.reference != null ||
    typeof show.note !== "string" || bytes(show.note) > 640) return null;
  if (show.title === RESET.title && show.note === RESET.note) return { reset: true };
  const pos = show.note.lastIndexOf(PREFIX);
  if (pos === -1) return null;
  try {
    const payload = show.note.slice(pos + PREFIX.length), card = decode(payload);
    const exact = announcement(card);
    if (show.title === exact.title && show.note === exact.note) return { card, payload };
  } catch { /* A malformed or edited note is still an ordinary show. */ }
  return null;
}

export function stationLight(shows) {
  for (let i = shows.length - 1; i >= 0; i--) {
    const post = readAnnouncement(shows[i]);
    if (post) return { ...post, index: i };
  }
  return null;
}

export function standard(code) {
  check(stationCode(code) === code && !!code);
  let seed = 0;
  for (const letter of code) seed = (seed * 33 + letter.charCodeAt(0)) >>> 0;
  return { name: code, message: "", lamp: code === "MH" ? 0 : seed % LAMPS.length,
    design: code === "MH" ? 0 : (seed >>> 2) % DESIGNS.length, call: code === "MH" ? "42031" : CALLS[seed % CALLS.length],
    flag: FLAGS[(seed >>> 4) % FLAGS.length], plots: [], link: "", meet: 0 };
}

export function describe(card) {
  return [card.name, card.message, DESIGNS[card.design] + " · " + LAMPS[card.lamp][0] + " · " + card.call,
    "Flag " + card.flag, ...card.plots.map(id => plot(id).name + " (" + id + ")"),
    card.link, card.meet ? new Date(card.meet * 60000).toISOString() + " · 30 min" : ""].filter(Boolean).join("\n");
}

export function calendar(card, now = Date.now(), code = null) {
  fields(card);
  check(card.meet > 0 && (code === null || (code && stationCode(code) === code)));
  const date = ms => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const safe = s => s.replace(/[\\,;]/g, m => "\\" + m);
  const fold = line => {
    let count = 0, out = "";
    for (const ch of line) {
      if (count + bytes(ch) > 75) { out += "\r\n "; count = 1; }
      out += ch;
      count += bytes(ch);
    }
    return out;
  };
  // Static reminder only. No attendees, remote calendars, alarms, or injected links.
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//PointCast//Light Towers//EN", "BEGIN:VEVENT",
    "UID:light-" + (code ? code + "-" : "") + card.meet + "-" + card.flag + "-" + card.call + "@pointcast.xyz", "DTSTAMP:" + date(now),
    "DTSTART:" + date(card.meet * 60000), "DTEND:" + date((card.meet + 30) * 60000),
    "SUMMARY:" + safe("Open house · " + card.name), "URL:" + (code ? HOME+"#station="+code : PREFIX+encode(card)), "END:VEVENT",
    "END:VCALENDAR", ""].map(fold).join("\r\n");
}
