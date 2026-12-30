import { elements, portraitURL } from './practice.mjs';

export const colors = {earth:'#bde697', water:'#9edcff', fire:'#ff9971', air:'#dac5ff'};

// Use the edge-connected background of each flat-colour print as a mask.
// Keep internal details of the same colour, including reflections and glasses.
function silhouette(ctx, n) {
  const pixels = ctx.getImageData(0, 0, n, n);
  const p = pixels.data;
  const [r,g,b] = p;
  const stack = new Uint32Array(n*n);
  let next = 0;
  function visit(i) {
    const k = i*4;
    if (p[k+3] === 0) return;
    const delta = Math.abs(p[k]-r) + Math.abs(p[k+1]-g) + Math.abs(p[k+2]-b);
    if (delta > 82) return;
    p[k+3] = 0;
    stack[next++] = i;
  }
  visit(0);
  while (next) {
    const i = stack[--next];
    if (i % n) visit(i-1);
    if (i % n < n-1) visit(i+1);
    if (i >= n) visit(i-n);
    if (i < n*(n-1)) visit(i+n);
  }
  ctx.putImageData(pixels,0,0);
}

export async function portrait(id) {
  const image = new Image();
  image.src = portraitURL(id);
  await image.decode();
  const stamp = document.createElement('canvas');
  const n = stamp.width = stamp.height = image.naturalWidth;
  const ctx = stamp.getContext('2d');
  ctx.drawImage(image,0,0);
  silhouette(ctx,n);
  return stamp;
}

export function paintFrog(ctx, stamp, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  // A curved waterline hides the bottom edge of the original square.
  ctx.beginPath();
  ctx.moveTo(-.5,-1);ctx.lineTo(.5,-1);ctx.lineTo(.5,-.08);
  ctx.quadraticCurveTo(0,.072,-.5,-.08);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(stamp,-.5,-1,1,1);
  ctx.restore();
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(size,size);
  ctx.lineWidth=.005;
  ctx.lineCap='round';
  ctx.strokeStyle='#a0e0db';
  ctx.beginPath();
  ctx.moveTo(-.39,-.048);ctx.quadraticCurveTo(-.01,.037,.38,-.046);
  ctx.moveTo(-.45,-.064);ctx.lineTo(-.34,-.059);
  ctx.moveTo(.36,-.038);ctx.lineTo(.5,-.04);ctx.stroke();
  ctx.restore();
}

export function lily(element) {
  return `<svg class="bloom" viewBox="0 0 94 58" aria-hidden="true">
    <path d="M44 37C-4 26-16 56 45 55S105 31 60 34L52 40Z" fill="#88ac69"/>
    <path d="M9 46 46 43 36 54M52 44 76 51M50 42 85 41" stroke="#406a55"/>
    <g fill="${colors[element]}">
      <path d="M47 42Q18 40 21 11Q46 16 47 42M47 42Q77 40 73 11Q49 16 47 42"/>
      <path d="M47 43Q25 28 47 1Q69 28 47 43"/>
      <path d="M47 43Q19 46 9 24Q35 21 47 43M47 43Q75 46 85 24Q59 21 47 43"/>
      <path d="M47 45Q27 44 26 23Q42 25 47 45M47 45Q67 44 68 23Q52 25 47 45"/>
      <path fill="#fff6cf" d="M47 45Q34 35 47 20Q60 35 47 45"/>
    </g></svg>`;
}

export async function postcard(scene, lake, stamp) {
  await Promise.all([lake.decode(),document.fonts.ready]);
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1500;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f9edce';
  ctx.fillRect(0,0,1200,1500);
  ctx.drawImage(lake, lake.naturalWidth-lake.naturalHeight,0,lake.naturalHeight,lake.naturalHeight,42,42,1116,1116);
  ctx.fillStyle = '#062f4380';
  for (let i=0; i<3; i++) {
    ctx.beginPath();
    ctx.ellipse(600,881,291+70*i,37+16*i,0,0,Math.PI*2);
    if (i===0) ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#fff4cdb5';
    ctx.stroke();
  }
  paintFrog(ctx,stamp,600,902,625);
  const gradient=ctx.createLinearGradient(0,970,0,1158);
  gradient.addColorStop(0,'#02233800'); gradient.addColorStop(1,'#022338ce');
  ctx.fillStyle=gradient;
  ctx.fillRect(42,970,1116,188);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fff6dc';
  ctx.font = '600 30px Figtree, sans-serif';
  ctx.fillText('Froggos #'+scene.frog+'   ·   Art by lucas',600,1121);
  ctx.fillStyle = '#112f3b';
  ctx.font = '52px Caprasimo, Georgia, serif';
  const words=elements[scene.element].prayer.split(' ');
  let best=1;
  let diff=Infinity;
  for (let i=1; i<words.length; i++) {
    const delta=Math.abs(ctx.measureText(words.slice(0,i).join(' ')).width-ctx.measureText(words.slice(i).join(' ')).width);
    if (delta<diff) {best=i; diff=delta;}
  }
  ctx.fillText(words.slice(0,best).join(' '),600,1257,1090);
  ctx.fillText(words.slice(best).join(' '),600,1320,1090);
  ctx.font = '600 30px Figtree, sans-serif';
  ctx.fillText('STILL POND     ✦     pointcast.xyz/align/froggos/',600,1424);
  canvas.className='postcard';
  canvas.setAttribute('role','img');
  canvas.setAttribute('aria-label','Froggos #'+scene.frog+' by lucas. '+elements[scene.element].prayer);
  return canvas;
}
