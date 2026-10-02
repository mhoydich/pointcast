function initAtlas(){
 const root=document.querySelector<HTMLElement>('[data-atlas-directory]'); if(!root||root.dataset.ready)return; root.dataset.ready='1';
 const form=root.querySelector<HTMLFormElement>('form')!; const cards=[...root.querySelectorAll<HTMLElement>('[data-atlas-result]')]; const count=root.querySelector<HTMLElement>('[data-atlas-count]')!; const empty=root.querySelector<HTMLElement>('[data-atlas-empty]')!;
 const names=['q','decade','geography','tag']; const params=new URLSearchParams(location.search);
 for(const name of names){const el=form.elements.namedItem(name) as HTMLInputElement|HTMLSelectElement; const v=params.get(name); if(v && (el instanceof HTMLInputElement||[...el.options].some(o=>o.value===v)))el.value=v;}
 const update=()=>{const values=Object.fromEntries(names.map(name=>[name,(form.elements.namedItem(name) as HTMLInputElement).value.trim()])); const terms=values.q.toLowerCase().split(/\s+/).filter(Boolean); let visible=0;
 for(const card of cards){const ok=terms.every(t=>(card.dataset.search||'').includes(t))&&(!values.decade||card.dataset.decade===values.decade)&&(!values.geography||card.dataset.geography===values.geography)&&(!values.tag||JSON.parse(card.dataset.tags||'[]').includes(values.tag));card.hidden=!ok;if(ok)visible++;}
 count.textContent=`${visible} of ${cards.length} decade records`;empty.hidden=visible>0;
 const next=new URLSearchParams();for(const name of names)if(values[name])next.set(name,values[name]);history.replaceState(null,'',location.pathname+(next.size?'?'+next:'')+location.hash);};
 form.addEventListener('submit',e=>e.preventDefault());form.addEventListener('input',update);form.addEventListener('change',update);form.addEventListener('reset',()=>setTimeout(update,0));update();
}
initAtlas();document.addEventListener('astro:page-load',initAtlas);
