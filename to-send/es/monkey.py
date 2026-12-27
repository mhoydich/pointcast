"""the same thumb on the English page and on the Spanish one: same seed, same buttons by number, same drags. says where the two stop looking alike, and every error. python3 monkey.py [seed] [name ...]"""
import sys,json,random,os,re; sys.path.insert(0,'/home/claude/work/house'); from tools import *
P='/home/claude/pointcast/public/'; seed=int(sys.argv[1]); names=sys.argv[2:] or sorted(d for d in os.listdir(P+'es') if os.path.isdir(P+'es/'+d))
INIT="(()=>{let a=%d;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};navigator.share=undefined;window.open=()=>null})()"%(seed*7919+1)
SEEN="""()=>{const v=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!='hidden'&&!e.closest('[hidden],[inert]')&&(!document.querySelector('dialog[open]')||e.closest('dialog[open]'))};const q=[...document.querySelectorAll('button,input,textarea,select,summary')].filter(v);window.Q=q;return q.map(e=>e.tagName[0]+(e.disabled||e.getAttribute('aria-disabled')=='true'?'-':'')).join('')+'|'+location.pathname.replace(/^\\/es/,'')+(document.querySelector('dialog[open]')?'|d':'')}"""
SKIP=re.compile(r'\bmand|video|film|vídeo|save|guardar|copy|copiar|send|enviar|(?<!large )print|imprimir|impres|share|compartir|env[ií]|guarda|graba|record|mic|soplo|breath|download|calendar|reminder|recordatorio',re.I)
def run(b,url,plan):
    c=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,locale='es-MX' if '/es/' in url else 'en-US',timezone_id='America/Los_Angeles'); c.add_init_script(INIT); g=c.new_page(); er=[]; g.on('pageerror',lambda e:er.append(str(e)[:160])); out=[]
    g.goto('http://127.0.0.1:8799'+url,wait_until='load'); g.wait_for_timeout(900)
    for kind,a,bb,cc,dd in plan:
        try:
            s=g.evaluate(SEEN); out.append(s)
            if kind=='b':
                n=g.evaluate("i=>{let q=Q.filter(e=>!e.disabled);window.T=q.length?q[Math.floor(i*q.length)]:null;return T?[T.tagName,T.type||'',(T.getAttribute('aria-label')||'')+' '+T.textContent]:null}",a)
                if not n: pass
                elif n[0]=='SELECT': g.evaluate("i=>{T.selectedIndex=Math.floor(i*T.options.length);T.dispatchEvent(new Event('input',{bubbles:true}));T.dispatchEvent(new Event('change',{bubbles:true}))}",bb)
                elif n[0]=='TEXTAREA' or n[0]=='INPUT' and n[1] in ('text','search',''): g.evaluate("i=>{if(T.readOnly)return;T.value=['juniper','sam 12','two words here','x'][Math.floor(i*4)];T.dispatchEvent(new Event('input',{bubbles:true}));T.dispatchEvent(new Event('change',{bubbles:true}))}",bb)
                elif n[0]=='INPUT' and n[1]=='range': g.evaluate("i=>{T.value=+T.min+(T.max-T.min)*i;T.dispatchEvent(new Event('input',{bubbles:true}))}",bb)
                elif n[0]=='INPUT' and n[1] not in ('checkbox','radio'): pass
                elif SKIP.search(n[2]): out[-1]+='~'
                else: g.evaluate("()=>{let r=T.getBoundingClientRect(),o={bubbles:true,cancelable:true,isPrimary:true,pointerId:5,pointerType:'touch',clientX:r.x+r.width/2,clientY:r.y+r.height/2};T.dispatchEvent(new PointerEvent('pointerdown',o));T.dispatchEvent(new PointerEvent('pointerup',o));T.click()}")
            else:
                R=g.evaluate("()=>{const d=document.querySelector('dialog[open]')||document,c=[...d.querySelectorAll('canvas,svg')].map(e=>e.getBoundingClientRect()).filter(r=>r.width>60&&r.height>60&&r.bottom>0&&r.top<innerHeight).sort((x,y)=>y.width*y.height-x.width*x.height)[0];return c?[c.x,Math.max(0,c.y),c.width,Math.min(innerHeight,c.bottom)-Math.max(0,c.y)]:null}")
                if R:
                    at=lambda x,y:(R[0]+(.06+.88*x)*R[2],R[1]+(.06+.88*y)*R[3]); g.mouse.move(*at(a,bb)); g.mouse.down()
                    for i in range(1,7): g.mouse.move(*at(a+(cc-a)*i/6,bb+(dd-bb)*i/6)); g.wait_for_timeout(16)
                    g.mouse.up()
            g.wait_for_timeout(200)
        except Exception as e: out.append('X '+str(e).split('\n')[0][:90]); break
    c.close(); return out,er
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'])
    for n in names:
        rnd=random.Random(seed*1000+len(n)); plan=[('b' if rnd.random()<.72 else 'd',rnd.random(),rnd.random(),rnd.random(),rnd.random()) for _ in range(24)]
        try: (e1,x1),(e2,x2)=run(b,f'/{n}/',plan),run(b,f'/es/{n}/',plan)
        except Exception as e: print(n,'FAILED',str(e)[:120],flush=True); continue
        d=next((i for i,(u,v) in enumerate(zip(e1,e2)) if u.strip('~')!=v.strip('~')),None)
        print(n,'same' if d is None else f'apart at {d}: {e1[d]} / {e2[d]}','' if not (x1 or x2) else f'ERRORS en {x1[:3]} es {x2[:3]}',flush=True)
