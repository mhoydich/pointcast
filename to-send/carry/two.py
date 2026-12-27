"""python3 two.py N out1 out2 … -- id1 id2 : takes N texts from pictures and writes them to the files named"""
import sys; from read import *
D='/tmp/claude-tool-results/56de35d4-3a95-5003-bab5-fbde623cbe3e/mcp-remote-devices-blob-'
a=sys.argv[1:]; i=a.index('--'); outs=a[:i]; ids=a[i+1:]
t=text(3,[D+x+'.jpg' for x in ids]).split('\x01')
for o,x in zip(outs,t): open(o,'w',encoding='utf-8').write(x); print(o,len(x.encode('utf-16-le'))//2,S(x))
