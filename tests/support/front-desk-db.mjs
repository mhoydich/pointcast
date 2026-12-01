import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';

const migration = new URL('../../migrations/auth/20261201_front_desk_visits.sql', import.meta.url);

// Runs the production statements against real SQLite with D1's atomic batch contract.
export function createDeskTestDb() {
  const sql = new DatabaseSync(':memory:');
  sql.exec(readFileSync(migration, 'utf8'));
  return {
    prepare(query) {
      return { bind(...args) {
        return {
          query, args,
          first: async () => sql.prepare(query).get(...args) ?? null,
          all: async () => ({ results: sql.prepare(query).all(...args) }),
          run: async () => ({ meta: sql.prepare(query).run(...args) }),
        };
      } };
    },
    async batch(statements) {
      sql.exec('BEGIN');
      try {
        const results = statements.map(({ query, args }) => ({ results: sql.prepare(query).all(...args) }));
        sql.exec('COMMIT');
        return results;
      } catch (err) {
        sql.exec('ROLLBACK');
        throw err;
      }
    },
    sql,
  };
}
