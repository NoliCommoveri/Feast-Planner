# What Lifehack builds for Feast Planner

Everything decided in Feast Planner's sessions that has to be built in **Lifehack**, in one list (Jen, Dec 22). Checked against Lifehack version 0.69.3. Nothing here is built in Lifehack yet unless it says so. It is done in Lifehack sessions, under Lifehack's own rules (its prototype and app together), never from a Feast Planner session. "Decision N" is `docs/plan/decisions.md` in Feast Planner; the numbers are only for looking up the reason.

**Order:** part 1 can be built now. Part 2 waits for Feast Planner's catalog (its session S03). Parts 3 to 5 wait for Feast Planner's accounts, plans, wallet and shared costs (S01, S04, S07, S08), so they come with its session S10.

## 1. Rules that must match (can be built now)

1. **Offering and Donate as preset Feast categories** (decisions 59 and 142). Donate is for money given to local charities. Lifehack has Lodging, Food, Travel, Entertainment, Gifts and Other. Add both to plans already saved, before Other, and don't add a second one if she already made her own Offering or Donate. The limit of 12 categories stays.
2. **Offering for: First holy day or Last Great Day** (decision 143). Picking Offering asks which one, and it is required. The entry reads "Offering · First holy day". The services on those two days have an **Offering** button that opens Log Feast expense with Offering and the day picked.
3. **Feast budget and category budgets** (decision 159):
   - A slider with number boxes under it, always in step: the total runs $0 to $7,000+, and the box takes more.
   - **Each category** is set by **Percentage** or **Dollar amount**. Today Lifehack has one choice for the whole plan. A percentage follows the total when it changes; a dollar amount stays. Convert saved plans so no dollar changes.
   - **Uncategorized** is whatever isn't assigned to a category, plus spending in categories with no budget. Log Feast expense offers it too.
   - Removing a category moves its expenses to **Uncategorized**. Today they move to Other.
   - Setting more than the total says so in red and still saves.
4. **Over budget wording** (decision 152): "Over budget by $518" in red in place of the percentage and what's left; a category reads "Over by $20". The expense saves with no extra message.
5. **Spending past the second tithe logged** (decision 151): Lifehack now says "This is $40 more than your second tithe left" and saves the $40 as her own money. Feast Planner saves the expense and offers **Log more tithe funds?** with the difference filled in, or **Not now**. **My own money** stays as a choice under Paid with. **Open question for Jen, below.**

**Already the same in Lifehack, nothing to build:** I'll cover it, for a whole family or some of its people (155); Paid for you as a gift or paid back later (156); splits even, by people with kids Full, Half or Free, or by amounts (153); Went, Watched online or Missed with its reasons (40).

## 2. Reading Feast Planner's catalog (no account needed)

Replaces two planned Lifehack features, **Find places with AI** and **H3 (Feast site from COGWA's list)**. Both are still listed as next in Lifehack's README and `docs/HOLY-DAYS-PLAN.md`; take them off (decision 6). Sabbath services all year (S1) is next there instead.

6. **Feast site:** pick from Feast Planner's list; a typed site still works.
7. **Services:** each Feast service's time and planned speaker fill in from the site's schedule. A time or speaker she typed is never overwritten.
8. **Add from the Feast list** on **Places to eat** and **Things to do**: one tap copies a place in.
9. **Add from the Feast list** on **Where I'm staying**: the site's hotels, one tap to add.
10. Each copied entry keeps `catalogId`. When the catalog changes, it offers the update and never changes her own notes.

## 3. Link Feast Planner

11. **Feast → Link Feast Planner:** shows 6 digits. Feast Planner shows **Let Lifehack in?** with the same 6 digits; **They match** links them.
12. **Works from any phone signed in to Lifehack**, including a helper's: link, unlink and see the status. The link is one encrypted Lifehack record, so every phone has it.
13. **A Feast Planner line** on the Feast page and in Settings: linked or not, and when it last updated, with **Unlink**. Unlinking keeps what's already in Lifehack.
14. **The phone does the work.** At each Lifehack sync, the phone also reads and writes her Feast Planner records, encrypted. The two servers never talk to each other and neither can read the records.
15. **Same record, never doubled:** each shared record keeps `fpId`. Changes merge field by field; a change and a delete at once keep the change.

## 4. Money, entered only in Lifehack (Jen, Dec 22; decision 161)

16. **Send her Feast money to Feast Planner** after every change and sync, sealed for her own wallet:
    - Second tithe available, the Feast budget, each category's budget and spending, and when it was updated.
    - Each Feast expense: date, category, amount from second tithe, what, where, the plan it goes with, and which holy day for an Offering.
17. **Never sent:** bank accounts and balances, paychecks, first and third tithe, cash envelopes, which account or card paid, receipt photos, and the part paid with her own money.
18. **Feast Planner's numbers equal Lifehack's to the cent.** Money paid back into second tithe comes off the expense, as Lifehack already counts it. A changed or deleted expense changes there too.
19. **Open Lifehack** in Feast Planner opens Lifehack on Feast money. **Log expense** on a plan, and **Offering** on a service, open **Log Feast expense** with the plan, place, day, category and amount filled in. The details travel in the part of the address that is never sent to a server.

## 5. Shared costs, both ways

20. **Costs she pays:** Lifehack's **I paid for something shared** gets her Feast Planner group's families under **Split with**. The group then sees the cost and what each family owes in Feast Planner. A cost split only with people outside the group stays in Lifehack.
21. **Match people once:** the first time, pick which Lifehack person or family is which Feast Planner family. Lifehack splits between people; Feast Planner splits between families.
22. **Costs others pay:** Lifehack's Shared costs lists them with her share (today it lists only costs she paid). **Paid back** then asks to log it as a second tithe expense, with the amount filled in, or **Not now**.
23. **Paid back and I'll cover it** marked in either app show in both.
24. **Paid for you** stays private to her in both apps; the family who paid is never told.

## 6. Plans, places and the journal, both ways

25. Her group's plans, invited plans and who's going show in Lifehack's Feast planner and Friends going, tagged **From Feast Planner**.
26. Her own stays, places, plans, services and journal are the same records in both apps, changed from either.

## Behind the scenes in Lifehack

- `fpclient.js`: Feast Planner's sync and keys in Lifehack's phone code.
- Lifehack's page security setting (`connect-src 'self'` in `public/_headers`) blocks the phone from reaching Feast Planner; add `https://feast.immotus.app`.
- No database change: the link, `fpId` and `catalogId` sit inside her encrypted records.
- `core/tithes.js` is one of the files copied into Feast Planner, so its part 1 changes are copied back the same week. Copied files Lifehack has already changed (`study.js`, `merge.js`, `crypto.js`, `cogwa.js`) are Feast Planner's to refresh.

On Feast Planner's side: its server must allow Lifehack's address to call it, and it needs the sealed wallet record in part 4 (session S10).

## Open questions for Jen

1. **Item 5:** in Lifehack, should spending past her second tithe offer **Log more tithe funds?**, or keep counting the extra as her own money? Lifehack works out second tithe from her paychecks, so it already knows the total. Recommended: keep the amount as her own money there, and only reword it.
2. **Item 2:** decisions 59 and 142 cover the two categories; asking which holy day an Offering is for wasn't said for Lifehack. Recommended: yes, so an Offering reads the same in both.
