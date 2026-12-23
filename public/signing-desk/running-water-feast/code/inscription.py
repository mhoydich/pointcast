import json,numpy as np,cairocffi as cairo
from glyph import glyph
def surf(W,H): s=cairo.ImageSurface(cairo.FORMAT_A8,W,H);c=cairo.Context(s);return s,c
def save(s,W,H,p): a=np.frombuffer(s.get_data(),np.uint8).reshape(H,s.get_stride())[:,:W];a.tofile(p)
def make(W,H,Z):
    s,c=surf(W,H);c.scale(Z,Z);c.set_source_rgba(0,0,0,1)
    X,Y=830,4985
    for ch,dy,sz in(('流',0,300),('水',282,300),('席',568,305)): glyph(c,'zhi-mang-xing',ch,X,Y+dy,sz)
    y=Y-92
    for ch in '辛丑年六月初三': glyph(c,'yuji-boku',ch,X-232,y,62);y+=74
    y=Y-92
    for ch in '開席至今未散': glyph(c,'yuji-boku',ch,X-322,y,62);y+=74
    save(s,W,H,'ink.u8')
    s,c=surf(W,H);c.scale(Z,Z);c.set_source_rgba(0,0,0,1);cx,cy,k=X-277,Y+584,75
    pts=[(-1,-.96),(-.3,-1.01),(.35,-.97),(.98,-1),(1.01,-.2),(.97,.4),(1,.97),(.2,1.0),(-.5,.96),(-.99,1.0),(-.96,.2),(-1.01,-.4)]
    c.move_to(cx+pts[0][0]*k,cy+pts[0][1]*k)
    for a,b in pts[1:]: c.line_to(cx+a*k,cy+b*k)
    c.close_path();c.set_line_join(cairo.LINE_JOIN_ROUND);c.fill_preserve();c.set_line_width(9);c.stroke();c.set_operator(cairo.OPERATOR_CLEAR)
    glyph(c,'yuji-mai','入',cx+1,cy-35,70);glyph(c,'yuji-mai','席',cx+1,cy+34,70);save(s,W,H,'seal.u8')
    L=json.load(open('layout.json'));s,c=surf(W,H);c.scale(Z,Z);c.set_source_rgba(0,0,0,1);R=L['R']
    for t in L['tables']:
        g=str(t['no']);w=10.5;x0=t['x']-(len(g)-1)*w/2
        for i,ch in enumerate(g): glyph(c,'yuji-mai',ch,x0+i*w,t['y']+R*.315,19)
    save(s,W,H,'gou.u8')
