# Outlines for the letters the sheets use (Jost, SIL Open Font License), plus kerning, so text draws the same everywhere without loading a font.
import json, uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
CH="abcdefghijklmnopqrstuvwxyz0123456789 .,:'\"’“”-/+&?!()"
out={}
for w in (500,700):
    f=TTFont(f'jost-{w}.ttf'); cm=f.getBestCmap(); gs=f.getGlyphSet(); up=f['head'].unitsPerEm
    face=hb.Face(open(f'jost-{w}.ttf','rb').read()); font=hb.Font(face); font.scale=(1000,1000)
    def adv(s):
        b=hb.Buffer(); b.add_str(s); b.guess_segment_properties(); hb.shape(font,b,{'liga':False,'calt':False}); return sum(p.x_advance for p in b.glyph_positions)
    g={}; miss=[]
    for c in CH:
        if ord(c) not in cm: miss.append(c); continue
        k=1000/up; pen=SVGPathPen(gs,ntos=lambda v:str(round(v*k)))
        gs[cm[ord(c)]].draw(pen); g[c]=[adv(c),pen.getCommands()]
    kern={}
    ks=[c for c in g if c not in '()/+&']
    for a in ks:
        for b_ in ks:
            d=adv(a+b_)-g[a][0]-g[b_][0]
            if abs(d)>=6: kern[a+b_]=d
    out[w]={'g':g,'k':kern}; print(w,'upem',up,'glyphs',len(g),'missing',miss,'kern pairs',len(kern))
json.dump(out,open('glyphs.json','w'),ensure_ascii=False,separators=(',',':'))
import os; print(os.path.getsize('glyphs.json'),'bytes')
