"""python3 carry/take.py NAME PICTURE [PICTURE..] : read a page out of the squares and save it as NAME/body.html, NAME/NAME.css, NAME/NAME.js. With one text in it: NAME/edits.txt"""
import sys,os; sys.path.insert(0,'/home/claude/work/carry'); from read import *
D='/tmp/claude-tool-results/56de35d4-3a95-5003-bab5-fbde623cbe3e/mcp-remote-devices-blob-'; W='/home/claude/work/'; n=sys.argv[1]
a=text(3,[D+x+('' if x.endswith('.jpg') else '.jpg') for x in sys.argv[2:]]).split('\x01'); print(' '.join(f'{len(x.encode("utf-16-le"))//2}:{S(x)}' for x in a)); os.makedirs(W+n,exist_ok=True)
for f,x in zip(('body.html',n+'.css',n+'.js') if len(a)==3 else ('edits.txt',),a): open(W+n+'/'+f,'w',encoding='utf-8').write(x+'\n')
