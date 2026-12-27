"""how loud each page's own sound is, and where. python3 house/peaks.py extra truths ..."""
import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844)
    for n in sys.argv[1:]:
        g=k.new(f'/{n}/',wait=500)
        r=g.evaluate("""n=>{const b=window[n.toUpperCase()].sound(24000),d=b.getChannelData(0);let m=0,at=0,over=0,s=0;const w=[];for(let i=0;i<d.length;i++){const v=Math.abs(d[i]);if(v>m){m=v;at=i}if(v>.98)over++;s+=v*v;if(i%6000==0)w.push(0);w[w.length-1]=Math.max(w[w.length-1],v)}return {peak:m,at:at/24000,over,rms:Math.sqrt(s/d.length),w:w.map(x=>+x.toFixed(2))}}""",n)
        print(n,'peak %.2f at %.2fs, %d samples over, rms %.3f'%(r['peak'],r['at'],r['over'],r['rms']),r['w']); g.close()
    k.b.close()
