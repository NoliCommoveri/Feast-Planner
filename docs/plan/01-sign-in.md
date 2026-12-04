# Signing in, phones and keys

**Sign up and get in (no passwords).**
- Type your email, get a link, tap it, you're in. Or, if the email is slow or you'd rather not wait, type the 6-digit code from the same email.
- Then your fingerprint (a passkey) unlocks the app on that phone from then on.
- A second phone or a tablet: on the first phone tap **Add a phone**, and type the 8-character code it shows on the new one (or scan the QR).
- A printable **recovery sheet**, as in Lifehack, for when every phone is lost.

Lifehack has one household and one key. Feast Planner has many people, many families and plans shared across families, so it needs a key for each:

- **Each person** has their own key pair, made on their first phone, never sent anywhere readable. Their phones unlock it with the fingerprint (passkey) or a 6-digit PIN; the recovery sheet holds it too. **The PIN-locked copy stays on that phone only, never on the server** (Jen, Dec 4): a 6-digit PIN has only a million choices, so a copy on the server could be guessed there. The copy the server keeps is locked only by a passkey, another phone or the recovery sheet.
- **Each kid's wallet** has its own key, locked for the kid and the family's full-access adults only, so brothers and sisters (grown ones too), limited-access adults and the rest of the group can't open it.
- **Each family** has a family key. When someone joins, a family member's phone locks the family key for the new person's public key. The server only ever passes it along, locked.
- **Each invited plan** has its own key, locked for each person invited.
- Leaving or being removed makes a new key for what comes next (Lifehack's "Removing a phone locks it out", per family).

**Email sign-in and the keys are two different things.** The link or code proves who you are and lets the server hand you your locked data. Your fingerprint, PIN, another of your phones, or your recovery sheet then unlocks it. So:

- **New phone, old phone still around**: sign in by email, then type the code your old phone shows. Done.
- **Every phone lost, recovery sheet kept**: sign in by email, scan the sheet.
- **Every phone lost, no sheet**: your own wallet and journal are gone (that's what "the server can't read it" means), but your family can let you back in: any family member's phone sees "Sam's new phone wants back in" and asks **Is Sam with you?** **Yes**: check that Sam's new phone shows the same 6 digits, then **Let them in**. **No**: "Call or text Sam first and ask them to read you their 6 digits", and only when they match, **Let them in**. The digits only prove the two phones are talking to each other; seeing Sam, or hearing Sam, proves it's Sam (Jen, Dec 4). Family plans and shared costs come back. The **ⓘ** next to **Print my recovery sheet** at sign-up says this.
- Synced passkeys (Google Password Manager on Android, iCloud Keychain on iPhone) carry the unlock to a new phone of the same kind by themselves, where the phone supports it; the code and sheet cover the rest.

**Sending the email.** Cloudflare can't send email to just anyone for free by itself. Plan: **Resend's free tier** (3,000 emails a month, 100 a day) with its key as a secret Jen adds in the Cloudflare dashboard. If that's ever used up, sign-in falls back to **Join with a code** from a phone already signed in, and `/ops` says so in red. (Jen, Dec 4: email link or code, with Resend.)

**Kids on the server (Jen, Dec 4).** A kid with their own phone gets a kid account: no email, tied to their family, and only a full-access adult of that family can set up or remove its phones. Each kid's own plans and asks are kept under the kid's account (still locked with the family key, so the family's adults can read them), apart from the family's plans. So the server can check every save without reading anything: a kid with **Can change the family's plans** off can save only under their own account and their wallet; a save into the family's plans is refused. Whether the switch is on or off is kept plain on the server next to the kid's account, set only by a full-access adult. The server stamps each save with who made it, which also gives "each change shows who made it".

**Join codes.** 8 characters, no look-alike letters (no 0/O, 1/I), case doesn't matter. A family code works for 7 days and for as many people as the adult who made it allows (default 10); **New code** turns the old one off. A sign-in code works once, for 15 minutes. Five wrong tries locks that code for an hour. Rate limits per address, as Lifehack has.
