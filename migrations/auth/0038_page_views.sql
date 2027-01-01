-- Page views by site, UTC day and page (src/lib/page-views.mjs). A number, and nothing about who. The first
-- view makes this table by itself, so applying this by hand is not required. Keep in step with SCHEMA in that file.
CREATE TABLE IF NOT EXISTS page_views (
  site TEXT NOT NULL,
  day TEXT NOT NULL,
  path TEXT NOT NULL,
  views INTEGER NOT NULL,
  PRIMARY KEY (site, day, path)
) WITHOUT ROWID;
