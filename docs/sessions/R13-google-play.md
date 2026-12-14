# Review 13: What Google Play requires

**Status:** planned. Prototype only (decision 46): nothing is built in the app.

**The feature:** Delete your account (in Settings, and the web page for someone not signed in), and what happens to the family, a kid and a group they organize; Block a person or family beside Report; the privacy policy page; the reviewer code on `/ops`.

**Views to show:** a family member, a parent with kids, a group organizer, someone not signed in, Jen (`/ops`).

**Read for this review** (nothing else unless one of these points to it):
- `docs/plan/15-app-stores.md`
- `docs/plan/10-privacy.md`
- `docs/plan/07-social.md` (Report and Hide, where Block goes beside them)
- `docs/plan/decisions.md`, searching for the words above, not reading it all
- `docs/design/README.md`

**How it runs:**
1. Open the prototype and click through this feature from each view above. Note what the plan says that the prototype doesn't show yet, and anything that breaks CLAUDE.md rule 4, including side-by-side fields that don't line up (4.5), any tap that makes the screen jump or clears a box (4.6) and any wording an entry-level corporate manager wouldn't use (4.4: "Estimated cost:", "Per adult", not "About how much each?").
2. Ask Jen one question at a time, each with a recommended answer (CLAUDE.md rule 5), starting with the open questions in the plan file. Write each answer into `decisions.md` and the plan file.
3. Build each answer into the prototype: every screen, button, word, empty state and toast, for every view above. Keep everything else the prototype already shows.
4. Rebuild, click through in a browser at phone width, and republish "Feast Planner Prototype" on claude.ai. Add this review's screens to `tools/widths.cjs` as R13 and run it: every screen at 320, 360, 375, 390, 412 and 430px with nothing past the edge, no cut-off text and side-by-side fields lined up (CLAUDE.md rule 3 and 4.5). Fix every problem.

**Done when:** Jen OKs the feature in the prototype and asks for the pull request (CLAUDE.md rule 3), and `docs/log/R13.md` is written.
