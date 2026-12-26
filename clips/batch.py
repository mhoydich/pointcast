"""Works through queue.txt: picture, then sound, one card after another. Run it twice at once; each card is claimed by whoever gets there first, and a finished one is skipped."""
import os,subprocess,sys,time
os.chdir('/home/claude/work/clips'); os.makedirs('claims',exist_ok=True)
for id in open(os.environ.get('QUEUE','queue.txt')).read().split():
    if os.path.exists(f'{id}.mp4'): continue
    try: os.mkdir(f'claims/{id}')
    except FileExistsError: continue
    t=time.time()
    for what in (['clip.py','make',id],['sound.py',id]):
        for go in (1,2):
            r=subprocess.run([sys.executable,'-u',*what],capture_output=True,text=True)
            if r.returncode==0: break
            time.sleep(5)
        if r.returncode: print(id,what[0],'FAILED',r.stderr[-300:],flush=True); os.rmdir(f'claims/{id}'); break
    else: print(id,round(time.time()-t),'s',r.stdout.strip()[-130:],flush=True)
