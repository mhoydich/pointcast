import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const AUTH_INIT_SQL = readFileSync(new URL('../../migrations/auth/0001_init.sql', import.meta.url), 'utf8');

// Real SQLite-backed Cloudflare D1 shim with PointCast's AUTH_DB auth tables initialized.
export function createSqliteD1() {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec('PRAGMA foreign_keys = ON');
  sqlite.exec(AUTH_INIT_SQL);

  function prepare(sql) {
    let bound = [];
    const stmt = {
      bind(...args) { bound = args; return stmt; },
      async run() {
        const res = sqlite.prepare(sql).run(...bound);
        return { success: true, meta: { changes: Number(res.changes ?? 0) } };
      },
      async first() {
        const row = sqlite.prepare(sql).get(...bound);
        return row ?? null;
      },
      async all() {
        const rows = sqlite.prepare(sql).all(...bound);
        return { results: rows };
      },
      _exec() {
        const compiled = sqlite.prepare(sql);
        if (/^\s*(SELECT|WITH)|RETURNING\b/i.test(sql)) {
          return { results: compiled.all(...bound) };
        }
        const res = compiled.run(...bound);
        return { results: [], meta: { changes: Number(res.changes ?? 0) } };
      },
    };
    return stmt;
  }

  return {
    sqlite,
    prepare,
    async batch(stmts) {
      sqlite.exec('BEGIN');
      try {
        const out = stmts.map((s) => s._exec());
        sqlite.exec('COMMIT');
        return out;
      } catch (err) {
        sqlite.exec('ROLLBACK');
        throw err;
      }
    },
  };
}

export function seedAuthUsers(db, userIds = ['ann', 'lee']) {
  const now = new Date().toISOString();
  const expiresAt = Date.now() + 300_000;
  for (const uid of userIds) {
    db.sqlite.prepare('INSERT INTO users (id, payload, created_at) VALUES (?, ?, ?)').run(
      uid,
      JSON.stringify({ userId: uid, identities: [] }),
      now,
    );
    db.sqlite.prepare('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)').run(
      uid,
      uid,
      expiresAt,
    );
  }
}
