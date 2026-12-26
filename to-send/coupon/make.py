import sys; sys.path.insert(0,'/home/claude/work/house'); from house import build
build('coupon','a little book of coupons','A little book of promises, printed like good coupons, that somebody tears out one at a time',
 'A cream-colored coupon with tulips in the corners and a small red plane, good for one airport ride, half torn along its perforation.',
 {'':('good for one airport ride','write a little book of promises for somebody. they tear one out when they need it.'),'you/':('somebody made you a book of coupons','each one is good for something. tear one out when you need it.'),'used/':('somebody is using a coupon','it’s torn out and stamped. a promise is a promise.')},
 mine=[("// A book of promises. Astra for pointcast.xyz/coupon/\n",""),("onresize=()=>{if(edit.hidden&&!document.hidden)resize()}","window.onresize=()=>{if(edit.hidden&&!document.hidden)resize()}"),("onhashchange=load\nload()","window.onhashchange=load\nload()"),
 (" }while(n>31)\n",""" }while(n>31)
 if(rows.length>1&&n>31)for(let w=612;w>200;w-=16){ // lines of about the same length, never one word alone
 let fit=['']
 for(let v of promise.split(' ')){let j=fit.length-1,s=(fit[j]+' '+v).trim();if(fit[j]&&c.measureText(s).width>w)fit.push(v);else fit[j]=s}
 if(fit.length>rows.length||fit.some(s=>c.measureText(s).width>w))break
 rows=fit
 }
""")])
