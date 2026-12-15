# The public rating page

A page anyone can open, no app and no sign-in, at **feast.immotus.app/rate** (and `/rate/<site>` for one Feast site), so ratings come in from everyone at the Feast, not only families using Feast Planner.

**Open year-round** (Jen, Dec 4), so places rated after one Feast help plan the next. Each rating keeps its year; ratings over 2 years old count half, and over 5 years old drop off the number (still on the admin page).

**What someone sees**
- The Feast site (picked from COGWA's list, or already picked from the link), then its **Places to eat** and **Things to do** in two tabs, with a search box and the categories as chips (Breakfast, Seafood, Outdoors…).
- Each place: name, category, about how far from the hall, and its rating so far.
- Tap one: **How was it?** 1 to 5 stars, big enough for a thumb. Then, all optional: **Clean food tips** (chips: "Turkey or beef bacon", "Most dishes have shellfish", "Pork in a lot of dishes", "Substitutes on request", and a short line in their own words), **Suitable ages:** (**All ages**, **Between** or **Adults**; Between has **Ages from** and **To**, either one may be left empty, shown as "Ages 6 to 12", "Ages 10 and up" or "Ages 12 and under"; a roller coaster suits 12-year-olds, not 5-year-olds; Jen, Dec 4 and Dec 14, decision 133), **Estimated cost:** (**Per adult** and **Per kid**; **New rate** adds a kid rate that must have an age range, **Ages from**, **To** and **Cost**, and the plain kid box then reads **Other kids**; **Adults** under Suitable ages drops the kid boxes; shown as "$45 per adult, $35 per kid, free for ages 0 to 2"; Jen, Dec 4), **Would return:** (Yes / No) and a short note (200 characters).
- **Send**, then "Thanks! Your rating counts toward 4.6★ from 24 people." and **Rate another**.
- **Not on the list?** lets them type a place's name and town; it goes to Jen's (or the site coordinator's) queue, never straight onto the list (Jen, Dec 4).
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
- Notes and typed clean-food lines are held until Jen or that site's coordinator taps **OK** on the admin page (stars and chip answers count right away; Jen, Dec 4). A batch of near-identical ratings in a short time (the same few addresses, all 1★ or all 5★) is held for a look and shown on `/ops`; ordinary ratings from a shared Wi-Fi are not.
- **Hide** on any rating, on the admin page. A place owner can't remove ratings, but Jen can.
- Behind the page's **ⓘ**: "Ratings are opinions from Feast attendees, not kitchen inspections."

**How it feeds the app**
- Public ratings go into the same public catalog as the app's (file 04), so everyone in Feast Planner and Mom's own app (session 9) sees them, with the clean-food tips and kid prices too: nobody types them twice.
- A family in Feast Planner who rates a place in the app counts once, not again on the public page if they use both (the app rating wins for that family).

**Records (public, plain, in the catalog):** `ratings { place, site, year, source: 'public' | 'app', stars, kids, costAdult, costKid, again, tips: [chip], tipText, note, held, hidden, day, who: hashed address or family id }`. Only counts and the held notes ever show on `/ops`.
