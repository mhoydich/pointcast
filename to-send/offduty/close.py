import base64,io; from PIL import Image; from playwright.sync_api import sync_playwright
J=[('heron',22.0,(0,120,1122,900)),('walrus',4.75,(180,780,980,1010)),('snail',1,(600,1010,1122,1230)),('crane',2,(60,690,1122,1100)),('bear',4.95,(620,740,960,1150)),('dog',5.15,(150,1010,350,1130)),('stork',4.95,(150,940,900,1300)),('goat',.6,(0,690,300,870)),('goat',.1,(0,690,300,870)),('magician',4.35,(820,980,980,1120)),('swan',8.15,(380,650,1122,1402)),('raccoon',3.75,(400,740,1122,1010))]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(viewport={'width':900,'height':900}); g.goto('http://127.0.0.1:8799/offduty/snail/'); g.wait_for_timeout(1200); S=Image.new('RGB',(4*480,3*340),'#111')
    for i,(n,t,c) in enumerate(J):
        r=g.evaluate("""async([n,t])=>{const i=new Image;i.src='/offduty/pic/'+n+'.jpg';await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const x=c.getContext('2d');x.drawImage(i,0,0);OFFDUTY.draw(x,i,n,t);return c.toDataURL('image/jpeg',.95).split(',')[1]}""",[n,t]); im=Image.open(io.BytesIO(base64.b64decode(r))).crop(c); z=min(480/im.width,340/im.height); im=im.resize((round(im.width*z),round(im.height*z)),Image.LANCZOS); S.paste(im,(i%4*480,i//4*340))
    S.save('/tmp/close.jpg',quality=90); b.close()
