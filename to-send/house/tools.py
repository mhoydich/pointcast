import re
import io,os,base64,subprocess,math,re as re_
SPAN=set(os.listdir('/tmp/wr/site/public/es')) if os.path.isdir('/tmp/wr/site/public/es') else set()
from PIL import Image
from playwright.sync_api import sync_playwright
B=os.environ.get('SITE','http://127.0.0.1:8799') # SITE=https://pointcast.xyz python3 NAME/try.py ... plays the live one
PX={'proxy':{'server':os.environ.get('HTTPS_PROXY') or os.environ['https_proxy']}} if B.startswith('https') else {}
def ffaac(b64,rate,ch):
    raw=base64.b64decode(b64); out=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(rate),'-ac',str(ch),'-i','-','-c:a','aac','-b:a','128k','-f','adts','-'],input=raw,capture_output=True).stdout; fr=[]; p=0
    while p+7<=len(out): n=((out[p+3]&3)<<11)|(out[p+4]<<3)|(out[p+5]>>5); fr.append(base64.b64encode(out[p+7:p+n]).decode()); p+=n
    return fr
CUT=r"""(()=>{const P=CanvasRenderingContext2D.prototype,f=P.fillText,words=new Set,told=new Set;let last='',at=-1e4
const add=s=>{for(const w of String(s).split(/\s+/))if(w.length>3&&w.length<23&&/^[\p{Script=Latin}\d.,!?'’-]+$/u.test(w))words.add(w.toLowerCase())},walk=v=>typeof v=='string'?(add(v),add([...v].reverse().join(''))):Array.isArray(v)&&v.forEach(walk)
P.fillText=function(s,...r){const n=performance.now();if(n-at>700){at=n;document.querySelectorAll('input,textarea').forEach(e=>add(e.value));try{walk(GIFT.read())}catch{}}
const k=String(s).trim().toLowerCase(),a=last.split(' ').pop(),b=k.split(' ')[0];if(a.length>1&&b&&words.has(a+b)&&!words.has(a)&&!told.has(a+b)){told.add(a+b);console.error('cut word: '+a+' | '+b)}last=k;return f.call(this,s,...r)}})()"""
if os.environ.get('ESP'): # ESMENU: on a Spanish page a test picks from a menu by the Spanish name
    import json as _j; from playwright.sync_api import Locator as _L
    _W=_j.load(open('/home/claude/pointcast/scripts/es-presents/words.json')); _D={}
    def _add(d,e,z,sp=False):
        e,z=e.strip(),z.strip(); d.setdefault(e,z)
        for c in ('|','\n')+((' ',) if sp else ()):
            a,b=e.split(c),z.split(c)
            if len(a)>1 and len(a)==len(b): [_add(d,x,y) for x,y in zip(a,b)]
    for _g in _W['pages']:
        _D[_g]={}; [_add(_D[_g],*x) for x in _W['pages'][_g].items()]; [_add(_D[_g],*x,sp=_g in ('fruit','pack','crayon','trick','calendar','crossword')) for x in _W['lists'].get(_g,[])]; [_add(_D[_g],*x) for x in _W['common'].items()]
    _old=_L.select_option
    def _so(self,value=None,**k):
        m=re_.search(r'/es/(\w+)/',self.page.url); d=_D.get(m[1],{}) if m else {}
        if isinstance(value,str): value=d.get(value,value)
        if isinstance(k.get('label'),str): k['label']=d.get(k['label'],k['label'])
        return _old(self,value,**k)
    _L.select_option=_so
    from playwright.sync_api import Page as _P
    def _tr(u,sel):
        m=re_.search(r'/es/(\w+)/',u); d=_D.get(m[1],{}) if m else {}
        return re_.sub(r'(=|\()(["\'])(.*?)\2',lambda q:q[1]+q[2]+d.get(q[3],q[3])+q[2],re_.sub(r'(aria-label|placeholder)([\^*]?)=([\w-]+)\]',lambda q:q[1]+q[2]+'="'+d.get(q[3],q[3])+'"]',sel))
    _pl,_ll=_P.locator,_L.locator
    _P.locator=lambda self,sel,**k:_pl(self,_tr(self.url,sel),**{a:(_D.get((re_.search(r'/es/(\w+)/',self.url) or [0,''])[1],{}).get(b,b) if isinstance(b,str) else b) for a,b in k.items()})
    _L.locator=lambda self,sel,**k:_ll(self,_tr(self.page.url,sel) if isinstance(sel,str) else sel,**{a:(_D.get((re_.search(r'/es/(\w+)/',self.page.url) or [0,''])[1],{}).get(b,b) if isinstance(b,str) else b) for a,b in k.items()})
    def _gt(old):
        return lambda self,t,**k:old(self,_D.get((re_.search(r'/es/(\w+)/',(self.url if isinstance(self,_P) else self.page.url)) or [0,''])[1],{}).get(t,t) if isinstance(t,str) else t,**k)
    for _c in (_P,_L):
        for _n in ('get_by_text','get_by_label','get_by_placeholder'): setattr(_c,_n,_gt(getattr(_c,_n)))
    def _kw(old):
        def f(self,*a,**k):
            m=re_.search(r'/es/(\w+)/',self.url if isinstance(self,_P) else self.page.url); d=_D.get(m[1],{}) if m else {}
            return old(self,*a,**{x:(d.get(y,y) if isinstance(y,str) else y) for x,y in k.items()})
        return f
    for _c in (_P,_L): _c.get_by_role=_kw(_c.get_by_role)
    _L.filter=_kw(_L.filter)
class Kit:
    def __init__(s,p,eng='chrome',w=390,h=844,dpr=2):
        s.w,s.h,s.eng,s.er,s.S=w,h,eng,[],[]
        s.b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio'],**PX) if eng=='chrome' else p.webkit.launch(**PX)
        s.c=s.b.new_context(viewport={'width':w,'height':h},device_scale_factor=dpr,has_touch=True,is_mobile=True,**({'timezone_id':os.environ['TZID']} if os.environ.get('TZID') else {})) # TZ
        s.c.add_init_script("if(navigator.clipboard)navigator.clipboard.writeText=t=>{window.__copied=t;return Promise.resolve()}")
    def other(s): # somebody else's phone: the same screen and pictures, its own memory
        import copy; o=copy.copy(s); o.c=s.b.new_context(viewport={'width':s.w,'height':s.h},device_scale_factor=2,has_touch=True,is_mobile=True)
        o.c.add_init_script("if(navigator.clipboard)navigator.clipboard.writeText=t=>{window.__copied=t;return Promise.resolve()}"); return o
    def new(s,u,film=False,wait=900):
        g=s.c.new_page(); g.on('pageerror',lambda e:s.er.append(u[:60]+' '+str(e)[:300])); g.on('console',lambda m:m.type=='error' and s.er.append(u[:40]+' '+m.text[:200]))
        g.add_init_script(CUT)
        if film: g.expose_function('__ffaac',ffaac); g.add_init_script(path='/home/claude/work/reel/aac.js')
        if os.environ.get('ESP'): u=re_.sub(r'^('+re_.escape(B)+r')?/(?!es/|hi/)([a-z]+)/',lambda m:(m[1] or '')+'/es/'+m[2]+'/' if m[2] in SPAN else m[0],u)
        g.goto(u if u.startswith('http') else B+u); g.wait_for_timeout(wait)
        if s.eng=='chrome': g.cdp=s.c.new_cdp_session(g)
        return g
    def shot(s,g): s.S.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
    def touch(s,g,kind,x=0,y=0,id=1): g.cdp.send('Input.dispatchTouchEvent',{'type':'touch'+kind,'touchPoints':[] if kind=='End' else [{'x':x,'y':y,'id':id}]})
    def drag(s,g,pts,hold=0,step=16):
        if s.eng!='chrome': g.mouse.move(*pts[0]); g.mouse.down(); g.wait_for_timeout(hold); [ (g.mouse.move(*q),g.wait_for_timeout(step)) for q in pts[1:] ]; g.mouse.up(); return
        s.touch(g,'Start',*pts[0]); g.wait_for_timeout(hold)
        for q in pts[1:]: s.touch(g,'Move',*q); g.wait_for_timeout(step)
        s.touch(g,'End')
    copied=lambda s,g:g.evaluate('window.__copied')
    def film(s,g,sel,out,info=None,done=('send','save')):
        import time; t0=time.time(); g.locator(sel).tap(); g.wait_for_timeout(1200); t=''
        for _ in range(500):
            t=g.locator(sel).inner_text()
            if '%' not in t and not re.search(r'cancel|parar|deten|stop',t,re.I): break
            g.wait_for_timeout(300)
        print('film:',t,'|',g.locator(info).inner_text() if info else '','|',round(time.time()-t0),'s')
        if any(d in t for d in done):
            with g.expect_download() as d: g.locator(sel).tap()
            d.value.save_as(out); print(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,duration,nb_frames:format=duration,size','-of','compact=p=0',out],capture_output=True,text=True).stdout.replace('\n',' ; '))
            r=subprocess.run(['ffmpeg','-hide_banner','-i',out,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr; print('loud',re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1:],'peak',re.findall(r'Peak:\s+(-?[\d.]+) dBFS',r)[-1:])
    def sheet(s,f,K=600,R=8):
        ims=[i.resize((round(i.width*K/i.height),K),Image.LANCZOS) for i in s.S]
        if not ims: return
        w=max(i.width for i in ims)+6; T=Image.new('RGB',(w*min(R,len(ims)),(K+6)*math.ceil(len(ims)/R)),'white')
        for k,i in enumerate(ims): T.paste(i,((k%R)*w,(k//R)*(K+6)))
        T.save(f,quality=86); print(f,T.size,len(ims))
