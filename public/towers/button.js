// The Ring Road: an 88 × 31 button for every light, and plain links that walk the ring.
// Data only. The same module draws the button on PointCast and in the server function.
import { HOME, KEEP_GOING, LAMPS, NIGHT_SHIFT } from "./model.js";

export const RING = HOME + "ring/";
export const API = "https://pointcast.xyz/api/ring/";
// Two unsigned house streets keep the ring walkable before anyone else arrives.
// Their ids contain a hyphen, so they can never collide with a station code.
export const HOUSE = Object.freeze({
  "keep-going": Object.freeze({ label: "KEEP GOING", lamp: LAMPS[KEEP_GOING.lamp][0], flag: KEEP_GOING.flag, name: KEEP_GOING.name }),
  "night-shift": Object.freeze({ label: "NIGHT SHIFT", lamp: LAMPS[NIGHT_SHIFT.lamp][0], flag: NIGHT_SHIFT.flag, name: NIGHT_SHIFT.name }),
});
// A button for a page without a station. It opens a light at random.
export const GUEST = Object.freeze({ label: "RING ROAD", lamp: "Butter", flag: "003c428181423c00", name: "The Ring Road" });
export const UNLIT = Object.freeze({ label: "NO LIGHT YET", lamp: "", flag: "0000001818000000", name: "No light yet" });

// "MH" → "MH", "keep-going" → "keep-going", anything else → null.
export function stop(value) {
  if (typeof value !== "string") return null;
  if (Object.hasOwn(HOUSE, value.toLowerCase())) return value.toLowerCase();
  return /^[a-zA-Z0-9]{1,16}$/.test(value) ? value.toUpperCase() : null;
}

export const visit = id => HOME + (Object.hasOwn(HOUSE, id) ? "#" + id : "#station=" + id);

const esc = text => String(text).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");

// light: { label, lamp (a lamp name), flag (16 hex digits) }. Unknown lamps draw unlit.
export function buttonSvg(light) {
  const label = String(light?.label ?? "").slice(0, 16), flag = /^[0-9a-f]{16}$/.test(light?.flag) ? light.flag : UNLIT.flag;
  const lit = LAMPS.find(l => l[0] === light?.lamp)?.[1] || "#8494b3";
  let cells = "";
  for (let j = 0; j < 8; j++) {
    const bits = parseInt(flag.slice(2 * j, 2 * j + 2), 16);
    for (let i = 0; i < 8; i++) if (bits & 128 >> i) cells += `<rect x="${5 + i * 3}" y="${4 + j * 3}" width="3" height="3"/>`;
  }
  // textLength pins the width, so the label fits whatever monospace font the reader has.
  const width = Math.min(52, label.length * 7);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="88" height="31" viewBox="0 0 88 31" role="img" aria-label="${esc(label)} · PointCast Light Towers">` +
    `<title>${esc(label)} · PointCast Light Towers</title>` +
    `<rect width="88" height="31" fill="#0c1427"/><rect x=".5" y=".5" width="87" height="30" fill="none" stroke="${lit}"/>` +
    `<rect x="3" y="2" width="28" height="27" fill="#131f38"/><g fill="${lit}" shape-rendering="crispEdges">${cells}</g>` +
    `<text x="59.5" y="14" text-anchor="middle" textLength="${width}" lengthAdjust="spacingAndGlyphs" font-family="ui-monospace,Menlo,Consolas,monospace" font-size="10" font-weight="700" fill="${lit}">${esc(label)}</text>` +
    `<text x="59.5" y="24.5" text-anchor="middle" textLength="50" lengthAdjust="spacingAndGlyphs" font-family="ui-monospace,Menlo,Consolas,monospace" font-size="6" fill="#adbeda">LIGHT TOWERS</text></svg>`;
}

// Plain HTML for any page: no script, no cookie, and no referrer sent to PointCast.
export function snippet(id) {
  const at = stop(id);
  if (!at) {
    return `<a href="${API}random" rel="noreferrer"><img src="${API}button/ring-road" width="88" height="31" alt="A random light on the PointCast Ring Road" referrerpolicy="no-referrer"></a>`;
  }
  const name = Object.hasOwn(HOUSE, at) ? HOUSE[at].name : at;
  return `<a href="${API}prev?from=${at}" rel="noreferrer" title="Previous light">←</a>\n` +
    `<a href="${visit(at)}" rel="noreferrer"><img src="${API}button/${at}" width="88" height="31" alt="${esc(name)} on the PointCast Ring Road" referrerpolicy="no-referrer"></a>\n` +
    `<a href="${API}next?from=${at}" rel="noreferrer" title="Next light">→</a>`;
}
