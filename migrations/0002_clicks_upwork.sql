-- Adds 'upwork' to the /go/ targets. SQLite cannot change a CHECK, so the table is rebuilt
-- and every existing row is copied over.
CREATE TABLE clicks_new (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  target TEXT NOT NULL CHECK (target IN ('cv', 'email', 'linkedin', 'github', 'upwork')),
  page TEXT NOT NULL,
  referrer_host TEXT NOT NULL DEFAULT '',
  ai_source TEXT NOT NULL DEFAULT ''
);

INSERT INTO clicks_new (id, created_at, target, page, referrer_host, ai_source)
SELECT id, created_at, target, page, referrer_host, ai_source FROM clicks;

DROP TABLE clicks;
ALTER TABLE clicks_new RENAME TO clicks;
CREATE INDEX clicks_created ON clicks (created_at);
