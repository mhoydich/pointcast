import numpy as np,cairocffi as cairo,math
import glyph
from glyph import glyph as G
def surf(W,H): s=cairo.ImageSurface(cairo.FORMAT_A8,W,H);c=cairo.Context(s);return s,c
def save(s,W,H,p): s.flush();a=np.frombuffer(s.get_data(),np.uint8).reshape(H,s.get_stride())[:,:W];a.tofile(p)
def run(c,fam,t,x,y,size,rot=0,track=0):
    """a line of handwriting, baseline at x,y; returns its length"""
    c.save();c.translate(x,y);c.rotate(rot);X=0
    for ch in t:
        f,gs,cm,u=glyph.font(glyph.index(fam)[ord(ch)]);g=gs[cm[ord(ch)]];k=size/u;c.save();c.translate(X,0);c.scale(k,-k);c.new_path();g.draw(glyph.Pen(gs,c));c.restore();c.fill();X+=g.width*k+track
    c.restore();return X
def column(c,fam,t,x,y,size,pitch):
    for ch in t: G(c,fam,ch,x,y,size);y+=pitch
def stamp(c,cx,cy,k,seed=3):
    """a slightly hand-cut square"""
    r=np.random.default_rng(seed);pts=[]
    for a,b in((-1,-1),(1,-1),(1,1),(-1,1)):
        for t in(0,.36,.7): pts.append((a+(-a*0 if 0 else 0),b,t))
    side=[((-1,-1),(1,-1)),((1,-1),(1,1)),((1,1),(-1,1)),((-1,1),(-1,-1))];P=[]
    for (a,b),(d,e) in side:
        for t in(0,.33,.68): P.append((a+(d-a)*t+r.uniform(-.035,.035),b+(e-b)*t+r.uniform(-.035,.035)))
    c.move_to(cx+P[0][0]*k,cy+P[0][1]*k)
    for a,b in P[1:]: c.line_to(cx+a*k,cy+b*k)
    c.close_path();c.set_line_join(cairo.LINE_JOIN_ROUND);c.fill_preserve();c.set_line_width(k*.11);c.stroke()
def make(name,W,H,Z):
    s,c=surf(W,H);c.scale(Z,Z);c.set_source_rgba(0,0,0,1);e,d=surf(W,H);d.scale(Z,Z);d.set_source_rgba(0,0,0,1)
    if name=='boro':
        X,Y=4395,5190
        for i,ch in enumerate('つぎはぎ'): G(c,'yuji-mai',ch,X,Y+i*186,186)
        column(c,'yuji-boku','令和四年二月二十日',X-196,Y-70,48,54);column(c,'yuji-boku','縫いはじめ',X-270,Y-70,48,54);column(c,'yuji-boku','いまも途中',X-270,Y-70+54*5.6,48,54)
        k=58;cx,cy=X-233,Y+598;stamp(d,cx,cy,k);d.set_operator(cairo.OPERATOR_CLEAR);q=k*1.78/8
        for r,row in enumerate(['........','..#..#..','..#..#..','..#..#..','.##..##.','.#....#.','##....##','........']):
            for x,v in enumerate(row):
                if v=='#': d.rectangle(cx-4*q+x*q-.4,cy-4*q+r*q-.4,q+.8,q+.8);d.fill()
    if name=='dew':
        X,Y=250,5490;run(c,'la-belle-aurore','Sereno',X,Y,320);run(c,'la-belle-aurore','Tecida desde',X+14,Y+126,80);run(c,'la-belle-aurore','1º de março de 2021.',X+14,Y+224,80);run(c,'la-belle-aurore','Ainda inteira.',X+14,Y+322,80)
        k=60;cx,cy=X+590,Y+306;stamp(d,cx,cy,k,8);d.set_operator(cairo.OPERATOR_CLEAR);w=run(d,'caveat-brush','H=N',-9999,-9999,66);run(d,'caveat-brush','H=N',cx-w/2,cy+22,66)
    if name=='meadow':
        X,Y=300,520;run(c,'homemade-apple','Herbes folles',X,Y,235);run(c,'homemade-apple','Poussent ici depuis le 3 novembre 2021.',X+16,Y+276,60);run(c,'homemade-apple','Sans jardinier depuis août 2026.',X+16,Y+382,60)
        k=62;cx,cy=X+1310,Y+362;stamp(d,cx,cy,k,12);d.set_operator(cairo.OPERATOR_CLEAR);d.set_line_cap(cairo.LINE_CAP_ROUND);d.set_line_width(9.5)
        for q in(-14,14): d.move_to(cx+q+7,cy-36);d.line_to(cx+q-7,cy+36);d.stroke();d.move_to(cx-36,cy+q*.95);d.line_to(cx+36,cy+q*.95-3);d.stroke()
    save(s,W,H,'ink.u8');save(e,W,H,'seal.u8')
