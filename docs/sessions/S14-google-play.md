# Session 14: Google Play

**Status:** planned. Branch and pull request: filled in when the session runs. Runs at least three weeks before sign-up opens (the closed test takes 14 days).

**What people can do after it:** Install Feast Planner from the Google Play Store on Android; delete your account in Settings or on the web; block a person or family; read the privacy policy.

**Behind the scenes:** A GitHub Action that builds the Android package; `/.well-known/assetlinks.json` on the Worker; the reviewer code on `/ops`; the store listing text, data-safety and content-rating answers, screenshots and graphics; the Play steps in `docs/setup.md`.

**Read for this session** (nothing else unless one of these points to it):
- `docs/plan/15-app-stores.md`
- `docs/plan/10-privacy.md`
- `docs/plan/decisions.md`, searching for the words above, not reading it all

**Prototype screens it touches:** Settings (Delete your account, Privacy policy), the delete page, Block on people, posts and messages, `/ops` (reviewer code).

**Jen's steps:** Open a Google Play Developer account ($25 once, ID check); send Claude the SHA-256 fingerprint from Play Console → **Setup** → **App integrity**; upload the package from GitHub; fill in the listing from Claude's text; run the closed test with at least 12 testers for 14 days; then publish. All clicks, written out in `docs/setup.md`.

**Done when:** the prototype and the app match on every screen above (CLAUDE.md rule 3, when Jen asks), the tests pass, the package installs and opens without a browser bar on an Android phone, `README.md` lists what families can now do, and `docs/log/S14.md` is written.
