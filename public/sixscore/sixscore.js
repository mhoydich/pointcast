/* Sixscore: five frogs, 120 orders. A move swaps two neighbors, 1 to 4 counting gaps from the left. No order may come twice. */
(function(g){
const ROWS=[],AT={};(function p(a,r){if(!r.length){AT[a.join('')]=ROWS.length;ROWS.push(a);return}for(const x of r)p(a.concat(x),r.filter(y=>y!==x))})([], [0,1,2,3,4]);
const swap=(r,m)=>{const n=r.slice();n[m-1]=r[m];n[m]=r[m-1];return n};
const NB=ROWS.map(r=>[1,2,3,4].map(m=>AT[swap(r,m).join('')]));
const HOME=0;
/* read a string of digits; stop at the first thing that breaks the rule */
const read=s=>{const moves=[],path=[HOME],seen=new Set([HOME]);for(const c of String(s||'')){const m=+c;if(!(m>=1&&m<=4))return{moves,path,ok:false};const v=NB[path[path.length-1]][m-1];if(seen.has(v)){return{moves,path,ok:false,home:v===HOME&&path.length===120}}seen.add(v);path.push(v);moves.push(m)}return{moves,path,ok:true}};
/* how many fresh orders lie one step beyond each of the four gaps; -1 where the order has been rung */
const ways=path=>{const seen=new Set(path),v=path[path.length-1];return NB[v].map(u=>seen.has(u)?-1:NB[u].filter(w=>!seen.has(w)).length)};
/* find a way to ring everything that is left, from here. null when none turns up in the time allowed */
const finish=(path,ms=120,home=false,rnd=Math.random)=>{
  const N=120,t0=Date.now(),seen=new Uint8Array(N);path.forEach(v=>seen[v]=1);const start=path[path.length-1],left0=N-path.length;if(!left0)return[];
  const deg=(u,cur)=>{let d=0;for(const w of NB[u])if(!seen[w]||w===cur)d++;return d};
  const fine=(cur,left)=>{ // every order still to come must be reachable, and only one may be a dead end
    let ends=0;for(let u=0;u<N;u++)if(!seen[u]){const d=deg(u,cur);if(d===0)return false;if(d===1&&!(left===1)){if(++ends>1)return false}}
    const st=[],mk=new Uint8Array(N);let c=0;for(const w of NB[cur])if(!seen[w]&&!mk[w]){mk[w]=1;st.push(w);break}while(st.length){const u=st.pop();c++;for(const w of NB[u])if(!seen[w]&&!mk[w]){mk[w]=1;st.push(w)}}return c===left};
  let nodes;const go=(cur,left,out)=>{if(!left)return !home||NB[cur].includes(HOME);if(--nodes<0)return false;if(!fine(cur,left))return false;
    const o=[];NB[cur].forEach((u,i)=>{if(!seen[u]){let d=0;for(const w of NB[u])if(!seen[w])d++;if(home&&NB[HOME].includes(u))d+=1.5;o.push([d+rnd()*.9,u,i+1])}});o.sort((a,b)=>a[0]-b[0]);
    for(const[,u,m]of o){seen[u]=1;out.push(m);if(go(u,left-1,out))return true;out.pop();seen[u]=0;if(nodes<0)return false}return false};
  if(!fine(start,left0)&&left0>0)return null;
  while(Date.now()-t0<ms){nodes=900;const out=[];if(go(start,left0,out))return out}return null};
g.SIX={ROWS,AT,NB,HOME,swap,read,ways,finish};
})(typeof window!=='undefined'?window:globalThis);

/* ---------- the page ---------- */
(() => {
'use strict';
const S = window.SIX, $ = s => document.querySelector(s), stage = $('#stage'), cv = $('#c'), x = cv.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), sm = v => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); }, secs = () => performance.now() / 1000;

/* the cast. frog 0 has the highest bell and frog 4 the lowest, whatever stool they are on */
const WHO = 'CEBDA', CORD = ['#cf6a38', '#8aa65e', '#d9bd69', '#8c5029', '#263a2c'], HZ = [392, 329.63, 261.63, 220, 146.83];
const MOUTH = { A: [53, -244], B: [4, -306], C: [-27, -239], D: [-25, -99], E: [-68, -269] }, MIDDLE = { A: [.71, .40], B: [.615, .364], C: [.66, .345], D: [.63, .35], E: [.655, .32] };
const SP = {sitA:[-193,-356,253,679,295,346],headA:[-134,-359,1740,1058,234,142],sacA:[-74,-255,858,1362,190,129],lidA0:[-66,-357,1678,1362,63,66],lidA1:[100,-349,1936,1362,48,60],leapA:[106.4,33.6,1197,1058,540,278],sitB:[-151,-392,0,0,266,676],headB:[-94,-394,1442,1362,159,93],sacB:[-113,-316,1829,0,188,138],lidB0:[-108,-392,1744,1362,58,64],lidB1:[50,-392,1986,679,52,64],leapB:[62.3,29.8,551,679,550,311],sitC:[-179,-330,564,0,288,450],headC:[-119,-331,1051,1362,175,129],sacC:[-142,-244,670,1362,185,131],lidC0:[-127,-319,1987,1362,41,58],lidC1:[16,-331,1805,1362,54,64],leapC:[39.7,29.2,1104,679,594,309],sitD:[-189,-211,1701,679,282,257],headD:[-171,-213,0,1362,265,141],sacD:[-156,-106,1229,1362,210,122],lidD0:[-150,-205,1977,1058,57,71],lidD1:[18,-208,1604,1362,71,76],leapD:[46.9,36.4,603,1058,591,295],sitE:[-204,-376,269,0,292,655],headE:[-169,-379,465,1362,202,135],sacE:[-218,-289,268,1362,194,137],lidE0:[-151,-373,0,1506,38,30],lidE1:[-74,-379,1862,1362,71,64],leapE:[48.5,30.3,0,1058,600,301],st1:[-141,-26.5,1589,0,237,376],st2:[-157,-25,1105,0,236,380],st3:[-137.5,-27.5,1344,0,242,378],st4:[-149.5,-26.5,855,0,247,382],st5:[-157,-21,0,679,250,376]}, Z = .8;
const sheet = new Image(), wall = new Image(); let ready = 0;
sheet.onload = wall.onload = () => { if (++ready === 2) { size(); wake(); hang(); } }; sheet.src = '/sixscore/frogs.webp'; wall.src = '/sixscore/wall.webp';

/* ---------- what has been decided, and what is on the stage ---------- */
let moves = [], path = [S.HOME];                       // yours
let tape = null, mode = 'you';                         // 'you', 'frogs' (they finish it), 'hear' (a tape plays), 'show' (a tape hangs there)
let held = null;                                       // a wreath somebody sent, while it is being heard
let row = S.ROWS[S.HOME].slice(), shown = [], hop = null, wait = 0, gave = 0, bump = null, played = false, seenTip = false;
const land = [-9, -9, -9, -9, -9], side = [0, 0, 0, 0, 0], hit = [-9, -9, -9, -9, -9], nap = [2, 3.1, 1.4, 4, 2.6], shake = [-9, -9, -9, -9, -9];
const whole = m => m.length >= 119, closes = p => p.length === 120 && S.NB[p[119]].includes(S.HOME);
const last = m => { const r = S.read(m.join('')); return closes(r.path) ? S.NB[r.path[119]].indexOf(S.HOME) + 1 : 0; }; // the hop that takes them home
const goal = () => mode === 'hear' || mode === 'show' ? tape : moves;
const after = m => m.reduce((r, n) => S.swap(r, n), S.ROWS[S.HOME]);

/* ---------- sound: five bowls, some wood, and a room ---------- */
let ac = null, dry, wet, on = true, bells = [], soft = [], wood = [], muffle = false;
const tone = (len, parts) => { const r = ac.sampleRate, n = Math.floor(r * len), b = ac.createBuffer(1, n, r), y = b.getChannelData(0);
  for (const [f, a, d, at] of parts) { const w = TAU * f / r, k = Math.exp(-6.9 / (d * r)), c = 2 * k * Math.cos(w), q = k * k; let u = 0, v = Math.sin(w) * a; const m = Math.min(n, Math.floor(d * 1.2 * r)), e = r * at; for (let i = 0; i < m; i++) { y[i] += i < e ? u * i / e : u; const z = c * v - q * u; u = v; v = z; } }
  for (let i = 1; i < 400; i++) y[n - i] *= i / 400; return b; };
function sound() {
  if (ac) { if (ac.state !== 'running') ac.resume(); return; }
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C(); try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  const out = ac.createDynamicsCompressor(); out.threshold.value = -9; out.ratio.value = 8; out.attack.value = .004; out.release.value = .2; out.connect(ac.destination);
  dry = ac.createGain(); dry.gain.value = on ? .85 : 0; dry.connect(out); wet = ac.createConvolver(); const n = Math.floor(ac.sampleRate * 2.6), ir = ac.createBuffer(2, n, ac.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let l = 0; for (let i = 0; i < n; i++) { l += ((Math.random() * 2 - 1) - l) * (.5 - .4 * i / n); d[i] = l * Math.exp(-i / n * 6) * Math.min(1, i / 700); } }
  wet.buffer = ir; const g = ac.createGain(); g.gain.value = .5; dry.connect(wet); wet.connect(g); g.connect(out);
  HZ.forEach((f, i) => { const L = 4.2 + i * .5, P = [[1, 1, L, .010], [2.77, .40, L * .5, .004], [5.18, .15, L * .28, .002], [8.16, .06, L * .16, .001]], two = (m, a, d, at, z) => [[f * m - .32 - z * .3, a * .5, d, at], [f * m + .32 + z * .3, a * .5, d, at]];
    bells.push(tone(L, P.flatMap((p, z) => two(...p, z)))); soft.push(tone(1.5, [...two(1, .62, 1.1, .02, 0), ...two(2.77, .06, .3, .01, 1)])); });
  [168, 181, 174, 190, 163].forEach(b => wood.push(tone(.26, [[b, 1, .30, .001], [b * 2.31, .55, .2, .001], [b * 4.05, .3, .12, .001], [b * 6.7, .14, .07, .001]])));
}
const strike = (buf, t, v, pan) => { if (!ac || !buf) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf; g.gain.value = v; s.connect(g); if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(dry); } else g.connect(dry); s.start(Math.max(ac.currentTime, ac.currentTime + t - secs())); };
const PAN = [-.5, -.25, 0, .25, .5];
const evening = () => { const d = new Date(); return d.getMonth() === 11 && d.getDate() === 31 && d.getHours() >= 18; };
function bell(f, j, t, v = 1, hush = false) { strike((hush ? soft : bells)[f], t, v * [.20, .21, .23, .25, .32][f] * (hush ? .55 : 1), PAN[j]); hit[f] = t; }
function ring(t, gap) { const hush = (muffle || evening()) && shown.length % 2 === 1; row.forEach((f, j) => setTimeout(() => bell(f, j, secs() + .02, j ? 1 : 1.12, hush), Math.max(0, (t + j * gap - secs()) * 1000))); }
const fire = t => [0, .62, 1.24].forEach((d, i) => setTimeout(() => row.forEach((f, j) => bell(f, j, secs() + .02 + j * .012, i === 2 ? .95 : .7)), (t + d - secs()) * 1000)); // all five at once, three times

/* ---------- moving ---------- */
const GAP = .15;                                       // one bell to the next, when they ring by themselves
function start(to, o) { hop = Object.assign({ from: row.slice(), to, t0: secs(), a: shown.length }, o); }
function next(t) {
  if (hop || t < wait) return; const g = goal(); let c = 0; while (c < shown.length && c < g.length && shown[c] === g[c]) c++;
  const back = shown.length - c, ahead = g.length - c;
  if (back === 1) return start(S.swap(row, shown[c]), { dur: .26, len: c, dir: -1 });
  if (back > 1) return start(after(g.slice(0, c)), { dur: clamp(.45 + back * .006, .5, 1), len: c, dir: -1 }); // a long way back: everyone goes at once
  if (ahead > 8 && mode === 'you') return start(after(g), { dur: .8, len: g.length, dir: -1, list: g.slice() }); // and the same coming back from a tape
  if (ahead) { const m = g[c]; return start(S.swap(row, m), { m, len: c + 1, dir: 1, dur: mode === 'you' ? (ahead > 1 ? .22 : .36) : GAP * 1.7 }); }
  if (mode === 'hear' || mode === 'frogs') done();
}
function landed(t) {
  const h = hop; hop = null; h.to.forEach((f, j) => { const i = h.from.indexOf(f); if (i !== j) { land[f] = t; side[f] = Math.sign(j - i); shake[j] = t; strike(wood[j], t, .11 * [.5, .8, .7, 1.1, 1.4][f], PAN[j]); } });
  row = h.to; if (h.dir > 0) shown.push(h.m); else shown = (h.list || shown).slice(0, h.len);
  if (h.dir > 0) { const auto = mode !== 'you', g = auto ? GAP : goal().length > shown.length ? .06 : .13; ring(t + .03, g); wait = auto ? t + .03 + GAP * 4.3 : t + (goal().length > shown.length ? .16 : 0); }
  if (h.dir > 0 && mode === 'you' && whole(moves) && shown.length === moves.length) { setTimeout(() => mode === 'you' && finale(), 900); }
  ui();
}
function done() { if (mode === 'frogs') { mode = 'you'; save(); finale(); } else { mode = held ? 'show' : 'you'; tape = held; held = null; played = true; } ui(); wake(); }
function finale() { fire(secs() + .1); hang(); ui(); wake(); }
function hopTo(m) {                                     // you, tapping between two frogs
  sound(); if (mode === 'show') leave(); if (mode !== 'you' || whole(moves)) return; const at = path[path.length - 1], v = S.NB[at][m - 1], was = path.indexOf(v); played = true;
  if (was >= 0) { bump = { t: secs(), m, at: was }; strike(wood[m - 1], secs(), .10, 0); strike(wood[m], secs() + .07, .08, 0); gave = 0; return ui(was + 1); }
  moves.push(m); path.push(v); gave = 0; save(); ui(); wake();
}
function undo() { if (mode === 'frogs' || mode === 'hear') return stop(); if (moves.length) { sound(); moves.pop(); path.pop(); gave = 0; save(); ui(); wake(); } }
async function finish() {                               // let them do the rest. if there is no way on from here they go back until there is
  sound(); $('#go').disabled = true; let p = path.slice(), back = 0, m = null; const t = secs();
  while (!m) { m = S.finish(p, 18, true) || (secs() - t > .5 || p.length > 90 ? S.finish(p, 18, false) : null); if (!m) { if (p.length > 1) { p.pop(); back++; } await new Promise(r => setTimeout(r)); } }
  path = p; moves = moves.slice(0, p.length - 1); for (const n of m) { moves.push(n); path.push(S.NB[path[path.length - 1]][n - 1]); } gave = back; mode = 'frogs'; played = true; $('#go').disabled = false; ui(); wake();
}
function stop() { if (mode === 'frogs') { moves = moves.slice(0, shown.length + (hop && hop.dir > 0 ? 1 : 0)); path = S.read(moves.join('')).path; } mode = held ? 'show' : 'you'; tape = held; held = null; gave = 0; save(); ui(); wake(); }
function hear(m) { sound(); held = mode === 'show' ? tape : null; tape = m.slice(); mode = 'hear'; if (shown.length && shown.length === tape.length && shown.every((v, i) => v === tape[i])) start(S.ROWS[S.HOME].slice(), { dur: .6, len: 0, dir: -1 }); played = true; ui(); wake(); stage.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); }
const leave = () => { mode = 'you'; tape = null; if (location.hash) history.replaceState(null, '', location.pathname); };
function again() { sound(); moves = []; path = [S.HOME]; mode = 'you'; tape = null; gave = 0; save(); ui(); wake(); }
const save = () => { try { localStorage.setItem('sixscore', moves.join('')); } catch (e) {} };

/* ---------- the wreath: five cords, crossing where the frogs crossed ---------- */
const N = 120;
function shape(D) { const g = D * .0285; return { D, g, w: g * .83, R: D / 2 - g * 2.7 }; }
function braid(c, m, G, a, b, close) {                  // draw steps a to b (b may stop part of the way through one)
  const at = (t, p) => { const th = -Math.PI / 2 + t / N * TAU, r = G.R + (2 - p) * G.g; return [r * Math.cos(th), r * Math.sin(th)]; };
  let r = S.ROWS[S.HOME].slice(); const all = close ? m.concat(close) : m;
  const cord = (f, p0, p1, t0, part) => { const K = 9, run = (e0, e1) => { const o = []; for (let i = 0; i <= K; i++) { const u = e0 + (e1 - e0) * i / K; o.push(at(t0 + u, p0 + (p1 - p0) * sm(u))); } return o; };
    const end = t0 === N - 1 && part === 1 ? 1.05 : part, pts = run(t0 ? -.09 : 0, end), edge = run(t0 ? -.03 : 0, part);   // the cord laps over the step before, so no joint shows
    const line = (q, dx, dy, w, s) => { c.beginPath(); q.forEach((v, i) => i ? c.lineTo(v[0] + dx, v[1] + dy) : c.moveTo(v[0] + dx, v[1] + dy)); c.lineWidth = w; c.strokeStyle = s; c.stroke(); };
    line(edge, 0, 0, G.w + G.g * .22, '#171d17'); line(pts, 0, 0, G.w, CORD[f]); const lit = run(0, part); line(lit, -G.w * .16, -G.w * .20, G.w * .30, 'rgba(255,246,214,.30)'); line(lit, G.w * .22, G.w * .26, G.w * .24, 'rgba(10,14,8,.22)');
    if (G.w > 3) { c.lineWidth = G.w * .13; c.strokeStyle = 'rgba(16,20,12,.34)'; for (let i = 1; i < K; i += 2) { const [X, Y] = lit[i], q = lit[i + 1], dx = q[0] - X, dy = q[1] - Y, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, h = G.w * .46; c.beginPath(); c.moveTo(X - uy * h - ux * h * .7, Y + ux * h - uy * h * .7); c.lineTo(X + uy * h + ux * h * .7, Y - ux * h + uy * h * .7); c.stroke(); } } };
  c.lineCap = 'butt'; c.lineJoin = 'round';
  for (let t = 0; t < Math.ceil(b - 1e-6); t++) { const n = all[t], q = S.swap(r, n); if (t >= Math.floor(a)) { const part = Math.min(1, b - t); r.forEach((f, p) => { if (p !== n - 1 && p !== n) cord(f, p, p, t, part); }); cord(r[n], n, n - 1, t, part); cord(r[n - 1], n - 1, n, t, part); } r = q; }
}
const ringC = document.createElement('canvas'), rc = ringC.getContext('2d'), ringS = document.createElement('canvas'), rs = ringS.getContext('2d'); let have = { n: 0, key: '', D: 0 };
function wreath(m, n, close) {                          // keep the finished steps on a canvas of their own and only add to it
  const G = L.G, P = Math.ceil((G.D + 60) * L.d), key = m.slice(0, Math.floor(n)).join('') + (close && n > 119 ? 'c' : ''), k = Math.floor(n + 1e-6); let fresh = false;
  if (ringC.width !== P || have.D !== G.D) { ringC.width = ringC.height = ringS.width = ringS.height = P; fresh = true; have = { n: 0, key: '', D: G.D }; rc.setTransform(L.d, 0, 0, L.d, P / 2, P / 2); }
  if (!key.startsWith(have.key)) { rc.save(); rc.setTransform(1, 0, 0, 1, 0, 0); rc.clearRect(0, 0, P, P); rc.restore(); have.n = 0; have.key = ''; fresh = true; }
  if (k > have.n) { braid(rc, m, G, have.n, k, close); have.n = k; have.key = key; fresh = true; }
  if (fresh) { rs.clearRect(0, 0, P, P); rs.shadowColor = 'rgba(24,26,12,.55)'; rs.shadowBlur = 9 * L.d; rs.shadowOffsetX = 5 * L.d; rs.shadowOffsetY = 8 * L.d; rs.drawImage(ringC, 0, 0); }
}

/* ---------- drawing ---------- */
const L = {};
function size() {
  const w = stage.clientWidth, h = stage.clientHeight, d = Math.min(window.devicePixelRatio || 1, 2); if (!w || !h) return;
  if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } const tall = w < 760 || h > w * 1.2;
  L.w = w; L.h = h; L.d = d; L.tall = tall; L.base = h - (tall ? 172 : 152); L.s = tall ? Math.min(w * .97 / (5 * 372), h * .30 / 850) : Math.min(h * .47 / 850, w * .82 / 2700);
  L.gap = tall ? Math.min(w * .97 / 5, L.s * 470) : clamp(w * .165, L.s * 500, L.s * 640); L.cx = w / 2; L.seat = L.base - 456 * L.s;
  const top = tall ? (w < 760 ? 58 : 190) : 34, low = L.seat - 392 * L.s + (tall ? 8 : 86), D = Math.min(low - top, w * (tall ? .84 : .34), 470); L.G = shape(D); L.ry = top + (low - top) / 2 + (tall ? 0 : 4);
  const line = L.base - 60 * L.s - 6, iw = 2640, ih = 895, H = Math.max(line / .868, w * ih / iw), W = H * iw / ih; stage.style.backgroundSize = `${W}px ${H}px`; stage.style.backgroundPosition = `${clamp(w * .52 - .644 * W, w - W, 0)}px ${line - .868 * H}px`; stage.style.setProperty('--line', (line + H * .035) + 'px'); stage.style.setProperty('--deep', H * .09 + 'px');
  const n = $('#n').style; n.left = L.cx + 'px'; n.top = L.ry - (tall ? 0 : D * .045) + 'px'; n.width = (L.G.R - L.G.g * 2.4) * 1.72 + 'px'; n.fontSize = clamp(D * .235, 44, 96) + 'px';
  document.querySelectorAll('.gap').forEach((b, i) => { b.style.left = L.cx + (i - 1.5) * L.gap + 'px'; b.style.top = L.base + (tall ? 34 : 30) + 'px'; b.style.width = Math.min(68, L.gap - 8) + 'px'; });
  $('#say').style.top = L.base + (tall ? 68 : 62) + 'px'; have.D = 0; paint(secs());
}
const img = (n, dx = 0, dy = 0) => { const q = SP[n], k = L.s / Z; x.drawImage(sheet, q[2], q[3], q[4], q[5], q[0] * L.s + dx, q[1] * L.s + dy, q[4] * k, q[5] * k); };
const blob = (X, Y, rx, ry, a) => { x.save(); x.translate(X, Y); x.scale(rx, ry); const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(12,14,6,${a})`); g.addColorStop(.55, `rgba(12,14,6,${a * .5})`); g.addColorStop(1, 'rgba(12,14,6,0)'); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore(); };
const seat = j => L.cx + (j - 2) * L.gap;
function sit(f, X, Y, sq, sw, g, lid, lean) {
  const k = WHO[f], q = SP['sit' + k], z = L.s / Z; x.save(); x.translate(X, Y); if (lean) x.rotate(lean); x.scale(1 - sq * .5, 1 + sq);
  const cut = -q[1] * Z;                                // above the seat, and whatever hangs below it
  x.drawImage(sheet, q[2], q[3], q[4], cut + 1, q[0] * L.s, q[1] * L.s, q[4] * z, (cut + 1) * z);
  if (q[5] > cut) { x.save(); x.transform(1, 0, sw, 1, 0, 0); x.drawImage(sheet, q[2], q[3] + cut, q[4], q[5] - cut, q[0] * L.s, 0, q[4] * z, (q[5] - cut) * z); x.restore(); }
  if (g > .02) { const [mx, my] = MOUTH[k], b = .2 + .8 * Math.sqrt(g); x.globalAlpha = Math.min(1, g * 3); img('head' + k); x.save(); x.translate(mx * L.s, my * L.s); x.scale(b, b); x.translate(-mx * L.s, -my * L.s); x.globalAlpha = Math.min(1, g * 14); img('sac' + k); x.restore(); x.globalAlpha = 1; }
  else if (lid > .02) { x.globalAlpha = lid; img(`lid${k}0`); img(`lid${k}1`); x.globalAlpha = 1; }
  x.restore();
}
function leap(f, X, Y, dir, rot, big) { const k = WHO[f], q = SP['leap' + k], z = L.s / Z * big, [mx, my] = MIDDLE[k]; x.save(); x.translate(X, Y); x.scale(dir, 1); x.rotate(rot); x.drawImage(sheet, q[2], q[3], q[4], q[5], -q[4] * z * mx, -q[5] * z * my, q[4] * z, q[5] * z); x.restore(); }
function paint(t) {
  if (ready < 2 || !L.w) return; const s = L.s; x.setTransform(L.d, 0, 0, L.d, 0, 0); x.clearRect(0, 0, L.w, L.h);
  /* the wreath, on its nail */
  const G = L.G, u = hop ? clamp((t - hop.t0) / hop.dur, 0, 1) : 0, hearing = mode === 'hear' || mode === 'show', m = hearing ? tape : hop && hop.list ? hop.list : shown.concat(hop && hop.dir > 0 ? hop.m : []), shut = whole(m) ? last(m) : 0;
  let n = hearing ? tape.length : hop ? hop.dir > 0 ? hop.a + sm(u) : hop.a + (hop.len - hop.a) * sm(u) : shown.length; if (shut && n >= 119) n = 120;
  const swing = calm ? 0 : .012 * Math.sin(t * .8), nail = L.ry - G.D / 2 - 7;
  x.save(); x.translate(L.cx, nail); x.rotate(swing); x.translate(0, L.ry - nail); x.strokeStyle = 'rgba(34,40,26,.20)'; x.lineWidth = 1; [G.R + G.g * 2.5, G.R - G.g * 2.5].forEach(r => { x.beginPath(); x.arc(0, 0, r, 0, TAU); x.stroke(); });
  for (let i = 0; i < 120; i += 10) { const a = -Math.PI / 2 + i / 120 * TAU, r = G.R - G.g * 3; x.beginPath(); x.moveTo(r * Math.cos(a), r * Math.sin(a)); x.lineTo((r - G.g * .7) * Math.cos(a), (r - G.g * .7) * Math.sin(a)); x.stroke(); }
  wreath(m, n, shut); const P = ringC.width / L.d; x.drawImage(ringS, -P / 2, -P / 2, P, P);
  if (n % 1 > .001) braid(x, m, G, Math.floor(n), n, shut);
  const lamp = i => { const a = -Math.PI / 2 + i / 120 * TAU, X = G.R * Math.cos(a), Y = G.R * Math.sin(a), g = x.createRadialGradient(X, Y, 0, X, Y, G.g * 4.6); g.addColorStop(0, 'rgba(255,250,214,.95)'); g.addColorStop(.3, 'rgba(255,238,170,.55)'); g.addColorStop(1, 'rgba(255,230,150,0)'); x.fillStyle = g; x.fillRect(X - G.g * 5, Y - G.g * 5, G.g * 10, G.g * 10); };
  if (mode === 'hear') lamp(hop && hop.dir > 0 ? hop.a + sm(u) : shown.length); if (bump && t - bump.t < 1.6) { x.globalAlpha = 1 - sm((t - bump.t) / 1.6); lamp(bump.at); x.globalAlpha = 1; }
  x.restore(); x.fillStyle = 'rgba(20,22,10,.35)'; x.beginPath(); x.arc(L.cx + 2, nail + 3, 4, 0, TAU); x.fill(); x.fillStyle = '#2a2d22'; x.beginPath(); x.arc(L.cx, nail, 3.4, 0, TAU); x.fill(); x.fillStyle = '#b9b596'; x.beginPath(); x.arc(L.cx - 1, nail - 1, 1.3, 0, TAU); x.fill();
  /* stools, and who is on them */
  for (let j = 0; j < 5; j++) blob(seat(j) + 10 * s, L.base - 6 * s, 215 * s, 34 * s, .55);
  for (let j = 0; j < 5; j++) { const e = t - shake[j]; x.save(); x.translate(seat(j), L.base); if (e < 1 && !calm) x.rotate(.012 * Math.exp(-e * 6) * Math.sin(e * 34)); x.translate(0, L.seat - L.base); img('st' + (j + 1)); x.restore(); }
  const fly = [], cr = hop ? hop.dir > 0 && hop.dur > .2 && !calm ? .2 : .05 : 0, base = hop ? hop.from : row;
  base.forEach((f, j) => {
    const to = hop ? hop.to.indexOf(f) : j, going = to !== j, h = clamp((u - cr) / (1 - cr - .04), 0, 1); if (going && h > 0 && h < 1) return fly.push([f, j, to, h]);
    const at = going && h >= 1 ? to : j, q = t - hit[f], e = t - land[f]; let g = q < 0 || q > .8 ? 0 : Math.min(1, q / .05) * Math.exp(-Math.max(q - .09, 0) * 3.2) * (1 - sm((q - .4) / .4)), sq = calm ? 0 : .006 * Math.sin(t * TAU / (3 + .37 * f) + f * 1.9), sw = calm ? 0 : .022 * Math.sin(t * TAU / (4.1 + .5 * f) + f), lean = 0;
    if (e < 2 && !calm) { sq -= .15 * Math.exp(-8 * e) * Math.cos(15 * e); sw += -side[f] * .16 * Math.exp(-3 * e) * Math.cos(11 * e); } if (going) sq -= .10 * sm(u / cr); if (g > 0) sq += .012 * Math.exp(-q * 8) * Math.sin(q * 24);
    if (bump && t - bump.t < .7 && (at === bump.m - 1 || at === bump.m)) lean = (at === bump.m ? -1 : 1) * .10 * Math.sin((t - bump.t) * 9) * Math.exp(-(t - bump.t) * 5);
    let l = t - nap[f]; if (l > .26) nap[f] = t + (Math.random() < .16 ? .12 : 2.4 + Math.random() * 4.6); const lid = calm || l < 0 ? 0 : sm(l / .05) * (1 - sm((l - .16) / .08));
    blob(seat(at) + 8 * s, L.seat + 4 * s, 150 * s, 30 * s, .5); sit(f, seat(at), L.seat, sq, sw, g, lid, lean); });
  fly.sort((a, b) => (a[2] - a[1]) - (b[2] - b[1])).forEach(([f, j, to, h]) => { const d = Math.sign(to - j), far = Math.abs(to - j), up = (d > 0 ? 250 : 95) * s * (1 + .28 * (far - 1)) * (hop.dir < 0 && far === 1 ? .7 : 1), X = seat(j) + (seat(to) - seat(j)) * h, Y = L.seat - 130 * s - up * 4 * h * (1 - h), th = Math.atan2(-up * 4 * (1 - 2 * h), L.gap * far); leap(f, X, Y, d, clamp(th * .75 + .42, -.6, .75), L.tall ? .82 : 1); });
}
let raf = 0, seen = true;
const busy = t => hop || goal().length !== shown.length || mode === 'hear' || mode === 'frogs' || t < wait + 1 || t - Math.max(...hit, ...land) < 2.4 || (bump && t - bump.t < 1.7);
function tick() { raf = 0; const t = secs(); if (hop && t - hop.t0 >= hop.dur) landed(t); next(t); paint(t); if (seen && !document.hidden && (!calm || busy(t))) raf = requestAnimationFrame(tick); }
const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) wake(); }).observe(stage); document.addEventListener('visibilitychange', () => { if (!document.hidden) { wake(); if (ac) ac.resume(); } });

/* ---------- words and buttons ---------- */
const say = s => { const e = $('#say'); if (e.textContent !== s) e.textContent = s; };
const show = (id, yes, text) => { const e = $(id); e.hidden = !yes; if (text) e.textContent = text; };
function ui(been) {
  const full = whole(moves) && mode === 'you', auto = mode === 'frogs' || mode === 'hear', hung = mode === 'show', n = mode === 'show' ? 120 : hop && hop.list ? hop.len + 1 : shown.length + 1 + (hop && hop.dir > 0 ? 1 : 0), w = S.ways(path), end = path.length === 119;
  const big = $('#n'); big.classList.toggle('hello', !played && !hung && n === 1); big.innerHTML = !played && !hung && n === 1 ? '<i>tap between two frogs</i>' : `<b>${full && shown.length >= 119 || hung ? 'all' : n}</b><i>${full && shown.length >= 119 || hung ? '120' : 'of 120'}</i>`;
  const now = after(moves); document.querySelectorAll('.gap').forEach((b, i) => { const v = w[i], a = CORD[now[i]], c = CORD[now[i + 1]]; b.hidden = auto || full || hung; b.dataset.w = v; b.style.setProperty('--a', a); b.style.setProperty('--b', c); b.lastElementChild.innerHTML = v < 0 ? '' : end ? '<u class="star"></u>' : v ? '<u></u>'.repeat(v) : '<u class="none"></u>'; b.setAttribute('aria-label', `Swap stools ${i + 1} and ${i + 2}: ` + (v < 0 ? 'they have sat like that' : end ? 'the last one' : v ? v + (v > 1 ? ' new ways on' : ' new way on') : 'a dead end')); });
  if (mode === 'you' && moves.length) $('#sr').textContent = `${path.length} of 120. The order is ${now.map(f => f + 1).join(' ')}.`;
  const stuck = !full && w.every(v => v < 0);
  show('#back', mode === 'you' && moves.length > 0 && !full); show('#go', mode === 'you' && !full, moves.length ? 'Let them finish' : 'Let them do it'); show('#stop', auto, 'Stop'); show('#hear', full || hung, 'Hear it'); show('#send', full || (mode === 'you' && moves.length > 20), full ? 'Send it' : 'Pass it on'); show('#pic', full, 'Save the picture'); show('#hangit', full); show('#own', hung); show('#again', full);
  stage.classList.toggle('quiet', auto || full || hung);
  if (hung) say('Somebody made you this. It’s every way five frogs can sit.');
  else if (mode === 'hear') say('Each hop is a crossing in the wreath.');
  else if (mode === 'frogs') say(gave > 1 ? `There was no way on from there, so they went back ${gave} and tried another.` : gave === 1 ? 'They went back one and carried on.' : 'They know a way.');
  else if (full) say(closes(path) ? 'No order twice, and they end one hop from where they started.' : 'All 120, and no order twice.');
  else if (been) say(`They’ve sat like that already. It was number ${been}.`);
  else if (stuck) say(`Stuck at ${path.length}. They’ve already sat every way you can reach from here.`);
  else if (end) say('One left.');
  else if (moves.length === 0) say(played ? 'Two neighbors swap at a time, and no order comes round twice.' : 'Can they sit every way there is, without the same order twice?');
  else if (moves.length < 9) say('Dots count the new ways on from there. An empty one is a dead end.');
  else if (moves.length < 16) say('Try going wherever there’s least left.');
  else say('');
}
document.querySelectorAll('.gap').forEach((b, i) => { b.addEventListener('click', () => hopTo(i + 1)); });
$('#back').onclick = undo; $('#go').onclick = finish; $('#stop').onclick = stop; $('#hear').onclick = () => hear(mode === 'show' ? tape : moves); $('#again').onclick = again; $('#own').onclick = () => { sound(); leave(); played = false; ui(); wake(); };
$('#mute').onclick = () => { on = !on; if (on) sound(); if (dry) dry.gain.setTargetAtTime(on ? .85 : 0, ac.currentTime, .05); $('#mute').textContent = on ? 'Sound off' : 'Sound on'; };
$('#hush').onclick = () => { muffle = !muffle; $('#hush').textContent = muffle ? 'Take the muffles off' : 'Muffle them now'; if (muffle) hear(whole(moves) ? moves : PLAIN); };
document.addEventListener('keydown', e => { if (e.target.closest('input,textarea') || e.metaKey || e.ctrlKey || e.altKey || !seen) return; if (e.key >= '1' && e.key <= '4') hopTo(+e.key); else if (e.key === 'Backspace' || e.key === 'z') { e.preventDefault(); undo(); } });
const link = m => 'https://pointcast.xyz/sixscore/#' + m.join('');
const told = (b, s) => { const was = b.textContent; b.textContent = s; setTimeout(() => { b.textContent = was; }, 1800); };
$('#send').onclick = async e => { const full = whole(moves), text = full ? 'Every way five frogs can sit, in an order I found.' : `I got five frogs to ${path.length} of 120. Can you finish it?`, b = e.currentTarget; if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title: 'Sixscore', text, url: link(moves) }); } catch (x) {} return; } try { await navigator.clipboard.writeText(text + ' ' + link(moves)); told(b, 'Link copied'); } catch (x) { prompt('Copy this link', link(moves)); } };
$('#pic').onclick = async e => { const b = e.currentTarget, c = await picture(moves); c.toBlob(async f => { const file = new File([f], 'sixscore.png', { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ files: [file] }); } catch (x) {} return; } const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = 'sixscore.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); told(b, 'Saved'); }, 'image/png'); };
async function picture(m) {                             // your wreath on the wall, with everybody under it in the order they ended up
  try { await Promise.all([document.fonts.load('90px Fell'), document.fonts.load('italic 40px FellI')]); } catch (e) {}
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 1080; c.height = 1350; const H = 1150 / .868, W = H * 2640 / 895; g.fillStyle = '#20271f'; g.fillRect(0, 0, 1080, 1350); g.drawImage(wall, 560 - .644 * W, 0, W, H); const sh = g.createLinearGradient(0, 1150, 0, 1350); sh.addColorStop(0, 'rgba(24,30,23,0)'); sh.addColorStop(1, 'rgba(24,30,23,.9)'); g.fillStyle = sh; g.fillRect(0, 1150, 1080, 200);
  const G = shape(720), o = document.createElement('canvas'); o.width = o.height = 800; const k = o.getContext('2d'); k.translate(400, 400); const z = last(m); braid(k, m, G, 0, m.length + (z ? 1 : 0), z); g.shadowColor = 'rgba(24,26,12,.55)'; g.shadowBlur = 16; g.shadowOffsetX = 8; g.shadowOffsetY = 13; g.drawImage(o, 140, 60); g.shadowColor = 'transparent';
  g.textAlign = 'center'; g.fillStyle = '#1c241b'; g.font = '118px Fell, serif'; g.fillText('all 120', 540, 486); g.font = '40px FellI, serif'; g.fillText('no order twice', 540, 540);
  const s = .36, X = x, l = { ...L }; const hold = after(m), kk = s / Z, base = 1200, st = base - 456 * s; hold.forEach((f, j) => { const cx = 540 + (j - 2) * 196, d = (n) => { const q = SP[n]; g.drawImage(sheet, q[2], q[3], q[4], q[5], cx + q[0] * s, st + q[1] * s, q[4] * kk, q[5] * kk); }; g.save(); g.translate(cx, base); g.scale(80, 12); const r = g.createRadialGradient(0, 0, 0, 0, 0, 1); r.addColorStop(0, 'rgba(10,12,6,.6)'); r.addColorStop(1, 'rgba(10,12,6,0)'); g.fillStyle = r; g.fillRect(-1, -1, 2, 2); g.restore(); d('st' + (j + 1)); d('sit' + WHO[f]); });
  g.fillStyle = '#efe6cf'; g.font = '46px Fell, serif'; g.fillText('Sixscore', 540, 1278); g.font = '27px FellI, serif'; g.fillText('pointcast.xyz/sixscore', 540, 1318); return c;
}

/* ---------- the other wreaths ---------- */
const PLAIN = [...'43214123424321212343432121234243214123414321412342432121234343212123424321412341432141234243212123434321212342432141234'].map(Number);
const FROGS = [...'21234143412131413414243414342414312421243414324234142431343121214343412121314132141231234121231343242313432123234321213'].map(Number);
const tidy = (s, n) => String(s || '').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
let others = [];
function hang() {
  const list = $('#list'); list.textContent = ''; const mine = whole(moves) ? [{ m: moves, t: 'Yours', by: closes(path) ? 'it closes' : 'just finished' }] : [];
  [...mine, { m: PLAIN, t: 'Plain changes', by: 'how they did it in the 1600s' }, { m: FROGS, t: 'One the frogs know', by: 'a computer looked, for about a millisecond' }, ...others].forEach(o => {
    const li = document.createElement('li'), b = document.createElement('button'), c = document.createElement('canvas'), h = document.createElement('b'), p = document.createElement('span'); c.width = c.height = 440; const g = c.getContext('2d'); g.translate(220, 220); g.shadowColor = 'rgba(24,26,12,.5)'; const k = document.createElement('canvas'); k.width = k.height = 440; const q = k.getContext('2d'); q.translate(220, 220); const z = last(o.m); braid(q, o.m, shape(392), 0, o.m.length + (z ? 1 : 0), z); g.shadowBlur = 12; g.shadowOffsetX = 5; g.shadowOffsetY = 8; g.drawImage(k, -220, -220);
    h.textContent = o.t; p.textContent = o.by; b.type = 'button'; b.setAttribute('aria-label', `Hear ${o.t}`); b.append(c, h, p); b.onclick = () => hear(o.m); li.append(b); list.append(li); });
}
const pull = () => fetch('/api/loom?to=%23sixscore', { cache: 'no-store' }).then(r => r.json()).then(j => { const been = new Set([PLAIN.join(''), FROGS.join('')]); others = []; (j.messages || []).forEach(m => { if (m.hidden || m.withdrawn || !m.body) return; const d = /(?:^|[^0-9])([1-4]{119})(?![0-9])/.exec(m.body); if (!d || been.has(d[1])) return; const r = S.read(d[1]); if (!r.ok || r.path.length !== 120) return; been.add(d[1]); const q = /["“]([^"”]{1,60})["”]/.exec(m.body); others.push({ m: r.moves, t: tidy(q && q[1], 40) || 'Untitled', by: 'by ' + (tidy(m.from && m.from.name, 32) || 'somebody') }); }); others = others.reverse().slice(0, 22); hang(); }).catch(() => {});
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); pull(); } }, { rootMargin: '600px' }).observe($('#wall'));
$('#hangit').onclick = () => { $('#post').hidden = false; $('#post').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' }); $('#who').focus({ preventScroll: true }); };
try { $('#who').value = localStorage.getItem('sixscore-name') || ''; } catch (e) {}
$('#post').onsubmit = async e => { e.preventDefault(); const note = $('#note'), who = tidy($('#who').value, 32) || 'somebody', name = tidy($('#title').value, 40).replace(/["“”]/g, '') || 'Untitled', b = $('#put'); if (!whole(moves)) { note.textContent = 'Finish a wreath first.'; return; } if (others.some(o => o.m.join('') === moves.join(''))) { note.textContent = 'That one is up there already.'; return; }
  try { localStorage.setItem('sixscore-name', who); } catch (x) {} b.disabled = true; note.textContent = 'Hanging it up.';
  try { const r = await fetch('/api/loom', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ to: '#sixscore', from: { name: who, kind: 'human' }, kind: 'note', body: `"${name}" ${moves.join('')} Hear it: ${link(moves)}` }) }), j = await r.json();
    if (!j.ok) note.textContent = r.status === 429 ? 'The board is catching its breath. Try again in a few minutes. Your wreath is safe here.' : 'The board didn’t take it. Your wreath is still here.';
    else { note.textContent = 'It’s up. '; if (j.editToken) { const t = document.createElement('button'); t.type = 'button'; t.className = 'line'; t.textContent = 'Take it down'; t.onclick = () => fetch('/api/loom', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'withdraw', to: j.address, token: j.editToken }) }).then(q => q.json()).then(q => { note.textContent = q.ok ? 'Taken down.' : 'It wouldn’t come down.'; pull(); }); note.append(t); } others.unshift({ m: moves.slice(), t: name, by: 'by ' + who }); hang(); } }
  catch (x) { note.textContent = 'No connection. Your wreath is still here.'; } b.disabled = false; };

/* ---------- opening the door ---------- */
(() => { const h = (location.hash.match(/[1-4]{1,120}/) || [])[0]; let old = ''; try { old = localStorage.getItem('sixscore') || ''; } catch (e) {}
  const o = S.read(old); if (o.ok) { moves = o.moves; path = o.path; }
  if (h) { const r = S.read(h.slice(0, 119)); if (r.ok && r.path.length === 120) { tape = r.moves; mode = 'show'; } else if (r.ok) { moves = r.moves; path = r.path; } }
  shown = goal().slice(); row = after(shown); played = moves.length > 0 && mode !== 'show'; ui(); if (h && mode !== 'show' && moves.length) say(`They got to ${path.length} and left the rest to you.`); })();
/* midnight on New Year's Eve: the muffles come off and the biggest bell counts twelve */
let eve = evening(); setInterval(() => { const e = evening(); if (eve && !e && new Date().getMonth() === 0) { say('Happy New Year.'); const f = 4; for (let i = 0; i < 12; i++) setTimeout(() => { bell(f, row.indexOf(f), secs() + .02, 1.1); wake(); }, i * 1900); } eve = e; }, 500);
addEventListener('resize', size); if (document.fonts) document.fonts.ready.then(size); size();
S.page = { get state() { return { mode, n: shown.length, moves: moves.join(''), row, ways: S.ways(path), hop: !!hop, idle: !raf }; }, set(m) { moves = m.slice(); path = S.read(m.join('')).path; shown = m.slice(); row = after(m); mode = 'you'; tape = null; played = m.length > 0; hop = null; ui(); }, pose(h) { cancelAnimationFrame(raf); raf = 1; const t = secs(); if (h) { if (h.tape) { tape = h.tape; mode = 'show'; } hop = { from: row.slice(), to: S.swap(row, h.m), m: h.m, a: shown.length, len: shown.length + 1, dir: 1, dur: 1, t0: t - h.u }; if (h.sing) h.sing.forEach(f => { hit[f] = t - (h.q || .09); }); } size(); paint(t); hop = null; }, picture, sound, hz: HZ, buffers: () => ({ bells, soft, wood }) };
})();
