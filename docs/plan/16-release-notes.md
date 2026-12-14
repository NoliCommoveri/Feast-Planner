# Release notes

Jen, Dec 14 (decision 126). Once real families are in, every update or improvement they would notice is listed in the app with the date it arrived, so nobody has to guess what changed.

## What people see

- **Settings → Release notes**: a tile on the Settings page. It opens a list, newest first, grouped by date: "Mar 3, 2028" then one line per change, by screen ("Calendar: Plans show their end time." "Wallet: Receipt photos can be cropped.").
- The same list as a public page at **feast.immotus.app/release-notes**, with no sign-in, so the Google Play listing and anyone deciding whether to join can link to it.
- The first entry is the release itself ("Feast Planner opens to all families"), on the day sign-up opens. Nothing from before that (the review and build sessions) is listed.

## How entries are written

- Claude writes the entry in the same pull request as the change, in the CLAUDE.md 4.4 style: direct and specific, the screen first, no "Yay" and no technical words. Only things a family would notice, including fixes they would notice ("Wallet: Totals no longer double-count a split cost."). Behind-the-scenes work isn't listed.
- **One date heading per day (Jen, Dec 14).** A session adds lines, never its own heading. Everything that goes live on the same day shows under that day's one heading, with the later session's lines added to it; there are never two headings for one date. Because the date is recorded when each change goes live and the page groups by that date, this holds even when two sessions merge on the same day.
- **The date fills itself in.** An entry is added without a date; the first request after the deploy records the date it went live (the same way migrations apply themselves). Jen does nothing but merge.
- It matches rule 2's recap: what the recap lists as new for families is what the entry says.

## Open for Jen (review R10)

1. How people know there's something new. Recommended: a small **New** tag on the Release notes tile (and a dot on Settings) until they open it once; no pop-up and no banner on Home.
2. Whether fixes are listed. Recommended: yes, when a family would notice the difference.
3. Whether a big update also goes in the bell's Notifications. Recommended: no; the bell stays for things to answer (as with messages, decision 89).
