# Review 02: Catalog, sites and site coordinators

**Status:** in progress (Dec 4). Prototype only (decision 46): nothing is built in the app.

**The feature:** Pick a Feast site; its days, hall, services and speakers; hotels, places and things to do; save, suggest and rate; the group's shared stay; the admin page with Jen's Sites tab and naming a site coordinator; **Open COGWA Events** and the links to COGWA's registration, payment and hotel pages (decision 48); the site's **Facebook group** link (decision 50).

**Views to show:** a family member, a site coordinator (their admin page, their sites only), Jen (the full admin page).

**Start with (left from Dec 4):** build the decided links (decisions 48, 50): **Open COGWA Events** and **Facebook group** on the Feast site page, **Open COGWA Events** on services and church activities, **From COGWA** links (registration, hotel, payment, parking), and **Site links** on the admin page's Catalog tab. Also add a **Directions** button (decision 64) to each place, the Feast site's hall, services and church activities. Then ask Jen: should Settings show an **Admin** tile for her and site coordinators (today the admin page is reached only from the prototype's top menu)? Then: who picks the Feast site, per family (recommended), per person or per group?

**Read for this review** (nothing else unless one of these points to it):
- `docs/plan/04-catalog.md`
- `docs/plan/decisions.md`, searching for the words above, not reading it all
- `docs/design/README.md`

**How it runs:**
1. Open the prototype and click through this feature from each view above. Note what the plan says that the prototype doesn't show yet, and anything that breaks CLAUDE.md rule 4, including side-by-side fields that don't line up (4.5), any tap that makes the screen jump or clears a box (4.6) and any wording an entry-level corporate manager wouldn't use (4.4: "Estimated cost:", "Per adult", not "About how much each?").
2. Ask Jen one question at a time, each with a recommended answer (CLAUDE.md rule 5). Write each answer into `decisions.md` and the plan file.
3. Build each answer into the prototype: every screen, button, word, empty state and toast, for every view above. Keep everything else the prototype already shows.
4. Rebuild, click through in a browser at phone width, and republish "Feast Planner Prototype" on claude.ai. Add this review's screens to `tools/widths.cjs` as R02 and run it: every screen at 320, 360, 375, 390, 412 and 430px with nothing past the edge, no cut-off text and side-by-side fields lined up (CLAUDE.md rule 3 and 4.5). Fix every problem.

**Done when:** Jen OKs the feature in the prototype and asks for the pull request (CLAUDE.md rule 3), and `docs/log/R02.md` is written.
