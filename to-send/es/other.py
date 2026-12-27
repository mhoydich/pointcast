"""where the other language's link sits on every page, and what it sits on. python3 es/other.py OUT W H es|en page..."""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
out,w,h,lang=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
with sync_playwright() as p:
    k=Kit(p,'chrome',w,h,1); k.c.close(); k.c=k.b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,locale='es-MX' if lang=='es' else 'en-US')
    for n in sys.argv[5:]:
        try:
            g=k.new(('/' if lang=='es' else '/es/')+n+'/',wait=900); k.S.append(Image.open(io.BytesIO(g.screenshot(clip={'x':0,'y':0,'width':w,'height':min(h,190)}))).convert('RGB'))
            r=g.evaluate("""()=>{const a=document.querySelector('#other');if(!a)return 'none';const r=a.getBoundingClientRect();const hit=[];for(const e of document.querySelectorAll('button,a,select,input,h1,h2,p')){if(e==a||e.contains(a))continue;const q=e.getBoundingClientRect();if(!q.width||getComputedStyle(e).visibility=='hidden')continue;const t=e.textContent.trim()||e.value||e.placeholder;if(!t)continue;const rg=document.createRange();rg.selectNodeContents(e);const z=e.matches('button,select,input')?q:rg.getBoundingClientRect();if(z.left<r.right&&z.right>r.left&&z.top+2<r.bottom-8&&z.bottom-2>r.top+7&&!(e.id=='home'))hit.push(e.tagName+' '+t.slice(0,24))}const top=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return [a.textContent,Math.round(r.left),Math.round(r.top),top==a?'reachable':'under '+(top?.tagName+'#'+top?.id),hit.join(' ; ')].join(' | ')}""")
            if 'reachable' not in r or not r.endswith('| '): print(n,r)
            g.close()
        except Exception as e: print(n,'!!',str(e)[:120])
    k.sheet(out,170,12); k.b.close()
