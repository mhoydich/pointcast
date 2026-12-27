"""the front door's listener, for every present: writes the same few lines into hi/gift.js and the Spanish copy"""
EN='''/* Somebody may write on one of these pages that they aren't safe, or that somebody they love isn't. The front door listens for that on the phone itself, and the first time anybody types a sentence here the same two
 * listeners come along: nothing typed is sent or kept. If they hear something, one quiet line comes up under the box with somebody to call, unless the page has one up already, and it stays when the box goes.
 * It opens beside the page, so what they were writing is still there. They'll still miss things. */
{
  let ears, box, line;
  const timers = new Map(), far = /[\\u0e00-\\u0e7f\\u3040-\\u30ff\\u3400-\\u9fff]/, seen = (e) => Boolean(e?.getClientRects().length);
  const bring = () => (ears ??= ['care', 'hear'].reduce((p, f) => p.then(() => new Promise((ok) => { const s = document.createElement('script'); s.src = `/hi/${f}.js`; s.onload = s.onerror = ok; document.head.append(s); })), Promise.resolve()));
  const sure = (s) => { if (window.CARE?.(s)) return true; const h = window.HEAR?.(s); return Boolean(h && !h.after && (s.split(/\\s+/).length > 3 || far.test(s) || /[\\uac00-\\ud7af]|scared|afraid|miedo/i.test(s))); };
  const put = () => {
    if (!box) return;
    if ([...document.querySelectorAll('a[href*="/awake/"]')].some((a) => a.parentNode !== line && seen(a)) || (seen(box) && !box.value.trim())) { line?.remove(); return; }
    if (!line) {
      const a = document.createElement('a'); line = document.createElement('p'); line.id = 'awakeLine'; line.setAttribute('role', 'status'); a.href = '%s'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = '%s';
      line.style.cssText = 'position:static;inset:auto;transform:none;float:none;grid-column:1/-1;flex:1 1 100%%;width:auto;height:auto;min-height:0;max-width:100%%;margin:4px 0 8px;padding:0;font:16px/1.35 Jost,system-ui;letter-spacing:0;text-transform:none;white-space:normal;background:none;border:0;box-shadow:none;opacity:1';
      a.style.cssText = 'position:static;inset:auto;transform:none;float:none;display:inline-block;width:auto;height:auto;min-width:0;max-width:100%%;margin:0;padding:10px 0;color:inherit;background:none;border:0;box-shadow:none;font:inherit;text-decoration:underline;text-underline-offset:3px'; line.append(a);
    }
    let by = box.closest('label') || box; const only = (e) => [...e.parentElement.children].every((x) => x === line || x.tagName === e.tagName); // a row of boxes belongs to the page, which may count them: the line goes under the row
    while (!/^(FORM|DIALOG|MAIN|BODY)$/.test(by.parentElement?.tagName || 'BODY') && only(by)) by = by.parentElement;
    const home = seen(box) ? by.parentElement : document.querySelector('dialog[open]') || document.querySelector('main') || document.body;
    if (seen(box) ? by.nextSibling === line : seen(line)) return;
    line.style.color = getComputedStyle(home).color; if (seen(box)) by.after(line); else home.append(line);
  };
  const hear = async (b) => {
    clearTimeout(timers.get(b)); const s = b.value.trim(); let yes = false;
    if (/\\s/.test(s) ? s.length > 7 : s.length > 5 && far.test(s)) { await bring(); try { yes = sure(s); } catch { /* the page goes on without them */ } }
    if (yes) { box = b; put(); } else if (box === b && seen(b)) { line?.remove(); box = null; }
  };
  const ours = (b) => b.matches?.('textarea,input[type=text],input:not([type])') && !b.readOnly && !document.querySelector('meta[http-equiv="Content-Security-Policy"]'); // the kettle lets nothing in, and listens for itself
  document.addEventListener?.('input', (e) => { const b = e.target; if (ours(b)) { clearTimeout(timers.get(b)); timers.set(b, setTimeout(hear, 700, b)); } }, true);
  document.addEventListener?.('focusout', (e) => { if (ours(e.target) && timers.has(e.target)) hear(e.target); }, true);
  const aside = (e) => { if (box) { if (e.type === 'submit' || e.target.closest?.('button')) line?.remove(); setTimeout(put, 500); } }; // out of the way while the page does what it was asked
  document.addEventListener?.('click', aside, true); document.addEventListener?.('submit', aside, true);
}

'''
for path,href,text in (('/home/claude/pointcast/public/hi/gift.js','/awake/','not safe, or having a hard time? there’s someone awake, at any hour.'),('/home/claude/work/es/shared/gift.js','/es/awake/','¿no estás a salvo o la estás pasando mal? hay alguien despierto, a cualquier hora.')):
    s=open(path).read(); a="/* Links. What somebody wrote"; assert s.count(a)==1
    i=s.find("/* Somebody may write on one of these pages")
    if i>=0: s=s[:i]+s[s.index(a):]
    s=s.replace(a,EN%(href,text)+a); open(path,'w').write(s)
import shutil,subprocess
shutil.copy('/home/claude/work/es/shared/gift.js','/home/claude/pointcast/public/es/gift.js')
for p in ('hi/gift.js','es/gift.js'): subprocess.run(['node','--check','/home/claude/pointcast/public/'+p],check=True); shutil.copy('/home/claude/pointcast/public/'+p,'/tmp/wr/site/public/'+p)
print('in both')
