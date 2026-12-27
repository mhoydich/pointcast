"""join.py NAME TOPID BOTTOMID : two halves of a painting -> NAME.png (kept whole) and NAME.jpg"""
import sys,glob
from PIL import Image
D='/tmp/claude-tool-results/56de35d4-3a95-5003-bab5-fbde623cbe3e/mcp-remote-devices-blob-'
n,a,b=sys.argv[1:4]; A,B=[Image.open(D+x+'.jpg').convert('RGB') for x in (a,b)]; assert A.size==B.size==(1122,701),(A.size,B.size)
S=Image.new('RGB',(1122,1402)); S.paste(A,(0,0)); S.paste(B,(0,701)); S.save(n+'.png'); S.save(n+'.jpg',quality=93,subsampling=0); print(n,S.size)
