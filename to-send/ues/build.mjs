import {STAFF,PARTS,PALETTE} from '/tmp/staff.mjs';
import fs from 'node:fs';
const P=32; const px=new Map();
for (const p of STAFF[21][1]) { const h=PARTS[p], b=i=>parseInt(h.slice(i*2,i*2+2),16); const top=b(1), right=b(2), bottom=b(3), left=b(4); let x=left,y=top;
  for (let i=5;i*2<h.length;i+=2){ let n=b(i); const c=b(i+1); while(n-->0){ if(c) px.set(`${x},${y}`,PALETTE[c]); if(++x>=right){x=left;y++;} } } }
const rects=[...px].map(([k,c])=>{const [x,y]=k.split(',');return `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="#${c}"/>`}).join('');
const f=(p)=>'data:font/woff2;base64,'+fs.readFileSync(p).toString('base64'); const g='fontsource-space-grotesk-5.3.1/package/files/space-grotesk-latin-';
const O='#fe500c', B='#2447d8';
const bar=(name,v,c,win)=>`<div class="row"><div class="nm">${name}${win?'<b>ahead</b>':''}</div><div class="tr"><i style="width:${v}%;background:${c}"></i></div><span>${v}</span></div>`;
const html=`<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:SG;font-weight:700;src:url(${f(g+'700-normal.woff2')})}@font-face{font-family:SG;font-weight:500;src:url(${f(g+'500-normal.woff2')})}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:#fbf8ec;font-family:SG;color:#0a2540;position:relative;overflow:hidden}
.l{position:absolute;left:56px;top:0;width:400px;height:630px}.u{position:absolute;top:52px;font-weight:700;font-size:27px;color:#d4431c;white-space:nowrap}
h1{position:absolute;top:118px;font-size:66px;line-height:1.04;letter-spacing:-.01em}.s{position:absolute;top:274px;white-space:nowrap;font-weight:500;font-size:29px;line-height:1.28;color:#41566b}
svg{position:absolute;left:-14px;bottom:0;width:224px;height:224px}
.r{position:absolute;left:512px;top:0;right:0;bottom:0;background:#e6ebf5;border-left:3px solid #0a2540;padding:46px 50px 0 46px}
.t{font-weight:700;font-size:30px;padding-bottom:15px;border-bottom:3px solid #0a2540}
.g{margin-top:25px}.g h2{font-size:25px;font-weight:500;color:#41566b;margin-bottom:9px}
.row{margin-bottom:11px;position:relative;padding-right:78px}.nm{font-weight:700;font-size:25px;display:flex;align-items:center;gap:12px;margin-bottom:4px}.nm b{font-size:18px;background:#0a2540;color:#fbf8ec;border-radius:4px;padding:2px 9px 3px}
.tr{height:31px;background:#fbf8ec;border-radius:3px;position:relative}.tr i{display:block;height:31px;border-radius:3px}.row>span{position:absolute;right:0;bottom:0;line-height:31px;font-weight:700;font-size:26px}.src{position:absolute;left:46px;bottom:34px;font-weight:500;font-size:21px;color:#41566b}
.w{position:absolute;left:216px;bottom:48px;font-weight:700;font-size:25px;line-height:1.25}
</style><div class="l"><div class="u">University of El Segundo</div><h1>Who ran<br>the test?</h1><div class="s">Same test name,<br>two versions,<br>two different winners.</div><svg viewBox="0 0 32 32" shape-rendering="crispEdges">${rects}</svg></div>
<div class="r"><div class="t">AutomationBench 1.5</div>
<div class="g"><h2>In Anthropic’s table</h2>${bar('Gemini 4 Neon',71,B,1)}${bar('Claude Opus 5.6',63,O)}</div>
<div class="g"><h2>In Artificial Analysis’s version</h2>${bar('Claude Opus 5.6',91.8,O,1)}${bar('Gemini 4 Neon',89.3,B)}</div><div class="src">December 2026. Sources: pointcast.xyz/claude-5-6</div></div>`;
fs.writeFileSync('card.html',html);
