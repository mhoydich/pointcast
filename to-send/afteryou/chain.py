"""two people who won't go first, all the way to spring; then somebody goes"""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1] if len(sys.argv)>1 else 'chrome'; pre='/es' if 'es' in sys.argv else ''; film='film' in sys.argv; O='/home/claude/work/afteryou/'
def tap(g,s,ms=500): e=g.locator(s).first; e.scroll_into_view_if_needed(timeout=3000); e.tap(timeout=4000); g.wait_for_timeout(ms)
with sync_playwright() as p:
    k=Kit(p,eng); a=k.new(pre+'/afteryou/',wait=1500,film=film); words=['there is cake.','i insist.','','your antlers first.','','أنت أولاً','','it’s snowing on your hat.','','fine weather for it.']
    for n in range(11):
        tap(a,'#yield',700); a.locator('#line').fill(words[n%10]); 
        if n==0 and film: k.film(a,'#film',O+f'v-{eng}.mp4','#status')
        tap(a,'#send',500); L=k.copied(a); a.close(); a=k.new(L,wait=2600,film=film); k.shot(a); print(n+1,len(L),a.locator('#scene').inner_text()[:90].replace('\n',' '),'|',a.locator('#notes').inner_text() if a.locator('#notes').is_visible() else '-')
    tap(a,'#enter',2600); k.shot(a); print('IN',a.locator('#words').inner_text().replace('\n',' / ')[:200]); a.wait_for_timeout(5200); k.shot(a); print('IN2',a.locator('#words').inner_text().replace('\n',' / ')[:260])
    print(k.er); k.sheet(O+f'chain-{eng}{"-es" if pre else ""}.jpg',560,7); k.b.close()
