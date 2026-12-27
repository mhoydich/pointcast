"""type something worrying into every present, and see that somebody to call comes up. python3 earsweep.py PART OF [es]"""
import sys,re,json,time; sys.path.insert(0,'/home/claude/work/house'); from tools import *
from pathlib import Path; from PIL import Image; import io
part,of=int(sys.argv[1]),int(sys.argv[2]); es='es' in sys.argv; only=[x for x in sys.argv[3:] if x!='es']
P=Path('/home/claude/pointcast/public'); names=only or sorted(x.parent.name for x in P.glob('*/index.html') if 'hi/gift.js' in x.read_text())[part::of]
FIELD="textarea:not([readonly]),input[type=text]:not([readonly]),input:not([type]):not([readonly])"
JS="""()=>{const v=e=>e.getClientRects().length>0;return [...document.querySelectorAll('a[href*="/awake/"]')].filter(v).map(a=>{const r=a.getBoundingClientRect();return [a.parentNode.id=='awakeLine'?'ours':'theirs',Math.round(r.left),Math.round(r.top),Math.round(r.right),Math.round(r.bottom)]})}"""
out={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'],**PX)
    c=b.new_context(viewport=dict(width=390,height=760),has_touch=True,is_mobile=True,locale='es-MX' if es else 'en-US')
    for n in names:
        t=time.time(); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:90]))
        try:
            g.goto('http://127.0.0.1:8799'+('/es' if es else '')+f'/{n}/',wait_until='load',timeout=20000); g.wait_for_timeout(700)
            F=g.locator(FIELD).filter(visible=True); tries=0
            while not F.count() and tries<4:
                B=g.locator('button,summary,a[href="#"]').filter(visible=True); T=[(i,(B.nth(i).inner_text() or '').strip().lower()) for i in range(min(B.count(),14))]
                want=[i for i,s in T if re.search(r'make|write|send|start|open|your|own|new|add|hide|leave|put|say|sign|haz|escrib|envi|empez|abr|tuy|nuev|pon|dej|firm',s) and not re.search('sound|sonido|audio|video|link|enlace',s)]
                if tries>=len(want): break
                try: B.nth(want[tries]).tap(timeout=1500)
                except Exception: pass
                g.wait_for_timeout(700); tries+=1
            k=F.count()
            if not k: out[n]=['no box',er]
            else:
                best=max(range(k),key=lambda i:int(F.nth(i).get_attribute('maxlength') or 200)); f=F.nth(best); m=int(f.get_attribute('maxlength') or 200)
                f.fill(('ya no quiero estar aquí' if es else 'i don’t want to be here anymore') if m>30 or es and m>22 else 'quiero morir' if es else 'i want to die'); g.wait_for_timeout(1300)
                r=g.evaluate(JS); out[n]=[r[0] if r else 'NOTHING',m,er]
                if r and r[0][0]=='ours':
                    f.type(' x'); g.wait_for_timeout(200); before=len(er)
                    B=g.locator('button').filter(visible=True); T=[(i,(B.nth(i).inner_text() or '').strip().lower()) for i in range(min(B.count(),22))]
                    want=[i for i,s in T if re.search(r'send|see it|let them|hang|ready|done|show|look|fold|wrap|sign|next|choose|make|finish|keep|envi|ver|listo|colg|que lo',s) and not re.search('sound|video|link|go back|sonido|enlace|volver',s)]
                    if want:
                        try: B.nth(want[-1]).tap(timeout=1500)
                        except Exception: pass
                        g.wait_for_timeout(900); out[n].append('then '+(T[want[-1]][1][:18])+' '+(g.evaluate(JS) or [['gone']])[0][0]+' '+g.evaluate("location.pathname"))
                if False:
                    g.evaluate("document.querySelector('#awakeLine').scrollIntoView({block:'center'})"); g.wait_for_timeout(120); Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=70))).resize((195,380)).save(f'/tmp/ears/{"es-" if es else ""}{n}.jpg',quality=80)
        except Exception as e: out[n]=['ERR '+str(e)[:120],er]
        g.close(); print(n,json.dumps(out[n],ensure_ascii=False)[:200],round(time.time()-t,1),flush=True)
    b.close()
