// Magpie Station Desk — personal broadcast studio on pointcast.xyz/magpie/station/.
// Signs pointcast.home/station/v1 shows locally using a non-extractable WebCrypto
// Ed25519 key in IndexedDB, verifies every show through the pinned Rust WASM
// verifier, and optionally broadcasts live to /s/<CODE>/ with independent read-back.
import {
  GUIDE_URL, MAX_SHOWS, SOURCES, appendShow, encodePacket, parseGuide,
  readStation, renderOfflineEdition, signPublishProof, studioKey,
} from "./studio-core.js";
import { PREFIX, describe, readAnnouncement, stationDraft, stationLight } from "../towers/model.js";
import { tezosAddress } from "../chain/sdk/pointcast-chain.js";

const $ = (id) => document.getElementById(id);
const set = (id, text) => { const el = $(id); if (el) el.textContent = text; };
const show = (id, active) => { const el = $(id); if (el) el.hidden = !active; };
const byteCount = (text) => new TextEncoder().encode(text).length;
const errorText = (err) => String(err?.message || "Unable to finish.").slice(0, 220);
const stamp = (ms) => new Date(ms).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
const slotTime = (slot) => stamp(slot.start) + " – " + new Date(slot.end).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });

const DB_NAME = "magpie-studio-v1";
const STORE_NAME = "studio";
const CLIP_HANDOFF_KEY = "magpie:selected-clip";
const DRAFT_TITLES = {
  bulletin: "A note from home",
  town: "A walk through town",
  office: "The view from my desk",
  walls: "A minute with the collection",
};

let db = null;
let own = null; // { packet, text, station }
let record = null; // non-extractable WebCrypto key record
let savedTip = null;
let hostedMeta = null; // { code, url, tip_hash, verified_at }
let receipts = [];
let busy = false;
let guide = null;
let slot = null;
let codeCheckSeq = 0;
let codeCheckTimer = null;
let codeState = { code: "", status: "idle", owner: null };
let verifierPromise = null;
let towerHandoff = false;

function openStudioDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE_NAME);
    req.onsuccess = () => {
      const opened = req.result;
      opened.onversionchange = () => opened.close();
      resolve(opened);
    };
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error("Close other Magpie tabs and try again."));
  });
}

function readStudioDb(opened) {
  return new Promise((resolve, reject) => {
    const req = opened.transaction(STORE_NAME).objectStore(STORE_NAME).get("primary");
    req.onsuccess = () => resolve(req.result ?? null);
    req.onerror = () => reject(req.error);
  });
}

function saveStudioDb(opened, expectedTip, next) {
  return new Promise((resolve, reject) => {
    const tx = opened.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const read = store.get("primary");
    let problem;
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(problem || tx.error || new Error("Could not save studio state."));
    read.onsuccess = () => {
      try {
        const current = read.result ?? null;
        if ((current?.tip ?? null) !== expectedTip) {
          throw new Error("Your station changed in another tab. Reload before signing again.");
        }
        if (next === null) store.delete("primary");
        else store.put(next, "primary");
      } catch (err) {
        problem = err;
        tx.abort();
      }
    };
  });
}

async function getVerifierBytes() {
  if (!verifierPromise) {
    verifierPromise = fetch("/chain/yard/verifier/pointcast_chain.wasm", {
      credentials: "omit",
      cache: "force-cache",
      redirect: "error",
      referrerPolicy: "no-referrer",
      signal: AbortSignal.timeout(20000),
    }).then(async (res) => {
      if (!res.ok) throw new Error("Could not load the PointCast verifier.");
      return new Uint8Array(await res.arrayBuffer());
    }).catch((err) => {
      verifierPromise = null;
      throw err;
    });
  }
  return verifierPromise;
}

function feedback(text = "", isError = false) {
  const el = $("feedback");
  el.textContent = text;
  el.toggleAttribute("data-error", isError);
  el.hidden = !text;
}

function selectedSource() {
  return $("compose").elements.source.value;
}

function selectedDestination() {
  return $("compose").elements.destination.value;
}

function downloadBlob(data, filename, mime = "application/json") {
  const blob = data instanceof Blob ? data : new Blob([data], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

function cleanText(raw) {
  return String(raw || "").trim().replace(/[\r\n]+/g, " ").replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u2028-\u202e\u2066-\u2069\ufeff]/g, "");
}

function trimUtf8(str, maxBytes) {
  let out = str;
  while (byteCount(out) > maxBytes && out.length > 0) {
    out = out.slice(0, -1);
  }
  return out.trim();
}

function checkCodeAvailability(rawCode) {
  const code = String(rawCode || "").trim().toUpperCase();
  clearTimeout(codeCheckTimer);
  if (!/^[A-Z0-9]{1,16}$/.test(code)) {
    codeState = { code, status: "invalid", owner: null };
    set("code-availability", "Use 1–16 uppercase letters or digits (A–Z, 0–9).");
    $("code-availability").toggleAttribute("data-error", code.length > 0);
    renderReview();
    return;
  }
  if (own && own.station.code === code) {
    codeState = { code, status: "mine", owner: own.station.owner };
    set("code-availability", hostedMeta?.code === code
      ? "Live on PointCast at /s/" + code + "/"
      : "Signed locally as " + code + ". Ready to broadcast to /s/" + code + "/.");
    $("code-availability").toggleAttribute("data-error", false);
    renderReview();
    return;
  }
  set("code-availability", "Checking " + code + " on PointCast…");
  $("code-availability").toggleAttribute("data-error", false);
  const seq = ++codeCheckSeq;
  codeCheckTimer = setTimeout(async () => {
    try {
      const res = await fetch("/api/stations/" + encodeURIComponent(code), {
        credentials: "omit",
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(8000),
      });
      if (seq !== codeCheckSeq) return;
      if (!res.ok) throw new Error("unavailable");
      const data = await res.json();
      if (seq !== codeCheckSeq) return;
      if (data.reserved) {
        codeState = { code, status: "reserved", owner: data.owner || null };
        set("code-availability", code === "MH"
          ? "MH is the canonical PointCast MH station (/mh/). Pick another code for yours."
          : code + " is reserved on PointCast. Pick another code.");
        $("code-availability").toggleAttribute("data-error", true);
      } else if (data.exists) {
        const myOwner = own?.station.owner || (record ? tezosAddress({ scheme: "ed25519", bytes: record.publicKeyHex }) : null);
        if (myOwner && data.station?.owner === myOwner) {
          codeState = { code, status: "mine", owner: myOwner };
          set("code-availability", code + " belongs to your key on PointCast.");
          $("code-availability").toggleAttribute("data-error", false);
        } else {
          codeState = { code, status: "taken", owner: data.station?.owner || null };
          set("code-availability", code + " is already claimed by " + (data.station?.owner || "another key") + ". Pick another code to host on PointCast, or sign locally.");
          $("code-availability").toggleAttribute("data-error", true);
        }
      } else {
        codeState = { code, status: "available", owner: null };
        set("code-availability", "Available — pointcast.xyz/s/" + code + "/");
        $("code-availability").toggleAttribute("data-error", false);
      }
    } catch {
      if (seq !== codeCheckSeq) return;
      codeState = { code, status: "unknown", owner: null };
      set("code-availability", "Could not check live availability right now. Local signing still works.");
      $("code-availability").toggleAttribute("data-error", false);
    }
    renderReview();
  }, 240);
}

function renderReview() {
  const code = $("code").value.trim().toUpperCase() || "—";
  const srcKey = selectedSource();
  const src = SOURCES[srcKey];
  const title = cleanText($("title").value);
  const note = cleanText($("note").value);
  const dest = selectedDestination();
  const isHosted = dest === "pointcast";

  set("title-count", byteCount(title) + " / 200 bytes");
  set("note-count", byteCount(note) + " / 640 bytes");
  set("review-code", code);
  set("review-source", src.url ? `${src.name} (${src.url})` : `${src.name} (standalone note)`);
  set("review-title", title || "Untitled show");
  set("review-note", note || "(no note)");
  const light = readAnnouncement({ source: srcKey, title, note, slot });
  show("tower-review", !!light);
  show("tower-advice", !!light || towerHandoff);
  if (light) {
    set("tower-preview", light.reset ? "Return to your station’s standard light." : describe(light.card));
    show("see-design", !light.reset);
    if (light.card) $("see-design").href = PREFIX + light.payload;
  }
  // Never silently convert a changed handoff into a public encoded note.
  const editedLight = towerHandoff && !light;
  set("tower-advice", editedLight
    ? "The design changed. Return to the workshop or choose a regular show below."
    : "Keep the title, source and note intact to set this light. Review the decoded design above.");
  if (editedLight) {
    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.className = "text-btn";
    cancel.textContent = "Write a regular show";
    cancel.onclick = regularShow;
    $("tower-advice").append(" ", cancel);
  }
  set("review-slot", slot ? slotTime(slot) : "None");
  show("review-slot-row", !!slot);
  show("clear-slot", !!slot);
  set("review-destination", isHosted
    ? `Local signature + live page at ${location.origin}/s/${code}/`
    : "Local signature only (stays on this device)");
  set("review-audience", isHosted
    ? "Public on PointCast — anyone with the link, Sparrow, Atom, or MCP can read."
    : "Private to this browser until you save and share the file.");
  set("review-permanence", "Append-only signed history (up to 64 shows). Your Ed25519 key stays non-extractable in this browser.");

  const pingRow = $("ping-row");
  if (pingRow) {
    pingRow.hidden = !isHosted;
    if (!isHosted) $("also-ping").checked = false;
  }

  const last = own?.station.shows.at(-1);
  const sameAsLast = Boolean(
    last && last.title === title && last.note === note && last.source === srcKey &&
      JSON.stringify(last.slot) === JSON.stringify(slot),
  );
  const atLimit = (own?.station.shows.length ?? 0) >= MAX_SHOWS;
  const blockedHostedCode = isHosted && (codeState.status === "taken" || codeState.status === "reserved");
  const codeValid = /^[A-Z0-9]{1,16}$/.test(code);

  const btn = $("sign");
  btn.disabled = busy || editedLight || !codeValid || !title || sameAsLast || atLimit || blockedHostedCode;
  if (atLimit) {
    btn.textContent = "64-show archive full";
  } else if (sameAsLast) {
    btn.textContent = "Show already signed";
  } else if (isHosted) {
    btn.textContent = own ? "Sign & broadcast next show →" : "Sign & go live on PointCast →";
  } else {
    btn.textContent = own ? "Sign next show locally →" : "Sign first show locally →";
  }

  set("privacy-note", $("remember").checked
    ? "Your non-extractable signing key and shows stay in this browser so you can broadcast Show #2 later. Station files never contain your private key."
    : "One-session mode: this key disappears when you close the tab. Save your signed file to keep a copy of the shows.");
}

function renderReceipts() {
  const list = $("receipts");
  list.replaceChildren();
  show("receipts-panel", receipts.length > 0 || Boolean(own));
  for (const item of receipts) {
    const li = document.createElement("li");
    li.className = "receipt-item";
    li.dataset.state = item.state;
    const head = document.createElement("div");
    head.className = "receipt-head";
    const label = document.createElement("strong");
    label.textContent = item.label;
    const badge = document.createElement("span");
    badge.className = "receipt-badge";
    badge.textContent = item.badge;
    head.append(label, badge);
    li.append(head);
    const detail = document.createElement("p");
    detail.className = "small";
    detail.textContent = item.detail;
    li.append(detail);
    if (item.href) {
      const a = document.createElement("a");
      a.href = item.href;
      a.textContent = item.linkText || item.href;
      a.rel = "noreferrer";
      li.append(a);
    }
    list.append(li);
  }
}

function renderOwn() {
  const s = own?.station;
  show("station-panel", Boolean(s));
  show("empty-station", !s);
  $("code").readOnly = Boolean(s);
  show("remember-row", Boolean(db) && !savedTip && !s);
  show("keep-here", Boolean(db) && !savedTip && Boolean(s));

  if (!s) {
    renderReview();
    renderReceipts();
    return;
  }

  $("code").value = s.code;
  set("station-code-head", s.code);
  set("station-owner-head", s.owner);
  set("station-count", `${s.shows.length} ${s.shows.length === 1 ? "show" : "shows"} · block ${s.height}`);

  const isSynced = hostedMeta && hostedMeta.code === s.code && hostedMeta.tip_hash === s.tip_hash;
  const liveUrl = `${location.origin}/s/${s.code}/`;
  $("open-tower").href = "/towers/#station=" + s.code;
  show("standard-light", !!stationLight(s.shows)?.card);
  show("live-links", Boolean(hostedMeta && hostedMeta.code === s.code));
  if (hostedMeta && hostedMeta.code === s.code) {
    $("open-live").href = `/s/${s.code}/`;
    $("copy-live").dataset.copy = liveUrl;
    set("live-sync-note", isSynced
      ? `Verified live at ${liveUrl}`
      : `Local history is ahead (block ${s.height}). Broadcast again to update ${liveUrl}.`);
  }
  show("retry-publish", Boolean(!isSynced));
  $("retry-publish").textContent = hostedMeta?.code === s.code ? "Publish update to PointCast →" : "Broadcast this station to PointCast →";

  const showsEl = $("signed-shows");
  showsEl.replaceChildren();
  for (let i = s.shows.length - 1; i >= 0; i--) {
    const item = s.shows[i];
    const postId = s.posts[i];
    const src = SOURCES[item.source];
    const article = document.createElement("article");
    article.className = "signed-show";
    const meta = document.createElement("p");
    meta.className = "label";
    meta.textContent = `№ ${String(i + 1).padStart(2, "0")} · ${src.name} · ${stamp(item.created)}`;
    const h = document.createElement("h3");
    h.dir = "auto";
    h.textContent = item.title;
    article.append(meta, h);
    if (item.note) {
      const p = document.createElement("p");
      p.className = "copy";
      p.dir = "auto";
      const design = readAnnouncement(item);
      p.textContent = design?.card ? describe(design.card) : item.note;
      article.append(p);
    }
    if (item.slot) {
      const sp = document.createElement("p");
      sp.className = "small";
      sp.textContent = "Guide slot · " + slotTime(item.slot);
      article.append(sp);
    }
    const idLine = document.createElement("p");
    idLine.className = "small";
    idLine.textContent = "Post ID: " + postId;
    article.append(idLine);
    showsEl.append(article);
  }

  const dl = $("station-details-dl");
  dl.replaceChildren();
  const rows = [
    ["Station code", s.code],
    ["Owner key (tz1)", s.owner],
    ["Local genesis", s.genesis],
    ["Height", String(s.height)],
    ["Tip hash", s.tip_hash],
    ["State root", s.state_root],
    ["Pinned post", s.posts.at(-1)],
  ];
  for (const [k, v] of rows) {
    const dt = document.createElement("dt");
    dt.textContent = k;
    const dd = document.createElement("dd");
    const c = document.createElement("code");
    c.textContent = v;
    dd.append(c);
    dl.append(dt, dd);
  }

  renderReview();
  renderReceipts();
}

async function persistStudioState() {
  if (!db || !own || !savedTip) return;
  await saveStudioDb(db, savedTip, {
    tip: own.station.tip_hash,
    record,
    packet: own.packet,
    hosted: hostedMeta,
  });
  savedTip = own.station.tip_hash;
}

async function verifyLiveStationReadback(code, expectedText, expectedPostId) {
  const [rawRes, feedRes] = await Promise.all([
    fetch(`/s/${encodeURIComponent(code)}/station.json`, {
      credentials: "omit",
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(12000),
    }),
    fetch(`/s/${encodeURIComponent(code)}/latest.json`, {
      credentials: "omit",
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(12000),
    }),
  ]);
  if (!rawRes.ok || !feedRes.ok) {
    throw new Error("Published, but live read-back returned HTTP " + rawRes.status + "/" + feedRes.status + ".");
  }
  const liveRaw = (await rawRes.text()).trim();
  const liveFeed = await feedRes.json();
  if (liveRaw !== expectedText.trim()) {
    throw new Error("Live station.json did not match the signed bytes yet.");
  }
  if (liveFeed?.station?.pinned_post !== expectedPostId || liveFeed?.blocks?.[0]?.id !== expectedPostId) {
    throw new Error("Live Sparrow feed did not match the latest signed post ID yet.");
  }
  return true;
}

async function publishToPointCast({ alsoPing = false } = {}) {
  if (!own || !record) throw new Error("Sign a show locally first.");
  const { signer } = await studioKey(record);
  const s = own.station;
  const proof = await signPublishProof(signer, {
    origin: location.origin,
    code: s.code,
    tip_hash: s.tip_hash,
    height: s.height,
    timestamp: Date.now(),
  });

  const res = await fetch("/api/stations/" + encodeURIComponent(s.code), {
    method: "PUT",
    credentials: "same-origin",
    redirect: "error",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ packet: own.text, proof }),
    signal: AbortSignal.timeout(20000),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) {
    const errMsg = data.message || `PointCast returned HTTP ${res.status}.`;
    receipts.push({
      label: "PointCast hosting",
      badge: "Needs retry",
      state: "error",
      detail: errMsg + " Your local signed copy is intact — you can retry with the same post ID.",
    });
    renderReceipts();
    throw new Error(errMsg);
  }

  const postUrl = data.post_url || `${location.origin}/s/${s.code}/#post-${s.posts.at(-1)}`;
  let verifiedLive = false;
  let readbackNote = "";
  try {
    verifiedLive = await verifyLiveStationReadback(s.code, own.text, s.posts.at(-1));
  } catch (err) {
    readbackNote = errorText(err);
  }

  hostedMeta = {
    code: s.code,
    url: `${location.origin}/s/${s.code}/`,
    tip_hash: s.tip_hash,
    verified_at: new Date().toISOString(),
  };
  if (db && savedTip) {
    try { await persistStudioState(); } catch { /* ignore secondary persistence conflict */ }
  }

  receipts.push({
    label: "PointCast hosting",
    badge: verifiedLive ? (data.change === "same" ? "Verified live (deduped)" : "Verified live") : "Uploaded",
    state: verifiedLive ? "ok" : "warn",
    detail: verifiedLive
      ? `Confirmed byte-for-byte on /s/${s.code}/station.json and Sparrow /s/${s.code}/latest.json.`
      : `Uploaded to /s/${s.code}/ (${readbackNote}).`,
    href: postUrl,
    linkText: `Open /s/${s.code}/#post-${s.posts.at(-1).slice(0, 10)}… ↗`,
  });

  if (alsoPing) {
    const latestShow = s.shows.at(-1);
    try {
      const pingRes = await fetch("/api/ping", {
        method: "POST",
        credentials: "omit",
        redirect: "error",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "pc-ping-v1",
          subject: `${s.code}: ${latestShow.title}`.slice(0, 120),
          body: `${latestShow.note || latestShow.title}\n\nSigned station: ${postUrl}`.slice(0, 4000),
          from: s.code,
          address: s.owner,
          timestamp: new Date(latestShow.created).toISOString(),
          expand: false,
          sourceUrl: postUrl,
          sourceApp: "Magpie Station Desk",
        }),
        signal: AbortSignal.timeout(10000),
      });
      const pingData = await pingRes.json().catch(() => ({}));
      if (pingRes.ok && pingData.ok) {
        receipts.push({
          label: "Front Door inbox (/api/ping)",
          badge: "Queued",
          state: "ok",
          detail: `Editorial inbox receipt ${pingData.key || "recorded"}. Separate from your live station.`,
        });
      } else {
        throw new Error(pingData.error || `HTTP ${pingRes.status}`);
      }
    } catch (err) {
      receipts.push({
        label: "Front Door inbox (/api/ping)",
        badge: "Not sent",
        state: "warn",
        detail: `Optional inbox notice failed (${errorText(err)}). Your station broadcast itself is unaffected.`,
      });
    }
  }
}

function updateGuideUi() {
  const src = selectedSource();
  const available = src === "office" || src === "walls";
  show("guide-row", available);
  show("schedule", false);
  if (!available || !guide) return;
  const list = guide[src].filter((p) => p.end > Date.now());
  if (!list.length) {
    set("guide-message", "No upcoming listings for this channel. Write your own title.");
    show("guide-message", true);
    return;
  }
  const select = $("times");
  select.replaceChildren(new Option("Pick a slot or keep your own title", ""));
  for (const item of list) select.add(new Option(stamp(item.start) + "  •  " + item.title, String(item.start)));
  if (slot && list.some((p) => p.start === slot.start && p.end === slot.end)) {
    select.value = String(slot.start);
  }
  show("schedule", true);
  set("guide-message", "Loaded from Office Noun. Picking a slot includes it in the signed show.");
  show("guide-message", true);
}

$("read-guide").addEventListener("click", async () => {
  $("read-guide").disabled = true;
  set("guide-message", "Reading Office Noun TV guide…");
  show("guide-message", true);
  try {
    const res = await fetch(GUIDE_URL, {
      credentials: "omit",
      cache: "no-store",
      redirect: "error",
      referrerPolicy: "no-referrer",
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    guide = parseGuide(await res.text());
    set("read-guide", "Refresh Office Noun guide");
    updateGuideUi();
  } catch {
    set("guide-message", "The guide is unavailable right now. You can still sign a show offline.");
  } finally {
    $("read-guide").disabled = false;
  }
});

$("times").addEventListener("change", () => {
  const pick = guide?.[selectedSource()]?.find((p) => String(p.start) === $("times").value);
  slot = pick ? { start: pick.start, end: pick.end } : null;
  if (pick) $("title").value = pick.title;
  renderReview();
});

$("clear-slot").addEventListener("click", () => {
  slot = null;
  $("times").value = "";
  renderReview();
});

$("compose").addEventListener("input", (event) => {
  if (event.target.name === "source") {
    if (slot || Object.values(DRAFT_TITLES).includes($("title").value)) {
      $("title").value = DRAFT_TITLES[selectedSource()];
    }
    slot = null;
    show("guide-message", false);
    updateGuideUi();
  }
  if (event.target.id === "code") {
    const pos = event.target.selectionStart;
    event.target.value = event.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
    try { event.target.setSelectionRange(pos, pos); } catch {}
    checkCodeAvailability(event.target.value);
  }
  feedback();
  renderReview();
});

$("compose").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (busy || $("sign").disabled) return;

  const code = $("code").value.trim().toUpperCase();
  const title = cleanText($("title").value);
  const note = cleanText($("note").value);
  const src = selectedSource();
  const dest = selectedDestination();
  const keep = $("remember").checked;
  const alsoPing = Boolean($("also-ping")?.checked);

  if (!/^[A-Z0-9]{1,16}$/.test(code)) {
    feedback("Use 1–16 uppercase letters or digits for your station code.", true);
    $("code").focus();
    return;
  }
  if (!title) {
    feedback("Give this show a title before signing.", true);
    $("title").focus();
    return;
  }
  if (slot && slot.end <= Date.now()) {
    slot = null;
    updateGuideUi();
    renderReview();
    feedback("That guide slot ended. Pick another slot or sign without one.", true);
    return;
  }

  busy = true;
  $("controls").disabled = true;
  receipts = [];
  renderReceipts();
  feedback("Signing locally and verifying with PointCast WASM…");

  try {
    const verifierBytes = await getVerifierBytes();
    const key = await studioKey(record);
    const created = Math.max(Date.now(), own ? own.station.shows.at(-1).created + 2 : Date.now());
    const showPayload = { title, source: src, note, created, slot: slot ?? null, reference: null };
    const result = await appendShow({
      prior: own?.packet ?? null,
      code,
      show: showPayload,
      signer: key.signer,
      verifierBytes,
    });

    if (keep && db) {
      await saveStudioDb(db, savedTip, {
        tip: result.station.tip_hash,
        record: key.record,
        packet: result.packet,
        hosted: hostedMeta,
      });
      savedTip = result.station.tip_hash;
    }

    own = { packet: result.packet, text: result.text, station: result.station };
    towerHandoff = false;
    record = key.record;
    $("title").value = title;
    $("note").value = note;

    receipts.push({
      label: "Local signature (Rust WASM verified)",
      badge: `Block #${result.station.height}`,
      state: "ok",
      detail: `Signed by ${result.station.owner}. Post ID ${result.postId}.`,
    });

    if (dest === "pointcast") {
      feedback("Broadcasting signed history to PointCast…");
      await publishToPointCast({ alsoPing });
      feedback(`Live on PointCast at /s/${code}/ — edit the title or note to sign your next show.`);
    } else {
      feedback(`Signed locally (${result.station.height} blocks verified). Save your station file or publish to PointCast whenever you’re ready.`);
    }
    renderOwn();
  } catch (err) {
    renderOwn();
    feedback(
      err?.name === "NotSupportedError"
        ? "This browser does not support WebCrypto Ed25519 signing. Use a current Chrome, Safari, or Firefox."
        : errorText(err),
      true,
    );
  } finally {
    busy = false;
    $("controls").disabled = false;
    renderReview();
  }
});

$("retry-publish").addEventListener("click", async () => {
  if (busy || !own || !record) return;
  busy = true;
  $("controls").disabled = true;
  $("retry-publish").disabled = true;
  feedback("Broadcasting your signed history to PointCast…");
  try {
    await publishToPointCast({ alsoPing: false });
    feedback(`Verified live at /s/${own.station.code}/.`);
  } catch (err) {
    feedback(errorText(err), true);
  } finally {
    busy = false;
    $("controls").disabled = false;
    $("retry-publish").disabled = false;
    renderOwn();
  }
});

$("keep-here").addEventListener("click", async () => {
  if (busy || !db || !own || savedTip) return;
  busy = true;
  try {
    await saveStudioDb(db, null, {
      tip: own.station.tip_hash,
      record,
      packet: own.packet,
      hosted: hostedMeta,
    });
    savedTip = own.station.tip_hash;
    renderOwn();
    feedback("Saved your non-extractable station key and shows in this browser.");
  } catch (err) {
    feedback(errorText(err), true);
  } finally {
    busy = false;
  }
});

$("save-file").addEventListener("click", () => {
  if (!own) return;
  downloadBlob(
    encodePacket(own.packet) + "\n",
    `${own.station.code}-${own.station.shows.length}.station.json`,
    "application/json",
  );
});

$("save-edition").addEventListener("click", () => {
  if (!own) return;
  const html = renderOfflineEdition(own.station, {
    hostedUrl: hostedMeta?.code === own.station.code ? hostedMeta.url : null,
  });
  downloadBlob(html, `${own.station.code}-${own.station.shows.length}.html`, "text/html;charset=utf-8");
});

$("copy-live").addEventListener("click", async () => {
  const url = $("copy-live").dataset.copy;
  if (!url) return;
  try {
    await navigator.clipboard.writeText(url);
    set("copy-live", "Copied link ✓");
    setTimeout(() => set("copy-live", "Copy station link"), 1500);
  } catch {
    feedback("Station link: " + url);
  }
});

$("close-studio").addEventListener("click", () => {
  show("close-question", true);
  $("cancel-close").focus();
});
$("cancel-close").addEventListener("click", () => {
  show("close-question", false);
  $("close-studio").focus();
});
$("confirm-close").addEventListener("click", async () => {
  if (busy) return;
  busy = true;
  try {
    if (db && savedTip) await saveStudioDb(db, savedTip, null);
    own = null;
    record = null;
    savedTip = null;
    hostedMeta = null;
    receipts = [];
    slot = null;
    $("compose").reset();
    $("remember").checked = Boolean(db);
    show("close-question", false);
    updateGuideUi();
    renderOwn();
    checkCodeAvailability($("code").value);
    feedback("Local studio cleared. Already-broadcast editions remain verifiable. A new show will create a new key.");
    $("code").focus();
  } catch (err) {
    feedback(errorText(err), true);
  } finally {
    busy = false;
  }
});

function consumeSelectedClip() {
  let raw;
  try {
    raw = sessionStorage.getItem(CLIP_HANDOFF_KEY);
    if (raw) sessionStorage.removeItem(CLIP_HANDOFF_KEY);
  } catch {
    return;
  }
  if (!raw) return;
  try {
    const clip = JSON.parse(raw);
    const title = trimUtf8(cleanText(clip.title || clip.text || ""), 200);
    const pieces = [cleanText(clip.note || ""), cleanText(clip.url || "")].filter(Boolean);
    const note = trimUtf8(pieces.join(" — "), 640);
    if (title) $("title").value = title;
    if (note) $("note").value = note;
    slot = null;
    if (clip.url && /^https:\/\/officenoun\.xyz\b/i.test(clip.url)) {
      $("compose").elements.source.value = clip.url.includes("#walls") ? "walls" : "office";
    } else if (clip.url && /^https:\/\/pointcast\.xyz\b/i.test(clip.url)) {
      $("compose").elements.source.value = "town";
    } else {
      $("compose").elements.source.value = "bulletin";
    }
    show("clip-banner", true);
    set("clip-banner-text", `Drafted from your selected Magpie clip${clip.sourceApp ? " (" + clip.sourceApp + ")" : ""}. Review before signing — nothing is sent automatically.`);
  } catch { /* ignore malformed handoff */ }
}

function regularShow() {
  if (busy) return;
  towerHandoff = false;
  slot = null;
  $("compose").elements.source.value = "bulletin";
  $("title").value = DRAFT_TITLES.bulletin;
  $("note").value = "";
  updateGuideUi();
  renderReview();
  $("title").focus();
}
$("leave-tower").onclick = regularShow;
$("standard-light").onclick = () => {
  if (!busy && own) prepareLight("default");
};

function prepareLight(payload) {
  try {
    const draft = stationDraft(payload);
    if (payload === "default" && !own) throw Error("Choose a station before restoring its light.");
    towerHandoff = true;
    slot = null;
    if (!own) $("code").value = "";
    $("compose").elements.source.value = draft.source;
    $("title").value = draft.title;
    $("note").value = draft.note;
    $("also-ping").checked = false;
    updateGuideUi();
    renderReview();
    feedback("Review this design before signing. Nothing has been sent.");
  } catch (err) {
    feedback("Could not prepare that light. " + errorText(err), true);
  }
}

function applyClaimHash() {
  const match = /^#claim=([A-Za-z0-9]{1,16})$/.exec(location.hash || "");
  if (match && !own) {
    $("code").value = match[1].toUpperCase();
  }
}

async function boot() {
  if (!globalThis.crypto?.subtle || typeof WebAssembly === "undefined") {
    feedback("Open this page in a current browser with WebCrypto and WebAssembly enabled.", true);
    return;
  }
  try {
    db = await openStudioDb();
  } catch {
    db = null;
    $("remember").checked = false;
    feedback("Browser storage is unavailable. Your station key will last for this tab only.", true);
  }

  if (db) {
    try {
      const saved = await readStudioDb(db);
      if (saved) {
        const verifierBytes = await getVerifierBytes();
        const text = encodePacket(saved.packet);
        const station = await readStation(saved.packet, verifierBytes);
        const { signer } = await studioKey(saved.record);
        if (station.tip_hash !== saved.tip || tezosAddress(signer.publicKey) !== station.owner) {
          throw new Error("The saved studio key and station history do not match.");
        }
        savedTip = saved.tip;
        record = saved.record;
        hostedMeta = saved.hosted ?? null;
        own = { packet: saved.packet, text, station };
        const last = station.shows.at(-1);
        $("code").value = station.code;
        $("compose").elements.source.value = last.source;
        $("title").value = last.title;
        $("note").value = last.note;
        slot = last.slot ?? null;
        feedback("Restored and verified your station. Edit the title or note to sign your next show.");
      }
    } catch {
      feedback("Your previously saved studio could not be verified and was left untouched. You can still check files in Sparrow.", true);
      return;
    }
  }

  applyClaimHash();
  if (location.hash.startsWith("#tower=")) {
    prepareLight(location.hash.slice(7));
    history.replaceState(null, "", location.pathname + location.search);
  } else consumeSelectedClip();
  $("controls").disabled = false;
  updateGuideUi();
  renderOwn();
  checkCodeAvailability($("code").value);
}

boot().catch((err) => feedback(errorText(err), true));
