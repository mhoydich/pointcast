// The Ring Road page. Everything here also works as plain links without this script.
import { HOUSE, snippet, stop, visit } from "./button.js";

const $ = id => document.getElementById(id);
const status = text => { $("status").textContent = text; $("status").hidden = !text; };
let guest = false;

function show(id) {
  $("html").value = snippet(guest ? null : id);
  if (guest) {
    $("button").src = "/api/ring/button/ring-road";
    $("button").alt = "A random light on the PointCast Ring Road";
    $("home").href = "/api/ring/random";
    $("prev").hidden = $("next").hidden = true;
    return;
  }
  const name = HOUSE[id]?.name || id;
  $("button").src = "/api/ring/button/" + id;
  $("button").alt = name + " on the PointCast Ring Road";
  $("home").href = visit(id).replace("https://pointcast.xyz", "");
  $("prev").hidden = $("next").hidden = false;
  $("prev").href = "/api/ring/prev?from=" + id;
  $("next").href = "/api/ring/next?from=" + id;
}

function pick(raw, quiet) {
  const id = stop(raw.trim());
  if (!id) { if (!quiet) status("Use a station code of 1 to 16 letters and numbers, or keep-going."); return; }
  guest = false;
  $("guest").setAttribute("aria-pressed", "false");
  $("code").value = id;
  status("");
  show(id);
  if (location.hash.slice(1) !== "station=" + id) history.replaceState(null, "", "#station=" + id);
}

$("pick").addEventListener("submit", event => { event.preventDefault(); pick($("code").value); });
$("guest").onclick = () => {
  guest = !guest;
  $("guest").setAttribute("aria-pressed", String(guest));
  show(stop($("code").value.trim()) || "MH");
};
// A missing station answers 404 with an unlit picture.
$("button").addEventListener("load", () => {
  if (guest || !/^[A-Z0-9]+$/.test($("code").value)) return;
  fetch($("button").src, { method: "HEAD" }).then(res => {
    if (res.status === 404) status("No station has claimed " + $("code").value + " yet. The button lights up when one does.");
  }).catch(() => {});
});
$("copy").onclick = async () => {
  try { await navigator.clipboard.writeText($("html").value); status("Copied. Paste it into your page."); }
  catch { $("html").focus(); $("html").select(); status("Select the HTML above and copy it."); }
};

const fromHash = () => { const m = /^#station=([\w-]{1,16})$/.exec(location.hash); pick(m ? m[1] : $("code").value, true); };
addEventListener("hashchange", fromHash);
fromHash();

// Fill in the claimed stations between MH and the house streets, in claim order.
try {
  const res = await fetch("/api/stations?limit=100", { credentials: "omit" });
  const { stations = [], total = 0 } = res.ok ? await res.json() : {};
  const hosted = stations.filter(s => s.code !== "MH" && stop(s.code) === s.code).sort((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at) || (a.code < b.code ? -1 : 1));
  const house = $("stops-list").children[1];
  for (const { code } of hosted) {
    const li = document.createElement("li"), a = document.createElement("a"), img = new Image(88, 31), b = document.createElement("b");
    a.href = "#station=" + code;
    img.src = "/api/ring/button/" + code; img.alt = ""; img.loading = "lazy";
    b.textContent = code;
    a.append(img, " ", b); li.append(a); house.before(li);
  }
  const lights = Math.max(total, hosted.length + 1) + 2;
  $("count").textContent = lights + " lights" + (total - 1 > hosted.length ? " · showing the first " + (hosted.length + 3) : "");
} catch { $("count").textContent = "3 lights shown"; }
