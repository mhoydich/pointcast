import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844,1); L=[['juniper','new york'],['mo','auckland'],['sam','london'],['أمل','cairo']]
    for t,w in (('2026-12-26T09:00:00-08:00',1200),('2026-12-31T15:59:57-08:00',5200),('2026-12-31T23:54:58-08:00',4000),('2026-12-31T23:59:57-08:00',5200),('2027-01-01T04:01:30-08:00',1500),('2027-01-01T18:00:00-08:00',1500),('2027-01-02T12:00:00-08:00',1500),('2027-01-05T12:00:00-08:00',1500)):
        g=k.new('/newyear/?now='+t.replace(':','%3A'),wait=700); 
        for n,c in (('juniper','new york'),('jo','london'),('mo','la')): g.locator('#who').fill(n); g.locator('#where').fill(c); g.wait_for_timeout(250); g.locator('#form button[type=submit], #form .add, #form button').last.click(); g.wait_for_timeout(200)
        g.locator('#who').fill('sam'); g.locator('#where').fill('london'); g.wait_for_timeout(w); k.shot(g); print(t,'|',g.evaluate("()=>document.body.innerText.replace(/\\s+/g,' ').slice(60,460)")); g.close()
    print('errors',k.er); k.sheet('/home/claude/work/newyear/look.jpg',760,8); k.b.close()
