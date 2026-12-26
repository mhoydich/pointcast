// Friday posters: renders one Nouns Money poster edition from an edition JSON.
// Usage: node scripts/friday-posters/render.mjs <edition.json> <outDir> [onlyId]
// Each poster: {id, style, title, traits[4], ...style fields}. Styles below; add new ones each week.
// Whole CC0 Nouns only (never glasses alone), original words, no religious imagery.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const HERE = fileURLToPath(new URL('.', import.meta.url));
const req = createRequire(process.env.PLAYWRIGHT_DIR || '/opt/npm-tools/node_modules/');
const { chromium } = req('playwright');
const qrgen = (await import(HERE + 'qr.mjs')).default;

const [, , edFile, outDir, only] = process.argv;
const { palette, images } = JSON.parse(readFileSync(HERE + 'image-data.json', 'utf8'));
const ED = JSON.parse(readFileSync(edFile, 'utf8'));
const posters = ED.posters;
const groups = { body: 'bodies', accessory: 'accessories', head: 'heads', glasses: 'glasses' };
function nounRects(traits, map = c => '#' + c) {
  const grid = Array.from({ length: 32 }, () => Array(32).fill(null));
  for (const t of traits) {
    const part = images[groups[t.split('-')[0]]].find(p => p.filename === t);
    if (!part) throw new Error('No trait ' + t);
    const b = Buffer.from(part.data.slice(2), 'hex');
    const top = b[1], right = b[2], left = b[4];
    let x = left, y = top;
    for (let i = 5; i < b.length; i += 2) {
      let len = b[i]; const c = b[i + 1];
      while (len > 0) { const run = Math.min(len, right - x); if (c) for (let k = 0; k < run; k++) grid[y][x + k] = palette[c]; x += run; len -= run; if (x >= right) { x = left; y++; } }
    }
  }
  let r = '';
  for (let y = 0; y < 32; y++) for (let x = 0; x < 32;) { const c = grid[y][x]; let n = 1; while (x + n < 32 && grid[y][x + n] === c) n++; if (c) r += `<rect x="${x}" y="${y}" width="${n}" height="1" fill="${map(c)}"/>`; x += n; }
  return r;
}
const lum = h => { const n = parseInt(h, 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
const noun = (t, map) => `<svg viewBox="0 0 32 32" shape-rendering="crispEdges" preserveAspectRatio="xMidYMax meet">${nounRects(t, map)}</svg>`;
// one-ink versions: print a Noun in a single ink, light areas left as paper (relief print look)
const ink = (col, cut = 0.72) => c => lum(c) > cut ? 'none' : col;
// a small whole Noun in one ink for repeats: figure in ink, frames and pupils knocked out to the paper, lens whites in ink, so the face still reads
const oneInk = (t, col, paper) => nounRects(t.filter(x => !x.startsWith('glasses')), () => col) + nounRects(t.filter(x => x.startsWith('glasses')), c => lum(c) > 0.93 ? col : paper);
const tone = (dark, light) => c => { const l = lum(c); const k = Math.round(l * 4) / 4; return mix(dark, light, k); };
function mix(a, b, t) { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const ch = s => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t); return '#' + [16, 8, 0].map(s => ch(s).toString(16).padStart(2, '0')).join(''); }

const ff = (pkg, file) => readFileSync(`${HERE}fonts/${file}`).toString('base64');
const faces = [
  ['Fraunces', 400, 'normal', ff('fraunces', 'fraunces-latin-400-normal.woff2')],
  ['Fraunces', 400, 'italic', ff('fraunces', 'fraunces-latin-400-italic.woff2')],
  ['Fraunces', 600, 'italic', ff('fraunces', 'fraunces-latin-600-italic.woff2')],
  ['Bowlby', 400, 'normal', ff('bowlby-one', 'bowlby-one-latin-400-normal.woff2')],
  ['Pacifico', 400, 'normal', ff('pacifico', 'pacifico-latin-400-normal.woff2')],
  ['Elite', 400, 'normal', ff('special-elite', 'special-elite-latin-400-normal.woff2')],
  ['Marker', 400, 'normal', ff('permanent-marker', 'permanent-marker-latin-400-normal.woff2')],
  ['Jost', 400, 'normal', ff('jost', 'jost-latin-400-normal.woff2')],
  ['Jost', 500, 'normal', ff('jost', 'jost-latin-500-normal.woff2')],
  ['Jost', 700, 'normal', ff('jost', 'jost-latin-700-normal.woff2')],
].map(([n, w, s, d]) => `@font-face{font-family:${n};font-weight:${w};font-style:${s};src:url(data:font/woff2;base64,${d}) format('woff2')}`).join('');
const base = `${faces}*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:1350px;position:relative;overflow:hidden}svg{display:block}`;
const foot = (p, color, extra = '') => `<div class="foot" style="position:absolute;left:56px;right:56px;bottom:40px;display:flex;justify-content:space-between;align-items:flex-end;font-family:Jost;font-weight:500;font-size:15px;letter-spacing:.14em;text-transform:uppercase;line-height:1.6;color:${color}${extra}"><span>${ED.title} / ${p.id} / ${p.credit || 'Whole CC0 Noun'}<br>Art note, no cash value, CC0.</span><b style="font-family:Fraunces;font-style:italic;font-weight:600;font-size:32px;letter-spacing:0;text-transform:none;line-height:1">Nouns Money</b></div>`;

// small motifs
const skull0 = (x, y, s, f, bg) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 2a10 10 0 1 1 20 0v4h-3v4h-14v-4h-3z" fill="${f}"/><circle cx="-4" cy="1" r="3" fill="${bg}"/><circle cx="4" cy="1" r="3" fill="${bg}"/><path d="M0 4l-1.5 3h3z" fill="${bg}"/><path d="M-5 8v2M-2 8v2M1 8v2M4 8v2" stroke="${bg}" stroke-width="1"/></g>`;
const star5 = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s})" d="${Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 5 * i - Math.PI / 2, r = i % 2 ? 4.5 : 10; return (i ? 'L' : 'M') + (r * Math.cos(a)).toFixed(2) + ' ' + (r * Math.sin(a)).toFixed(2); }).join('')}Z" fill="${f}"/>`;
const heart0 = (x, y, s, f) => `<path transform="translate(${x} ${y}) scale(${s * .8})" d="M0 10C-12 2-15-7-8-10C-4-12-1-9 0-6C1-9 4-12 8-10C15-7 12 2 0 10Z" fill="${f}"/>`;
const sun0 = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${f}"><circle r="5.5"/>${Array.from({ length: 8 }, (_, i) => `<rect x="-1" y="-11" width="2" height="4" transform="rotate(${i * 45})"/>`).join('')}</g>`;
let MOTIF = 'skull';
const skull = (x, y, s, f, bg) => MOTIF === 'star' ? star5(x, y, s, f) : MOTIF === 'heart' ? heart0(x, y, s, f) : MOTIF === 'sun' ? sun0(x, y, s, f) : skull0(x, y, s, f, bg);
const bone = (len, w, f) => `<g fill="${f}"><rect x="${-len / 2}" y="${-w / 2}" width="${len}" height="${w}" rx="${w / 2}"/>${[-1, 1].map(s => `<circle cx="${s * len / 2}" cy="${-w * .55}" r="${w * .75}"/><circle cx="${s * len / 2}" cy="${w * .55}" r="${w * .75}"/>`).join('')}</g>`;
function qrSvg(url, fill) {
  const q = qrgen(0, 'M'); q.addData(url); q.make(); const n = q.getModuleCount(); let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
  return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${d}" fill="${fill}"/></svg>`;
}


// A figure from scripts/friday-posters/assets (a cut-out Froggo PNG or a drawn public-domain character SVG),
// with an optional whole Noun companion beside it. Falls back to the Noun alone. (added 2026-12-19)
function asset(name) { const b = readFileSync(HERE + 'assets/' + name); return `data:${name.endsWith('.svg') ? 'image/svg+xml' : name.endsWith('.jpg') ? 'image/jpeg' : 'image/png'};base64,${b.toString('base64')}`; }
function figureHTML(p) {
  if (!p.figure) return `<div class="fig">${noun(p.traits)}</div>`;
  const [l, t, w] = p.figureBox || (p.figure.startsWith('froggo') ? [170, 520, 760] : [120, 680, 580]);
  let h = `<img src="${asset(p.figure)}" style="position:absolute;left:${l}px;top:${t}px;width:${w}px;height:${w}px;object-fit:contain;object-position:bottom">`;
  if (p.companion !== false && p.traits) { const [cl, ct, cw] = p.companionBox || [680, 930, 310]; h += `<div style="position:absolute;left:${cl}px;top:${ct}px;width:${cw}px;height:${cw}px">${noun(p.traits)}</div>`; }
  return h;
}

const S = {
  // Posada-style broadside: thin coloured paper, wood-type headline, one-ink relief figure, a verse in a skull-trimmed box.
  broadside: p => `<style>${base}body{background:${p.paper};color:#1b1410;font-family:Fraunces}
.tex{position:absolute;inset:0;opacity:.18;background:repeating-linear-gradient(0deg,#0000 0 3px,#5a2a2a22 3px 4px),repeating-linear-gradient(90deg,#0000 0 7px,#5a2a2a11 7px 8px)}
.k{position:absolute;top:50px;left:0;right:0;text-align:center;font-family:Jost;font-weight:700;font-size:20px;letter-spacing:.5em}
h1{position:absolute;top:84px;left:40px;right:40px;text-align:center;font-family:Bowlby;font-size:118px;line-height:.92;letter-spacing:-.01em}
h2{position:absolute;top:322px;left:40px;right:40px;text-align:center;font-style:italic;font-size:34px}
.fig{position:absolute;left:290px;top:378px;width:500px;height:500px}
.rule{position:absolute;left:70px;right:70px;top:880px;height:6px;border-top:3px solid #1b1410;border-bottom:1px solid #1b1410}
.verse{position:absolute;left:120px;right:120px;top:912px;height:300px;border:3px solid #1b1410;padding:30px 70px;text-align:center;font-size:30px;line-height:1.38}
.verse svg{position:absolute}</style><div class="tex"></div>
<p class="k">${p.kicker}</p><h1>${p.h}</h1><h2>${p.sub}</h2>
<div class="fig">${noun(p.traits, tone('#1b1410', '#fff8f2'))}</div><div class="rule"></div>
<div class="verse">${p.body}<svg width="840" height="300" style="left:0;top:0">${skull(34, 34, 1.6, '#1b1410', p.paper)}${skull(806, 34, 1.6, '#1b1410', p.paper)}${skull(34, 266, 1.6, '#1b1410', p.paper)}${skull(806, 266, 1.6, '#1b1410', p.paper)}</svg></div>
${foot(p, '#1b1410')}`,

  // Dance of Death woodcut: a small framed black block, the crew dancing in a row, capitals and a plain caption.
  dance: p => `<style>${base}body{background:#efe6d2;color:#161310;font-family:Fraunces}
.k{position:absolute;top:70px;left:0;right:0;text-align:center;font-family:Jost;font-weight:500;font-size:18px;letter-spacing:.55em}
.block{position:absolute;left:90px;right:90px;top:130px;height:700px;background:#161310;padding:18px}
.in{position:relative;width:100%;height:100%;border:3px solid #efe6d2;overflow:hidden;background:repeating-linear-gradient(115deg,#161310 0 5px,#3a332b 5px 7px)}
.ground{position:absolute;left:0;right:0;bottom:0;height:150px;background:repeating-linear-gradient(0deg,#161310 0 6px,#efe6d2 6px 8px)}
.row{position:absolute;left:20px;right:20px;bottom:120px;display:flex;justify-content:space-between;align-items:flex-end}
.row div{width:200px;height:200px}.row div:nth-child(odd){transform:translateY(-36px) rotate(-6deg)}.row div:nth-child(even){transform:rotate(5deg)}
.moon{position:absolute;right:70px;top:60px}
h1{position:absolute;top:880px;left:60px;right:60px;text-align:center;font-weight:400;font-size:74px;letter-spacing:.12em;line-height:1.05}
.body{position:absolute;top:1098px;left:170px;right:170px;text-align:center;font-style:italic;font-size:30px;line-height:1.4}
.orn{position:absolute;left:470px;top:1062px}</style>
<p class="k">${p.kicker}</p>
<div class="block"><div class="in"><svg class="moon" width="120" height="120"><circle cx="60" cy="60" r="50" fill="#efe6d2"/><circle cx="84" cy="46" r="46" fill="#2a251f"/></svg><div class="ground"></div>
<div class="row">${p.crew.map(t => `<div>${noun(t, tone('#161310', '#efe6d2'))}</div>`).join('')}</div></div></div>
<h1>${p.h}</h1><svg class="orn" width="140" height="20"><g transform="translate(70 10)">${MOTIF === 'skull' ? bone(90, 8, '#161310') : skull(0, 0, .8, '#161310', '#efe6d2')}</g></svg><p class="body">${p.body}</p>
${foot(p, '#161310')}`,

  // Anatomy plate: aged paper, plate number, sepia engraved figure with lettered callouts and a key.
  anatomy: p => `<style>${base}body{background:#eadfc4;color:#3d2a17;font-family:Fraunces}
.edge{position:absolute;inset:26px;border:2px solid #7a5a37}.edge2{position:absolute;inset:36px;border:1px solid #7a5a37}
.k{position:absolute;top:70px;left:0;right:0;text-align:center;font-size:24px;letter-spacing:.4em}
h1{position:absolute;top:106px;left:0;right:0;text-align:center;font-weight:400;font-size:64px;letter-spacing:.06em}
.fig{position:absolute;left:250px;top:210px;width:580px;height:580px;filter:contrast(1.05)}
.hatch{position:absolute;left:250px;top:210px;width:580px;height:580px;background:repeating-linear-gradient(135deg,#0000 0 4px,#eadfc455 4px 5px);mix-blend-mode:lighten}
svg.lines{position:absolute;left:0;top:0}
.key{position:absolute;top:840px;left:130px;right:130px;font-size:27px;line-height:1.5;column-count:2;column-gap:50px}
.key b{font-style:italic;font-weight:600}
.note{position:absolute;top:1130px;left:130px;right:130px;text-align:center;font-style:italic;font-size:24px;color:#6b4e2e}</style>
<div class="edge"></div><div class="edge2"></div><p class="k">${p.kicker}</p><h1>${p.h}</h1>
<div class="fig">${noun(p.traits, tone('#3d2a17', '#eadfc4'))}</div><div class="hatch"></div>
<svg class="lines" width="1080" height="1350" font-family="Fraunces" font-style="italic" font-size="34" fill="#3d2a17">
${p.calls.map(([L, fx, fy, lx, ly]) => `<line x1="${250 + fx * 580 / 32}" y1="${210 + fy * 580 / 32}" x2="${lx}" y2="${ly}" stroke="#3d2a17" stroke-width="1.5"/><circle cx="${250 + fx * 580 / 32}" cy="${210 + fy * 580 / 32}" r="4"/><text x="${lx + (lx < 540 ? -30 : 10)}" y="${ly + 12}">${L}</text>`).join('')}</svg>
<div class="key">${p.key.map(([L, t]) => `<p><b>${L}.</b> ${t}</p>`).join('')}</div><p class="note">${p.body}</p>
${foot(p, '#3d2a17')}`,

  // X-ray film: blue-black field, the Noun as glowing bone (light where dark), film markers.
  xray: p => `<style>${base}body{background:#05080d;color:#cfe3f2;font-family:Jost}
.film{position:absolute;left:70px;right:70px;top:70px;height:900px;border-radius:14px;background:radial-gradient(ellipse at 50% 45%,#16283a,#070c13 70%);overflow:hidden;box-shadow:inset 0 0 120px #000}
.fig{position:absolute;left:150px;top:120px;width:640px;height:640px;filter:drop-shadow(0 0 14px #9fd3ff88) blur(.4px)}
.R{position:absolute;left:40px;top:30px;width:64px;height:74px;border:3px solid #cfe3f2;font-family:Bowlby;font-size:50px;text-align:center;line-height:66px}
.lab{position:absolute;right:36px;top:30px;text-align:right;font-family:Elite;font-size:22px;line-height:1.5;color:#9fb6c8}
.sc{position:absolute;inset:0;background:repeating-linear-gradient(0deg,#ffffff05 0 2px,#0000 2px 4px)}
h1{position:absolute;top:1010px;left:70px;right:70px;font-family:Jost;font-weight:700;font-size:60px;letter-spacing:.02em}
.body{position:absolute;top:1100px;left:70px;right:300px;font-size:27px;line-height:1.45;color:#8fa9bd}</style>
<div class="film"><div class="fig">${noun(p.traits, c => { const l = lum(c); return l > .86 ? '#22384c' : mix('#f2f8ff', '#4f7895', l * .9); })}</div><div class="R">R</div>
<div class="lab">${p.kicker}</div><div class="sc"></div></div>
<h1>${p.h}</h1><p class="body">${p.body}</p>${foot(p, '#8fa9bd')}`,

  // Cut-paper banners: three strings of tissue flags with skull cut-outs, bright paper, script headline.
  picado: p => {
    const cols = p.flags; let flags = '';
    for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) {
      const x = i * 180 + (r ? 90 : 0) - (r ? 90 : 0), y = r * 200 + 20, c = cols[(i + r * 2) % cols.length];
      flags += `<g transform="translate(${x + 10} ${y})"><path d="M0 0h160v150l-20 12-20-12-20 12-20-12-20 12-20-12-20 12-20-12z" fill="${c}"/>${skull(80, 70, 3.2, p.paper, c)}<path d="M14 18h132M14 130h132" stroke="${p.paper}" stroke-width="5" stroke-dasharray="6 8"/></g>`;
    }
    return `<style>${base}body{background:${p.paper};font-family:Jost;color:#2a1033}
svg.str{position:absolute;left:0;top:0}
.disc{position:absolute;left:290px;top:440px;width:500px;height:500px;border-radius:50%;background:${p.disc};overflow:hidden}.disc svg{width:100%;height:100%}
h1{position:absolute;top:950px;left:40px;right:40px;text-align:center;font-family:Pacifico;font-size:108px;line-height:1.1;color:${p.ink}}
.body{position:absolute;top:1110px;left:150px;right:150px;text-align:center;font-weight:500;font-size:28px;line-height:1.4}</style>
<svg class="str" width="1080" height="440"><path d="M0 20H1080M0 220H1080" stroke="#2a1033" stroke-width="3"/>${flags}</svg>
<div class="disc">${noun(p.traits)}</div><h1>${p.h}</h1><p class="body">${p.body}</p>${foot(p, '#2a1033')}`;
  },

  // Game card: a fat border, a number, the figure on flat colour, a big name at the bottom.
  card: p => `<style>${base}body{background:#e9e2cf;font-family:Jost;color:#1d1a17}
.card{position:absolute;left:110px;right:110px;top:70px;height:1110px;background:#fbf6e8;border:14px solid #1d1a17;border-radius:22px;padding:30px}
.art{position:relative;height:800px;background:${p.ground};border:6px solid #1d1a17;overflow:hidden}
.art svg.n{position:absolute;left:40px;right:40px;bottom:0;width:700px;height:700px}
.num{position:absolute;left:24px;top:14px;font-family:Bowlby;font-size:96px;color:#1d1a17;background:#fbf6e8;padding:0 18px;border:6px solid #1d1a17;line-height:1.2}
h1{margin-top:34px;text-align:center;font-family:Bowlby;font-size:96px;letter-spacing:.02em;line-height:1;white-space:nowrap}
.body{text-align:center;font-family:Fraunces;font-style:italic;font-size:30px;margin-top:22px}
.sk{position:absolute;right:30px;top:30px}</style>
<div class="card"><div class="art"><svg class="n" viewBox="0 0 32 32" shape-rendering="crispEdges">${nounRects(p.traits)}</svg><div class="num">${p.num}</div><svg class="sk" width="90" height="90">${skull(45, 40, 3, '#1d1a17', p.ground)}</svg></div>
<h1>${p.h}</h1><p class="body">${p.body}</p></div>${foot(p, '#1d1a17')}`,

  // Tattoo flash: cream sheet of small designs around one big Noun with a ribbon banner; flat red, green, yellow, black line.
  flash: p => {
    const star = (x, y, r, f) => `<path transform="translate(${x} ${y})" d="${Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * .45 : r; return (i ? 'L' : 'M') + (rr * Math.cos(a)).toFixed(1) + ' ' + (rr * Math.sin(a)).toFixed(1); }).join('')}Z" fill="${f}" stroke="#141414" stroke-width="4"/>`;
    const heart = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 12C-14 2-18-8-10-12C-5-14-1-10 0-7C1-10 5-14 10-12C18-8 14 2 0 12Z" fill="#c8312b" stroke="#141414" stroke-width="1.4"/>`;
    const swallow = (x, y, s, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><path d="M0 0C20-14 46-14 60-6L36 0L62 10C40 16 18 12 0 0Z" fill="#2c5fa6" stroke="#141414" stroke-width="2.4"/><path d="M0 0C-8 4-22 4-30 0C-22-5-8-5 0 0Z" fill="#f2ece0" stroke="#141414" stroke-width="2"/><circle cx="-18" cy="-1" r="2" fill="#141414"/></g>`;
    return `<style>${base}body{background:#f1e8d4;font-family:Marker;color:#141414}
svg.sheet{position:absolute;left:0;top:0}
.fig{position:absolute;left:300px;top:250px;width:480px;height:480px;filter:drop-shadow(5px 5px 0 #141414)}
.num{font-family:Elite;font-size:22px}
h1{position:absolute;top:1020px;left:60px;right:60px;text-align:center;font-family:Marker;font-size:82px;line-height:1}
.body{position:absolute;top:1120px;left:160px;right:160px;text-align:center;font-family:Elite;font-size:27px;line-height:1.4}</style>
<svg class="sheet" width="1080" height="1000">
<text x="60" y="80" class="num" font-family="Elite" font-size="22">No. ${p.num}</text><text x="1020" y="80" text-anchor="end" font-family="Elite" font-size="22">${p.kicker}</text>
${star(150, 240, 56, '#e8b52e')}${star(930, 300, 44, '#3f8a4a')}${heart(150, 720, 3.8)}${heart(930, 720, 3.4)}
${skull(130, 500, 4.2, '#141414', '#f1e8d4')}${skull(950, 500, 3.6, '#141414', '#f1e8d4')}${star(540, 160, 30, '#c8312b')}
<g transform="translate(540 820)"><path d="M-330 -40h660l-40 50 40 50h-660l40-50z" fill="#c8312b" stroke="#141414" stroke-width="6"/><path d="M-280 -40h560v100h-560z" fill="#f1e8d4" stroke="#141414" stroke-width="6"/>
<text y="26" text-anchor="middle" font-family="Marker" font-size="62">${p.banner}</text></g></svg>
<div class="fig">${noun(p.traits)}</div><h1>${p.h}</h1><p class="body">${p.body}</p>${foot(p, '#141414')}`;
  },

  // Pirate flag: black field, the Noun over crossed bones, a block headline, QR to Treasure Island.
  flag: p => `<style>${base}body{background:#111;color:#f1ead8;font-family:Jost}
.cloth{position:absolute;left:60px;right:60px;top:60px;height:960px;background:#0a0a0a;box-shadow:inset 0 0 80px #000;border-radius:6px;overflow:hidden}
.cloth:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,#ffffff06 0 2px,#0000 2px 5px)}
svg.bones{position:absolute;left:0;top:0}
.fig{position:absolute;left:270px;top:120px;width:420px;height:420px}
h1{position:absolute;top:730px;left:0;right:0;text-align:center;font-family:Bowlby;font-size:88px;letter-spacing:.03em;line-height:1;white-space:nowrap}
.sub{position:absolute;top:848px;left:0;right:0;text-align:center;font-family:Fraunces;font-style:italic;font-size:34px;color:#cfc7b2}
.body{position:absolute;top:1060px;left:60px;right:320px;font-size:28px;line-height:1.45;color:#cfc7b2}
.qr{position:absolute;right:60px;top:1050px;width:220px;height:220px}</style>
<div class="cloth"><svg class="bones" width="960" height="960"><g transform="translate(480 590) rotate(28)">${bone(560, 34, '#f1ead8')}</g><g transform="translate(480 590) rotate(-28)">${bone(560, 34, '#f1ead8')}</g></svg>
<div class="fig">${noun(p.traits)}</div><h1>${p.h}</h1><p class="sub">${p.sub}</p></div>
<p class="body">${p.body}</p><div class="qr">${qrSvg(p.qr, '#111')}</div>${foot(p, '#9c947f', ';right:320px')}`,
  // Office memo: typewritten on letterhead, To/From/Re lines, a rubber stamp and a paperclip. (added 2026-12-18)
  memo: p => `<style>${base}body{background:#d9d2c3;font-family:Elite;color:#22201c}
.sheet{position:absolute;left:90px;right:90px;top:80px;bottom:150px;background:#fbf8ef;box-shadow:0 18px 40px #0003;padding:70px 76px}
.lh{padding-left:56px;font-family:Jost;font-weight:700;letter-spacing:.32em;font-size:20px;border-bottom:4px double #22201c;padding-bottom:16px;display:flex;justify-content:space-between}
.lh span{font-weight:500;letter-spacing:.1em}
.rows{margin-top:34px;font-size:30px;line-height:1.75}.rows b{display:inline-block;width:110px;font-weight:400}
h1{font-family:Elite;font-weight:400;font-size:62px;margin:40px 0 20px;text-decoration:underline;text-underline-offset:10px}
.body{font-size:33px;line-height:1.6}
.fig{position:absolute;right:60px;bottom:40px;width:400px;height:400px}
.stamp{position:absolute;left:70px;bottom:90px;transform:rotate(-12deg);border:7px solid ${p.ink || '#c8312b'};color:${p.ink || '#c8312b'};font-family:Bowlby;font-size:52px;padding:6px 22px;opacity:.85;letter-spacing:.06em}
.clip{position:absolute;left:150px;top:46px;width:44px;height:120px;border:7px solid #8b8f96;border-radius:22px}</style>
<div class="sheet"><div class="lh">${p.kicker}<span>${p.date || ''}</span></div>
<div class="rows">${(p.rows || []).map(([k, v]) => `<div><b>${k}:</b> ${v}</div>`).join('')}</div>
<h1>${p.h}</h1><div class="body">${p.body}</div>
<div class="fig">${noun(p.traits)}</div><div class="stamp">${p.stamp || 'APPROVED'}</div></div><div class="clip"></div>
${foot(p, '#22201c')}`,

  // Weekend forecast: a TV weather board, three day tiles with drawn icons, the Noun as the weather caster. (added 2026-12-18)
  forecast: p => {
    const icon = (k, c) => k === 'sun' ? `<svg width="120" height="120" viewBox="-30 -30 60 60">${sun0(0, 0, 2.3, '#f2c52a')}</svg>`
      : k === 'cloud' ? `<svg width="120" height="120" viewBox="0 0 60 60"><circle cx="22" cy="34" r="12" fill="#eef3f7"/><circle cx="34" cy="28" r="15" fill="#eef3f7"/><rect x="12" y="34" width="38" height="12" rx="6" fill="#eef3f7"/></svg>`
      : `<svg width="120" height="120" viewBox="0 0 60 60"><circle cx="22" cy="26" r="11" fill="#cfd8e2"/><circle cx="34" cy="22" r="13" fill="#cfd8e2"/><rect x="12" y="26" width="36" height="11" rx="5" fill="#cfd8e2"/>${[16, 26, 36, 46].map(x => `<rect x="${x}" y="42" width="3" height="9" rx="1.5" fill="#6cc3ff" transform="rotate(15 ${x} 46)"/>`).join('')}</svg>`;
    return `<style>${base}body{background:linear-gradient(#123a6b,#0b2447 70%);font-family:Jost;color:#fff}
.k{position:absolute;top:56px;left:60px;font-weight:700;font-size:22px;letter-spacing:.3em;color:#9fd3ff}
h1{position:absolute;top:92px;left:56px;font-family:Bowlby;font-size:92px;line-height:1;text-shadow:0 5px 0 #071a33}
.days{position:absolute;top:290px;left:56px;right:56px;display:flex;gap:22px}
.d{flex:1;background:#ffffff14;border:3px solid #ffffff33;border-radius:22px;padding:20px 0 26px;text-align:center}
.d b{display:block;font-size:30px;letter-spacing:.2em}.d .t{font-family:Bowlby;font-size:64px;line-height:1}.d i{display:block;font-style:normal;font-size:22px;color:#cfe3f2;margin-top:6px}
.d svg{margin:6px auto}
.fig{position:absolute;left:330px;bottom:150px;width:420px;height:420px}
.desk{position:absolute;left:0;right:0;bottom:150px;height:70px;background:#071a33}
.ticker{position:absolute;left:0;right:0;bottom:150px;height:70px;background:${p.ink || '#f2c52a'};color:#0b2447;font-weight:700;font-size:28px;line-height:70px;white-space:nowrap;padding-left:40px}
.body{position:absolute;left:56px;right:56px;bottom:88px;font-size:24px;color:#cfe3f2}</style>
<p class="k">${p.kicker}</p><h1>${p.h}</h1>
<div class="days">${p.days.map(([d, k, t, w]) => `<div class="d"><b>${d}</b>${icon(k)}<div class="t">${t}</div><i>${w}</i></div>`).join('')}</div>
<div class="fig">${noun(p.traits)}</div><div class="ticker">${p.ticker}</div>${foot(p, '#9fd3ff')}`;
  },

  // Felt pennant: a long triangle with felt letters and a stitched edge, on a bedroom-wall colour. (added 2026-12-18)
  pennant: p => `<style>${base}body{background:${p.wall || '#e7dcc8'};font-family:Jost;color:#2a2116}
svg.pen{position:absolute;left:40px;top:160px;filter:drop-shadow(8px 12px 0 #0002)}
.fig{position:absolute;left:390px;top:640px;width:280px;height:280px}
h1{position:absolute;top:56px;left:0;right:0;text-align:center;font-family:Jost;font-weight:700;font-size:24px;letter-spacing:.4em}
.body{position:absolute;left:120px;right:120px;top:930px;text-align:center;font-family:Fraunces;font-style:italic;font-size:34px;line-height:1.4}</style>
<h1>${p.kicker}</h1>
<svg class="pen" width="1000" height="700" viewBox="0 0 1000 700">
<rect x="0" y="40" width="70" height="560" rx="10" fill="${p.stripe || '#f7f1e3'}"/>
<path d="M60 40 L980 320 L60 600 Z" fill="${p.felt || '#b32630'}"/>
<path d="M80 66 L930 320 L80 574" fill="none" stroke="${p.stripe || '#f7f1e3'}" stroke-width="3" stroke-dasharray="10 9"/>
<text x="${p.textX || 470}" y="356" text-anchor="middle" font-family="Bowlby" font-size="${p.size || 150}" fill="${p.stripe || '#f7f1e3'}" letter-spacing="6">${p.h}</text>
<path d="M20 40 L20 0 M40 40 L40 0" stroke="#7a5a37" stroke-width="6"/></svg>
<div class="fig">${noun(p.traits)}</div><p class="body">${p.body}</p>${foot(p, '#2a2116')}`,
  // Gem City: pop-art painting. Sky with paint drops, a bright block skyline, dripping colour bands, faceted floating gems,
  // and one whole Noun standing front and centre on a brush-stroke shadow. Seeded per poster. (added 2026-12-19)
  gemcity: p => {
    let sd = [...p.id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0;
    const R = () => (sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296;
    const B = ['#d9302b', '#f2c52a', '#2f6fd6', '#3fae5a', '#f39a1e', '#1c1c1c', '#e2367d', '#19a7a1', '#f4f1e6'];
    let city = '', x = 20;
    const tall = 200 + Math.floor(R() * 600);
    while (x < 1060) {
      const w = 34 + Math.floor(R() * 58), big = Math.abs(x - tall) < 60, h = big ? 330 : 70 + Math.floor(R() * 190), c = big ? '#d9302b' : B[Math.floor(R() * B.length)];
      const top = 520 - h;
      city += `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${c}" stroke="#1c1c1c" stroke-width="3"/>`;
      if (big) city += `<rect x="${x + w / 2 - 3}" y="${top - 70}" width="6" height="70" fill="#d9302b"/>`;
      const wc = c === '#1c1c1c' ? '#19a7a1' : c === '#f4f1e6' ? '#1c1c1c' : R() < .5 ? '#1c1c1c' : '#f4f1e6';
      for (let yy = top + 14; yy < 510; yy += 16) for (let xx = x + 7; xx < x + w - 8; xx += 13) if (R() < .78) city += `<rect x="${xx}" y="${yy}" width="${6 + R() * 4}" height="3.5" rx="1.5" fill="${wc}" transform="rotate(${(R() - .5) * 14} ${xx} ${yy})"/>`;
      x += w + 4 + Math.floor(R() * 10);
    }
    let drops = '';
    for (let k = 0; k < 9; k++) { const dx = 40 + R() * 1000, dy = 30 + R() * 200, r = 10 + R() * 14; drops += `<circle cx="${dx}" cy="${dy}" r="${r}" fill="${p.drop || '#6aa3c8'}" opacity=".75"/><path d="M${dx} ${dy} q ${(R() - .5) * 40} ${20 + R() * 40} ${(R() - .5) * 60} ${30 + R() * 60}" stroke="${p.drop || '#6aa3c8'}" stroke-width="5" fill="none" opacity=".6"/>`; }
    const dripTop = (x0, x1, y0, col) => { let d = `M${x0} ${y0 - 2}`; for (let xx = x0; xx < x1; xx += 34) { const L = 25 + R() * 130, w = 10 + R() * 8; d += ` L${xx + 6} ${y0 - 2} L${xx + 6} ${y0 + L - w / 2} Q${xx + 6 + w / 2} ${y0 + L + w / 2} ${xx + 6 + w} ${y0 + L - w / 2} L${xx + 6 + w} ${y0 - 2}`; } return `<path d="${d} L${x1} ${y0 - 2} L${x1} ${y0 - 30} L${x0} ${y0 - 30} Z" fill="${col}"/>`; };
    const drip = (x0, x1, y0, col) => { let d = `M${x0} 1350 L${x0} ${y0}`; for (let xx = x0; xx < x1; xx += 40) { const L = 20 + R() * 120; d += ` L${xx + 8} ${y0} Q${xx + 14} ${y0 + L} ${xx + 22} ${y0 + L} Q${xx + 30} ${y0 + L} ${xx + 32} ${y0}`; } return `<path d="${d} L${x1} ${y0} L${x1} 1350 Z" fill="${col}"/>`; };
    const gem = (cx, cy, r, rot, hue) => {
      const n = 8, pts = Array.from({ length: n }, (_, i) => { const a = rot + i * Math.PI * 2 / n; return [cx + r * Math.cos(a), cy + r * .86 * Math.sin(a)]; });
      const inner = Array.from({ length: n }, (_, i) => { const a = rot + (i + .5) * Math.PI * 2 / n; return [cx + r * .5 * Math.cos(a), cy + r * .43 * Math.sin(a)]; });
      let g = `<polygon points="${pts.map(q => q.join(',')).join(' ')}" fill="${hue[1]}" stroke="#2a2340" stroke-width="2"/>`;
      for (let i = 0; i < n; i++) {
        const a = pts[i], b = pts[(i + 1) % n], m = inner[i], m2 = inner[(i + n - 1) % n];
        g += `<polygon points="${a.join(',')} ${b.join(',')} ${m.join(',')}" fill="${hue[i % 4]}" opacity=".95"/><polygon points="${a.join(',')} ${m.join(',')} ${m2.join(',')}" fill="${hue[(i + 2) % 4]}" opacity=".9"/>`;
      }
      g += `<polygon points="${inner.map(q => q.join(',')).join(' ')}" fill="${hue[3]}" opacity=".9"/>`;
      g += `<path d="M${cx - r * .35} ${cy - r * .5} l${r * .22} ${-r * .08}" stroke="#fff" stroke-width="${r * .07}" stroke-linecap="round" opacity=".85"/>`;
      for (let k = 0; k < 7; k++) g += `<circle cx="${cx + (R() - .5) * r * 1.3}" cy="${cy + (R() - .5) * r}" r="${1.5 + R() * 2.5}" fill="#fff" opacity="${.4 + R() * .5}"/>`;
      return g;
    };
    const gems = (p.gems || [[150, 160, 130], [930, 140, 115], [150, 1010, 120], [900, 880, 130], [1000, 420, 34]]).map(([gx, gy, gr]) => gem(gx, gy, gr, R() * 6, p.gem)).join('');
    return `<style>${base}body{background:${p.sky}}
svg.paint{position:absolute;inset:0}
.fig{position:absolute;left:200px;top:560px;width:680px;height:680px}
.h{position:absolute;left:44px;top:538px;font-family:Marker;font-size:44px;color:#f4f1e6;text-shadow:0 3px 0 #0005}</style>
<svg class="paint" width="1080" height="1350" viewBox="0 0 1080 1350">
<defs><linearGradient id="wash" x1="0" x2="1"><stop offset="0" stop-color="${p.wash[0]}"/><stop offset=".5" stop-color="${p.wash[1]}"/><stop offset="1" stop-color="${p.wash[0]}"/></linearGradient>
<pattern id="streak" width="14" height="1350" patternUnits="userSpaceOnUse"><rect width="14" height="1350" fill="url(#wash)"/><rect x="3" width="2" height="1350" fill="#ffffff22"/><rect x="9" width="3" height="1350" fill="#00000010"/></pattern></defs>
${drops}${city}<rect x="0" y="518" width="1080" height="6" fill="#1c1c1c"/>
<rect x="0" y="524" width="1080" height="826" fill="${p.band}"/>
<rect x="0" y="620" width="330" height="730" fill="url(#streak)"/><rect x="750" y="620" width="330" height="730" fill="url(#streak)"/>
${dripTop(0, 330, 620, p.band)}${dripTop(750, 1080, 620, p.band)}
<path d="M250 1236 C 380 1218 640 1214 860 1232 C 700 1244 420 1250 250 1236 Z" fill="#1c1c1c"/>
<path d="M300 1248 L 820 1246" stroke="#1c1c1c" stroke-width="6" stroke-linecap="round"/>
${gems}</svg>
${figureHTML(p)}<div class="h">${p.h}</div>${foot(p, p.ink || '#1c1c1c')}`;
  },
  // Mash: a numbered trading card. Cast = public-domain characters, cut-out Froggos and whole CC0 Nouns, side by side.
  // Finish by rarity tier: common paper, uncommon silver, rare gold, ultra holo, grail black-and-gold. (added 2026-12-19)
  mash: p => {
    const T = { C: ['Common', '#e9e0cb', '#1f1d29', '#1f1d29'], U: ['Uncommon', 'linear-gradient(135deg,#eef1f4,#a9b1ba 30%,#f4f6f8 52%,#8f98a3 78%,#e3e7eb)', '#1f1d29', '#1f1d29'],
      R: ['Rare', 'linear-gradient(135deg,#fff0b8,#d9a530 28%,#fff4c8 50%,#b8821a 76%,#f6d77a)', '#2a1a05', '#2a1a05'],
      X: ['Ultra', 'conic-gradient(from 210deg at 40% 45%,#ffd1e8,#ffe9a8,#c8f5c4,#b5e6ff,#d7c4ff,#ffd1e8)', '#1f1d29', '#1f1d29'],
      G: ['Grail', 'linear-gradient(160deg,#1a1820,#0c0b10)', '#f2d27a', '#f2d27a'] }[p.tier];
    const pips = { C: 1, U: 2, R: 3, X: 4, G: 5 }[p.tier];
    const cast = p.cast.map(c => {
      const w = c.w || 400, st = `position:absolute;left:${c.x}px;bottom:0;width:${w}px;height:${w}px`;
      if (c.noun) return `<div style="${st}">${noun(c.noun)}</div>`;
      return `<img src="${asset(c.img)}" style="${st};object-fit:contain;object-position:bottom">`;
    }).join('');
    const stats = p.stats.map(([k, v]) => `<div class="st"><span>${k}</span><i>${Array.from({ length: 9 }, (_, i) => `<b class="${i < v ? 'on' : ''}"></b>`).join('')}</i><em>${v}</em></div>`).join('');
    const spark = p.tier === 'X' || p.tier === 'G' ? Array.from({ length: 14 }, (_, i) => { const r = ((i * 7919 + p.n * 104729) % 1000) / 1000, q = ((i * 3571 + p.n * 7907) % 1000) / 1000; return star5(30 + r * 870, 30 + q * 380, .9 + (i % 3) * .5, p.tier === 'G' ? '#f2d27a' : '#ffffff'); }).join('') : '';
    return `<style>${base}body{background:${T[1]};font-family:Jost;color:${T[2]}}
.card{position:absolute;left:34px;top:34px;width:1012px;height:1282px;border:6px solid ${T[3]};border-radius:30px;background:${p.tier === 'G' ? '#15131a' : '#fbf7ee'};overflow:hidden}
.top{position:absolute;left:0;right:0;top:0;height:112px;display:flex;align-items:center;justify-content:space-between;padding:0 34px;border-bottom:6px solid ${T[3]}}
.no{font-family:Bowlby;font-size:46px;letter-spacing:.02em}.no small{font-size:24px;opacity:.6}
.tier{font-weight:700;font-size:22px;letter-spacing:.22em;text-transform:uppercase;text-align:right}.tier svg{display:inline-block;margin-left:2px;vertical-align:-3px}
.win{position:absolute;left:34px;right:34px;top:146px;height:700px;border:5px solid ${T[3]};border-radius:18px;background:${p.sky};overflow:hidden}
.sun{position:absolute;left:${p.sunX}px;top:${p.sunY}px;width:220px;height:220px;border-radius:50%;background:${p.sun}}
.gr{position:absolute;left:0;right:0;bottom:0;height:120px;background:${p.ground}}
.stage{position:absolute;left:0;right:0;bottom:60px;height:560px}
.nm{position:absolute;left:34px;right:34px;top:870px;font-family:Fraunces;font-style:italic;font-weight:600;font-size:${p.title.length > 26 ? 50 : 60}px;line-height:1.05;color:${p.tier === 'G' ? '#f2d27a' : '#1f1d29'}}
.cr{position:absolute;left:36px;right:34px;top:${p.title.length > 26 ? 932 : 946}px;font-size:21px;letter-spacing:.12em;text-transform:uppercase;color:${p.tier === 'G' ? '#cfc4a0' : '#5b5560'}}
.stats{position:absolute;left:34px;right:34px;top:1000px;display:flex;flex-direction:column;gap:12px}
.st{display:flex;align-items:center;gap:18px;font-weight:700;font-size:24px;letter-spacing:.12em;text-transform:uppercase;color:${p.tier === 'G' ? '#f2d27a' : '#1f1d29'}}
.st span{width:210px}.st i{display:flex;gap:8px}.st b{width:46px;height:22px;border-radius:6px;border:3px solid currentColor}.st b.on{background:${p.pip}}
.st em{font-style:normal;font-family:Bowlby;font-size:30px;margin-left:8px}
.ed{position:absolute;right:34px;top:1004px;width:150px;height:150px;border-radius:50%;border:5px solid ${T[3]};display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-8deg);background:${p.tier === 'G' ? '#15131a' : p.pip}}
.ed b{font-family:Bowlby;font-size:44px;line-height:1}.ed span{font-size:16px;letter-spacing:.18em;font-weight:700;text-transform:uppercase}
.foot{left:34px!important;right:34px!important;bottom:22px!important}</style>
<div class="card"><div class="top"><div class="no">No. ${String(p.n).padStart(3, '0')}<small> / 100</small></div><div class="tier">${T[0]}<br>${Array.from({ length: pips }, () => `<svg width="26" height="26" viewBox="-11 -11 22 22">${star5(0, 0, 1, T[2])}</svg>`).join('')}</div></div>
<div class="win"><div class="sun"></div><div class="gr"></div><svg width="936" height="690" style="position:absolute;left:0;top:0">${spark}</svg><div class="stage">${cast}</div></div>
<div class="nm">${p.title}</div><div class="cr">${p.credit}</div>
<div class="stats">${stats}</div><div class="ed" style="color:${T[2]}"><span>edition</span><b>${p.ed}</b><span>${p.ed === 1 ? 'one only' : 'copies'}</span></div>
${foot(p, p.tier === 'G' ? '#cfc4a0' : '#5b5560', ';font-size:13px')}</div>`;
  },
  // Storybook: an original public-domain book plate (Shepard 1926, Potter 1902, Denslow 1900) printed on cream,
  // riffed with a flat Nouns-palette disc behind it and a whole CC0 Noun stepping into the scene. (added 2026-12-19)
  storybook: p => {
    const img = asset('storybook/' + p.plate), [ix, iy, iw, ih] = p.box, [nx, ns] = p.nounAt;
    const disc = p.disc ? `<div style="position:absolute;left:${p.disc[0]}px;top:${p.disc[1]}px;width:${p.disc[2]}px;height:${p.disc[2]}px;border-radius:50%;background:${p.disc[3]}"></div>` : '';
    const nounTop = p.hang ? p.hang[1] : 1010 - ns;
    const hang = p.hang ? `<svg style="position:absolute;left:0;top:0" width="1080" height="1350"><line x1="${nx + ns * .53}" y1="${nounTop + ns * .05}" x2="${p.hang[0]}" y2="${p.hang[2]}" stroke="#1c1712" stroke-width="3"/><ellipse cx="${p.hang[0]}" cy="${p.hang[2] - 95}" rx="80" ry="96" fill="${p.hang[3]}" stroke="#1c1712" stroke-width="4"/><path d="M${p.hang[0] - 8} ${p.hang[2] + 2} l8 -12 l8 12 z" fill="${p.hang[3]}" stroke="#1c1712" stroke-width="3"/><ellipse cx="${p.hang[0] - 30}" cy="${p.hang[2] - 140}" rx="16" ry="26" fill="#fff8" transform="rotate(-20 ${p.hang[0] - 30} ${p.hang[2] - 140})"/></svg>` : '';
    return `<style>${base}body{background:#f2ead6;font-family:Jost;color:#1c1712}
.frame{position:absolute;left:34px;top:34px;right:34px;bottom:34px;border:3px solid #1c1712}.frame:after{content:'';position:absolute;inset:8px;border:1px solid #1c1712}
.hd{position:absolute;left:0;right:0;top:66px;text-align:center;font-weight:600;font-size:22px;letter-spacing:.42em;text-transform:uppercase}
.hd b{font-family:Fraunces;font-style:italic;font-weight:600;letter-spacing:.02em;text-transform:none;font-size:30px;margin:0 10px}
.pl{position:absolute;left:${ix}px;top:${iy}px;width:${iw}px;height:${ih}px;object-fit:contain;object-position:bottom center;mix-blend-mode:multiply}
.nn{position:absolute;left:${nx}px;top:${nounTop}px;width:${ns}px;height:${ns}px}
.sh{position:absolute;left:${nx + ns * .18}px;top:1004px;width:${ns * .64}px;height:14px;border-radius:50%;background:#1c171226}
.t{position:absolute;left:60px;right:60px;top:1036px;text-align:center;font-family:Fraunces;font-style:italic;font-weight:600;font-size:66px;line-height:1.05}
.c{position:absolute;left:60px;right:60px;top:1122px;text-align:center;font-size:19px;letter-spacing:.2em;text-transform:uppercase;line-height:1.6}
.foot{left:60px!important;right:60px!important;bottom:52px!important}</style>
<div class="frame"></div><div class="hd">Storybook <b>·</b> Plate ${p.roman}</div>
${disc}<img class="pl" src="${img}">${p.hang ? '' : `<div class="sh"></div>`}${hang}<div class="nn">${noun(p.traits)}</div>
<div class="t">${p.title}</div><div class="c">${p.credit}</div>${foot(p, '#5b5146', ';font-size:13px')}`;
  },
  // Gift wrap: a full sheet of repeat-pattern paper (a small one-ink whole Noun and the motif, laid out as a
  // grid, half-drop or diagonal stripe), a satin ribbon cross with a bow, and a die-cut gift tag on a string
  // holding the full-colour Noun, a title and a handwritten To/From. (added 2026-12-25)
  wrap: p => {
    const T = p.tile || 150, pi = p.patInk || '#f3d27a', ri = p.ribbon || '#c8a23a', rx = p.rx ?? 210, ry = p.ry ?? 300;
    const mini = p.mini || p.traits, nm = `<svg x="${T * .1}" y="${T * .08}" width="${T * .44}" height="${T * .44}" viewBox="0 0 32 32" shape-rendering="crispEdges">${oneInk(mini, pi, p.paper)}</svg>`;
    let cell;
    if (p.pattern === 'stripe') cell = `<rect x="0" y="0" width="${T}" height="${T}" fill="${p.paper}"/><path d="M${-T} ${T}L${T} ${-T}M${-T} ${T * 2}L${T * 2} ${-T}M0 ${T * 2}L${T * 2} 0" stroke="${p.paper2 || pi}" stroke-width="${T * .16}" opacity=".55"/>${nm}${skull(T * .78, T * .78, T / 75, pi, p.paper)}`;
    else if (p.pattern === 'drop') cell = `<rect width="${T}" height="${T}" fill="${p.paper}"/>${nm}<svg x="${T * .5}" y="${T * .5}" width="${T * .44}" height="${T * .44}" viewBox="0 0 32 32" shape-rendering="crispEdges">${oneInk(p.mini2 || mini, p.patInk2 || pi, p.paper)}</svg>${skull(T * .78, T * .28, T / 95, p.patInk2 || pi, p.paper)}${skull(T * .28, T * .78, T / 95, pi, p.paper)}`;
    else cell = `<rect width="${T}" height="${T}" fill="${p.paper}"/>${nm}${skull(T * .78, T * .3, T / 90, pi, p.paper)}<circle cx="${T * .3}" cy="${T * .82}" r="${T * .035}" fill="${pi}"/><circle cx="${T * .8}" cy="${T * .8}" r="${T * .05}" fill="none" stroke="${pi}" stroke-width="${T * .02}"/>`;
    const tl = p.tag || [400, 410, 600], [tx, ty, tw] = tl, th = 800;
    const hole = [tx + tw / 2, ty + 54];
    const band = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${ri}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#sat)"/>`;
    const bx = rx + 50, by = ry + 50;
    const bow = `<g transform="translate(${bx} ${by})" stroke="#0003" stroke-width="3">
<path d="M-14 10 L-90 170 L-58 160 L-40 190 L-2 16Z" fill="${ri}"/><path d="M14 10 L80 176 L50 164 L30 196 L4 16Z" fill="${ri}"/>
<path d="M0 0C-40 -110 -170 -90 -150 -10C-140 40 -60 30 0 0Z" fill="${ri}"/><path d="M0 0C40 -110 170 -90 150 -10C140 40 60 30 0 0Z" fill="${ri}"/>
<path d="M-12 -8C-50 -60 -110 -60 -118 -24" fill="none" stroke="#0002" stroke-width="10"/><path d="M12 -8C50 -60 110 -60 118 -24" fill="none" stroke="#0002" stroke-width="10"/>
<ellipse rx="34" ry="30" fill="${ri}"/><ellipse rx="34" ry="30" fill="url(#sat)"/></g>`;
    return `<style>${base}body{background:${p.paper};font-family:Jost;color:#241b14}
.tag{position:absolute;left:${tx}px;top:${ty}px;width:${tw}px;height:${th}px;background:${p.card || '#fbf6ea'};transform:rotate(${p.tilt ?? -4}deg);transform-origin:50% 54px;
clip-path:polygon(22% 0,78% 0,100% 11%,100% 100%,0 100%,0 11%);box-shadow:0 0 0 1px #0002;padding:108px 46px 0}
.tag:before{content:'';position:absolute;left:${tw / 2 - 18}px;top:36px;width:36px;height:36px;border-radius:50%;background:${p.paper};box-shadow:inset 0 0 0 6px ${p.card2 || '#e9dfc8'}}
.tag .k{text-align:center;font-weight:700;font-size:18px;letter-spacing:.34em;text-transform:uppercase;color:${p.accent || '#b3262f'}}
.tag .n{width:260px;height:260px;margin:10px auto 0}
.tag h1{text-align:center;font-family:Fraunces;font-style:italic;font-weight:600;font-size:${p.hs || 62}px;line-height:1.02;margin-top:10px}
.tag .tf{margin:18px 10px 0;font-family:Marker;font-size:30px;line-height:1.55;color:${p.accent || '#b3262f'}}
.tag .tf span{font-family:Jost;font-weight:700;font-size:16px;letter-spacing:.22em;color:#241b14;margin-right:14px;display:inline-block;width:70px;border-bottom:none}
.tag .tf div{border-bottom:2px dotted #241b1455}
.tag p{margin:16px 10px 0;font-size:22px;line-height:1.42;text-align:center}
.base{position:absolute;left:0;right:0;bottom:0;height:128px;background:${p.base || '#1d1712'}}</style>
<svg width="1080" height="1350" style="position:absolute;left:0;top:0"><defs>
<pattern id="pt" width="${T}" height="${T}" patternUnits="userSpaceOnUse" patternTransform="rotate(${p.rot || 0})">${cell}</pattern>
<linearGradient id="sat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity=".18"/></linearGradient></defs>
<rect width="1080" height="1350" fill="url(#pt)"/>
${band(rx, 0, 100, 1350)}${band(0, ry, 1080, 100)}
</svg>
<div class="tag"><div class="k">${p.kicker}</div><div class="n">${noun(p.traits)}</div><h1>${p.h}</h1>
<div class="tf"><div><span>TO</span>${p.to}</div><div><span>FROM</span>${p.from}</div></div><p>${p.body}</p></div>
<svg width="1080" height="1350" style="position:absolute;left:0;top:0">${['#0006', p.string || '#f6efe0'].map((c, i) => `<path d="M${bx} ${by} Q ${(bx + hole[0]) / 2} ${Math.max(by, hole[1]) + 34}, ${hole[0]} ${hole[1]}" fill="none" stroke="${c}" stroke-width="${i ? 5 : 9}" stroke-linecap="round"/>`).join('')}${bow}</svg>
<div class="base"></div>${foot(p, p.footInk || '#efe6d2', ';font-size:13px')}`;
  },
};

mkdirSync(outDir + '/art', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
for (const p of posters) {
  if (only && p.id !== only) continue;
  MOTIF = p.motif || ED.motif || 'skull';
  if (!S[p.style]) throw new Error('No style ' + p.style);
  await page.setContent(S[p.style](p), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${outDir}/art/${p.id}.png` });
  console.log(p.id);
}
await browser.close();
