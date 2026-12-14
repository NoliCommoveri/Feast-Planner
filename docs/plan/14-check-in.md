# Check-in: Share where I am and Ask for check-in

Jen, Dec 14 (decision 123). A family can see where its people are at the Feast, by asking and by sharing, never by tracking in the background.

## What people do

- **Share where I am:** anyone in the family (adult, teen or kid) taps it and the phone sends its current spot once, with an optional note from a few taps ("At the hall", "At our stay", "Eating") or typed words. The family sees it: a name, the spot on a small map, the note and how long ago ("Emma · 4 min ago · At the hall").
- **Ask for check-in:** on a person's name in the family, a parent taps **Ask for check-in**. The person's phone gets an alert ("Mom asked you to check in"), even with Feast Planner closed once lock-screen alerts are in (session 11b), and one tap answers with **Share where I am**.
- **Find My and Family Link:** a kid's or teen's page has a link out to **Find My** (iPhone) or **Google Family Link** (Android) for parents who want constant tracking. Feast Planner doesn't do that itself.

## What it doesn't do (and why)

- **No live or background tracking.** A web app (and the Play Store wrapper, file 15) can only read the phone's location while it is open on screen. A live map that silently stops when the screen locks would give a parent false confidence.
- Nothing is shared without a tap on the phone being located. The phone asks for location permission the first time, and **Share where I am** works without the permission ever being left on.

## Privacy

- A shared spot is an encrypted `checkins` record (member, lat, lon, accuracy, at, note, askedBy) under the **family key**, like family plans (file 10). The server passes it sealed and never sees where anyone is.
- **Ask for check-in** goes as a sealed message; the lock screen shows "Check-in request" until the phone opens it.
- Old spots are dropped by every phone and the Worker after a set time (open below); `/ops` health shows only a count.
- Seen only by the family, never the group, friends or the site. A kid's spot is seen by the whole family, as their plans are (file 03).

## Open for Jen (review R12)

1. Who can tap **Ask for check-in**: parents (full access) only, or any adult in the family? Recommended: any adult in the family can ask anyone; a kid or teen can ask a parent.
2. Can a kid or teen turn sharing off? Recommended: no switch, since nothing is ever shared without their own tap.
3. How long a shared spot stays: recommended until the end of that day.
4. Where the family's latest spots show: recommended a **Where we are** card on Home (only when someone shared today) and on each person's name in the family.
5. The map picture: loading map tiles tells the map service which area is being viewed (not who). Recommended: show the map only when tapped, with **Open in Maps** beside it.
