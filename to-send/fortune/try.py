import sys,io,base64,subprocess
from playwright.sync_api import sync_playwright
from PIL import Image
eng=sys.argv[1]; U='http://127.0.0.1:8799/fortune/'
def ffaac(b64,rate,ch):
    raw=base64.b64decode(b64); out=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(rate),'-ac',str(ch),'-i','-','-c:a','aac','-b:a','128k','-f','adts','-'],input=raw,capture_output=True).stdout; fr=[]; p=0
    while p+7<=len(out): n=((out[p+3]&3)<<11)|(out[p+4]<<3)|(out[p+5]>>5); fr.append(base64.b64encode(out[p+7:p+n]).decode()); p+=n
    return fr
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']) if eng=='chrome' else p.webkit.launch(); er=[]; S=[]
    c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2); 
    if eng=='chrome': c.grant_permissions(['clipboard-read','clipboard-write'],origin='http://127.0.0.1:8799')
    g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:300])); g.on('console',lambda m:m.type=='error' and er.append(m.text[:200])); g.expose_function('__ffaac',ffaac); g.add_init_script(path='/home/claude/work/reel/aac.js'); shot=lambda q=g:S.append(Image.open(io.BytesIO(q.screenshot())).convert('RGB')); cue=lambda q=g:(q.locator('#cue').inner_text(),q.locator('#read').text_content())
    g.goto(U); g.wait_for_timeout(700); shot(); print('start',cue())
    g.mouse.move(170,360); g.mouse.down(); g.wait_for_timeout(600); shot(); print('pressing',cue()); g.wait_for_timeout(900); print('cracked, finger still down',cue()); shot()
    for i in range(12): g.mouse.move(170+i*3,360+i*10); g.wait_for_timeout(25)
    g.wait_for_timeout(150); shot(); print('pulling',cue()); g.mouse.up(); g.wait_for_timeout(1100); shot(); print('read',cue(),g.locator('#write').inner_text())
    g.locator('#write').click(); g.locator('#name').fill('juniper'); g.locator('textarea').fill('you will find the good parking spot, and it will be shady.'); g.wait_for_timeout(200); shot(); g.locator('form .send button').first.click(); g.wait_for_timeout(400); print('status',g.locator('#status').inner_text()); link=g.evaluate("()=>navigator.clipboard.readText().catch(()=>document.querySelector('#link').value)") if eng=='chrome' else g.locator('#link').input_value(); print(len(link),link[:110])
    g.locator('#film').click(); g.wait_for_timeout(1500); print('film',g.locator('#film').inner_text())
    for _ in range(400):
        t=g.locator('#film').inner_text()
        if not t.endswith('%'): break
        g.wait_for_timeout(400)
    print('then',t,g.locator('#status').inner_text()); shot()
    if t=='send the video':
        with g.expect_download() as d: g.locator('#film').click()
        d.value.save_as(f'f-{eng}.mp4'); print(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,duration,nb_frames:format=duration,size','-of','compact',f'f-{eng}.mp4'],capture_output=True,text=True).stdout)
    h=c.new_page(); h.on('pageerror',lambda e:er.append('there '+str(e)[:300])); h.goto(link); h.wait_for_timeout(700); shot(h); print('there',h.locator('#who').inner_text(),cue(h)); h.locator('canvas').focus(); h.keyboard.press('Space'); h.wait_for_timeout(300); h.keyboard.press('Space'); h.wait_for_timeout(900); h.keyboard.press('Enter'); h.wait_for_timeout(1100); shot(h); print('by keys',cue(h),h.locator('#write').inner_text())
    print('errors',er); H=600; ims=[i.resize((round(i.width*H/i.height),H),Image.LANCZOS) for i in S]; T=Image.new('RGB',(sum(i.width+5 for i in ims),H),'white'); x=0
    for i in ims: T.paste(i,(x,0)); x+=i.width+5
    T.save(f'try-{eng}.jpg',quality=88); b.close()
