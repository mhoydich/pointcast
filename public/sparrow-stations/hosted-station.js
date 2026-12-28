// Client verification, device follow, and PointCast account follow for any hosted /s/<CODE>/ station.
import { accountStations, inspect, openLibrary, receiveHosted, save, subscribe } from "./library.js";

const byId = id => document.getElementById(id);
const follow = byId("follow"), badge = byId("badge"), check = byId("check");
const cloud = byId("cloud"), accountLink = byId("account-link");
const notice = byId("notice"), remote = byId("remote-status");
const code = badge?.dataset.code || "";
let db, decision, remoteState, busy = false;

function message(target, text, error = false) {
  if (!target) return;
  target.textContent = text;
  target.toggleAttribute("data-error", error);
}

for (const button of document.querySelectorAll("[data-copy]")) {
  button.hidden = false;
  button.onclick = async () => {
    try { await navigator.clipboard.writeText(button.dataset.copy); button.textContent = "Copied"; }
    catch { location.hash = new URL(button.dataset.copy).hash; button.textContent = "Copy address above"; }
  };
}

function openSection() {
  if (location.hash === "#account" && byId("account")) byId("account").open = true;
  if (location.hash === "#identity" && byId("identity")) byId("identity").open = true;
}
openSection();
window.addEventListener("hashchange", openSection);
if (accountLink) accountLink.onclick = () => { if (byId("account")) byId("account").open = true; };
const idLink = document.querySelector('a[href="#identity"]');
if (idLink) idLink.onclick = () => { if (byId("identity")) byId("identity").open = true; };

function isFollowingAccount() {
  return Boolean(remoteState?.stations?.some(s => s.code === code));
}

function showAccount() {
  if (!cloud || !accountLink) return;
  const following = isFollowingAccount();
  const signedIn = remoteState?.signedIn === true;
  cloud.hidden = !signedIn;
  cloud.disabled = !following && !decision;
  if (byId("sign-in")) byId("sign-in").hidden = signedIn;
  cloud.textContent = following ? "Unfollow on my account" : "Follow with my account";
  accountLink.textContent = following ? "Following on my account" : "Follow on other devices";
}

async function loadAccount() {
  try {
    remoteState = await accountStations();
    showAccount();
    message(remote, remoteState.signedIn && isFollowingAccount() ? `You follow ${code} with this account.` : "");
  } catch (error) { message(remote, error.message, true); }
}

if (cloud) {
  cloud.onclick = async () => {
    cloud.disabled = true;
    try {
      const wasFollowing = isFollowingAccount();
      const res = await accountStations(wasFollowing ? "DELETE" : "PUT", { scope: remoteState.scope, code });
      if (!res.signedIn) {
        remoteState = res;
        message(remote, "Sign in again to change your subscription.");
      } else {
        remoteState = await accountStations();
        message(remote, res.following ? `Following ${code} on your account.` : `Removed ${code} from your account.`);
      }
    } catch (error) { message(remote, error.message, true); }
    finally { showAccount(); }
  };
}

function showSubscription() {
  const following = Boolean(decision?.previous);
  follow.hidden = !decision || !db;
  follow.toggleAttribute("data-followed", following);
  follow.textContent = following ? "Unfollow on this device" : "Follow this station";
  byId("local-info").textContent = following
    ? "Following on this device. Open My stations in Sparrow to check for new shows."
    : "Free on this device. Sparrow checks for new signed shows from this key.";
}

// Never display a verified badge if the server-rendered HTML and signed file disagree.
function matchesPage({ pin, station }) {
  const rows = document.querySelectorAll(".broadcasts article");
  return pin.code === badge.dataset.code &&
    pin.owner === badge.dataset.owner &&
    pin.tip_hash === badge.dataset.tip &&
    rows.length === station.shows.length &&
    station.shows.every((show, index) => {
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
  if (busy || !code) return;
  busy = check.disabled = follow.disabled = true;
  check.hidden = false;
  let verified = false;
  try {
    const copy = await receiveHosted(code);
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
    decision.previous = previous ? await save(db, code, previous, null) : await subscribe(db, decision);
    decision.change = decision.previous ? "same" : "first";
    message(notice, previous ? `${code} removed from this device.` : `Saved ${code}’s key and signed shows on this device.`);
  } catch (error) { decision = null; message(notice, error.message, true); }
  finally { busy = check.disabled = follow.disabled = false; showSubscription(); }
};

check.onclick = () => refresh(true);
void loadAccount();
try { db = await openLibrary(); } catch { db = null; }
await refresh();
window.addEventListener("pageshow", e => { if (e.persisted) { void refresh(); void loadAccount(); } });
document.addEventListener("visibilitychange", () => { if (!document.hidden) void refresh(); });
