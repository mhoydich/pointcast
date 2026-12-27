import base64,re
s=open('src.html',encoding='utf-8').read()
f=lambda w:base64.b64encode(open(f'jost/package/files/jost-latin-{w}-normal.woff2','rb').read()).decode()
pre='''<style>@font-face{font-family:Jost;font-weight:300;src:url(data:font/woff2;base64,%s)}@font-face{font-family:Jost;font-weight:400;src:url(data:font/woff2;base64,%s)}@font-face{font-family:Jost;font-weight:500;src:url(data:font/woff2;base64,%s)}</style>
<script>(()=>{ // clock, timers and dice all run on film time
let now=0,id=1,T=new Map(),raf=null,seed=20261224; window.__clock={set(v){now=v; for(const [k,x] of [...T]) if(x.at<=now){T.delete(k); try{x.fn()}catch(e){}}},raf(){const r=raf; raf=null; if(r) r(now)}};
performance.now=()=>now; window.requestAnimationFrame=c=>{raf=c;return 1}; window.setTimeout=(fn,ms=0)=>{T.set(id,{at:now+ms,fn}); return id++}; window.clearTimeout=i=>T.delete(i); window.setInterval=()=>0;
Math.random=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
})();</script>
''' % (f(300),f(400),f(500))
i=s.index('  <script>\n  (() => {\n    \'use strict\';'); s=s[:i]+pre+s[i:]
# lift the Noun out of its room so it can travel: same pixels, same painter, its own place and turn
a=s.index('(() => {\n          const N = OFFICE_NOUN_CC0;'); b=s.index('\n        })();',a); body=s[a+len('(() => {'):b]
for x,y in (("const yTop = -1.00 + bob;","const yTop = o.yTop;"),("const yaw = state.camX * 0.36;","const yaw = o.yaw;"),("const pitch = state.camY * 0.28;","const pitch = o.pitch;"),("const fov = Math.min(W, H) * 0.92;","const fov = o.fov;"),("const halfW = W * 0.5, halfH = H * 0.5;","const halfW = o.hw, halfH = o.hh;")):
    assert body.count(x)==1,x; body=body.replace(x,y)
body=body.replace('fx.','o.c.'); assert body.count('o.c.fill();')==1; body=body.replace('o.c.fill();','o.c.fill(); o.c.strokeStyle=col; o.c.lineWidth=.9; o.c.stroke();'); s=s[:a]+'(() => {'+s[b+1:]
# desk orbs: bigger on a big screen, and each one lights when its sound plays
q="fx.fillStyle = 'rgba(255, 250, 240, 0.16)';\n          fx.strokeStyle = 'rgba(255, 248, 232, 0.55)';\n          fx.lineWidth = 1.4;\n          fx.beginPath(); fx.arc(p.x, p.y, 24, 0, Math.PI * 2); fx.fill(); fx.stroke();"
assert s.count(q)==1; s=s.replace(q,"const hit=(window.__hit||[])[i]||0; fx.fillStyle = `rgba(255, 246, 222, ${0.16+0.62*hit})`;\n          fx.strokeStyle = `rgba(255, 248, 232, ${0.55+0.4*hit})`;\n          fx.lineWidth = 1.4;\n          fx.beginPath(); fx.arc(p.x, p.y, 27+7*hit, 0, Math.PI * 2); fx.fill(); fx.stroke();")
q="fx.fillStyle = '#fffaf0';\n          fx.font = '600 9px ui-monospace, Menlo, monospace';"; assert s.count(q)==1; s=s.replace(q,"fx.fillStyle = hit>.3?'#5a3a1c':'#fffaf0';\n          fx.font = '500 10.5px Jost';")
k=s.index('    function render3DWorld('); s=s[:k]+'    function drawNoun(o) {'+body+'\n    }\n'+s[k:]
e=s.rindex('  })();'); s=s[:e]+'    window.__tb={state,audio,gpu,ROOMS,PACES,triggerAt,triggerAction,fx,fxCanvas,glCanvas,drawNoun,project3D};\n'+s[e:]
s=s.replace('</body>','<script>'+open('film.js',encoding='utf-8').read()+'</script></body>')
open('page.html','w',encoding='utf-8').write(s); print('page',len(s))
