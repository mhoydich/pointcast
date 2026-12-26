CREATE TABLE x402_standalone_pending (
  tx_hash TEXT PRIMARY KEY NOT NULL
    CHECK (length(tx_hash) = 66 AND substr(tx_hash, 1, 2) = '0x'
      AND substr(tx_hash, 3) NOT GLOB '*[^0-9a-f]*'),
  payer TEXT NOT NULL,
  amount_units TEXT NOT NULL,
  facilitator_status INTEGER NOT NULL CHECK (facilitator_status BETWEEN 200 AND 299),
  asset TEXT NOT NULL,
  pay_to TEXT NOT NULL,
  facilitator TEXT NOT NULL,
  mode TEXT NOT NULL CHECK (mode = 'live'),
  request_hash TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL CHECK (updated_at >= created_at),
  retry_at INTEGER NOT NULL DEFAULT 0,
  proof_token TEXT,
  receipt_json TEXT CHECK (receipt_json IS NULL OR json_valid(receipt_json)),
  CHECK (receipt_json IS NULL OR (proof_token IS NULL AND retry_at = 0))
);

CREATE TRIGGER x402_standalone_pending_immutable
BEFORE UPDATE OF tx_hash, payer, amount_units, facilitator_status, asset, pay_to,
  facilitator, mode, request_hash, created_at ON x402_standalone_pending
BEGIN
  SELECT RAISE(ABORT, 'x402 pending evidence is immutable');
END;

CREATE TRIGGER x402_standalone_pending_receipt_once
BEFORE UPDATE OF receipt_json ON x402_standalone_pending
WHEN OLD.receipt_json IS NOT NULL
BEGIN
  SELECT RAISE(ABORT, 'x402 pending receipt is write-once');
END;
