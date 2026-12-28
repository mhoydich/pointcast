import { account, inspect, openLibrary, receive, save, subscribe } from "./library.js";

const byId = id => document.getElementById(id);
const call = byId("call"), play = byId("play"), notes = document.querySelectorAll(".notes span");
const follow = byId("follow"), badge = byId("badge"), check = byId("check");
const cloud = byId("cloud"), accountLink = byId("account-link");
const notice = byId("notice"), remote = byId("remote-status");
let db, decision, remoteState, busy = false;

function message(target, text, error = false) {
  target.textContent = text;
  target.toggleAttribute("data-error", error);
}

function showNote() {
  const index = [.05, .32, .96, 1.52].findLastIndex(t => t <= call.currentTime);
  notes.forEach((node, i) => node.toggleAttribute("data-on", !call.paused && i === index));
  if (!call.paused) requestAnimationFrame(showNote);
}
play.hidden = false;
play.onclick = async () => {
  if (!call.paused) { call.pause(); call.currentTime = 0; return; }
  try { await call.play(); }
  catch { message(notice, "Audio unavailable here. Try opening the WAV link.", true); }
};
call.onplay = () => {
  play.toggleAttribute("data-playing", true);
  play.setAttribute("aria-label", "Stop the station call");
  showNote();
};
call.onpause = () => {
  play.removeAttribute("data-playing");
  play.setAttribute("aria-label", "Play the station call");
  showNote();
};

for (const button of document.querySelectorAll("[data-copy]")) {
  button.hidden = false;
  button.onclick = async () => {
    try { await navigator.clipboard.writeText(button.dataset.copy); button.textContent = "Copied"; }
    catch { location.hash = new URL(button.dataset.copy).hash; button.textContent = "Copy address above"; }
  };
}

function openSection() {
  if (location.hash === "#account") byId("account").open = true;
  if (location.hash === "#identity") byId("identity").open = true;
}
openSection();
window.addEventListener("hashchange", openSection);
accountLink.onclick = () => { byId("account").open = true; };
document.querySelector('a[href="#identity"]').onclick = () => { byId("identity").open = true; };
function showAccount() {
  const following = remoteState?.following === true;
  const signedIn = remoteState?.signedIn === true;
  cloud.hidden = !signedIn;
  cloud.disabled = !following && !decision;
  byId("sign-in").hidden = signedIn;
  cloud.textContent = following ? "Unfollow on my account" : "Follow with my account";
  accountLink.textContent = following ? "Following on my account" : "Follow on other devices";
}
async function loadAccount() {
  try {
    remoteState = await account();
    showAccount();
    message(remote, remoteState.signedIn && remoteState.following ? "You follow MH with this account." : "");
  } catch (error) { message(remote, error.message, true); }
}
cloud.onclick = async () => {
  cloud.disabled = true;
  try {
    remoteState = await account(remoteState.following ? "DELETE" : "PUT", remoteState.scope);
    if (!remoteState.signedIn) message(remote, "Sign in again to change your subscription.");
    else message(remote, (remoteState.following ? "Following on your account." : "Account follow removed.") +
      " Other devices may take a minute to catch up.");
  } catch (error) { message(remote, error.message, true); }
  finally { showAccount(); }
};

function showSubscription() {
  const following = !!decision?.previous;
  follow.hidden = !decision || !db;
  follow.toggleAttribute("data-followed", following);
  follow.textContent = following ? "Unfollow on this device" : "Follow this station";
  byId("local-info").textContent = following
    ? "Following on this device. Open Sparrow to see new shows."
    : "Free on this device. Check for new shows here or in Sparrow.";
}
// Do not label the page verified if the HTML and file are from different releases.
function matchesPage({ pin, station }) {
  const rows = document.querySelectorAll(".broadcasts article");
  return pin.owner === badge.dataset.owner && pin.tip_hash === badge.dataset.tip &&
    rows.length === station.shows.length && station.shows.every((show, index) => {
      const row = rows[rows.length - index - 1];
      const link = row.querySelector(".visit");
      return row.id === "post-" + station.posts[index] &&
        row.querySelector("h3").textContent === show.title &&
        row.querySelector(".copy").textContent === show.note &&
        row.querySelector("time").dateTime === new Date(show.created).toISOString() &&
        (link?.href ?? null) === station.sourceURLs[index];
    });
}
async function refresh(userCheck = false) {
  if (busy) return;
  busy = check.disabled = follow.disabled = true;
  check.hidden = false;
  let verified = false;
  try {
    const copy = await receive();
    if (!matchesPage(copy)) {
      throw Error("This page and the signed file are different editions. Reload the page to check again.");
    }
    verified = true;
    badge.setAttribute("data-checked", "");
    badge.textContent = "Signature verified";
    if (db) {
      const current = await inspect(db, copy);
      const unread = current.previous ? copy.station.shows.length - current.previous.read : 0;
      if (current.previous) current.previous = await subscribe(db, current);
      decision = current;
      if (unread) message(notice, unread + (unread === 1 ? " new show" : " new shows") + " since your last visit.");
      else if (userCheck) message(notice, "You’re up to date.");
    } else {
      decision = copy;
      message(notice, "Device storage is unavailable. You can still use Atom or your PointCast account.", true);
    }
  } catch (error) {
    decision = null;
    badge.removeAttribute("data-checked");
    badge.textContent = verified ? "Check saved history" : "Verification unavailable";
    message(notice, error.message + " No subscription was changed.", true);
  } finally {
    busy = check.disabled = follow.disabled = false;
    showSubscription();
    showAccount();
  }
}
follow.onclick = async () => {
  if (!decision || busy || !db) return;
  busy = check.disabled = follow.disabled = true;
  try {
    const previous = decision.previous;
    decision.previous = previous ? await save(db, "MH", previous, null) : await subscribe(db, decision);
    decision.change = decision.previous ? "same" : "first";
    message(notice, previous ? "MH removed from this device." : "Saved the key and signed shows on this device.");
  } catch (error) { decision = null; message(notice, error.message, true); }
  finally { busy = check.disabled = follow.disabled = false; showSubscription(); }
};
check.onclick = () => refresh(true);
void loadAccount();
try { db = await openLibrary(); } catch { db = null; }
await refresh();
window.addEventListener("pageshow", e => { if (e.persisted) { void refresh(); void loadAccount(); } });
document.addEventListener("visibilitychange", () => { if (!document.hidden) void refresh(); });
