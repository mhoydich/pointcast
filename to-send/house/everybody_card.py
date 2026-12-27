import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
P='/home/claude/pointcast/public/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); g=b.new_page(viewport={'width':600,'height':315},device_scale_factor=2); g.goto(B+'/everybody/'); g.wait_for_timeout(700)
    g.locator('#names').fill('juniper\nalex\nأمل\nsam'); g.locator('#stack').evaluate('e=>e.click()'); g.wait_for_timeout(500)
    g.add_style_tag(content='header,h1,#privacy,#jump,#note,#status,#pile>button,#prev,#edit,#action{display:none!important}body{overflow:hidden;padding:0!important}main{max-width:none!important}article{display:block!important}#tray{width:400px!important;margin:34px auto 0!important}#env{min-height:236px!important;padding:84px 14px 28px!important;outline:0!important}#name{font-size:46px!important;margin:0}#stamp{font-size:15px!important}')
    g.wait_for_timeout(300); g.mouse.move(5,5); im=Image.open(io.BytesIO(g.screenshot())).convert('RGB'); b.close()
    for q in (88,82,76,70): 
        im.save(P+'everybody/card.jpg',quality=q,optimize=True,progressive=True)
        if os.path.getsize(P+'everybody/card.jpg')<185000: break
    for q in (80,74,68,60):
        im.resize((800,420),Image.LANCZOS).save(P+'hi/everybody.jpg',quality=q,optimize=True,progressive=True)
        if os.path.getsize(P+'hi/everybody.jpg')<82000: break
    print(im.size,os.path.getsize(P+'everybody/card.jpg'),os.path.getsize(P+'hi/everybody.jpg'))
