// Phone-width and alignment check for the prototype (CLAUDE.md rule 3 and 4.5).
// Opens each screen a review touched, at the widths of common Android phones and iPhones,
// and reports anything wider than the screen, text cut off, and side-by-side fields whose
// boxes don't line up. Claude runs it: node tools/widths.cjs R01 [shots-folder], and again with ZOOM=1.2 for bigger text. Jen never does.
// Add a review's screens to REVIEWS as it is done.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const WIDTHS = [
  [320, 'small Android, iPhone SE 1st gen'],
  [360, 'common Android (Galaxy S, A series)'],
  [375, 'iPhone SE, iPhone mini'],
  [384, "Galaxy S23 Ultra (Jen's phone)"],
  [390, 'iPhone 14/15'],
  [412, 'Pixel, Galaxy Plus'],
  [430, 'iPhone Pro Max / Plus'],
].filter(([w]) => !process.env.WIDTH || process.env.WIDTH.split(",").includes(String(w))); // WIDTH=320 for a quick check while fixing, WIDTH=320,360 to split a long run in parts; the full run has none
// CLAUDE.md 4.7: no page or sheet longer than about 1.5 screens of Jen's Galaxy S23 Ultra (824px tall),
// rounded down to 1100px (Jen, Dec 4), raised to 1150px (Jen, Dec 5). Checked at every width, since narrow phones wrap more.
const MAX_LEN = 1150;

// Each step: [name, async (p, h) => {...}] where h has helpers. Steps run in order on one page.
const app = async (p, me, when = 'during') => { await p.selectOption('[data-demo="page"]', 'app'); await p.selectOption('[data-demo="me"]', me); await p.click(`[data-demo-when="${when}"]`); await p.click('[data-tab="home"]'); };
const kidApp = async (p, me, when = 'during') => { await p.selectOption('[data-demo="page"]', 'app'); await p.selectOption('[data-demo="me"]', me); await p.click(`[data-demo-when="${when}"]`); await p.click('[data-tab="kfeast"]'); };
const settings = async (p, k) => { await p.click('[data-tab="home"]'); await p.click('[data-go="settings"]'); if (k) await p.click(`[data-k="${k}"]`); };
const close = async (p) => { if (await p.$('.sheet')) await p.click('.sheet [data-act="close"]'); };
const signupTo = async (p, path) => { await p.reload(); await p.selectOption('[data-demo="page"]', 'signup'); for (const n of path) await p.click(`[data-n="${n}"]`); };
const SU = ['check', 'unlock', 'recovery', 'family'];

const REVIEWS = {
  R01: [
    ...['jen', 'amy', 'pop', 'tyler'].map((me) => [`${me}: home`, async (p) => app(p, me)]),
    ...['jen', 'amy', 'pop', 'tyler'].map((me) => [`${me}: settings`, async (p) => { await app(p, me); await settings(p); }]),
    ...['jen', 'amy', 'pop'].map((me) => [`${me}: my family`, async (p) => { await app(p, me); await settings(p, 'family'); }]),
    ...['jen', 'amy', 'pop', 'tyler'].map((me) => [`${me}: our group`, async (p) => { await app(p, me); await p.click('[data-tab="home"]'); await p.click('[data-go="group"], [data-go="groups"]'); if (await p.$('[data-go="group"][data-id="cm"]')) await p.click('[data-go="group"][data-id="cm"]'); }]),
    ['jen: groups', async (p) => { await app(p, 'jen'); await p.click('[data-go="groups"]'); }],
    ['jen: hart reunion', async (p) => { await app(p, 'jen'); await p.click('[data-go="groups"]'); await p.click('[data-go="group"][data-id="hart"]'); }],
    ['jen: hart reunion costs', async (p) => { await p.click('[data-go="costs"]'); }],
    ['jen: another family', async (p) => { await app(p, 'jen'); await p.click('[data-go="groups"]'); await p.click('[data-go="group"][data-id="cm"]'); await p.click('[data-go="otherFam"][data-id="millers"]'); }],
    ['amy: another family', async (p) => { await app(p, 'amy'); await p.click('[data-go="group"]'); await p.click('[data-go="otherFam"][data-id="carsons"]'); }],
    ['jen: group settings', async (p) => { await app(p, 'jen'); await p.click('[data-go="groups"]'); await p.click('[data-go="group"][data-id="cm"]'); await p.click('[data-act="groupSettings"]'); }],
    ['jen: member sheet', async (p) => { await close(p); await app(p, 'jen'); await settings(p, 'family'); await p.click('[data-act="member"][data-id="mike"]'); }],
    ['amy: make an adult', async (p) => { await close(p); await app(p, 'amy'); await settings(p, 'family'); await p.click('[data-act="member"][data-id="lily"]'); await p.click('[data-msg^="Make Lily"]'); }],
    ['amy: leave group', async (p) => { await close(p); await app(p, 'amy'); await p.click('[data-go="group"]'); await p.click('[data-msg^="Leave"]'); }],
    ['jen: calendar with group chips', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="cal"]'); }],
    ['jen: add plan', async (p) => { await p.click('[data-act="addPlan"]'); }],
    ['amy: add plan', async (p) => { await close(p); await app(p, 'amy'); await p.click('[data-tab="cal"]'); await p.click('[data-act="addPlan"]'); }],
    ['open activity sheet (estimated cost)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-go="activities"] >> nth=1'); await p.click('[data-act="newOpen"]'); }],
    ['rating sheet (estimated cost)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="explore"]'); await p.click('[data-go="place"]'); await p.click('[data-act="ratePlace"]'); }],
    ['rating sheet: age box', async (p) => { await p.click('[data-act="rateSet"][data-v="Between"]'); }],
    ['rating sheet: two new rates', async (p) => { await p.click('[data-act="addRate"]'); await p.click('[data-act="addRate"]'); }],
    ['rating sheet: adults only', async (p) => { await p.click('[data-act="rateSet"][data-v="Adults"]'); }],
    ['water park (kid rate by age)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="explore"]'); await p.click('[data-go="place"][data-id="water"]'); }],
    ...[['family', []], ['famStart', ['famStart']], ['famPeople', ['famStart', 'famPeople']], ['famCode', ['famStart', 'famPeople', 'famCode']], ['famJoin', ['famJoin']], ['group', ['famStart', 'famPeople', 'famCode', 'group']], ['grpStart', ['famStart', 'famPeople', 'famCode', 'group', 'grpStart']], ['grpInvite', ['famStart', 'famPeople', 'famCode', 'group', 'grpStart', 'grpInvite']], ['grpJoin', ['famStart', 'famPeople', 'famCode', 'group', 'grpJoin']], ['ready', ['famStart', 'famPeople', 'famCode', 'group', 'grpStart', 'grpInvite', 'ready']]]
      .map(([n, rest]) => [`sign up: ${n}`, async (p) => { await close(p); await signupTo(p, [...SU, ...rest]); }]),
  ],
  R02: [
    ...['jen', 'amy', 'pop', 'emma'].map((me) => [`${me}: feast site`, async (p) => { await close(p); if (me === 'emma') await kidApp(p, me); else { await app(p, me); await p.click('[data-tab="cal"]'); } await p.click('[data-go="service"] >> nth=0'); await p.click('[data-go="site"]'); }]),
    ['jen: feast site before', async (p) => { await app(p, 'jen', 'before'); await p.click('[data-tab="cal"]'); await p.click('[data-go="service"] >> nth=0'); await p.click('[data-go="site"]'); }],
    ['jen: service', async (p) => { await app(p, 'jen'); await p.click('[data-tab="cal"]'); await p.click('[data-go="service"] >> nth=0'); }],
    ['jen: church activity', async (p) => { await app(p, 'jen'); await p.click('[data-go="activities"][data-id="church"]'); await p.click('[data-go="activity"][data-id="a1"]'); }],
    ['emma: church activity', async (p) => { await kidApp(p, 'emma'); await p.click('.days [data-act="day"] >> nth=2'); await p.click('[data-go="activity"] >> nth=0'); }],
    ['jen: explore', async (p) => { await app(p, 'jen'); await p.click('[data-tab="explore"]'); }],
    ['jen: explore search', async (p) => { await p.fill('[data-input="exploreQ"]', 'a'); }],
    ['jen: explore search, show more', async (p) => { await p.click('[data-act="exMore"]'); }],
    ...['eat', 'stay', 'do', 'saved'].map((k) => [`jen: explore ${k}`, async (p) => { await app(p, 'jen'); await p.click('[data-tab="explore"]'); await p.fill('[data-input="exploreQ"]', ''); await p.click(`[data-go="exCat"][data-id="${k}"]`); }]),
    ['jen: explore food, show more', async (p) => { await p.click('[data-tab="explore"]'); await p.click('[data-go="exCat"][data-id="eat"]'); await p.click('[data-act="exMore"]'); }],
    ['jen: food flip card, turned (after show more)', async (p) => { await p.click('[data-tab="explore"]'); await p.click('[data-go="exCat"][data-id="eat"]'); await p.click('.flip .front .name'); }],
    ['jen: explore food, breakfast', async (p) => { await p.click('[data-act="exSub"][data-c="Breakfast"]'); }],
    ...[['stay', 'lodge'], ['eat', 'cafe'], ['do', 'golf']].map(([k, id]) => [`jen: place ${id}`, async (p) => { await app(p, 'jen'); await p.click('[data-tab="explore"]'); await p.click(`[data-go="exCat"][data-id="${k}"]`); await p.click(`[data-flip="${id}"] .front .name`); await p.click(`[data-flip="${id}"] .back [data-go="place"]`); }]),
    ...['jen', 'emma'].map((me) => [`${me}: services`, async (p) => { await close(p); if (me === 'emma') await kidApp(p, me); else { await app(p, me); await p.click('[data-tab="cal"]'); } await p.click('[data-go="service"] >> nth=0'); await p.click('[data-go="site"]'); await p.click('[data-go="services"]'); }]),
    ['jen: services, last day', async (p) => { await p.click('[data-act="svcDay"] >> nth=-1'); }],
    ['amy: settings (admin tile)', async (p) => { await close(p); await app(p, 'amy'); await settings(p); }],
    ['amy: admin tile opens her site', async (p) => { await p.click('[data-k="admin"]'); }],
    ['jen: our stay', async (p) => { await app(p, 'jen'); await p.click('[data-go="group"], [data-go="groups"] >> nth=0'); if (await p.$('[data-go="group"][data-id="cm"]')) await p.click('[data-go="group"][data-id="cm"]'); if (await p.$('[data-go="stay"]')) await p.click('[data-go="stay"]'); }],
    ['jen: suggest a place', async (p) => { await app(p, 'jen'); await p.click('[data-tab="explore"]'); await p.click('[data-act="suggest"]'); }],
    ...[['church', 'activities'], ['open', 'activities']].map(([id, r]) => [`jen: home tile ${id} activities`, async (p) => { await close(p); await app(p, 'jen'); await p.click(`[data-go="${r}"][data-id="${id}"]`); }]),
    ['jen: home tile friends', async (p) => { await app(p, 'jen'); await p.click('.tiles [data-r="friends"]'); }],
    ['jen: home tile board', async (p) => { await app(p, 'jen'); await p.click('.tiles [data-r="board"]'); }],
    ['jen: home before the Feast', async (p) => { await app(p, 'jen', 'before'); }],
    ...[['famStart', ['famStart']], ['group', ['famStart', 'famPeople', 'famCode', 'group']], ['grpJoin', ['famStart', 'famPeople', 'famCode', 'group', 'grpJoin']]].map(([n, rest]) => [`sign up from a group invite: ${n}`, async (p) => { await close(p); await p.reload(); await p.selectOption('[data-demo="page"]', 'signupInvite'); for (const x of [...SU, ...rest]) await p.click(`[data-n="${x}"]`); }]),
    ...[['famStart', ['famStart']], ['grpStart', ['famStart', 'famPeople', 'famCode', 'group', 'grpStart']]].map(([n, rest]) => [`sign up: ${n} with site`, async (p) => { await close(p); await signupTo(p, [...SU, ...rest]); }]),
    ['jen: make this our stay (form)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="explore"]'); await p.click('[data-go="exCat"][data-id="stay"]'); await p.click('[data-flip="inn"] .front .name'); await p.click('[data-flip="inn"] .back [data-go="place"]'); await p.click('[data-act="makeStay"]'); }],
    ['jen: make this our stay, two payments (form)', async (p) => { await p.fill('[data-sheet="pay0what"]', 'Deposit'); await p.click('[data-act="addPay"]'); }],
    ['jen: stay saved', async (p) => { await p.fill('[data-sheet="pay0amount"]', '500'); await p.click('[data-act="saveStay"]'); }],
    ['jen: change site', async (p) => { await close(p); await app(p, 'jen'); await settings(p, 'site'); await p.click('[data-act="changeSite"]'); }],
    ['jen: settings', async (p) => { await close(p); await app(p, 'jen'); await settings(p); }],
    ['jen: admin tile opens admin', async (p) => { await p.click('[data-k="admin"]'); }],
    ...[['sites', 'Sites'], ['queue', 'Catalog (form)'], ['published', 'Published'], ['counts', 'Counts'], ['held', 'Held'], ['reports', 'Reports'], ['qr', 'QR cards']].map(([t, n]) => [`admin (Jen): ${n}`, async (p) => { await close(p); await p.selectOption('[data-demo="page"]', 'admin'); await p.click(`[data-act="adminTab"][data-t="${t}"]`); }]),
    ['admin (Jen): site links (form)', async (p) => { await close(p); await p.selectOption('[data-demo="page"]', 'admin'); await p.click('[data-act="adminTab"][data-t="links"]'); }],
    ['admin (Jen): copy to all sites (form)', async (p) => { await p.click('[data-act="copyLink"] >> nth=0'); }],
    ['site coordinator: site links (form)', async (p) => { await p.selectOption('[data-demo="page"]', 'coord'); await p.click('[data-act="adminTab"][data-t="links"]'); }],
    ['admin (Jen): a site, its coordinators', async (p) => { await p.selectOption('[data-demo="page"]', 'admin'); await p.click('[data-act="adminTab"][data-t="sites"]'); await p.click('[data-act="sheetSite"] >> nth=0'); }],
    ['admin (Jen): remove a coordinator', async (p) => { await p.click('[data-act="removeCoord"] >> nth=0'); }],
    ['admin (Jen): published, undo', async (p) => { await close(p); await p.click('[data-act="adminTab"][data-t="published"]'); await p.click('[data-act="unpublish"] >> nth=0'); }],
    ['admin (Jen): name a coordinator', async (p) => { await close(p); await p.selectOption('[data-demo="page"]', 'admin'); await p.click('[data-act="adminTab"][data-t="sites"]'); await p.click('[data-act="nameCoord"]'); }],
    ...[['queue', 'Catalog (form)'], ['published', 'Published'], ['counts', 'Counts'], ['held', 'Held'], ['reports', 'Reports'], ['qr', 'QR cards']].map(([t, n]) => [`site coordinator: ${n}`, async (p) => { await close(p); await p.selectOption('[data-demo="page"]', 'coord'); await p.click(`[data-act="adminTab"][data-t="${t}"]`); }]),
  ],
  R03: [
    ...['jen', 'amy', 'pop', 'tyler'].map((me) => [`${me}: social`, async (p) => { await close(p); await app(p, me); await p.click('[data-tab="social"]'); }]),
    ['jen: all messages', async (p) => { await app(p, 'jen'); await p.click('[data-tab="social"]'); await p.click('.tiles [data-go="messages"]'); }],
    ['jen: plan chat', async (p) => { await app(p, 'jen'); await p.click('[data-tab="social"]'); await p.click('.tiles [data-go="messages"]'); await p.click('[data-go="chat"][data-id="p:p7"]'); }],
    ['jen: group chat', async (p) => { await app(p, 'jen'); await p.click('[data-tab="social"]'); await p.click('.tiles [data-go="messages"]'); await p.click('[data-go="chat"][data-id="g:cm"]'); }],
    ['amy: chat over (read only)', async (p) => { await app(p, 'amy'); await p.click('[data-tab="social"]'); await p.click('.tiles [data-go="messages"]'); await p.click('[data-go="chat"][data-id="p:p3"]'); }],
    ['jen: invitations', async (p) => { await app(p, 'jen'); await p.click('[data-tab="social"]'); await p.click('[data-go="invites"]'); }],
    ['jen: friends (from social)', async (p) => { await app(p, 'jen'); await p.click('[data-tab="social"]'); await p.click('.tiles [data-go="friends"]'); }],
    ['jen: directory', async (p) => { await app(p, 'jen'); await p.click('[data-tab="social"]'); await p.click('.tiles [data-go="directory"]'); }],
    ['jen: board', async (p) => { await app(p, 'jen'); await p.click('[data-tab="social"]'); await p.click('.tiles [data-go="board"]'); }],
    ['jen: message menu (Report)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="social"]'); await p.click('.tiles [data-go="messages"]'); await p.click('[data-go="chat"][data-id="o:o2"]'); await p.click('.msgmore'); }],
    ['admin (Jen): reports', async (p) => { await close(p); await p.selectOption('[data-demo="page"]', 'admin'); await p.click('[data-act="adminTab"][data-t="reports"]'); }],
    ['jen: settings alerts (messages)', async (p) => { await close(p); await app(p, 'jen'); await settings(p, 'alerts'); }],
    ...['home', 'cal', 'social', 'tmoney'].map((t) => [`lily (teen): ${t}`, async (p) => { await close(p); await app(p, 'lily'); await p.click(`[data-tab="${t}"]`); }]),
    ['lily (teen): open activity', async (p) => { await app(p, 'lily'); await p.click('[data-go="activities"][data-id="open"]'); await p.click('[data-go="open"][data-id="o1"]'); }],
    ['lily (teen): settings', async (p) => { await app(p, 'lily'); await settings(p); }],
    ['jen: kid or teen switches (Emma)', async (p) => { await app(p, 'jen'); await settings(p, 'family'); await p.click('[data-act="member"][data-id="emma"]'); }],
    ['admin (Jen): a report in full', async (p) => { await close(p); await p.selectOption('[data-demo="page"]', 'admin'); await p.click('[data-act="adminTab"][data-t="reports"]'); await p.click('[data-act="viewReport"][data-id="r1"]'); }],
    ['jen: an invitation', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="social"]'); await p.click('[data-go="invites"]'); await p.click('[data-go="invitation"][data-id="i2"]'); }],
    ['jen: who is coming (Going)', async (p) => { await p.click('[data-act="answerInvite"][data-v="Going"]'); }],
    ['jen: host plan, headcount and own cost', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="cal"]'); await p.click('[data-act="day"][data-d="2027-10-18"]'); await p.click('[data-go="plan"]:has-text("Lunch with friends")'); }],
    ['jen: change a group plan (note to everyone)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="cal"]'); await p.click('[data-act="day"][data-d="2027-10-20"]'); await p.click('[data-go="plan"]:has-text("Group cookout")'); await p.click('[data-act="addPlan"][data-id]'); }],
    ['jen: cancel plan', async (p) => { await close(p); await p.click('[data-act="cancelPlan"]'); }],
    ['amy (coordinator): a board post with Hide', async (p) => { await close(p); await app(p, 'amy'); await p.click('[data-tab="social"]'); await p.click('.tiles [data-go="board"]'); await p.click('.post:has-text("Riverside")'); }],
    ['jen: house rules (first post)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="social"]'); await p.click('.tiles [data-go="board"]'); await p.click('[data-act="newPost"]'); }],
    ['jen: check your post (phone number)', async (p) => { await p.click('[data-act="agreeRules"]'); await p.fill('[data-sheet="title"]', 'Ride'); await p.fill('[data-sheet="words"]', 'Call (865) 555-0110'); await p.click('[data-act="postPost"]'); }],
    ['jen: group plan, who is going by family', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="cal"]'); await p.click('[data-act="day"][data-d="2027-10-18"]'); await p.click('[data-go="plan"]:has-text("Water park")'); }],
    ['jen: church activity, friends going and who is going', async (p) => { await app(p, 'jen'); await p.click('[data-go="activities"][data-id="church"]'); await p.click('[data-go="activity"][data-id="a1"]'); }],
    ['jen: open activity, friends going', async (p) => { await app(p, 'jen'); await p.click('[data-go="activities"][data-id="open"]'); await p.click('[data-go="open"][data-id="o1"]'); }],
    ['jen: a friend family', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="social"]'); await p.click('.tiles [data-go="friends"]'); await p.click('[data-go="friendFam"][data-id="The Lees"]'); }],
    ['jen: invite to a plan (from a friend)', async (p) => { await p.click('[data-act="invitePick"]'); }],
    ['jen: remove friend', async (p) => { await close(p); await p.click('[data-act="unfriendAsk"]'); }],
  ],
  R04: [
    ['jen: calendar today with Now bar', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="cal"]'); }],
    ['jen: calendar another day', async (p) => { await p.click('[data-act="day"][data-d="2027-10-19"]'); }],
    ['jen: calendar before the Feast', async (p) => { await app(p, 'jen', 'before'); await p.click('[data-tab="cal"]'); }],
    ['emma: whole Feast (calendar) today', async (p) => { await kidApp(p, 'emma'); }],
    ['jen: group plan', async (p) => { await app(p, 'jen'); await p.click('[data-tab="cal"]'); await p.click('[data-go="plan"]:has-text("Water park")'); }],
    ['jen: add plan, a place picked (form)', async (p) => { await app(p, 'jen'); await p.click('[data-tab="cal"]'); await p.click('[data-act="addPlan"]'); await p.click('[data-act="pickPlace"] >> nth=1'); }],
    ['jen: change plan (form)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="cal"]'); await p.click('[data-go="plan"]:has-text("Water park")'); await p.click('[data-act="addPlan"][data-id]'); }],
    ['jen: add plan, church activity (form)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="cal"]'); await p.click('[data-act="addPlan"]'); await p.click('[data-act="pickSlot"][data-v="Church activity"]'); }],
    ['jen: a plan the day after', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="cal"]'); await p.click('[data-act="day"][data-d="2027-10-17"]'); await p.click('.cal-list [data-go="plan"] >> nth=0'); }],
    ['jen: this Feast so far (past feasts)', async (p) => { await app(p, 'jen'); await p.click('[data-tab="cal"]'); await p.click('[data-go="past"]'); await p.click('[data-go="pastYear"] >> nth=0'); }],
    ['jen: print day (printout)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="cal"]'); await p.click('[data-go="printout"]:not([data-id="trip"])'); }],
    ['jen: print trip (printout)', async (p) => { await app(p, 'jen'); await p.click('[data-tab="cal"]'); await p.click('[data-go="printout"][data-id="trip"]'); }],
    ['jen: answer a kid ask, Add it (form)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-go="notifs"]'); await p.click('[data-act="answerAsk"][data-v="added"] >> nth=0'); }],
    ['jen: change our stay (form)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="explore"]'); await p.click('[data-go="exCat"][data-id="stay"]'); await p.click('[data-flip="inn"] .front .name'); await p.click('[data-flip="inn"] .back [data-go="place"]'); await p.click('[data-act="makeStay"]'); }],
    ['jen: explore tiles', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="explore"]'); }],
    ['jen: explore planned', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="explore"]'); await p.click('[data-go="exCat"][data-id="planned"]'); }],
    ['jen: food sorted by price', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="explore"]'); await p.click('[data-go="exCat"][data-id="eat"]'); await p.selectOption('[data-exsort]', 'high'); }],
    ['jen: our stay place page', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="explore"]'); await p.click('[data-go="exCat"][data-id="stay"]'); await p.click('[data-flip="lodge"] .front .name'); await p.click('[data-flip="lodge"] .back [data-go="place"]'); }],
    ['jen: home, earlier today folded', async (p) => { await close(p); await app(p, 'jen'); }],
    ['jen: home, earlier today (opened)', async (p) => { await p.click('[data-k="homeEarlier"]'); }],
    ['jen: home before the Feast', async (p) => { await app(p, 'jen', 'before'); }],
    ['emma: today (calendar) with Now bar', async (p) => { await kidApp(p, 'emma'); await p.click('[data-tab="ktoday"]'); }],
  ],
  R05: [
    ...['before', 'during'].map((w) => [`jen: home with church activities card (${w})`, async (p) => { await p.reload(); await app(p, 'jen', w); }]),
    ['jen: church activities tick list (form)', async (p) => { await p.click('[data-act="churchSetup"]'); }],
    ['jen: home after saving', async (p) => { await p.click('[data-act="csSave"]'); }],
    ['amy: home with church activities card', async (p) => { await p.reload(); await app(p, 'amy'); }],
    ['amy: church activities tick list (form)', async (p) => { await p.click('[data-act="churchSetup"]'); }],
    ['jen: church activity', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-go="activities"][data-id="church"]'); await p.click('[data-go="activity"][data-id="a1"]'); }],
    ['jen: friends page with the switch', async (p) => { await p.click('[data-go="friends"]'); }],
    ['jen: friends switch off', async (p) => { await p.click('[data-act="friendsShare"]'); }],
    ['jen: church activity, hidden from friends', async (p) => { await p.click('[data-back]'); }],
    ['pop: friends page (switch off for limited access)', async (p) => { await app(p, 'pop'); await settings(p, 'friends'); }],
    ['jen: open activities list', async (p) => { await app(p, 'jen'); await p.click('[data-go="activities"][data-id="open"]'); }],
    ['jen: open activity, full', async (p) => { await p.click('[data-go="open"][data-id="o4"]'); }],
    ['jen: report (form)', async (p) => { await p.click('[data-act="reportAsk"]'); await p.click('[data-k="why"][data-v="Unsafe"]'); }],
    ['jen: open activity, reported', async (p) => { await p.click('[data-act="reportSend"]'); }],
    ['jen: open activity, joined', async (p) => { await app(p, 'jen'); await p.click('[data-go="activities"][data-id="open"]'); await p.click('[data-go="open"][data-id="o1"]'); await p.click('[data-act="joinOpen"]'); }],
    ['jen: open activity as host', async (p) => { await app(p, 'jen'); await p.click('[data-go="activities"][data-id="open"]'); await p.click('[data-go="open"][data-id="o2"]'); }],
    ['jen: remove a family (form)', async (p) => { await p.click('[data-act="joinedMenu"] >> nth=0'); }],
    ['jen: open activity as host, after removing', async (p) => { await p.click('[data-act="removeJoined"]'); }],
    ['jen: notifications with joins and leaves', async (p) => { await app(p, 'jen'); await p.click('[data-go="notifs"]'); }],
    ['jen: notifications, show more', async (p) => { await p.click('[data-act="notifMore"]'); }],
    ['jen: open activity as host (again)', async (p) => { await p.click('[data-go="open"][data-id="o2"] >> nth=0'); }],
    ['jen: change open activity (form)', async (p) => { await p.click('[data-act="newOpen"][data-id="o2"]'); }],
    ['jen: post an open activity, Between (form)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-go="activities"][data-id="open"]'); await p.click('[data-act="newOpen"]'); await p.click('[data-k="ages"][data-v="Between"]'); await p.click('[data-act="pickPlace"] >> nth=1'); }],
    ['jen: post an open activity, Adults (form)', async (p) => { await p.click('[data-k="ages"][data-v="Adults"]'); }],
    ['jen: plan with a place (Directions)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="cal"]'); await p.click('[data-go="plan"]:has-text("Water park")'); }],
    ['lily: open activity (teen)', async (p) => { await app(p, 'lily'); await p.click('[data-go="activities"][data-id="open"]'); await p.click('[data-go="open"][data-id="o4"]'); }],
    ['jen: board post report (form)', async (p) => { await app(p, 'jen'); await p.click('[data-tab="social"]'); await p.click('.tiles [data-go="board"]'); await p.click('.post:has-text("Riverside")'); await p.click('[data-act="reportAsk"] >> nth=0'); }],
    ['admin (Jen): report with reason (form)', async (p) => { await close(p); await p.selectOption('[data-demo="page"]', 'admin'); await p.click('[data-act="adminTab"][data-t="reports"]'); await p.click('[data-act="viewReport"] >> nth=1'); }],
    // Hide on an open activity for app admins and the site's app site coordinators (decision 148).
    ['amy: open activity with Hide', async (p) => { await close(p); await app(p, 'amy'); await p.click('[data-go="activities"][data-id="open"]'); await p.click('[data-go="open"][data-id="o1"]'); }],
    ['amy: hide this activity (confirm)', async (p) => { await p.click('[data-act="hideOpen"]'); }],
    ['amy: open activity after hiding', async (p) => { await p.click('[data-act="hideOpenGo"]'); }],
    ['amy: open activities list after hiding', async (p) => { await p.click('[data-back]'); }],
    ['admin (Jen): Published with a hidden activity', async (p) => { await p.selectOption('[data-demo="page"]', 'admin'); await p.click('[data-act="adminTab"][data-t="published"]'); }],
  ],
  R06: [
    ['emma: today (asks, My asks)', async (p) => { await p.reload(); await kidApp(p, 'emma'); await p.click('[data-tab="ktoday"]'); }],
    ['emma: today, My asks open', async (p) => { await p.click('[data-act="fold"][data-k="kasks"]'); }],
    ['emma: ask to add (form)', async (p) => { await p.click('[data-act="addPlan"]'); }],
    ['emma: ask to add, just me (form)', async (p) => { await p.click('.sheet [data-k="vis"][data-v="me"]'); }],
    ['emma: my feast money', async (p) => { await close(p); await p.click('[data-tab="kmoney"]'); }],
    ['emma: i spent money (form)', async (p) => { await p.click('[data-act="kidSpend"]'); }],
    ['emma: i spent money, offering (form)', async (p) => { await p.click('.sheet [data-k="cat"][data-v="Offering"]'); await p.click('.sheet [data-k="hd"][data-v="first"]'); }],
    ['emma: first holy day service (offering button)', async (p) => { await close(p); await p.click('[data-tab="kfeast"]'); await p.click('.days [data-act="day"] >> nth=1'); await p.click('[data-go="service"] >> nth=0'); }],
    ['emma: offering from the service (form)', async (p) => { await p.click('[data-act="kidSpend"][data-cat="Offering"]'); }],
    ['jen: last great day service (offering button)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="cal"]'); await p.click('.days [data-act="day"] >> nth=8'); await p.click('[data-go="service"] >> nth=0'); }],
    ['jen: offering from the service (form)', async (p) => { await p.click('[data-act="logExpense"][data-cat="Offering"]'); }],
    ['emma: my feast money again', async (p) => { await close(p); await kidApp(p, 'emma'); await p.click('[data-tab="kmoney"]'); await p.click('[data-act="kidSpend"]'); }],
    ['emma: i got money (form)', async (p) => { await close(p); await p.click('[data-act="kidGot"]'); }],
    ['emma: i got money, my own (form)', async (p) => { await p.click('.sheet [data-k="src"][data-v="own"]'); }],
    ['jen: notifications (ask, invite request)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-go="notifs"]'); }],
    ['jen: my family', async (p) => { await app(p, 'jen'); await settings(p, 'family'); }],
    ['jen: emma (person sheet)', async (p) => { await p.click('[data-act="member"][data-id="emma"]'); }],
    ['jen: emma, editing on', async (p) => { await p.click('[data-act="canEdit"][data-id="emma"]'); }],
    ['jen: set up noah\'s phone (form)', async (p) => { await close(p); await p.click('[data-act="member"][data-id="noah"]'); await p.click('[data-act="kidPhone"]'); }],
    ['jen: noah\'s feast money', async (p) => { await close(p); await p.click('[data-act="member"][data-id="noah"]'); await p.click('[data-go="kidmoney"]'); }],
    ['jen: add feast money, a gift (form)', async (p) => { await p.click('[data-act="giveKid"]'); await p.click('.sheet [data-k="src"][data-v="gift"]'); }],
    ['jen: wallet (kids\' feast money)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="wallet"]'); }],
    ['jen: kids\' feast money (from the wallet tile)', async (p) => { await p.click('[data-go="kidsmoney"]'); }],
    ['emma (editing on): today', async (p) => { await kidApp(p, 'emma'); await p.click('[data-tab="ktoday"]'); }],
    ['emma (editing on): plan with invite request', async (p) => { await p.click('[data-tab="kfeast"]'); await p.click('.days [data-act="day"] >> nth=4'); await p.click('[data-go="plan"][data-id="p9"]'); }],
    ['emma (editing on): invite (form)', async (p) => { await p.click('[data-act="invite"]'); }],
    ['jen: plan with your expenses', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="cal"]'); await p.click('.days [data-act="day"] >> nth=2'); await p.click('[data-go="plan"][data-id="p4"]'); }],
    ['jen: log expense from the plan (form)', async (p) => { await p.click('[data-act="logExpense"][data-plan="p4"]'); }],
    ['jen: log expense, offering (form)', async (p) => { await p.click('.sheet [data-k="cat"][data-v="Offering"]'); }],
    ['emma: i spent money from a plan (form)', async (p) => { await close(p); await kidApp(p, 'emma'); await p.click('.days [data-act="day"] >> nth=4'); await p.click('[data-go="plan"][data-id="p9"]'); await p.click('[data-act="kidSpend"][data-plan="p9"]'); }],
    ['lily: my money', async (p) => { await close(p); await app(p, 'lily'); await p.click('[data-tab="tmoney"]'); }],
    ['pop: my family (no feast money)', async (p) => { await app(p, 'pop'); await settings(p, 'family'); }],
    ['pop: wallet (no kids\' feast money)', async (p) => { await app(p, 'pop'); await p.click('[data-tab="wallet"]'); }],
  ],
  R07: [
    ['jen: wallet', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="wallet"]'); }],
    ['jen: add money (form)', async (p) => { await p.click('[data-act="addMoney"]'); for (const k of ['2', '5', '0']) await p.click(`.numpad [data-k="${k}"]`); await p.fill('[data-sheet="note"]', 'From paycheck'); }],
    ['jen: wallet after adding money', async (p) => { await p.click('[data-act="saveMoney"]'); }],
    ['pop: wallet', async (p) => { await app(p, 'pop'); await p.click('[data-tab="wallet"]'); }],
    ['pop: log more tithe funds?', async (p) => { await p.click('[data-act="logExpense"]'); for (const k of ['9', '0', '0']) await p.click(`.numpad [data-k="${k}"]`); await p.click('[data-act="saveExpense"]'); }],
    ['pop: add money, filled in (form)', async (p) => { await p.click('.sheet [data-act="addMoney"]'); }],
    ['emma: log money you got?', async (p) => { await close(p); await kidApp(p, 'emma'); await p.click('[data-tab="kmoney"]'); await p.click('[data-act="kidSpend"]'); for (const k of ['9', '0', '0']) await p.click(`.numpad [data-k="${k}"]`); await p.click('[data-act="saveKidSpend"]'); }],
    ['emma: i got money, filled in (form)', async (p) => { await p.click('.sheet [data-act="kidGot"]'); }],
    // Add shared cost (decision 153).
    ['jen: shared costs', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="wallet"]'); await p.click('[data-go="costs"]'); }],
    ['jen: add shared cost, by people (form)', async (p) => { await p.click('[data-act="addCost"]'); await p.fill('[data-sheet="what"]', 'Pizza night'); await p.fill('[data-sheet="amount"]', '186'); }],
    ['jen: add shared cost, even (form)', async (p) => { await p.click('.sheet [data-k="how"][data-v="even"]'); }],
    ['jen: add shared cost, by amounts (form)', async (p) => { await p.click('.sheet [data-k="how"][data-v="amounts"]'); await p.fill('[data-camt="carsons"] >> nth=0', '100'); }],
    ['jen: shared costs after adding', async (p) => { await p.click('.sheet [data-k="how"][data-v="people"]'); await p.click('[data-act="saveCost"]'); }],
    ['jen: a shared cost', async (p) => { await p.click('[data-go="cost"] >> nth=1'); }],
    ['jen: log expense on a group plan (form)', async (p) => { await app(p, 'jen'); await p.click('[data-tab="cal"]'); await p.click('[data-go="plan"]:has-text("Water park")'); await p.click('[data-act="logExpense"]'); for (const k of ['1', '8', '0']) await p.click(`.numpad [data-k="${k}"]`); }],
    ['jen: split with other families (form)', async (p) => { await p.click('[data-act="splitExpense"]'); }],
    // A cost with a friend family (decision 157).
    ['jen: notifications, a friend family added a cost', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-go="notifs"]'); const m = await p.$('[data-act="notifMore"]'); if (m) await m.click(); if (!(await p.textContent('main')).includes('The Parkers added a shared cost')) throw new Error('no entry'); }],
    ['jen: a friend family\'s cost', async (p) => { await p.click('[data-go="cost"]'); if (!(await p.textContent('main')).includes('$44')) throw new Error('wrong share'); }],
    ['jen: add a friend family, picking (form)', async (p) => { await app(p, 'jen'); await p.click('[data-tab="wallet"]'); await p.click('[data-go="costs"]'); await p.click('[data-act="addCost"]'); await p.fill('[data-sheet="what"]', 'Mini golf tickets'); await p.fill('[data-sheet="amount"]', '96'); await p.click('[data-k="showFr"]'); }],
    ['jen: add a friend family, people (form)', async (p) => { await p.click('.sheet [data-act="costFriend"][data-f="The Lees"]'); for (const f of ['millers', 'ruth', 'tyler']) await p.click(`.sheet [data-act="costFam"][data-f="${f}"]`); await p.click('[data-act="saveCost"]'); if (!(await p.textContent('body')).includes('Enter how many people for The Lees')) throw new Error('saved with no count'); await p.fill('[data-chead="The Lees"][data-k="adults"]', '2'); await p.fill('[data-chead="The Lees"][data-k="kids"]', '3'); }],
    ['jen: add a friend family, by amounts (form)', async (p) => { await p.click('.sheet [data-k="how"][data-v="amounts"]'); }],
    ['jen: her cost with a friend family', async (p) => { await p.click('.sheet [data-k="how"][data-v="people"]'); await p.click('[data-act="saveCost"]'); await p.click('[data-go="cost"]:has-text("Mini golf tickets")'); if (!(await p.textContent('main')).includes('2 adults, 3 kids')) throw new Error('count lost'); }],
    ['jen: friend family covered', async (p) => { await p.click('[data-act="cover"]'); if (!(await p.textContent('main')).includes('Covered by your family')) throw new Error('not covered'); }],
    ['amy: shared costs without the friend cost', async (p) => { await app(p, 'amy'); await p.click('[data-tab="wallet"]'); await p.click('[data-go="costs"]'); if ((await p.textContent('main')).includes('Mini golf')) throw new Error('another family sees it'); }],
    ['jen: split an invited plan (form)', async (p) => { await app(p, 'jen'); await p.click('[data-tab="cal"]'); await p.click('[data-go="plan"]:has-text("Lunch with friends")'); await p.click('[data-act="logExpense"]'); await p.click('[data-act="splitExpense"]'); if (await p.inputValue('[data-chead="The Lees"][data-k="kids"]') !== '3') throw new Error('count not filled in'); }],
    // All activity (decision 158).
    ['jen: all activity, food', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="wallet"]'); await p.click('[data-go="allActivity"][data-id="Food"]'); if (await p.textContent('main .big') !== '$196') throw new Error('wrong Food total'); }],
    ['jen: a wallet entry (form)', async (p) => { await p.click('[data-act="entry"]:has-text("Groceries")'); }],
    ['jen: change expense (form)', async (p) => { await p.click('[data-act="changeEntry"]'); if (await p.inputValue('.sheet [data-sheet="where"]') !== 'Food City') throw new Error('not filled in'); await p.click('.numpad [data-k="⌫"]'); }],
    ['jen: all activity, food after a change', async (p) => { await p.click('[data-act="saveExpense"]'); if (await p.textContent('main .big') !== '$95') throw new Error('change not saved'); await p.click('[data-act="undo"]'); if (await p.textContent('main .big') !== '$196') throw new Error('undo failed'); }],
    ['jen: all activity, money in', async (p) => { await p.click('[data-act="actCat"][data-v="In"]'); }],
    ['jen: change money in (form)', async (p) => { await p.click('[data-act="entry"] >> nth=0'); await p.click('[data-act="changeEntry"]'); }],
    ['jen: all activity, 10 of many', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="wallet"]'); for (const c of ['Gifts', 'Donate', 'Other']) { await p.$eval('[data-act="logExpense"]', (b) => b.click()); await p.click('.numpad [data-k="7"]'); await p.click(`.sheet [data-v="${c}"]`); await p.click('[data-act="saveExpense"]'); } await p.click('button[data-go="allActivity"]:not([data-id])'); if (await p.locator('main [data-act="entry"]').count() !== 10 || !(await p.$('[data-act="actMore"]'))) throw new Error('not 10 with Show more'); }],
    ['jen: entry deleted', async (p) => { for (let i = 0; i < 3; i++) { await p.click('[data-act="entry"]:has-text("$7")'); await p.click('[data-act="deleteEntry"]'); } if (await p.$('[data-act="actMore"]')) throw new Error('not deleted'); }],
    // Feast budget and category budgets (decision 159).
    ['jen: feast budget', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="wallet"]'); await p.click('.plain[data-go="budget"]'); if (!(await p.textContent('[data-budlist]')).includes('$450')) throw new Error('Uncategorized is wrong'); }],
    ['jen: feast budget, slider and box in step', async (p) => { await p.locator('[data-bud="total"]').fill('3000'); if (await p.inputValue('[data-budbox="total"]') !== '3,000') throw new Error('box did not follow'); await p.fill('[data-budbox="total"]', '2500'); if (await p.inputValue('[data-bud="total"]') !== '2500') throw new Error('slider did not follow'); if (!(await p.textContent('[data-budlist]')).includes('of $1,000')) throw new Error('percent did not follow'); await p.fill('[data-budbox="total"]', '2000'); }],
    ['jen: add category (form)', async (p) => { await p.click('main > [data-act="catBudget"]'); await p.fill('[data-sheet="name"]', 'Souvenirs'); await p.locator('[data-bud="cat"]').fill('10'); if (await p.inputValue('[data-budbox="amt"]') !== '200') throw new Error('amount did not follow'); }],
    ['jen: add category by dollars, over budget (form)', async (p) => { await p.fill('[data-budbox="amt"]', '600'); if (await p.inputValue('[data-budbox="pct"]') !== '30' || !(await p.textContent('.sheet .seg .on')).includes('Dollar')) throw new Error('percent did not follow'); if (!(await p.textContent('[data-budleft]')).includes('$150 over')) throw new Error('no over line'); }],
    ['jen: feast budget with a new category over', async (p) => { await p.click('[data-act="saveCat"]'); }],
    ['jen: change her category (form)', async (p) => { await p.click('[data-act="catBudget"][data-c="Souvenirs"]'); await p.fill('[data-budbox="amt"]', '125'); }],
    ['jen: log expense in her category (form)', async (p) => { await p.click('[data-act="saveCat"]'); await p.click('[data-tab="wallet"]'); await p.$eval('[data-act="logExpense"]', (b) => b.click()); await p.click('.numpad [data-k="9"]'); await p.click('.sheet [data-v="Souvenirs"]'); }],
    ['jen: no budget opened', async (p) => { await p.click('[data-act="saveExpense"]'); await p.click('.plain[data-go="budget"]'); await p.click('main [data-act="fold"], main .fold button'); }],
    ['jen: category removed, spending uncategorized', async (p) => { await p.click('[data-act="catBudget"][data-c="Souvenirs"]'); await p.click('[data-act="removeCat"]'); await p.click('[data-go="allActivity"]:has-text("Uncategorized")'); if (await p.textContent('main .big') !== '$34') throw new Error('Uncategorized spending is wrong'); await p.click('[data-act="undo"]'); }],
    ['jen: wallet settings (form)', async (p) => { await app(p, 'jen'); await p.click('[data-tab="wallet"]'); await p.click('[data-act="walletSettings"]'); }],
    // A kid's Feast money: slider and box (decision 160).
    ['jen: add feast money, slider and box (form)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="wallet"]'); await p.click('[data-go="kidsmoney"]'); await p.click('[data-go="kidmoney"][data-id="noah"]'); await p.click('[data-act="giveKid"]'); await p.locator('[data-bud="give"]').fill('45'); if (await p.inputValue('[data-budbox="give"]') !== '45') throw new Error('box did not follow'); }],
    ['jen: add feast money, over the slider (form)', async (p) => { await p.fill('[data-budbox="give"]', '250'); if (await p.inputValue('[data-bud="give"]') !== '200') throw new Error('slider did not follow'); await p.click('.sheet [data-k="src"][data-v="gift"]'); if (await p.inputValue('[data-budbox="give"]') !== '250') throw new Error('amount lost'); await p.fill('[data-sheet="from"]', 'Grandma'); }],
    ['jen: a kid\'s feast money after adding', async (p) => { await p.click('[data-act="saveGive"]'); if (!(await p.textContent('main')).includes('+$250')) throw new Error('not saved'); }],
    // Paid for you (decision 156).
    ['jen: paid for you (form)', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="wallet"]'); await p.click('[data-go="costs"]'); await p.click('[data-act="addGift"]'); await p.click('.sheet [data-v="The Lees"]'); await p.fill('[data-sheet="what"]', 'Dinner at the grill'); await p.fill('[data-sheet="amount"]', '64'); }],
    ['jen: paid for you, someone else (form)', async (p) => { await p.click('.sheet [data-v="*"]'); await p.fill('[data-sheet="name"]', 'The Lees'); await p.click('.sheet [data-k="repay"][data-v="1"]'); }],
    ['jen: shared costs with paid for you', async (p) => { await p.click('[data-act="saveGift"]'); }],
    ['jen: paid for you, opened (form)', async (p) => { await p.click('[data-act="gift"]:has-text("Dinner at the grill")'); }],
    ['jen: change paid for you (form)', async (p) => { await p.click('.sheet [data-act="addGift"]'); if (await p.inputValue('[data-sheet="amount"]') !== '64') throw new Error('Change did not fill in'); await p.click('[data-act="saveGift"]'); await p.click('[data-act="gift"]:has-text("Dinner at the grill")'); }],
    ['jen: log it in your wallet? (form)', async (p) => { await p.click('[data-act="giftPaid"]'); }],
    ['jen: log expense, filled in (form)', async (p) => { await p.click('.sheet [data-act="logExpense"]'); if (!(await p.textContent('.sheet .amount')).includes('64')) throw new Error('Log expense did not fill in'); }],
    ['jen: shared costs, paid back', async (p) => { await p.click('[data-act="saveExpense"]'); await close(p); if (!(await p.textContent('main')).includes('Paid back')) throw new Error('not paid back'); }],
    // I'll cover it (decision 155).
    ['jen: a cost her family paid', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="wallet"]'); await p.click('[data-go="costs"]'); await p.click('[data-go="cost"]:has-text("Water park tickets")'); }],
    ['jen: i will cover it (form)', async (p) => { await p.click('[data-act="cover"][data-f="millers"]'); await p.click('.sheet [data-m="amy"]'); await p.click('.sheet [data-m="dan"]'); }],
    ['jen: some of a family covered', async (p) => { await p.click('[data-act="saveCover"]'); }],
    ['amy: notifications, some covered', async (p) => { await app(p, 'amy'); await p.click('[data-go="notifs"]'); }],
    ['amy: cost, some covered', async (p) => { await p.click('[data-go="cost"]'); }],
    ['jen: whole family covered', async (p) => { await app(p, 'jen'); await p.click('[data-tab="wallet"]'); await p.click('[data-go="costs"]'); await p.click('[data-go="cost"]:has-text("Water park tickets")'); await p.click('[data-act="cover"][data-f="millers"]'); await p.click('[data-act="saveCover"]'); }],
    ['amy: cost, covered', async (p) => { await app(p, 'amy'); await p.click('[data-go="notifs"]'); await p.click('[data-go="cost"]'); }],
    ['tyler: the same cost', async (p) => { await app(p, 'tyler'); await p.click('[data-tab="wallet"]'); await p.click('[data-go="costs"]'); await p.click('[data-go="cost"]:has-text("Water park tickets")'); }],
    // Ruth's wallet comes from Lifehack (decision 161): shown, never typed here.
    ['ruth: linked wallet', async (p) => { await close(p); await app(p, 'ruth'); await p.click('[data-tab="wallet"]'); const t = await p.textContent('main'); if (!t.includes('From Lifehack') || !t.includes('$986')) throw new Error('not linked'); if (await p.$('main [data-act="addMoney"], main [data-act="logExpense"]')) throw new Error('money can be typed'); }],
    ['ruth: open lifehack', async (p) => { await p.click('main [data-act="openLife"]'); if (!(await p.textContent('body')).includes('Opens Lifehack')) throw new Error('no toast'); }],
    ['ruth: linked budget', async (p) => { await p.click('.plain[data-go="budget"]'); if (await p.$('main input, main [data-act="catBudget"]')) throw new Error('budget can be typed'); }],
    ['ruth: linked activity', async (p) => { await p.click('[data-tab="wallet"]'); await p.click('[data-go="allActivity"]:has-text("View all")'); }],
    ['ruth: linked expense', async (p) => { await p.click('[data-act="entry"]'); if (await p.$('.sheet [data-act="changeEntry"]')) throw new Error('can change'); }],
    ['ruth: linked shared costs', async (p) => { await close(p); await p.click('[data-tab="wallet"]'); await p.click('[data-go="costs"]'); }],
    ['ruth: linked wallet settings', async (p) => { await p.click('[data-tab="wallet"]'); await p.click('[data-act="walletSettings"]'); }],
    ['ruth: linked apps', async (p) => { await p.click('.sheet [data-act="linkedApps"]'); }],
    ['ruth: wallet after unlink', async (p) => { await p.click('[data-act="unlink"]'); if (!(await p.$('main [data-act="addMoney"]'))) throw new Error('own wallet not back'); }],
    ['ruth: linked apps, none', async (p) => { await settings(p, 'linked'); }],
    ['ruth: let lifehack in', async (p) => { await p.click('[data-act="linkLife"]'); }],
    ['ruth: settings, linked', async (p) => { await p.click('[data-act="linkDone"]'); if (!(await p.textContent('main')).includes('From Lifehack')) throw new Error('not linked again'); }],
    ['ruth: a plan', async (p) => { await p.click('[data-tab="cal"]'); await p.click('[data-go="plan"]'); await p.click('[data-act="logExpense"]'); if (!(await p.textContent('body')).includes('filled in')) throw new Error('not filled in'); }],
    // Log expense from a place or an activity, and receipt photos (decision 164).
    ['jen: place, log expense', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="explore"]'); await p.click('[data-go="place"][data-id="cafe"]'); }],
    ['jen: log expense from a place (form)', async (p) => { await p.click('main [data-act="logExpense"]'); if (!(await p.inputValue('[data-sheet="where"]')).includes('Caf')) throw new Error('Where not filled in'); if (!(await p.textContent('.sheet .chip.on')).includes('Food')) throw new Error('category not picked'); for (const k of ['1', '4']) await p.click(`.numpad [data-k="${k}"]`); await p.fill('[data-sheet="what"]', 'Pancakes'); }],
    ['jen: receipt photo added (form)', async (p) => { await p.setInputFiles('[data-receipt]', { name: 'r.png', mimeType: 'image/png', buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64') }); await p.waitForSelector('.receipt img'); if (await p.inputValue('[data-sheet="what"]') !== 'Pancakes') throw new Error('What was cleared'); }],
    ['jen: receipt removed and added back', async (p) => { await p.click('[data-act="dropPhoto"]'); await p.waitForSelector('[data-receipt]', { state: 'attached' }); await p.click('[data-act="saveExpense"]'); }],
    ['jen: expense with a receipt', async (p) => { await p.click('[data-tab="wallet"]'); await p.click('[data-go="allActivity"]:has-text("View all")'); await p.click('[data-act="entry"]:has-text("Groceries")'); }],
    ['jen: receipt full size (form)', async (p) => { await p.click('[data-act="bigPhoto"]'); if (!(await p.$('.receipt-view.big'))) throw new Error('not full size'); }],
    ['jen: change keeps the receipt (form)', async (p) => { await p.click('[data-act="changeEntry"]'); if (!(await p.$('.receipt img'))) throw new Error('receipt lost'); }],
    ['jen: church activity, log expense', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-go="activities"][data-id="church"]'); await p.click('[data-go="activity"][data-id="a1"]'); await p.click('main [data-act="logExpense"]'); if (await p.inputValue('[data-sheet="plan"]') !== 'a1') throw new Error('plan not picked'); await close(p); }],
    ['jen: open activity, log expense', async (p) => { await app(p, 'jen'); await p.click('[data-go="activities"][data-id="open"]'); await p.click('[data-go="open"][data-id="o1"]'); await p.click('main [data-act="logExpense"]'); if (!(await p.inputValue('[data-sheet="where"]'))) throw new Error('Where not filled in'); await close(p); }],
    ['jen: emma entry with a receipt', async (p) => { await app(p, 'jen'); await p.click('[data-tab="wallet"]'); await p.click('[data-go="kidsmoney"]'); await p.click('[data-go="kidmoney"][data-id="emma"]'); await p.click('[data-act="kidEntry"]:has-text("Keychain")'); if (!(await p.$('.receipt-view'))) throw new Error('no receipt'); }],
    ['emma: her entry', async (p) => { await close(p); await kidApp(p, 'emma'); await p.click('[data-tab="kmoney"]'); await p.click('[data-act="kidEntry"]:has-text("Keychain")'); if (await p.$('.sheet [data-act="fixKid"]')) throw new Error('kid can delete'); }],
    ['emma: i spent money, receipt button (form)', async (p) => { await close(p); await p.click('[data-act="kidSpend"]'); }],
    // Shared or individual wallets (decision 165).
    ['jen: shared wallet settings', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="wallet"]'); if (!(await p.textContent('main')).includes('Shared with Mike')) throw new Error('not shared'); await p.click('[data-act="walletSettings"]'); if ((await p.textContent('.sheet')).includes('Share my Feast budget')) throw new Error('old switch still there'); }],
    ['jen: leave the shared wallet?', async (p) => { await p.click('.sheet [data-act="ownWallet"]'); }],
    ['jen: own wallet after leaving', async (p) => { await p.click('[data-act="leaveGo"]'); if (!(await p.textContent('main')).includes('Private')) throw new Error('still shared'); await p.click('.toast button'); if (!(await p.textContent('main')).includes('Shared with Mike')) throw new Error('Undo did not bring it back'); }],
    ['dan: choose a wallet', async (p) => { await app(p, 'dan'); await p.click('[data-tab="wallet"]'); if (!(await p.textContent('main')).includes('Choose a wallet')) throw new Error('not asked'); }],
    ['amy: share with (form)', async (p) => { await app(p, 'amy'); await p.click('[data-tab="wallet"]'); await p.click('[data-act="walletSettings"]'); await p.click('.sheet [data-act="shareWallet"]'); await p.click('.sheet [data-m="dan"]'); await p.click('.sheet [data-m="pop"]'); }],
    ['amy: shared wallet, both asked', async (p) => { await p.click('[data-act="sendWallet"]'); await p.click('[data-act="walletSettings"]'); }],
    ['pop: notifications, asked to share', async (p) => { await close(p); await app(p, 'pop'); await p.click('[data-go="notifs"]'); }],
    ['pop: join the shared wallet?', async (p) => { await p.click('[data-act="joinWallet"]'); }],
    ['pop: the shared wallet', async (p) => { await p.click('[data-act="joinGo"]'); const t = await p.textContent('main'); if (!t.includes('Shared with Amy') || !t.includes('$1,500')) throw new Error('not joined'); }],
    ['pop: shared activity', async (p) => { await p.click('[data-go="allActivity"]:has-text("View all")'); const t = await p.textContent('main'); if (!t.includes('Amy') || !t.includes('You')) throw new Error('who logged it is missing'); }],
    ['dan: asked, not picked yet', async (p) => { await app(p, 'dan'); await p.click('[data-tab="wallet"]'); if (!(await p.$('main [data-act="joinWallet"]'))) throw new Error('no ask'); }],
    ['dan: keeps his own', async (p) => { await p.click('[data-act="declineWallet"]'); if (!(await p.textContent('main')).includes('Private')) throw new Error('not own'); }],
    ['dan: ask to join (form)', async (p) => { await p.click('[data-act="walletSettings"]'); await p.click('.sheet [data-act="shareWallet"]'); }],
    ['amy: notifications, joined, declined, asks to join', async (p) => { await p.click('[data-act="wantWallet"]'); await app(p, 'amy'); await p.click('[data-go="notifs"]'); const t = await p.textContent('main'); for (const x of ['Pop joined', 'Dan declined', 'Dan asked to join']) if (!t.includes(x)) throw new Error(`missing ${x}`); }],
    ['amy: three in the wallet', async (p) => { await p.click('[data-act="letWallet"]'); await p.click('[data-tab="wallet"]'); if (!(await p.textContent('main')).includes('Dan and Pop') && !(await p.textContent('main')).includes('Pop and Dan')) throw new Error('Dan not in'); }],
    ['amy: settings, three in the wallet', async (p) => { await p.click('[data-act="walletSettings"]'); }],
    ['pop: money given to a kid, no name', async (p) => { await close(p); await app(p, 'amy'); await p.click('[data-tab="wallet"]'); await p.click('[data-go="kidmoney"]'); await p.click('[data-act="giveKid"]'); await p.fill('[data-budbox="give"]', '30'); await p.click('[data-act="saveGive"]'); await app(p, 'pop'); await p.click('[data-tab="wallet"]'); await p.click('[data-go="allActivity"]:has-text("View all")'); const t = await p.textContent('main'); if (!t.includes("Kids' Feast money") || t.includes('Lily')) throw new Error('the kid is named'); await p.click('[data-act="entry"]:has-text("Kids\' Feast money")'); if ((await p.textContent('.sheet')).includes('Lily')) throw new Error('the kid is named in the entry'); }],
    // I track my tithes elsewhere (decision 166).
    ['tyler: wallet settings, one adult', async (p) => { await close(p); await app(p, 'tyler'); await p.click('[data-tab="wallet"]'); await p.click('[data-act="walletSettings"]'); }],
    ['tyler: tithes elsewhere on', async (p) => { await p.click('.sheet [data-act="elsewhere"]'); if (!(await p.$('.sheet .switch.on'))) throw new Error('switch not on'); }],
    ['tyler: shared costs tab', async (p) => { await close(p); if (!(await p.textContent('nav')).includes('Shared costs')) throw new Error('tab not changed'); if (await p.$('main [data-act="logExpense"], main [data-act="addMoney"]')) throw new Error('can still log'); }],
    ['tyler: a group plan, split a cost', async (p) => { await p.click('[data-tab="cal"]'); await p.click('[data-go="plan"]'); if (await p.$('main [data-act="logExpense"]')) throw new Error('Log expense still there'); await p.click('main [data-act="addCost"]'); if (!(await p.inputValue('[data-sheet="what"]'))) throw new Error('plan not filled in'); await close(p); }],
    ['tyler: a place, no log expense', async (p) => { await p.click('[data-tab="explore"]'); await p.click('[data-go="place"][data-id="cafe"]'); if (await p.$('main [data-act="logExpense"]')) throw new Error('Log expense still there'); }],
    ['tyler: church activity, no log expense', async (p) => { await p.click('[data-tab="home"]'); await p.click('[data-go="activities"][data-id="church"]'); await p.click('[data-go="activity"][data-id="a1"]'); if (await p.$('main [data-act="logExpense"]')) throw new Error('Log expense still there'); }],
    ['tyler: settings, shared costs only', async (p) => { await settings(p); if (!(await p.textContent('main')).includes('Shared costs only')) throw new Error('tile not changed'); }],
    ['tyler: wallet back', async (p) => { await p.click('[data-tab="wallet"]'); await p.click('[data-act="walletSettings"]'); await p.click('.sheet [data-act="elsewhere"]'); await close(p); const t = await p.textContent('main'); if (!t.includes('$600') || !t.includes('$270')) throw new Error('wallet not back'); }],
    ['pop: tithes elsewhere offered only outside a shared wallet', async (p) => { await app(p, 'pop'); await p.click('[data-tab="wallet"]'); await p.click('[data-act="walletSettings"]'); if (await p.$('.sheet [data-act="elsewhere"]')) throw new Error('offered in a shared wallet'); }],
    ['jen: shared costs with kids', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="wallet"]'); await p.click('[data-act="walletSettings"]'); await p.click('.sheet [data-act="ownWallet"]'); await p.click('[data-act="leaveGo"]'); await p.click('[data-act="walletSettings"]'); await p.click('.sheet [data-act="elsewhere"]'); await close(p); if (!(await p.$('main [data-go="kidsmoney"]'))) throw new Error('no kids money'); }],
    // The group's stay payments (decision 167).
    ['jen: each family share of the stay', async (p) => { await close(p); await app(p, 'jen'); await p.click('[data-tab="wallet"]'); await p.click('[data-act="walletSettings"]'); await p.click('.sheet [data-act="elsewhere"]'); await close(p); await p.click('[data-go="costs"]'); await p.click('[data-go="stay"]'); await p.click('[data-go="stayShare"]'); const t = await p.textContent('main'); if (!t.includes('Owes The Carsons $200') && !t.includes('Owes the Carsons $200')) throw new Error('shares wrong: ' + t.slice(-500)); }],
    ['jen: split the stay (form)', async (p) => { await p.click('[data-act="stayShares"]'); }],
    ['jen: split by people (form)', async (p) => { await p.click('.sheet [data-k="how"][data-v="people"]'); }],
    ['jen: our stay, split by people', async (p) => { await p.click('[data-act="saveShares"]'); await p.click('.toast button'); const t = await p.textContent('main'); if (!/Owes [Tt]he Carsons \$200/.test(t)) throw new Error('Undo did not bring the split back'); }],
    ['jen: mark the balance paid', async (p) => { await p.click('[data-back]'); await p.click('[data-act="payStay"]:has-text("Mark paid")'); if (await p.inputValue('.sheet [data-sheet="amount"]') !== '1320') throw new Error('amount not filled in'); await p.fill('.sheet [data-sheet="amount"]', '1000'); }],
    ['jen: log the payment?', async (p) => { await p.click('[data-act="savePayStay"]'); if (!(await p.textContent('.sheet')).includes('Marked paid')) throw new Error('not offered to log'); }],
    ['jen: log the payment (form)', async (p) => { await p.click('.sheet [data-act="logExpense"]'); }],
    ['jen: our stay, rest still due', async (p) => { await close(p); const t = await p.textContent('main'); if (!t.includes('Rest of balance') || !t.includes('$320')) throw new Error('rest not due'); }],
    ['jen: change a paid payment', async (p) => { await p.click('[data-act="payStay"]:has-text("Balance ·")'); await p.fill('.sheet [data-sheet="amount"]', '1320'); }],
    ['jen: our stay, paid in full', async (p) => { await p.click('[data-act="savePayStay"]'); if ((await p.textContent('main')).includes('Rest of')) throw new Error('rest still there'); }],
    ['jen: a stay payment as a shared cost', async (p) => { await p.click('[data-act="payStay"]:has-text("Balance ·")'); await p.click('.sheet [data-go="cost"]'); const t = await p.textContent('main'); if (!t.includes('$440') || !t.includes('$220') || !(await p.$('[data-act="paidBack"]'))) throw new Error('not split'); await p.click('[data-act="paidBack"]'); }],
    ['jen: a payment already paid back keeps its split (form)', async (p) => { await p.click('[data-back]'); await p.click('[data-go="stayShare"]'); await p.click('[data-act="stayShares"]'); if (!(await p.textContent('.sheet')).includes('Split not changed')) throw new Error('not said'); }],
    ['jen: marked not paid', async (p) => { await close(p); await p.click('[data-back]'); await p.click('[data-act="payStay"]:has-text("Balance ·")'); await p.click('[data-act="unpayStay"]'); if (!(await p.textContent('main')).includes('Mark paid')) throw new Error('still paid'); }],
    ['jen: shared costs with the stay', async (p) => { await p.click('[data-tab="wallet"]'); await p.click('[data-go="costs"]'); if ((await p.textContent('main')).includes('Paid in full')) throw new Error('says paid in full'); await p.click('[data-go="allCosts"]'); if (!(await p.textContent('main')).includes('Deposit · Our stay')) throw new Error('stay not in shared costs'); }],
    ['jen: new stay by amounts (form)', async (p) => { await app(p, 'jen'); await p.click('[data-tab="explore"]'); await p.click('[data-go="exCat"][data-id="stay"]'); await p.click('[data-flip="inn"] .front .name'); await p.click('[data-flip="inn"] .back [data-go="place"]'); await p.click('[data-act="makeStay"]'); await p.fill('.sheet [data-sheet="total"]', '2800'); await p.click('.sheet [data-k="how"][data-v="amounts"]'); if (!(await p.$('.sheet [data-savesplit][disabled]'))) throw new Error('Save not off'); if (await p.inputValue('.sheet [data-sheet="total"]') !== '2800') throw new Error('total cleared'); }],
    ['jen: stay changed, refund owed back', async (p) => { await p.click('.sheet [data-k="how"][data-v="people"]'); await p.click('.sheet [data-act="stayFate"][data-id="y1"][data-v="kept"]'); await p.click('.sheet [data-act="stayFate"][data-id="y2"][data-v="refunded"]'); await p.click('[data-act="saveStay"]'); await p.click('[data-tab="wallet"]'); await p.click('[data-go="costs"]'); if ((await p.textContent('main')).includes('Paid in full')) throw new Error('says paid in full'); await p.click('[data-go="allCosts"]'); if (await p.$('[data-act="costMore"]')) await p.click('[data-act="costMore"]'); const t = await p.textContent('main'); if (!t.includes('Deposit, not refunded') || !t.includes('Second payment refund')) throw new Error('fates wrong'); }],
  ],
};

// What counts as a problem.
const probe = (longOk) => {
  const W = document.documentElement.clientWidth;
  const bad = [];
  const scrollsSideways = (el) => { for (let p = el.parentElement; p; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if (o !== 'visible') return true; } return false; };
  if (document.documentElement.scrollWidth > W + 1) bad.push(`page scrolls sideways (${document.documentElement.scrollWidth}px)`);
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.width && r.right > W + 1 && !scrollsSideways(el)) bad.push(`past the edge: <${el.tagName.toLowerCase()} ${el.className}> "${(el.textContent || '').trim().slice(0, 30)}"`);
  }
  for (const el of document.querySelectorAll('.btn, .chip, .tab, .tag, .seg button, .code, .digits')) {
    if (el.scrollWidth > el.clientWidth + 1) bad.push(`text cut off: "${el.textContent.trim().slice(0, 30)}"`);
  }
  // Pills, chips, buttons and text sticking out of their own card, tile, row or button (Jen, Dec 5: "Not marked" overflowed its card).
  const boxes = '.card, .slide-card, .tile, .row, .seg, .chip, .btn, .tag, .sheet, .flip';
  for (const el of document.querySelectorAll('.tag, .chip, .btn, .seg button, .avatar, b, .name, .sub, small, .ic')) {
    if (!el.offsetParent) continue;
    const box = el.parentElement && el.parentElement.closest(boxes); if (!box) continue;
    if (scrollsSideways(el) && !scrollsSideways(box)) continue;
    const r = el.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (r.width && (r.left < b.left - 1 || r.right > b.right + 1)) bad.push(`sticks out of its box: <${el.tagName.toLowerCase()} ${el.className}> "${(el.textContent || '').trim().slice(0, 30)}" in <${box.tagName.toLowerCase()} ${box.className}>`);
  }
  // A one-word pill or button label broken in the middle of the word ("Goin g").
  for (const el of document.querySelectorAll('.tag, .chip, .btn, .tab')) {
    if (!el.offsetParent) continue;
    for (const w of el.textContent.trim().split(/\s+/)) {
      if (w.length < 3) continue;
      const rng = document.createRange(); const tn = [...el.childNodes].find((n) => n.nodeType === 3 && n.textContent.includes(w)); if (!tn) continue;
      const i = tn.textContent.indexOf(w); rng.setStart(tn, i); rng.setEnd(tn, i + w.length);
      if (rng.getClientRects().length > 1) bad.push(`word broken in two: "${w}" in <${el.tagName.toLowerCase()} ${el.className}>`);
    }
  }
  // Side-by-side fields (4.5): any two .field boxes on one line must have their inputs at the same top.
  const fields = [...document.querySelectorAll('.field')].filter((f) => f.offsetParent);
  for (let i = 0; i < fields.length; i++) for (let j = i + 1; j < fields.length; j++) {
    const a = fields[i].getBoundingClientRect(), b = fields[j].getBoundingClientRect();
    if (Math.abs(a.top - b.top) > 2 || a.right > b.left + 1 && b.right > a.left + 1) continue; // not side by side
    const ia = fields[i].querySelector('input,select,textarea'), ib = fields[j].querySelector('input,select,textarea');
    if (ia && ib && Math.abs(ia.getBoundingClientRect().top - ib.getBoundingClientRect().top) > 1) bad.push(`fields not lined up: "${fields[i].textContent.trim().slice(0, 25)}" / "${fields[j].textContent.trim().slice(0, 25)}"`);
  }
  // Length (4.7): the page (header to the end of its content, not the prototype's bar) and any open sheet.
  const max = 1150; // MAX_LEN
  const head = document.querySelector('header.bar'), main = document.querySelector('main');
  if (!longOk && head && main && !document.querySelector('.sheet')) { const len = Math.round(main.getBoundingClientRect().bottom - head.getBoundingClientRect().top); if (len > max) bad.push(`too long: ${len}px (limit ${max})`); }
  // Pop-ups (sheets) and forms are exempt (Jen, Dec 4): the limit is for screens opened daily.
  return [...new Set(bad)].slice(0, 12);
};

(async () => {
  const review = process.argv[2] || 'R01';
  const shots = process.argv[3];
  const steps = REVIEWS[review];
  if (!steps) { console.log(`No screens listed for ${review} in tools/widths.cjs`); process.exit(1); }
  if (shots) fs.mkdirSync(shots, { recursive: true });
  const b = await chromium.launch();
  const problems = [], errors = [], failed = [];
  // Three widths at a time, each on its own page, so a full run stays short.
  const queue = [...WIDTHS];
  const one = async ([w, label]) => {
    const p = await b.newPage({ viewport: { width: w, height: 824 } });
    p.setDefaultTimeout(4000);
    // ZOOM=1.2 adds the bigger text many phones use (Android font size, an in-app browser's text zoom): Jen's phone shows text larger than default (Dec 5).
    if (process.env.ZOOM) await p.addInitScript((z) => { document.addEventListener('DOMContentLoaded', () => { document.documentElement.style.fontSize = `${106.25 * z}%`; }); }, Number(process.env.ZOOM));
    p.on('pageerror', (e) => errors.push(`${w}px: ${e.message}`));
    await p.goto('file://' + path.join(__dirname, '..', 'public', 'prototype', 'index.html'));
    if (errors.length) { console.log('ERROR ' + errors[0] + ' (the page did not load)'); process.exit(1); }
    for (const [name, run] of steps) {
      if (process.env.STEPS) console.log(`${w}px ${name}`); // STEPS=1 shows where a run is
      try { await run(p); } catch (e) { failed.push(`${w}px ${name}: ${e.message.split('\n')[0]}`); continue; }
      const bad = await p.evaluate(probe, !!process.env.ZOOM || /show more|\(form\)|calendar|: cal$|\(opened\)|\(printout\)/i.test(name)); // the Calendar's day holds a whole day (decision 102); a collapse the reader opened may run long; // length is judged at the default text size // after Show more the reader asked for the rest; forms are exempt (4.7)
      bad.forEach((x) => problems.push(`${w}px (${label}) · ${name}: ${x}`));
      if (shots && (w === 320 || w === 430)) await p.screenshot({ path: path.join(shots, `${w}-${name.replace(/[^a-z0-9]+/gi, '-')}.png`), fullPage: true });
    }
    await p.close();
  };
  await Promise.all([1, 2, 3].map(async () => { while (queue.length) await one(queue.shift()); }));
  await b.close();
  console.log(`${review}: ${steps.length} screens × ${WIDTHS.length} widths (${WIDTHS.map(([w]) => w).join(', ')}px).`);
  console.log(`Script errors ${errors.length} · steps that couldn't run ${failed.length} · problems ${problems.length}`);
  [...new Set(errors)].forEach((e) => console.log('ERROR ' + e));
  failed.forEach((e) => console.log('COULD NOT RUN ' + e));
  problems.forEach((x) => console.log(x));
  process.exit(errors.length || failed.length || problems.length ? 1 : 0);
})();
