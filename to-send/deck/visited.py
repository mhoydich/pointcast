import io,shutil
from playwright.sync_api import sync_playwright
from PIL import Image
shutil.rmtree('/tmp/prof',ignore_errors=True)
with sync_playwright() as p:
    c=p.chromium.launch_persistent_context('/tmp/prof',executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--mute-audio'],viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=2)
    g=c.new_page(); g.goto('http://127.0.0.1:8799/cards/sam?set=brother&from=alex'); g.wait_for_timeout(900); ims=[]
    snap=lambda:ims.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((390,844),Image.LANCZOS)); snap()
    for id in ('brother','slice'):
        a=g.locator(f'a[data-id={id}]'); a.tap(); g.wait_for_timeout(300)
        if id=='slice': snap()
        g.wait_for_timeout(1500); g.go_back() if id=='brother' else g.goto('http://127.0.0.1:8799/cards/sam?set=brother&from=alex'); g.wait_for_timeout(1200)
    snap(); g.screenshot(path='v-full.png'); c.close()
S=Image.new('RGB',(3*395,844),'#222'); [S.paste(i,(k*395,0)) for k,i in enumerate(ims)]; S.save('visited.jpg',quality=88)
