"""what every page that knows the date looks like as the year turns. python3 floor/midnight.py OUT.jpg name name ..."""
import sys,datetime; sys.path.insert(0,'/home/claude/work/house'); from tools import *
out=sys.argv[1]; N=sys.argv[2:]; D=datetime.datetime
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844,1); tz='America/Los_Angeles'; c=k.b.new_context(viewport={'width':390,'height':844},device_scale_factor=1,has_touch=True,is_mobile=True,timezone_id=tz)
    for n in N:
        er=[]
        for t,wait in ((D(2026,12,31,23,59,46),18000),(D(2027,1,1,9,30),1500),(D(2027,1,5,9,30),1500)):
            g=c.new_page(); g.on('pageerror',lambda e:er.append(str(e)[:120])); g.clock.install(time=t.astimezone(datetime.timezone.utc) if t.tzinfo else D(t.year,t.month,t.day,t.hour,t.minute,t.second,tzinfo=datetime.timezone(datetime.timedelta(hours=-8)))); g.goto(B+f'/{n}/'); g.wait_for_timeout(1500)
            if t.month==12: k.shot(g); g.wait_for_timeout(wait-1500)
            k.shot(g); d=g.evaluate("()=>new Date().toLocaleString('en-US')"); txt=g.evaluate("()=>document.body.innerText.replace(/\\s+/g,' ').slice(0,150)"); print(n,d,'|',txt); g.close()
        if er: print('  ERRORS',er)
    k.sheet(out,520,12); k.b.close()
