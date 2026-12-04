// Session 0: the switches Jen sets on /ops, and the Worker's own daily counts for the free
// allowances (docs/plan/11-architecture.md). Counts only, never anyone's records.
export default `
CREATE TABLE IF NOT EXISTS settings (
  k TEXT PRIMARY KEY,        -- 'signup_open': '1' lets anyone sign up; otherwise only with a family or group code
  v TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
INSERT OR IGNORE INTO settings (k, v, updated_at) VALUES ('signup_open', '0', 0);

CREATE TABLE IF NOT EXISTS usage_daily (
  day TEXT NOT NULL,         -- 'YYYY-MM-DD', UTC, as Cloudflare counts its daily allowances
  what TEXT NOT NULL,        -- 'api_requests', later 'emails', 'map_tiles', ...
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, what)
);
`;
