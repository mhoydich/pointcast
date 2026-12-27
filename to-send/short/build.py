import sys; sys.path.insert(0,'/home/claude/work/live')
L='/home/claude/work/live/'
def sub(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:100]); return s.replace(a,b)
js=open(L+'film.js',encoding='utf-8').read(); css=open(L+'film.full.css',encoding='utf-8').read(); page=open(L+'page.html',encoding='utf-8').read()
js=sub(js,"const clock = () => audio.ctx","const clock = () => window.__vt != null ? window.__vt : audio.ctx")
js=sub(js,"  requestAnimationFrame(frame); const dt","  if (window.__vt == null) requestAnimationFrame(frame); const dt")
js=sub(js,"  if (e.k === 'room') { act = e.a;","  if (e.k === 'room') { if (e.name != null) { night.name = e.name; if (e.name) duo = castOf(e.name).length > 1; } act = e.a;")
js=sub(js,"const energy = audio.ctx && mode !== 'card' ?","const LV = window.__lev && window.__lev[Math.min(window.__lev.length - 1, Math.round(t * 30))], energy = LV ? LV[0] : audio.ctx && mode !== 'card' ?")
js=sub(js,"b = audio.ctx && mode !== 'card' ? audio.bands","b = LV ? { low: LV[1], mid: LV[2], high: LV[3] } : audio.ctx && mode !== 'card' ? audio.bands")
js=js[:js.rindex('})();')]+open('short.js',encoding='utf-8').read()+'})();\n'
css+='''
main,#title,#mute{display:none!important}
.spell{top:24%}.spell.bowls{top:62%}
.words{position:fixed;left:0;right:0;text-align:center;font-weight:300;line-height:1.12;color:var(--cream);text-shadow:0 .03em .3em rgba(20,14,30,.42);pointer-events:none}.words span{display:inline-block;white-space:pre}
#ask{top:47%;font-size:67px}#yours{top:46%;font-size:78px;color:var(--ink);text-shadow:0 0 .35em rgba(255,250,236,.6)}#where{top:58%;color:var(--ink);text-shadow:0 0 .4em rgba(255,250,236,.7);font-size:27px;font-weight:400}#where b{display:block;font-size:55px;font-weight:500;margin-top:.12em}
#shut{position:fixed;inset:0;background:#22394a;opacity:0;pointer-events:none}'''
body=page+'<div id="ask" class="words"></div><div id="yours" class="words"></div><div id="where" class="words">type it at<b>pointcast.xyz/for</b></div><div id="shut"></div>'
open('short.html','w',encoding='utf-8').write('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+css+'</style></head><body data-mode="film" data-for="olivia" data-by="" data-say="thanks">'+body+'<script>window.__vt=0;{let s=20261225;Math.random=()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}</script><script>'+js+'</script></body></html>'); print('built',len(js))
