-- Isolate Watch purchases from the older paid_action_intents action allowlist.
CREATE TABLE paddle_watch_intents (
  id TEXT PRIMARY KEY,
  action TEXT NOT NULL CHECK (action IN ('oracle', 'oracle-base')),
  idempotency_key TEXT NOT NULL,
  request_hash TEXT NOT NULL CHECK (length(request_hash) = 64),
  request_json TEXT NOT NULL CHECK (json_valid(request_json)),
  status TEXT NOT NULL CHECK (status IN (
    'created', 'settling', 'settlement_ambiguous', 'settlement_failed',
    'settled', 'acting', 'action_failed', 'succeeded'
  )),
  capacity_key TEXT,
  settlement_json TEXT CHECK (settlement_json IS NULL OR json_valid(settlement_json)),
  result_json TEXT CHECK (result_json IS NULL OR json_valid(result_json)),
  error TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  tx_hash TEXT,
  agent_id TEXT,
  UNIQUE (action, idempotency_key)
);

CREATE UNIQUE INDEX paddle_watch_intents_tx_idx
  ON paddle_watch_intents(action, tx_hash) WHERE tx_hash IS NOT NULL;
