import sys,math,io,base64,subprocess,re,os
sys.path.insert(0,'/home/claude/work/reel')
from playwright.sync_api import sync_playwright
from PIL import Image
eng=sys.argv[1]; U='http://127.0.0.1:8799/sparkler/'
def ffaac(b64,rate,ch):
    raw=base64.b64decode(b64); out=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(rate),'-ac',str(ch),'-i','-','-c:a','aac','-b:a','128k','-f','adts','-'],input=raw,capture_output=True).stdout; fr=[]; p=0
    while p+7<=len(out): n=((out[p+3]&3)<<11)|(out[p+4]<<3)|(out[p+5]>>5); fr.append(base64.b64encode(out[p+7:p+n]).decode()); p+=n
    return fr
def draw(g,W,H):
    s=min(W,H)/390; cx,cy=W/2,H*.38; pts=[(cx+100*s*(16*math.sin(a)**3)/17, cy-100*s*(13*math.cos(a)-5*math.cos(2*a)-2*math.cos(3*a)-math.cos(4*a))/17) for a in [math.pi*2*i/60 for i in range(61)]]
    g.mouse.move(*pts[0]); g.mouse.down(); [ (g.mouse.move(*q),g.wait_for_timeout(18)) for q in pts[1:] ]; g.mouse.up(); g.wait_for_timeout(500)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']) if eng=='chrome' else p.webkit.launch(); er=[]; shots=[]
    for W,H in ((390,844),(320,568),(844,390),(1280,800)):
        c=b.new_context(viewport={'width':W,'height':H},device_scale_factor=2); g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:300])); g.on('console',lambda m:m.type=='error' and er.append(m.text[:200])); g.expose_function('__ffaac',ffaac); g.add_init_script(path='/home/claude/work/reel/aac.js'); g.goto(U); g.wait_for_timeout(500); draw(g,W,H)
        r=g.evaluate("()=>({w:document.documentElement.scrollWidth,b:[...document.querySelectorAll('button,a')].filter(e=>e.offsetParent!==null&&!e.disabled).map(e=>{const q=e.getBoundingClientRect(); return (e.textContent.trim()||e.getAttribute('aria-label'))+' '+[q.left,q.top,q.right,q.bottom].map(Math.round).join(',')})})"); print(W,H,r); shots.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
        if (W,H)==(390,844):
            g.locator('#film').click(); g.wait_for_timeout(900); print('while',g.locator('#film').inner_text(),'|',g.locator('#note').inner_text())
            for _ in range(200):
                t=g.locator('#film').inner_text()
                if not t.endswith('%'): break
                g.wait_for_timeout(400)
            print('then',t,'|',g.locator('#note').inner_text(),'|',g.locator('#send').inner_text()); shots.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB'))
            if t=='send the video':
                with g.expect_download() as d: g.locator('#film').click()
                d.value.save_as(f'heart-{eng}.mp4'); print(d.value.suggested_filename,subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,duration,nb_frames:format=duration,size','-of','compact',f'heart-{eng}.mp4'],capture_output=True,text=True).stdout)
            g.locator('#again').click(); g.wait_for_timeout(200); print('again:',g.evaluate("()=>[location.pathname,document.querySelector('#film').textContent,document.querySelector('#prompt').textContent]"))
        c.close()
    print('errors',er); h=560; ims=[i.resize((round(i.width*h/i.height),h),Image.LANCZOS) for i in shots]; S=Image.new('RGB',(sum(i.width+6 for i in ims),h),'white'); x=0
    for i in ims: S.paste(i,(x,0)); x+=i.width+6
    S.save(f'full-{eng}.jpg',quality=88); b.close()
