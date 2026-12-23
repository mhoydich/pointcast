"""the strip of four pictures, the link card and the lettering for pointcast.xyz/four-seasons"""
import cv2,numpy as np,os
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
import glyph
OUT='/home/claude/pc-type-in/public/four-seasons/'
full=[cv2.imread(p) for p in('spring.png','../aka/full.png','autumn.png','winter.png')];print([f.shape for f in full])
strip=np.hstack([cv2.resize(f,(560,700),interpolation=cv2.INTER_AREA) for f in full]);cv2.imwrite(OUT+'four.jpg',strip,[cv2.IMWRITE_JPEG_QUALITY,82,cv2.IMWRITE_JPEG_PROGRESSIVE,1]);print('four.jpg',os.path.getsize(OUT+'four.jpg'))
# card: four tall slices edge to edge, like a folding screen. x says which part of each picture shows
H,W=630,300;card=[]
for f,(x0,y0,w) in zip(full,((2350,900,2420),(1180,300,2300),(1330,560,2300),(560,1160,2300))):
    h=round(w*H/W);y0=min(y0,6000-h);x0=min(x0,4800-w);card.append(cv2.resize(f[y0:y0+h,x0:x0+w],(W,H),interpolation=cv2.INTER_AREA))
cv2.imwrite(OUT+'card.jpg',np.hstack(card),[cv2.IMWRITE_JPEG_QUALITY,86,cv2.IMWRITE_JPEG_PROGRESSIVE,1]);print('card.jpg',os.path.getsize(OUT+'card.jpg'))
def lettering(fam,text,size):
    X=0;d=[];B=[1e9,1e9,-1e9,-1e9]
    for ch in text:
        f,gs,cm,u=glyph.font(glyph.index(fam)[ord(ch)]);g=gs[cm[ord(ch)]];k=size/u;p=SVGPathPen(gs,ntos=lambda v:('%.1f'%v).rstrip('0').rstrip('.'));g.draw(TransformPen(p,(k,0,0,-k,X,0)));d.append(p.getCommands())
        b=BoundsPen(gs);g.draw(TransformPen(b,(k,0,0,-k,X,0)))
        if b.bounds: B=[min(B[0],b.bounds[0]),min(B[1],b.bounds[1]),max(B[2],b.bounds[2]),max(B[3],b.bounds[3])]
        X+=g.width*k
    return ''.join(d),B
for fam in('la-belle-aurore','homemade-apple'):
    d,b=lettering(fam,'Four Seasons',100);x,y,X,Y=b;open(f'title-{fam}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x-3:.0f} {y-3:.0f} {X-x+6:.0f} {Y-y+6:.0f}"><path d="{d}"/></svg>');print(fam,len(d),'chars',[round(v) for v in b])
