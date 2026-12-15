# Google Play, and the App Store question

## Google Play (Jen, Dec 14, decision 124)

Feast Planner goes on the Google Play Store as a thin Android wrapper (a Trusted Web Activity) around the installable app from session 11. It still runs from feast.immotus.app and runs on Chrome, so passkeys, the recovery sheet, offline use and lock-screen alerts work the same. Merging on GitHub still updates everyone; a new store release is needed only when the wrapper itself changes. iPhones keep **Add to Home Screen** (rule 1b: nothing works only on one kind of phone).

**What the app needs first** (Google's rules; each goes into the prototype in review R13):
- **Delete your account**, in the app (Settings) and on a web page without signing in (feast.immotus.app/delete, sends a code to the email). What happens to the family's shared records, a kid's account and a group someone organizes is decided in R13.
- **Block** a person or family, alongside Report and Hide (posts, open activities, messages, friend requests), because the board, open activities and chat count as user posts.
- **A privacy policy page** at feast.immotus.app/privacy, from file 10, linked in Settings and the store listing.
- **A way in for Google's reviewer** while sign-up is closed: a reviewer sign-up code made on `/ops`.
- **Kids:** the audience includes children, so Google's Families policy applies: no ads or tracking tools (already true), and location from a kid only with a parent's consent (the kid is added by a parent; check-in is only ever shared by a tap, file 14).
- **No COGWA name in the store title**; the listing says "for families keeping the Feast" and that it isn't an official church app.

**Who does what:**
- Claude: a GitHub Action builds the Android package (the `.aab` file) to download from GitHub; the Worker serves `/.well-known/assetlinks.json`; the store listing text, the data-safety and content-rating answers, screenshots, the 512px icon and the 1024×500 feature graphic.
- Jen, in a browser: open a Google Play Developer account ($25 once, ID check), send Claude the SHA-256 fingerprint from Play Console → **Setup** → **App integrity**, upload the package, fill in the listing from Claude's text, and run the **closed test** (at least 12 testers for 14 days, required for new personal accounts) before going public. Steps go in `docs/setup.md` when session S14 runs.
- Timing: the closed test needs two weeks, so S14 runs at least three weeks before sign-up opens for the 2027 Feast (Oct 16).

## The App Store (iPhone): not for 2027 (Jen, Dec 14, decision 125)

iPhones use **Add to Home Screen** from Safari (passkeys, offline, and lock-screen alerts once on the home screen). Look at the App Store again after the 2027 Feast if families ask. What it would take then:
- An Apple Developer account ($99 a year) and App Store Connect, all in a browser; Claude builds and signs the app on a GitHub Actions Mac, with an App Store Connect API key Jen adds as a GitHub secret.
- Apple turns down apps that are only a website in a frame (App Review guideline 4.2), so the iPhone app needs real native parts: native lock-screen alerts (Apple's push in place of web push), and likely native share and location.
- Passkey unlock inside the wrapper needs an "associated domain" set up between the app and feast.immotus.app; to be tested before committing.
- Every update to the native parts goes through Apple's review; the web parts still update by merging.
