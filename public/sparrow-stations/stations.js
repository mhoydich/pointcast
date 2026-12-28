import { account, inspect, lookup, openLibrary, receive, reopen, save, subscribe } from "./library.js";

const id = name => document.getElementById(name);
const file = id("file"), reader = id("reader"), list = id("stations");
const accept = id("accept"), remove = id("remove"), download = id("download");
let db, selected, busy = false;

function message(text, error = false) {
  id("status").textContent = text;
  id("status").toggleAttribute("data-error", error);
}
function node(tag, content, className) {
  const element = document.createElement(tag);
  element.textContent = content;
  if (className) element.className = className;
  return element;
}
function clear() {
  selected = null;
  reader.hidden = true;
  if (download.hasAttribute("href")) URL.revokeObjectURL(download.href);
  download.removeAttribute("href");
  id("shows").replaceChildren();
}
function display(copy) {
  clear();
  selected = copy;
  const { station, change, previous, text } = copy;
  id("code").textContent = station.code;
  id("owner").querySelector("code").textContent = station.owner;
  download.href = URL.createObjectURL(new Blob([text], { type: "application/json" }));
  download.download = station.code + ".station.json";
  accept.hidden = !db || change === "same";
  accept.textContent = previous ? "Save update" : "Follow this station";
  remove.hidden = !previous;
  for (let i = station.shows.length - 1; i >= 0; i--) {
    const show = station.shows[i];
    const article = document.createElement("article");
    const date = new Date(show.created);
    const time = node("time", "№ " + (i + 1) + " · " + date.toLocaleString());
    time.dateTime = date.toISOString();
    const title = node("h3", show.title);
    const note = node("p", show.note, "copy");
    title.dir = note.dir = "auto";
    article.append(time, title, note);
    if (show.slot) article.append(node("p", "Scheduled for " + new Date(show.slot.start).toLocaleString() +
      " – " + new Date(show.slot.end).toLocaleString(), "small"));
    if (station.sourceURLs[i]) {
      const link = node("a", "Open " + new URL(station.sourceURLs[i]).hostname + " ↗");
      link.href = station.sourceURLs[i];
      link.rel = "noreferrer";
      article.append(link);
    }
    id("shows").append(article);
  }
  reader.hidden = false;
}
async function updateList() {
  const codes = await lookup(db);
  list.replaceChildren();
  id("empty").hidden = codes.length > 0;
  for (const code of codes) {
    const item = document.createElement("li");
    const button = node("button", code);
    button.onclick = () => run(async () => {
      clear();
      const record = await lookup(db, code);
      if (!record) throw Error("This station was removed in another tab.");
      const copy = await reopen(record, code);
      const decision = { ...copy, change: "same", previous: record };
      decision.previous = await subscribe(db, decision);
      display(decision);
      message("Saved on this device.");
    });
    item.append(button);
    list.append(item);
  }
}

async function run(action) {
  if (busy) return;
  busy = file.disabled = remove.disabled = accept.disabled = true;
  try { await action(); }
  catch (error) { clear(); message(error.message || "Could not read the station.", true); }
  finally {
    if (db) await updateList().catch(() => message("Could not read the subscriptions on this device.", true));
    busy = file.disabled = remove.disabled = accept.disabled = false;
  }
}

file.onchange = () => {
  const input = file.files?.[0];
  file.value = "";
  if (!input) return;
  void run(async () => {
    clear();
    message("Checking the entire signed history…");
    const copy = await receive(input);
    if (!db) {
      display(copy);
      message("Read only. Your browser blocked device storage.", true);
      return;
    }
    const decision = await inspect(db, copy);
    display(decision);
    message(decision.change === "same" ? "Already saved. No new shows." :
      decision.change === "extended" ? "This continues your saved history. Review the new shows before saving." :
      "First visit. Compare this key with the broadcaster’s copy before following.");
  });
};

accept.onclick = () => run(async () => {
  const record = await subscribe(db, selected);
  display({ ...selected, previous: record, change: "same" });
  message("Saved the station and its signed history on this device.");
});
remove.onclick = () => run(async () => {
  await save(db, selected.station.code, selected.previous, null);
  clear();
  message("Removed this station from this device. Account follows are separate.");
});

void account().then(result => {
  if (result.following) {
    id("account-info").textContent = "You also follow MH with your PointCast account.";
    id("account-info").hidden = false;
  }
}).catch(() => {});
try {
  db = await openLibrary();
  await updateList();
} catch { message("Device storage is unavailable. You can still check a file here.", true); }
id("input-row").hidden = false;
window.addEventListener("pageshow", event => {
  if (event.persisted && db) void run(async () => { clear(); message(""); });
});
