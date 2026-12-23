import glob,cairocffi as cairo,functools
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
D='/home/claude/seasons/fonts/'
@functools.lru_cache(None)
def index(fam):
    m={}
    for p in sorted(glob.glob(f'{D}{fam}/package/files/*400-normal.woff2')):
        f=TTFont(p,lazy=True)
        for c in f.getBestCmap(): m.setdefault(c,p)
    return m
@functools.lru_cache(None)
def font(p): f=TTFont(p);return f,f.getGlyphSet(),f.getBestCmap(),f['head'].unitsPerEm
class Pen(BasePen):
    def __init__(s,gs,cx): super().__init__(gs);s.c=cx
    def _moveTo(s,p): s.c.move_to(*p)
    def _lineTo(s,p): s.c.line_to(*p)
    def _curveToOne(s,a,b,c): s.c.curve_to(*a,*b,*c)
    def _closePath(s): s.c.close_path()
def has(fam,t): return [c for c in t if ord(c) not in index(fam)]
def glyph(cx,fam,ch,x,y,size,center=True):
    """draw ch with its em box centred on x,y"""
    from fontTools.pens.boundsPen import BoundsPen
    f,gs,cm,u=font(index(fam)[ord(ch)]);g=gs[cm[ord(ch)]];b=BoundsPen(gs);g.draw(b);bx=b.bounds;s=size/u
    ox,oy=((bx[0]+bx[2])/2,(bx[1]+bx[3])/2) if center else (0,0)
    cx.save();cx.translate(x,y);cx.scale(s,-s);cx.translate(-ox,-oy);cx.new_path();g.draw(Pen(gs,cx));cx.restore();cx.fill()
    return (bx[2]-bx[0])*s,(bx[3]-bx[1])*s
