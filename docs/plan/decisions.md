# Jen's decisions

Every answer Jen has given, numbered, newest at the bottom. All from Dec 4, 2026 so far. When an answer replaces an earlier one, the new one says so; the plan files hold only the current answer.

1. **Name and address:** Feast Planner, at feast.immotus.app.
2. **Who can sign up:** invite-only at first; a switch on `/ops` opens it later.
3. **Church groups:** COGWA's sites only to start; others can be added later.
4. **Sign-in:** email link or 6-digit code, sent with Resend's free tier (Jen makes the account and adds its key in the Cloudflare dashboard, click path in the new repo's README at session 1).
5. **The catalog:** Jen runs the admin page and can name site coordinators who keep their own site's schedule and hotels up to date.
6. **Mom's app:** waits for Feast Planner's catalog rather than building Find places with AI and H3 itself.
7. **Mom:** uses both apps.
8. **Mom's money:** an **I track my tithes elsewhere** option for anyone, which Mom uses; her own app keeps her second tithe.
9. **Ratings:** from all families (once 3 or more rate a place), plus your own family's.
10. **Kids' ages:** a birth date, optional; kid or adult picked by hand without one.
11. **Kids' phones:** any age; a parent decides.
12. **Kids inviting other families:** a kid with editing on can, but a parent OKs it first.
13. **Brothers and sisters:** can't see each other's wallets; only parents can.
14. **Public ratings:** one number counting app families and public raters together, with the split a tap away.
15. **Typed notes and tips on the public page:** shown only after Jen or a site coordinator OKs them.
16. **Places not on the list:** the public can suggest them, held for an OK.
17. **When the page is open:** year-round; older ratings count less.
18. **Colors:** navy and gold, the top row of `docs/design/mockup-blue-and-red.png` (`docs/design/README.md`).
19. **Installable app (PWA):** at the end, in session 11. Until then it's a web page in the browser.
20. **Kids on the server:** a kid with a phone gets a kid account (no email), with their own plans kept apart from the family's, so the server checks the calendar lock on every save (file 01).
21. **Public ratings:** one per place per phone; the scrambled address only spots floods, since families at the hall share Wi-Fi (file 09).
22. **PIN:** the PIN-locked key stays on that phone, never on the server (file 01).
23. **Full and limited access:** a family's adults have full access (the parents, several allowed) or limited access (no kids' Feast money, no family codes or removing people). Replaces "every adult the same" (Jen, Dec 4; file 02).
24. **Ready for the Feast:** sessions 0 to 6, 5b and 11 by August 2027; the rest after if needed (docs/sessions).
25. **Smaller fixes:** a weekly GitHub Action warns when the copied Lifehack rules drift; a free map provider for Explore with its count on `/ops`; Explore shows an icon square when a place has no photo; the server's friend list is named in file 10
26. **Let them in:** the phone asks "Is Sam with you?"; if not, call or text Sam first and compare the 6 digits (file 01).
27. **Church activities:** each family marks Going or Not going for each person; every family sees the count with kids by age band, never names (file 06).
28. **Open activities:** a family can post an activity for everyone at their site; others join with one tap and see the host and the count (file 06).
29. **Directory:** completely optional, every detail its own switch, adults only, kids never with contact details (file 07). Ideas from the MCCE co-op app's directory.
30. **Friends and the board:** friends are family to family, added by code, QR, directory or link, with Accept or Not now; a board per Feast site for adults, by topic, with Report and Hide and no private messages (file 07). Ideas from the MCCE co-op app's RSVP counts, suggested events and channels.
31. **How the app reads and works** (CLAUDE.md section 4): an average 11-year-old can use it; little to no automatic behavior that depends on marking something the right way; settings on one Settings page of tiles, with links to them from where people work; no explanatory copy on the page, help behind a small ⓘ; plain business-style wording that never talks down.
32. **Open activities and board posts:** show right away, with **Report** on each and **Hide** for Jen or the site coordinator. The OK rule stays for the catalog and the public rating page's notes (CLAUDE.md 1c).
33. **Prototype views:** a switch for **Before the Feast** / **During the Feast**, and one for whose phone it is: the group's organizer (a parent), a family's limited-access adult, a grown son in his own family, and a kid (Jen, Dec 4).
34. **Families and groups:** a family is the parents and their kids who aren't grown; a grown son or daughter is their own family. A **group** is the families traveling together, with one shared calendar (**Our group**), paybacks between families, and invitations from anyone in it (file 02).
35. **Words:** **Organizer** is the group's role. A family's adults have **Full access** or **Limited access** (Jen, Dec 4).
36. **Housing is a group setting:** the organizer picks **We stay together** (one shared stay with payment due dates everyone sees) or **Each family books its own** (Jen, Dec 4).
37. **Who's going on a plan:** each family or group plan has **Who's going**, everyone in the family unless someone picks fewer ("Mike takes Emma to mini golf"). The names show on the plan and on everyone's calendar; the calendar can show one person's plans; for a group plan each family picks its own people (Jen, Dec 4; file 05).
38. **I'm running late and Change of plans:** on a group plan, anyone in the group can send **I'm running late** (5, 10, 15 or 30 minutes), and anyone who can change the plan can send **Change of plans** (new time, new place or cancelled); it goes to everyone in the group. On an open activity, the host family's adults send them to the families who joined. They show on the plan and in notifications as soon as phones sync, and on the lock screen once the app is installed (session 11b) (Jen, Dec 4; files 05 and 06).
39. **Site coordinators** (replaces "site helpers"): Jen names a coordinator for a Feast site with a one-time code, several per site allowed, to keep sites she isn't attending up to date. They have the admin page for their sites only; Jen's **Sites** tab shows each site's coordinators and when it was last updated (Jen, Dec 4; file 04).
40. **History, as in Lifehack:** each service is marked **Went**, **Watched online** or **Missed** (with a reason), each plan **Went** or **Didn't go**, and **Past Feasts** keeps every year: services per person, what you went to and what you didn't (Jen, Dec 4; file 05).
41. **Send to:** sharing a code or link offers **Send to**, which lists family and group members who added a contact phone or email in My profile and directory families who listed theirs; it opens the phone's messages or email app, and the app never sends anything itself. Kids never appear (Jen, Dec 4; file 07).
42. **Running late on family plans too:** I'm running late and Change of plans also work on **My family** plans, sent to everyone in the family (Jen, Dec 4; file 05).
43. **Sign-up first, closed to everyone but Jen:** session 1 (sign-up) stays first. Until Jen turns on **Open sign-up to everyone** on `/ops`, only Jen and the people she gives a code to can get in. The switch stays off until she decides, about August 2027 (Jen, Dec 4; file 11).
44. **Clear everything on `/ops`, as in the MCCE co-op app:** while Jen tests, `/ops` has **Clear everything and start over** (every table, the migration record and the R2 photos; the database comes back as before the first migration) and **Clear the activity, keep the people** (keeps accounts, phones, families and groups; drops plans, wallets, costs and everything else). Each asks for a typed phrase (`DELETE EVERYTHING` or `CLEAR THE ACTIVITY`) and shows what will go, with row counts. Phones that synced before a clear forget what they had, so nothing comes back from a phone. While families other than Jen's are in the database, the health check on `/ops` says Clear everything is still on; it is turned off before sign-up opens (Jen, Dec 4; file 11; session 1).
45. **Test date on `/ops`:** **Today is** sets the date the whole app uses, on every phone, so Jen can switch between before, during and after the Feast while she tests. A date box plus **Before the Feast** (two weeks before the next Feast), **First day of the Feast**, **Last Great Day**, **After the Feast** and **Use the real date**. While it is set, every screen shows **Test date: Sun, Oct 17, 2027**, and `/ops` health says so if sign-up is open (Jen, Dec 4; file 11; session 1).
46. **Prototype first, the whole way through:** every feature is reviewed with Jen and built in the prototype only, one review at a time (`docs/sessions/R01` to `R11`), showing each view it touches: a family member, an organizer, a kid, a site coordinator, Jen. The friends, directory, invitations and board get full mocks. Building the app starts only when every review is done, and then each screen matches the prototype exactly in wording and styling (Jen, Dec 4; replaces the order in 24).
47. **One release, no stages:** families get every feature at once. Sign-up stays closed to everyone but Jen until every build session is done and she opens it, before the 2027 Feast (Oct 16). Nothing is held for "after the Feast" (Jen, Dec 4; replaces 24).
48. **COGWA Events:** Feast Planner works beside COGWA's official Events app and never copies it. Jen asks COGWA for a feed of their events (live without an OK once it exists, to confirm then), a yes/no **Sign in with COGWA** member check for the board, directory and open activities only, or else links. Every site, church service and activity has **Open COGWA Events**; announcements, registration, payment and the hotel block stay with COGWA (Jen, Dec 4; file 04; review R02).
49. **Feast Planner's core:** whatever COGWA offers, Feast Planner stays robust on its own for second tithe tracking, schedule planning with meals and non-official activities, and connecting with other members (Jen, Dec 4; files 05, 07, 08).
50. **Facebook group links:** a Feast site's official Facebook group shows as **Facebook group** beside **Open COGWA Events** on the site's page; Jen or the site coordinator adds the link; nothing is read or copied from it (Jen, Dec 4; file 04; review R02).
51. **Messages:** Feast Planner has its own messages, replacing "no private messages" (30): chats with a friend family, your group, or on a plan or open activity (read-only once the activity is over); locked so only the people in the chat can read them; adults only, never to or from kids; no temporary phone numbers. Report, notifications and how long chats are kept are settled in review R03 (Jen, Dec 4; files 07 and 10).
