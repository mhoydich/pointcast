import { FUTURES_CASES, FUTURES_SOURCES, FUTURES_EDITION, FUTURES_MODEL_VERSION, FUTURES_BOUNDARIES, caseDefaults } from '../data/futures-room.mjs';
import { calculateCafeScenario } from './coffee-study.mjs';

const metric = (id, label, value, unit) => ({ id, label, value, unit });
const check = (id, status, label, detail) => ({ id, status, label, detail });

// Valid inputs use one decimal place for ticket and percentage, whole days and
// whole-dollar fixed costs. Scaled integer ceiling avoids floating-point
// overcount at an exactly integral break-even boundary; maxima are below 2^53.
export function wholeOrderCafeBreakEven(x) {
  const numerator = Math.round(x.fixedCosts) * 10000;
  const denominator = Math.round(x.ticket * 10) * (1000 - Math.round(x.variablePercent * 10)) * x.days;
  return Math.floor((numerator + denominator - 1) / denominator);
}

export function validateAssumptions(caseId, inputs) {
  const item = FUTURES_CASES.find(entry => entry.id === caseId);
  if (!item || !inputs || typeof inputs !== 'object' || Array.isArray(inputs)) return ['Unknown case or missing assumptions.'];
  const errors = [];
  for (const field of item.assumptions) {
    const value = inputs[field.id];
    if (field.type === 'choice') {
      if (!field.allowedRange.includes(value)) errors.push(`${field.label}: select one of the stated proposals.`);
      continue;
    }
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      errors.push(`${field.label}: enter a finite number; blank is unknown.`);
      continue;
    }
    const [min, max] = field.allowedRange;
    if (value < min || value > max) errors.push(`${field.label}: use ${min}–${max} ${field.unit}.`);
    const steps = (value - min) / field.step;
    if (Math.abs(steps - Math.round(steps)) > 1e-7) errors.push(`${field.label}: use increments of ${field.step} ${field.unit}.`);
  }
  if (caseId === 'spaces' && Number.isFinite(inputs.hoursPerWeek) && Number.isFinite(inputs.sessionHours) && inputs.sessionHours > inputs.hoursPerWeek) errors.push('Session length cannot exceed weekly open time.');
  if (caseId === 'spaces' && Number.isFinite(inputs.area) && Number.isFinite(inputs.accessReserve) && inputs.accessReserve >= inputs.area) errors.push('Circulation / access area must be smaller than room area.');
  return errors;
}

export function calculateFuturesCase(caseId, inputs) {
  const errors = validateAssumptions(caseId, inputs);
  if (errors.length) return { valid: false, errors, outputs: [], checks: [] };
  const x = inputs;
  let outputs, checks;
  if (caseId === 'spaces') {
    const sessions = Math.floor(x.hoursPerWeek / x.sessionHours);
    const weeklyVisits = sessions * x.attendance;
    const plannedArea = x.seats * x.areaPerSeat + x.accessReserve;
    const monthlyCost = x.operatorHours * x.operatorRate * (52 / 12) + x.otherMonthlyCosts;
    outputs = [
      metric('sessions', 'Planned weekly sessions', sessions, 'sessions / week'),
      metric('visits', 'Planned weekly visits', weeklyVisits, 'visits / week'),
      metric('plannedArea', 'Sketch area needed', plannedArea, 'square feet'),
      metric('monthlyCost', 'Assumed operating cost', monthlyCost, 'USD / month'),
      metric('budgetRemaining', 'Budget less assumed cost', x.monthlyBudget - monthlyCost, 'USD / month'),
    ];
    checks = [
      check('seats', x.attendance <= x.seats && plannedArea <= x.area ? 'assumed' : 'gap', x.attendance <= x.seats && plannedArea <= x.area ? 'Sketch quantities fit' : 'Seat / area model gap', 'Uses your planning allowance only; permitted occupancy and access remain unknown.'),
      check('staff', x.operatorHours >= x.hoursPerWeek ? 'assumed' : 'gap', x.operatorHours >= x.hoursPerWeek ? 'Assumed operator coverage' : 'Operator-time model gap', `${x.operatorHours} operator hours for ${x.hoursPerWeek} open hours. Actual supervision needs are unknown.`),
      check('budget', x.monthlyBudget >= monthlyCost ? 'assumed' : 'gap', x.monthlyBudget >= monthlyCost ? 'Listed costs fit target' : 'Operating-budget model gap', 'Fit-out, insurance, taxes and other exclusions can change this result.'),
      check('permission', 'unknown', 'Feasibility remains unknown', 'Lawful use, permissions, physical availability, safe units and access cannot be established by these inputs.'),
    ];
  } else if (caseId === 'clothing') {
    const meters = x.layers * x.metersPerLayer;
    const hours = x.layers * x.minutesPerLayer / 60;
    const cost = meters * x.materialRate + hours * x.makerRate + x.sampleCosts;
    outputs = [
      metric('material', 'Assumed material use', meters, 'meters'),
      metric('patternPanels', 'Proposed pattern panels', x.layers * x.panels, 'panels'),
      metric('sewingHours', 'Assumed sewing time', hours, 'hours'),
      metric('sampleCost', 'Assumed sample cost', cost, 'USD'),
      metric('budgetRemaining', 'Target less sample cost', x.targetBudget - cost, 'USD'),
    ];
    checks = [
      check('budget', cost <= x.targetBudget ? 'assumed' : 'gap', cost <= x.targetBudget ? 'Listed costs fit target' : 'Sample-budget model gap', 'These unquoted sample costs exclude production scaling, testing, shipping and taxes.'),
      check('materials', 'unknown', 'Material evidence remains unknown', `${x.material} is a proposal. Fiber, certification, comfort, protection and durability require evidence.`),
      check('use', 'unknown', 'Intended use needs a physical sample', `${x.intendedUse}; no fit or use test has been performed.`),
    ];
  } else {
    const cafe = calculateCafeScenario(x);
    // Validation above prevents zero denominators and invalid quantities.
    if (!cafe) return { valid: false, errors: ['The café arithmetic is undefined for these assumptions.'], outputs: [], checks: [] };
    const assumedCapacity = Math.floor(Math.min(x.dailyHours * x.ordersPerHour, x.staffHours * x.ordersPerStaffHour));
    outputs = [
      metric('revenue', 'Monthly revenue', cafe.sales, 'USD / month'),
      metric('contribution', 'Monthly contribution', cafe.contribution, 'USD / month'),
      metric('result', 'Result before exclusions', cafe.surplus, 'USD / month'),
      metric('breakEven', 'Whole-order daily break-even', wholeOrderCafeBreakEven(x), 'transactions / day'),
      metric('assumedCapacity', 'Assumed daily capacity', assumedCapacity, 'transactions / day'),
      metric('capacityHeadroom', 'Assumed capacity less volume', assumedCapacity - x.orders, 'transactions / day'),
    ];
    checks = [
      check('capacity', x.orders <= assumedCapacity ? 'assumed' : 'gap', x.orders <= assumedCapacity ? 'Volume fits assumed capacity' : 'Volume exceeds assumed capacity', 'Capacity is the smaller of open hours × service throughput and team hours × staff throughput. Actual capacity remains unknown.'),
      check('staffing', x.orders > 180 ? 'unknown' : 'assumed', x.orders > 180 ? 'Higher-volume staffing check required' : 'Fixed schedule is a paper assumption', 'Changes in volume or staff hours may need a new equipment/staffing tier. Revisit the fixed budget, which already includes scheduled labor.'),
      check('viability', 'unknown', 'Business viability remains unknown', 'No real shop inherits these numbers. Demand, capacity, permissions and excluded costs are unresolved.'),
    ];
  }
  return { valid: true, errors: [], outputs, checks };
}

export function compareFuturesCase(caseId, a, b) {
  const resultA = calculateFuturesCase(caseId, a), resultB = calculateFuturesCase(caseId, b);
  if (!resultA.valid || !resultB.valid) return { valid: false, a: resultA, b: resultB, deltas: [], changedInputs: [] };
  const item = FUTURES_CASES.find(entry => entry.id === caseId);
  return {
    valid: true, a: resultA, b: resultB,
    deltas: resultA.outputs.map(output => ({ ...output, value: resultB.outputs.find(other => other.id === output.id).value - output.value })),
    changedInputs: item.assumptions.filter(field => a[field.id] !== b[field.id]).map(field => ({ id: field.id, label: field.label, a: a[field.id], b: b[field.id], unit: field.unit, delta: typeof a[field.id] === 'number' ? b[field.id] - a[field.id] : null, deltaMeaning: field.id === 'variablePercent' ? 'percentage points' : field.unit })),
  };
}

export function defaultFuturesState() {
  return { modelVersion: FUTURES_MODEL_VERSION, evidenceEdition: FUTURES_EDITION, cases: Object.fromEntries(FUTURES_CASES.map(item => [item.id, { a: caseDefaults(item.id), b: caseDefaults(item.id, true), notes: '' }])) };
}

export function restoreFuturesState(saved) {
  if (!saved || saved.modelVersion !== FUTURES_MODEL_VERSION || saved.evidenceEdition !== FUTURES_EDITION) return null;
  const state = defaultFuturesState();
  for (const item of FUTURES_CASES) {
    const entry = saved.cases?.[item.id];
    if (!entry || validateAssumptions(item.id, entry.a).length || validateAssumptions(item.id, entry.b).length || typeof entry.notes !== 'string' || entry.notes.length > 2000) return null;
    state.cases[item.id] = { a: Object.fromEntries(item.assumptions.map(field => [field.id, entry.a[field.id]])), b: Object.fromEntries(item.assumptions.map(field => [field.id, entry.b[field.id]])), notes: entry.notes };
  }
  return state;
}

export function exportFuturesState(state, exportedAt = new Date().toISOString()) {
  const validated = restoreFuturesState(state);
  if (!validated) return null;
  return {
    schemaVersion: 'pointcast.futures-room.private-export/v1', modelVersion: FUTURES_MODEL_VERSION,
    evidenceEdition: FUTURES_EDITION, horizon: 2027, synthetic: true, exportedAt,
    sourceDates: FUTURES_BOUNDARIES.sourceDates, sources: FUTURES_SOURCES, boundaries: FUTURES_BOUNDARIES,
    cases: FUTURES_CASES.map(item => ({
      id: item.id, title: item.title, caseType: item.caseType, modelVersion: FUTURES_MODEL_VERSION,
      evidenceRefs: item.evidenceRefs, constraints: item.constraints, exclusions: item.exclusions, tradeoffs: item.tradeoffs,
      assumptions: item.assumptions.map(field => ({ ...field, a: validated.cases[item.id].a[field.id], b: validated.cases[item.id].b[field.id] })),
      notes: validated.cases[item.id].notes, comparison: compareFuturesCase(item.id, validated.cases[item.id].a, validated.cases[item.id].b),
    })),
  };
}

export function publicFuturesCase(caseId) {
  const item = FUTURES_CASES.find(entry => entry.id === caseId);
  if (!item) return null;
  const a = caseDefaults(caseId), b = caseDefaults(caseId, true);
  return { ...item, evidenceEdition: FUTURES_EDITION, modelVersion: FUTURES_MODEL_VERSION, readOnly: true, assumptions: item.assumptions, outputs: { a: calculateFuturesCase(caseId, a), b: calculateFuturesCase(caseId, b) }, defaults: { a, b }, sources: FUTURES_SOURCES.filter(source => item.evidenceRefs.includes(source.id)), boundaries: FUTURES_BOUNDARIES };
}

export function formatFuturesValue(value, unit, signed = false) {
  const prefix = signed && value > 0 ? '+' : '';
  if (unit.startsWith('USD')) return prefix + new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(value);
  return prefix + new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(value);
}
