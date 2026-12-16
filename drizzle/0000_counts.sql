CREATE TABLE IF NOT EXISTS counters (
 day TEXT NOT NULL, service TEXT NOT NULL, kind TEXT NOT NULL, total INTEGER NOT NULL DEFAULT 0,
 PRIMARY KEY (day,service,kind)
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS throttle (
 key TEXT PRIMARY KEY, expires INTEGER NOT NULL, hits INTEGER NOT NULL DEFAULT 1
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS accepted (
 id TEXT PRIMARY KEY, expires INTEGER NOT NULL
);