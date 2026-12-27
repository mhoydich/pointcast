import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
a=sys.argv[1:]; ES='/es' if 'es' in a else ''; kind='quiet' if 'quiet' in a else 'woke' if 'woke' in a else ''
with sync_playwright() as p:
    k=Kit(p,'chrome'); g=k.new(ES+'/dream/',film=True,wait=1000); g.locator('#make').click(); g.wait_for_timeout(300)
    if kind=='quiet': g.locator('#somebody').click(); g.wait_for_timeout(200); g.locator('#message').fill('mom was in it. she was laughing at the dog.' if not ES else 'estaba mi mamá. se reía del perro.')
    else:
        for i in (2,0,2): g.locator('#picks button').nth(i).click(); g.wait_for_timeout(250)
        g.locator('#message').fill('you were very calm about it.' if not ES else 'y tú, de lo más tranquilo.')
    g.locator('#that').click(); g.wait_for_timeout(1500)
    k.film(g,'#film',f'/home/claude/work/dream/v{ES.replace("/","-")}{"-"+kind if kind else ""}.mp4',done=('send','save','compartir','guardar')); print('errors',k.er); k.b.close()
