"""python3 unpack.py NAME js-part ... -- small-file : the five files of a page, out of what was carried"""
import sys
i=sys.argv.index('--'); n=sys.argv[1]; R=lambda f:open(f,encoding='utf-8').read(); W=f'/home/claude/work/{n}/'
import os; os.makedirs(W,exist_ok=True); a='\n@@@@FILE@@@@\n'.join(R(x) for x in sys.argv[i+1:]).split('\n@@@@FILE@@@@\n'); j=''.join(R(x) for x in sys.argv[2:i]); assert len(a)==4,len(a)
for f,t in (('body.html',a[0]),(n+'.css',a[1]),(n+'.js',j),('es.txt',a[2]),('small.txt',a[3])): open(W+f,'w',encoding='utf-8').write(t); print(f,len(t),repr(t[:60]))
