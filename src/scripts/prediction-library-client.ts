import { evidenceState, resolutionEV } from '../../packages/prediction-data-core/src/index.mjs';
import { brier } from '../lib/prediction-study.mjs';

const root=document.querySelector<HTMLElement>('[data-prediction-library]');
if(root){
  const jurisdiction=root.querySelector<HTMLSelectElement>('#library-jurisdiction')!;
  const evidence=root.querySelector<HTMLSelectElement>('#library-evidence')!;
  const rules=[...root.querySelectorAll<HTMLElement>('.library-rule')];
  const filter=()=>{
    let shown=0;
    for(const rule of rules){const match=(jurisdiction.value==='all'||rule.dataset.jurisdictions!.split(' ').includes(jurisdiction.value))&&(evidence.value==='all'||rule.dataset.evidence===evidence.value);rule.hidden=!match;if(match)shown++;}
    root.querySelector('#library-filter-status')!.textContent=`${shown} of ${rules.length} dated records shown.`;
  };
  jurisdiction.disabled=false;evidence.disabled=false;
  jurisdiction.addEventListener('change',filter);evidence.addEventListener('change',filter);
  for(const badge of root.querySelectorAll<HTMLElement>('.rule-age')){
    try{
      const status=evidenceState({checkedAt:badge.dataset.checked,staleAfterHours:Number(badge.dataset.threshold)},new Date()).status;
      badge.textContent=badge.dataset.failed==='true'&&status==='snapshot'?'stale':status;
    }catch{badge.textContent='unavailable';}
  }
  for(const lab of root.querySelectorAll<HTMLElement>('[data-library-lab]')){
    const button=lab.querySelector<HTMLButtonElement>('button')!;
    const output=lab.querySelector<HTMLOutputElement>('output')!;
    const number=(name:string)=>{const input=lab.querySelector<HTMLInputElement>(`[name="${name}"]`)!;const raw=input.value.trim();if(!raw)throw new Error('Complete every synthetic input.');const n=Number(raw);if(!Number.isFinite(n))throw new Error('Use finite numbers.');if((input.min!==''&&n<Number(input.min))||(input.max!==''&&n>Number(input.max)))throw new Error('Use values within the displayed synthetic limits.');return n;};
    button.disabled=false;
    button.addEventListener('click',()=>{
      try{
        if(lab.dataset.libraryLab==='resolution'){
          const r=resolutionEV({probabilityLow:number('low')/100,probabilityHigh:number('high')/100,ask:number('ask'),slippage:number('slippage'),fee:number('fee'),quantity:number('quantity'),voidProbability:number('void')/100,refund:number('refund')});
          const money=(v:number)=>(v<0?'−':'')+'$'+Math.abs(v).toFixed(2);
          output.textContent=`Synthetic expected net range ${money(r.totalLow)} to ${money(r.totalHigh)}; total assumed cost ${money(r.unitCost*number('quantity'))}. If YES ${money(r.netIfYes)}; if NO ${money(r.netIfNo)}; if void ${money(r.netIfVoid)}. These are model branches, not returns or a trade recommendation.`;
        }else{
          const raw=lab.querySelector<HTMLTextAreaElement>('textarea')!.value;
          if(raw.length>4000)throw new Error('Use at most 4,000 characters of fictional pairs.');
          const text=raw.trim();
          if(!text)throw new Error('Enter fictional completed pairs.');
          const rows=text.split(/\r?\n/);if(rows.length>100)throw new Error('Use at most 100 fictional pairs.');
          const parsed=rows.map(row=>{const parts=row.split(',').map(v=>v.trim());if(parts.length!==2||parts.some(v=>v===''))throw new Error('Use probability,outcome on each line.');return parts.map(Number);});
          const score=brier(parsed.map(p=>p[0]),parsed.map(p=>p[1]));
          output.textContent=`Synthetic Brier ${score.toFixed(4)} over ${parsed.length} fictional outcomes. A small score sample does not establish calibration or future skill.`;
        }
      }catch(error){output.textContent=error instanceof Error?error.message:'Check the synthetic inputs.';}
    });
  }
}
