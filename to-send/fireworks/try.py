import sys,io,base64,subprocess,time
from playwright.sync_api import sync_playwright
from PIL import Image
eng=sys.argv[1]; W,HH=int(sys.argv[2]) if len(sys.argv)>2 else 390,int(sys.argv[3]) if len(sys.argv)>3 else 844; film='nofilm' not in sys.argv; U='http://127.0.0.1:8799/fireworks/'
def ffaac(b64,rate,ch):
    raw=base64.b64decode(b64); out=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(rate),'-ac',str(ch),'-i','-','-c:a','aac','-b:a','128k','-f','adts','-'],input=raw,capture_output=True).stdout; fr=[]; p=0
    while p+7<=len(out): n=((out[p+3]&3)<<11)|(out[p+4]<<3)|(out[p+5]>>5); fr.append(base64.b64encode(out[p+7:p+n]).decode()); p+=n
    return fr
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']) if eng=='chrome' else p.webkit.launch(); er=[]; S=[]
    c=b.new_context(viewport={'width':W,'height':HH},device_scale_factor=2,has_touch=True)
    if eng=='chrome': c.grant_permissions(['clipboard-read','clipboard-write'],origin='http://127.0.0.1:8799')
    g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:300])); g.on('console',lambda m:m.type=='error' and er.append(m.text[:200])); g.expose_function('__ffaac',ffaac); g.add_init_script(path='/home/claude/work/reel/aac.js')
    shot=lambda q=g:S.append(Image.open(io.BytesIO(q.screenshot())).convert('RGB'))
    g.goto(U); g.wait_for_timeout(700); shot(); print('wide',g.evaluate('document.documentElement.scrollWidth'))
    for fx,fy in ((.5,.32),(.2,.2),(.8,.25),(.45,.45),(.3,.36),(.7,.15),(.55,.25)): g.touchscreen.tap(W*fx,HH*fy); g.wait_for_timeout(420)
    shot(); g.wait_for_timeout(500); shot(); print('count',g.locator('#count').inner_text())
    g.locator('#send').click(); g.wait_for_timeout(200); g.locator('#who').fill('juniper'); g.locator('#line').fill('we made it, all of us'); g.wait_for_timeout(200); shot(); box=g.locator('dialog').bounding_box(); print('dialog',{k:round(v) for k,v in box.items()})
    g.locator('#share').click(); g.wait_for_timeout(400); print('note',g.locator('#note').inner_text()); link=g.evaluate("()=>navigator.clipboard.readText().catch(()=>document.querySelector('#link').value)") if eng=='chrome' else g.evaluate('build()'); print(len(link),link)
    if film:
        t0=time.time(); g.locator('#film').click(); g.wait_for_timeout(1200)
        for _ in range(700):
            t=g.locator('#film').inner_text()
            if not t.endswith('%'): break
            g.wait_for_timeout(300)
        print('then',t,'|',g.locator('#note').inner_text(),'|',round(time.time()-t0),'s')
        if t=='send the video':
            with g.expect_download() as d: g.locator('#film').click()
            d.value.save_as(f'/home/claude/work/fireworks/v-{eng}.mp4'); print(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,duration,nb_frames:format=duration,size','-of','compact',f'/home/claude/work/fireworks/v-{eng}.mp4'],capture_output=True,text=True).stdout)
    h=c.new_page(); h.on('pageerror',lambda e:er.append('there '+str(e)[:300])); h.goto(link); h.wait_for_timeout(1500); shot(h); print('there',h.locator('#title').inner_text(),'| sound ready',h.evaluate('!!(made&&made.buffer)')); h.touchscreen.tap(W*.5,HH*.6); h.wait_for_timeout(300); print('state',h.evaluate('[state,ac&&ac.state]')); h.wait_for_timeout(3200); shot(h); E=h.evaluate('duration()'); h.wait_for_timeout(int((E-3.5-2.4)*1000)); shot(h); print('read',h.locator('#read').text_content()); h.wait_for_timeout(3200); print('end',h.evaluate('state'),[x for x in ('#again','#back') if h.locator(x).is_visible()]); shot(h)
    print('errors',er); H=600; ims=[i.resize((round(i.width*H/i.height),H),Image.LANCZOS) for i in S]; T=Image.new('RGB',(sum(i.width+5 for i in ims),H),'white'); x=0
    for i in ims: T.paste(i,(x,0)); x+=i.width+5
    T.save(f'/home/claude/work/fireworks/try-{eng}-{W}.jpg',quality=88); b.close()
