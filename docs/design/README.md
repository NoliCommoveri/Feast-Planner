# Visual direction (Jen, Dec 4)

Jen's mockups of the four main screens, in four color directions. They show **the look and the layout**. The words, numbers and places in them are sample data: the real Feast dates come from the holy-day table (the 2027 Feast is Oct 16 to Oct 23, not Oct 2 to 9), and the real places from the catalog.

| File | Colors |
|---|---|
| [`mockup-green.jpg`](mockup-green.jpg) | Deep forest green and cream, gold and teal icons (a screenshot from Jen's phone) |
| [`mockup-purple.png`](mockup-purple.png) | Royal purple and soft lavender-white |
| [`mockup-blue-and-red.png`](mockup-blue-and-red.png) | Top row: navy and gold on cream. Bottom row: rust red and gold on cream |

**Jen picked navy and gold (Dec 4):** the **top row of `mockup-blue-and-red.png`**. Build to it:
- **Navy** header bar, bottom bar and page frame (around `#1B3A6B`), with white text and icons on it.
- **Gold** (around `#F2C230`) for the open tab's block, the picked day chip, the **All** chip, the big buttons (**Add plan**, **Log expense**) with navy text, and the wallet's progress bar.
- **Cream** page (around `#FBF6EA`) with white cards.
- **Scheme colors only (Jen, Dec 5; decision 101).** Navy, gold, cream and white, with slate grays for quiet things. No green, orange, tan or bronze anywhere: icon squares are navy on pale blue or navy on pale gold; pills are pale blue (a kind or label), solid navy with white words (done: Going, Paid back), solid gold with navy words (needs you: Answer), or pale slate with an outline (not set, Not going, past). Red only for delete and errors. Map pins: gold for food, navy for lodging, slate for activities.
- The exact colors are picked in session 0's prototype from the mockup, and checked for contrast (text readable in sunlight, at least 4.5 to 1).

The green, purple and rust versions stay here as the other directions she looked at.

**How it reads (Jen, Dec 4; CLAUDE.md section 4):** usable by an average 11-year-old; settings on one Settings page of tiles, linked from where they're used; no explanatory text on screens (help behind a small ⓘ); plain business-style wording, never cute or talking down. Where a mockup shows a line of explanation (like "🔒 Only you can see this"), it becomes an ⓘ or an icon with no sentence.

**No wall of text (Jen, Dec 4; CLAUDE.md 4.7):** no page people open daily or often is longer than 1150px (Jen, Dec 5; was 1100px) (about 1.5 screens of Jen's Galaxy S23 Ultra), at any phone width; pop-ups and forms are exempt. Longer content becomes tiles or buckets: filter chips, tabs, or tiles that open their own page. A page only slightly too long may fold a section into a collapse (a heading with a count, opens on tap). The Calendar's day is exempt: it holds a whole day (decision 102).

**Side by side lines up (Jen, Dec 4; CLAUDE.md 4.5):** fields or values next to each other use the `.cols` grid, so the boxes line up whatever the labels' lengths or wrapping.

## What all four share (build to this)

- **A colored header bar** with a white icon and the screen's name, and one action on the right (bell and profile on Home; family on Calendar; settings on Wallet).
- **A bottom bar with five tabs: Home, Calendar, Explore, Social, Wallet** (Social added Dec 5, decision 86; the mockups show four), each an outline icon over its name; the open tab sits in a filled rounded block. Social's icon shows the number of chats with unread messages. Kids' phones keep their own three tabs.
- **Cream or near-white page, white rounded cards** with soft shadows; icons in small tinted squares on the left of each row; rounded pill chips; one big full-width rounded button at the bottom of a screen (**Add plan**, **Log expense**).
- **Home**: "Good morning, Jen" with a leaf; a photo banner "Feast of Tabernacles" with the site and dates; three counts under it (days, Family of 4, 3 plans); **Today · Sat, Oct 2** with **View calendar ›** and the day's plans (icon, name, a small line, time on the right); **Friends going to this site** with **View all ›** and round photos, "+5".
- **Calendar ("Family calendar")**: ‹ the day's name ›; a row of day chips (weekday over date, the picked one filled); each plan as a card with its time on the left (8:00 AM), icon, name, a small line (My family, Invited · 3 families, Maybe 2, Speaker: John Carter) and **›** (decision 104; the mockup's **⋯** opened nothing different); **+ Add plan**.
- **Explore**: a search box "Search places and activities"; chips **All**, **Food**, **Hotels**, **Activities**; a map with pins (fork and knife, bed, mountain) around **Feast Hall**; then cards with a photo, name, "Breakfast · 1.2 mi · 4.6★", a heart to save, and a **Clean-food tip** line in a pale green box with a leaf.
- **Wallet ("Feast wallet")**: "🔒 Only you can see this"; **Available $1,240** with **Feast budget $2,000** beside it, a progress bar, "62% used · $760 remaining"; **Spending by category** rows with an amount and ›; **Recent activity** with **View all ›** (Hotel deposit −$500, Family dinner −$48, Added from paycheck +$200); **+ Log expense**.

- **Shared forms come filled in (decision 85).** A button that opens a shared form fills in what the page already showed: **Add to plan** on a place picks that place (listed first under Where) and its kind (a breakfast place picks Breakfast, a thing to do or a hotel picks Other); **Change** opens with the saved day, kind, place, time, who's going and note; **Log expense** on a plan types the plan's name and picks its category (Food, Entertainment, Lodging); **Add plan** on the calendar picks the day, the person and the group shown; **Invite to something** on a friend lists your plans and opens Invite with that friend ticked; **New post** picks the board's topic.
- **"Plan" only on your own calendar (decision 100).** Your own calendar says **Add plan**, **Change plan**, **Cancel plan**. Anything another family sees or does names the thing instead: **Invite to something**, **Invite**, **Join**.

## How it lines up with the plan (to settle in the prototype, not by guessing)

- **Wallet categories**: the mockups show Lodging, Food, Travel, Entertainment; the plan has those plus Gifts, Other and your own (as Lifehack). Show all that have a budget or spending.
- **I track my tithes elsewhere** (`docs/plan/08-wallet-and-costs.md`): the Wallet tab goes away for that person, so their bottom bar has three tabs.
- **Home's counts**: "8 days until the Feast" (purple, blue, red) is clearer than "8 days" (green), since the Feast itself is 8 days long. Before the Feast it counts down; during it, "Day 3 of 8".
- **Today's rows**: the green one shows "Choose a place" for a lunch with no place yet, and "Speaker schedule" before a speaker is posted; others show the place and "Speaker: John Carter". Both are right, for different moments.
- **Not drawn yet** (the prototype adds them in the same style): sign up and join a family, the family's page, a plan's page with Invite and Going / Maybe / Can't, a place's page with ratings, services, shared costs, the kids' version (Today, My Feast money as a jar, The whole Feast, Ask to add), settings, the admin page, the group (its families, organizers, the housing setting, the shared stay with payment due dates, paybacks between families), the public **Rate these places** page, church activities with Going / Not going per person and the count, **Open activities** (post one, Join), the directory, friends (friend code, Accept / Not now) and the site's board.
- **Photos** on Explore cards come from the catalog or the place's own site where allowed; without one, a tinted icon square in the same size.

## The prototype

Built in session 0: `public/prototype/`, online at `/prototype/` and on claude.ai as "Feast Planner Prototype" (https://claude.ai/artifact/6mGxJuSTbPVV2usKzsEUtg). The bar at its top switches Before / During the Feast, whose phone it is (Group organizer, another family in the group, Limited access, a grown son in his own family, Kid), and the other pages (Sign up, the public rating page, Admin). Every screen in the not-drawn list above is now drawn there.

## Moving pieces (Jen, Dec 4)

**Flip cards** (decision 80): tap to turn, tap again to turn back. Used for each place in Explore's lists: the front reads like a row (picture square, name, the place line, heart) with a small navy turn icon in the top-right corner; the back holds the clean-food tip (or price or cost), **Directions** and **Details**, at about the same height as the front.
- The turn icon is the cue; no "Tap to see more". Turns on a tap or click only, never on mouse hover (decision 81).
- Buttons on a card (heart, Directions, Details) do their own thing and never turn it.
- Both faces share one grid cell, so turning never changes the card's height, scrolls the page, moves focus or redraws anything else (CLAUDE.md 4.6).
- Reduce motion: the card switches sides with no animation.
- A card is focusable and turns with Enter or Space; the hidden side is `aria-hidden`.
- Kept off flip cards: anything a person acts on as their main task (Going / Not going, Add plan, Log expense, Save, Report, I'm running late), money totals and today's plans.

**Sliding rows** (decisions 82, 97): cards in a row that move sideways with press and drag (finger or mouse) and settle on the nearest card, with navy outline **Previous** / **Next** arrows and a count ("2 / 5") that show only when there are more cards than fit. Only the row scrolls sideways, never the page; a vertical swipe still scrolls the page, and a drag never presses the button under it. A tap on a card (picking a site) keeps the row where it was. Reduce motion: the arrows jump instead of gliding. Used for hotel photos, the Feast site's church activities, the site picker in sign-up, family members in sign-up, and **who's going** (decision 94): one row of person cards per family on a plan (other families folded to a line each), and your family's row on an activity, with Going / Not going on each card.

**Slider bars** (decision 159), like Zillow's price filter: a thick bar with an upright navy handle, gold up to it, the ends labeled, and number boxes under it; both always in step, with no redraw. Used for the Feast budget ($0 to $7,000+), category budgets, and Add Feast money on a kid's page ($0 to $200+; decision 160). The box always takes more than the slider's end.
