// First-party hosted stations (MH and /s/<CODE>/) plus local station files.
// Never fetch an address supplied inside a station file.
import { MH } from "./pins.js";

const storeName = "subscriptions";
export function openLibrary() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("sparrow-home-stations-v1", 1);
    req.onupgradeneeded = () => req.result.createObjectStore(storeName);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(Error("Close other station tabs and try again."));
    req.onsuccess = () => {
      const db = req.result;
      db.onversionchange = () => db.close();
      resolve(db);
    };
  });
}

export async function lookup(db, code) {
  const store = db.transaction(storeName).objectStore(storeName);
  return new Promise((resolve, reject) => {
    const read = code ? store.get(code) : store.getAllKeys();
    read.onsuccess = () => resolve(read.result ?? null);
    read.onerror = () => reject(read.error);
  });
}

// Each decision belongs to a specific version, even after an unfollow and
// re-follow of the same file. Compare and write in one IndexedDB transaction.
export async function save(db, code, expected, next) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readwrite");
    const store = tx.objectStore(storeName);
    const read = store.get(code);
    let error, result;
    tx.oncomplete = () => resolve(result);
    tx.onabort = () => reject(error || tx.error || Error("Could not save the station."));
    read.onsuccess = () => {
      try {
        const current = read.result ?? null;
        if ((current?.revision ?? null) !== (expected?.revision ?? null)) {
          throw Error("Your subscriptions changed in another tab. Reload and try again.");
        }
        if (next) {
          result = { ...next, revision: crypto.randomUUID() };
          store.put(result, code);
        } else {
          result = null;
          store.delete(code);
        }
      } catch (problem) { error = problem; tx.abort(); }
    };
  });
}

async function download(path, limit) {
  const response = await fetch(path, { credentials: "omit", cache: "no-cache", redirect: "error",
    referrerPolicy: "no-referrer", signal: AbortSignal.timeout(15000) });
  if (!response.ok || !response.body) throw Error("Station download unavailable. Try again later.");
  const stream = response.body.getReader();
  const bytes = new Uint8Array(limit);
  let offset = 0;
  try {
    for (;;) {
      const { done, value } = await stream.read();
      if (done) return bytes.subarray(0, offset);
      if (offset + value.length > limit) throw Error("The download is larger than expected.");
      bytes.set(value, offset);
      offset += value.length;
    }
  } finally { await stream.cancel().catch(() => {}); }
}

export function hostedPathFor(code) {
  const clean = String(code || "").trim().toUpperCase();
  if (!/^[A-Z0-9]{1,16}$/.test(clean)) throw Error("Invalid station code.");
  return clean === MH.code ? "/mh/station.json" : "/s/" + clean + "/station.json";
}

export function hostedPageFor(code) {
  const clean = String(code || "").trim().toUpperCase();
  if (!/^[A-Z0-9]{1,16}$/.test(clean)) throw Error("Invalid station code.");
  return clean === MH.code ? "/mh/" : "/s/" + clean + "/";
}

let verifier;
async function verify(bytes, checkMhPin) {
  const { parsePacket, readStation, continuity, bookmark, SOURCES } = await import("./protocol.js");
  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  const packet = parsePacket(text);
  verifier ??= download("/chain/yard/verifier/pointcast_chain.wasm", 2 * 1024 * 1024)
    .catch(error => { verifier = null; throw error; });
  const station = await readStation(packet, await verifier);
  if (checkMhPin || station.code === MH.code) continuity(MH, station);
  station.sourceURLs = station.shows.map(show => SOURCES[show.source].url);
  return { station, pin: bookmark(station), text };
}

export async function receive(file) {
  const { MAX_PACKET } = await import("./protocol.js");
  if (file && file.size > MAX_PACKET) throw Error("Choose a file up to 384 KiB.");
  const bytes = file ? await file.arrayBuffer() : await download("/mh/station.json", MAX_PACKET);
  const copy = await verify(bytes, !file);
  if (!file) copy.hosted = true;
  return copy;
}

export async function receiveHosted(code) {
  const { MAX_PACKET } = await import("./protocol.js");
  const clean = String(code || "").trim().toUpperCase();
  const path = hostedPathFor(clean);
  const bytes = await download(path, MAX_PACKET);
  const copy = await verify(bytes, clean === MH.code);
  if (copy.station.code !== clean) {
    throw Error("Downloaded station code does not match " + clean + ".");
  }
  copy.hosted = true;
  return copy;
}

export async function inspect(db, copy) {
  const { continuity } = await import("./protocol.js");
  const previous = await lookup(db, copy.station.code);
  const change = continuity(previous?.pin, copy.station);
  return { ...copy, previous, change };
}

export async function reopen(record, code) {
  const copy = await verify(new TextEncoder().encode(record.text), false);
  const { continuity } = await import("./protocol.js");
  if (copy.station.code !== code || continuity(record.pin, copy.station) !== "same") {
    throw Error("This saved copy no longer matches its checkpoint.");
  }
  copy.hosted = Boolean(record.hosted || code === MH.code);
  return copy;
}

export async function subscribe(db, decision, markRead = true) {
  const { station, pin, text, previous, change } = decision;
  const read = markRead ? station.shows.length : previous?.read ?? 0;
  const hosted = Boolean(decision.hosted || previous?.hosted || station.code === MH.code);
  if (change === "same" && read === previous.read && Boolean(previous.hosted) === hosted) return previous;
  return save(db, station.code, previous, { pin, text, read, ...(hosted ? { hosted: true } : {}) });
}

export async function account(method = "GET", scope) {
  const response = await fetch("/api/me/mh", {
    method, credentials: "same-origin", redirect: "error", cache: "no-store",
    headers: scope ? { "X-PointCast-Account": scope } : {},
    signal: AbortSignal.timeout(10000),
  });
  if (response.status === 409) throw Error("Your account changed. Reload before choosing again.");
  if (response.status === 401) return { signedIn: false };
  if (!response.ok) throw Error("Account subscriptions are unavailable. Please try again later.");
  const result = await response.json();
  if (!result.ok) throw Error("Could not check your PointCast account.");
  return result;
}

export async function accountStations(method = "GET", { scope, code } = {}) {
  const headers = {};
  if (scope) headers["X-PointCast-Account"] = scope;
  const init = {
    method, credentials: "same-origin", redirect: "error", cache: "no-store",
    headers, signal: AbortSignal.timeout(10000),
  };
  if (method !== "GET") {
    headers["Content-Type"] = "application/json";
    init.body = JSON.stringify({ code });
  }
  const response = await fetch("/api/me/stations", init);
  if (response.status === 409) throw Error("Your account or followed station key changed. Reload before choosing again.");
  if (response.status === 401) return { signedIn: false, stations: [] };
  if (!response.ok) throw Error("Account station bookmarks are unavailable. Please try again later.");
  const result = await response.json();
  if (!result.ok) throw Error("Could not check your PointCast account.");
  return result;
}
