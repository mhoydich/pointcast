import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
with sync_playwright() as p:
    k=Kit(p,'chrome',320,620,1); g=k.new('/hi2/',wait=900)
    for t in ('i want to die','quiero morir','ich will nicht mehr leben','her brother killed himself','hat sich umgebracht','semato','si uccise suo padre per suicidio','zelfmoord gepleegd','ingen skulle märka om jag var borta','ninguém ia notar','personne le remarquerait','nadie se daría cuenta'):
        g.locator('#q').fill(t); g.wait_for_timeout(700); g.evaluate('scrollTo(0,0)'); k.shot(g); print(t,'|',' / '.join(a.inner_text().strip()+' -> '+a.get_attribute('href') for a in g.locator('#notice a').all()),'|',[a.get_attribute('href') for a in g.locator('#picks a').all()] if g.locator('#picks').is_visible() else 'no presents')
    print('errors',k.er); k.sheet('/home/claude/work/door2/help.jpg',560,12); k.b.close()
