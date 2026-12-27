import * as c from './lib/core.js'; import { png } from './render.mjs'; import { writeFile } from 'node:fs/promises';
const L=(l)=>l.reduce((b,x,i)=>x.length>l[b].length?i:b,0);
const d=c.date('2026-12-23'), p=c.pull(c.numberOf(L(c.WHO),L(c.WHERE),L(c.WHAT)));
await writeFile('w1.png',png(c.wideSvg(p,d),800)); await writeFile('s1.png',png(c.sheetSvg(c.pull(1),c.date('2026-12-22')),700));
const t=Date.now(); const b=png(c.sheetSvg(p,d),1200); console.log('sheet png',b.length,'bytes',Date.now()-t,'ms', c.sentence(p));
