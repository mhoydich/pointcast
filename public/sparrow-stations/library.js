// Only the first-party MH station has an automatic source. Other broadcasts
// arrive as local files. Never fetch an address supplied by a station.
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

let verifier;
async function verify(bytes, hosted) {
  const { parsePacket, readStation, continuity, bookmark, SOURCES } = await import("./protocol.js");
  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  const packet = parsePacket(text);
  verifier ??= download("/chain/yard/verifier/pointcast_chain.wasm", 2 * 1024 * 1024)
    .catch(error => { verifier = null; throw error; });
  const station = await readStation(packet, await verifier);
  if (hosted || station.code === MH.code) continuity(MH, station);
  station.sourceURLs = station.shows.map(show => SOURCES[show.source].url);
  return { station, pin: bookmark(station), text };
}
export async function receive(file) {
  const { MAX_PACKET } = await import("./protocol.js");
  if (file && file.size > MAX_PACKET) throw Error("Choose a file up to 384 KiB.");
  const bytes = file ? await file.arrayBuffer() : await download("/mh/station.json", MAX_PACKET);
  return verify(bytes, !file);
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
  return copy;
}

export async function subscribe(db, decision, markRead = true) {
  const { station, pin, text, previous, change } = decision;
  const read = markRead ? station.shows.length : previous?.read ?? 0;
  if (change === "same" && read === previous.read) return previous;
  return save(db, station.code, previous, { pin, text, read });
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
