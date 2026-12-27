import sys; sys.path.insert(0,'/home/claude/work/house'); from house import build3
build3('decorations','a note in the decorations box','For the day the tree comes down. You write a note to whoever takes the decorations out next time, usually yourself, with up to five things not to forget, and it goes in under the tissue paper. A thumb pulls the tape across, the box goes up the ladder, the bulb goes off. Until the day it opens, the link shows the attic: the box on its shelf and a spider keeping watch, with a different report every month and a web that gets one ring wider every week. A calendar file made on the phone brings the link back when it’s time. On the day, the tape comes off and there are a glass bird, a star, a bauble with the year on it, and the note. The names and the note are in the link and nowhere else. The ticks stay on the phone that made them',
 'An open cardboard box marked christmas in an attic. A green glass bird is coming up out of the tissue paper beside a gold star and a red bauble with 2026 on it, and a small spider with spectacles is keeping watch from the corner of the box.',
 {'':('a note in the decorations box', 'you’ll forget you wrote it. the spider won’t.'),'you/':('there’s a box in the attic', 'it has a note in it. the spider knows when it opens.')},
 mine=[("ticks stay in this browser on this phone.","check marks stay in this browser on this phone."),("ticks last only while this page is open.","check marks last only while this page is open."),("the star’s in the hall cupboard. nobody knows why","the star’s in the hall closet. nobody knows why"),("#self{font-size:1rem}","#self{font-size:1rem}\n#say,#self,#status p{text-wrap:balance}\narticle #make{margin-top:18px}"),("addEventListener('popstate',revisit)","""window.DECORATIONS={seconds:12,draw:(ctx,t)=>{
 let a=['2026-12-27','2027-12-01','me, next year','sam','christmas',1,'','']
 if(ctx.canvas.width<=ctx.canvas.height)return t<2.5?draw(ctx,a,'in',t,0,true):t<4.8?draw(ctx,a,'tape',t,(t-2.5)/2.3,true):draw(ctx,a,'seal',t-4.8,1,true)
 // the picture on the link: the three of them coming up out of the tissue, and the spider on the corner of the box
 c=ctx;at(0,0,c.canvas.width/400);c.lineJoin=c.lineCap='round'
 at(-20,-6,1.1);attic(11,1,0);end()
 at(-3,52);watch(11,13,0,true);end()
 at(214,284,1.12);carton(a,1,1,.4,-1,1,1,false);end()
 at(-3,52);c.beginPath();c.ellipse(80,85,30,26,0,0,T);c.clip();watch(11,0,0,true);end()
 at(0,0,.5);b(c.createPattern(grain,'repeat'),0,0,800,420);end();end()
}}
addEventListener('popstate',revisit)""")])
