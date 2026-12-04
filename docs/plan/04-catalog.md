# The Feast catalog

**The Feast, preloaded.**
- Pick your **Feast site** for the year from the list. The site's dates, hall, service times and (once posted) the **speaker schedule** are already there.
- **Where to stay**: the site's hotel list (with any group rate and the booking link), plus other lodging nearby. Tap one to make it your stay; add your check-in, check-out and confirmation.
- **Places to eat** and **Things to do** near the hall, with what others thought, kid and adult prices where known, and clean-food notes ("has turkey bacon", "shellfish on most of the menu"). Save the ones you like to your list; add your own.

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


**Other church groups' sites** (UCG, LCG and others keep the Feast too): the catalog has an `org` field from day one so they can be added later without changes. COGWA only to start (Jen, Dec 4).
