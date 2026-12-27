import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
ES='/es' if 'es' in sys.argv else ''; w='come over.' if not ES else 'ven.'
with sync_playwright() as p:
    k=Kit(p,'chrome'); g=k.new(ES+'/string/',film=True,wait=1200); g.locator('#make').click(); g.wait_for_timeout(200); g.locator('#type').click(); g.locator('#message').fill('the soup’s on. come up.' if not ES else 'hay sopa. sube.'); g.locator('#maker button[type=submit]').click(); g.wait_for_timeout(700)

    k.film(g,'#film',f'/home/claude/work/string/v{ES.replace("/","-")}.mp4'); print('errors',k.er); k.b.close()
