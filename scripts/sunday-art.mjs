// Original three-ink illustrations. Texture is geometry, never extra colors or opacity.
export const palettes = {
  window: ['#eee6cf', '#234e70', '#ba513d'], seam: ['#eee6cf', '#254e3f', '#ba513d'],
  cup: ['#eee6cf', '#243b61', '#b07a28'], clock: ['#eee6cf', '#254e3f', '#bc4934']
};
// Quantize authored geometry: native trig may differ in its last bits across CPUs/Node versions.
const n = value => Number(value.toFixed(3));
const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
export function artwork(kind) {
  const [paper, ink, accent] = palettes[kind];
  const defs = `<defs><pattern id="${kind}-stripe" width="30" height="32" patternUnits="userSpaceOnUse"><rect width="30" height="32" fill="${paper}"/><path d="M3 0L1 32H14L16 0Z" fill="${ink}"/></pattern><pattern id="${kind}-tile" width="72" height="72" patternUnits="userSpaceOnUse"><rect width="72" height="72" fill="${paper}"/><path d="M0 0H36V36H0ZM36 36H72V72H36Z" fill="${accent}"/></pattern><pattern id="${kind}-grain" width="43" height="37" patternUnits="userSpaceOnUse"><path d="M4 8l2 1m21 9h2m-13 12l1 2m22-30h1" stroke="${paper}" stroke-width=".9"/></pattern></defs>`;
  let scene = '';
  if (kind === 'window') scene = `
    <rect width="700" height="560" fill="${ink}"/>
    <path d="M53 475L59 63L644 56L650 477Z" fill="${paper}"/>
    <path d="M118 446L122 112Q349-41 580 112L584 447Z" fill="${ink}"/>
    <path d="M124 352Q189 285 267 323T439 303T579 337V448H124Z" fill="${accent}"/>
    <path d="M124 392Q233 362 333 394T581 382V449H124Z" fill="${paper}"/>
    <path d="M141 383L144 332L200 332L205 388M151 332L174 314L197 332M457 389V350H518V391M447 350L485 319L526 350" fill="${paper}" stroke="${ink}" stroke-width="5"/>
    <path d="M168 370v-17h13v17m293 4v-16h12v16" fill="${ink}"/>
    <path d="M347 75L350 452M123 254H581" stroke="${paper}" stroke-width="12"/>
    <path d="M53 64L144 65Q125 205 111 341L146 454L51 468ZM555 65L646 59L650 468L549 452L591 332Q572 196 555 65Z" fill="url(#window-stripe)" stroke="${paper}" stroke-width="5"/>
    <path d="M63 477H642L659 495H44Z" fill="${accent}"/>
    ${seq(22, i => { const x=157+(i*83)%384, y=112+(i*67)%233; return `<path d="M${x} ${y}q-12 19-3 22q11 5 7-6Z" fill="${i%4===0?accent:paper}"/>`; })}
    <ellipse cx="527" cy="498" rx="59" ry="11" fill="${paper}"/>
    <path d="M492 458Q524 448 555 457L548 491Q527 503 504 491Z" fill="${paper}" stroke="${ink}" stroke-width="4"/>
    <path d="M553 464q31-8 21 14q-5 11-23 5M517 445q-13-14 2-28m18 25q13-14-1-26" fill="none" stroke="${paper}" stroke-width="4"/>
    <path d="M85 519H290M350 519H447" stroke="${paper}" stroke-width="2"/>
    <circle data-play-mark="" cx="350" cy="200" r="19" fill="none" stroke="${accent}" stroke-width="4" visibility="hidden"/>
  `;
  if (kind === 'seam') scene = `
    <rect width="700" height="560" fill="${paper}"/>
    <path d="M37 25L663 32L651 527L47 533Z" fill="${accent}"/>
    <path d="M69 50L630 49L635 495L62 504Z" fill="${ink}"/>
    ${seq(18,i=>`<path d="M${77+i*31} 54q-9 200 2 442h${i%3===0?17:10}q-9-231-1-442Z" fill="${paper}"/>`)}
    ${seq(8,i=>`<path d="M65 ${87+i*53}q262 ${i%2?16:-14} 565 0v8Q365 ${108+i*53} 65 ${95+i*53}Z" fill="${accent}"/>`)}
    ${seq(9,i=>`<path data-thread="${i}" d="M${90+(i+1)*52} 74q-7 177 1 390" fill="none" stroke="${paper}" stroke-width="4"/>`)}
    ${seq(9,i=>{const x=117+(i%3)*186,y=116+Math.floor(i/3)*132;return `<g transform="translate(${x} ${y})"><path d="M0 24Q15-13 42 4Q69-10 81 25Q75 53 40 47Q12 59 0 24" fill="${paper}"/><path d="M18 27Q38 3 61 27Q37 49 18 27M40 9V44" fill="none" stroke="${accent}" stroke-width="6"/></g>`;})}
    ${seq(36,i=>`<path d="M${48+i*17} 527l${i%2?3:-3} 22M${45+i*17} 30l2-20" stroke="${ink}" stroke-width="2"/>`)}
    <path d="M42 269Q201 219 345 286T661 271" fill="none" stroke="${paper}" stroke-width="9"/>
    <path d="M43 269Q201 219 345 286T661 271" fill="none" stroke="${accent}" stroke-width="3" stroke-dasharray="9 8"/>
    <circle data-play-mark="" cx="350" cy="280" r="17" fill="${accent}" stroke="${paper}" stroke-width="4" visibility="hidden"/>
  `;
  if (kind === 'cup') scene = `
    <rect width="700" height="560" fill="${paper}"/>
    <rect x="26" y="24" width="648" height="509" fill="${ink}"/>
    <path d="M27 335Q311 298 674 344V533H27Z" fill="url(#cup-stripe)"/>
    <path d="M64 50H189V281H64ZM512 50H637V281H512Z" fill="${paper}"/>
    <path d="M74 62H179V269H74ZM522 62H627V269H522Z" fill="${accent}"/>
    <path d="M82 211L172 117M82 244L172 151M532 204L617 113M532 240L617 151" stroke="${paper}" stroke-width="6"/>
    <ellipse cx="349" cy="395" rx="197" ry="87" fill="${paper}" stroke="${ink}" stroke-width="5"/>
    <ellipse cx="349" cy="395" rx="170" ry="66" fill="none" stroke="${accent}" stroke-width="4"/>
    ${seq(18,i=>{const a=i*Math.PI*2/18;return `<path d="M${n(350+184*Math.cos(a))} ${n(396+77*Math.sin(a))}l${n(-9*Math.cos(a))} ${n(-7*Math.sin(a))}" stroke="${ink}" stroke-width="5"/>`;})}
    <path d="M458 277Q547 253 543 326Q539 379 465 365L466 341Q517 347 517 316Q516 289 464 303Z" fill="${paper}" stroke="${ink}" stroke-width="6"/>
    <path d="M227 271Q346 243 471 271L449 390Q352 443 249 390Z" fill="${paper}" stroke="${ink}" stroke-width="6"/>
    <ellipse cx="349" cy="273" rx="121" ry="31" fill="${accent}" stroke="${paper}" stroke-width="8"/>
    <path d="M269 345Q305 316 343 346Q385 312 427 345M270 371Q306 342 343 372Q386 339 423 368M344 310V397" fill="none" stroke="${ink}" stroke-width="7"/>
    <g data-steam="" fill="none" stroke="${paper}" stroke-width="6" stroke-linecap="round"><path d="M288 234Q260 202 292 180T291 118"/><path d="M350 230Q384 190 349 162T352 86"/><path d="M410 232Q443 202 411 174T412 124"/></g>
    <path d="M79 449l59-10l44 45l-60 11Z" fill="${accent}" stroke="${ink}" stroke-width="3"/>
    <path d="M518 441l58-14l24 72l-61 12Z" fill="${paper}" stroke="${ink}" stroke-width="4"/>
    <path d="M535 447l29-7m-24 23l28-7m-23 22l28-7" stroke="${ink}" stroke-width="3"/>
  `;
  if (kind === 'clock') scene = `
    <rect width="700" height="560" fill="${paper}"/>
    <path d="M28 26H670V533H28Z" fill="${accent}"/>
    <path d="M45 46H654V516H45Z" fill="${ink}"/>
    ${seq(10,i=>`<path d="M${66+i*62} 49v463" stroke="${paper}" stroke-width="2"/>`)}
    <path d="M123 461L160 433L169 474H115ZM534 436L575 462L583 478H526Z" fill="${paper}"/>
    <circle cx="350" cy="272" r="209" fill="${paper}" stroke="${accent}" stroke-width="10"/>
    <circle cx="350" cy="272" r="181" fill="none" stroke="${ink}" stroke-width="3"/>
    <circle cx="350" cy="272" r="134" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="2 12"/>
    ${seq(60,i=>{const a=(i*6-90)*Math.PI/180,r=i%5===0?164:173;return `<path d="M${n(350+r*Math.cos(a))} ${n(272+r*Math.sin(a))}L${n(350+179*Math.cos(a))} ${n(272+179*Math.sin(a))}" stroke="${ink}" stroke-width="${i%5===0?5:2}"/>`;})}
    ${seq(12,i=>{const a=(i*30-90)*Math.PI/180;return `<g data-clock-step="${i}"><circle cx="${n(350+145*Math.cos(a))}" cy="${n(272+145*Math.sin(a))}" r="${i%3===0?10:6}" fill="${i%3===0?accent:ink}"/></g>`;})}
    <path d="M270 311Q291 285 306 305Q321 274 338 303Q360 284 378 306Q400 275 425 312M275 325H425" fill="none" stroke="${ink}" stroke-width="3"/>
    <path d="M322 192L350 163L379 192L350 213Z" fill="${accent}"/>
    <g data-hand="" transform="rotate(0 350 272)"><path d="M342 296L345 125L350 104L357 125L358 296Z" fill="${ink}"/><path d="M347 258L348 132L351 125L353 258Z" fill="${paper}"/></g>
    <circle cx="350" cy="272" r="17" fill="${accent}" stroke="${paper}" stroke-width="5"/>
    <path d="M70 78h32v32H70ZM599 78h32v32H599ZM70 450h32v32H70ZM599 450h32v32H599Z" fill="${accent}"/>
  `;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 560" aria-hidden="true" focusable="false">${defs}${scene}<rect width="700" height="560" fill="url(#${kind}-grain)" pointer-events="none"/></svg>`;
}
