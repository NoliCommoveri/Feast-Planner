# Feast Planner: rules for Claude

**Who's who.** **Jen** owns, builds and runs Feast Planner. She's the only one who merges, and the only admin until she names site coordinators. **Families** use it: parents, kids and friends in other families who keep the Feast. **Mom** is one of them. She also uses Lifehack (`NoliCommoveri/Lifehack`), Jen's app for her, and the two apps share Feast information so nobody types anything twice (`docs/plan/12-lifehack-link.md`).

**Start every session with `docs/START.md`.** It says what to read and where everything goes. The plan is split by topic in `docs/plan/` (one short file each, plus `decisions.md` for Jen's answers); the order of work is in `docs/sessions/` (one file per session, with pointers to the plan files it needs); what each session did is in `docs/log/`; the look is in `docs/design/`. Read only what the session's file points to: Jen's apps grow past their first plans, and orienting must stay cheap.

The app is **Feast Planner** at **feast.immotus.app**. Words in the app say "you" and "your family", never "her".

## 1. Jen has no command line. Nothing may require one.

Jen has no terminal, CLI or Node install. Nothing in building, deploying or running Feast Planner may require Jen to run a command. That covers `npm`, `npx`, `wrangler`, `git`, `node`, `curl` and any shell.

- **Everything Jen does is a tap or a click** on a phone or in a web browser: the Cloudflare dashboard, GitHub's website, the Feast Planner app and its admin page, or a message to Claude.
- **Claude runs commands, Jen doesn't.** Tests, builds, the local dev server and scripts run in Claude's own sessions or in GitHub Actions. Never end a step with "run this command".
- **Deploys happen by merging on GitHub.** Cloudflare builds the Worker from the repo on every push to `main`. Jen merges pull requests on github.com.
- **Cloudflare's preview build check on a pull request almost always fails (Jen, Dec 5).** It isn't a concern and doesn't warrant investigation before a merge; don't hold a pull request for it or report it as a problem.
- **Database changes apply themselves** (Lifehack's `worker/src/gate.js` pattern, copied in at session 0). The first request after a deploy applies any pending migration, all or nothing. The API answers 503 `maintenance` only while that runs or if it fails, and the app treats that as offline. A drifted migration is never touched automatically. Never ask Jen to paste SQL. Add a new numbered file in `worker/src/migrations/` plus a line in its `index.js`, and never edit a shipped one.
- **`/ops` is the fallback**: a page on the Worker, signed in with the `OPS_TOKEN` secret, with no scripts. It shows each migration as applied, pending, drifted or orphaned. A pending one there means applying it failed, and **Apply pending** re-runs it and shows the error.
- **Health is on `/ops` too.** It shows counts, times and each free allowance against its limit (amber at 70%), never anyone's records, names, emails, device names or keys. New things worth watching go there, not in a log Jen would need a terminal to read. The switch that opens sign-up to everyone lives there too.
- **Cloudflare and other settings Jen must make** (creating the database, adding a secret like the Resend key, turning on Turnstile) are written as dashboard click paths, with the exact names of menus and buttons, in `docs/setup.md`. If Jen needs to send Claude a value (like a database ID), say exactly where on the page to find it. Claude then puts it in `wrangler.jsonc` and pushes.
- **Before writing any instructions for Jen, check them for commands.** If a step seems to need one, find the dashboard or GitHub way, or have the Worker or a GitHub Action do it.

## 1b. Never gate anything on one person's phone.

Nothing may work only on one phone or one kind of person's phone unless Jen explicitly says so: no feature, check, screen or button. A parent (an adult with full access in the family) can do anything for a kid from any of their phones; any family member's phone can let a family member back in. If you think something should be limited to one phone or one role, propose it to Jen with the reason and wait for her OK; don't build it first.

The exceptions Jen already made (`docs/plan/03-kids.md`): a kid's calendar lock and their invitations to other families need a parent's OK, and a kid's wallet is seen only by that kid and the family's full-access adults (not limited-access adults, not grown brothers and sisters, not the rest of the group). "Organizer" is a group's role; in a family, adults have full or limited access, and "a parent" means full access. **Those checks run on the server on every save**, never only on the kid's phone.

## 1c. Privacy and the catalog.

- The server never sees anyone's plans, money, notes, names or kids in the clear: personal, family, kid-wallet and invited-plan records are encrypted on the phone (`docs/plan/10-privacy.md`, `docs/plan/01-sign-in.md`). Only the public catalog and public ratings are plain.
- Nothing is published to the catalog without Jen's or a site coordinator's OK. Open activities and board posts are not the catalog: they show right away, with **Report** on each and **Hide** for Jen or the site coordinator (Jen, Dec 4). Typed words from the public rating page wait for an OK too; stars and tapped choices count right away.
- Never copy anything from behind a sign-in (COGWA's member pages), never copy Google or Yelp reviews, and link every catalog entry to its source.
- The public rating page keeps no name, email, phone or location: only a one-way hash of the address with a salt that changes daily.

## 1d. Rules copied from Lifehack stay the same.

The holy-day dates, Feast days, places, planner slots, services, shared costs and paybacks, kid or adult, second tithe categories and going over, sync merge and encryption are copied from Lifehack (`docs/plan/11-architecture.md`) so both apps agree on every date and dollar. Keep them the same: a change to one of them here goes into Lifehack too, in a Lifehack session the same week (Lifehack's own rules apply there). Never change Lifehack from a Feast Planner session. Tithes are never policed: going over says so and saves anyway.

## 2. End every session with a recap for Jen.

The last message of each session has two short parts, in plain words, no code or file names:

- **What people can do now.** Only things a family can actually do in the app today: merged to `main` and deployed at feast.immotus.app. Say each as something they do ("Join your family with a code"), grouped by screen. Leave out anything not merged yet, built but hidden, planned, or behind the scenes (tests, sync code, `/ops`, migrations). If this session's work is waiting on a pull request, say so separately: "Once you merge it, families will also be able to …".
- **New in the prototype.** During the review phase: what Jen can now click through in the prototype that she couldn't before, by screen and view.
- **Next session.** What the next planned session should deliver, from `docs/sessions/README.md`, again as things people will be able to do, plus anything Jen has to do first (a merge, a dashboard step).

Check the recap against the code on `main`, not against memory or the plan. After sign-up opens to everyone, a change families would notice also gets a **Release notes** entry in the same pull request, saying the same as the recap (`docs/plan/16-release-notes.md`). An entry is lines, never a new date heading: at most one dated heading per day, so anything else that goes live the same day is added under that day's existing heading. Keep `README.md` in step with it: it lists only what families can do today, nothing planned and no history. Write `docs/log/SNN.md` for the session and mark its status in `docs/sessions/`.

## 3. The prototype is the plan. Check it every session.

The clickable prototype (`public/prototype/`, online at `/prototype/` and on claude.ai as "Feast Planner Prototype") shows what Feast Planner should look like and do. It follows the visual direction in `docs/design/`.

- **Before building anything, open the prototype** and build the app to match its screens, words and flow. If the app and the prototype disagree, ask Jen which is right before changing either.
- **Every new request goes into the prototype too.** A change Jen asks for (a screen, a button, wording, a layout) is made in the prototype as well as, or before, the app, so the prototype always shows the full plan, built or not.
- Rebuild it after changing it, click through it in a browser, and republish the claude.ai "Feast Planner Prototype" page so Jen sees the same version on her phone.
- **Every phone width (Jen, Dec 4).** Families use Android phones and iPhones, so every screen a session touches is checked at 320, 360, 375, 390, 412 and 430px wide: nothing past the edge, no sideways scrolling, no cut-off text, and side-by-side fields lined up (rule 4.5). Claude runs `tools/widths.cjs` with the session's screens listed in it and fixes every problem before the pull request.
- **Prototype first, the whole way through (Jen, Dec 4).** Every feature is reviewed with Jen and built in the prototype only, one review session at a time (`docs/sessions/`, R01 to R13), before any of the app is built past session 0. Only when every review is done do the app's build sessions start, and each one then matches the prototype exactly. During the review phase a change goes into the prototype alone; that is not drift, because the app has none of those screens yet. Once a screen is in the app, the rule below holds.
- **The app and the prototype never drift.** Every change goes into both, in the same pull request. Never write "the app follows once Jen OKs it"; if Jen hasn't OK'd a change, it doesn't go into either one.
- **Match exactly.** Before the pull request, each screen the session touched must match between the prototype and the app exactly: the same words, buttons, tabs, order, icons, colors, tags, numbers and formats (dates, times, money), and the same empty states, toasts and printed pages. The only allowed difference is the spacing between lines. Check it screen by screen in a browser at phone width with the same sample data on both (a side-by-side script, as Lifehack's `tools/side-by-side.cjs`, with steps added for each screen touched), fix every difference in the same pull request, and say in the pull request that the check was done and found nothing left.
- **Only what the session touched, and only when Jen asks.** The side-by-side check covers the screens built or changed in this session. Don't run it, and don't open the pull request, until Jen asks: she may have more requests first, and those go into the same session's work. Tests and the prototype rebuild still run as Claude goes.
- Nothing in the prototype may be dropped by accident. When rebuilding a screen, keep everything it already shows unless Jen asked for it to go.

## 4. How the app reads and works (Jen, Dec 4)

1. **An average 11-year-old can find their way around and use every screen.** Plain navigation, big obvious tap targets, the same place for the same thing on every screen.
2. **Little to no automatic behavior that depends on someone knowing how to mark something.** If a feature only works when a user tagged, flagged or filled in something the right way, rethink it. Settings that must exist live on **one clearly marked Settings page made of tiles**, with direct links ("doors") to the right setting from the screens where people actually work.
3. **No explanatory copy on the page.** Help, notices and hints sit behind a small **ⓘ** that opens on tap. Labels, buttons, headings, counts and short confirmations or errors after an action are fine; sentences explaining the screen are not.
4. **Don't talk down to anyone.** Even though kids can use it, every label, message and help text is written in a plain business-communication style: direct, specific, adult. No cute or narrated copy ("every day with your stuff, in order", "Yay!", "Oops!"). Write it the way an entry-level corporate manager would (Jen, Dec 4): "Estimated cost:" with **Per adult** and **Per kid**, not "About how much each adult?"; "per", not "for each"; "cost" or "estimated price", not "about how much". Every review checks each word on the screens it touched against this.

5. **Things side by side line up (Jen, Dec 4).** Fields, buttons or values placed next to each other sit on a real column grid, so their boxes line up across columns even when the labels above them are different lengths or wrap. Use the shared `.cols` grid in `public/theme.css` (labels share a row and sit on its bottom edge), never a flex row where each label pushes its own box down.
6. **The screen never jumps because of a tap (Jen, Dec 4).** Typing in a box, leaving it, tapping a choice, adding a row or opening ⓘ never scrolls the screen or a sheet back to the top, never moves focus elsewhere, and never clears what someone typed. Redraw only what changed, keep scroll position and typed values when a redraw is needed, and never redraw just because a box lost focus. This holds in the prototype and in the real app, and every review and build session checks it on each screen it touches.
7. **No screen longer than 1.5 phone screens (Jen, Dec 4).** A page people open daily or often (Home, Explore, the Feast site, a plan, a place, an activity, the wallet) is never longer than about 1.5 screens of Jen's Galaxy S23 Ultra, about **1150px** (Jen, Dec 5; was 1100px), at any phone width. Pop-ups and forms (filling out or reviewing one) are exempt. Anything longer is split into **tiles or buckets** (filter chips, tabs, or tiles that open their own page), so it reads as filtered or as separate pages. A page only slightly too long may instead fold a section into a **collapse** (a heading with a count that opens on tap). The Calendar's day is exempt: it holds a whole day's plans, so it may run long, and opening it on today jumps to what's on now (Jen, Dec 5). `tools/widths.cjs` measures every screen a session touches against this at each phone size.
8. **The app is many small page files (Jen, Dec 4).** In the app, each screen or sheet lives in its own small file (`public/js/pages/`), with shared pieces in their own files, never a few huge files. Easier to keep up.

9. **A button that opens a shared form fills in what you came from (Jen, Dec 5).** **Add to plan** on a place, **Log expense** on a plan, **Change**, **Invite to something** on a friend, **New post** on a board topic, **Add plan** on a calendar day, and anything like them, open the shared form with the page's place, day, kind, person, group, topic or saved values already picked or typed in. Nobody picks again what the page they came from already showed. Every review and build session checks each such button on the screens it touches.

10. **Nothing on screen names Jen, and app titles say "app" (Jen, Dec 5 and Dec 19, decision 147).** What families see says **app admin** ("Hidden by app admin", "Reported. An app admin will review it."), covering Jen, other admins and site coordinators. Any title that may also exist outside the app gets **app** in front of it on screen: **App admin**, **App site coordinator** (each site has a church-appointed site festival coordinator, and the app's role must not read as theirs). The plan files may still say "Jen" and "site coordinator" for who does what.

Check every screen against these in the prototype and the app, and any wording written into `docs/plan/`, before the pull request.

## 5. Asking Jen

Ask Jen questions **one at a time** (Jen, Dec 4), each with a recommended answer first. Write her answers into `docs/plan/decisions.md` (numbered, with the date) and into the plan file they belong to, so the plan files always hold only the current answer.
