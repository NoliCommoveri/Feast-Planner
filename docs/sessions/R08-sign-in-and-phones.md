# Review 08: Sign up, phones, recovery and Let them in

**Status:** planned. Prototype only (decision 46): nothing is built in the app.

**The feature:** Sign up with an email link or code; fingerprint or PIN; the recovery sheet; adding a phone; Let them in; joining with a family or group code.

**Views to show:** someone new with a code, a family member letting someone back in.

**Read for this review** (nothing else unless one of these points to it):
- `docs/plan/01-sign-in.md`
- `docs/plan/10-privacy.md`
- `docs/plan/decisions.md`, searching for the words above, not reading it all
- `docs/design/README.md`

**How it runs:**
1. Open the prototype and click through this feature from each view above. Note what the plan says that the prototype doesn't show yet, and anything that breaks CLAUDE.md rule 4, including side-by-side fields that don't line up (4.5), any tap that makes the screen jump or clears a box (4.6) and any wording an entry-level corporate manager wouldn't use (4.4: "Estimated cost:", "Per adult", not "About how much each?").
2. Ask Jen one question at a time, each with a recommended answer (CLAUDE.md rule 5). Write each answer into `decisions.md` and the plan file.
3. Build each answer into the prototype: every screen, button, word, empty state and toast, for every view above. Keep everything else the prototype already shows.
4. Rebuild, click through in a browser at phone width, and republish "Feast Planner Prototype" on claude.ai. Add this review's screens to `tools/widths.cjs` as R08 and run it: every screen at 320, 360, 375, 390, 412 and 430px with nothing past the edge, no cut-off text and side-by-side fields lined up (CLAUDE.md rule 3 and 4.5). Fix every problem.

**Done when:** Jen OKs the feature in the prototype and asks for the pull request (CLAUDE.md rule 3), and `docs/log/R08.md` is written.
