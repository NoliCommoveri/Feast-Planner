# The plan

Jen's ask (Dec 4, 2026): "A whole standalone feast planner app that families could use to function like a shared calendar app but preloaded with feast info. … It would allow individuals to track their second tithe wallets, join a family for shared scheduling, and invite friends in other families to join them for activities. We would preload it with speaking schedules, housing, restaurant, and activities from various sites. No cost, encrypted data, easy magic link or 'input this code' for signups and family joins. … And plan to let us easily integrate into mom's app for relevant info so she doesn't have to type twice."

**Feast Planner**, at **feast.immotus.app**: a free Feast of Tabernacles planner. Families plan inside **groups** (the families traveling together) on a shared calendar preloaded with each Feast site's services, speakers, hotels, places and church activities. Each person has a private second tithe wallet. Personal records are encrypted on the phone. **Invite-only at first**: Jen starts the first families, then anyone with a code or an invitation joins; a switch on `/ops` opens sign-up later.

One file per topic. Each holds only the current plan; the history of an answer is in `decisions.md`. Keep each file under about 150 lines: split it when it grows.

| File | What's in it |
|---|---|
| [`01-sign-in.md`](01-sign-in.md) | Sign-up, passkey and PIN, add a phone, recovery sheet, Let them in, email, kid accounts, join codes |
| [`02-families-and-groups.md`](02-families-and-groups.md) | Family, full and limited access, group, organizers, the housing setting, paybacks between families |
| [`03-kids.md`](03-kids.md) | The kids' version: phones, Ask to add, calendar lock, kid wallet, invitations |
| [`04-catalog.md`](04-catalog.md) | Sites, services, speakers, hotels, places, church activities, the map, sources |
| [`05-planner.md`](05-planner.md) | Days and slots, who sees a plan, invitations, Going / Maybe / Can't |
| [`06-activities.md`](06-activities.md) | Who's going to church activities, counts by age band, open activities |
| [`07-social.md`](07-social.md) | The directory, friends, the site's board |
| [`08-wallet-and-costs.md`](08-wallet-and-costs.md) | Second tithe wallet, shared costs, the group's stay payments |
| [`09-rating-page.md`](09-rating-page.md) | The public `/rate` page |
| [`10-privacy.md`](10-privacy.md) | Who sees what, what the server sees, what it never does |
| [`11-architecture.md`](11-architecture.md) | Worker, D1, R2, copied Lifehack rules, records and tables, offline, free limits |
| [`12-lifehack-link.md`](12-lifehack-link.md) | Joining up with Mom's app |
| [`13-serving.md`](13-serving.md) | Serving at the Feast: members' volunteer commitments, department heads' schedules |
| [`14-check-in.md`](14-check-in.md) | Share where I am, Ask for check-in, the Find My and Family Link links |
| [`15-app-stores.md`](15-app-stores.md) | Google Play (the wrapper, what Google requires, who does what); the App Store question |
| [`16-release-notes.md`](16-release-notes.md) | Release notes: the dated list of changes in Settings and on a public page |
| [`17-lifehack-build-list.md`](17-lifehack-build-list.md) | Everything Lifehack builds for Feast Planner, in one list |
| [`decisions.md`](decisions.md) | Every answer Jen has given, numbered |

The order of work is in [`../sessions/`](../sessions/README.md). The look is in [`../design/`](../design/README.md).
