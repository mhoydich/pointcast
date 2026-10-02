export const STORAGE_KEY = 'pointcast:local-object-factory:v1';
export function cleanBrief(value, ids) {
  const valid = new Set(ids);
  return { objects: Array.isArray(value?.objects) ? [...new Set(value.objects.filter(id => typeof id === 'string' && valid.has(id)))] : [], question: typeof value?.question === 'string' ? value.question.slice(0,600) : '' };
}
export function makeBrief(state, objects) {
  return ['LOCAL OBJECT FACTORY / MY DISCUSSION BRIEF', 'El Segundo / 2027+ / Independent design exploration', '', ...objects.filter(o=>state.objects.includes(o.id)).map(o=>`${o.name} — ${o.status}
${o.question}`), '', 'My small problem:', state.question || '(To explore)', '', 'Personal preference only. No submission, order, factory reservation or product commitment. No working hardware prototypes exist.', 'https://pointcast.xyz/local-object-factory/'].join('\n');
}
export function initFactory(root, objects) {
  if (!root || root.dataset.ready) return;
  root.dataset.ready = 'true';
  const win = root.ownerDocument.defaultView;
  const ids = objects.map(o=>o.id);
  let state = cleanBrief({},ids);
  const storage = root.querySelector('[data-storage]');
  const unavailable = () => { storage.textContent = 'Browser storage is unavailable. Your brief works for this visit; download a copy to keep it.'; };
  try { state = cleanBrief(JSON.parse(win.localStorage.getItem(STORAGE_KEY)||'{}'),ids); } catch { unavailable(); }
  const question = root.querySelector('#brief-question');
  const render = () => {
    root.querySelectorAll('[data-choose]').forEach(button=>{
      const object = objects.find(o=>o.id===button.dataset.choose);
      const chosen = state.objects.includes(object.id);
      button.setAttribute('aria-pressed',String(chosen));
      button.textContent = `${chosen ? 'Remove' : 'Keep'} ${object.name}${chosen ? ' from' : ' in'} my brief ${chosen ? '−' : '+'}`;
    });
    root.querySelector('[data-brief-count]').textContent = state.objects.length ? `${state.objects.length} ${state.objects.length===1?'object':'objects'} in your local brief.` : 'No objects chosen yet.';
    const list = root.querySelector('[data-brief-list]'); list.replaceChildren();
    const chosen = objects.filter(o=>state.objects.includes(o.id));
    for (const text of chosen.length ? chosen.map(o=>`${o.name} / ${o.status}`) : ['Choose an object from the family above.']) {
      const li=root.ownerDocument.createElement('li'); li.textContent=text; list.append(li);
    }
    question.value=state.question;
  };
  const save = () => { try { win.localStorage.setItem(STORAGE_KEY,JSON.stringify(state)); } catch { unavailable(); } };
  root.querySelectorAll('[data-choose]').forEach(button=>button.addEventListener('click',()=>{
    const id=button.dataset.choose;
    state.objects=state.objects.includes(id)?state.objects.filter(item=>item!==id):[...state.objects,id]; save(); render();
  }));
  question.addEventListener('input',()=>{ state.question=question.value.slice(0,600); save(); });
  root.querySelector('[data-clear]').addEventListener('click',()=>{
    state=cleanBrief({},ids); try { win.localStorage.removeItem(STORAGE_KEY); storage.textContent='Local brief cleared. Nothing was sent.'; } catch { unavailable(); } render();
  });
  root.querySelector('[data-export]').addEventListener('click',()=>{
    const url=win.URL.createObjectURL(new win.Blob([makeBrief(state,objects)],{type:'text/plain;charset=utf-8'}));
    const link=root.ownerDocument.createElement('a'); link.href=url; link.download='local-object-factory-my-brief.txt'; root.append(link); link.click(); link.remove(); win.setTimeout(()=>win.URL.revokeObjectURL(url),1000);
    storage.textContent='Brief download requested. This is a personal discussion draft; nothing was submitted.';
  });
  const controller = new win.AbortController();
  root.ownerDocument.addEventListener('astro:before-swap',()=>controller.abort(),{once:true});
  win.addEventListener('storage',event=>{
    if (event.key!==STORAGE_KEY && event.key!==null) return;
    try { state=cleanBrief(JSON.parse(event.newValue||'{}'),ids); render(); } catch { state=cleanBrief({},ids); render(); }
  },{signal:controller.signal});
  render();
}
