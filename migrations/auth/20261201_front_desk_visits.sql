CREATE TABLE front_desk_visits (
  seq INTEGER PRIMARY KEY AUTOINCREMENT,
  day TEXT NOT NULL,
  kind TEXT NOT NULL,
  name_key TEXT NOT NULL,
  level TEXT NOT NULL,
  expires_ms INTEGER NOT NULL,
  visit_json TEXT NOT NULL,
  UNIQUE(day, kind, name_key)
);
CREATE INDEX front_desk_visits_page ON front_desk_visits(day, seq DESC);
CREATE INDEX front_desk_visits_counts ON front_desk_visits(day, expires_ms, kind, level);
CREATE INDEX front_desk_visits_expiry ON front_desk_visits(expires_ms);

CREATE TABLE IF NOT EXISTS front_desk_admission (
  client TEXT NOT NULL,
  lane TEXT NOT NULL,
  minute INTEGER NOT NULL,
  used INTEGER NOT NULL,
  PRIMARY KEY(client, lane)
);
CREATE INDEX IF NOT EXISTS front_desk_admission_minute ON front_desk_admission(minute);
