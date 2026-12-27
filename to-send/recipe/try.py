import sys; sys.path.insert(0,'/home/claude/work/house'); from tools import *
eng=sys.argv[1]; w=int(sys.argv[2]); h=int(sys.argv[3]); film='film' in sys.argv
st=lambda g:([b.inner_text() for b in g.locator('header button,main button,main output,#tin span').all() if b.is_visible()],g.locator('h1').inner_text() if g.locator('main').is_visible() else '')
EN="""Grandma's Lentil Soup
Serves 6
Prep time: 10 minutes
Ingredients:
• 2 cups brown lentils
• 1 large onion, chopped
• 3 carrots, sliced
• 1/2 tsp cumin
• 2 eggs, to put on top
• salt and pepper
Directions:
1. Rinse the lentils.
2. Put everything in a big pot. Bring to a boil.
3. Simmer for 45 minutes until soft.
4. Season and serve."""
ES="""Tortilla de patatas
Para 4
Ingredientes
6 huevos
500 g de patatas
1 cebolla
una pizca de sal
Preparación
Corta las patatas. Fríe a fuego lento 20 minutos. Bate los huevos y mezcla. Cuaja la tortilla por los dos lados."""
ONE="banana bread: 3 ripe bananas, 1/3 cup melted butter, 3/4 cup sugar, 1 egg, 1 tsp baking soda, 1 1/2 cups flour. Mash the bananas. Stir in the butter, sugar and egg. Add the soda and flour. Bake at 350F for 1 hour."
with sync_playwright() as p:
    k=Kit(p,eng,w,h); g=k.new('/recipe/',film=True,wait=800); k.shot(g); print('wide',g.evaluate('document.documentElement.scrollWidth'),st(g))
    for i in range(4):
        g.locator('#tin').tap(); g.wait_for_timeout(450)
        if i==1: k.shot(g)
    g.wait_for_timeout(300); k.shot(g); print('card:',st(g),[x.inner_text() for x in g.locator('section label').all()]); g.locator('section label').nth(1).tap(); [g.locator('#less').tap() for _ in range(2)]; print('for 2:',[x.inner_text() for x in g.locator('section label').all()],g.locator('section input').nth(1).is_checked()); k.shot(g); g.locator('#turn').tap(); g.wait_for_timeout(500); k.shot(g); print('back:',[x.inner_text()[:40] for x in g.locator('ol li').all()],'|',g.locator('aside').inner_text())
    g.locator('#cook').tap(); g.wait_for_timeout(300); k.shot(g); print('cook:',repr(g.locator('#next').inner_text()),g.locator('#timer').is_visible()); g.locator('#next').tap(); g.locator('#next').tap(); g.wait_for_timeout(100); print('  ',repr(g.locator('#next').inner_text()[:60])); g.locator('#done').tap(); g.wait_for_timeout(200)
    g.locator('#make').tap(); g.wait_for_timeout(400)
    for t in (EN,ES,ONE):
        g.locator('[aria-label="paste recipe"]').fill(t); g.locator('#sort').tap(); g.wait_for_timeout(120); F=g.locator('#desk form'); v=F.evaluate("f=>[...f.elements].filter(e=>e.tagName!='BUTTON').map(e=>e.value)"); print('SORTED',repr(v[2]),'for',v[6],'\n   ',v[3].split('\n'),'\n   ',v[4].split('\n'))
        if t==EN: k.shot(g)
    g.locator('[aria-label="paste recipe"]').fill(EN); g.locator('#sort').tap(); g.locator('[aria-label="from the kitchen of"]').fill('juniper'); g.locator('[aria-label="a note in the margin"]').fill('the eggs were your grandfather’s idea.'); s=g.locator('#desk select'); s.nth(1).select_option('coffee'); s.nth(2).select_option('rose')
    if film: k.film(g,'#film',f'/home/claude/work/recipe/v-{eng}.mp4','#status')
    g.locator('form button').filter(has_text='send it').tap(); g.wait_for_timeout(300); l=k.copied(g); print(g.locator('#status').inner_text(),len(l)); g.close()
    q=k.new(l+'.',wait=800); k.shot(q); [ (q.locator('#tin').tap(),q.wait_for_timeout(300)) for _ in range(4)]; q.wait_for_timeout(400); [q.locator('#less').tap() for _ in range(3)]; q.locator('section label').first.tap(); k.shot(q); print('they open it:',st(q),[x.inner_text() for x in q.locator('section label').all()]); q.reload(); q.wait_for_timeout(700); [ (q.locator('#tin').tap(),q.wait_for_timeout(300)) for _ in range(4)]; print('kept:',q.locator('section input').first.is_checked()); q.locator('#cook').tap(); [q.locator('#next').tap() for _ in range(4)]; q.wait_for_timeout(200); k.shot(q); print('step:',repr(q.locator('#next').inner_text()),q.locator('#timer').inner_text() if q.locator('#timer').is_visible() else '-')
    if q.locator('#timer').is_visible(): q.locator('#timer').tap(); q.wait_for_timeout(1300); k.shot(q); print('timer:',q.locator('#timer').inner_text())
    if eng=='chrome':
        q.locator('#done').tap(); q.pdf(path='/tmp/recipe.pdf',prefer_css_page_size=True,print_background=True); print(subprocess.run(['pdfinfo','/tmp/recipe.pdf'],capture_output=True,text=True).stdout.split('Pages:')[1][:80].replace('\n',' ')); subprocess.run(['pdftoppm','-r','110','-png','/tmp/recipe.pdf','/tmp/recipe'])
    q.close(); q=k.new('/recipe/',wait=300); u=q.evaluate("()=>location.origin+'/recipe/you/#'+GIFT.write(['شوربة','كوب عدس\\n2 جزر','اغسل العدس.\\nانتظر 2 seconds.','أمل',2,'لا تستعجل',3,2])"); q.close(); q=k.new(u,wait=700); [ (q.locator('#tin').tap(),q.wait_for_timeout(300)) for _ in range(4)]; k.shot(q); q.locator('#cook').tap(); q.locator('#next').tap(); q.wait_for_timeout(150); q.locator('#timer').tap(); q.wait_for_timeout(2700); print('rings:',q.locator('#timer').inner_text()); q.close()
    for name,u in (('cut short',l[:-9]),('nothing','/recipe/you/')): q=k.new(u,wait=700); print(name,q.locator('#bad').inner_text()); q.close()
    print('errors',k.er); k.sheet(f'/home/claude/work/recipe/try-{eng}-{w}.jpg',600,9); k.b.close()
