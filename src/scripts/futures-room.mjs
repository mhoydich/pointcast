import { FUTURES_CASES, FUTURES_MODEL_VERSION, FUTURES_EDITION, caseDefaults } from '../data/futures-room.mjs';
import { defaultFuturesState, restoreFuturesState, exportFuturesState, compareFuturesCase, formatFuturesValue } from '../lib/futures-room.mjs';

const STORAGE_KEY = 'pointcast:futures-room:2026-10-04:v1';
const room = document.querySelector('[data-futures-room]');
if (room) {
  let state = defaultFuturesState();
  const status = room.querySelector('[data-private-status]');
  const announce = message => { status.textContent = message; };
  const setText = (element, value) => { if (element) element.textContent = value; };
  const allValid = () => FUTURES_CASES.every(item => compareFuturesCase(item.id, state.cases[item.id].a, state.cases[item.id].b).valid);

  function updateCase(item) {
    const section = room.querySelector(`[data-futures-case="${item.id}"]`);
    const comparison = compareFuturesCase(item.id, state.cases[item.id].a, state.cases[item.id].b);
    for (const scenario of ['a', 'b']) {
      const card = section.querySelector(`[data-scenario="${scenario}"]`);
      const result = comparison[scenario];
      const error = card.querySelector('[data-errors]');
      error.hidden = result.valid;
      error.textContent = result.valid ? '' : result.errors.join(' ');
      for (const output of card.querySelectorAll('[data-output]')) {
        const value = result.outputs.find(metric => metric.id === output.dataset.output);
        setText(output, value ? formatFuturesValue(value.value, value.unit) : 'Unknown');
      }
      const checks = card.querySelector('[data-checks]');
      checks.replaceChildren();
      for (const check of result.checks) {
        const li = document.createElement('li');
        li.dataset.checkStatus = check.status;
        const strong = document.createElement('strong');
        strong.textContent = check.label;
        const detail = document.createElement('span');
        detail.textContent = check.detail;
        li.append(strong, detail);
        checks.append(li);
      }
    }
    const summary = section.querySelector('[data-comparison-summary]');
    summary.textContent = comparison.valid
      ? `${comparison.changedInputs.length} changed assumption${comparison.changedInputs.length === 1 ? '' : 's'}. B minus A; arithmetic only, real-world feasibility remains unknown.`
      : 'Resolve invalid assumptions in both scenarios before comparing or saving.';
    for (const delta of section.querySelectorAll('[data-delta]')) {
      const value = comparison.deltas.find(metric => metric.id === delta.dataset.delta);
      setText(delta, value ? formatFuturesValue(value.value, value.unit, true) : 'Unknown');
    }
    const changes = section.querySelector('[data-changed-inputs]');
    changes.replaceChildren();
    for (const input of comparison.changedInputs) {
      const li = document.createElement('li');
      li.textContent = `${input.label}: ${input.a} → ${input.b} ${input.unit}${input.delta === null ? '' : ` (${input.delta > 0 ? '+' : ''}${Number(input.delta.toFixed(6))} ${input.deltaMeaning})`}.`;
      changes.append(li);
    }
  }

  function fillCase(item) {
    const section = room.querySelector(`[data-futures-case="${item.id}"]`);
    for (const scenario of ['a', 'b']) {
      for (const control of section.querySelectorAll(`[data-scenario="${scenario}"] [data-assumption]`)) {
        control.value = state.cases[item.id][scenario][control.dataset.assumption] ?? '';
        control.setAttribute('aria-invalid', control.validity.valid && control.value !== '' ? 'false' : 'true');
      }
    }
    section.querySelector('[data-private-notes]').value = state.cases[item.id].notes;
    updateCase(item);
  }

  room.querySelectorAll('[data-js-control]').forEach(control => { control.disabled = false; });
  room.querySelector('[data-js-explanation]').textContent = 'Open an assumption panel to edit. Calculations stay in this tab; saving and loading are explicit.';
  for (const item of FUTURES_CASES) {
    const section = room.querySelector(`[data-futures-case="${item.id}"]`);
    for (const control of section.querySelectorAll('[data-assumption]')) {
      control.addEventListener('input', () => {
        const scenario = control.closest('[data-scenario]').dataset.scenario;
        const field = item.assumptions.find(field => field.id === control.dataset.assumption);
        state.cases[item.id][scenario][field.id] = field.type === 'choice' ? control.value : control.value.trim() === '' ? null : Number(control.value);
        control.setAttribute('aria-invalid', control.validity.valid && control.value !== '' ? 'false' : 'true');
        updateCase(item);
        announce('Changes are in memory. Use Save on this device to retain this version.');
      });
    }
    section.querySelector('[data-private-notes]').addEventListener('input', event => {
      state.cases[item.id].notes = event.target.value.slice(0, 2000);
      announce('Notes are in memory. No information is sent to a server.');
    });
    section.querySelector('[data-copy-a]').addEventListener('click', () => {
      state.cases[item.id].b = { ...state.cases[item.id].a };
      fillCase(item);
      announce(`${item.title}: copied A to B in memory.`);
    });
    section.querySelector('[data-reset-case]').addEventListener('click', () => {
      state.cases[item.id] = { a: caseDefaults(item.id), b: caseDefaults(item.id, true), notes: '' };
      fillCase(item);
      announce(`${item.title}: defaults restored in memory. A saved device copy changes only when you save or erase it.`);
    });
    updateCase(item);
  }

  room.querySelector('[data-save-device]').addEventListener('click', () => {
    if (!allValid()) return announce('Resolve invalid assumptions before saving.');
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      announce('Saved all three cases on this device. Later edits stay in memory until saved again.');
    } catch { announce('Device storage is unavailable. Keep this tab open or export a local file.'); }
  });
  room.querySelector('[data-load-device]').addEventListener('click', () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return announce('No saved copy for this model and evidence edition on this device.');
      if (raw.length > 50000) return announce('Saved copy exceeds the local size limit; it was not loaded.');
      const restored = restoreFuturesState(JSON.parse(raw));
      if (!restored) return announce('Saved copy is invalid or belongs to another model/evidence edition; it was not rebased.');
      state = restored;
      FUTURES_CASES.forEach(fillCase);
      announce(`Loaded the explicit device copy for ${FUTURES_MODEL_VERSION}, evidence ${FUTURES_EDITION}.`);
    } catch { announce('The saved copy could not be read. Current memory inputs are preserved.'); }
  });
  room.querySelector('[data-export-private]').addEventListener('click', () => {
    const report = exportFuturesState(state);
    if (!report) return announce('Resolve invalid assumptions before exporting.');
    const url = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `pointcast-futures-private-${FUTURES_EDITION}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    announce('Exported a private local JSON file with assumptions, notes, evidence dates, model and exclusions.');
  });
  room.querySelector('[data-erase-device]').addEventListener('click', () => {
    let erased = true;
    try { localStorage.removeItem(STORAGE_KEY); } catch { erased = false; }
    state = defaultFuturesState();
    FUTURES_CASES.forEach(fillCase);
    announce(erased ? 'Reset to defaults and erased the saved device copy and current notes.' : 'Reset in-memory inputs and notes. Device storage is unavailable, so an older device copy could not be erased.');
  });
}
