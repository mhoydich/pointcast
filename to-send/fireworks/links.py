from playwright.sync_api import sync_playwright
L='http://127.0.0.1:8799/fireworks/you/#EOoHgOMALost0LNYc0uDSwOttFvWjLP_AABqAAB1AABuAABpAABwAABlAAByAAB3AABlAAAgAABtAABhAABkAABlAAAgAABpAAB0AAAsAAAgAABhAABsAABsAAAgAABvAABmAAAgAAB1AABz8qrD'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--mute-audio']); er=[]
    for n,u in (('whole',L),('period',L+'.'),('quote',L+'.”)'),('cut',L[:-9]),('nothing','http://127.0.0.1:8799/fireworks/you/')):
        g=b.new_page(viewport={'width':390,'height':844}); g.on('pageerror',lambda e:er.append(str(e)[:200])); g.goto(u); g.wait_for_timeout(500); print(n,'|',g.locator('#title').inner_text(),'|',g.evaluate('words'),'|',g.evaluate('shells.length')); g.close()
    print(er); b.close()
