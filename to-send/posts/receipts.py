"""the two receipts for the desks, printed by the real page"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
R={'el-segundo':("el segundo's",'1917','we owe you one.','waves','neighbor',[('365','sunsets, some behind clouds','free'),('1','good parking spot on main','priceless'),('12','dogs on a first-name basis','free'),('2','wrong turns toward the airport','0.00'),('1','window seat, left side','free'),('9','hellos before coffee','0.00')]),
 'office-noun':("office noun",'november','see you monday.','small nods','staff',[('41','meetings that were emails','0.00'),('88','coffees, one mug','free'),('1','printer, forgiven','priceless'),('3','plants, still with us','free'),('1','goldfish, legal department','retained'),('7','birthdays, same cake','0.00')])}
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844)
    for n,(shop,since,total,paid,off,rows) in R.items():
        g=k.new('/itemized/',film=True,wait=700); g.locator('#make').tap(); g.wait_for_timeout(300)
        for a,v in (('shop name',shop),('open all hours since',since),('total · up to 40',total),('paid in',paid),('discount for',off)): g.locator(f'[aria-label="{a}"]').fill(v)
        for i,(q,s,c) in enumerate(rows):
            if i>2: g.locator('#add').tap()
            g.locator(f'[aria-label="quantity {i+1}"]').fill(q); g.locator(f'[aria-label="line {i+1}"]').fill(s); g.locator(f'[aria-label="cost {i+1}"]').fill(c)
        g.locator('#peek').tap(); g.wait_for_timeout(300); k.shot(g); print(n,g.locator('#status').inner_text()); k.film(g,'#film',f'/home/claude/work/posts/{n}.mp4','#status'); g.locator('#send').tap(); g.wait_for_timeout(300); print(k.copied(g)); g.close()
    print(k.er); k.sheet('/home/claude/work/posts/receipts.jpg',900,4); k.b.close()
