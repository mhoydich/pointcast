import * as c from './lib/core.js'; import { save } from './render.mjs';
const W=8,cw=250,ch=310; let o='';
c.WHERE.forEach((w,i)=>{const x=(i%W)*cw,y=Math.floor(i/W)*ch; o+=`<rect x="${x}" y="${y}" width="${cw-4}" height="${ch-30}" fill="${c.SUITS[i%4]}"/><g transform="translate(${x+3} ${y}) scale(.5)">${c.place(i)}</g><rect x="${x}" y="${y+280}" width="${cw-4}" height="8" fill="#13204d"/>`+c.text(i+' '+w,x+2,y+303,15,{weight:500});});
await save('places.png',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W*cw} ${4*ch}"><rect width="100%" height="100%" fill="#fff"/>${o}</svg>`,2000);
