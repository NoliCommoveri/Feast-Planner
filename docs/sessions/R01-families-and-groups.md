# Review 01: Families and groups

**Status:** done; Jen OK'd it Dec 4. Pull request #4, waiting on Jen's merge. Prototype only (decision 46): nothing is built in the app.

**The feature:** Setting up: Start a family, Who's in your family, Invite your family, Join a family, Start a group, Invite families, Join a group (the prototype's Sign up, steps 5 and 6); start or join a family; full and limited access; kids and people without accounts; leave or remove; start or join a group; organizers; the housing setting; Send to.

**Views to show:** a family member in another family of the group (not the organizer), the group organizer, a limited-access adult. The prototype's whose-phone switch has only Jen's family today, so add a phone for an adult in another family of the group.

**Read for this review** (nothing else unless one of these points to it):
- `docs/plan/02-families-and-groups.md`
- `docs/plan/decisions.md`, searching for the words above, not reading it all
- `docs/design/README.md`

**How it runs:**
1. Open the prototype and click through this feature from each view above. Note what the plan says that the prototype doesn't show yet, and anything that breaks CLAUDE.md rule 4, including side-by-side fields that don't line up (4.5), any tap that makes the screen jump or clears a box (4.6) and any wording an entry-level corporate manager wouldn't use (4.4: "Estimated cost:", "Per adult", not "About how much each?").
2. Ask Jen one question at a time, each with a recommended answer (CLAUDE.md rule 5). Write each answer into `decisions.md` and the plan file.
3. Build each answer into the prototype: every screen, button, word, empty state and toast, for every view above. Keep everything else the prototype already shows.
4. Rebuild, click through in a browser at phone width, and republish "Feast Planner Prototype" on claude.ai. Add this review's screens to `tools/widths.cjs` as R01 and run it: every screen at 320, 360, 375, 390, 412 and 430px with nothing past the edge, no cut-off text and side-by-side fields lined up (CLAUDE.md rule 3 and 4.5). Fix every problem.

**Done when:** Jen OKs the feature in the prototype and asks for the pull request (CLAUDE.md rule 3), and `docs/log/R01.md` is written.
