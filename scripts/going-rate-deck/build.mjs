// Prints the going rate card deck: 18 poker-size cards on two US Letter pages.
//   node scripts/going-rate-deck/build.mjs
// Needs Playwright with Chromium. Writes public/nouns-money/going-rate/deck.pdf.
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { THINGS } from '../../public/nouns-money/going-rate/rate.mjs';

const root = new URL('../../public/nouns-money/', import.meta.url);
const font = (await readFile(new URL('mood/big-shoulders-display.woff2', root))).toString('base64');
const SIZES = { big: 3, mid: 2, small: 1 };
const dots = (size) => `<i class="dots" aria-label="${size}">${'<u></u>'.repeat(SIZES[size])}</i>`;

const things = Object.values(THINGS).map((t, i) => `<div class="card thing ${i % 2 ? 'warm' : ''}">${dots(t.size)}<img src="${t.noun}" alt=""><h2>${t.one}</h2></div>`);
const blanks = Object.keys(SIZES).map((size) => `<div class="card blank">${dots(size)}<p>write in your own</p><hr><hr></div>`);
const rules = `<div class="card dark"><h2>the going rate</h2><ol>
<li>sort the cards by dots. turn over one from each pile.</li>
<li>everybody secretly writes three numbers:<br>how many ●● for one ●●●?<br>how many ● for one ●●?<br>how many ● for one ●●●?</li>
<li>show them. multiply your first two.</li>
<li>whoever lands furthest from their own third number does one of the three for somebody here. for real.</li></ol></div>`;
const example = `<div class="card dark"><h2>why it works</h2><p>say a ride is 4 dinners, a dinner is 4 songs, and a ride is 10 songs.</p><p>trade a ride for 4 dinners. trade those for 16 songs. at 10 songs a ride, you now have</p><b>1.6</b><p>rides. nobody drove anywhere.</p></div>`;
const kept = `<div class="card receipt"><h2>this one really happened</h2><p>what</p><hr><p>from</p><hr><p>to</p><hr><p>day</p><hr></div>`;
const cards = [...things, ...blanks, rules, example, kept];
const page = (set) => `<section>${set.join('')}</section>`;

const html = `<!doctype html><meta charset="utf-8"><title>the going rate, card deck</title><style>
@font-face{font-family:Big;src:url(data:font/woff2;base64,${font});font-weight:100 900}
@page{size:8.5in 11in;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font:9.6pt/1.35 "Helvetica Neue",Arial,sans-serif;color:#17151c;-webkit-print-color-adjust:exact;print-color-adjust:exact}
section{width:8.5in;height:11in;padding:.25in .5in;display:grid;grid-template:repeat(3,3.5in)/repeat(3,2.5in);break-after:page}
section:last-of-type{break-after:auto}
.card{position:relative;padding:.2in;overflow:hidden;outline:.5pt solid #8a8894;outline-offset:-.25pt}
h2{font:800 20pt/.98 Big;text-wrap:balance}
.dots{position:absolute;top:.2in;left:.2in;display:flex;gap:4pt}.dots u{width:9pt;height:9pt;border-radius:50%;background:#17151c}
.thing{background:#d5d7e1}.warm{background:#e1d7d5}
.thing img{position:absolute;left:.25in;top:.42in;width:2in;height:2in;image-rendering:pixelated;border-bottom:3pt solid #17151c}
.thing h2{position:absolute;left:.2in;right:.2in;top:2.6in}
.blank p{margin-top:2.05in;color:#4d4c5a}
hr{border:0;border-bottom:1pt solid #17151c;height:.3in}
.dark{background:#1d1b22;color:#fff}.dark h2{color:#ffc110;margin-bottom:8pt}.dark ol{padding-left:13pt}.dark li,.dark p{margin-bottom:5pt}.dark b{display:block;font:800 52pt/1 Big;color:#ffc110}
.receipt{background:#ffc110}.receipt h2{margin-bottom:6pt}.receipt p{font-weight:600;margin-top:7pt;height:0}.receipt hr{height:.46in}
</style>${page(cards.slice(0, 9))}${page(cards.slice(9))}`;

const { chromium } = await import(process.env.PLAYWRIGHT ?? 'playwright');
const browser = await chromium.launch();
const tab = await browser.newPage();
await tab.setContent(html);
await tab.evaluate(() => document.fonts.ready);
const spill = await tab.$$eval('.card', (all) => all.filter((c) => c.scrollHeight > c.clientHeight + 1).map((c) => c.textContent.slice(0, 40)));
if (spill.length) throw new Error(`text runs off: ${spill.join(' | ')}`);
await tab.pdf({ path: fileURLToPath(new URL('going-rate/deck.pdf', root)), preferCSSPageSize: true, printBackground: true });
await browser.close();
