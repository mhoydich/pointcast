"""open every Spanish copy, its receiving page and its maker; collect errors and anything still in English. python3 es/look.py OUT page..."""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *; import json
out=sys.argv[1]; N=sys.argv[2:]; EN=json.load(open('/home/claude/work/es/all.json')); SAME=set('jo sam bea kit juniper alex marco min dot fig ben mia leo'.split())
HOOK="""(()=>{const f=CanvasRenderingContext2D.prototype.fillText;window.__drawn=new Set;CanvasRenderingContext2D.prototype.fillText=function(s,...r){const t=String(s).trim();if(t.length>2&&__drawn.size<3000)__drawn.add(t);return f.call(this,s,...r)}})()"""
SEEN="""()=>{const o=new Set(__drawn);const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(['SCRIPT','STYLE'].includes(n.parentElement.tagName))continue;const t=n.textContent.trim();if(t)o.add(t)}document.querySelectorAll('[aria-label],[placeholder],[title],[alt]').forEach(e=>{for(const a of ['aria-label','placeholder','title','alt'])if(e.getAttribute(a))o.add(e.getAttribute(a).trim())});return [...o]}"""
rep=[]
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844,1); k.c.add_init_script(HOOK)
    for n in N:
        E={x['s'].strip() for x in EN[n] if len(x['s'].strip())>2 and ' ' in x['s'].strip()}|{x['s'].strip() for x in EN[n] if x['k']=='h'}; still=set(); a0=len(k.er)
        for u,maker in ((f'/es/{n}/',True),(f'/es/{n}/you/',False)):
            try:
                g=k.new(u,wait=1300); k.shot(g); w=g.evaluate('document.documentElement.scrollWidth')
                if w>391: k.er.append(f'{u} wide {w}')
                if maker:
                    m=g.locator('#make, [id=make], header button:has-text("haz")').first
                    try: m.tap(timeout=700); g.wait_for_timeout(600)
                    except Exception: pass
                    k.shot(g)
                still|={t for t in g.evaluate(SEEN) if t in E}
                g.close()
            except Exception as e: k.er.append(f'{u} {str(e)[:120]}')
        rep.append((n,len(k.er)-a0,sorted(still))); print(n,'errors',k.er[a0:] or 0,'| still english:',sorted(still)[:8] or '-',flush=True)
    k.sheet(out,430,12); k.b.close()
