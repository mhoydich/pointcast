"""open every page while it has no size, the way some apps do, then give it one. does it draw?"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
N=sys.argv[1:]; bad=[]
PAINT="""()=>[...document.querySelectorAll('canvas')].filter(c=>c.offsetParent!==null&&c.clientWidth>60&&c.clientHeight>60).map(c=>{if(!c.width||!c.height)return 'empty';let d;try{d=c.getContext('2d')?.getImageData(0,0,c.width,c.height).data}catch{return '?'}if(!d)return '?';let n=0,k=0;for(let i=3;i<d.length;i+=397*4){k++;n+=d[i]>0}return n/k>.02?'ok':'blank'})"""
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844,1)
    for n in N:
        g=k.c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:110]))
        g.add_init_script("""window.__zero=!sessionStorage.zeroed;sessionStorage.zeroed=1;for(const [o,ks] of [[Element.prototype,['clientWidth','clientHeight']],[HTMLElement.prototype,['offsetWidth','offsetHeight']]])for(const k of ks){const d=Object.getOwnPropertyDescriptor(o,k);Object.defineProperty(o,k,{configurable:true,get(){return window.__zero?0:d.get.call(this)}})}for(const k of ['innerWidth','innerHeight']){const d=Object.getOwnPropertyDescriptor(window,k);Object.defineProperty(window,k,{configurable:true,get(){return window.__zero?0:d.get.call(window)},set(v){}})}const r=Element.prototype.getBoundingClientRect;Element.prototype.getBoundingClientRect=function(){return window.__zero?new DOMRect(0,0,0,0):r.call(this)}""")
        try:
            g.goto(B+f'/{n}/',timeout=20000); g.wait_for_timeout(900); er.clear(); g.evaluate("window.__zero=false;window.dispatchEvent(new Event('resize'))"); g.wait_for_timeout(2300); a=g.evaluate(PAINT); q=k.new(f'/{n}/',wait=1300); b=q.evaluate(PAINT); q.close()
        except Exception as e: a=['?'+str(e)[:80]]; b=[]
        if a!=b or er: bad.append(n); print(n,'hidden first:',a,'normally:',b,er[:2],flush=True)
        g.close()
    k.b.close()
print('DONE',len(N),'pages,',len(bad),'to look at:',' '.join(bad))
