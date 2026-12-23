-- The X desk (docs/x-desk.md). The Functions also create these on first use, so applying
-- this by hand is not required. Keep in step with functions/_lib/x-desk-store.mjs.
CREATE TABLE IF NOT EXISTS x_desk_state (
    k TEXT PRIMARY KEY,
    v TEXT NOT NULL,
    expires_at INTEGER NOT NULL
  );

CREATE TABLE IF NOT EXISTS x_desk_items (
    id TEXT PRIMARY KEY,
    reply_to TEXT UNIQUE,
    state TEXT NOT NULL,
    posted_id TEXT,
    fingerprint TEXT,
    tries INTEGER NOT NULL DEFAULT 0,
    at INTEGER NOT NULL
  );
