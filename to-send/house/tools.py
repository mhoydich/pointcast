import io,base64,subprocess,math
from PIL import Image
from playwright.sync_api import sync_playwright
B='http://127.0.0.1:8799'
def ffaac(b64,rate,ch):
    raw=base64.b64decode(b64); out=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(rate),'-ac',str(ch),'-i','-','-c:a','aac','-b:a','128k','-f','adts','-'],input=raw,capture_output=True).stdout; fr=[]; p=0
    while p+7<=len(out): n=((out[p+3]&3)<<11)|(out[p+4]<<3)|(out[p+5]>>5); fr.append(base64.b64encode(out[p+7:p+n]).decode()); p+=n
    return fr
class Kit:
    def __init__(s,p,eng='chrome',w=390,h=844,dpr=2):
        s.w,s.h,s.eng,s.er,s.S=w,h,eng,[],[]
        s.b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']) if eng=='chrome' else p.webkit.launch()
        s.c=s.b.new_context(viewport={'width':w,'height':h},device_scale_factor=dpr,has_touch=True,is_mobile=True)
        s.c.add_init_script("if(navigator.clipboard)navigator.clipboard.writeText=t=>{window.__copied=t;return Promise.resolve()}")
    def new(s,u,film=False,wait=900):
        g=s.c.new_page(); g.on('pageerror',lambda e:s.er.append(u[:60]+' '+str(e)[:300])); g.on('console',lambda m:m.type=='error' and s.er.append(u[:40]+' '+m.text[:200]))
        if film: g.expose_function('__ffaac',ffaac); g.add_init_script(path='/home/claude/work/reel/aac.js')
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
            if '%' not in t: break
            g.wait_for_timeout(300)
        print('film:',t,'|',g.locator(info).inner_text() if info else '','|',round(time.time()-t0),'s')
        if any(d in t for d in done):
            with g.expect_download() as d: g.locator(sel).tap()
            d.value.save_as(out); print(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,duration,nb_frames:format=duration,size','-of','compact=p=0',out],capture_output=True,text=True).stdout.replace('\n',' ; '))
            r=subprocess.run(['ffmpeg','-hide_banner','-i',out,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr; import re; print('loud',re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1:],'peak',re.findall(r'Peak:\s+(-?[\d.]+) dBFS',r)[-1:])
    def sheet(s,f,K=600,R=8):
        ims=[i.resize((round(i.width*K/i.height),K),Image.LANCZOS) for i in s.S]
        if not ims: return
        w=max(i.width for i in ims)+6; T=Image.new('RGB',(w*min(R,len(ims)),(K+6)*math.ceil(len(ims)/R)),'white')
        for k,i in enumerate(ims): T.paste(i,((k%R)*w,(k//R)*(K+6)))
        T.save(f,quality=86); print(f,T.size,len(ims))
