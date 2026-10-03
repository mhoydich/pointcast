/**
 * Original private educational core. No provider clients or I/O are included.
 * All sentiment, event-price and EV inputs represent synthetic paper examples.
 * A formal code license is pending explicit owner approval.
 */

export const SCHEMA_VERSION = 'pointcast.prediction-library/v0.1';
export const LIMITS = Object.freeze({
  futureSkewMs: 300_000,
  ageToleranceHours: 1e-9,
  maxCount: 100_000,
  maxSources: 100,
  maxRules: 100,
  maxPermissions: 100,
  maxScenarios: 12,
  maxReferences: 30,
  maxHistoryPoints: 1000,
  maxProvenanceFiles: 100,
  maxStringChars: 20_000,
  maxUrlChars: 2048,
  maxObjectKeys: 100,
  maxJsonNodes: 25_000,
  maxJsonDepth: 16,
  maxStaleHours: 8760,
});

const SERIES_SOURCES = Object.freeze({
  'fed-target-upper': 'fed',
  'treasury-2y': 'treasury',
  'treasury-10y': 'treasury',
  'us-cpi-yoy': 'bls',
  'us-unemployment': 'bls',
});
const CONTEXT_SOURCE_IDS = ['fed', 'treasury', 'bls'];
const SERIES_CATEGORIES = Object.freeze({
  'fed-target-upper': 'policy',
  'treasury-2y': 'yields',
  'treasury-10y': 'yields',
  'us-cpi-yoy': 'economy',
  'us-unemployment': 'economy',
});
const EVIDENCE_KEYS = ['checkedAt', 'staleAfterHours', 'lastAttemptAt', 'lastSuccessAt', 'lastError'];
const STATUSES = ['snapshot', 'fresh', 'stale', 'unavailable', 'setup-required'];

function object(value, path) {
  if (!value || typeof value !== 'object' || Array.isArray(value)
      || ![Object.prototype, null].includes(Object.getPrototypeOf(value))) {
    throw new TypeError(`${path} must be a plain object.`);
  }
  return value;
}
function keys(value, allowed, required, path) {
  object(value, path);
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) throw new TypeError(`${path}.${key} is not supported.`);
  }
  for (const key of required) {
    if (!Object.hasOwn(value, key)) throw new TypeError(`${path}.${key} is required.`);
  }
}
function text(value, path, max = LIMITS.maxStringChars) {
  if (typeof value !== 'string' || value.trim().length === 0 || value.length > max) {
    throw new TypeError(`${path} must be nonempty text no longer than ${max} characters.`);
  }
  return value;
}
function finite(value, path) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new TypeError(`${path} must be a finite number.`);
  }
  return value;
}
function range(value, min, max, path) {
  finite(value, path);
  if (value < min || value > max) throw new RangeError(`${path} must be between ${min} and ${max}.`);
  return value;
}
function integer(value, min, max, path) {
  range(value, min, max, path);
  if (!Number.isSafeInteger(value)) throw new RangeError(`${path} must be a safe integer.`);
  return value;
}
function oneOf(value, choices, path) {
  if (!choices.includes(value)) throw new RangeError(`${path} has an unsupported value.`);
  return value;
}
function array(value, path, min, max) {
  if (!Array.isArray(value) || value.length < min || value.length > max) {
    throw new RangeError(`${path} must contain ${min} to ${max} entries.`);
  }
  return value;
}
function textArray(value, path, min = 1, max = LIMITS.maxReferences) {
  array(value, path, min, max).forEach((entry, index) => text(entry, `${path}[${index}]`));
}
function checked(value, path) {
  if (!Number.isFinite(value)) throw new RangeError(`${path} exceeds the supported numeric range.`);
  return value;
}
function nowMillis(now) {
  if (now instanceof Date) {
    if (!Number.isFinite(now.getTime())) throw new TypeError('now must be a valid date.');
    return now.getTime();
  }
  if (typeof now === 'string') return timestampMillis(now, 'now');
  throw new TypeError('now must be a Date or UTC timestamp.');
}
function timestampMillis(value, path) {
  if (typeof value !== 'string'
      || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/.test(value)) {
    throw new TypeError(`${path} must be an ISO UTC timestamp ending in Z.`);
  }
  const millis = Date.parse(value);
  if (!Number.isFinite(millis) || new Date(millis).toISOString().slice(0, 19) !== value.slice(0, 19)) {
    throw new RangeError(`${path} is not a valid calendar timestamp.`);
  }
  return millis;
}

/** Validate UTC syntax/calendar and clock skew; return the unchanged timestamp. */
export function utcTimestamp(value, now = new Date()) {
  const millis = timestampMillis(value, 'timestamp');
  if (millis - nowMillis(now) > LIMITS.futureSkewMs) {
    throw new RangeError('timestamp is more than five minutes after the supplied now.');
  }
  return value;
}
function timestamp(value, now, path, nullable = false) {
  if (nullable && value === null) return null;
  try { return utcTimestamp(value, now); }
  catch (error) { throw new error.constructor(`${path}: ${error.message}`); }
}
function dateOnly(value, now, path) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new TypeError(`${path} must be a YYYY-MM-DD date.`);
  }
  timestamp(`${value}T00:00:00Z`, now, path);
  return value;
}
function timestampAt(value, now, evaluatedAt, path, nullable = false) {
  timestamp(value, now, path, nullable);
  timestamp(value, evaluatedAt, path, nullable);
}
function dateAt(value, now, evaluatedAt, path) {
  dateOnly(value, now, path);
  dateOnly(value, evaluatedAt, path);
}
function httpsUrl(value, path) {
  text(value, path, LIMITS.maxUrlChars);
  if (!/^https:\/\/[^/?#@\s]+(?:[/?#][^\s]*)?$/.test(value)) {
    throw new TypeError(`${path} must be an absolute HTTPS URL without credentials.`);
  }
  let url;
  try { url = new URL(value); } catch { throw new TypeError(`${path} must be a valid HTTPS URL.`); }
  if (url.protocol !== 'https:' || url.username || url.password || !url.hostname) {
    throw new TypeError(`${path} must be an HTTPS URL without credentials.`);
  }
}
function errorRecord(value, now, path) {
  if (value === null) return null;
  keys(value, ['at', 'message'], ['at', 'message'], path);
  timestamp(value.at, now, `${path}.at`);
  text(value.message, `${path}.message`);
  return { at: value.at, message: value.message };
}

/**
 * Dated evidence state, not a live data claim. A retained failure makes known
 * evidence stale. Missing verification makes it unavailable. Original source
 * timestamps remain unchanged and the returned error is independently copied.
 */
export function evidenceState(input, now = new Date()) {
  const at = nowMillis(now);
  object(input, 'evidence');
  const checkedAt = input.checkedAt ?? null;
  const lastAttemptAt = input.lastAttemptAt ?? null;
  const lastSuccessAt = input.lastSuccessAt ?? null;
  range(input.staleAfterHours, Number.MIN_VALUE, LIMITS.maxStaleHours, 'staleAfterHours');
  timestamp(checkedAt, now, 'checkedAt', true);
  timestamp(lastAttemptAt, now, 'lastAttemptAt', true);
  timestamp(lastSuccessAt, now, 'lastSuccessAt', true);
  const lastError = errorRecord(input.lastError ?? null, now, 'lastError');
  if (lastAttemptAt && lastSuccessAt && Date.parse(lastSuccessAt) > Date.parse(lastAttemptAt)) {
    throw new RangeError('lastSuccessAt cannot follow lastAttemptAt.');
  }
  const ageHours = checkedAt === null ? null : Math.max(0, (at - Date.parse(checkedAt)) / 3_600_000);
  const status = checkedAt === null ? 'unavailable'
    : lastError || ageHours > input.staleAfterHours ? 'stale' : 'snapshot';
  return { status, checkedAt, staleAfterHours: input.staleAfterHours, lastAttemptAt, lastSuccessAt, lastError, ageHours };
}

/** Opinion-label balance; positiveShare is a sample share, not event probability. */
export function sentimentBalance({ positive, negative, neutral }) {
  integer(positive, 0, LIMITS.maxCount, 'positive');
  integer(negative, 0, LIMITS.maxCount, 'negative');
  integer(neutral, 0, LIMITS.maxCount, 'neutral');
  const total = positive + negative + neutral;
  if (total === 0) throw new RangeError('A sentiment sample must contain at least one item.');
  return { total, balance: (positive - negative) / total, positiveShare: positive / total };
}

/** A static synthetic YES-price range, never a probability or executable offer. */
export function priceContext({ bid, ask, availableQuantity, observedAt }, now = new Date()) {
  range(bid, 0, 1, 'bid');
  range(ask, 0, 1, 'ask');
  if (bid > ask) throw new RangeError('bid cannot exceed ask in this synthetic book.');
  integer(availableQuantity, 1, LIMITS.maxCount, 'availableQuantity');
  timestamp(observedAt, now, 'observedAt');
  return { mode: 'synthetic', bid, ask, availableQuantity, observedAt, midpoint: (bid + ask) / 2, spread: ask - bid };
}

/**
 * For each synthetic unit: payout = (1 - voidProbability) * conditional YES
 * probability + voidProbability * refund. refund is dollars per $1 unit,
 * not a percentage of its purchase cost. Costs are outcome-independent.
 * A probability interval is an assumption range, not a statistical interval.
 */
export function resolutionEV({ probabilityLow, probabilityHigh, ask, slippage, fee, quantity, voidProbability, refund }) {
  range(probabilityLow, 0, 1, 'probabilityLow');
  range(probabilityHigh, 0, 1, 'probabilityHigh');
  if (probabilityLow > probabilityHigh) throw new RangeError('probabilityLow cannot exceed probabilityHigh.');
  range(ask, 0, 1, 'ask');
  range(slippage, 0, 1, 'slippage');
  finite(fee, 'fee');
  if (fee < 0) throw new RangeError('fee must be nonnegative.');
  integer(quantity, 1, LIMITS.maxCount, 'quantity');
  range(voidProbability, 0, 1, 'voidProbability');
  range(refund, 0, 1, 'refund');
  const unitCost = checked(ask + slippage + fee, 'unitCost');
  const expectedPayoutLow = (1 - voidProbability) * probabilityLow + voidProbability * refund;
  const expectedPayoutHigh = (1 - voidProbability) * probabilityHigh + voidProbability * refund;
  const evPerUnitLow = expectedPayoutLow - unitCost;
  const evPerUnitHigh = expectedPayoutHigh - unitCost;
  return {
    expectedPayoutLow,
    expectedPayoutHigh,
    unitCost,
    evPerUnitLow,
    evPerUnitHigh,
    totalLow: checked(evPerUnitLow * quantity, 'totalLow'),
    totalHigh: checked(evPerUnitHigh * quantity, 'totalHigh'),
    totalCost: checked(unitCost * quantity, 'totalCost'),
    netIfYes: checked((1 - unitCost) * quantity, 'netIfYes'),
    netIfNo: checked(-unitCost * quantity, 'netIfNo'),
    netIfVoid: checked((refund - unitCost) * quantity, 'netIfVoid'),
  };
}

function boundedJson(value) {
  let nodes = 0;
  const ancestors = new WeakSet();
  function visit(entry, path, depth) {
    nodes += 1;
    if (nodes > LIMITS.maxJsonNodes || depth > LIMITS.maxJsonDepth) {
      throw new RangeError(`${path} exceeds packet complexity bounds.`);
    }
    if (entry === null || typeof entry === 'boolean') return;
    if (typeof entry === 'string') {
      if (entry.length > LIMITS.maxStringChars) throw new RangeError(`${path} exceeds the text bound.`);
      return;
    }
    if (typeof entry === 'number') { finite(entry, path); return; }
    if (typeof entry !== 'object') throw new TypeError(`${path} must contain JSON values only.`);
    if (ancestors.has(entry)) throw new TypeError(`${path} contains a cycle.`);
    ancestors.add(entry);
    if (Array.isArray(entry)) {
      if (entry.length > LIMITS.maxHistoryPoints) throw new RangeError(`${path} exceeds the array bound.`);
      for (let i = 0; i < entry.length; i += 1) visit(entry[i], `${path}[${i}]`, depth + 1);
    } else {
      object(entry, path);
      if (Object.keys(entry).length > LIMITS.maxObjectKeys) throw new RangeError(`${path} exceeds the field bound.`);
      for (const [key, child] of Object.entries(entry)) {
        if (['__proto__', 'prototype', 'constructor'].includes(key)) throw new TypeError(`${path}.${key} is not supported.`);
        visit(child, `${path}.${key}`, depth + 1);
      }
    }
    ancestors.delete(entry);
  }
  visit(value, 'packet', 0);
}
function uniqueIds(records, path) {
  const ids = new Set();
  records.forEach((record, index) => {
    text(record?.id, `${path}[${index}].id`, 100);
    if (ids.has(record.id)) throw new RangeError(`${path} contains duplicate ID ${record.id}.`);
    ids.add(record.id);
  });
  return ids;
}
function refs(value, catalogue, path) {
  textArray(value, path);
  if (new Set(value).size !== value.length) throw new RangeError(`${path} contains duplicate references.`);
  value.forEach((id) => {
    if (!catalogue.has(id)) throw new RangeError(`${path} references missing source ${id}.`);
  });
}
function sameSet(actual, expected, path) {
  if (actual.length !== expected.length || new Set(actual).size !== actual.length || actual.some((id) => !expected.includes(id))) {
    throw new RangeError(`${path} must preserve the fixed selected IDs.`);
  }
}

function validateCatalog(packet, now) {
  const catalogue = array(packet.sourceCatalog, 'sourceCatalog', 1, LIMITS.maxSources);
  uniqueIds(catalogue, 'sourceCatalog');
  const byId = new Map();
  catalogue.forEach((source, index) => {
    const path = `sourceCatalog[${index}]`;
    keys(source, ['id', 'title', 'url', 'publisher', 'checked', 'canonicalRegistry', 'supports', 'caveat', 'kind', 'localPath'], ['id', 'title', 'url', 'publisher', 'checked', 'canonicalRegistry'], path);
    text(source.title, `${path}.title`);
    text(source.publisher, `${path}.publisher`);
    text(source.canonicalRegistry, `${path}.canonicalRegistry`, 100);
    dateOnly(source.checked, now, `${path}.checked`);
    for (const field of ['supports', 'caveat', 'kind']) if (source[field] !== undefined) text(source[field], `${path}.${field}`);
    if (source.kind === 'original-synthetic') {
      if (source.url !== null) throw new TypeError(`${path}.url must be null for a private synthetic fixture.`);
      text(source.localPath, `${path}.localPath`, 500);
      if (!/^src\/data\/[A-Za-z0-9._/-]+$/.test(source.localPath) || source.localPath.includes('..')) {
        throw new TypeError(`${path}.localPath must identify an authored src/data file.`);
      }
    } else {
      httpsUrl(source.url, `${path}.url`);
      if (source.localPath !== undefined) throw new TypeError(`${path}.localPath is reserved for original synthetic material.`);
    }
    byId.set(source.id, source);
  });
  return byId;
}

function validateRules(packet, catalogue, now, evaluatedAt) {
  const rules = array(packet.rules, 'rules', 1, LIMITS.maxRules);
  uniqueIds(rules, 'rules');
  rules.forEach((rule, index) => {
    const path = `rules[${index}]`;
    keys(rule, ['id', 'title', 'text', 'entity', 'product', 'jurisdictions', 'factStatus', ...EVIDENCE_KEYS, 'sourceRefs', 'limitations', 'effectiveDate', 'state'], ['id', 'title', 'text', 'entity', 'product', 'jurisdictions', 'factStatus', 'checkedAt', 'staleAfterHours', 'sourceRefs', 'limitations'], path);
    for (const field of ['title', 'text', 'entity', 'product', 'limitations']) text(rule[field], `${path}.${field}`);
    array(rule.jurisdictions, `${path}.jurisdictions`, 1, 5).forEach((jurisdiction) => oneOf(jurisdiction, ['US', 'CA', 'CA-TRIBAL', 'NV', 'GLOBAL'], `${path}.jurisdictions`));
    if (new Set(rule.jurisdictions).size !== rule.jurisdictions.length) throw new RangeError(`${path}.jurisdictions contains duplicates.`);
    oneOf(rule.factStatus, ['verified', 'limited', 'unresolved'], `${path}.factStatus`);
    timestampAt(rule.checkedAt, now, evaluatedAt, `${path}.checkedAt`);
    for (const field of ['lastAttemptAt', 'lastSuccessAt']) timestamp(rule[field] ?? null, now, `${path}.${field}`, true);
    errorRecord(rule.lastError ?? null, now, `${path}.lastError`);
    const state = evidenceState(rule, evaluatedAt);
    refs(rule.sourceRefs, catalogue, `${path}.sourceRefs`);
    // Effective dates describe legal/product chronology and may be future.
    if (rule.effectiveDate !== undefined) dateOnly(rule.effectiveDate, '9999-12-31T23:59:59Z', `${path}.effectiveDate`);
    if (rule.state !== undefined) {
      keys(rule.state, ['status', ...EVIDENCE_KEYS, 'ageHours'], ['status', ...EVIDENCE_KEYS, 'ageHours'], `${path}.state`);
      oneOf(rule.state.status, ['snapshot', 'stale', 'unavailable'], `${path}.state.status`);
      for (const field of ['status', ...EVIDENCE_KEYS]) {
        if (JSON.stringify(rule.state[field]) !== JSON.stringify(state[field])) {
          throw new RangeError(`${path}.state.${field} does not match the dated evidence.`);
        }
      }
      if (rule.state.ageHours !== null) range(rule.state.ageHours, 0, Number.MAX_VALUE, `${path}.state.ageHours`);
      if ((rule.state.ageHours === null) !== (state.ageHours === null)) throw new RangeError(`${path}.state.ageHours is inconsistent.`);
      if (state.ageHours !== null && Math.abs(rule.state.ageHours - state.ageHours) > LIMITS.ageToleranceHours) {
        throw new RangeError(`${path}.state.ageHours does not match its generation-time evidence age.`);
      }
    }
  });
}

function validatePermissions(packet, catalogue, now, evaluatedAt) {
  const permissions = array(packet.permissions, 'permissions', 1, LIMITS.maxPermissions);
  uniqueIds(permissions, 'permissions');
  permissions.forEach((permission, index) => {
    const path = `permissions[${index}]`;
    keys(permission, ['id', 'sourceId', 'status', 'checkedAt', 'reason', 'sourceRefs', 'allowedUses', 'excludedUses', 'networkEnabled'], ['id', 'sourceId', 'status', 'checkedAt', 'reason', 'sourceRefs', 'allowedUses', 'excludedUses', 'networkEnabled'], path);
    text(permission.sourceId, `${path}.sourceId`, 100);
    if (!catalogue.has(permission.sourceId)) throw new RangeError(`${path}.sourceId references a missing source.`);
    oneOf(permission.status, ['enabled-snapshot', 'synthetic-only', 'disabled-rights', 'setup-required', 'license-pending'], `${path}.status`);
    timestampAt(permission.checkedAt, now, evaluatedAt, `${path}.checkedAt`);
    text(permission.reason, `${path}.reason`);
    refs(permission.sourceRefs, catalogue, `${path}.sourceRefs`);
    textArray(permission.allowedUses, `${path}.allowedUses`, 0);
    textArray(permission.excludedUses, `${path}.excludedUses`);
    if (permission.networkEnabled !== false) throw new TypeError(`${path}.networkEnabled must be false.`);
  });
}

function checkContext(context, catalogue, now) {
  const path = 'context';
  keys(context, ['registry', 'status', 'verifiedAt', 'generatedAt', 'series', 'sourceHealth', 'provenance', 'disclosures', 'selection', 'lastError'], ['registry', 'status', 'verifiedAt', 'generatedAt', 'series', 'sourceHealth', 'provenance', 'disclosures', 'selection', 'lastError'], path);
  if (context.registry !== 'pointcast.business-feels/v1') throw new RangeError('context.registry is unsupported.');
  oneOf(context.status, ['snapshot', 'stale', 'unavailable'], 'context.status');
  timestamp(context.generatedAt, now, 'context.generatedAt');
  const evaluatedAt = context.generatedAt;
  textArray(context.disclosures, 'context.disclosures');
  textArray(context.selection, 'context.selection', 5, 5);
  sameSet(context.selection, Object.keys(SERIES_SOURCES), 'context.selection');
  errorRecord(context.lastError, now, 'context.lastError');
  errorRecord(context.lastError, evaluatedAt, 'context.lastError');
  object(context.provenance, 'context.provenance');
  array(context.provenance.files, 'context.provenance.files', 0, LIMITS.maxProvenanceFiles);
  if (context.provenance.evidence !== undefined) text(context.provenance.evidence, 'context.provenance.evidence');
  if (context.provenance.verificationDate !== undefined) dateAt(context.provenance.verificationDate, now, evaluatedAt, 'context.provenance.verificationDate');
  if (context.status === 'unavailable') {
    if (context.verifiedAt !== null || context.lastError === null
        || !Array.isArray(context.series) || context.series.length !== 0
        || !Array.isArray(context.sourceHealth) || context.sourceHealth.length !== 0
        || context.provenance.files.length !== 0) {
      throw new RangeError('Unavailable context must retain only an explicit dated failure, disclosures, fixed selection and empty evidence.');
    }
    return;
  }
  timestampAt(context.verifiedAt, now, evaluatedAt, 'context.verifiedAt');
  if (Date.parse(context.verifiedAt) > Date.parse(context.generatedAt)) throw new RangeError('context.verifiedAt cannot follow its generation time.');
  text(context.provenance.evidence, 'context.provenance.evidence');
  dateAt(context.provenance.verificationDate, now, evaluatedAt, 'context.provenance.verificationDate');
  array(context.provenance.files, 'context.provenance.files', 1, LIMITS.maxProvenanceFiles).forEach((file, index) => {
    const item = `context.provenance.files[${index}]`;
    object(file, item);
    text(file.file, `${item}.file`, 500);
    integer(file.bytes, 0, Number.MAX_SAFE_INTEGER, `${item}.bytes`);
    if (typeof file.sha256 !== 'string' || !/^[a-f0-9]{64}$/i.test(file.sha256)) throw new TypeError(`${item}.sha256 must be a SHA-256 hex digest.`);
  });
  array(context.sourceHealth, 'context.sourceHealth', 3, 3);
  sameSet([...uniqueIds(context.sourceHealth, 'context.sourceHealth')], CONTEXT_SOURCE_IDS, 'context.sourceHealth');
  context.sourceHealth.forEach((source, index) => {
    const item = `context.sourceHealth[${index}]`;
    const canonical = catalogue?.get(`context:${source.id}`);
    if (catalogue && (!canonical || canonical.canonicalRegistry !== context.registry)) throw new RangeError(`${item} lacks its canonical catalog alias.`);
    if (canonical && canonical.url !== source.sourceUrl) throw new RangeError(`${item} source URL does not match its canonical catalog alias.`);
    for (const field of ['title', 'frequency', 'reason']) text(source[field], `${item}.${field}`);
    httpsUrl(source.sourceUrl, `${item}.sourceUrl`);
    httpsUrl(source.licenseUrl, `${item}.licenseUrl`);
    oneOf(source.status, STATUSES, `${item}.status`);
    for (const field of ['fetchedAt', 'lastSuccessAt', 'lastAttemptAt']) timestampAt(source[field], now, evaluatedAt, `${item}.${field}`, true);
    errorRecord(source.lastError, now, `${item}.lastError`);
    errorRecord(source.lastError, evaluatedAt, `${item}.lastError`);
    if (source.lastSuccessAt && source.lastAttemptAt && Date.parse(source.lastSuccessAt) > Date.parse(source.lastAttemptAt)) throw new RangeError(`${item}.lastSuccessAt cannot follow lastAttemptAt.`);
    if (source.lastError && ['snapshot', 'fresh'].includes(source.status)) throw new RangeError(`${item} cannot label a retained failure current.`);
    if (['snapshot', 'fresh'].includes(source.status) && (!source.fetchedAt || !source.lastSuccessAt)) throw new RangeError(`${item} requires dated successful evidence for its status.`);
    finite(source.cacheSeconds, `${item}.cacheSeconds`);
    if (source.cacheSeconds < 0) throw new RangeError(`${item}.cacheSeconds must be nonnegative.`);
    if (typeof source.runtimeEnabled !== 'boolean') throw new TypeError(`${item}.runtimeEnabled must preserve a boolean.`);
    oneOf(source.delivery, ['snapshot', 'runtime', 'disabled'], `${item}.delivery`);
  });
  array(context.series, 'context.series', 5, 5);
  sameSet([...uniqueIds(context.series, 'context.series')], Object.keys(SERIES_SOURCES), 'context.series');
  context.series.forEach((series, index) => {
    const item = `context.series[${index}]`;
    if (series.sourceId !== SERIES_SOURCES[series.id]) throw new RangeError(`${item}.sourceId does not match the canonical selected series.`);
    if (series.category !== SERIES_CATEGORIES[series.id]) throw new RangeError(`${item}.category does not match its fixed canonical series.`);
    for (const field of ['title', 'unit', 'frequency', 'category', 'context', 'drivers', 'matters']) text(series[field], `${item}.${field}`);
    httpsUrl(series.sourceUrl, `${item}.sourceUrl`);
    oneOf(series.status, STATUSES, `${item}.status`);
    oneOf(series.delivery, ['snapshot', 'runtime', 'disabled'], `${item}.delivery`);
    if (series.value !== null) finite(series.value, `${item}.value`);
    if (series.observationDate !== null) dateAt(series.observationDate, now, evaluatedAt, `${item}.observationDate`);
    if (series.value !== null && series.observationDate === null) throw new RangeError(`${item} cannot have a value without an observation date.`);
    for (const field of ['fetchedAt', 'lastSuccessAt']) timestampAt(series[field], now, evaluatedAt, `${item}.${field}`, true);
    range(series.staleAfterDays, Number.MIN_VALUE, 365, `${item}.staleAfterDays`);
    if (series.releaseDate !== undefined) dateAt(series.releaseDate, now, evaluatedAt, `${item}.releaseDate`);
    if (series.preliminary !== undefined && typeof series.preliminary !== 'boolean') throw new TypeError(`${item}.preliminary must be boolean.`);
    if (series.dateMeaning !== undefined) text(series.dateMeaning, `${item}.dateMeaning`);
    const history = array(series.history, `${item}.history`, 0, LIMITS.maxHistoryPoints);
    let previous = '';
    history.forEach((row, rowIndex) => {
      object(row, `${item}.history[${rowIndex}]`);
      dateAt(row.date, now, evaluatedAt, `${item}.history[${rowIndex}].date`);
      finite(row.value, `${item}.history[${rowIndex}].value`);
      if (row.date <= previous) throw new RangeError(`${item}.history must use distinct ascending observation dates.`);
      if (row.preliminary !== undefined && typeof row.preliminary !== 'boolean') throw new TypeError(`${item}.history preliminary must be boolean.`);
      previous = row.date;
    });
    // Canonical Fed policy has no history; Treasury/BLS include their latest row.
    if (series.value !== null && ((series.sourceId !== 'fed' && history.length === 0)
        || (history.length > 0 && (history.at(-1).date !== series.observationDate || history.at(-1).value !== series.value)))) {
      throw new RangeError(`${item} headline date/value must match its latest canonical history.`);
    }
    const source = context.sourceHealth.find((entry) => entry.id === series.sourceId);
    const ageDate = series.id === 'fed-target-upper' ? series.lastSuccessAt : series.observationDate;
    const ageDays = ageDate ? Math.max(0, (Date.parse(evaluatedAt) - Date.parse(ageDate)) / 86_400_000) : Infinity;
    const expectedStatus = series.value === null || series.observationDate === null ? 'unavailable'
      : source.lastError || ageDays > series.staleAfterDays ? 'stale'
        : series.delivery === 'runtime' ? 'fresh' : 'snapshot';
    if (series.status !== expectedStatus) throw new RangeError(`${item}.status conflicts with its dated observation or retained source failure.`);
  });
  if (!context.series.some((series) => series.value !== null)) throw new RangeError('Context with no usable observations must use the explicit unavailable branch.');
  for (const source of context.sourceHealth) {
    const usable = context.series.some((series) => series.sourceId === source.id && series.value !== null);
    if (source.status === 'unavailable' && usable) throw new RangeError('Source health cannot conceal retained usable observations as unavailable.');
  }
  const hasStaleEvidence = context.lastError || context.series.some((series) => series.status === 'stale')
    || context.sourceHealth.some((source) => source.status === 'stale' || source.lastError);
  const hasIncompleteEvidence = context.series.some((series) => series.status === 'unavailable' || series.status === 'setup-required')
    || context.sourceHealth.some((source) => source.status === 'unavailable' || source.status === 'setup-required');
  if (context.status === 'snapshot' && (hasStaleEvidence || hasIncompleteEvidence)) throw new RangeError('context cannot label retained stale, incomplete or failed evidence as a clean snapshot.');
}

/** Intrinsic canonical-context check; an optional catalog adds alias checking. */
export function validateContext(context, sourceCatalog = null, now = new Date()) {
  nowMillis(now);
  boundedJson(context);
  const catalogue = sourceCatalog === null ? null : validateCatalog({ sourceCatalog }, now);
  checkContext(context, catalogue, now);
  return true;
}

function validateFixture(fixture, catalogue, now, evaluatedAt) {
  keys(fixture, ['id', 'mode', 'sourceRef', 'observedAt', 'event', 'sentiment', 'market', 'forecast', 'provenance', 'disclosures'], ['id', 'mode', 'sourceRef', 'observedAt', 'event', 'sentiment', 'market', 'forecast', 'provenance', 'disclosures'], 'fixture');
  text(fixture.id, 'fixture.id', 100);
  if (fixture.mode !== 'synthetic' || fixture.sourceRef !== 'synthetic-fixture') throw new RangeError('fixture must use the synthetic-fixture reference and mode.');
  if (catalogue.get(fixture.sourceRef)?.kind !== 'original-synthetic') throw new RangeError('fixture lacks original synthetic provenance in the catalog.');
  timestampAt(fixture.observedAt, now, evaluatedAt, 'fixture.observedAt');
  keys(fixture.event, ['question', 'resolutionRule', 'windowEnd'], ['question', 'resolutionRule'], 'fixture.event');
  text(fixture.event.question, 'fixture.event.question');
  text(fixture.event.resolutionRule, 'fixture.event.resolutionRule');
  // A future resolution window is a scenario definition, not future evidence.
  if (fixture.event.windowEnd !== undefined) timestamp(fixture.event.windowEnd, '9999-12-31T23:59:59Z', 'fixture.event.windowEnd');
  keys(fixture.sentiment, ['positive', 'negative', 'neutral', 'method', 'sampling'], ['positive', 'negative', 'neutral', 'method', 'sampling'], 'fixture.sentiment');
  sentimentBalance(fixture.sentiment);
  text(fixture.sentiment.method, 'fixture.sentiment.method');
  text(fixture.sentiment.sampling, 'fixture.sentiment.sampling');
  keys(fixture.market, ['bid', 'ask', 'availableQuantity', 'observedAt', 'unit'], ['bid', 'ask', 'availableQuantity', 'observedAt', 'unit'], 'fixture.market');
  priceContext(fixture.market, now);
  timestamp(fixture.market.observedAt, evaluatedAt, 'fixture.market.observedAt');
  if (fixture.market.unit !== 'USD per $1 hypothetical payout') throw new RangeError('fixture.market.unit must preserve the synthetic payout unit.');
  if (Date.parse(fixture.market.observedAt) > Date.parse(fixture.observedAt)) throw new RangeError('fixture market observation cannot follow its comparison timestamp.');
  keys(fixture.forecast, ['probability', 'basis'], ['probability', 'basis'], 'fixture.forecast');
  range(fixture.forecast.probability, 0, 1, 'fixture.forecast.probability');
  text(fixture.forecast.basis, 'fixture.forecast.basis');
  keys(fixture.provenance, ['kind', 'externalDataUsed'], ['kind', 'externalDataUsed'], 'fixture.provenance');
  if (fixture.provenance.kind !== 'original-synthetic' || fixture.provenance.externalDataUsed !== false) throw new RangeError('fixture provenance must exclude external data.');
  textArray(fixture.disclosures, 'fixture.disclosures');
}

/**
 * Validate a bounded private packet and its internal source references. Return
 * true on success; throw a field-specific error on failure. No input is mutated.
 * Stored states describe packet/context generation time. Supplied now only
 * checks future evidence; it does not make a saved snapshot newly verified.
 * Extra fields are allowed only in preserved canonical context evidence records.
 */
export function validatePacket(packet, now = new Date()) {
  nowMillis(now);
  boundedJson(packet);
  keys(packet, ['schemaVersion', 'generatedAt', 'verifiedAt', 'releaseState', 'networkEnabled', 'codeLicense', 'sourceCatalog', 'rules', 'permissions', 'context', 'fixture', 'scenarios'], ['schemaVersion', 'generatedAt', 'verifiedAt', 'releaseState', 'networkEnabled', 'codeLicense', 'sourceCatalog', 'rules', 'permissions', 'context', 'fixture', 'scenarios'], 'packet');
  if (packet.schemaVersion !== SCHEMA_VERSION || packet.releaseState !== 'private-prototype'
      || packet.networkEnabled !== false || packet.codeLicense !== 'pending-owner-approval') {
    throw new RangeError('packet must preserve the private, zero-network, pending-license envelope.');
  }
  timestamp(packet.generatedAt, now, 'generatedAt');
  timestamp(packet.verifiedAt, now, 'verifiedAt');
  if (Date.parse(packet.verifiedAt) > Date.parse(packet.generatedAt)) throw new RangeError('verifiedAt cannot follow generatedAt.');
  const catalogue = validateCatalog(packet, now);
  validateCatalog(packet, packet.generatedAt);
  validateRules(packet, catalogue, now, packet.generatedAt);
  validatePermissions(packet, catalogue, now, packet.generatedAt);
  timestamp(packet.context.generatedAt, packet.generatedAt, 'context.generatedAt');
  checkContext(packet.context, catalogue, now);
  validateFixture(packet.fixture, catalogue, now, packet.generatedAt);
  const scenarios = array(packet.scenarios, 'scenarios', 1, LIMITS.maxScenarios);
  uniqueIds(scenarios, 'scenarios');
  scenarios.forEach((scenario, index) => {
    const path = `scenarios[${index}]`;
    const fields = ['id', 'title', 'description', 'triggers', 'uncertainty', 'exercise'];
    keys(scenario, fields, fields, path);
    fields.forEach((field) => text(scenario[field], `${path}.${field}`));
  });
  return true;
}
