# Code map

One line per folder or file that matters. Keep it current as code is added.

| Path | What it is |
|---|---|
| `public/theme.css` | Navy and gold theme, shared by the prototype and the app |
| `public/js/icons.js` | Outline icons, shared by the prototype and the app |
| `public/js/core/format.js` | Dates, times and money as the app writes them ("Sat, Oct 16", "9:30 AM", "$1,240") |
| `public/js/core/going.js` | Who's going: counts by adults and kids' age bands |
| `public/js/core/{dates,holydays,families,tithes,pay,recurrence,feast,study,bible,feel,weight,merge,hlc,crypto,keyring,photos,cogwa}.js` | Copied from Lifehack unchanged; kept in step (CLAUDE.md 1d) |
| `public/prototype/` | The clickable prototype: `proto.js`, `proto.css`, `build.mjs` builds `index.html` and `artifact.html` |
| `tests/` | `node --test`; the Lifehack rule tests, trimmed to the rules (their screen tests stay in Lifehack) |
