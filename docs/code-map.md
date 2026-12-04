# Code map

One line per folder or file that matters. Keep it current as code is added.

| Path | What it is |
|---|---|
| `public/theme.css` | Navy and gold theme, shared by the prototype and the app |
| `public/js/icons.js` | Outline icons, shared by the prototype and the app |
| `public/js/core/format.js` | Dates, times and money as the app writes them ("Sat, Oct 16", "9:30 AM", "$1,240") |
| `public/js/core/going.js` | Who's going: counts by adults and kids' age bands |
| `public/js/core/{dates,holydays,families,tithes,pay,recurrence,feast,study,bible,feel,weight,merge,hlc,crypto,keyring,photos,cogwa}.js` | Copied from Lifehack unchanged; kept in step (CLAUDE.md 1d) |
| `public/index.html` | Sends the address to the prototype until the app's first screens exist (session 1) |
| `public/prototype/` | The clickable prototype: `proto.js`, `proto.css`; `build.mjs` builds `index.html` and `artifact.html` (on claude.ai as "Feast Planner Prototype", https://claude.ai/artifact/GU9WNeLm759guBTHFrUEjb) |
| `wrangler.jsonc` | The Worker's settings; D1 and R2 go here once Jen sends the database ID |
| `worker/src/index.js` | The Worker: `/ops`, `/api/*` (only `/api/health` so far), the files in `public/` |
| `worker/src/gate.js`, `migrate.js`, `lib/sql.js`, `lib/util.js` | Migrations that apply themselves, all or nothing (copied from Lifehack) |
| `worker/src/migrations/` | Numbered migrations plus `index.js`; never edit a shipped one |
| `worker/src/ops.js` | `/ops`: migrations, health, free allowances (amber at 70%), sign-up switch; no scripts |
| `worker/src/usage.js` | The Worker's daily counts for the free allowances |
| `tools/lifehack-drift.mjs` | Compares the copied Lifehack rule files with Lifehack's (the weekly Action runs it) |
| `.github/workflows/` | `test.yml` (every push), `lifehack-drift.yml` (Mondays; opens an issue on a difference) |
| `tests/` | `node --test`; the Lifehack rule tests, trimmed to the rules (their screen tests stay in Lifehack) |
