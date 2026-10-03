export const fields = [
  {key:'participation',label:'How people participate'},
  {key:'exclusion',label:'Who is missing / who was excluded'},
  {key:'care',label:'Who decides, pays and cares'},
  {key:'lesson',label:'A question to carry home'},
];
export function filterCases(cases, kind) { return kind === 'all' ? cases : cases.filter(c => c.kind === kind); }
export function makeNote(values) {
  const keys=['observation','question','care'];
  const clean=Object.fromEntries(keys.map(k=>[k,String(values[k]||'').trim().slice(0,4000)]));
  if(!keys.some(k=>clean[k])) return null;
  return `ROOM FOR A PUBLIC — PRIVATE FIELD NOTE\nIndependent learning exercise; not a civic submission.\n\nOBSERVATION / SOURCE\n${clean.observation||'(not recorded)'}\n\nVOICE / ACCESS QUESTION\n${clean.question||'(not recorded)'}\n\nDECISION / FUNDING / CARE\n${clean.care||'(not recorded)'}\n\nContext: https://pointcast.xyz/public-spaces/ (local review draft, 3 October 2026)\n`;
}
export function initPublicSpaces(root, atlas) {
  if(!root || root.dataset.ready) return;
  root.dataset.ready='true';
  root.querySelectorAll('[data-enhancement]').forEach(el=>el.hidden=false);
  const cards=[...root.querySelectorAll('[data-case]')];
  const filters=[...root.querySelectorAll('[data-filter]')];
  const applyFilter=kind=>{
    filters.forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.filter===kind)));
    cards.forEach(el=>el.hidden=kind!=='all'&&el.dataset.kind!==kind);
    const count=filterCases(atlas.cases,kind).length;
    root.querySelector('[data-filter-status]').textContent=`${count} historical ${count===1?'case':'cases'} · ${kind==='all'?'all spaces':atlas.types.find(t=>t.id===kind)?.label}`;
  };
  filters.forEach(button=>button.addEventListener('click',()=>applyFilter(button.dataset.filter)));
  const revealCase=(hash,scroll=false)=>{const card=cards.find(c=>`#${c.id}`===hash);if(card?.hidden){applyFilter('all');if(scroll)card.scrollIntoView({block:'start',behavior:'auto'});}};
  root.addEventListener('click',event=>{const link=event.target.closest('a[href^="#case-"]');if(link)revealCase(link.getAttribute('href'));});
  window.addEventListener('hashchange',()=>revealCase(window.location.hash,true));
  const make=(tag, text, className)=>{const el=document.createElement(tag);if(text)el.textContent=text;if(className)el.className=className;return el;};
  const selections=[...root.querySelectorAll('[data-compare]')];
  function compare() {
    const selected=selections.map(select=>atlas.cases.find(c=>c.id===select.value)).filter(Boolean);
    const container=root.querySelector('[data-comparison]');
    container.replaceChildren(...selected.map(c=>{
      const article=make('article');
      article.append(make('p',`${c.place} / ${c.dateLabel}`,'ps-kicker'),make('h3',c.name));
      const dl=make('dl');fields.forEach(f=>{const div=make('div');div.append(make('dt',f.label),make('dd',c[f.key]));dl.append(div);});article.append(dl);
      const refs=make('p','Evidence: ','ps-evidence');c.sourceIds.forEach(id=>{const a=make('a',`[${id}] `);a.href=`#source-${id}`;refs.append(a);});article.append(refs);return article;
    }));
    root.querySelector('[data-compare-status]').textContent=`Comparing ${selected.map(c=>c.name).join(' and ')}.`;
  }
  selections.forEach(select=>select.addEventListener('change',compare));
  const form=root.querySelector('[data-fieldnote]');
  const status=root.querySelector('[data-note-status]');
  root.querySelector('[data-download]').addEventListener('click',()=>{
    const values=Object.fromEntries(new FormData(form));const note=makeNote(values);
    if(!note){status.textContent='Write at least one observation or question before downloading.';return;}
    const url=URL.createObjectURL(new Blob([note],{type:'text/plain;charset=utf-8'}));
    const a=make('a');a.href=url;a.download='room-for-a-public-field-note.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    status.textContent='Your text file was prepared for download. Notes remain in this tab; nothing was submitted.';
  });
  form.addEventListener('reset',()=>status.textContent='The note fields were cleared.');
}
