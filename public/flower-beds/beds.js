// Get the El Segundo blue across town. Every distance here is in real feet, measured on the open map.
(() => {
  const $ = (id) => document.getElementById(id), HOP = 656, HOME = "https://pointcast.xyz/flower-beds/", num = (n) => Math.round(n).toLocaleString("en-US"), still = matchMedia("(prefers-reduced-motion: reduce)");
  const board = $("board"), c = board.getContext("2d"), words = ["none", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"], say = (n) => words[n] || String(n);
  let M, ground, houses, town = null, beds = [], path = [], done = false, bug = null, drag = -1, best = 0, scale = 1;

  // ---- from the map to the picture and back
  const b64 = (s) => Uint8Array.from(atob(s), (k) => k.charCodeAt(0));
  function high(x, y) {
    const g = M.g, u = Math.max(0, Math.min(g.nx - 1.001, (x - g.x0) / (g.x1 - g.x0) * (g.nx - 1))), v = Math.max(0, Math.min(g.ny - 1.001, (y - g.y0) / (g.y1 - g.y0) * (g.ny - 1))), i = u | 0, j = v | 0, a = u - i, b = v - j, z = (p, q) => ground[q * g.nx + p];
    return (z(i, j) * (1 - a) + z(i + 1, j) * a) * (1 - b) + (z(i, j + 1) * (1 - a) + z(i + 1, j + 1) * a) * b;
  }
  function see(x, y, up = 0) { const X = x - M.cx, Y = y - M.cy, u = X * M.r[0] + Y * M.r[1], d = X * M.f[0] + Y * M.f[1]; return [M.w / 2 + u * M.s, M.h / 2 - (d * M.st + (high(x, y) + up) * M.ex * M.ct) * M.s]; }
  function place(X, Y) { const u = (X - M.w / 2) / M.s; let z = 100, x = 0, y = 0; for (let i = 0; i < 12; i++) { const d = ((M.h / 2 - Y) / M.s - z * M.ex * M.ct) / M.st; x = M.cx + u * M.r[0] + d * M.f[0]; y = M.cy + u * M.r[1] + d * M.f[1]; z = (z + high(x, y)) / 2; } return [x, y]; }

  // ---- how far
  const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const inside = (p, P) => { let k = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > p[1]) !== (P[j][1] > p[1]) && p[0] < (P[j][0] - P[i][0]) * (p[1] - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) k = !k; return k; };
  function edge(p, P) { let m = Infinity, at = P[0]; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[j], b = P[i], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1))), q = [a[0] + dx * t, a[1] + dy * t], d = far(p, q); if (d < m) { m = d; at = q; } } return [inside(p, P) ? 0 : m, at]; }
  const door = () => { let m = Infinity, at = null; for (const q of M.dunes) { const d = edge(q, M.refinery)[0]; if (d < m) { m = d; at = q; } } return at; };
  const yard = (p) => { for (let i = 0; i < houses.length; i += 2) if (Math.abs(houses[i] - p[0]) < 110 && Math.abs(houses[i + 1] - p[1]) < 110 && Math.hypot(houses[i] - p[0], houses[i + 1] - p[1]) < 110) return true; return false; };

  // the fewest stops to wherever's closest to the refinery
  function route() {
    const from = beds.map((b) => edge(b, M.dunes)[0] <= HOP ? -1 : null), order = beds.map((_, i) => i).filter((i) => from[i] === -1);
    for (let k = 0; k < order.length; k++) for (let j = 0; j < beds.length; j++) if (from[j] === null && far(beds[order[k]], beds[j]) <= HOP) { from[j] = order[k]; order.push(j); }
    if (!order.length) return { path: [], left: null, over: false };
    const over = order.filter((i) => edge(beds[i], M.refinery)[0] <= HOP), to = over.length ? over[0] : order.reduce((a, b) => edge(beds[b], M.refinery)[0] < edge(beds[a], M.refinery)[0] ? b : a), p = [];
    for (let i = to; i !== -1; i = from[i]) p.unshift(i); return { path: p, left: edge(beds[to], M.refinery)[0], over: over.length > 0 };
  }

  // ---- drawing
  const seeded = (n) => () => (n = (n * 16807) % 2147483647) / 2147483647;
  function flowers(g, X, Y, s, seed, on) {
    const r = seeded(seed); g.save(); if (!on) g.globalAlpha = .55; g.fillStyle = "rgba(29,43,42,.22)"; g.beginPath(); g.ellipse(X, Y + 2, s * 1.05, s * .5, 0, 0, 7); g.fill();
    for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * s; g.fillStyle = ["#6f8f4e", "#7fa05a", "#5f7f45"][r() * 3 | 0]; g.beginPath(); g.arc(X + Math.cos(a) * d, Y + Math.sin(a) * d * .6 - s * .35, s * (.14 + .14 * r()), 0, 7); g.fill(); }
    for (let i = 0; i < 20; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * s * .95; g.fillStyle = ["#fff4ec", "#f7c9c4", "#f3aaa6", "#ffe3dc"][r() * 4 | 0]; g.beginPath(); g.arc(X + Math.cos(a) * d, Y + Math.sin(a) * d * .6 - s * .44, s * (.08 + .06 * r()), 0, 7); g.fill(); } g.restore();
  }
  function butterfly(g, X, Y, s, turn, open) {
    g.save(); g.translate(X, Y); g.rotate(turn);
    for (const k of [-1, 1]) { g.save(); g.scale(k * open, 1); for (const [dx, dy, rx, ry, ro] of [[.62, -.34, .62, .46, -.5], [.5, .36, .44, .38, .5]]) { g.beginPath(); g.ellipse(dx * s, dy * s, rx * s, ry * s, ro, 0, 7); g.lineWidth = s * .2; g.strokeStyle = "#fff"; g.stroke(); g.fillStyle = "#4f7fd0"; g.fill(); g.lineWidth = s * .08; g.strokeStyle = "#25365f"; g.stroke(); } g.restore(); }
    g.lineCap = "round"; g.lineWidth = s * .15; g.strokeStyle = "#25365f"; g.beginPath(); g.moveTo(0, -s * .45); g.lineTo(0, s * .5); g.stroke(); g.restore();
  }
  const bend = (a, b, t) => { const m = [(a[0] + b[0]) / 2 + Math.abs(b[1] - a[1]) * .16, (a[1] + b[1]) / 2 - Math.abs(b[0] - a[0]) * .14 - 14], u = 1 - t; return [u * u * a[0] + 2 * u * t * m[0] + t * t * b[0], u * u * a[1] + 2 * u * t * m[1] + t * t * b[1]]; };
  function hop(g, a, b, k) { const A = see(...a, 14), B = see(...b, 14); for (const [w, col] of [[9, "#fff"], [4.6, "#2f5fb3"]]) { g.strokeStyle = col; g.lineWidth = w * k; g.lineCap = "round"; g.setLineDash([.1, 13 * k]); g.beginPath(); for (let i = 0; i <= 20; i++) { const p = bend(A, B, i / 20); i ? g.lineTo(...p) : g.moveTo(...p); } g.stroke(); } g.setLineDash([]); }
  function ring(g, p, k) { g.beginPath(); for (let i = 0; i <= 72; i++) { const a = i / 72 * 2 * Math.PI, q = see(p[0] + HOP * Math.cos(a), p[1] + HOP * Math.sin(a)); i ? g.lineTo(...q) : g.moveTo(...q); } g.closePath(); g.fillStyle = "rgba(255,255,255,.26)"; g.fill(); g.lineWidth = 7 * k; g.strokeStyle = "#fff"; g.stroke(); g.lineWidth = 3.4 * k; g.strokeStyle = "#d9447a"; g.stroke(); }
  const stops = () => [door(), ...path.map((i) => beds[i]), ...(done ? [edge(beds[path[path.length - 1]], M.refinery)[1]] : [])];
  function label(g, t, X, Y, k, col = "#1d2b2a") { g.font = `700 ${28 * k}px Jost,sans-serif`; g.textAlign = "center"; g.lineJoin = "round"; g.lineWidth = 9 * k; g.strokeStyle = "rgba(250,244,230,.92)"; t.split("\n").forEach((l, i) => { g.strokeText(l, X, Y + i * 32 * k); g.fillStyle = col; g.fillText(l, X, Y + i * 32 * k); }); }
  function paint(g = c, k = Math.max(1, .62 / scale), live = true) {
    g.clearRect(0, 0, M.w, M.h); if (town) g.drawImage(town, 0, 0, M.w, M.h); const s = stops();
    if (!done) ring(g, s[s.length - 1], k); for (let i = 1; i < s.length; i++) hop(g, s[i - 1], s[i], k);
    label(g, "the airport dunes", 24 + 122 * Math.min(k, 1.5), 22 + 24 * Math.min(k, 1.5), Math.min(k, 1.5), "#2f5fb3"); label(g, "the refinery’s patch\nis in here somewhere", 1035, 1262, Math.min(k, 1.5), "#2f5fb3");
    beds.map((b, i) => [see(...b), i]).sort((a, b) => a[0][1] - b[0][1]).forEach(([[X, Y], i]) => flowers(g, X, Y, 26 * k, 7 + i * 31, path.includes(i)));
    if (live && bug) butterfly(g, bug.X, bug.Y, 19 * k, bug.turn, bug.open); else if (!live) { const e = see(...s[s.length - 1], 30); butterfly(g, e[0], e[1] - 10, 22 * k, .2, 1); }
  }

  // ---- the butterfly goes wherever it can, one hop at a time
  const key = (p) => p.map((v) => Math.round(v)).join();
  let trip = [], began = 0, sat = null, running = false;
  function go() {
    const s = stops(), at = sat ? s.findIndex((p) => key(p) === key(sat)) : 0; trip = at >= 0 ? s.slice(at) : s; if (at < 0) sat = s[0]; began = performance.now(); wake();
  }
  function wake() { if (!running) { running = true; requestAnimationFrame(step); } }
  function step(now) {
    const quiet = still.matches, T = 620; const gone = Math.max(0, now - began); let k = Math.floor(gone / T), t = (gone % T) / T; if (quiet) k = trip.length;
    if (k >= trip.length - 1) { sat = trip[trip.length - 1]; const p = see(...sat, 30); bug = { X: p[0], Y: p[1] - 8 + (quiet ? 0 : Math.sin(now / 420) * 2), turn: Math.sin(now / 900) * .16, open: quiet ? 1 : .62 + .38 * Math.abs(Math.sin(now / 260)) }; if (done && !told) finish(); }
    else { sat = trip[k]; const a = see(...trip[k], 30), b = see(...trip[k + 1], 30), e = t * t * (3 - 2 * t), p = bend(a, b, e), q = bend(a, b, Math.min(1, e + .04)); bug = { X: p[0], Y: p[1] - 8 - Math.sin(e * Math.PI) * 16, turn: Math.max(-.7, Math.min(.7, (q[0] - p[0]) * .06)), open: .25 + .75 * Math.abs(Math.sin(now / 55)) }; }
    paint(); if ((quiet && k >= trip.length - 1) || document.hidden) { running = false; return; } requestAnimationFrame(step);
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden && M) { began = performance.now(); trip = [sat || door()]; wake(); } });

  // ---- what it says
  let told = false; const tell = (t) => { $("said").textContent = t; };
  function finish() {
    told = true; const n = path.length, yards = path.filter((i) => yard(beds[i])).length, W = say(n)[0].toUpperCase() + say(n).slice(1);
    let t; if (n <= 8) t = yards < 5 ? `${W}. That’s the fewest there is. You went down past the water plant. The sandy slope behind it is what a federal plan from 1998 calls “a potential movement corridor”.` : `${W}. That’s the fewest there is.`; else if (n === 9) t = "Nine, and it’s across. That’s as few as it takes if you stick to the road and people’s front yards."; else t = `It’s across, in ${say(n)}. It can be done in ${n === 10 ? "nine" : "nine, or in eight if you leave the houses"}.`;
    tell(t); best = best ? Math.min(best, n) : n; try { localStorage.setItem("flower-beds", String(best)); } catch {} $("after").hidden = false; $("score").textContent = `your fewest: ${best}`;
  }
  function change(note) {
    const r = route(); path = r.path; done = r.over; told = false; $("after").hidden = !done; $("count").textContent = beds.length ? `${beds.length} ${beds.length === 1 ? "bed" : "beds"}` : "no beds yet"; $("undo").disabled = $("again").disabled = !beds.length; keep();
    if (note) tell(note); else if (!beds.length) tell("It’s in the dunes. Tap anywhere in the circle to plant the first bed."); else if (!done) { const last = beds.length - 1, lost = !path.includes(last) && !reach(last); if (lost) { const d = Math.min(edge(beds[last], M.dunes)[0], ...beds.map((b, i) => i !== last && reach(i) ? far(b, beds[last]) : Infinity)); tell(`Too far. It’s ${num(d)} feet from the nearest stop, and it hardly ever does more than ${HOP}.`); } else tell(`${num(r.left)} feet to go.`); } else tell("There it goes.");
    go();
  }
  function reach(i) { const seen = new Set(beds.map((b, k) => edge(b, M.dunes)[0] <= HOP ? k : -1).filter((k) => k >= 0)), q = [...seen]; while (q.length) { const a = q.pop(); beds.forEach((b, k) => { if (!seen.has(k) && far(beds[a], b) <= HOP) { seen.add(k); q.push(k); } }); } return seen.has(i); }
  // Imperial Highway: the two roadways, west to east. South of them is town, north of them is the airport's.
  const EAST = [[-9049, 4818], [-8621, 4842], [-7467, 4849], [-7291, 4867], [-7062, 4901], [-6715, 4955], [-6357, 5008], [-6053, 5025], [-3532, 5027], [-951, 5046], [1500, 5060]], WEST = [[-8622, 4878], [-7575, 4890], [-7336, 4916], [-6941, 4981], [-6477, 5054], [-6179, 5079], [-951, 5095], [1500, 5110]];
  const along = (L, x) => { if (x <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (x <= L[i][0]) return L[i - 1][1] + (x - L[i - 1][0]) / (L[i][0] - L[i - 1][0]) * (L[i][1] - L[i - 1][1]); return L[L.length - 1][1]; };
  function wrong(p) { if (inside(p, M.dunes)) return "That’s the dunes. It lives there already."; if (inside(p, M.refinery)) return "That’s the refinery. It’s already got a patch in there."; if (p[1] > along(WEST, p[0]) + 26) return "That side of the road’s the airport."; if (p[1] > along(EAST, p[0]) - 26) return "That’s the middle of Imperial Highway."; if (!inside(p, M.land)) return "That’s the ocean."; return ""; }

  // ---- hands
  const spot = (e) => { const r = board.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * M.w, (e.clientY - r.top) / r.height * M.h]; };
  const near = (X, Y) => { let m = 34 * Math.max(1, .62 / scale), at = -1; beds.forEach((b, i) => { const p = see(...b), d = Math.hypot(p[0] - X, p[1] - 8 - Y); if (d < m) { m = d; at = i; } }); return at; };
  board.addEventListener("pointerdown", (e) => { if (!M || e.button) return; const [X, Y] = spot(e), i = near(X, Y); if (i >= 0) { drag = i; board.setPointerCapture(e.pointerId); board.classList.add("held"); e.preventDefault(); } });
  board.addEventListener("pointermove", (e) => { if (!M) return; const [X, Y] = spot(e); if (drag < 0) { board.style.cursor = near(X, Y) >= 0 ? "grab" : "crosshair"; return; } const p = place(X, Y); if (!wrong(p)) { beds[drag] = p; change(); } });
  // a tap on the line of the circle counts as inside it
  function onto(p) { const s = stops(), q = s[s.length - 1], d = far(p, q), k = (HOP - 1) / d; return !done && d > HOP - 1 && d < HOP + 5 / scale / M.s ? [q[0] + (p[0] - q[0]) * k, q[1] + (p[1] - q[1]) * k] : p; }
  const drop = () => { drag = -1; board.classList.remove("held"); }; board.addEventListener("pointerup", drop); board.addEventListener("pointercancel", drop);
  board.addEventListener("click", (e) => { if (!M) return; const [X, Y] = spot(e); if (near(X, Y) >= 0) return; const p = onto(place(X, Y)), w = wrong(p); if (w) return tell(w); if (beds.length >= 40) return tell("That’s forty flower beds. The town’s run out of buckwheat."); if (done) return tell("It’s already across. Start again and see if you can do it in fewer."); beds.push(p); change(); });
  // with a keyboard: arrows move a little cross, Enter plants
  let cross = null; board.addEventListener("keydown", (e) => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!M || (!k && e.key !== "Enter" && e.key !== " ")) return; e.preventDefault(); if (!cross) { const s = stops(); cross = see(...s[s.length - 1]); } if (k) { const d = e.shiftKey ? 60 : 16; cross = [Math.max(0, Math.min(M.w, cross[0] + k[0] * d)), Math.max(0, Math.min(M.h, cross[1] + k[1] * d))]; const p = place(...cross), s = stops(), q = s[s.length - 1]; tell(wrong(p) || `${num(far(p, q))} feet from the butterfly.`); $("cross").style.cssText = `display:block;left:${cross[0] / M.w * 100}%;top:${cross[1] / M.h * 100}%`; } else { const p = place(...cross), w = wrong(p); if (w) return tell(w); if (done) return; beds.push(p); change(); } });
  board.addEventListener("blur", () => { $("cross").style.display = "none"; });
  $("undo").onclick = () => { beds.pop(); change(); }; $("again").onclick = () => { beds = []; sat = null; change(); };

  // ---- a link that remembers, and a picture to keep
  const pack = () => beds.map(([x, y]) => [x + 12000, y + 5000].map((v) => Math.max(0, Math.round(v / 10)).toString(36).padStart(3, "0")).join("")).join("");
  const unpack = (s) => (/^[0-9a-z]{6,240}$/.test(s) && s.length % 6 === 0 ? s.match(/.{6}/g).map((q) => [parseInt(q.slice(0, 3), 36) * 10 - 12000, parseInt(q.slice(3), 36) * 10 - 5000]).filter((p) => !wrong(p)) : []);
  function keep() { try { history.replaceState(null, "", beds.length ? "#" + pack() : location.pathname); } catch {} }
  $("copy").onclick = async () => { try { await navigator.clipboard.writeText(HOME + "#" + pack()); $("copy").textContent = "Copied"; } catch { $("copy").textContent = "It’s in the address bar"; } setTimeout(() => { $("copy").textContent = "Copy your route"; }, 2400); };
  async function card() {
    await document.fonts.load("700 60px Jost").catch(() => {}); const k = Object.assign(document.createElement("canvas"), { width: 1400, height: 1750 }), g = k.getContext("2d"), t = Object.assign(document.createElement("canvas"), { width: M.w, height: M.h }); paint(t.getContext("2d"), 1.15, false); g.fillStyle = "#1d2b2a"; g.fillRect(0, 0, 1400, 1750); g.drawImage(t, 0, 0);
    g.fillStyle = "#f3ecdb"; g.font = "700 92px Jost,sans-serif"; g.fillText(`Across town in ${say(path.length)}.`, 62, 1508); g.font = "500 43px Jost,sans-serif"; g.fillText("The El Segundo blue hardly ever flies farther than 656 feet.", 64, 1584); g.fillStyle = "#9fc0f0"; g.fillText("pointcast.xyz/flower-beds", 64, 1668); g.fillStyle = "#93a19c"; g.font = "500 24px Jost,sans-serif"; g.fillText("Map: OpenStreetMap contributors, Overture", 64, 1716); return k;
  }
  $("save").onclick = async () => { const k = await card(), b = await new Promise((r) => k.toBlob(r, "image/jpeg", .9)), f = new File([b], `across-town-in-${path.length}.jpg`, { type: "image/jpeg" }); if (/iPhone|iPad|Android/.test(navigator.userAgent) && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e && e.name === "AbortError") return; } } const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };

  // ---- open up
  const size = () => { scale = board.getBoundingClientRect().width / 1400 || 1; if (M) wake(); }; addEventListener("resize", size);
  async function open() {
    try { M = await (await fetch("map.json")).json(); } catch { tell("The map didn’t come. Try again in a minute."); return; }
    ground = b64(M.g.z); houses = new Int16Array(b64(M.houses).buffer); board.width = M.w; board.height = M.h; size(); try { best = Number(localStorage.getItem("flower-beds")) || 0; } catch {} if (best) $("score").textContent = `your fewest: ${best}`;
    const im = new Image(); im.onload = () => { town = im; wake(); }; im.src = "town.webp"; const was = unpack(location.hash.slice(1)); if (was.length) { beds = was; const n = route(); change(n.over ? undefined : `Somebody’s got ${say(was.length)} in already. Carry on from here.`); } else change();
  }
  window.BEDS = { far, get map() { return M; }, get beds() { return beds; }, set beds(b) { beds = b; change(); }, get path() { return path; }, get done() { return done; }, place, see, wrong, route, yard, card, pack, unpack, edge }; open();
})();
