# Feast Planner: a standalone app for families (plan, Dec 4)

Jen's ask (Dec 4): "A whole standalone feast planner app that families could use to function like a shared calendar app but preloaded with feast info. The feast page we built is like a starting point. But this would be multi user. It would allow individuals to track their second tithe wallets, join a family for shared scheduling, and invite friends in other families to join them for activities. We would preload it with speaking schedules, housing, restaurant, and activities from various sites. No cost, encrypted data, easy magic link or 'input this code' for signups and family joins. Write me up a plan document to take to another repo. And plan to let us easily integrate into mom's app for relevant info so she doesn't have to type twice."

**Status: plan only. Nothing is built. Jen answered all 19 questions on Dec 4, then took Claude's review fixes the same day (part 11, answers 20 to 25), and added church activities, open activities, the directory, friends and the board (answers 26 to 30). It came from Lifehack's `docs/FEAST-APP-PLAN.md` and lives here now; this copy is the one kept up to date. The visual direction is in `docs/design/` (Dec 4).** The app is **Feast Planner** at **feast.immotus.app**. It's **invite-only at first**: Jen starts the first families, then anyone with a family code or an invitation joins; one switch on `/ops` opens sign-up to everyone later.

How to read it: parts 1 to 3 say what people can do; parts 4 to 7 say how it's built; part 8 is how it joins up with Mom's app; parts 9 and 10 are the order of sessions; part 11 is Jen's answers.

**For Claude, starting the new repo's first session:**
1. This file is the plan (`docs/PLAN.md`), and `CLAUDE.md` holds the rules. Look at `docs/design/` for how it should look.
2. Add the **NoliCommoveri/Lifehack** repo to the session (read only). Copy the rules part 4 names from it (`public/js/core/holydays.js`, `dates.js`, the needed parts of `feast.js`, `families.js` and `tithes.js`, the sync and crypto code, `worker/src/gate.js`, `migrate.js`, `ops.js`) and their tests, (this repo's `CLAUDE.md` is already started from Lifehack's). Never change Lifehack from that session.
3. Do session 0 (part 10): the prototype first, then the foundations. Jen has no command line: everything she does is a tap on GitHub or in the Cloudflare dashboard, written as click paths in the README.
4. End with the recap for Jen (Lifehack CLAUDE.md section 2), about Feast Planner.

---

## 1. What people can do

**Sign up and get in (no passwords).**
- Type your email, get a link, tap it, you're in. Or, if the email is slow or you'd rather not wait, type the 6-digit code from the same email.
- Then your fingerprint (a passkey) unlocks the app on that phone from then on.
- A second phone or a tablet: on the first phone tap **Add a phone**, and type the 8-character code it shows on the new one (or scan the QR).
- A printable **recovery sheet**, as in Lifehack, for when every phone is lost.

**Families.**
- **Start a family** ("The Carsons") or **Join a family** with a code a parent reads out or texts (or a link that opens the app with the code filled in).
- A family holds its members: people with their own accounts, and people without one (kids, a grandparent who won't use a phone), each just a name and kid or adult, as Lifehack's Families do.
- Everyone in the family sees and changes the family's plans. Each person's own things (wallet, journal, private plans) stay theirs.
- Leave a family, or (a parent) remove someone; the family's key changes so they can't read what comes after.
- **Full access and limited access (Jen, Dec 4).** A family is the parents and their kids who aren't grown. Its adults have **Full access** (usually the parents) or **Limited access** (another adult living with them, like a grandparent who moved in). Whoever starts the family has full access and can give it to another adult or take it back, but the last one can't be taken back. A grown son or daughter is normally **their own family** (even a family of one), with their own wallet, and joins their parents' group (below). Wherever this plan says "a parent", it means an adult with full access.
  - **Full access:** everything limited access can do, plus make and turn off family codes, add and remove people, give or take back full access, set up and remove a kid's phone, set each kid's **Can change the family's plans**, answer kids' asks and invitations, see and add to each kid's Feast money, and list the family in the directory.
  - **Limited access:** plan with the family and the group, mark who's going, invite friends, post an open activity, their own wallet, journal and Just-me plans, and their own shared costs. They **don't** see the kids' Feast money.
  - Any family member's phone can still let a family member back in (Let them in), whatever their access (CLAUDE.md 1b).

**Groups: families traveling together (Jen, Dec 4).** A **group** is the families who plan the Feast together: Jen's mom (a family of one), Jen's family and her sister's family, each a family inside one group. A family traveling alone is a group of one family, and nothing extra shows.
- **Start a group** or **Join a group** with a group code or link. **Anyone in the group with full access in their family can invite**: Jen invites her mom; her sister invites her grown son, who starts his own family and joins the group without going through Jen.
- **Organizers** are the group's leads: whoever starts the group is its first organizer and can make others organizers (the last one can't be turned off). Organizers set the group's settings, make and turn off group codes, and remove a family from the group (the group's key changes).
- **Our group** is a fourth choice on every plan: **Just me**, **My family**, **Our group** or **Invited**. Everyone in the group sees the group's plans on one shared calendar. A grandmother sees her grandkids on the group calendar, never their Feast money or their family's own plans.
- **Housing is a group setting, not assumed** (Jen, Dec 4). The organizer picks **We stay together** or **Each family books its own**. Together: the group has one stay (or a few) that everyone sees, with each payment and its due date (deposit, balance), who paid it, and what each family owes back. Each its own: every family keeps its own stay, seen by its own family only, and the group sees just where each family is staying if that family shares it.
- **Shared costs and paybacks are between families in the group**: "The Carsons paid the water park, $240, split by people (kids at half): the Millers owe $96, Grandma owes $40." Each family taps **Paid back** on theirs. The same rules as Lifehack's shared costs and paybacks, with a family in place of a person.
- Friends and invitations still reach other groups' families, as below.

**The Feast, preloaded.**
- Pick your **Feast site** for the year from the list. The site's dates, hall, service times and (once posted) the **speaker schedule** are already there.
- **Where to stay**: the site's hotel list (with any group rate and the booking link), plus other lodging nearby. Tap one to make it your stay; add your check-in, check-out and confirmation.
- **Places to eat** and **Things to do** near the hall, with what others thought, kid and adult prices where known, and clean-food notes ("has turkey bacon", "shellfish on most of the menu"). Save the ones you like to your list; add your own.

**The shared calendar (the planner).**
- Each day of the trip, travel days too: **Breakfast, Lunch, Dinner, Services, Church activity, Other**, as Lifehack's planner has them. Pick from the site's places and activities instead of typing.
- Each item is **Just me**, **My family**, or **Invited** (with friends from other families).
- Services show the speaker from the site's schedule; a change to the schedule shows up for everyone.
- Print a day or the whole trip.

**Invite friends in other families.**
- On any plan, **Invite**: pick friends you've connected with, or send a link or code.
- They answer **Going**, **Maybe** or **Can't**, with how many adults and kids, so the plan shows "About $140 for 3 families (6 adults, 7 kids)".
- One short note per plan, no message threads on a plan (it's a planner, not a group chat). Talking with other families happens on the site's board, below.
- **Friends going** to your site (and other sites) show on the Feast page, once both sides agree to be friends.

**Church activities: who's going (Jen, Dec 4).** The church runs activities at each Feast site (Family Day, the teen dance, the young adults' outing, the seniors' lunch, the kids' choir). They're in the catalog with the services, posted from the site's schedule on the admin page like everything else (part 7).
- On each one, a family marks **Going** or **Not going** for each person: a tick list of the family's members with **Everyone** at the top, one save. Changeable up to the start. It goes on the family's calendar by itself.
- **Every family sees the count**, never the names: "42 going: 30 adults, 12 kids (3 under 3, 4 ages 3 to 5, 3 ages 6 to 12, 2 teens 13 to 17)". A kid's age band comes from their birth date on the activity's day; a kid with no birth date counts as "kid, age not given".
- Jen and that site's helpers see the same counts (whoever runs the activity at the church needs a number for chairs and food), and nobody sees names.
- A kid with **Can change the family's plans** off taps **I want to go**, and it goes to a parent as an **Ask to add**, as any plan does.

**Open activities: a family invites everyone (Jen, Dec 4).** Any adult in a family can post an activity open to every Feast Planner family at their site: "Beach volleyball, Tuesday 3 PM, south pier, bring a towel".
- What, day, time, where (a catalog place or their own words), who it's for (everyone, kids, teens, adults, a set of ages), about how much each (adult and kid), an optional limit ("room for 30"), and a short note.
- It shows on that site's **Open activities** list (on Home and Explore) with its **host** ("The Carsons") and the same count as church activities.
- **Join** is one tap: it picks everyone in the family, with a tick list to change who. It goes on the family's calendar by itself. **Can't go anymore** takes it off.
- The host sees which families joined and how many of each ("The Lees: 2 adults, 3 kids"), since joining shows your family's name to the host; the **ⓘ** on **Join** says so. Other families see only the count.
- The host can change or cancel it; families who joined see "Cancelled by The Carsons" on their calendar.
- Kids don't post open activities. A kid with editing off asks to join, as with any plan.
- Only signed-in families at that Feast site see them, never the public rating page. Anyone can tap **Report**; Jen or the site helper can hide one.

**The directory (completely optional; Jen, Dec 4).** A list of families who chose to be in it, so you can find the people you met at the hall.
- Off for everyone until a parent turns on **List our family in the directory**; each adult turns their own name, phone and email on or off. Each thing has its own switch: the family's name, which adults' names, their home congregation or town, this year's Feast site, a phone number, an email, a link (a family business, a page), and a picture. Turning on the phone number doesn't share the email.
- **Kids are never listed by default.** An adult can add a kid's first name under the family, nothing more: no picture, phone or contact for a kid.
- **Adults read it, and only adults.** The kids' version has no directory.
- Search by name, congregation, town or Feast site. From an entry: **Add friend**.
- A family owns its entry: only its adults change it, and turning a switch off removes that detail at once. Leaving Feast Planner removes the entry.
- Being listed is not agreeing to get email from the app. The app sends no email except sign-in.

**Friends (Jen, Dec 4).** Friends are **family to family**: once the Lees and the Carsons are friends, every adult in both families can invite the other family and see them in **Friends going**.
- **Add a friend** three ways: show your **friend code** or QR on your phone and they scan or type it (in person at the hall); tap **Add friend** on their directory entry; or send a friend link in a text.
- The other family gets "The Carsons want to be friends" with **Accept** or **Not now**. Any adult in that family can answer. **Not now** says nothing to the asker; it just stays waiting for them.
- **Remove friend** from the family page, at any time, by any adult; the other family isn't told. Removing a friend takes them off future invitations, not plans they already joined.
- A kid can tap **Add friend** on a friend's family; it goes to a parent first, as their invitations do.

**The site's board (Jen, Dec 4).** A message board for each Feast site, for adults, with a few topics: **Rides and carpools**, **Kids and teens**, **Lost and found**, **Food and places**, **Rooms and housing**, **General**. A new site starts with these; Jen or a site helper can add or archive one.
- A post has a title and words; replies sit under it. No pictures at first (nothing to check for pictures, as in MCCE's channels). Links are fine for adults.
- **Adults only.** No board for kids and no messages to or from kids: kids at the Feast have the hall and their parents (MCCE's lesson: a kids' board needs someone reading every message).
- **No private messages.** To reach someone directly, use their directory phone or email, or a plan's note.
- Your name and family name show on everything you post. **Report** on every post and reply; Jen or the site helper can hide one, and it stays hidden. You can change your post for 10 minutes, then it stands; you can always delete your own.
- A short set of house rules, written by Jen on the admin page, behind the board's **ⓘ**. The first post asks for a one-tap **I agree** to them.
- Phone numbers and addresses in a post are held for the poster to confirm ("This shows your phone number to everyone at the site. Post it?").
- Updates when you open it or pull down, not live, to stay within the free allowance.
- The board is plain on the server like the catalog (everyone at the site reads it), so the board's **ⓘ** says so: "Visible to all Feast Planner users at Pigeon Forge."

**Second tithe wallet (each person's own).**
- Your balance, what you put in from each paycheck, and what you've spent, by Feast category (Lodging, Food, Travel, Entertainment, Gifts, Other, plus your own).
- **Log Feast expense** from any plan or place, with a receipt photo.
- **Shared costs**: "I paid dinner for all three families": split even, by people (kids at half), or by amounts; who still owes, paybacks, I'll cover it, and what someone paid for you. The same rules Lifehack has.
- Nobody else sees your wallet, not even your family, unless you choose **Share my Feast budget with my family** (totals only).
- It never polices anyone: going over says so and saves anyway (Lifehack's rule).
- **I track my tithes elsewhere** (Jen, Dec 4): anyone can turn this on in Settings. The wallet, its tile and Log Feast expense go away for them; shared costs still work (what others owe them, what they owe). Mom uses it, because her own app keeps her second tithe; with her apps linked (part 8), a shared cost from Feast Planner shows up in her own app, where one tap logs it as a second tithe expense.

**Works with no signal, and on the home screen (the last session, Jen, Dec 4).** Until then it's a web page opened in the phone's browser. In the last session it becomes an installable app (a PWA): **Add to home screen**, its own icon, opens with no signal, and changes made with no signal sync when it comes back, as Lifehack does.

**Kids' version (Jen, Dec 4).** A kid in a family can have their own simpler Feast Planner on their own phone or tablet, run by their parents:
- **Getting in:** a parent taps **Set up Emma's phone** on the kid's name in the family. The kid's phone shows a code; the parent types it (or scans it), both see the same 6 digits, and the parent taps **Yes**. No email, no password, nothing the kid types but a 4-digit PIN (or the phone's fingerprint).
- **What the kid sees:** big buttons, three screens: **Today** (what the family's doing, the service and speaker, where they're eating), **My Feast money**, and **The whole Feast** (the family calendar, day by day).
- **My Feast money:** their own little wallet. Money in from **a parent** ("Dad gave you $40 of Feast money"), **a gift** (Grandma) or **their own** (saved up). They log what they spend (big number pad, a few picture categories: Food, Fun, Gifts, Souvenirs, Other) and see what's left as a jar emptying. Going over says "That's more than you have. Ask a parent." and saves anyway, never blocked.
- **Parents (full access) see the kid's wallet**, always; **brothers and sisters don't**, not even grown ones, and neither do limited-access adults or anyone else in the group (Jen, Dec 4). Each kid's wallet has its own key, locked for that kid and each full-access adult; giving full access gives a copy, and taking it back changes the key. A parent can add money in, fix an entry or undo one. Money a parent gives a kid comes out of that parent's own wallet as a Feast expense ("Gave Emma Feast money"), so it's typed once.
- **Calendar edit access, locked or unlocked per kid**, by a parent on the kid's name: **Can change the family's plans**, on or off.
  - **Off (the start):** the kid sees everything the family plans and can tap **Ask to add** ("Can we go to Dino Mini Golf on Tuesday?"). Parents get it with **Add it** or **Not this time**, and the kid sees the answer.
  - **On:** the kid adds and changes family plans like anyone in the family. Each change shows who made it.
  - Either way the kid can always keep **their own** plans (Just me), like "Meet Ava at the playground at 3".
- **Invitations** (Jen, Dec 4): a kid with calendar editing on can tap **Invite Ava's family**, but it goes to a parent first, with **Send it** or **Not this time**; nothing reaches another family without a parent's OK. With editing off, it's an **Ask to add** like any other. Invitations from other families come to the parents; the kid sees "Ava's family invited you".
- **Any age** (Jen, Dec 4): no age limit in the app; a parent sets up the kid's phone when they think the kid is ready.
- **A birth date is optional** (Jen, Dec 4): with one, kid or adult (for costs) works itself out and they turn adult at 18, as in Mom's app; without one, a parent picks kid or adult.
- **Grows up by itself:** at 18 (or when a parent taps **Make Emma an adult**), the kid can add an email, and their wallet moves to their own key.

---

## 2. Who sees what

| Thing | Who can read it | Encrypted so the server can't? |
|---|---|---|
| Feast sites, dates, halls, service times, speaker schedules, hotel lists, places, activities, reviews | Anyone (it's public info) | No: it's the shared catalog |
| Your wallet, expenses, receipts, journal, Just-me plans | You (all your phones) | Yes, your own key |
| A kid's wallet | That kid and the family's full-access adults (not brothers and sisters, not limited-access adults, not the rest of the group) | Yes, the kid's own wallet key |
| A kid's own plans and asks | The kid and the family's full-access adults (asks); the whole family (their plans) | Yes, the family key |
| Family plans, members, stays, saved places | Your family's members | Yes, the family key |
| Group plans, the group's shared stay and its payments, shared costs and paybacks between the group's families | Everyone in the group | Yes, the group key |
| An invited plan | Everyone invited | Yes, that plan's own key |
| Your email | The server, to send sign-in links | Kept for sign-in only; never shown to anyone |
| Your display name and family name | Families and friends you've joined | Yes (inside the family or friend record) |
| Who in your family is going to a church activity or open activity | Your family; the host of an open activity sees your family's name and counts | Yes for who; the counts (adults, kids by age band) are plain so every family can see them |
| Open activities: what, when, where, host | Signed-in families at that site | No: posted to the site, like the catalog |
| Your directory entry | Signed-in adults, only the parts you turned on | No: it's there to be found. Off until you turn it on |
| Board posts and replies | Signed-in adults at that site | No: the screen says so |

What the server can always see: that an account exists, which families are going to which church or open activity and how many (adults, kids by age band), its email (none for kids), which accounts are adults or kids in which family, who is friends with whom, who is invited to which plans (it has to, to pass keys along and to check a kid's saves), who made each change, sizes and times. Not names, places, plans, money or notes.

---

## 3. What it never does

- No ads, no selling data, no tracking, no fees for users.
- Never asks anyone to type a password.
- No email, sign-up or public profile for kids. A kid is added by a parent, gets in only through a parent's phone, and nothing about them is seen outside their family.
- Never decides what anyone owes in tithes.
- Never shows one family's plans to another unless they were invited.

---

## 4. How it's built (same as Lifehack, on purpose)

Everything Jen already knows how to run, so there's nothing new to learn:

- **One Cloudflare Worker** serves the app and the API from one address (`feast.immotus.app`). Deploys happen when Jen merges a pull request on GitHub.
- **D1** database for accounts, families, encrypted records and the catalog. **R2** for receipt photos (encrypted) and catalog pictures.
- **No build step** app: plain HTML, CSS and JavaScript modules. Records are kept on the phone (encrypted, in the browser's storage) from the start so syncing works the same all along; the service worker, the install and offline opening come in the last session (Jen, Dec 4: "We are gonna PWA at the end").
- **Migrations apply themselves** (Lifehack's `worker/src/gate.js` pattern, copied over), and **`/ops`** with the `OPS_TOKEN` secret shows migrations, health and counts.
- **A clickable prototype first**, in the new repo's `public/prototype/`, published on claude.ai, as Lifehack does it.
- **Jen never runs a command** (part 10 carries the new repo's CLAUDE.md).

### Copied from Lifehack, not rewritten

These are plain rules with no screens, already tested, and the same in both apps so Mom's app and Feast Planner agree on every date and dollar:

- `core/holydays.js` (holy-day dates, the Feast's days), `core/dates.js`
- `core/feast.js`'s rules: stays, places (items, menus by weekday, stars, costs for a group), the planner's slots, services, shared costs and paybacks, gifts
- `core/families.js`: kid or adult on a day, heads for a cost
- `core/tithes.js`'s second tithe parts: Feast categories, going over, the tithe year
- Lifehack's sync engine (field-by-field merge, one record per thing, newer edit wins safely) and its encryption helpers (AES-GCM, passkey PRF unlock, recovery sheet)

Copied once, then kept in step: a change to one of these in either repo goes into the other in the same week (a line in each repo's CLAUDE.md says so). A GitHub Action (no command for Jen) compares the copied files with Lifehack's each week and opens an issue when they differ, so drift can't go unnoticed (Jen, Dec 4). A shared package would need a build step or npm, which Jen can't run, so copying is the honest choice.

---

## 5. Sign-in and keys (the hard part, in plain words)

Lifehack has one household and one key. Feast Planner has many people, many families and plans shared across families, so it needs a key for each:

- **Each person** has their own key pair, made on their first phone, never sent anywhere readable. Their phones unlock it with the fingerprint (passkey) or a 6-digit PIN; the recovery sheet holds it too. **The PIN-locked copy stays on that phone only, never on the server** (Jen, Dec 4): a 6-digit PIN has only a million choices, so a copy on the server could be guessed there. The copy the server keeps is locked only by a passkey, another phone or the recovery sheet.
- **Each kid's wallet** has its own key, locked for the kid and the family's full-access adults only, so brothers and sisters (grown ones too), limited-access adults and the rest of the group can't open it.
- **Each family** has a family key. When someone joins, a family member's phone locks the family key for the new person's public key. The server only ever passes it along, locked.
- **Each invited plan** has its own key, locked for each person invited.
- Leaving or being removed makes a new key for what comes next (Lifehack's "Removing a phone locks it out", per family).

**Email sign-in and the keys are two different things.** The link or code proves who you are and lets the server hand you your locked data. Your fingerprint, PIN, another of your phones, or your recovery sheet then unlocks it. So:

- **New phone, old phone still around**: sign in by email, then type the code your old phone shows. Done.
- **Every phone lost, recovery sheet kept**: sign in by email, scan the sheet.
- **Every phone lost, no sheet**: your own wallet and journal are gone (that's what "the server can't read it" means), but your family can let you back in: any family member's phone sees "Sam's new phone wants back in" and asks **Is Sam with you?** **Yes**: check that Sam's new phone shows the same 6 digits, then **Let them in**. **No**: "Call or text Sam first and ask them to read you their 6 digits", and only when they match, **Let them in**. The digits only prove the two phones are talking to each other; seeing Sam, or hearing Sam, proves it's Sam (Jen, Dec 4). Family plans and shared costs come back. The **ⓘ** next to **Print my recovery sheet** at sign-up says this.
- Synced passkeys (Google Password Manager on Android, iCloud Keychain on iPhone) carry the unlock to a new phone of the same kind by themselves, where the phone supports it; the code and sheet cover the rest.

**Sending the email.** Cloudflare can't send email to just anyone for free by itself. Plan: **Resend's free tier** (3,000 emails a month, 100 a day) with its key as a secret Jen adds in the Cloudflare dashboard. If that's ever used up, sign-in falls back to **Join with a code** from a phone already signed in, and `/ops` says so in red. (Jen, Dec 4: email link or code, with Resend.)

**Kids on the server (Jen, Dec 4).** A kid with their own phone gets a kid account: no email, tied to their family, and only a full-access adult of that family can set up or remove its phones. Each kid's own plans and asks are kept under the kid's account (still locked with the family key, so the family's adults can read them), apart from the family's plans. So the server can check every save without reading anything: a kid with **Can change the family's plans** off can save only under their own account and their wallet; a save into the family's plans is refused. Whether the switch is on or off is kept plain on the server next to the kid's account, set only by a full-access adult. The server stamps each save with who made it, which also gives "each change shows who made it".

**Join codes.** 8 characters, no look-alike letters (no 0/O, 1/I), case doesn't matter. A family code works for 7 days and for as many people as the adult who made it allows (default 10); **New code** turns the old one off. A sign-in code works once, for 15 minutes. Five wrong tries locks that code for an hour. Rate limits per address, as Lifehack has.

---

## 6. Records (one per thing, so two phones never clash)

Same names and fields as Lifehack wherever the thing is the same, so moving data between the apps is a copy, not a translation.

**Server tables (plain):** `accounts` (id, email (none for kids), kind: person or kid, canEdit (kids only, set by a full-access adult), created, last seen), `devices` (per account, public key), `families` (id, group, created), `groups` (id, housing: together or own, created), `group_members` (group, family, organizers' accounts, locked group key), `family_members` (family, account, role: full, limited or kid, locked family key), `shares` (plan id, account, locked plan key), `friends` (two families, agreed both ways; see the social tables below), `codes` (sign-in, family join, add a phone; hashed, with expiry and tries), `records` (owner: account, kid account, family, group or share; id; kind; version; by: the account that saved it; encrypted blob), `files` (R2 keys, sizes), and the catalog tables below.

**Inside the encrypted records**, the kinds and their fields, matching Lifehack:

| Kind | Fields | Lifehack's matching record |
|---|---|---|
| `feast_trips` | year, site (a catalog site id or her words), leave, home, going, svc | `feast_trips` |
| `feast_stays` | year, name, address, phone, checkIn, checkOut, confirm, cost, booked, note, **catalogId** | `feast_stays` |
| `feast_places` | year, kind (eat or do), name, cat, costAdult, costKid, items, starsThem, starsUs, ate, did, again, where, link, note, went, **catalogId** | `feast_places` |
| `feast_plans` | year, date, slot, at, place, stay, friend, words, time, until, who, cost, note, **visibility** (me, family, invited) | `feast_plans` |
| `services` | date, slot, kind, time, speaker, speakerText, status, note | `services` |
| `feast_friends` | year, name, site, note, **accountId** (when they're a Feast Planner friend) | `feast_friends` |
| `feast_shared`, `feast_backs`, `feast_gifts` | as Lifehack | the same |
| `wallet_moves` | date, amount, note (money put into second tithe) | Lifehack's paychecks' 10% and `tithe_moves` |
| `wallet_expenses` | date, catId, amount, over, note, place, stay, plan, photos | `tithe_expenses` |
| `wallet_plan` | year, mode, total, cats | `holy_plan`'s `feast` part |
| `feast_journal` | year, date, at, text, photos | `feast_journal` |
| `members` | name, kidAdult, born (optional), accountId (if they have one), **canEdit** (a kid's calendar access, set by a parent) | Lifehack's people in a family |
| `kid_money` | kid (member id), date, kind (in or spent), from (parent, gift, own), cat, amount, over, note, **parentExpense** (the parent's wallet expense it came from) | none (new) |
| `plan_asks` | kid, date, slot, place or words, note, answer (added, not this time, or waiting), plan (the plan made from it) | none (new) |
| `going` | activity (church or open), members going (member ids), members not going | none (new): the family's own record of who; the plain count goes to the server |

**Plain server tables for the social parts:** `activity_counts` (activity, family, adults, kids by band: under 3, 3 to 5, 6 to 12, 13 to 17, age not given; updated with each change to the family's `going`), `open_activities` (site, year, family, what, day, time, until, where, catalogId, for, costAdult, costKid, limit, note, cancelled, hidden), `directory` (family, each detail with its own on/off; only what's on is kept), `friends` (two families, asked by, answered, when), `board_topics` (site, name, archived), `board_posts` (topic, parent post for a reply, account, title, words, edited, deleted, hidden), `reports` (what, by, when, handled by).

The new field **catalogId** ties a saved stay or place to the catalog's entry, so when the catalog's hours, phone or menu change, everyone's saved copy can offer the update ("The Crab Shack changed its hours. Update?"), never overwriting their own notes.

---

## 7. The preloaded catalog

Public, plain, read by everyone, cached on phones for offline. One set per Feast site per year.

| What | Where it comes from | How it gets in |
|---|---|---|
| Holy-day dates and Feast days | The holy-day table in `core/holydays.js` (already in Lifehack) | Copied in |
| Church activities (Family Day, teen dance, seniors' lunch…) | Each site's posted activity schedule | The same admin page as the sites; site helpers keep their own site's list |
| Feast sites: city, hall, address, service times | COGWA's Feast pages, each year | **Admin page**: Jen pastes the page or list; Claude Haiku reads it into rows; Jen checks each one and taps **Publish**. A scheduled Haiku web search (Lifehack's H3 idea) can find new posts by itself and put them in Jen's queue, never live without her OK. |
| Speaker schedules | Each site's posted schedule | The same admin page, plus a **site helper** role: a trusted person at each site Jen names, who can paste or fix that site's schedule from their phone. Speaker names matched to COGWA's minister list (the same list Lifehack's Bible study uses). |
| Hotels | Each site's housing list (group rates, booking links, cut-off dates) | Admin page, as above |
| Restaurants and activities | **OpenStreetMap** (free; no key) within a set distance of the hall, refreshed weekly | The Worker pulls them by itself; Haiku adds a short clean-food note and a category only when the menu is public. OpenStreetMap often has no photo and spotty hours in small towns, so many Explore cards show the tinted icon square, not a photo. |
| Reviews and tips | People using the app | **Suggest a place** and a 1 to 5 star "what we thought" from anyone signed in; shown as "4.6★ from 23 Feast families" once 3 or more rate it. Jen (or the site helper) can hide one. |

**The map on Explore** uses a free map provider that allows apps (such as OpenFreeMap), not OpenStreetMap's own map servers, whose rules don't allow an app's heavy use. Its count goes on `/ops` against its limit. Picked in session 5.

**To check in session 3:** whether COGWA's Feast housing lists and speaker schedules are public. If any are only on the member pages, they come from the site helper typing them in, never copied.

**Not copied:** anything behind a members-only sign-in (COGWA's member pages), Google or Yelp reviews (their terms forbid it, and Google's place data costs money). Every catalog entry links back to where it came from.

### Rate these places: a public page (Jen, Dec 4)

A page anyone can open, no app and no sign-in, at **feast.immotus.app/rate** (and `/rate/<site>` for one Feast site), so ratings come in from everyone at the Feast, not only families using Feast Planner.

**Open year-round** (Jen, Dec 4), so places rated after one Feast help plan the next. Each rating keeps its year; ratings over 2 years old count half, and over 5 years old drop off the number (still on the admin page).

**What someone sees**
- The Feast site (picked from COGWA's list, or already picked from the link), then its **Places to eat** and **Things to do** in two tabs, with a search box and the categories as chips (Breakfast, Seafood, Outdoors…).
- Each place: name, category, about how far from the hall, and its rating so far.
- Tap one: **How was it?** 1 to 5 stars, big enough for a thumb. Then, all optional: **Clean food tips** (chips: "Turkey or beef bacon", "Most dishes have shellfish", "Pork in a lot of dishes", "Asked and they'll swap it", and a short line in their own words), **Good for kids?** (Yes / Some / No), **About how much each?** (adult and kid), **Would you go again?** and a short note (200 characters).
- **Send**, then "Thanks! Your rating counts toward 4.6★ from 24 people." and **Rate another**.
- **Not on the list?** lets them type a place's name and town; it goes to Jen's (or the site helper's) queue, never straight onto the list (Jen, Dec 4).
- A line at the bottom: "Plan your whole Feast with your family: Feast Planner" with how to get in (invite-only for now, so: "Ask someone who uses it for a family code").

**Getting it to people:** a QR code card for each site, printable from the admin page ("Rate the places you've been. Scan me."), to share in the site's announcements, a group text or on a table at the hall. Jen prints it from the admin page; nothing to install.

**What's kept, and nothing else**
- The stars and the optional answers, the place, the day.
- No name, email, phone or location. No accounts, no cookies that follow anyone.
- To stop someone rating the same place over and over: the browser remembers what it rated (on that phone only), and the Worker keeps a scrambled code of the address it came from (a one-way hash, with a salt that changes every day, so it can't be turned back into the address or tied together across days). One rating per place **per phone** (the browser's memory); a second one from that phone replaces the first. The scrambled address is **not** used to count one rating each (Jen, Dec 4): at the hall or a hotel, dozens of families share one Wi-Fi, and phone carriers share addresses too, so they'd overwrite each other. It's used only to spot floods (say, 20 ratings of one place from one address in 10 minutes), which are held for a look.
- **Cloudflare Turnstile** (free, no puzzles for real people, nothing to install) on Send, so bots can't flood it. Rate limits per address, as the app has.

**Keeping it honest**
- Every public rating is tagged **public** and kept apart from app families' ratings underneath, but **shown as one number** (Jen, Dec 4): "4.6★ from 31 people" counts both; tapping it shows the split ("18 Feast Planner families, 13 others").
- A place shows a public rating only once **3 or more** have come in, so one person can't make or break it.
- Notes and typed clean-food lines are held until Jen or that site's helper taps **OK** on the admin page (stars and chip answers count right away; Jen, Dec 4). A batch of near-identical ratings in a short time (the same few addresses, all 1★ or all 5★) is held for a look and shown on `/ops`; ordinary ratings from a shared Wi-Fi are not.
- **Hide** on any rating, on the admin page. A place owner can't remove ratings, but Jen can.
- Behind the page's **ⓘ**: "Ratings are opinions from Feast attendees, not kitchen inspections."

**How it feeds the app**
- Public ratings go into the same public catalog as the app's (part 7), so everyone in Feast Planner and Mom's own app (session 9 of part 10) sees them, with the clean-food tips and kid prices too: nobody types them twice.
- A family in Feast Planner who rates a place in the app counts once, not again on the public page if they use both (the app rating wins for that family).

**Records (public, plain, in the catalog):** `ratings { place, site, year, source: 'public' | 'app', stars, kids, costAdult, costKid, again, tips: [chip], tipText, note, held, hidden, day, who: hashed address or family id }`. Only counts and the held notes ever show on `/ops`.

**Other church groups' sites** (UCG, LCG and others keep the Feast too): the catalog has an `org` field from day one so they can be added later without changes. COGWA only to start (Jen, Dec 4).

---

## 8. Joining up with Mom's app (so nobody types twice)

The rule: **each kind of thing has one home**, and the other app shows it.

| Thing | Its home | The other app |
|---|---|---|
| Her second tithe money (balance, paychecks, bank, tithe moves, Feast expenses) | **Lifehack** (her bank is there) | Mom turns on **I track my tithes elsewhere** in Feast Planner (Jen, Dec 4), so it has no wallet for her |
| Her Feast expenses | **Lifehack** (Log Feast expense) | A shared cost she logs can also go to the family in Feast Planner, so others see what they owe |
| Feast site, dates, services, speakers, hotel list, places to eat, things to do | **Feast Planner's catalog** | Lifehack reads it: no typing |
| The family's plans, invitations, who's going | **Feast Planner** | Lifehack's planner and Friends going show them, tagged "From Feast Planner" |
| Her own stays, places, plans, journal | Either; once linked they're the same records | Kept the same both ways |

### Step 1: Lifehack reads the catalog (no account needed)

The catalog is public, so Lifehack can read it straight from Feast Planner's address:
- **Feast site** (Lifehack's planned H3): pick from Feast Planner's site list instead of building a separate Haiku search in Lifehack.
- **Services**: the speaker schedule fills in each Feast service's planned speaker by itself.
- **Places to eat / Things to do**: **Add from the Feast list** shows the catalog's places near her site; one tap copies one in with `catalogId` set.
- **Where I'm staying**: the site's hotel list, one tap to add.

**Jen, Dec 4: Lifehack waits for this.** Lifehack's planned "Find places with AI" and H3 (Feast site from COGWA's list) aren't built in Lifehack; they come from Feast Planner's catalog in session 9. Lifehack's next session moves on to Sabbath services all year (`SERVICES-PLAN.md` S1).

### Step 2: Link her Feast Planner account (two-way)

- Jen makes Mom's Feast Planner account with her and joins the family. **Mom uses both apps** (Jen, Dec 4): Feast Planner on her phone too, and her own app, with everything the same in both.
- In Lifehack: **Feast → Link Feast Planner**. Lifehack shows the same "add a phone" code screen Feast Planner uses; Feast Planner on any of Mom's family's phones (or Jen's) shows **Let Lifehack in?** with the 6 matching digits. Yes gives Lifehack a device key for Mom's Feast Planner account.
- That link is kept as one encrypted Lifehack record, so **her phones and helper phones both have it** (CLAUDE.md rule 1b: nothing works only on her phone). A helper phone can link, unlink and see what's linked.
- From then on, at each Lifehack sync, Lifehack's phone code also syncs her Feast Planner records, decrypting on the phone (the servers never see them in the clear; neither server talks to the other).
- Each record that came from Feast Planner keeps `fpId` (its Feast Planner id), so a change on either side updates the same one and nothing is ever doubled.
- Changes merge field by field, the way Lifehack's sync already does; a change and a delete at once keep the change.
- **Unlink** stops it; what's already in Lifehack stays.

### What Lifehack needs (later, its own sessions, prototype first)

- A **Feast Planner** line on the Feast page and in Settings (linked or not, last synced).
- **Add from the Feast list** on Places to eat, Things to do and Where I'm staying.
- Speakers filled in on Feast services from the catalog.
- "From Feast Planner" tags on plans, and invited plans with who's going.
- A small `fpclient.js` in Lifehack's phone code (sync and keys for Feast Planner), and `fpId` on the Feast records.
- Feast Planner's API allows Lifehack's address (lifehack.immotus.app) to call it.
- Nothing needs a Lifehack migration: the link and `fpId` are inside her encrypted records.

These go into Lifehack's prototype and the README's roadmap only when Jen says to start them (CLAUDE.md rule 3).

---

## 9. Free, and what "free" can carry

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

---

## 10. Sessions (each is prototype first, then the app, one pull request)

| Session | What people can do after it | Behind the scenes |
|---|---|---|
| **0. Foundations** | Open the app's address and see the prototype | Repo, Worker, D1, R2, migrations that apply themselves, `/ops`, copied Lifehack rules and tests, CLAUDE.md, README click paths |
| **1. Sign up** | Sign up with an email link or code, set a fingerprint and PIN, print a recovery sheet, add a second phone | Accounts, devices, codes, Resend, rate limits, personal key |
| **2. Families** | Start a family, join with a code or link, add kids and others without accounts, full and limited access, leave or remove; start or join a group, organizers, the housing setting | Family keys, group keys, key change on leaving, family-recovery (Let them in), adult and kid roles on the server |
| **3. Catalog: sites and services** | Pick a Feast site; see its days, hall, service times and speakers | Catalog tables, admin page with Haiku reading, site helper role |
| **4. The family planner** | Plan each day with the family: meals, services, activities; print a day or the trip | Planner records, visibility, family sync |
| **5. Catalog: stays, places, activities** | Browse hotels, places to eat and things to do near the hall; save them; suggest and rate | OSM weekly pull, clean-food notes, catalogId updates |
| **5b. Rate these places** | Anyone, with no app, rates places at their Feast site from a link or QR card; ratings show in Feast Planner (and later Mom's app) | The public `/rate` page, Turnstile, held notes on the admin page, the printable QR card |
| **6. Second tithe wallet** | Set your Feast budget, log money in and expenses with photos, see what's left | Personal records, photos in R2 |
| **4b. Who's going** | Mark Going or Not going for each person on church activities; see the count with kids by age; post an open activity and join others' with one tap | `going` records, `activity_counts`, `open_activities`, Report and Hide on the admin page |
| **7. Friends, the directory and invitations** | List your family in the directory if you want to, find families, add friends (code, QR, directory or link), accept or not, invite them to a plan, see Going / Maybe / Can't and the group cost | Family-to-family friends, directory switches, plan keys, shares |
| **7b. Kids** | Set up a kid's phone, give them Feast money, lock or unlock their calendar editing, see and answer their asks | Kid accounts (no email), kid devices with a parent's OK, kid records kept under the kid's account, the server's edit check on every save |
| **8. Shared costs** | Split a cost across families, track paybacks, I'll cover it, gifts | Copied Lifehack rules, cross-family shares |
| **9. Lifehack reads the catalog** (Lifehack repo; replaces its own Find places with AI and H3) | In Mom's app: pick her site, add places and hotels from the Feast list, speakers filled in | CORS, catalog API, Lifehack prototype first |
| **10. Lifehack link** (both repos) | In Mom's app: her family's plans and invitations show up; what she adds shows in Feast Planner | fpclient, fpId, two-way merge |
| **11. The app on your phone, and polish** (Jen, Dec 4: PWA at the end) | Add Feast Planner to the home screen with its own icon, open it and use it with no signal, print the whole trip, the journal | Service worker, web app manifest and icons, offline queue, the forced update (as Lifehack's), print pages |
| **12. The site's board** | Read and post on your Feast site's board by topic, reply, report a post | Board tables, house rules on the admin page, Report and Hide, held phone numbers |

**Ready for the 2027 Feast (Oct 16; Jen, Dec 4).** Sessions **0 to 6, 4b, 5b and 11** are the must-haves, finished by **August 2027** so families can install it and plan before they travel. Session 11 (working with no signal) is on that list because signal at halls and hotels is often poor. Sessions 7, 7b, 8, 9, 10 and 12 come next; if time runs short they follow after the Feast. The planned order stays; if the earlier sessions run late, session 11 moves up ahead of 7.

Sessions 9 and 10 change Lifehack, so they follow Lifehack's CLAUDE.md (prototype and app together, side-by-side check when Jen asks).

### This repo's CLAUDE.md

**Started Dec 4** (`CLAUDE.md`). It was made from Lifehack's sections 1 (no command line), 1b (adapted: "never gate anything on one person's phone"), 2 (recap for Jen) and 3 (the prototype is the plan, match exactly), with these changes:
- Users are **families**, not Mom. Words in the app say "you", not "her".
- Add: "A kid's calendar lock is checked by the server on every save (with it off, a kid can save only their own plans, asks and wallet entries), never only on the kid's phone."
- Add: "Copied rules (`core/holydays.js`, `core/dates.js`, `core/feast.js`, `core/families.js`, the second tithe parts of `core/tithes.js`, sync and crypto) stay the same as Lifehack's. A change to one goes into Lifehack too, the same week."
- Add: "Nothing is published to the catalog without Jen's or a site helper's OK."
- Add: "Never copy anything from behind a sign-in, and link every catalog entry to its source."

---

## 11. Jen's answers (Dec 4)

1. **Name and address:** Feast Planner, at feast.immotus.app.
2. **Who can sign up:** invite-only at first; a switch on `/ops` opens it later.
3. **Church groups:** COGWA's sites only to start; others can be added later.
4. **Sign-in:** email link or 6-digit code, sent with Resend's free tier (Jen makes the account and adds its key in the Cloudflare dashboard, click path in the new repo's README at session 1).
5. **The catalog:** Jen runs the admin page and can name site helpers who keep their own site's schedule and hotels up to date.
6. **Mom's app:** waits for Feast Planner's catalog rather than building Find places with AI and H3 itself.
7. **Mom:** uses both apps.
8. **Mom's money:** an **I track my tithes elsewhere** option for anyone, which Mom uses; her own app keeps her second tithe.
9. **Ratings:** from all families (once 3 or more rate a place), plus your own family's.
10. **Kids' ages:** a birth date, optional; kid or adult picked by hand without one.
11. **Kids' phones:** any age; a parent decides.
12. **Kids inviting other families:** a kid with editing on can, but a parent OKs it first.
13. **Brothers and sisters:** can't see each other's wallets; only parents can.
14. **Public ratings:** one number counting app families and public raters together, with the split a tap away.
15. **Typed notes and tips on the public page:** shown only after Jen or a site helper OKs them.
16. **Places not on the list:** the public can suggest them, held for an OK.
17. **When the page is open:** year-round; older ratings count less.
18. **Colors:** navy and gold, the top row of `docs/design/mockup-blue-and-red.png` (`docs/design/README.md`).
19. **Installable app (PWA):** at the end, in session 11. Until then it's a web page in the browser.
20. **Kids on the server:** a kid with a phone gets a kid account (no email), with their own plans kept apart from the family's, so the server checks the calendar lock on every save (part 5).
21. **Public ratings:** one per place per phone; the scrambled address only spots floods, since families at the hall share Wi-Fi (part 7).
22. **PIN:** the PIN-locked key stays on that phone, never on the server (part 5).
23. **Full and limited access:** a family's adults have full access (the parents, several allowed) or limited access (no kids' Feast money, no family codes or removing people). Replaces "every adult the same" (Jen, Dec 4; part 1).
24. **Ready for the Feast:** sessions 0 to 6, 5b and 11 by August 2027; the rest after if needed (part 10).
25. **Smaller fixes:** a weekly GitHub Action warns when the copied Lifehack rules drift; a free map provider for Explore with its count on `/ops`; Explore shows an icon square when a place has no photo; the server's friend list is named in part 2; check in session 3 whether COGWA's housing and speaker lists are public.
26. **Let them in:** the phone asks "Is Sam with you?"; if not, call or text Sam first and compare the 6 digits (part 5).
27. **Church activities:** each family marks Going or Not going for each person; every family sees the count with kids by age band, never names (part 1, session 4b).
28. **Open activities:** a family can post an activity for everyone at their site; others join with one tap and see the host and the count (part 1, session 4b).
29. **Directory:** completely optional, every detail its own switch, adults only, kids never with contact details (part 1, session 7). Ideas from the MCCE co-op app's directory.
30. **Friends and the board:** friends are family to family, added by code, QR, directory or link, with Accept or Not now; a board per Feast site for adults, by topic, with Report and Hide and no private messages (part 1, sessions 7 and 12). Ideas from the MCCE co-op app's RSVP counts, suggested events and channels.
31. **How the app reads and works** (CLAUDE.md section 4): an average 11-year-old can use it; little to no automatic behavior that depends on marking something the right way; settings on one Settings page of tiles, with links to them from where people work; no explanatory copy on the page, help behind a small ⓘ; plain business-style wording that never talks down.
32. **Open activities and board posts:** show right away, with **Report** on each and **Hide** for Jen or the site helper. The OK rule stays for the catalog and the public rating page's notes (CLAUDE.md 1c).
33. **Prototype views:** a switch for **Before the Feast** / **During the Feast**, and one for whose phone it is: the group's organizer (a parent), a family's limited-access adult, a grown son in his own family, and a kid (Jen, Dec 4).
34. **Families and groups:** a family is the parents and their kids who aren't grown; a grown son or daughter is their own family. A **group** is the families traveling together, with one shared calendar (**Our group**), paybacks between families, and invitations from anyone in it (part 1).
35. **Words:** **Organizer** is the group's role. A family's adults have **Full access** or **Limited access** (Jen, Dec 4).
36. **Housing is a group setting:** the organizer picks **We stay together** (one shared stay with payment due dates everyone sees) or **Each family books its own** (Jen, Dec 4).
