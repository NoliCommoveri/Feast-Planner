# Session 1: Sign up

**Status:** planned, after the prototype reviews (decision 46). Branch and pull request: filled in when the session runs.

**What people can do after it:** Sign up with an email link or a 6-digit code, unlock with a fingerprint or PIN, print a recovery sheet, add a second phone.

**Behind the scenes:** Accounts, devices, codes, Resend, rate limits, the personal key; the sync engine adapted from Lifehack for many owners.

**On `/ops` too (Jen, Dec 4, decisions 43 and 44):** sign-up stays closed to everyone but Jen; **Clear everything and start over** and **Clear the activity, keep the people**, as in the MCCE co-op app, with phones forgetting what they had after a clear. **Today is**, the test date the whole app uses, with its **Test date** banner on every screen in the app and the prototype (decision 45).

**Read for this session** (nothing else unless one of these points to it):
- `docs/plan/01-sign-in.md`
- `docs/plan/11-architecture.md`
- `docs/plan/decisions.md`, searching for the words above, not reading it all

**Prototype screens it touches:** Sign up, Add a phone, Recovery sheet, Settings → Phones.

**Jen's steps:** Make a Resend account and add its key as a secret (`docs/setup.md`, added that session).

**Done when:** the prototype and the app match on every screen above (CLAUDE.md rule 3, when Jen asks), no screen jumps or loses typed values on any tap (CLAUDE.md 4.6), the tests pass, `README.md` lists what families can now do, and `docs/log/S01.md` is written.
