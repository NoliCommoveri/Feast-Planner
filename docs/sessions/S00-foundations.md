# Session 0: Foundations

**Status:** merged. Branch `ccr-8f7c52a8-7mwyld`.

**What people can do after it:** Open feast.immotus.app and click through the prototype: every planned screen, with Before / During the Feast and whose-phone switches.

**Behind the scenes:** The Worker serving the app and the prototype; D1 and R2 hooked up once Jen creates them; migrations that apply themselves; `/ops` with health and the sign-up switch; Lifehack rules and their tests copied in; tests and the Lifehack drift check in GitHub Actions; the docs layout.

**Read for this session** (nothing else unless one of these points to it):
- `docs/plan/11-architecture.md`
- `docs/plan/10-privacy.md`
- `docs/plan/decisions.md`, searching for the words above, not reading it all

**Prototype screens it touches:** All screens (it is the prototype).

**Jen's steps:** Create the database and the storage bucket, connect the repo to Cloudflare, add the `OPS_TOKEN` secret, attach the address (`docs/setup.md`), then merge.

**Done when:** the prototype and the app match on every screen above (CLAUDE.md rule 3, when Jen asks), no screen jumps or loses typed values on any tap (CLAUDE.md 4.6), the tests pass, `README.md` lists what families can now do, and `docs/log/S00.md` is written.
