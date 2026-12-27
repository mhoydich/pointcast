import * as c from './lib/core.js'; import { png } from './render.mjs'; import { writeFile } from 'node:fs/promises';
const find=(a,b,t)=>c.numberOf(c.WHO.indexOf(a),c.WHERE.indexOf(b),c.WHAT.findIndex(x=>x.startsWith(t)));
const list=[
 [c.officePull('2026-12-22'),'2026-12-22'],
 [find('the shark','on the roof','learned'),'2026-12-22'],
 [find('the vending machine','by the window that opens','moved the deadline'),'2026-12-23'],
 [find('the calendar','on hold','remembered'),'2026-12-22'],
 [find('the couch','in the lobby','laughed'),'2026-12-26'],
 [find('the pencil','under the good lamp','replied'),'2026-12-22'],
];
const s=list.map(([n,d])=>[c.pull(n),c.date(d)]);
for(const [p,d] of s) console.log(p.no,c.sentence(p),p.perfect);
const inner=(x)=>x.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'');
await writeFile('sheets.png',png(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3720 3080"><rect width="100%" height="100%" fill="#888"/>${s.map(([p,d],i)=>`<g transform="translate(${20+(i%3)*1230} ${20+Math.floor(i/3)*1530})">${inner(c.sheetSvg(p,d))}</g>`).join('')}</svg>`,1860));
await writeFile('wides.png',png(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2460 1980"><rect width="100%" height="100%" fill="#888"/>${s.map(([p,d],i)=>`<g transform="translate(${20+(i%2)*1220} ${20+Math.floor(i/2)*650})">${inner(c.wideSvg(p,d))}</g>`).join('')}</svg>`,1640));
