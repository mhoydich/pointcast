-- The Loom's record: every op, one row each (src/lib/loom/record.mjs). The first post makes this table by
-- itself, so applying this by hand is not required. Keep in step with SCHEMA in that file.
CREATE TABLE IF NOT EXISTS loom_ops (
  log_key TEXT NOT NULL,
  seq INTEGER NOT NULL,
  uid TEXT NOT NULL,
  address TEXT NOT NULL,
  title TEXT,
  op TEXT NOT NULL,
  PRIMARY KEY (log_key, seq),
  UNIQUE (log_key, uid)
);
