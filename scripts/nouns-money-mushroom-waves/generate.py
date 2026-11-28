import math, random, sys, json, os
from PIL import Image, ImageDraw, ImageFilter

# CC0 Nouns trait data (nouns-monorepo packages/nouns-assets image-data.json)
ND = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "public", "images", "nouns-money", "source-100", "sources", "official-image-data.json")))
PAL = ND["palette"]
PARTS = {k: {x["filename"]: x["data"] for x in v} for k, v in ND["images"].items()}

def _rgb(h): return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def noun_img(head, body, acc, glasses):
    im = Image.new("RGBA", (32, 32), (0, 0, 0, 0)); px = im.load()
    for kind, name in (("bodies", body), ("accessories", acc), ("heads", head), ("glasses", glasses)):
        data = PARTS[kind][name][2:]
        top, right, bottom, left = (int(data[i:i+2], 16) for i in (2, 4, 6, 8))
        x, y = left, top
        rects = data[10:]
        for j in range(0, len(rects), 4):
            ln, ci = int(rects[j:j+2], 16), int(rects[j+2:j+4], 16)
            while ln > 0:
                l = min(ln, right - x)
                if ci:
                    c = _rgb(PAL[ci])
                    for xx in range(x, x + l): px[xx, y] = c + (255,)
                x += l
                if x == right: x, y = left, y + 1
                ln -= l
    return im

SEA_HEADS = ["head-wave", "head-crab", "head-goldfish", "head-jellyfish", "head-pufferfish", "head-shark", "head-squid", "head-whale-alive", "head-whale"]

def random_noun(r, head=None, acc=None, glasses=None):
    head = head or ("head-mushroom" if r.random() < 0.62 else r.choice(SEA_HEADS))
    body = r.choice(list(PARTS["bodies"]))
    acc = acc or ("accessory-wave" if r.random() < 0.3 else r.choice(list(PARTS["accessories"])))
    glasses = glasses or r.choice(list(PARTS["glasses"]))
    return noun_img(head, body, acc, glasses)

def paste_noun(img, im, x, y, size, tilt=0.0):
    """x,y = where the bottom-centre of the noun sits."""
    n = im.resize((size, size), Image.NEAREST)
    if abs(tilt) > 0.02:
        n = n.rotate(-math.degrees(tilt), resample=Image.NEAREST, expand=True)
    img.paste(n, (int(x - n.width/2), int(y - n.height)), n)


S = 4096  # draw size, downsampled to 2048
OUT = 2048

PALETTES = {
    1: dict(name="high tide", sky=[(244,233,208),(236,214,176)], sea=[(14,38,84),(24,70,130),(40,110,170),(90,160,200),(170,210,225)],
            foam=(250,246,235), ink=(12,18,40), caps=[(204,40,40),(232,96,46),(240,170,60),(160,30,50)], spot=(250,244,228), stem=(238,222,190), gill=(150,96,70), sun=(214,64,48)),
    2: dict(name="spore surf", sky=[(255,214,170),(250,150,120)], sea=[(52,20,86),(92,40,140),(150,70,180),(210,120,200),(250,190,220)],
            foam=(255,240,230), ink=(30,8,40), caps=[(255,120,40),(250,200,40),(60,200,170),(240,60,110)], spot=(255,250,235), stem=(250,230,205), gill=(120,60,90), sun=(255,236,120)),
    3: dict(name="low tide gold", sky=[(250,226,140),(232,180,70)], sea=[(8,60,62),(18,100,96),(40,150,130),(120,200,170),(210,235,200)],
            foam=(255,252,235), ink=(10,30,28), caps=[(176,70,30),(230,150,40),(120,40,30),(250,210,80)], spot=(255,248,225), stem=(240,226,190), gill=(110,70,40), sun=(255,250,220)),
    4: dict(name="night swell", sky=[(10,10,26),(30,16,60)], sea=[(4,6,20),(10,30,70),(20,70,120),(60,200,200),(170,255,220)],
            foam=(210,255,240), ink=(0,0,0), caps=[(255,60,170),(120,255,120),(255,230,60),(110,140,255)], spot=(255,255,255), stem=(220,230,255), gill=(80,40,120), sun=(240,240,210)),
}

def lerp(a,b,t): return tuple(int(a[i]+(b[i]-a[i])*t) for i in range(3))
def jit(c, r, a=18): return tuple(max(0,min(255,v+r.randint(-a,a))) for v in c)

def mushroom(d, r, x, y, s, P, tilt=0.0, noggles=False):
    ink = P["ink"]; lw = max(2, int(s*0.05))
    cap = jit(r.choice(P["caps"]), r)
    ca, sa = math.cos(tilt), math.sin(tilt)
    def T(px, py):  # local -> world, y up negative
        return (x + px*ca - py*sa, y + px*sa + py*ca)
    # stem
    sw, sh = s*0.22, s*0.75
    stem = [T(-sw, 0), T(-sw*0.8, -sh), T(sw*0.8, -sh), T(sw, 0), T(sw*1.3, sh*0.08), T(-sw*1.3, sh*0.08)]
    d.polygon(stem, fill=jit(P["stem"], r, 10), outline=ink, width=lw)
    # ring
    d.line([T(-sw*0.95,-sh*0.45), T(sw*0.95,-sh*0.45)], fill=ink, width=lw)
    # gills
    gy = -sh
    cw = s*(0.55 + r.random()*0.35)
    pts_g = [T(-cw*math.cos(a), gy - s*0.06*math.sin(a)) for a in [i/20*math.pi for i in range(21)]]
    d.polygon(pts_g + [T(cw, gy)], fill=P["gill"], outline=ink)
    for i in range(1, 14):
        gx = -cw + 2*cw*i/14
        d.line([T(gx, gy), T(gx*0.3, gy+s*0.02)], fill=ink, width=max(1,lw//2))
    # cap dome
    ch = s*(0.4 + r.random()*0.45)
    style = r.random()
    cap_pts = []
    for i in range(41):
        a = i/40*math.pi
        px = -cw*math.cos(a)
        py = gy - ch*(math.sin(a)**(0.6 if style<0.5 else 1.3))
        cap_pts.append(T(px, py))
    d.polygon(cap_pts, fill=cap, outline=ink, width=lw)
    # cap bands
    for k in range(1, 4):
        f = k/4
        band = [T(-cw*f*math.cos(i/30*math.pi)*1.0, gy - ch*f*0.9*(math.sin(i/30*math.pi))) for i in range(31)]
        d.line(band, fill=lerp(cap, P["ink"], 0.25), width=max(1,lw//2))
    # spots
    for _ in range(r.randint(3, 9)):
        a = r.random()*math.pi; rr = r.random()*0.8
        px = -cw*rr*math.cos(a); py = gy - ch*rr*math.sin(a)*0.95
        sr = s*(0.04+r.random()*0.08)
        cx, cy = T(px, py)
        d.ellipse([cx-sr, cy-sr*0.8, cx+sr, cy+sr*0.8], fill=P["spot"], outline=ink, width=max(1,lw//2))
    if noggles:
        # nouns glasses on the stem
        gw = sw*0.85; gh = gw*0.9; ny = -sh*0.72
        red = (230,40,40)
        for side in (-1, 1):
            cx, cy = T(side*gw*1.05, ny)
            d.rectangle([cx-gw, cy-gh, cx+gw, cy+gh], fill=red)
            d.rectangle([cx-gw*0.75, cy-gh*0.75, cx+gw*0.75, cy+gh*0.75], fill=(255,255,255))
            d.rectangle([cx, cy-gh*0.75, cx+gw*0.75, cy+gh*0.75], fill=(0,0,0))
        a, b = T(-gw*0.05, ny-gh*0.3), T(gw*0.05, ny-gh*0.3)
        d.line([T(-gw*0.1, ny-gh*0.4), T(gw*0.1, ny-gh*0.4)], fill=red, width=int(gh*0.5))
        d.line([T(-gw*2.05, ny-gh*0.4), T(-gw*2.6, ny-gh*0.4)], fill=red, width=int(gh*0.5))

def wave_y(x, base, amp, ph, freq):
    u = (x*freq + ph) % (2*math.pi)
    crest = -amp*(1 - 2*abs(math.sin(u/2))**0.55)   # sharp peaks, round troughs
    return base + crest + amp*0.18*math.sin(x*freq*2.3 + ph*1.7)

def curl(d, r, cx, cy, R, P, color):
    ink = P["ink"]
    # spiral curl of a breaking wave with claw foam
    pts = []
    turns = 2.2
    for i in range(160):
        t = i/159
        a = t*turns*2*math.pi
        rad = R*(1-t)
        pts.append((cx + rad*math.cos(a), cy + rad*math.sin(a)))
    for w, col in ((int(R*0.22), color), (int(R*0.1), P["foam"])):
        d.line(pts, fill=col, width=max(2,w), joint="curve")
    d.line(pts, fill=ink, width=max(2,int(R*0.025)))
    # foam claws
    for k in range(9):
        a = -math.pi*0.9 + k*0.22
        bx, by = cx + R*1.05*math.cos(a), cy + R*1.05*math.sin(a)
        L = R*(0.25+0.15*r.random())
        tip = (bx + L*math.cos(a+0.6), by + L*math.sin(a+0.6))
        d.polygon([(bx-R*0.05, by), tip, (bx+R*0.05, by+R*0.04)], fill=P["foam"], outline=ink)

def spore_dots(d, r, P, n, region):
    x0,y0,x1,y1 = region
    for _ in range(n):
        x = r.uniform(x0,x1); y = r.uniform(y0,y1); s = r.uniform(3, 14)
        d.ellipse([x-s,y-s,x+s,y+s], fill=r.choice([P["foam"], P["spot"]]+P["caps"]))

HERO = {1: ("body-bluegrey", "glasses-square-red"), 2: ("body-purple", "glasses-square-pink-purple-multi"),
        3: ("body-gold", "glasses-square-honey"), 4: ("body-teal", "glasses-square-frog-green")}

def render(idx, seed, title):
    P = PALETTES[idx]; r = random.Random(seed)
    img = Image.new("RGB", (S, S), P["sky"][0]); d = ImageDraw.Draw(img)
    # sky gradient bands (busy: striped)
    for y in range(0, int(S*0.42), 6):
        t = y/(S*0.42)
        c = lerp(P["sky"][0], P["sky"][1], t)
        if (y//36) % 2: c = lerp(c, P["sun"], 0.12)
        d.rectangle([0, y, S, y+6], fill=c)
    # sun / moon with rays
    sx, sy, sr = S*r.uniform(0.6, 0.85), S*r.uniform(0.1, 0.2), S*0.09
    for k in range(48):
        a = k/48*2*math.pi
        d.line([(sx+sr*1.1*math.cos(a), sy+sr*1.1*math.sin(a)), (sx+sr*1.6*math.cos(a+0.04), sy+sr*1.6*math.sin(a+0.04))], fill=P["sun"], width=10)
    for k in range(6):
        rr = sr*(1-k*0.14)
        d.ellipse([sx-rr, sy-rr, sx+rr, sy+rr], fill=lerp(P["sun"], P["sky"][0], k*0.12), outline=P["ink"], width=6)
    # sky mushrooms drifting (spore cloud)
    for _ in range(30):
        mushroom(d, r, r.uniform(0,S), r.uniform(S*0.05, S*0.36), r.uniform(40, 110), P, tilt=r.uniform(-0.8,0.8))
    spore_dots(d, r, P, 900, (0,0,S,S*0.4))
    # back mountain swell w/ giant mushrooms on horizon
    for _ in range(9):
        mushroom(d, r, r.uniform(0,S), S*0.40, r.uniform(150, 320), P, tilt=r.uniform(-0.1,0.1), noggles=False)
    # wave layers back to front
    layers = 14
    curls = []
    for L in range(layers):
        t = L/(layers-1)
        base = S*(0.38 + 0.62*t)
        amp = S*(0.02 + 0.07*t) * r.uniform(0.8,1.2)
        freq = (2*math.pi/S)*r.uniform(1.6, 3.2)/(0.6+0.6*t)
        ph = r.uniform(0, 6.28)
        col = lerp(P["sea"][min(4,int((1-t)*4))], P["sea"][max(0,min(4,int((1-t)*4)+1))], r.random()*0.5)
        col = P["sea"][ (L*3) % 5 ] if L % 3 == 0 else col
        poly = [(0, S)]
        top = []
        for x in range(0, S+16, 16):
            y = wave_y(x, base, amp, ph, freq); top.append((x, y)); poly.append((x, y))
        poly.append((S, S))
        d.polygon(poly, fill=col)
        # inner hatching lines parallel to crest (busy texture)
        for k in range(1, 9):
            off = k*(amp*0.18 + 10)
            line = [(x, y+off) for x, y in top]
            d.line(line, fill=lerp(col, P["foam"], 0.25 if k%2 else 0.1), width=max(2, int(8 - k*0.6)))
        # crest outline + foam
        d.line(top, fill=P["foam"], width=int(18+16*t))
        d.line(top, fill=P["ink"], width=6)
        # foam beads along crest
        for x, y in top[::3]:
            br = r.uniform(4, 10+12*t)
            d.ellipse([x-br, y-br-6, x+br, y+br-6], fill=P["foam"], outline=P["ink"], width=2)
        # mushrooms surfing this crest
        n = int(10 + 16*t)
        for _ in range(n):
            x = r.uniform(0, S)
            y = wave_y(x, base, amp, ph, freq)
            dy = (wave_y(x+5, base, amp, ph, freq) - y)/5
            s = r.uniform(40, 90) * (0.6 + 2.4*t)
            mushroom(d, r, x, y+ s*0.1, s, P, tilt=math.atan(dy)*0.8, noggles=False)
        # whole CC0 Nouns surfing this crest (the next swell covers their legs)
        for _ in range(int(2 + 4*t)):
            x = r.uniform(0.04, 0.96)*S
            y = wave_y(x, base, amp, ph, freq)
            dy = (wave_y(x+5, base, amp, ph, freq) - y)/5
            size = int(32*round(r.uniform(2.5, 4.5) + 10*t))
            paste_noun(img, random_noun(r), x, y + size*0.3, size, tilt=math.atan(dy)*0.6)
        # curls at peaks
        if L % 2 == 1:
            for _ in range(r.randint(1, 3)):
                x = r.uniform(0.05, 0.95)*S
                y = wave_y(x, base, amp, ph, freq)
                curls.append((x, y - amp*0.9, amp*r.uniform(0.9, 1.6), col))
    for cx, cy, R, col in curls:
        curl(d, r, cx, cy, R, P, col)
    # giant breaker: nested curls, mushrooms riding the lip
    side = r.choice([-1, 1]); bx = S*(0.5 + side*0.28); by = S*0.62; BR = S*0.2
    for k in range(7):
        R = BR*(1 - k*0.12)
        col = P["sea"][k % 5]
        curl(d, r, bx + side*k*S*0.006, by + k*S*0.004, R, P, col)
    for k in range(18):
        a = -math.pi*0.95 + k*0.11
        mushroom(d, r, bx + BR*1.12*math.cos(a), by + BR*1.12*math.sin(a), S*0.03, P, tilt=a+math.pi/2)
    # hero mushroom with noggles riding the big front wave
    # front tiny mushroom carpet
    for _ in range(160):
        mushroom(d, r, r.uniform(0,S), r.uniform(S*0.90, S*1.02), r.uniform(30, 80), P, tilt=r.uniform(-0.5,0.5))
    spore_dots(d, r, P, 1400, (0, S*0.42, S, S))
    hx, hy = S*(0.5 - side*0.22), S*0.93
    paste_noun(img, noun_img("head-mushroom", HERO[idx][0], "accessory-wave", HERO[idx][1]), hx, hy, 32*44)
    # frame: double border + tick pattern + title
    ink = P["ink"]; fw = 70
    d.rectangle([0,0,S,fw], fill=P["foam"]); d.rectangle([0,S-fw,S,S], fill=P["foam"])
    d.rectangle([0,0,fw,S], fill=P["foam"]); d.rectangle([S-fw,0,S,S], fill=P["foam"])
    for i in range(0, S, 48):
        c = P["caps"][(i//48) % len(P["caps"])]
        for (a,b,c2,e) in ((i,12,i+30,fw-12),(i,S-fw+12,i+30,S-12),(12,i,fw-12,i+30),(S-fw+12,i,S-12,i+30)):
            d.ellipse([a,b,c2,e], fill=c, outline=ink, width=3)
    d.rectangle([fw,fw,S-fw,S-fw], outline=ink, width=12)
    img = img.resize((OUT, OUT), Image.LANCZOS)
    return img

if __name__ == "__main__":
    out = sys.argv[1]
    titles = {1: "high tide", 2: "spore surf", 3: "low tide gold", 4: "night swell"}
    for i in (1,2,3,4):
        im = render(i, 1000+i*77, titles[i])
        im.save(f"{out}/mushroom-wave-{i:02d}.png", optimize=True)
        print("ok", i)
