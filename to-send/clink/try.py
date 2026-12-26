import sys,io,base64,subprocess,time
from playwright.sync_api import sync_playwright
from PIL import Image
eng=sys.argv[1]; W,HH=int(sys.argv[2]) if len(sys.argv)>2 else 390,int(sys.argv[3]) if len(sys.argv)>3 else 844; film='nofilm' not in sys.argv; U='http://127.0.0.1:8799/clink/'
def ffaac(b64,rate,ch):
    raw=base64.b64decode(b64); out=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(rate),'-ac',str(ch),'-i','-','-c:a','aac','-b:a','128k','-f','adts','-'],input=raw,capture_output=True).stdout; fr=[]; p=0
    while p+7<=len(out): n=((out[p+3]&3)<<11)|(out[p+4]<<3)|(out[p+5]>>5); fr.append(base64.b64encode(out[p+7:p+n]).decode()); p+=n
    return fr
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']) if eng=='chrome' else p.webkit.launch(); er=[]; S=[]
    c=b.new_context(viewport={'width':W,'height':HH},device_scale_factor=2)
    if eng=='chrome': c.grant_permissions(['clipboard-read','clipboard-write'],origin='http://127.0.0.1:8799')
    g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:300])); g.on('console',lambda m:m.type=='error' and er.append(m.text[:200])); g.expose_function('__ffaac',ffaac); g.add_init_script(path='/home/claude/work/reel/aac.js')
    shot=lambda q=g:S.append(Image.open(io.BytesIO(q.screenshot())).convert('RGB'))
    g.goto(U); g.wait_for_timeout(700); shot(); print('drinks',g.locator('#mine option').count(),'wide',g.evaluate('document.documentElement.scrollWidth'))
    g.locator('#mine').select_option(label='coffee'); g.wait_for_timeout(200)
    x,y=W*.72,HH*.5; g.mouse.move(x,y); g.mouse.down()
    for i in range(18):
        g.mouse.move(x-i*7*W/390,y-i*2); g.wait_for_timeout(22)
        if i==6: shot()
    g.wait_for_timeout(60); shot(); g.mouse.up(); g.wait_for_timeout(1500); shot(); print('read',g.locator('#read').text_content(),'|',g.locator('#write').inner_text())
    g.locator('#write').click(); g.wait_for_timeout(200); g.locator('dialog input').first.fill('juniper'); g.locator('textarea').fill("to the neighbor's good ladder (and whoever holds it)."); g.locator('#send').select_option(label='tea'); g.wait_for_timeout(200); shot()
    box=g.locator('dialog').bounding_box(); print('dialog',{k:round(v) for k,v in box.items()})
    g.locator('form .send button').first.click(); g.wait_for_timeout(400); print('status',g.locator('#status').inner_text()); link=g.evaluate("()=>navigator.clipboard.readText().catch(()=>document.querySelector('#link').value)") if eng=='chrome' else g.locator('#link').input_value(); print(len(link),link)
    if film:
        t0=time.time(); g.locator('#film').click(); g.wait_for_timeout(1200)
        for _ in range(500):
            t=g.locator('#film').inner_text()
            if not t.endswith('%'): break
            g.wait_for_timeout(400)
        print('then',t,'|',g.locator('#status').inner_text(),'|',round(time.time()-t0),'s'); shot()
        if t=='send the video':
            with g.expect_download() as d: g.locator('#film').click()
            d.value.save_as(f'v-{eng}.mp4'); print(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,duration,nb_frames:format=duration,size','-of','compact',f'v-{eng}.mp4'],capture_output=True,text=True).stdout)
    h=c.new_page(); h.on('pageerror',lambda e:er.append('there '+str(e)[:300])); h.goto(link); h.wait_for_timeout(700); shot(h); print('there',h.locator('canvas').get_attribute('aria-label'),'| write hidden',h.locator('#write').is_hidden()); h.locator('canvas').focus(); h.keyboard.press('Enter'); h.wait_for_timeout(2400); shot(h); print('by keys',h.locator('#read').text_content(),'|',h.locator('#write').inner_text())
    print('errors',er); H=600; ims=[i.resize((round(i.width*H/i.height),H),Image.LANCZOS) for i in S]; T=Image.new('RGB',(sum(i.width+5 for i in ims),H),'white'); x=0
    for i in ims: T.paste(i,(x,0)); x+=i.width+5
    T.save(f'try-{eng}-{W}.jpg',quality=88); b.close()
