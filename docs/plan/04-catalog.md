# The Feast catalog

**The Feast, preloaded.**
- Pick your **Feast site** for the year from the list: one per family, picked by a full-access adult (Jen, Dec 4). Starting a group picks the group's site; a family started from a group invite has the group's site filled in (Jen, Dec 4). The site's dates, hall, service times and (once posted) the **speaker schedule** are already there.
- **Where to stay**: the site's hotel list (with any group rate and the booking link), plus other lodging nearby. Tap **Make this our stay**: a short form with the hotel filled in, check-in and check-out (set to the day before and after the Feast), confirmation number, total cost and, for a group that stays together, payments with due dates; **Save** opens Our stay, which shows who set it (Jen, Dec 4).
- **Places to eat** and **Things to do** near the hall, with what others thought, kid and adult prices where known, and clean-food notes ("has turkey bacon", "shellfish on most of the menu"). Save the ones you like to your list; add your own.

Public, plain, read by everyone, cached on phones for offline. One set per Feast site per year.

| What | Where it comes from | How it gets in |
|---|---|---|
| Holy-day dates and Feast days | The holy-day table in `core/holydays.js` (already in Lifehack) | Copied in |
| Church activities (Family Day, teen dance, seniors' lunch…) | Each site's posted activity schedule | The same admin page as the sites; site coordinators keep their own site's list |
| Feast sites: city, hall, address, service times | COGWA's Feast pages, each year | **Admin page**: Jen pastes the page or list; Claude Haiku reads it into rows; Jen checks each one and taps **Publish**. A scheduled Haiku web search (Lifehack's H3 idea) can find new posts by itself and put them in Jen's queue, never live without her OK. |
| Speaker schedules | Each site's posted schedule | The same admin page, plus a **site coordinator** role (below). Speaker names matched to COGWA's minister list (the same list Lifehack's Bible study uses). |
| Hotels | Each site's housing list (group rates, booking links, cut-off dates) | Admin page, as above |
| Restaurants and activities | **OpenStreetMap** (free; no key) within a set distance of the hall, refreshed weekly | The Worker pulls them by itself; Haiku adds a short clean-food note and a category only when the menu is public. OpenStreetMap often has no photo and spotty hours in small towns, so many Explore cards show the tinted icon square, not a photo. |
| Reviews and tips | People using the app | **Suggest a place** and a 1 to 5 star "what we thought" from anyone signed in; shown as "4.6★ from 23 Feast families" once 3 or more rate it. Jen (or the site coordinator) can hide one. |

**The map on Explore** uses a free map provider that allows apps (such as OpenFreeMap), not OpenStreetMap's own map servers, whose rules don't allow an app's heavy use. Its count goes on `/ops` against its limit. Picked in session 5.

**To check in session 3:** whether COGWA's Feast housing lists and speaker schedules are public. If any are only on the member pages, they come from the site coordinator typing them in, never copied.

**Not copied:** anything behind a members-only sign-in (COGWA's member pages), Google or Yelp reviews (their terms forbid it, and Google's place data costs money). Every catalog entry links back to where it came from.


**COGWA and its Events app (Jen, Dec 4; waiting on COGWA).** COGWA's official **COGWA Events** app (Google Play and the App Store) carries each event's full schedule, announcements and info (registration, hotel reservations, payment, locations, fees, parking). Feast Planner works beside it, never copies it, and keeps its own look and words so nothing reads as an official COGWA app. Jen is asking COGWA (`docs/cogwa-request.md`) for one of three things, best first:
1. **A feed**: the same events the Events app shows (day, start and end, title, details, location), sent to the Worker by webhook or fetched with a key. Entries from it show **From COGWA** with the date updated and go live without an OK (COGWA is the source); moved or cancelled events update themselves. Jen confirms this rule when the feed exists.
2. **A member check**: **Sign in with COGWA** that answers only yes or no, kept as a **Verified member** badge; no name, email or member number stored. Used only for the shared parts (the board, the directory, posting open activities), never to sign in, so Feast Planner works when COGWA's check is down.
3. **Links only**, if neither: each site's feast.cogwa.org page and the Events app.

Either way, every Feast site, church service and church activity has **Open COGWA Events**, and the site page links COGWA's own registration, payment and hotel-block pages. How the two divide the work:

| COGWA Events | Feast Planner |
|---|---|
| Full Schedule | The same church activities on the site's days (feed or site coordinator), linked back |
| Your Schedule (a star, for yourself) | Going / Not going per person, counts with kids by age, plans around it, the group sees it |
| Announcements | Stay in COGWA Events; **Open COGWA Events** goes there |
| Info: registration, hotel, payment, fees, parking | Links to COGWA's pages; locations and parking on the site page with the source |

**The site's Facebook group (Jen, Dec 4).** A Feast site that has an official Facebook group (run by the church or the site's organizers) shows **Facebook group** beside **Open COGWA Events** on its page. Jen or the site's coordinator adds the link on the admin page; nothing is read or copied from the group, since it sits behind a Facebook sign-in.

Nothing is taken from the Events app without COGWA's OK, even though it opens without a sign-in. **Feast Planner stands on its own** whatever COGWA decides: the second tithe wallet, planning with meals and non-official activities, and connecting families are its core (decision 49). Shown in the prototype in review R02.

**Other church groups' sites** (UCG, LCG and others keep the Feast too): the catalog has an `org` field from day one so they can be added later without changes. COGWA only to start (Jen, Dec 4).

**Site coordinators (Jen, Dec 4).** Jen can't keep every Feast site current herself, especially sites she isn't attending, so she names a **site coordinator** for a site (on screen, **App site coordinator**; decision 127): a trusted person with a Feast Planner account. Several per site are allowed, and one person can coordinate more than one site.
- Jen names one on the admin page: **Sites** → a site → **Name an app site coordinator** shows a one-time code (7 days) to send them; they type it in while signed in. Jen can remove a coordinator there too.
- **Sites** lists every site with its coordinators and when it was last updated; a site with no coordinator shows **Name one**.
- A coordinator sees the same admin page, limited to their sites: **Catalog** (paste the site page, speaker schedule or housing list, check and **Publish**; fix a service or speaker; church activities, hotels and places), **Held** (OK or hide typed notes), **Reports** (hide or keep reported open activities and board posts), **QR cards**, and the church activity counts.
- They can't name other coordinators, see other sites, or reach `/ops`. Everything they publish shows who published it, and Jen can undo it.

**How the catalog reads (Jen, Dec 4).** Explore: search, the map, then tiles **Food**, **Activities**, **Hotels**, **Saved**, **Planned** (decision 119: hotels are booked once, activities are looked at all Feast; decision 121: Planned lists places already on this Feast's plans, and each card for one shows **✓ Planned · day**, or **✓ Our stay**). Each list has **Sort** (decision 122): Closest (the default), Best rated, Price: low to high, Price: high to low, A to Z, Z to A; each opens its own page with chips by kind, the closest 6 to the hall first, then **Show more**; a search hides the map. A clean-food tip shows as a small green leaf in lists (tap for a pop-up) and in full on the place's page. The Feast site page: name, hall, address, dates and source; **Services** (its own page, one day at a time); **Directions**; **Open COGWA Events** and **Facebook group**; **From COGWA** links. Settings has an **Admin** tile for Jen and site coordinators; the admin page has a **Site links** tab for those links, each with **Copy to all sites** for Jen.

**Watch online (Jen, Dec 4).** Each Feast site's webcast link (added on the admin page's **Site links** as **Webcast**) opens from **Watch online** on every service and on the Feast site page; nothing is copied from the webcast.

**Directions (Jen, Dec 4).** Every place, the Feast site's hall, each service, church activity, open activity and plan with a place has a **Directions** button with a directions icon. It opens the phone's own map app (Google Maps or the phone's map app on Android, Apple Maps on iPhone) with the address filled in, so the map app shows how far it is from where you are now and how to get there. Feast Planner never asks for or keeps anyone's location; the map app does that. The distance on each place stays "from the hall".
