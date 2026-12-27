import json,sys
from PIL import Image, ImageDraw, ImageFont
d=json.load(open('deck.json')); C=d['COLORS']; P=d['PARTS']
def noun(id):
    g=Image.new('RGBA',(32,32))
    for i in d['CAST'][id]:
        b=bytes.fromhex(P[i][2:]); top,right,left=b[1],b[2],b[4]; x,y=left,top
        for k in range(5,len(b),2):
            n,c=b[k],b[k+1]
            for _ in range(n):
                if c and 0<=x<32 and 0<=y<32: h=C[c]; g.putpixel((x,y),tuple(int(h[q:q+2],16) for q in (0,2,4))+(255,))
                x+=1
                if x>=right: x=left; y+=1
    return g
if __name__=='__main__':
    ids=list(d['DECK']); cols=11; S=5; cw,ch=170,214; W=Image.new('RGB',(cols*cw,((len(ids)+cols-1)//cols)*ch),'#1b2438'); dr=ImageDraw.Draw(W); f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',11)
    for i,id in enumerate(ids):
        c=d['DECK'][id]; x,y=(i%cols)*cw+5,(i//cols)*ch+5; dr.rounded_rectangle([x,y,x+cw-10,y+ch-10],7,fill=c['paper']); q=noun(id).resize((32*S,32*S),0); W.paste(q,(x,y+ch-10-32*S),q)
        L=sum(int(c['paper'][k:k+2],16)*w for k,w in ((1,.3),(3,.59),(5,.11))); ink='#fff8e8' if L<120 else '#2a2036'; dr.text((x+8,y+6),id,fill=ink,font=f); dr.text((x+8,y+20),c['words'].split('|')[0][:24],fill=ink,font=f)
    W.save('cast.png'); print(W.size)
