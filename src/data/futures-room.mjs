const LOCAL_SOURCE_PATHS = {
  groundwork: 'src/lib/real-estate-study.mjs', 'object-library': 'src/data/object-library.json',
  'fila-study': 'src/data/fila-study.ts', 'fila-local': 'src/data/fila-el-segundo.ts',
  everyday: 'src/data/everyday.json', coffee: 'src/data/ues-coffee-economics.json', 'business-feels': 'src/data/business-feels-snapshot.json',
};
const source = (id, title, path, edition, hash, evidenceClass, scope, note) => ({
  id, publisher: 'PointCast', title, canonicalUrl: `https://pointcast.xyz${path}`,
  evidenceClass, geographicScope: scope, publishedAt: null, observedAt: id === 'business-feels' ? edition : '2026-10-03',
  referencePeriod: `Pinned PointCast study edition ${edition}`, expiresAt: null,
  contentSha256: hash, licenseStatus: 'PointCast case structure reused; third-party rights are not extended',
  licenseUrl: null, attribution: 'PointCast original study. Third-party source links and brand references retain their own rights.',
  accessStatus: 'public study; local source inspected', sourceStatus: 'unknown',
  fetchStatus: 'not attempted', verificationLevel: 'structural check',
  hashScope: 'Approved release base local source-file bytes', localSourcePath: LOCAL_SOURCE_PATHS[id],
  localInspectionAt: '2026-10-04',
  observationOrigin: id === 'business-feels' ? 'Original snapshot verifiedAt' : 'Public study check date recorded by the 2026-10-03 implementation brief; per-source exact time unknown',
  note: `${note} SHA-256 identifies ${LOCAL_SOURCE_PATHS[id]} in approved base 7672247a95aea169caf92b95b557ffcc3a85280a; it does not identify bytes at the public canonical URL. Reference period retains the study edition; observation is the original snapshot time or the brief’s 3 October public check date, not the creation date or this local inspection.`,
});

export const FUTURES_EDITION = '2026-10-04';
export const FUTURES_MODEL_VERSION = 'pointcast.futures-room/1.0.0';
export const FUTURES_SOURCES = [
  source('groundwork', 'Groundwork · planning questions', '/real-estate', '2026-10-03', '8b706847ad36d3a86f54f8c811ed67f2976632af4edfc133f6be4de6eed21857', 'paper scenario', 'El Segundo study region', 'Qualitative educational precedent. No parcel, lawful use, listing, occupancy or approval is established for this invented room.'),
  source('object-library', 'Object Library · concept catalog', '/object-library', '2026-10-02', 'c19f961f173e9a9e70aad42f92820710369dced783cf43cdf445eb3448984b9c', 'synthetic design', 'El Segundo concept', 'Digital concept and rehearsal only. No physical inventory, operating lending service or tested hardware.'),
  source('fila-study', 'Independent FILA 2027 design study', '/fila/2027', '2026-10-02', '284e40f73f94338792f727e53aba3ed88b870cfca6f01512215145d815583a8b', 'synthetic design', 'Independent clothing concept', 'Design intent only; no FILA affiliation, inventory, certified fiber, fit, protection or durability.'),
  source('fila-local', 'Independent FILA / El Segundo concepts', '/fila/el-segundo', '2026-10-03', '863b54a370308d68ee2f4852ff3fc6ebc05d70c0d8f099dccd8f094922c8c610', 'synthetic design', 'El Segundo design references', 'Material and construction proposals require samples. No brand imagery or generated garment views are mirrored here.'),
  source('everyday', 'Everyday Works · simple construction questions', '/everyday', '2026-10-02', '300c25f8389b8ebfc414a51704c9c66ffff55407cf85673dd2dda19cbc170a08', 'synthetic design', 'Independent product concept', 'Unquoted design targets, not supplier quotes or available products. No production, margin or return model validated.'),
  source('coffee', 'UES Coffee · fictional classroom café', '/ues/coffee', '2026-10-03', 'f2a2b5693502975d602882763d883095dd63794be0ae99be70df8cbf758bc515', 'paper scenario', 'Invented café; no named shop', 'Agreed teaching fixture; all scheduled labor and occupancy are inside fixed costs. No real merchant revenue or demand.'),
  source('business-feels', 'Business Feels · dated context and source boundaries', '/business-feels', '2026-10-03T17:41:03Z', '622f12b011c9ae5d994570218fdf4eb7331799de02de7d167f813e84e34a90cc', 'public observation', 'Regional and national context', 'Context reference only. No indicator is imported into these calculations; disabled adapters stay disabled. Original snapshot periods differ from observation time.'),
];

const number = (id, label, value, unit, min, max, step, rationale, origin = 'Invented paper-scenario input') => ({ id, label, value, unit, allowedRange: [min, max], step, defaultOrigin: origin, rationale });
const choice = (id, label, value, options, rationale) => ({ id, label, value, unit: 'proposal', allowedRange: options, type: 'choice', defaultOrigin: 'Invented design proposal', rationale });
const constraint = (id, title, status, detail, evidenceRefs = []) => ({ id, title, status, detail, evidenceRefs });

export const FUTURES_CASES = [
  {
    id: 'spaces', caseType: 'spaces', number: '01', title: 'A room to share', subtitle: 'Space / time / care',
    summary: 'An invented shared room for quiet work and an object-library rehearsal. Explore the room, the schedule and the operator time together.',
    horizon: 2027, synthetic: true, evidenceRefs: ['groundwork', 'object-library'],
    claims: [{ claim: 'Existing studies supply planning questions and object concepts; they establish no available or approved room.', evidenceRefs: ['groundwork', 'object-library'] }],
    assumptions: [
      number('seats', 'Proposed seats', 16, 'people', 1, 100, 1, 'A sketch quantity, not permitted occupancy.'),
      number('hoursPerWeek', 'Open time', 24, 'hours / week', 1, 168, 1, 'Proposed weekly schedule; no operating room exists.'),
      number('sessionHours', 'Session length', 2, 'hours', 0.25, 24, 0.25, 'One session occupies the full proposed room.'),
      number('attendance', 'People per session', 10, 'people', 1, 100, 1, 'Demand assumption, not observed attendance.'),
      number('operatorHours', 'Operator time', 24, 'hours / week', 0, 168, 1, 'Assumes one operator-hour per open hour; real staffing needs are unknown.'),
      number('operatorRate', 'Operator budget rate', 25, 'USD / hour', 0, 250, 0.5, 'Invented budget rate; no wage or employment advice.'),
      number('monthlyBudget', 'Monthly operating budget', 3500, 'USD / month', 0, 100000, 50, 'Available hypothetical budget, unrelated to any person or property.'),
      number('otherMonthlyCosts', 'Other operating costs', 600, 'USD / month', 0, 100000, 50, 'Assumed rent, utilities, cleaning and supplies; change to fit your paper case.'),
      number('area', 'Room area', 800, 'square feet', 1, 20000, 1, 'Invented gross area, not a measured property.'),
      number('accessReserve', 'Circulation / access area', 120, 'square feet', 0, 20000, 1, 'Planning allowance only; accessibility has not been reviewed.'),
      number('areaPerSeat', 'Planning area per seat', 35, 'square feet / person', 1, 500, 1, 'A sketch allowance, never a building-code occupancy formula.'),
    ],
    comparisonOverrides: { hoursPerWeek: 36, operatorHours: 24 },
    constraints: [
      constraint('lawful-use', 'Lawful use and occupancy', 'unknown', 'No address, approved plan, permitted use or occupancy limit supplied.'),
      constraint('access', 'Access and physical availability', 'unknown', 'No measured accessible route, toilet, exit or available space is evidenced.'),
      constraint('objects', 'Physical object inventory', 'unknown', 'The existing library is a concept catalog; units and safety testing remain unresolved.', ['object-library']),
      constraint('schedule', 'One operator-hour per open hour', 'assumed', 'Budget arithmetic only. Inspection, cleaning, supervision and breaks may require more time.'),
    ],
    tradeoffs: ['Longer opening hours provide more planned sessions and consume more operator time.', 'More seats compete with circulation, comfort, quiet and maintenance.', 'Budget fit cannot resolve lawful use, access, safe objects or physical availability.'],
    exclusions: ['Acquisition, fit-out, deposits, financing, taxes, permits, insurance, replacement equipment and unlisted costs.', 'Lawful occupancy, access compliance, demand, physical object tests and actual room availability are unresolved.'],
  },
  {
    id: 'clothing', caseType: 'clothing', number: '02', title: 'Less garment, more thought', subtitle: 'Layers / construction / use',
    summary: 'A synthetic sample budget inspired by the independent FILA studies and Everyday Works. Keep design intent separate from what a physical sample can prove.',
    horizon: 2027, synthetic: true, evidenceRefs: ['fila-study', 'fila-local', 'everyday'],
    claims: [{ claim: 'The cited independent concepts propose silhouettes, material ideas and simple construction; they supply no tested garments or supplier quotes.', evidenceRefs: ['fila-study', 'fila-local', 'everyday'] }],
    assumptions: [
      choice('intendedUse', 'Intended use', 'Everyday walking', ['Everyday walking', 'Off-court layering', 'Indoor shared work'], 'Intended use describes a design question, not proven suitability.'),
      choice('material', 'Material proposal', 'Cotton-rich knit', ['Cotton-rich knit', 'Light woven cotton', 'Proposed recycled shell'], 'Fiber composition, certification and material performance remain unknown for every selection.'),
      number('layers', 'Garments / layers', 2, 'garments', 1, 6, 1, 'A small capsule sketch, not an inventory.'),
      number('panels', 'Pattern panels per garment', 6, 'panels', 1, 40, 1, 'Complexity prompt; panel count does not determine sewing time.'),
      number('metersPerLayer', 'Material per garment', 1.5, 'meters', 0.1, 20, 0.1, 'Invented consumption including a simple waste allowance.'),
      number('materialRate', 'Material budget rate', 12, 'USD / meter', 0, 500, 0.5, 'No supplier quote; taxes and shipping excluded.'),
      number('minutesPerLayer', 'Sewing time per garment', 60, 'minutes', 1, 1440, 1, 'Untested labor assumption, editable independently of pattern panels.'),
      number('makerRate', 'Maker budget rate', 30, 'USD / hour', 0, 500, 0.5, 'Illustrative budget rate, not employment advice or a quote.'),
      number('sampleCosts', 'Other sample costs', 20, 'USD', 0, 20000, 1, 'Assumed trims and setup; testing and tooling are excluded.'),
      number('targetBudget', 'Sample target budget', 150, 'USD', 0, 20000, 1, 'Editable target, never an offer or retail price.'),
    ],
    comparisonOverrides: { layers: 3, panels: 10, minutesPerLayer: 90 },
    constraints: [
      constraint('independence', 'Independent study boundary', 'verified', 'Source structures explicitly label these independent design concepts without FILA affiliation.', ['fila-study', 'fila-local']),
      constraint('materials', 'Fiber and certification evidence', 'unknown', 'No supplier declaration, fabric sample or certificate is attached.'),
      constraint('wear-tests', 'Fit, protection and durability', 'unknown', 'No physical wear, wash, stretch, thermal or protective tests are supplied.'),
      constraint('labor', 'Sample labor and material use', 'assumed', 'Entered quantities are invented. Prototype time and waste must be measured.'),
    ],
    tradeoffs: ['More layers add options and increase assumed material, sewing and care work.', 'More panels pose construction and repair questions; this model does not infer minutes from panels.', 'A lower sample budget does not establish comfort, ethical production, certification or performance.'],
    exclusions: ['Shipping, taxes, tooling, testing, revisions, certification, retail margin, production scaling and returns.', 'No supplier quote, purchasable inventory, brand affiliation, fit, protection, fiber certification or durability is claimed.'],
  },
  {
    id: 'business', caseType: 'small business', number: '03', title: 'The fictional corner café', subtitle: 'Ticket / volume / capacity',
    summary: 'Revisit the agreed classroom café fixture. Change one assumption, see the arithmetic and ask whether the proposed service and staffing can support it.',
    horizon: 2027, synthetic: true, evidenceRefs: ['coffee', 'business-feels'],
    claims: [{ claim: 'The café seed is a fictional teaching exercise. Business Feels is dated context, with no indicator entering this model.', evidenceRefs: ['coffee', 'business-feels'] }],
    assumptions: [
      number('ticket', 'Average transaction', 7, 'USD / transaction', 0.1, 100, 0.1, 'An agreed invented mixed beverage/food ticket.', 'UES Coffee agreed classroom fixture'),
      number('orders', 'Daily transactions', 180, 'transactions / day', 0, 2000, 1, 'Invented volume, not a named shop’s footfall.', 'UES Coffee agreed classroom fixture'),
      number('days', 'Operating days', 26, 'days / month', 1, 31, 1, 'A fixed paper month, not a calendar forecast.', 'UES Coffee agreed classroom fixture'),
      number('variablePercent', 'Variable cost share', 30, '% of revenue', 0, 99.9, 0.1, 'Ingredients, packaging, payment fees and waste. 30 → 35 is +5 percentage points.', 'UES Coffee agreed classroom fixture'),
      number('fixedCosts', 'Fixed monthly costs', 19000, 'USD / month', 0, 200000, 100, 'Includes all scheduled labor and occupancy. Do not add payroll twice.', 'UES Coffee agreed classroom fixture'),
      number('dailyHours', 'Daily service hours', 8, 'hours / day', 1, 24, 0.5, 'Assumed service window.'),
      number('ordersPerHour', 'Service throughput', 30, 'transactions / open hour', 1, 1000, 1, 'An untested equipment and queue assumption.'),
      number('staffHours', 'Staff time', 16, 'team hours / day', 0, 240, 0.5, 'Total daily team-member hours already budgeted inside fixed costs.'),
      number('ordersPerStaffHour', 'Staff throughput', 15, 'transactions / staff hour', 1, 500, 1, 'An invented capacity allowance, not a measured productivity rate.'),
    ],
    comparisonOverrides: { orders: 260 },
    constraints: [
      constraint('fixture', 'Existing seed arithmetic', 'verified', '$7 × 180 × 26 = $32,760; 70% contribution = $22,932; result = $3,932 before exclusions.', ['coffee']),
      constraint('capacity', 'Actual service and staffing capacity', 'unknown', 'No shop, equipment, demand observation or measured staffing tier is attached.'),
      constraint('fixed-budget', 'Scheduled labor and occupancy', 'assumed', 'All scheduled labor and occupancy are included in the fixed budget. A changed staffing tier needs a changed budget.'),
      constraint('business', 'Operating business viability', 'unknown', 'Demand, permissions, exclusions and operator needs are unresolved.'),
    ],
    tradeoffs: ['A higher ticket changes revenue in this simplified model; it does not predict customer behavior.', 'Increasing volume triggers a staffing and equipment check, even below an assumed cap.', 'Staff time influences the assumed capacity check. Update fixed costs yourself when its budget changes.'],
    exclusions: ['Equipment purchase or depreciation, financing, income taxes, owner compensation if not included in fixed labor, and any unlisted cost.', 'Demand, staffing productivity, actual capacity, permits, seasonality, refunds and future customer response are not predicted.'],
  },
];

export function caseDefaults(caseId, comparison = false) {
  const item = FUTURES_CASES.find(entry => entry.id === caseId);
  if (!item) return null;
  const defaults = Object.fromEntries(item.assumptions.map(field => [field.id, field.value]));
  return comparison ? { ...defaults, ...item.comparisonOverrides } : defaults;
}

export const FUTURES_BOUNDARIES = {
  readOnly: true, horizonMeaning: '2027 is a scenario horizon, never a forecast date.',
  inputs: 'Memory by default. Explicit save on this device, local file export and reset. Inputs and notes never enter public JSON or URLs.',
  networks: 'No network adapter, wallet, signing, payment, account, tracking or scheduled update is installed.',
  art: 'Original CSS diagrams by Codex for PointCast, 2026-10-04. Abstract room, garment and cup forms; no property photograph, FILA logo or copied third-party image.',
  sourceDates: 'Reference periods retain project study editions. Observation dates retain the original Business Feels snapshot time or the brief’s 3 October public check date (per-source exact time unknown). Local file inspection on 2026-10-04 checks structures and hashes only; it does not refresh public evidence.',
};
