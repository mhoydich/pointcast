import sys
from PIL import Image, ImageDraw
# name:(cx,cy,half) in the whole picture, 1122x1402
H={'walrus':(310,893,60),'snail':(1030,1110,45),'stork':(350,1015,60),'bear':(735,840,50),'heron':(435,875,55),'badger':(795,940,60),'swan':(775,963,40),'crane':(160,800,60),'raccoon':(850,830,50),'cat':(715,1085,55),'mouse':(170,1105,50),'tortoise-one':(390,1130,45)}
Z=300; S=Image.new('RGB',(4*Z,3*Z)); d=ImageDraw.Draw(S)
for i,(n,(x,y,h)) in enumerate(H.items()):
    im=Image.open(n+'.png').crop((x-h,y-h,x+h,y+h)).resize((Z,Z),Image.LANCZOS); ox,oy=(i%4)*Z,(i//4)*Z; S.paste(im,(ox,oy))
    s=Z/(2*h)
    for k in range(-h//10*10,h+1,10):
        gx=(x//10*10+k); 
        if x-h<gx<x+h: X=ox+(gx-(x-h))*s; d.line((X,oy,X,oy+5),fill='#0ff'); d.text((X+1,oy+4),str(gx),fill='#0ff') if gx%20==0 else None
        gy=(y//10*10+k)
        if y-h<gy<y+h: Y=oy+(gy-(y-h))*s; d.line((ox,Y,ox+5,Y),fill='#ff0'); d.text((ox+6,Y-5),str(gy),fill='#ff0') if gy%20==0 else None
    d.text((ox+Z-70,oy+Z-14),n,fill='#f0f')
S.save('/tmp/eyes.jpg',quality=92)
