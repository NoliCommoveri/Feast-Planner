// The ordered migration list (the KennelOS pattern, as in Lifehack). Adding a migration means
// adding a numbered file beside this one AND a line here.
//
// Rules (CLAUDE.md rule 1):
// - They apply by themselves on the first request after a deploy (gate.js). /ops shows them,
//   and its Apply pending re-runs one that failed. Jen never runs SQL.
// - Once a file has reached main it is shipped: forward-only and additive, and it is never
//   edited, not even a comment in it. Its checksum is how drift is found.
// - Each file's text is the SQL; lib/sql.js splits it into statements.
import settings from './0001_settings.js';

export const MIGRATIONS = [
  { id: '0001', name: 'settings', sql: settings },
];
