import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
with sync_playwright() as p:
    k=Kit(p,'chrome',390,844,1)
    for base in ('https://pointcast.xyz','http://127.0.0.1:8799'):
        pass
    for i in (7,): g=k.new(f'/caption/#{i}',wait=1500); k.shot(g); g.close()
    import subprocess; subprocess.run('rm -rf /tmp/wr/site/public/caption; cp -r /home/claude/pointcast/public/caption /tmp/wr/site/public/',shell=True); n=len(k.er)
    for i in range(1,13): g=k.new(f'/caption/#{i}',wait=900); k.shot(g); g.close()
    print('before',n,'after',len(k.er)-n,k.er[n:][:2]); k.sheet('/home/claude/work/caption/seven.jpg',520,13); k.b.close()
