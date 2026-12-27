"""python3 halves.py OUT.png TOPID BOTTOMID : a painting out of its two photographed halves"""
import sys; from PIL import Image
D='/tmp/claude-tool-results/56de35d4-3a95-5003-bab5-fbde623cbe3e/mcp-remote-devices-blob-'
a=[Image.open(D+i+'.jpg').convert('RGB') for i in sys.argv[2:]]
w=a[0].size[0]; h=sum(i.size[1] for i in a); o=Image.new('RGB',(w,h)); y=0
for i in a: o.paste(i,(0,y)); y+=i.size[1]
o.save(sys.argv[1]); print(sys.argv[1],o.size)
