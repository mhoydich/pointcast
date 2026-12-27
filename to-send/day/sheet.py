import json,re
from PIL import Image,ImageDraw,ImageFont
t=open('/home/claude/officenoun/public/billion/data.js').read(); d=json.loads(t[t.index('{'):t.rindex('}')+1])
P=d['palette']; IM=d['images']
def paint(im,h,ox=0,oy=0,s=1):
    b=[int(h[i:i+2],16) for i in range(0,len(h),2)]; top,right,bot,left=b[1],b[2],b[3],b[4]; x,y=left,top
    px=ImageDraw.Draw(im)
    for i in range(5,len(b)-1,2):
        n,c=b[i],b[i+1]
        for _ in range(n):
            if c: px.rectangle([ox+x*s,oy+y*s,ox+x*s+s-1,oy+y*s+s-1],fill='#'+P[c])
            x+=1
            if x>=right: x=left;y+=1
if __name__=='__main__':
    print(IM['heads'][0][1][:40], len(IM['heads'][0][1]))
    f=ImageFont.truetype('jost-500.ttf',13); C=17; S=3; W=32*S+6; H=26*S+20
    n=len(IM['heads']); R=(n+C-1)//C
    im=Image.new('RGB',(C*W,R*H),'#8fb4ff'); dr=ImageDraw.Draw(im)
    g=[x for x in IM['glasses'] if x[0]=='square black'][0][1]
    for i,(name,h) in enumerate(IM['heads']):
        x,y=(i%C)*W,(i//C)*H
        paint(im,h,x+3,y-3*S,S); paint(im,g,x+3,y-3*S,S)
        dr.text((x+3,y+H-17),f'{i} {name[:14]}',font=f,fill='#13204d')
    im.save('heads.png'); print(im.size)
