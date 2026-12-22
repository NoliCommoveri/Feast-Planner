# How it's built

Everything Jen already knows how to run, so there's nothing new to learn:

- **One Cloudflare Worker** serves the app and the API from one address (`feast.immotus.app`). Deploys happen when Jen merges a pull request on GitHub.
- **D1** database for accounts, families, encrypted records and the catalog. **R2** for receipt photos (encrypted) and catalog pictures.
- **No build step** app: plain HTML, CSS and JavaScript modules. Records are kept on the phone (encrypted, in the browser's storage) from the start so syncing works the same all along; the service worker, the install and offline opening come in the last session (Jen, Dec 4: "We are gonna PWA at the end").
- **Migrations apply themselves** (Lifehack's `worker/src/gate.js` pattern, copied over), and **`/ops`** with the `OPS_TOKEN` secret shows migrations, health and counts.
- **Testing on the real app before anyone else is in** (Jen, Dec 4): sign-up stays closed to everyone but Jen and the people she gives a code to until she turns on **Open sign-up to everyone** on `/ops`. While she tests, `/ops` has **Clear everything and start over** and **Clear the activity, keep the people**, as in the MCCE co-op app: a typed phrase (`DELETE EVERYTHING`, `CLEAR THE ACTIVITY`), a list of what goes with row counts, R2 photos go with a full clear, and every phone forgets what it had so nothing syncs back. While families other than Jen's are in the database, `/ops` health says Clear everything is still on. It is turned off before sign-up opens.
- **Test date** (Jen, Dec 4): `/ops` has **Today is**, the date the whole app uses on every phone: a date box plus **Before the Feast** (two weeks before the next Feast), **First day of the Feast**, **Last Great Day**, **After the Feast** and **Use the real date**, with the Feast days from the Lifehack holy-day rules. The server hands the date to the app; nothing in the app reads the phone's clock for "today" directly. While it is set, every screen shows **Test date: Sun, Oct 17, 2027**, and `/ops` health says so if sign-up is open.
- **Small page files** (Jen, Dec 4): each screen or sheet is one small module in `public/js/pages/` (one file per page, named after it), shared pieces (the header bar, rows, sheets, ⓘ help) in `public/js/ui/`, rules in `public/js/core/`. No file holds many screens.
- **A clickable prototype first**, in the new repo's `public/prototype/`, published on claude.ai, as Lifehack does it.
- **Jen never runs a command** (CLAUDE.md section 1).

### Copied from Lifehack, not rewritten

These are plain rules with no screens, already tested, and the same in both apps so Mom's app and Feast Planner agree on every date and dollar:

- `core/holydays.js` (holy-day dates, the Feast's days), `core/dates.js`
- `core/feast.js`'s rules: stays, places (items, menus by weekday, stars, costs for a group), the planner's slots, services, shared costs and paybacks, gifts
- `core/families.js`: kid or adult on a day, heads for a cost
- `core/tithes.js`'s second tithe parts: Feast categories, going over, the tithe year
- Lifehack's sync engine (field-by-field merge, one record per thing, newer edit wins safely) and its encryption helpers (AES-GCM, passkey PRF unlock, recovery sheet)

Copied once, then kept in step: a change to one of these in either repo goes into the other in the same week (a line in each repo's CLAUDE.md says so). A GitHub Action (no command for Jen) compares the copied files with Lifehack's each week and opens an issue when they differ, so drift can't go unnoticed (Jen, Dec 4). A shared package would need a build step or npm, which Jen can't run, so copying is the honest choice.

---


## Records (one per thing, so two phones never clash)

Same names and fields as Lifehack wherever the thing is the same, so moving data between the apps is a copy, not a translation.

**Server tables (plain):** `accounts` (id, email (none for kids), kind: person or kid, canEdit (kids only, set by a full-access adult), created, last seen), `devices` (per account, public key), `families` (id, group, created), `groups` (id, housing: together or own, created), `group_members` (group, family, organizers' accounts, locked group key), `family_members` (family, account, role: full, limited or kid, locked family key), `shares` (plan id, account, locked plan key), `friends` (two families, agreed both ways; see the social tables below), `codes` (sign-in, family join, add a phone; hashed, with expiry and tries), `records` (owner: account, kid account, family, group or share; id; kind; version; by: the account that saved it; encrypted blob), `files` (R2 keys, sizes), and the catalog tables below.

**Inside the encrypted records**, the kinds and their fields, matching Lifehack:

| Kind | Fields | Lifehack's matching record |
|---|---|---|
| `feast_trips` | year, site (a catalog site id or her words), leave, home, going, svc | `feast_trips` |
| `feast_stays` | year, name, address, phone, checkIn, checkOut, confirm, cost, booked, note, **catalogId**, **split** (how, kids count as, amounts), **payments** (what, due, amount, paidBy family, paid on; each paid one has its shared cost); kept in the group when it stays together, else in the family | `feast_stays` |
| `feast_places` | year, kind (eat or do), name, cat, costAdult, costKid, items, starsThem, starsUs, ate, did, again, where, link, note, went, **catalogId** | `feast_places` |
| `feast_plans` | year, date, slot, at, place, stay, friend, words, time, until, who, cost, note, **visibility** (me, family, group, invited) | `feast_plans` |
| `services` | date, slot, kind, time, speaker, speakerText, status, note | `services` |
| `feast_friends` | year, name, site, note, **accountId** (when they're a Feast Planner friend) | `feast_friends` |
| `feast_shared`, `feast_backs`, `feast_gifts` | as Lifehack, with a family id where Lifehack has a person; kept in the group | the same |
| `wallet_moves` | date, amount, note (money put into second tithe) | Lifehack's paychecks' 10% and `tithe_moves` |
| `wallet_expenses` | date, catId, amount, over, note, place, stay, plan, photos, **by** (who logged it, in a shared wallet) | `tithe_expenses` |
| `wallet_plan` | year, mode, total, cats | `holy_plan`'s `feast` part |
| `feast_journal` | year, date, at, text, photos | `feast_journal` |
| `members` | name, kidAdult, born (optional), accountId (if they have one), **canEdit** (a kid's calendar access, set by a parent) | Lifehack's people in a family |
| `kid_money` | kid (member id), date, kind (in or spent), from (parent, gift, own), cat, amount, over, note, **parentExpense** (the parent's wallet expense it came from) | none (new) |
| `plan_asks` | kid, date, slot, place or words, note, answer (added, not this time, or waiting), plan (the plan made from it) | none (new) |
| `going` | activity (church or open), members going (member ids), members not going | none (new): the family's own record of who; the plain count goes to the server |

**Plain server tables for the social parts:** `activity_counts` (activity, family, adults, kids by band: under 3, 3 to 5, 6 to 12, 13 to 17, age not given; updated with each change to the family's `going`), `open_activities` (site, year, family, what, day, time, until, where, catalogId, for, costAdult, costKid, limit, note, cancelled, hidden), `directory` (family, each detail with its own on/off; only what's on is kept), `friends` (two families, asked by, answered, when), `board_topics` (site, name, archived), `board_posts` (topic, parent post for a reply, account, title, words, edited, deleted, hidden), `reports` (what, by, when, handled by). `messages` (chat id, sealed words, sent; never readable by the server): the Worker removes a plan's or activity's messages 30 days after it, a group's 30 days after the Feast, and others after 12 months, and phones drop the same (decision 91); its row count goes on `/ops` health. A reported message is copied into `reports` by the reporter's phone, that one message only (decision 88).

The new field **catalogId** ties a saved stay or place to the catalog's entry, so when the catalog's hours, phone or menu change, everyone's saved copy can offer the update ("The Crab Shack changed its hours. Update?"), never overwriting their own notes.

---


**Works with no signal, and on the home screen (the last session, Jen, Dec 4).** Until then it's a web page opened in the phone's browser. In the last session it becomes an installable app (a PWA): **Add to home screen**, its own icon, opens with no signal, and changes made with no signal sync when it comes back, as Lifehack does.

## Free, and what "free" can carry

| Part | Free allowance | About how many people |
|---|---|---|
| Cloudflare Workers | 100,000 requests a day | About 2,000 people using it daily if each phone syncs on open, on change and every 5 minutes while open (not every minute as Lifehack does) |
| D1 | 5 GB, 5 million reads a day | Tens of thousands of families |
| R2 | 10 GB | About 20,000 receipt photos at Lifehack's size |
| OpenStreetMap | Free, with fair use | Weekly pull per site is well within it |
| Resend email | 3,000 a month, 100 a day | 100 sign-ins a day; the rest use codes |
| Cloudflare Turnstile | Free | Every public rating |
| Map pictures (OpenFreeMap or similar) | Free, with fair use | Explore's map; count on `/ops` |
| Claude Haiku (catalog reading only) | Not free: about a few dollars a year | Uses the Lifehack key or its own |

If it grows past this during the Feast, Cloudflare's paid Workers plan is $5 a month and lifts every limit here far beyond need. `/ops` shows each count against its limit, amber at 70%. Users never pay.
