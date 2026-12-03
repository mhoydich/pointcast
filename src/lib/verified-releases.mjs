const ORIGIN = 'https://pointcast.xyz';
const RELEASE_PATH = /^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*[a-z0-9]+(?:-[a-z0-9]+)*\/?$/;
const EVIDENCE = /^https:\/\/github\.com\/mhoydich\/pointcast\/(?:actions\/runs|pull)\/[1-9][0-9]*$/;

function isCalendarDay(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const stamp = Date.parse(value + 'T00:00:00Z');
  return Number.isFinite(stamp) && new Date(stamp).toISOString().startsWith(value + 'T');
}

/**
 * The home's existing new-today ledger is the only source. Add evidence
 * and a concise public summary only after opening the route on production.
 * A GitHub merge alone does not count. Legacy rows without evidence stay
 * in the home register but are not presented as verified here.
 */
export function verifiedReleaseCatalog(rows) {
  const items = [];
  const seen = new Set();
  for (const row of rows) {
    if (!row || !EVIDENCE.test(row.evidence ?? '') || !row.summary?.trim()) continue;
    if (!isCalendarDay(row.date) || !RELEASE_PATH.test(row.link ?? '') || !row.title?.trim()) {
      throw new Error('Invalid verified release row: ' + (row.link ?? '<missing link>'));
    }
    const url = new URL(row.link, ORIGIN).href;
    const key = row.date + ' ' + url.replace(/\/$/, '');
    if (seen.has(key)) throw new Error('Duplicate verified release: ' + key);
    seen.add(key);
    items.push({ date: row.date, title: row.title, summary: row.summary, url, evidence: row.evidence });
  }
  return {
    version: 1,
    title: 'Verified PointCast releases',
    description: 'A curated log of public pages checked on PointCast production. Not a deploy feed or a list of merged pull requests.',
    url: ORIGIN + '/changes/',
    jsonUrl: ORIGIN + '/changes.json',
    timeZone: 'America/Los_Angeles',
    items: items.sort((a, b) => b.date.localeCompare(a.date)),
  };
}
