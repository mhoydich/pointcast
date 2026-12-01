/** Insert once per Pacific day, including when several workers accept the same name. */
export async function saveVisits(db, visits, now, ttl) {
  const rows = visits.map(visit => ({ key: visit.name.toLowerCase(), visit }));
  const payload = JSON.stringify(rows);
  const day = visits[0].date;
  const insert = db.prepare(`
    INSERT INTO front_desk_visits(day, kind, name_key, level, expires_ms, visit_json)
    SELECT ?, json_extract(value,'$.visit.kind'), json_extract(value,'$.key'),
           json_extract(value,'$.visit.level'), ?, json_extract(value,'$.visit')
    FROM json_each(?) WHERE 1
    ON CONFLICT(day, kind, name_key) DO NOTHING
  `).bind(day, now + ttl, payload);
  // Read the stored winners inside the same transaction, in caller order.
  const read = db.prepare(`
    SELECT v.visit_json FROM json_each(?) AS i
    JOIN front_desk_visits AS v ON v.day = ?
      AND v.kind = json_extract(i.value,'$.visit.kind') AND v.name_key = json_extract(i.value,'$.key')
    ORDER BY CAST(i.key AS INTEGER)
  `).bind(payload, day);
  const clean = db.prepare(`
    DELETE FROM front_desk_visits WHERE seq IN (
      SELECT seq FROM front_desk_visits WHERE expires_ms <= ? ORDER BY expires_ms LIMIT ?
    )
  `).bind(now, visits.length + 100);
  const [, , result] = await db.batch([clean, insert, read]);
  return result.results.map((row, i) => {
    const visit = JSON.parse(row.visit_json);
    return { repeat: visit.receipt.id !== visits[i].receipt.id, visit };
  });
}

/** Full counts plus a keyset page. A single read transaction keeps the two consistent. */
export async function readSqlPage(db, day, now, before, counts) {
  const pageSize = 200;
  const where = before == null ? '' : 'AND seq < ?';
  const args = before == null ? [day, now] : [day, now, before];
  const [totals, page] = await db.batch([
    db.prepare(`
      SELECT kind, level, count(*) AS n FROM front_desk_visits
      WHERE day = ? AND expires_ms > ? GROUP BY kind, level
    `).bind(day, now),
    db.prepare(`
      SELECT seq, visit_json FROM front_desk_visits WHERE day = ? AND expires_ms > ?
      ${where} ORDER BY seq DESC LIMIT ?
    `).bind(...args, pageSize + 1)
  ]);
  for (const { kind, level, n } of totals.results) {
    counts.all += n;
    counts[kind] += n;
    counts.levels[level] += n;
  }
  const nextBefore = page.results.length > pageSize ? page.results[pageSize - 1].seq : null;
  return { counts, visitors: page.results.slice(0, pageSize).map(row => JSON.parse(row.visit_json)), nextBefore };
}
