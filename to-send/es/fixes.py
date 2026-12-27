"""what the second readers changed: English, before, after. python3 es/fixes.py esfix1 [esfix2...]"""
import re,sys,glob
R={}
for f in sorted(glob.glob('/tmp/src-wt/to-send/es/read/r*.txt')):
    g=None
    for l in open(f,encoding='utf-8'):
        l=l.rstrip('\n')
        if l.startswith('## '): g=l[3:]; continue
        m=re.match(r'(\d+)\|(.*)$',l)
        if m:
            # English and Spanish may themselves hold a |; the halves have the same number of them
            p=m[2].split('|'); h=len(p)//2; R[g,m[1]]=('|'.join(p[:h]),'|'.join(p[h:]))
out=[];bad=[]
for n in sys.argv[1:]:
    for l in open(f'/home/claude/work/{n}/edits.txt',encoding='utf-8'):
        l=l.rstrip('\n'); m=re.match(r'(\w+)\|(\d+)\|(.*)$',l)
        if not m: 
            if l.strip() and not l.startswith('@@'): bad.append(l[:80])
            continue
        k=(m[1],m[2])
        if k not in R: bad.append('unknown '+l[:80]); continue
        out.append((k,R[k][0],R[k][1],m[3]))
if __name__=='__main__':
    print(len(out),'changes',bad[:10])
    for k,e,a,b in out:
        A=re.split(r'([|⏎])',a); B=re.split(r'([|⏎])',b); E=re.split(r'([|⏎])',e)
        if len(A)!=len(B): print('!! parts',k,len(E)//2+1,len(A)//2+1,len(B)//2+1); 
        if len(A)>3 and len(A)==len(B): 
            for x,y,z in zip(A,B,E+['']*99):
                if x!=y: print(f'{k[0]} {k[1]} · {z[:90]} · {x[:150]} → {y[:150]}')
        else: print(f'{k[0]} {k[1]} · {e[:110]} · {a[:170]} → {b[:170]}')
