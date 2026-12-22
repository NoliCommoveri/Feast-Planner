# Joining up with Mom's app (Lifehack)

The rule: **each kind of thing has one home**, and the other app shows it.

| Thing | Its home | The other app |
|---|---|---|
| Her second tithe money (balance, paychecks, bank, tithe moves, Feast expenses) | **Lifehack** (her bank is there) | Her Wallet shows it, read only, headed **From Lifehack** with **Open Lifehack** (decision 161); nothing is typed there |
| Her Feast expenses | **Lifehack** (Log Feast expense) | A shared cost she logs can also go to her group in Feast Planner, so others see what they owe |
| Feast site, dates, services, speakers, hotel list, places to eat, things to do | **Feast Planner's catalog** | Lifehack reads it: no typing |
| Her group's plans, invitations, who's going | **Feast Planner** | Lifehack's planner and Friends going show them, tagged "From Feast Planner" |
| Her own stays, places, plans, journal | Either; once linked they're the same records | Kept the same both ways |

### Step 1: Lifehack reads the catalog (no account needed)

The catalog is public, so Lifehack can read it straight from Feast Planner's address:
- **Feast site** (Lifehack's planned H3): pick from Feast Planner's site list instead of building a separate Haiku search in Lifehack.
- **Services**: the speaker schedule fills in each Feast service's planned speaker by itself.
- **Places to eat / Things to do**: **Add from the Feast list** shows the catalog's places near her site; one tap copies one in with `catalogId` set.
- **Where I'm staying**: the site's hotel list, one tap to add.

**Jen, Dec 4: Lifehack waits for this.** Lifehack's planned "Find places with AI" and H3 (Feast site from COGWA's list) aren't built in Lifehack; they come from Feast Planner's catalog in session 9. Lifehack's next session moves on to Sabbath services all year (`SERVICES-PLAN.md` S1).

### Step 2: Link her Feast Planner account (two-way)

- Jen makes Mom's Feast Planner account with her: Mom is a family of one, in Jen's group (file 02). **Mom uses both apps** (Jen, Dec 4): Feast Planner on her phone too, and her own app, with everything the same in both.
- In Lifehack: **Feast → Link Feast Planner**. Lifehack shows the same "add a phone" code screen Feast Planner uses; Feast Planner on any of Mom's family's phones (or Jen's) shows **Let Lifehack in?** with the 6 matching digits. Yes gives Lifehack a device key for Mom's Feast Planner account.
- That link is kept as one encrypted Lifehack record, so **her phones and helper phones both have it** (CLAUDE.md rule 1b: nothing works only on her phone). A helper phone can link, unlink and see what's linked.
- From then on, at each Lifehack sync, Lifehack's phone code also syncs her Feast Planner records, decrypting on the phone (the servers never see them in the clear; neither server talks to the other).
- Each record that came from Feast Planner keeps `fpId` (its Feast Planner id), so a change on either side updates the same one and nothing is ever doubled.
- Changes merge field by field, the way Lifehack's sync already does; a change and a delete at once keep the change.
- **Unlink** stops it; what's already in Lifehack stays.

### What Lifehack needs (later, its own sessions, prototype first)

**The full list, with money and shared costs, is [`17-lifehack-build-list.md`](17-lifehack-build-list.md).** In short:

- A **Feast Planner** line on the Feast page and in Settings (linked or not, last synced).
- **Add from the Feast list** on Places to eat, Things to do and Where I'm staying.
- Speakers filled in on Feast services from the catalog.
- "From Feast Planner" tags on plans, and invited plans with who's going.
- A small `fpclient.js` in Lifehack's phone code (sync and keys for Feast Planner), and `fpId` on the Feast records.
- Feast Planner's API allows Lifehack's address (lifehack.immotus.app) to call it.
- Nothing needs a Lifehack migration: the link and `fpId` are inside her encrypted records.

These go into Lifehack's prototype and the README's roadmap only when Jen says to start them (CLAUDE.md rule 3).
