// Sparrow can show unread MH releases without treating a replay as a new issue.
// Load the WASM verifier only when this browser actually follows MH.
import { account, inspect, lookup, openLibrary, receive, subscribe } from "./library.js";

const link = document.getElementById("sp-mh");
let checking = false;
async function check() {
  if (checking) return;
  checking = true;
  let db;
  try {
    try { db = await openLibrary(); } catch { /* account bookmarks can still work */ }
    if (!db || !(await lookup(db, "MH"))) {
      const result = await account().catch(() => null);
      link.textContent = result?.following ? "MH · following on account" : "Follow PointCast MH";
      return;
    }
    const decision = await inspect(db, await receive());
    if (!decision.previous) { link.textContent = "Follow PointCast MH"; return; }
    if (decision.change === "extended") await subscribe(db, decision, false);
    const count = decision.station.shows.length - decision.previous.read;
    link.textContent = count ? "MH · " + count + " new" : "MH · following";
  } catch { link.textContent = "MH · check station"; }
  finally { db?.close(); checking = false; }
}
void check();
window.addEventListener("pageshow", event => { if (event.persisted) void check(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) void check(); });
