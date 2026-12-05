# Session 11b: Alerts on your lock screen

**Status:** planned. Branch and pull request: filled in when the session runs.

**What people can do after it:** Get **I'm running late** and **Change of plans** on the lock screen, even with Feast Planner closed: from your group, and from the host of an open activity you joined. Get "New message · <chat>" for new messages (never the words; decision 89), mute a chat with the bell at its top. Turn them off in Settings.

**Behind the scenes:** Web push (an iPhone gets pushes only once the app is on the home screen, so this follows session 11); push subscriptions per phone; the server passes on a sealed message for group plans and the phone opens it; a count of pushes sent and failed on `/ops`. Lifehack's push code (`worker/src/push.js`) is the place to start.

**Read for this session** (nothing else unless one of these points to it):
- `docs/plan/05-planner.md` (I'm running late, Change of plans)
- `docs/plan/06-activities.md` (open activities)
- `docs/plan/10-privacy.md`
- `docs/plan/decisions.md`, searching for the words above, not reading it all

**Prototype screens it touches:** Settings (an **Alerts** tile), Notifications.

**Jen's steps:** None expected.

**Done when:** the prototype and the app match on every screen above (CLAUDE.md rule 3, when Jen asks), no screen jumps or loses typed values on any tap (CLAUDE.md 4.6), the tests pass, `README.md` lists what families can now do, and `docs/log/S11b.md` is written.
