# Thread Count: the whole cloth, off the loom, as one 4800 x 6000 watercolor. Uses the page's own weaving and paint.
# usage: print.py [small]   small = a quick 1200x1500 proof
import asyncio,sys,json,re,base64
SMALL=len(sys.argv)>1;sys.argv=['x','none'];src=open('shots.py').read().split('async def main')[0];exec(src)
PAGE=open('page.html').read();s=PAGE
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
UW,UH,DPR=3000,3750,1.6                                   # paper in the page's own units; 1.6 pixels to a unit
CW,CH_=2218,2875                                          # the cloth on it
r("const goal = W < 500 ? 104 : 118, U = 1.62;","const goal = 74, U = window.UU || 0.36;")
r("if (k) y += 13;","if (k) y += 6;")
# a bare sheet: only the cloth, on nothing, with the warp showing in the gaps
r("put(A, 0, y0, w, y1, PAPER, 1, 2, TOP, 1, M - 2);","put(A, 0, y0, w, y1, [1, 1, 1], 1, 2, -1e9, 1, M);")
r("for (const x of [0, w - M + 3]) put(top, x, y0 - 4, x + M - 3, y1 + 4, WOOD, 1, 3, x ? 0.4 : 0.1, 0.9, 0);","")
r("if (y0 < TOP) { put(top, 0, 12","if (false) { put(top, 0, 12")
r("if ((F[i] & 1) && t ===","if (false && t ===")
r("window.cloth = {","window.cloth = { set(w, u) { W = w; M = 44; P = 5; TOP = 44; window.UU = u; weave(); for (const s of slices) s.now = false; return H; }, tile(y0, y1) { const c = document.createElement('canvas'); paint(c, y0, y1, 1.6); return c.toDataURL('image/png'); }, days: () => slices.filter((s) => s.day !== null).map((s) => [s.day, s.y]), loose() { const o = []; for (const s of slices) for (const b of blocks(s)) { const t = threads(b); for (const i of b.m) if (F[i] & 1) { const z = t.findLast((q) => q[4] === i); o.push([z[5] & 1 ? z[0] : z[1], z[2], dye(names[N[i]]), T[i]]); } } return o; }, ")
open('site/print.html','w').write(s.replace('<!--title-->',''))
async def go():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-proxy-server','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=await b.new_context(viewport={'width':1200,'height':800},timezone_id='America/Los_Angeles');pg=await c.new_page();pg.on('pageerror',lambda e:print('ERR',e))
        async def quiet(route): await route.fulfill(json={'ok':True,'logs':[]},headers={'access-control-allow-origin':'*'})
        await pg.route('**/api/loom**',quiet);await pg.route('**/raw.githubusercontent.com/**',data);await pg.goto(U+'print.html');await pg.wait_for_timeout(3500)
        lo,hi=0.1,1.0
        for _ in range(24):
            u=(lo+hi)/2;h=await pg.evaluate(f'cloth.set({CW},{u})')
            if h>CH_: hi=u
            else: lo=u
        print('U',u,'H',h,'slices',await pg.evaluate('cloth.info'))
        json.dump({'days':await pg.evaluate('cloth.days()'),'loose':await pg.evaluate('cloth.loose()'),'H':h,'W':CW,'u':u},open('sheet.json','w'))
        import numpy as np,cv2,time;t=time.time();rows=[];full=round((h+88)*1.6);step=300;y=0
        while y<h+88:
            z=min(h+88,y+step);d=await pg.evaluate(f'cloth.tile({y},{z})');rows.append(cv2.imdecode(np.frombuffer(base64.b64decode(d.split(',')[1]),np.uint8),1));y=z
        im=np.vstack(rows);cv2.imwrite('sheet.png',im);print('painted',im.shape,round(time.time()-t),'s')
        await b.close()
asyncio.run(go())
