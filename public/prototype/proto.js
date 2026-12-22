// Feast Planner clickable prototype. Sample data only; nothing is saved.
// build.mjs puts the app's real core (dates, holy days, families, going, format, icons) in front
// of this file, so dates, counts and money are worked out exactly as the app will.
// The bar at the top picks Before / During the Feast and whose phone it is (Jen, Dec 4).
const root = document.getElementById('app');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const FEAST = comingFeast('2026-12-04'); // { start: 2027-10-16, end: 2027-10-23 }
const TRIP = []; for (let d = addDays(FEAST.start, -1); d <= addDays(FEAST.end, 1); d = addDays(d, 1)) TRIP.push(d);
const SITE = { name: 'Gatlinburg, TN', hall: 'Gatlinburg Convention Center', short: 'Gatlinburg', addr: '234 Historic Nature Trail, Gatlinburg, TN 37738',
  // Links Jen or the site coordinator adds on the admin page's Catalog tab (decisions 48, 50).
  facebook: 'facebook.com/groups/feast-gatlinburg', webcast: 'cogwa.org/live',
  cogwa: [['registration', 'Registration', 'feast.cogwa.org/register'], ['hotel', 'Hotel reservations', 'feast.cogwa.org/housing'], ['payment', 'Payment', 'feast.cogwa.org/pay'], ['parking', 'Parking', 'feast.cogwa.org/parking']] };
const hallAddr = () => `${SITE.hall}, ${SITE.addr}`;
// Directions opens the phone's own map app with the address (decision 64); the app never asks for location.
const dirBtn = (addr) => `<button class="btn" data-act="toast" data-msg="${esc(`Opens your map app: ${addr}`)}">${ic('directions')} Directions</button>`;
const watchBtn = () => (SITE.webcast ? `<button class="btn" data-act="toast" data-msg="${esc(`Opens the webcast: ${SITE.webcast}`)}">${ic('video')} Watch online</button>` : '');
const cogwaBtn = () => `<button class="btn" data-act="toast" data-msg="Opens COGWA Events">${ic('external')} Open COGWA Events</button>`;

// ---------- the sample group ----------
const FAMS = {
  carsons: { name: 'The Carsons' },
  millers: { name: 'The Millers' },
  ruth: { name: 'Ruth Carter' },
  tyler: { name: 'Tyler Miller' },
  harts: { name: 'The Harts' },
};
const PEOPLE = {
  jen: { name: 'Jen', fam: 'carsons', access: 'full', organizer: true, born: '1990-06-02', phone: '(865) 555-0110', email: 'jen@example.com' },
  mike: { name: 'Mike', fam: 'carsons', access: 'full', born: '1988-09-21', phone: '(865) 555-0111' },
  emma: { name: 'Emma', fam: 'carsons', access: 'kid', born: '2017-03-14', phone: true, canEdit: false, canMsg: false, canJoin: false },
  noah: { name: 'Noah', fam: 'carsons', access: 'kid', born: '2021-05-02', phone: false, canEdit: false },
  amy: { name: 'Amy', fam: 'millers', access: 'full', coordOf: 'Gatlinburg, TN', born: '1993-01-30', phone: '(865) 555-0123', email: 'amy@example.com' },
  dan: { name: 'Dan', fam: 'millers', access: 'full', born: '1991-11-11', phone: '(865) 555-0124' },
  pop: { name: 'Pop', fam: 'millers', access: 'limited', kidAdult: 'adult' },
  lily: { name: 'Lily', fam: 'millers', access: 'teen', born: '2012-01-20', phone: true, canEdit: false, canMsg: true, canJoin: true },
  ruth: { name: 'Ruth', fam: 'ruth', access: 'full', born: '1962-04-08', phone: '(865) 555-0150' },
  karen: { name: 'Karen', fam: 'harts', access: 'full', born: '1987-07-19', phone: '(423) 555-0181', email: 'karen@example.com' },
  greg: { name: 'Greg', fam: 'harts', access: 'full', born: '1985-02-03' },
  sam: { name: 'Sam', fam: 'harts', access: 'kid', born: '2015-09-09', phone: false, canEdit: false },
  tyler: { name: 'Tyler', fam: 'tyler', access: 'full', born: '2006-02-11', email: 'tyler@example.com' },
};
const VIEWS = [
  { id: 'jen', label: 'Group organizer (Jen, the Carsons)' },
  { id: 'amy', label: 'Another family in the group, app site coordinator (Amy, the Millers)' },
  { id: 'pop', label: 'Limited access (Pop, the Millers)' },
  { id: 'dan', label: 'Adult who has not picked a wallet (Dan, the Millers)' },
  { id: 'tyler', label: 'Grown son, his own family (Tyler)' },
  { id: 'ruth', label: 'Lifehack linked (Ruth, a family of one)' },
  { id: 'emma', label: 'Kid (Emma, 10, the Carsons)' },
  { id: 'lily', label: 'Teen (Lily, 15, the Millers)' },
];
const GROUP = { id: 'cm', name: 'Carson and Miller group', short: 'Carson and Miller', fams: ['carsons', 'millers', 'ruth', 'tyler'], organizers: ['jen'], housing: 'together', code: 'K7QX-M3PA', familyCode: { carsons: 'H4TN-8WRZ', millers: 'P9JD-2KXE' } };
const GROUP2 = { id: 'hart', name: 'Hart reunion', short: 'Hart reunion', fams: ['carsons', 'ruth', 'harts'], organizers: ['karen'], housing: 'own', code: 'R2WD-5HMT' };
const GROUPS = [GROUP, GROUP2];
const G = (id) => GROUPS.find((g) => g.id === (id || 'cm'));
const myGroups = () => GROUPS.filter((g) => g.fams.includes(PEOPLE[S.me].fam));
const isOrgOf = (g) => g.organizers.includes(S.me);
const famMembers = (fam) => Object.entries(PEOPLE).filter(([, p]) => p.fam === fam).map(([id, p]) => ({ id, ...p }));
const famHeads = (fam, day) => { const c = countOf(famMembers(fam), day); return { adults: c.adults, kids: c.kids }; };

// ---------- the catalog (sample) ----------
const SPEAKERS = ['John Carter', 'Mark Ellis', 'David Hart', 'Paul Brooks', 'James Reed', 'Tom Nash', 'Ken Walsh', 'Steve Grant', 'Ray Moore', 'Alan Price'];
const SERVICES = [];
TRIP.forEach((d) => {
  if (d < FEAST.start || d > FEAST.end) return;
  const i = daysBetween(FEAST.start, d);
  SERVICES.push({ id: `sv-${d}-am`, date: d, time: '10:00', title: 'Morning service', speaker: SPEAKERS[i % SPEAKERS.length] });
  if (i === 0 || i >= 6) SERVICES.push({ id: `sv-${d}-pm`, date: d, time: '14:30', title: 'Afternoon service', speaker: SPEAKERS[(i + 5) % SPEAKERS.length] });
});
const PLACES = [
  { id: 'lodge', kind: 'stay', name: 'Mountain View Lodge', cat: 'Lodging', mi: 1.2, stars: 4.8, app: 30, pub: 22, price: '$129 per night · Feast rate until Aug 15', link: 'mountainviewlodge.example.com', tint: 't-blue', icon: 'bed', x: 72, y: 38 },
  { id: 'inn', kind: 'stay', name: 'Gatlinburg Inn', cat: 'Lodging', mi: 0.4, stars: 4.1, app: 9, pub: 6, price: '$149 per night', link: 'gatlinburginn.example.com', tint: 't-blue', icon: 'bed', x: 44, y: 30 },
  { id: 'cafe', kind: 'eat', name: 'Riverside Café', cat: 'Breakfast', mi: 0.8, stars: 4.6, app: 18, pub: 13, tip: 'Turkey or beef bacon', adult: 12, kid: 7, ages: 'All ages', tint: 't-orange', icon: 'fork', x: 30, y: 52 },
  { id: 'grill', kind: 'eat', name: 'The Mountain Grill', cat: 'Steakhouse', mi: 0.5, stars: 4.4, app: 21, pub: 9, tip: "Substitutes on request", adult: 28, kid: 14, ages: 'All ages', tint: 't-orange', icon: 'fork', x: 58, y: 60 },
  { id: 'pancake', kind: 'eat', name: 'Smoky Pancake House', cat: 'Breakfast', mi: 0.3, stars: 4.2, app: 12, pub: 8, tip: 'Pork in a lot of dishes', adult: 11, kid: 6, ages: 'All ages', tint: 't-orange', icon: 'fork', x: 47, y: 72 },
  { id: 'shack', kind: 'eat', name: 'Seafood Shack', cat: 'Seafood', mi: 1.0, stars: 3.9, app: 5, pub: 4, tip: 'Most dishes have shellfish', adult: 24, kid: 12, ages: 'All ages', tint: 't-orange', icon: 'fork', x: 20, y: 30 },
  { id: 'diner', kind: 'eat', name: 'Parkway Diner', cat: 'Breakfast', mi: 0.7, stars: 4.0, app: 7, pub: 3, adult: 10, kid: 6, ages: 'All ages', tint: 't-orange', icon: 'fork', x: 38, y: 64 },
  { id: 'pizza', kind: 'eat', name: 'Old Town Pizza', cat: 'Pizza', mi: 0.6, stars: 4.3, app: 15, pub: 6, tip: 'Pepperoni is pork; ask for beef', adult: 14, kid: 8, ages: 'All ages', tint: 't-orange', icon: 'fork', x: 62, y: 44 },
  { id: 'bistro', kind: 'eat', name: 'Creekside Bistro', cat: 'American', mi: 0.9, stars: 4.5, app: 10, pub: 5, adult: 22, kid: 11, ages: 'All ages', tint: 't-orange', icon: 'fork', x: 26, y: 42 },
  { id: 'taco', kind: 'eat', name: 'Taco Cantina', cat: 'Mexican', mi: 1.1, stars: 4.2, app: 8, pub: 4, adult: 15, kid: 8, ages: 'All ages', tint: 't-orange', icon: 'fork', x: 66, y: 78 },
  { id: 'bbq', kind: 'eat', name: 'Hickory Barbecue', cat: 'Barbecue', mi: 1.4, stars: 4.4, app: 13, pub: 9, tip: 'Beef brisket and chicken; ribs are pork', adult: 19, kid: 9, ages: 'All ages', tint: 't-orange', icon: 'fork', x: 80, y: 50 },
  { id: 'noodle', kind: 'eat', name: 'Mountain Noodle House', cat: 'Asian', mi: 1.6, stars: 4.1, app: 6, pub: 3, adult: 16, kid: 9, ages: 'All ages', tint: 't-orange', icon: 'fork', x: 12, y: 52 },
  { id: 'trail', kind: 'do', name: 'Scenic Overlook Trail', cat: 'Outdoors', mi: 2.4, stars: 4.7, app: 14, pub: 11, adult: 0, kid: 0, ages: 'Ages 6 and up', tint: 't-green', icon: 'mountain', x: 16, y: 70 },
  { id: 'golf', kind: 'do', name: 'Dino Mini Golf', cat: 'Mini golf', mi: 0.9, stars: 4.5, app: 16, pub: 10, adult: 12, kid: 8, ages: 'All ages', tint: 't-green', icon: 'mountain', x: 84, y: 66 },
  { id: 'water', kind: 'do', name: 'Wild Bear Falls', cat: 'Water park', mi: 3.1, stars: 4.3, app: 11, pub: 15, adult: 45, kid: 35, rates: [{ a: 0, b: 2, c: 0 }], ages: 'All ages', tint: 't-green', icon: 'mountain', x: 88, y: 22 },
];
const placeById = (id) => PLACES.find((p) => p.id === id);
// Photos come from the catalog or the hotel's own site where allowed; OpenStreetMap places usually have none.
const PHOTOS = { lodge: [['Cabin', 't-blue', 'bed'], ['Lobby', 't-gold', 'hall'], ['Mountain view', 't-green', 'mountain'], ['Pool', 't-blue', 'sun']], inn: [['Room', 't-blue', 'bed'], ['Lobby', 't-gold', 'hall'], ['Breakfast room', 't-orange', 'fork']] };
const CHURCH = [
  { id: 'a6', ages: [3, 12], title: 'Sabbath School', date: FEAST.start, during: 'am', where: 'Hall, room C', addr: 'Gatlinburg Convention Center, room C', forWho: 'Kids', others: { adults: 6, kids: 44, a3: 12, a6: 32 } },
  { id: 'a5', ages: [6, 12], title: "Kids' choir", date: addDays(FEAST.start, 1), during: 'am', where: 'Hall, room B', addr: 'Gatlinburg Convention Center, room B', forWho: 'Ages 6 to 12', others: { adults: 4, kids: 38, a6: 38 } },
  { id: 'a1', ages: null, title: 'Family Day', date: addDays(FEAST.start, 2), time: '13:00', until: '17:00', where: 'Gatlinburg City Park', addr: 'Gatlinburg City Park, 1158 Parkway, Gatlinburg, TN', forWho: 'Everyone', others: { adults: 118, kids: 64, u3: 9, a3: 14, a6: 27, teen: 14 } },
  { id: 'a2', ages: [13, 17], title: 'Teen dance', date: addDays(FEAST.start, 3), time: '19:00', until: '22:00', where: 'Hall ballroom', addr: 'Gatlinburg Convention Center, ballroom', forWho: 'Teens 13 to 17', others: { adults: 6, kids: 52, teen: 52 } },
  { id: 'a3', ages: [60, null], title: "Seniors' lunch", date: addDays(FEAST.start, 4), time: '12:00', until: '14:00', where: 'Hall, room A', addr: 'Gatlinburg Convention Center, room A', forWho: '60 and over', others: { adults: 74 } },
  { id: 'a4', ages: [18, 35], title: "Young adults' hike", date: addDays(FEAST.start, 5), time: '09:00', until: '13:00', where: 'Scenic Overlook Trail', addr: 'Scenic Overlook Trail, Gatlinburg, TN', forWho: 'Ages 18 to 35', others: { adults: 41 } },
];
// During services (Jen, Dec 5; decision 115): Sabbath School and the kids' choir take place during a service, so they have no time of their own;
// they take the service's time and show right under it, never as a clashing time slot.
CHURCH.forEach((a) => { if (!a.during) return; const sv = SERVICES.find((x) => x.date === a.date && x.id.endsWith(`-${a.during}`)) || SERVICES.find((x) => x.date === a.date); a.time = sv ? sv.time : '10:00'; a.until = ''; });
// Each church activity carries the ages it's for (decision 129): [from, to], null for everyone. A person with no birth date fits only everyone.
const fitsAct = (m, a) => { if (!a.ages) return true; if (!m.born) return false; const n = ageOn(m.born, a.date); return n >= a.ages[0] && (a.ages[1] == null || n <= a.ages[1]); };
// Church activities show their ages the same way as open activities and places (decision 133).
CHURCH.forEach((a) => { a.forWho = !a.ages ? 'All ages' : a.ages[1] == null ? `Ages ${a.ages[0]} and up` : `Ages ${a.ages[0]} to ${a.ages[1]}`; });
const duringText = (a) => `During the ${a.during === 'pm' ? 'afternoon' : 'morning'} service`;
const actTime = (a) => (a.during ? duringText(a) : `${time12(a.time)}${a.until ? ` – ${time12(a.until)}` : ''}`);
const OPEN = [
  { id: 'o4', title: 'Pickup basketball', host: 'The Nguyens', date: addDays(FEAST.start, 2), time: '16:00', until: '18:00', words: 'Gatlinburg Community Center gym', forWho: 'Ages 10 and up', adult: 0, kid: 0, limit: 20, note: 'All skill levels. Bring water.', joined: [{ fam: 'The Nguyens', c: { adults: 2, kids: 1, teen: 1 } }, { fam: 'The Hales', c: { adults: 1 } }, { fam: 'The Kims', c: { adults: 2, kids: 2, a6: 1, teen: 1 } }, { fam: 'The Ortizes', c: { adults: 2, kids: 2, a6: 2 } }, { fam: 'The Lees', c: { adults: 2, kids: 3, a6: 3 } }, { fam: 'The Parkers', c: { adults: 2, kids: 1, a6: 1 } }] },
  { id: 'o1', title: 'Mini golf tournament', host: 'The Lees', date: addDays(FEAST.start, 3), time: '15:00', place: 'golf', forWho: 'All ages', adult: 12, kid: 8, limit: 40, note: 'Teams of four. Prizes for the kids.', status: { kind: 'change', text: 'Starts at 4:00 PM', by: 'The Lees' }, joined: [{ fam: 'The Lees', c: { adults: 2, kids: 3, a6: 3 } }, { fam: 'The Parkers', c: { adults: 2, kids: 2, a3: 1, a6: 1 } }, { fam: 'The Hales', c: { adults: 2, kids: 1, teen: 1 } }] },
  { id: 'o2', title: 'Board game night', host: 'carsons', date: addDays(FEAST.start, 4), time: '19:00', words: 'Mountain View Lodge, main lobby', forWho: 'All ages', adult: 0, kid: 0, limit: 0, note: 'Bring a game if you have one.', joined: [{ fam: 'The Lees', c: { adults: 2, kids: 3, a6: 3 } }, { fam: 'The Ortizes', c: { adults: 2, kids: 2, a3: 1, a6: 1 } }] },
  { id: 'o3', title: 'Sunrise walk', host: 'The Parkers', date: addDays(FEAST.start, 5), time: '06:45', place: 'trail', until: '08:30', forWho: 'Adults', adult: 0, kid: 0, limit: 0, note: 'Meet at the trailhead sign.', joined: [{ fam: 'The Parkers', c: { adults: 2 } }, { fam: 'The Kims', c: { adults: 1 } }] },
];

// ---------- plans ----------
let nextId = 100;
const PLANS = [
  { id: 'p14', date: addDays(FEAST.start, 5), slot: 'Lunch', time: '12:00', title: 'Hart family lunch', words: 'Pavilion at Mynatt Park', vis: 'group', group: 'hart', fam: 'harts', by: 'karen' },
  { id: 'p1', date: TRIP[0], slot: 'Other', time: '07:00', title: 'Drive to Gatlinburg', words: 'Leave from home', vis: 'group', fam: 'carsons', by: 'jen', went: { carsons: 'yes' } },
  { id: 'p2', date: FEAST.start, slot: 'Breakfast', time: '08:00', title: 'Breakfast at the cabin', vis: 'family', fam: 'carsons', by: 'jen', went: { carsons: 'yes' } },
  { id: 'p3', date: FEAST.start, slot: 'Dinner', time: '18:00', title: 'Dinner together', place: 'grill', vis: 'group', fam: 'carsons', by: 'jen', went: { carsons: 'yes' } },
  { id: 'p4', date: addDays(FEAST.start, 1), slot: 'Lunch', time: '12:30', title: 'Lunch', place: 'cafe', vis: 'family', fam: 'carsons', by: 'mike' },
  { id: 'p5', date: addDays(FEAST.start, 2), slot: 'Breakfast', time: '08:00', title: 'Breakfast', place: 'pancake', vis: 'family', fam: 'carsons', by: 'jen' },
  { id: 'p6', date: addDays(FEAST.start, 2), slot: 'Other', time: '07:00', title: 'Coffee with Sarah', vis: 'me', fam: 'carsons', by: 'jen' },
  { id: 'p7', date: addDays(FEAST.start, 2), slot: 'Lunch', time: '12:30', approx: true, title: 'Lunch with friends', place: 'grill', vis: 'invited', fam: 'carsons', by: 'jen', invited: [{ fam: 'The Lees', ans: 'Going', c: { adults: 2, kids: 3 } }, { fam: 'The Ortizes', ans: 'Maybe', c: { adults: 2, kids: 2 } }], note: 'Booth for 12 at the back.' },
  { id: 'p8', date: addDays(FEAST.start, 2), slot: 'Other', time: '10:30', until: '15:00', title: 'Water park', place: 'water', vis: 'group', fam: 'millers', by: 'amy', note: 'Tickets bought online.', who: { carsons: ['jen', 'emma', 'noah'], ruth: [] }, status: { kind: 'late', mins: 15, by: 'amy' } },
  { id: 'p9', date: addDays(FEAST.start, 3), slot: 'Other', time: '15:00', title: 'Dino Mini Golf', place: 'golf', vis: 'family', fam: 'carsons', by: 'mike', who: { carsons: ['mike', 'emma'] } },
  { id: 'p10', date: addDays(FEAST.start, 3), slot: 'Other', time: '10:00', title: 'Spa appointment', vis: 'me', fam: 'millers', by: 'amy' },
  { id: 'p11', date: addDays(FEAST.start, 4), slot: 'Dinner', time: '17:30', title: 'Group cookout at the cabins', vis: 'group', fam: 'millers', by: 'dan' },
  { id: 'p12', date: addDays(FEAST.start, 2), slot: 'Lunch', time: '12:00', title: 'Lunch', place: 'shack', vis: 'family', fam: 'millers', by: 'amy' },
  { id: 'p13', date: addDays(FEAST.start, 1), slot: 'Other', time: '15:30', title: 'Meet Ava at the playground', vis: 'me', fam: 'carsons', by: 'emma' },
];
const ASKS = [{ id: 'k1', kid: 'emma', fam: 'carsons', date: addDays(FEAST.start, 3), time: '15:00', slot: 'Other', place: 'golf', words: 'Can we go to Dino Mini Golf on Tuesday?', answer: 'waiting' },
  { id: 'k2', kid: 'emma', fam: 'carsons', date: FEAST.start, time: '15:00', slot: 'Other', place: 'water', words: 'Can we go to Wild Bear Falls?', answer: 'added', on: FEAST.start },
  { id: 'k3', kid: 'emma', fam: 'carsons', date: FEAST.start, time: '20:00', slot: 'Other', place: '', where: 'Ice cream shop', words: 'Can we get ice cream tonight?', answer: 'no', on: FEAST.start }];
// A kid's or teen's invitation goes to a parent first: Send it or Not this time (Jen, Dec 15; decision 138).
const KID_INV = [{ id: 'q1', kid: 'emma', fam: 'carsons', plan: 'p9', fams: ['The Lees'], answer: 'waiting' }];
const kidInvText = (q) => { const p = PLANS.find((x) => x.id === q.plan); return `Invite ${q.fams.join(', ')} to ${p.title}`; };
const askState = (a) => (a === 'waiting' ? 'Waiting for a parent' : a === 'added' ? 'Added to the calendar' : a === 'sent' ? 'Sent' : 'Not this time');
const INVITES_IN = [
  { id: 'i1', fam: 'carsons', from: 'The Parkers', title: 'Picnic at the park', date: addDays(FEAST.start, 5), time: '12:00', words: 'Big pavilion, Mynatt Park', note: 'We bring the grill; bring a side dish.', ans: '' },
  { id: 'i2', fam: 'carsons', from: 'The Lees', title: 'Pancake breakfast', date: addDays(FEAST.start, 4), time: '08:00', place: 'pancake', note: 'Table for 12 under Lee.', ans: '' },
];

// ---------- services: Went / Watched online / Missed (Lifehack's words, feast.js SVC_STATUS and SVC_WHY;
// tests/prototype.test.js checks they still match) ----------
const P_SVC_STATUS = { went: 'Went', online: 'Watched online', missed: 'Missed' };
const P_SVC_WHY = [['sick', 'Sick'], ['weather', 'Weather'], ['travel', 'Travel'], ['car', 'Car trouble'], ['work', 'Work'], ['other', 'Other']];
const svcWord = (m) => !m ? '' : m.status !== 'missed' ? P_SVC_STATUS[m.status] : `Missed${m.why ? `: ${(P_SVC_WHY.find((w) => w[0] === m.why) || ['', ''])[1].toLowerCase()}` : ''}`;
const SVC_MARKS = {
  [`sv-${FEAST.start}-am`]: { jen: { status: 'went' }, mike: { status: 'went' }, emma: { status: 'went' }, noah: { status: 'went' }, amy: { status: 'went' }, pop: { status: 'went' } },
  [`sv-${FEAST.start}-pm`]: { jen: { status: 'went' }, mike: { status: 'went' }, emma: { status: 'went' }, noah: { status: 'online' }, amy: { status: 'online' } },
  [`sv-${addDays(FEAST.start, 1)}-am`]: { jen: { status: 'went' }, mike: { status: 'missed', why: 'sick' }, emma: { status: 'went' }, noah: { status: 'online' }, pop: { status: 'went' } },
};
const svcCountOf = (pid, list) => { const c = { went: 0, online: 0, missed: 0, why: {} }; list.forEach((m) => { if (!m) return; c[m.status]++; if (m.status === 'missed' && m.why) c.why[m.why] = (c.why[m.why] || 0) + 1; }); return c; };
const svcCountText = (c) => { const why = Object.entries(c.why).map(([k, n]) => `${(P_SVC_WHY.find((w) => w[0] === k) || ['', k])[1].toLowerCase()} ${n}`).join(', '); return [c.went ? `Went ${c.went}` : '', c.online ? `Watched online ${c.online}` : '', c.missed ? `Missed ${c.missed}${why ? ` (${why})` : ''}` : ''].filter(Boolean).join(' · ') || 'Nothing marked'; };
// Past Feasts (sample): what each person did, and what the family planned and didn't go to.
const feastOf = (y) => { const l = holyDaysOf(y); return { year: y, start: l.find((h) => h.key === 'tabernacles').date, end: l.find((h) => h.key === 'lgd').date }; };
const PAST = [
  { ...feastOf(2026), site: 'Panama City Beach, FL', svc: { jen: { went: 8, online: 1, missed: 1, why: { sick: 1 } }, mike: { went: 9, online: 0, missed: 1, why: { work: 1 } }, emma: { went: 9, online: 1, missed: 0, why: {} }, noah: { went: 6, online: 4, missed: 0, why: {} } },
    went: [['Beach day', 'Sat, Sep 26', 'mountain'], ['Captain Anderson’s', 'Sun, Sep 27 · 4.5★', 'fork'], ['Family Day', 'Mon, Sep 28 · church activity', 'hall'], ['Shipwreck Island', 'Wed, Sep 30 · 4★', 'mountain']],
    skipped: [['Dolphin cruise', 'Tue, Sep 29 · rained out'], ['Teen dance', 'Thu, Oct 1']] },
  { ...feastOf(2025), site: 'Gatlinburg, TN', svc: { jen: { went: 10, online: 0, missed: 0, why: {} }, mike: { went: 10, online: 0, missed: 0, why: {} }, emma: { went: 7, online: 2, missed: 1, why: { sick: 1 } }, noah: { went: 5, online: 5, missed: 0, why: {} } },
    went: [['Riverside Café', 'Wed, Oct 8 · 5★', 'fork'], ['Family Day', 'Thu, Oct 9 · church activity', 'hall'], ['Dino Mini Golf', 'Sat, Oct 11 · 4★', 'mountain']],
    skipped: [['Scenic Overlook Trail', 'Sun, Oct 12 · weather']] },
];

// ---------- going ----------
const GOING = { a6: new Set(['emma', 'noah']), a1: new Set(['jen', 'mike', 'emma', 'noah', 'amy', 'dan', 'lily', 'ruth']), a2: new Set(['lily']), a5: new Set(['emma']), a3: new Set(['ruth']), a4: new Set(['tyler']), o1: new Set(['amy', 'dan', 'lily']), o2: new Set(['jen', 'mike', 'emma', 'noah']), o3: new Set(), o4: new Set() };
const NOT_GOING = { a6: new Set(), a1: new Set(['pop']), a2: new Set(), a5: new Set(['noah']), a3: new Set(), a4: new Set(), o1: new Set(), o2: new Set(), o3: new Set(), o4: new Set() };

// ---------- money ----------
const WALLETS = {
  jen: { budget: 2000, alloc: { Lodging: { by: 'pct', v: 40 }, Food: { by: 'pct', v: 30 }, Travel: { by: 'amt', v: 150 } }, moves: [{ date: '2027-09-03', amount: 200, note: 'Added from paycheck' }, { date: '2027-08-20', amount: 1800, note: 'Saved for the Feast' }], spent: [{ date: addDays(FEAST.start, 1), cat: 'Food', amount: 48, note: 'Family dinner', where: 'The Mountain Grill' }, { date: '2027-02-20', cat: 'Lodging', amount: 500, note: 'Cabin deposit' }, { date: addDays(FEAST.start, -1), cat: 'Travel', amount: 75, note: 'Gas' }, { date: addDays(FEAST.start, 1), cat: 'Food', amount: 112, note: 'Groceries', where: 'Food City' }, { date: addDays(FEAST.start, 1), cat: 'Food', amount: 36, note: 'Lunch', where: 'Riverside Café', plan: 'p4' }, { date: addDays(FEAST.start, 1), cat: 'Entertainment', amount: 25, note: 'Museum' }] },
  amy: { budget: 1500, moves: [{ date: '2027-09-01', amount: 1500, note: 'Saved for the Feast' }], spent: [{ date: addDays(FEAST.start, 0), cat: 'Food', amount: 96, note: 'Dinner' }, { date: '2027-03-01', cat: 'Lodging', amount: 540, note: 'Cabin share' }] },
  tyler: { budget: 600, moves: [{ date: '2027-09-05', amount: 600, note: 'Saved for the Feast' }], spent: [{ date: addDays(FEAST.start, 0), cat: 'Lodging', amount: 270, note: 'Room deposit' }] },
  pop: { budget: 400, moves: [{ date: '2027-09-10', amount: 400, note: 'Saved for the Feast' }], spent: [{ date: addDays(FEAST.start, 1), cat: 'Food', amount: 18, note: 'Lunch' }] },
};
WALLETS.ruth = { budget: 0, moves: [], spent: [] };
// A linked wallet (Jen, Dec 22; decision 161): Lifehack is where the money is entered, Feast Planner only shows it.
// No bank accounts, no paychecks and nothing about how an expense was paid come over.
const LIFE = { app: 'Lifehack', updated: '11:02 AM', budget: 1400, left: 986, alloc: { Lodging: { by: 'amt', v: 600 }, Food: { by: 'amt', v: 400 }, Entertainment: { by: 'amt', v: 150 }, Offering: { by: 'amt', v: 100 } }, moves: [], spent: [{ date: '2027-02-22', cat: 'Lodging', amount: 270, note: 'Lodge deposit' }, { date: FEAST.start, cat: 'Offering', amount: 50, note: 'Offering · First holy day', hd: 'first' }, { date: addDays(FEAST.start, 1), cat: 'Food', amount: 62, note: 'Groceries', where: 'Food City' }, { date: addDays(FEAST.start, 1), cat: 'Food', amount: 14, note: 'Breakfast', where: 'Riverside Café' }, { date: addDays(FEAST.start, 1), cat: 'Entertainment', amount: 18, note: 'Museum' }] };
const LINKED = { ruth: true };
const linked = () => !!LINKED[S.me];
// Shared or individual wallets (Jen, Dec 22; decision 165). Each adult picks for themselves; nobody is put in by someone else.
// Jen and Mike share one to start; Dan hasn't picked yet; Amy and Pop each have their own.
const noWallet = (fresh = false) => ({ budget: 0, moves: [], spent: [], fresh });
WALLETS.mike = noWallet(); WALLETS.dan = noWallet(true);
const SHARED = [{ id: 'w1', fam: 'carsons', members: ['jen', 'mike'], asked: [], wants: [], ...WALLETS.jen }];
SHARED[0].spent.forEach((x) => { x.by = ['Groceries', 'Gas'].includes(x.note) ? 'mike' : 'jen'; }); SHARED[0].moves.forEach((x) => { x.by = 'jen'; });
WALLETS.jen = noWallet();
const WALLET_NEWS = []; // { to, words }: joined, declined or left
const shareOf = (id) => SHARED.find((w) => w.members.includes(id));
const famAdults = () => famMembers(myFam()).filter((m) => !isMinor(m));
// I track my tithes elsewhere (Jen, Dec 22; decision 166): the Wallet tab becomes Shared costs and nothing offers to log an expense.
const ELSEWHERE = {};
const elsewhere = () => !!ELSEWHERE[S.me] && !linked() && !shareOf(S.me);
const canLog = () => !!wallet() && !elsewhere();
const canShare = () => !minor() && !linked() && famAdults().length > 1;
const askable = () => { const w = shareOf(S.me); return famAdults().filter((m) => m.id !== S.me && !shareOf(m.id) && !LINKED[m.id] && !(w && w.asked.includes(m.id))); };
const otherNames = (w) => andNames(w.members.filter((m) => m !== S.me).map((m) => PEOPLE[m].name));
const byWho = (x) => (x.by && shareOf(S.me) ? (x.by === S.me ? 'You' : PEOPLE[x.by].name) : '');
// A limited-access adult in a shared wallet doesn't see which kid got money.
const entryNote = (x) => (x.kid && !isFull() ? "Kids' Feast money" : x.note);
const walletSnap = () => { const own = { ...WALLETS }, else1 = { ...ELSEWHERE }, list = SHARED.map((w) => [w, { ...w, members: [...w.members], asked: [...w.asked], wants: [...w.wants] }]), news = [...WALLET_NEWS]; return () => { Object.assign(WALLETS, own); Object.assign(ELSEWHERE, else1); SHARED.splice(0, SHARED.length, ...list.map(([w, v]) => Object.assign(w, v))); WALLET_NEWS.splice(0, WALLET_NEWS.length, ...news); }; };
const walletTell = (w, words, skip) => w.members.filter((m) => m !== skip).forEach((to) => WALLET_NEWS.push({ to, words }));
// Joining moves that person's money, expenses and own categories in; the shared wallet's budget and category budgets are kept.
const walletMerge = (w, id) => { const o = WALLETS[id]; [...o.spent, ...o.moves].forEach((x) => { x.by = id; }); w.spent = [...w.spent, ...o.spent]; w.moves = [...w.moves, ...o.moves]; w.own = [...(w.own || []), ...(o.own || []).filter((c) => !(w.own || []).some((d) => d.toLowerCase() === c.toLowerCase()))]; w.members = [...w.members, id]; WALLETS[id] = noWallet(); delete ELSEWHERE[id];
  SHARED.forEach((x) => { x.asked = x.asked.filter((m) => m !== id); x.wants = x.wants.filter((m) => m !== id); }); };
const wallet = () => (linked() ? LIFE : shareOf(S.me) || WALLETS[S.me]);
// Offering (decision 59) and Donate, for local charities (Jen, Dec 15; decision 142). Both go into Lifehack too (CLAUDE.md 1d).
const CATS = [['Lodging', 'bed', 't-blue'], ['Food', 'fork', 't-orange'], ['Travel', 'car', 't-green'], ['Entertainment', 'mountain', 't-green'], ['Gifts', 'gift', 't-gold'], ['Offering', 'wheat', 't-gold'], ['Donate', 'heart', 't-gold'], ['Other', 'dots', 't-blue']];
// Your own categories go before Other; Uncategorized is last (Jen, Dec 22; decision 159).
const UNCAT = 'Uncategorized';
const cats = () => { const own = ((wallet() || {}).own || []).map((n) => [n, 'tag', 't-blue']); return [...CATS.slice(0, -1), ...own, CATS[CATS.length - 1]]; };
const catOf = (name) => (name === UNCAT ? [UNCAT, 'wallet', 't-blue'] : cats().find((c) => c[0] === name) || CATS.find((c) => c[0] === 'Other'));
// A category's budget is a percent of the Feast budget (follows it when it changes) or a dollar amount (stays).
const cents2 = (v) => Math.round((v || 0) * 100) / 100;
const allocAmt = (w, c) => { const a = (w.alloc || {})[c]; return !a ? 0 : cents2(a.by === 'pct' ? (w.budget * a.v) / 100 : a.v); };
const allocSum = (w, skip) => cents2(Object.keys(w.alloc || {}).filter((c) => c !== skip).reduce((t, c) => t + allocAmt(w, c), 0));
const spentIn = (w, c) => cents2(w.spent.filter((x) => (c === UNCAT ? !allocAmt(w, x.cat) : x.cat === c)).reduce((t, x) => t + x.amount, 0));
const catEnd = (w, c) => { const b = c === UNCAT ? Math.max(0, cents2(w.budget - allocSum(w))) : allocAmt(w, c); const sp = spentIn(w, c); return !b && c !== UNCAT ? money(sp) : sp > b ? `<span style="color:var(--danger)">${money(sp)}<small style="color:inherit">Over by ${money(cents2(sp - b))}</small></span>` : `${money(sp)}<small>of ${money(b)}</small>`; };
// An offering is for the first holy day or the Last Great Day (Jen, Dec 15; decision 143).
const HOLY = [['first', 'First holy day'], ['lgd', 'Last Great Day']];
const holyOf = (d) => (d === FEAST.start ? 'first' : d === FEAST.end ? 'lgd' : '');
const holyPick = (o) => (o.cat === 'Offering' ? `<div class="field"><span>Offering for</span><div class="seg">${HOLY.map(([v, l]) => `<button class="${o.hd === v ? 'on' : ''}" data-act="sheetSet" data-k="hd" data-v="${v}">${l}</button>`).join('')}</div></div>` : '');
// Optional What, Where and Plan on any expense, an adult's or a kid's (Jen, Dec 15; decisions 145 and 146). None on an Offering.
// A picked plan is the Where: its place fills in and the Where box goes away (Jen, Dec 15).
const whatWhere = (o) => { if (o.cat === 'Offering') return ''; const what = (cls) => `<label class="field ${cls}"><span>What (optional)</span><input class="input" maxlength="60" placeholder="Chicken sandwich" data-sheet="what" value="${esc(o.what || '')}"></label>`;
  return `<label class="field"><span>Plan (optional)</span><select class="input" data-sheet="plan"><option value="">None</option>${TRIP.flatMap((d) => plansOn(d).filter((p) => !p.svc)).map((p) => `<option value="${p.id}" ${o.plan === p.id ? 'selected' : ''}>${esc(`${dayShort(p.date)} · ${p.during ? 'During services' : time12(p.time)} · ${p.title}`)}</option>`).join('')}</select></label>
  ${o.plan ? what('') : `<div class="cols">${what('sub')}<label class="field sub"><span>Where (optional)</span><input class="input" maxlength="60" placeholder="McDonald's" data-sheet="where" value="${esc(o.where || '')}"></label></div>`}`; };
// A receipt photo on an expense, an adult's or a kid's (Jen, Dec 22; decision 164). As private as the wallet it's in.
const receiptPic = (shop, lines, total) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><rect width="300" height="400" fill="#B9AE98"/><g transform="rotate(-2 150 200)"><rect x="50" y="25" width="200" height="350" fill="#FFFEFA"/><g font-family="monospace" font-size="14" fill="#333"><text x="150" y="62" text-anchor="middle" font-size="17" font-weight="bold">${shop}</text>${lines.map(([n, v], i) => `<text x="66" y="${110 + i * 28}">${n}</text><text x="234" y="${110 + i * 28}" text-anchor="end">${v}</text>`).join('')}<text x="66" y="320" font-weight="bold">TOTAL</text><text x="234" y="320" text-anchor="end" font-weight="bold">${total}</text></g></g></svg>`)}`;
SHARED[0].spent.find((x) => x.note === 'Groceries').photo = receiptPic('FOOD CITY', [['Chicken', '24.60'], ['Vegetables', '31.15'], ['Breakfast', '28.40'], ['Snacks', '27.85']], '112.00');
const receiptBox = (o) => (o.photo ? `<div class="receipt"><img src="${esc(o.photo)}" alt="Receipt photo"><b>Receipt photo</b><button class="btn quiet" data-act="dropPhoto">Remove</button></div>` : `<label class="btn quiet receipt-add">${ic('camera')} Add receipt photo<input type="file" accept="image/*" data-receipt></label>`);
const receiptView = (o, x) => (x.photo ? `<button class="receipt-view ${o.big ? 'big' : ''}" data-act="bigPhoto" aria-label="${o.big ? 'Make the receipt smaller' : 'Show the receipt full size'}"><img src="${esc(x.photo)}" alt="Receipt photo"></button>` : '');
// Log expense from a place or an activity: Where and the category filled in (decision 164). An activity on your calendar is the Plan instead.
const spendBtn = (cat, where, planId = '') => { if (!minor() && elsewhere()) return ''; const plan = planId && TRIP.some((d) => plansOn(d).some((p) => p.id === planId)) ? planId : '';
  const at = `data-cat="${minor() ? kidCat(cat === 'Entertainment' ? 'Fun' : cat)[0] : cat}" ${plan ? `data-plan="${plan}"` : `data-where="${esc(where)}"`}`;
  return minor() ? `<button class="btn" data-act="kidSpend" ${at}>${ic('wallet')} I spent money</button>` : `<button class="btn" data-act="logExpense" ${at}>${ic(linked() ? 'external' : 'wallet')} Log expense</button>`; };
const canSplit = (p) => (p.vis === 'group' && cur().fams.length > 1) || !!p.invitedFrom || (p.invited || []).some((i) => i.ans === 'Going');
const planDate = (id) => (PLANS.find((x) => x.id === id) || CHURCH.find((x) => x.id === id) || OPEN.find((x) => x.id === id) || {}).date;
const planWhere = (id) => { const p = PLANS.find((x) => x.id === id) || CHURCH.find((x) => x.id === id) || OPEN.find((x) => x.id === id); if (!p) return ''; const pl = p.place && placeById(p.place); return pl ? pl.name : p.words || p.where || ''; };
const planTitle = (id) => { if (!id) return ''; const p = PLANS.find((x) => x.id === id) || CHURCH.find((x) => x.id === id) || OPEN.find((x) => x.id === id); return p ? p.title : ''; };
const holyNote = (o) => `Offering · ${HOLY.find((h) => h[0] === o.hd)[1]}`;
const KIDMONEY = {
  emma: [{ date: addDays(FEAST.start, 0), kind: 'in', src: 'me', from: 'Mom', amount: 40 }, { date: '2027-10-01', kind: 'in', src: 'gift', from: 'Grandma', amount: 20 }, { date: '2027-09-12', kind: 'in', src: 'own', amount: 15 }, { date: addDays(FEAST.start, 1), kind: 'spent', cat: 'Fun', amount: 12, note: 'Arcade', where: 'Fun Zone Arcade' }, { date: addDays(FEAST.start, 1), kind: 'spent', cat: 'Souvenirs', amount: 8, note: 'Keychain', where: 'Smoky Mountain Gifts' }],
  noah: [{ date: addDays(FEAST.start, 0), kind: 'in', src: 'me', from: 'Dad', amount: 20 }, { date: addDays(FEAST.start, 1), kind: 'spent', cat: 'Food', amount: 5, note: 'Ice cream', where: 'Mountain Creamery' }],
  sam: [],
  lily: [{ date: addDays(FEAST.start, 0), kind: 'in', src: 'me', from: 'Mom', amount: 60 }, { date: addDays(FEAST.start, 1), kind: 'spent', cat: 'Souvenirs', amount: 22, note: 'Hoodie', where: 'Gatlinburg Outfitters' }],
};
KIDMONEY.emma.find((x) => x.note === 'Keychain').photo = receiptPic('MOUNTAIN GIFTS', [['Keychain', '8.00']], '8.00');
// Eight tiles, four across (Jen, Dec 15; decision 144).
const KID_CATS = [['Food', 'fork', 't-orange'], ['Fun', 'smile', 't-green'], ['Gifts', 'gift', 't-gold'], ['Souvenirs', 'bag', 't-blue'], ['Travel', 'car', 't-blue'], ['Offering', 'wheat', 't-gold'], ['Donate', 'heart', 't-gold'], ['Other', 'dots', 't-blue']];
const kidCat = (c) => KID_CATS.find((k) => k[0] === c) || KID_CATS[KID_CATS.length - 1];
// Money in reads by where it came from: a parent ("From Mom"), a gift ("Gift from Grandma") or their own ("Saved up").
const inName = (m) => (m.src === 'own' ? 'Saved up' : m.src === 'gift' ? `Gift from ${esc(m.from)}` : `From ${esc(m.from)}`);
const kidLeft = (k) => KIDMONEY[k].reduce((t, m) => t + (m.kind === 'in' ? m.amount : -m.amount), 0);
const kidIn = (k) => KIDMONEY[k].filter((m) => m.kind === 'in').reduce((t, m) => t + m.amount, 0);
const STAY = {
  name: 'Mountain View Lodge, 3 cabins', place: 'lodge', setBy: 'jen', checkIn: TRIP[0], checkOut: TRIP[TRIP.length - 1], confirm: 'MV-48213', total: 3240,
  split: { how: 'amounts', kidShare: 0.5, amts: { carsons: 1080, millers: 1080, ruth: 540, tyler: 540 } },
  payments: [{ id: 'y1', what: 'Deposit', due: '2027-03-01', amount: 600, paidBy: 'carsons', paidOn: '2027-02-20' }, { id: 'y2', what: 'Second payment', due: '2027-08-15', amount: 1320, paidBy: 'millers', paidOn: '2027-08-10' }, { id: 'y3', what: 'Balance', due: '2027-10-01', amount: 1320, paidBy: '', paidOn: '' }],
};
const OWN_STAYS = { harts: { name: 'Gatlinburg Inn, 1 room', place: 'inn', confirm: 'GI-7790' }, carsons: { name: 'Mountain View Lodge, cabin 4', place: 'lodge', confirm: 'MV-48213' }, millers: { name: 'Gatlinburg Inn, 2 rooms', place: 'inn', confirm: 'GI-7731' }, ruth: { name: 'Mountain View Lodge, cabin 4', place: 'lodge', confirm: 'MV-48213' }, tyler: { name: 'Gatlinburg Inn', place: 'inn', confirm: 'GI-7740' } };
const COSTS = [
  { id: 'c1', what: 'Water park tickets', date: addDays(FEAST.start, 2), amount: 480, paidBy: 'carsons', how: 'people', kidShare: 0.5, back: { millers: false, ruth: true, tyler: false } },
  { id: 'c2', what: 'Dinner together', date: FEAST.start, amount: 312, paidBy: 'millers', how: 'people', kidShare: 0.5, back: { carsons: false, ruth: false, tyler: true } },
  // From a friend family outside the group (decision 157): only the families in it see it.
  { id: 'c3', what: 'Mini golf', date: addDays(FEAST.start, 1), amount: 88, paidBy: 'The Parkers', how: 'people', kidShare: 0.5, friend: true, fams: ['The Parkers', 'carsons'], heads: { 'The Parkers': { adults: 2, kids: 2 } }, back: { carsons: false } },
];
// The group's stay payments (Jen, Dec 22; decision 167): each paid one is a shared cost split by the stay's shares,
// so Paid back, I'll cover it and the totals work on it. c.stay is the payment's id.
const stayBooked = () => Math.max(STAY.total, STAY.payments.reduce((t, p) => t + Math.round(p.amount * 100), 0) / 100);
const staySplit = (sp, total) => costSplit(total, cur().fams, sp.how, sp.kidShare, sp.amts, STAY.checkIn);
const stayCost = (id) => COSTS.find((c) => c.stay === id);
// Paid back or covered already: that payment keeps the split it had.
const stayLocked = (c) => Object.values(c.back).some(Boolean) || Object.values(c.cover || {}).some((x) => x.length);
const staySync = () => { const sh = staySplit(STAY.split, stayBooked());
  STAY.payments.filter((p) => p.paidOn).forEach((p) => { let c = stayCost(p.id); const others = cur().fams.filter((f) => f !== p.paidBy && sh[f] > 0);
    if (!c) { c = { id: 'c' + nextId++, stay: p.id, group: cur().id, back: {} }; COSTS.push(c); }
    if (c.paidBy !== p.paidBy) { c.back = {}; c.cover = {}; }
    Object.assign(c, { what: `${p.what} · Our stay`, date: p.paidOn, amount: p.amount, paidBy: p.paidBy });
    if (!stayLocked(c)) Object.assign(c, { byShares: sh, how: STAY.split.how, kidShare: STAY.split.kidShare, back: Object.fromEntries(others.map((f) => [f, false])) }); });
  for (let i = COSTS.length - 1; i >= 0; i--) if (COSTS[i].stay && !STAY.payments.some((p) => p.id === COSTS[i].stay && p.paidOn)) COSTS.splice(i, 1); };
const staySnap = () => { const st = structuredClone(STAY), cs = COSTS.map((c) => [c, structuredClone(c)]); return () => { Object.keys(STAY).forEach((k) => delete STAY[k]); Object.assign(STAY, st); COSTS.splice(0, COSTS.length, ...cs.map(([c, v]) => { Object.keys(c).forEach((k) => delete c[k]); return Object.assign(c, v); })); }; };
// What a family still owes on a cost, as this family may see it: a share partly covered shows whole to other families.
const costSeen = (c, f) => (allCovered(c, f) || c.back[f] !== false ? 0 : c.paidBy === myFam() || f === myFam() ? costOwes(c, f) : costShares(c)[f] || 0);
// Split evenly to the cent; leftover pennies go to the first family (as Lifehack's splitEven).
const costEven = (amount, keys) => { const t = Math.round(amount * 100), n = keys.length; if (!n || !(t > 0)) return Object.fromEntries(keys.map((k) => [k, 0])); const e = Math.floor(t / n), x = t - e * n; return Object.fromEntries(keys.map((k, i) => [k, (e + (i === 0 ? x : 0)) / 100])); };
const costNum = (v) => Number(String(v ?? '').replace(/[$,\s]/g, '')) || 0;
// Each family's share of a cost: by people (kids Full, Half or Free), even, or typed amounts (Jen, Dec 19; decision 153).
// heads: people counts for friend families outside the group, whose kids the app can't see (decision 157).
const costSplit = (amount, fams, how, kidShare, amts, day, heads = {}) => how === 'even' ? costEven(amount, fams) : how === 'amounts' ? Object.fromEntries(fams.map((f) => [f, costNum((amts || {})[f])])) : splitByPeople(amount, fams.map((f) => ({ key: f, ...(heads[f] ? { adults: Number(heads[f].adults) || 0, kids: Number(heads[f].kids) || 0 } : famHeads(f, day)) })), kidShare);
const costShares = (c) => (c.fams ? costSplit(c.amount, c.fams, c.how, c.kidShare, c.amts, c.date, c.heads) : c.byShares ? splitByPeople(c.amount, GROUP.fams.map((f) => ({ key: f, adults: c.byShares[f] || 0 }))) : splitByPeople(c.amount, GROUP.fams.map((f) => ({ key: f, ...famHeads(f, c.date) })), c.kidShare));

// I'll cover it (Jen, Dec 22; decision 155), Lifehack's rule: the family that paid covers another family's whole share,
// or only the people picked. c.cover: { family: [person ids] }. What isn't covered is still owed.
const costParts = (c, f) => { const ms = famMembers(f); if (!ms.length) return [{ id: f, name: famName(f), amount: costShares(c)[f] || 0 }]; // a friend family is covered whole
  const kid = (m) => countOf([m], c.date).kids > 0; const by = c.how === 'people'; const each = splitByPeople(costShares(c)[f] || 0, ms.map((m) => ({ key: m.id, adults: kid(m) ? 0 : 1, kids: kid(m) ? 1 : 0 })), by ? c.kidShare : 1); return ms.map((m) => ({ id: m.id, name: m.name, amount: each[m.id] || 0 })); };
// A cost with a friend family is seen only by the families in it; the rest belong to their group.
const costMine = (c) => (c.friend ? c.paidBy === myFam() || c.fams.includes(myFam()) : (c.group || 'cm') === cur().id);
const coveredBy = (c, f) => (c.cover || {})[f] || [];
const costOwes = (c, f) => (c.back[f] === false ? Math.round(costParts(c, f).filter((m) => !coveredBy(c, f).includes(m.id)).reduce((t, m) => t + m.amount * 100, 0)) / 100 : 0);
const allCovered = (c, f) => c.back[f] === false && coveredBy(c, f).length > 0 && !costOwes(c, f);
const andNames = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0] || '');
const coverNames = (c, f) => andNames(coveredBy(c, f).map((id) => PEOPLE[id].name));

// Paid for you (Jen, Dec 22; decision 156), Lifehack's rule: what another family paid for yours, a gift unless you'll pay
// them back. Seen by your family's adults only; the other family isn't told.
const PAID_FOR = [{ id: 'g1', fam: 'carsons', who: 'The Parkers', what: 'Ice cream after services', amount: 22, date: FEAST.start, repay: false, paid: '' }];
const paidForOf = (f) => PAID_FOR.filter((g) => g.fam === f).sort((a, b) => b.date.localeCompare(a.date));
const giftOwes = (g) => (g.repay && !g.paid ? g.amount : 0);

// ---------- friends, directory, board ----------
const FRIENDS = { carsons: ['The Lees', 'The Ortizes', 'The Parkers'], millers: ['The Lees'], ruth: [], tyler: [] };
const FRIEND_ASKS = { carsons: ['The Hales'], millers: [], ruth: [], tyler: [] };
const GOING_HERE = { 'The Lees': SITE.short, 'The Ortizes': SITE.short, 'The Parkers': SITE.short, 'The Hales': 'Panama City Beach, FL' };
const DIRECTORY = [
  { fam: 'The Lees', adults: 'Brian and Kate Lee', kids: 'Ava, Ben, Cole', from: 'Atlanta congregation', site: SITE.short, phone: '(404) 555-0181', email: '', link: '' },
  { fam: 'The Ortizes', adults: 'Luis and Maria Ortiz', kids: '', from: 'Birmingham congregation', site: SITE.short, phone: '', email: 'ortizfamily@example.com', link: '' },
  { fam: 'The Hales', adults: 'Greg Hale', kids: '', from: 'Knoxville congregation', site: 'Panama City Beach, FL', phone: '(865) 555-0102', email: '', link: 'Hale Woodworks' },
  { fam: 'The Kims', adults: 'Daniel and Grace Kim', kids: 'Joy', from: 'Nashville congregation', site: SITE.short, phone: '', email: '', link: '' },
  { fam: 'The Parkers', adults: 'Sam and Leah Parker', kids: 'Eli, June', from: 'Chattanooga congregation', site: SITE.short, phone: '(423) 555-0144', email: 'parkers@example.com', link: '' },
];
const MY_LISTING = { carsons: { on: false, names: true, from: true, site: true, phone: false, email: false, link: false, photo: false, kids: false }, millers: { on: true, names: true, from: true, site: true, phone: true, email: false, link: false, photo: false, kids: false } };
// Messages (decisions 51, 87): one list in Social for every chat. Adults only; only the people in a chat can read it.
// Chat ids: g:<group>, f:<family>, x:<family>:<other family's name>, p:<plan>, o:<open activity>.
let msgT = 100;
const CHATS = {
  'g:cm': [{ by: 'amy', words: 'We get in around 3. Meet in the lodge lobby?', when: 'Yesterday', t: 3 }, { by: 'jen', words: 'Yes, lobby at 5.', when: 'Yesterday', t: 4 }, { by: 'dan', words: 'Cookout at the cabins is Thursday at 5:30.', when: '8:05 AM', t: 20 }],
  'g:hart': [{ by: 'karen', words: 'Family lunch Thursday at the pavilion.', when: 'Yesterday', t: 5 }],
  'f:carsons': [{ by: 'mike', words: 'I have the water park tickets.', when: '8:40 AM', t: 21 }],
  'f:millers': [{ by: 'dan', words: 'Pop needs a ride at 9.', when: '8:15 AM', t: 19 }],
  'x:carsons:The Lees': [{ name: 'Kate Lee', fam: 'The Lees', words: 'Want to sit together at services?', when: '7:55 AM', t: 18 }],
  'x:carsons:The Parkers': [{ name: 'Leah Parker', fam: 'The Parkers', words: 'Picnic is at the big pavilion.', when: 'Yesterday', t: 6 }, { by: 'jen', words: 'We will be there.', when: 'Yesterday', t: 7 }],
  'x:millers:The Lees': [],
  'p:p3': [{ by: 'jen', words: 'Table for 12 under Carson.', when: 'Sat', t: 1 }, { by: 'amy', words: 'Running a few minutes behind.', when: 'Sat', t: 2 }],
  'p:p7': [{ name: 'Brian Lee', fam: 'The Lees', words: 'We are bringing Grandma too.', when: '9:02 AM', t: 22 }],
  'o:o2': [{ name: 'Kate Lee', fam: 'The Lees', words: 'Can we bring a two-player game?', when: 'Yesterday', t: 8 }, { name: 'Rob Nash', fam: 'The Nashes', words: 'Selling cabin nights cheap, cash only.', when: 'Yesterday', t: 9 }],
};
// Reports (decision 88): the reporter's phone sends that one message, with who sent it, to Jen and the site coordinator.
// Hide hides it for everyone in the chat (or takes a post or activity down), and it stays hidden.
const REPORTS = [
  { id: 'r1', kind: 'post', label: 'Board post: “Selling cabin nights”', sub: 'Reported by 2 people', head: 'Board post', title: 'Selling cabin nights', lines: ['Rooms and housing · 3 hr ago', 'Rob Nash · The Nashes'], words: 'Two cabin nights, Oct 18 and 19, $90 a night, cash only. Text me at (865) 555-0199.', by: 'Reported by Kate Lee (The Lees) and Luis Ortiz (The Ortizes)', why: 'Spam or selling' },
  { id: 'r2', kind: 'open', label: 'Open activity: “Poker night”', sub: 'Reported by 1 person', head: 'Open activity', title: 'Poker night', lines: ['Wed, Oct 20 · 8:00 PM', 'Cabin 12, Ridge Road', 'Host: The Nashes · For: Adults'], words: 'Bring cash for the buy-in. $20 per adult.', by: 'Reported by Leah Parker (The Parkers)', why: 'Not appropriate for the Feast: gambling' },
  { id: 'r3', kind: 'msg', chat: 'o:o2', i: 1, label: 'Message: “Selling cabin nights cheap, cash only.”', sub: 'Rob Nash (The Nashes) · Board game night chat · Reported by 1 person', head: 'Message', lines: ['Rob Nash (The Nashes) · Yesterday', 'Board game night chat'], words: 'Selling cabin nights cheap, cash only.', by: 'Reported by Jen Carson (The Carsons)', why: 'Spam or selling' },
];
const UNREAD = new Set(['jen|p:p7', 'jen|x:carsons:The Lees', 'jen|g:cm', 'amy|g:cm', 'pop|f:millers']);
const TOPICS = [['rides', 'Rides and carpools', 'car'], ['kids', 'Kids and teens', 'smile'], ['lost', 'Lost and found', 'search'], ['food', 'Food and places', 'fork'], ['rooms', 'Rooms and housing', 'bed'], ['general', 'General', 'chat']];
// Site board posts not yet seen on this phone (Jen, Dec 5; decision 117): opening the board marks them seen.
const NEW_POSTS = new Set(['jen|b1', 'jen|b2', 'amy|b2']);
const newPostCount = () => POSTS.filter((p) => NEW_POSTS.has(`${S.me}|${p.id}`)).length;
const POSTS = [
  { id: 'b1', topic: 'rides', title: 'Ride from Knoxville airport, Fri Oct 15', by: 'Greg Hale', fam: 'The Hales', when: '2 hr ago', words: 'Landing at 2:10 PM. Happy to share gas.', replies: [{ by: 'Kate Lee', fam: 'The Lees', words: 'We land at 1:45. Room for one more in our rental.' }] },
  { id: 'b2', topic: 'lost', title: 'Found: blue water bottle, room B', by: 'Leah Parker', fam: 'The Parkers', when: '5 hr ago', words: 'Left at the front desk of the hall.', replies: [] },
  { id: 'b3', topic: 'food', title: 'Riverside Café swaps bacon for turkey', by: 'Luis Ortiz', fam: 'The Ortizes', when: 'Yesterday', words: 'Ask for it with any breakfast plate.', replies: [{ by: 'Jen Carson', fam: 'The Carsons', words: 'Confirmed this morning.', mine: 'jen' }] },
  { id: 'b4', topic: 'rooms', title: 'Extra cabin night Oct 24', by: 'Dan Miller', fam: 'The Millers', when: 'Yesterday', words: 'Our cabin is booked through the 24th if anyone needs a place to stay the last night.', replies: [] },
  { id: 'b5', topic: 'kids', title: 'Teen volleyball, Wed after services', by: 'Brian Lee', fam: 'The Lees', when: '2 days ago', words: 'Sand court by the river. Bring water.', replies: [] },
];

// Who you can send a code or link to (Jen, Dec 4): people in your family and group who added a phone or
// email to their profile, and directory families who turned theirs on. Kids never appear.
const contacts = () => [
  ...Object.entries(PEOPLE).filter(([id, p]) => id !== S.me && !isMinor(p) && (p.phone || p.email) && (p.fam === myFam() || myGroups().some((g) => g.fams.includes(p.fam)))).map(([id, p]) => ({ key: id, name: p.name, from: famName(p.fam), phone: p.phone || '', email: p.email || '', where: p.fam === myFam() ? 'family' : 'group' })),
  ...DIRECTORY.filter((d) => d.phone || d.email).map((d, i) => ({ key: 'd' + i, name: d.adults, from: d.fam, phone: d.phone, email: d.email, where: 'directory' })),
];

// ---------- help behind the ⓘ (business style; CLAUDE.md section 4) ----------
const INFO = {
  sharedWallet: ['Shared wallet', 'Everyone in a shared wallet sees every entry, can add, change or delete entries, and can change the budget and categories. Kids and other families cannot see it. It is encrypted on your phones; the server cannot read it.'],
  stayKept: ['Split not changed', 'A family has already paid back or been covered for this payment, so it keeps the split it had. The new split applies to the other payments.'],
  walletType: ['Wallet type', 'My own wallet is private to you. A shared wallet is one budget for the adults in it. Each adult chooses for themselves.'],
  lifeWallet: ['From Lifehack', 'Your money is entered in Lifehack and shown here. Your bank accounts and other balances stay in Lifehack. Nobody else can see this wallet, including your family and the server.'],
  linked: ['Linked apps', 'In Lifehack, open Feast and tap Link Feast Planner. When both apps show the same 6 digits, tap They match. Unlink brings back your Feast Planner wallet with everything in it.'],
  budget: ['Feast budget', 'A percentage changes with your Feast budget; a dollar amount stays the same. Uncategorized is the budget not assigned to a category. Spending in a category without a budget counts there.'],
  wallet: ['Private wallet', 'Your wallet is encrypted on your phones. Nobody else can see it, including your family and the server.'],
  kidPhone: ['Setting up a kid\'s phone', "On the kid's phone, open feast.immotus.app and tap I'm a kid. Type the code it shows here. When both phones show the same 6 digits, tap Yes."],
  born: ['Birth date', 'Optional. With a birth date, kid or adult for costs works itself out, and a kid becomes an adult at 18. Without one, a parent picks.'],
  kidwallet: ['Kid wallets', "A kid's Feast money is visible to that kid and the family's full-access adults only."],
  going: ['Counts only', "Other families see the number going, by adults and kids' age bands. Names stay within your family."],
  join: ['Joining', 'Joining shows your family name and head count to the host. Other families see the count only.'],
  host: ['Hosting', 'Families who join show here with their head count. Other families see the count only.'],
  vis: ['Who sees a plan', 'Just me: you only. My family: your family. Our group: every family in your group. Invited: friends outside your group you invite.'],
  housing: ['Housing setting', 'We stay together: one shared stay for the group, with each payment and due date visible to every family. Each family books its own: each family keeps its own stay.'],
  recovery: ['Recovery sheet', 'If every phone is lost, the sheet restores your wallet and journal. Without it, your family or group can let you back in, but your wallet and journal cannot be recovered.'],
  letin: ['Letting someone back in', 'The six digits confirm the two phones are connected to each other. Seeing the person, or hearing them on a call, confirms who it is.'],
  chat: ['Messages', 'Only the people in this chat can read it. Feast Planner and the server cannot. Kids and teens only where a parent allows it.'],
  board: ['Board', `Visible to all Feast Planner users at ${SITE.short}. House rules: be courteous, no selling, no private details about others. Posts can be reported and hidden.`],
  rating: ['Ratings', 'Ratings are opinions from Feast attendees, not kitchen inspections. Ratings from app families and the public page are combined.'],
  famCode: ['Family code', 'Adults and kids with their own phone join with this code or link. People without an account are added by name.'],
  grpCode: ['Group code', 'Each family joins with this code or link. Anyone in the group with full access can invite.'],
  group: ['Groups', 'A group is the families who plan the Feast together. A family traveling alone needs no group.'],
  leaveGroup: ['Leaving a group', 'Shared costs and stay payments stay with both sides until each is marked Paid back. Group plans stay with the group. Your family plans, wallets and stay go with you. The group\'s key changes, so you no longer see the group.'],
  growUp: ['Growing up', 'Their phone offers Start your own family. Their wallet, journal and Just-me plans go with them, and their Feast money becomes their wallet. They stay in your groups. Family plans stay with your family, and the family key changes.'],
  groups: ['Groups', 'A group is the families at the same Feast site in a given year. Your family can be in more than one group at its site. Each group sees only its own plans, stay and costs. Organizers are set in each group.'],
  access: ['Access levels', "Full access: plans, family codes, people, kids' phones and Feast money. Limited access: plans and their own wallet. Organizer: the group's settings and codes."],
  stayChange: ['Changing the stay', 'Pick what happened to each payment already made. Refunded drops it. Moves to the new stay counts it as paid toward the new place. Not refunded keeps it as a shared cost, split like the stay. Payments not yet made are dropped. Everyone in the group is told.'],
  contact: ['Contact details', 'Your phone and email are visible to your family and the families in your group, and are used only to send codes and links. The sign-in email is separate and never shown. The directory listing has its own switches.'],
  sendto: ['Send to', 'Lists people in your family and group who added a phone or email, and directory families who listed theirs. Nothing is sent from Feast Planner: your messages or email app opens with the code or link filled in.'],
  directory: ['Directory', 'Only what you turn on is listed, and only signed-in adults can see it. Listing is not consent to receive email from the app.'],
  teen: ['Kid or teen', 'A teen gets the regular app with My money, messages and open activities. A kid gets the simpler version. Parents still see their Feast money either way, and invitations to other families still need a parent’s OK. Turns adult at 18.'],
  churchSetup: ['Church activities', "Ticked ahead by your family's ages. Saving marks the people each activity is for as going and puts it on your calendar. Anyone else can add themselves on the activity's page."],
  report: ['Report', 'An app admin sees the report, the reason and your name. They can hide it for everyone.'],
  full: ['Full', 'The host set a limit. If a family drops out, Join comes back.'],
  notice: ['Change of plans', 'A new time or place on a shared plan tells everyone on it, with this note: a notice on the plan, a line on the calendar, and an alert. Other changes are saved without telling anyone.'],
  unfriend: ['Remove friend', 'They come off future invitations and Friends going. Anything they already joined stays. Either family can add the other again.'],
  canEdit: ['Calendar access', 'Off: the kid sees the plans and sends requests. On: the kid adds and changes family plans. Either way the kid keeps their own plans.'],
  rate: ['About this page', 'No account, name, email or location is kept. Ratings show once three or more are in.'],
  admin: ['App admin', 'Nothing is published to the catalog without your OK or an app site coordinator’s. Typed notes from the public page wait here.'],
  coord: ['App site coordinator', 'An app site coordinator keeps one Feast site up to date: services and speakers, church activities, hotels and places. They also OK typed notes, hide reported posts and print QR cards for that site. They need a Feast Planner account; the code links it to the site.'],
};

// ---------- state ----------
const S = {
  when: 'during', me: 'jen', page: 'app', tab: 'home', stack: [], day: '', sheet: null, pop: null, toast: null,
  alerts: { status: true, msgs: true }, muted: new Set(), drafts: {}, agreed: new Set(),
  folds: new Set(), flipped: new Set(), slides: {}, exploreQ: '', exSub: '', exSort: 'near', exMore: {}, svcDay: '', saved: new Set(['cafe', 'golf']), boardTopic: '', signup: 'email', suHist: [], suAlone: false, rate: { tab: 'eat', step: 'list', place: '', stars: 0, tips: new Set(), kids: '', again: '' }, admin: 'queue', kmTab: 'all', churchSet: new Set(), hideFriends: new Set(), reported: new Set(), links: {}, adminPaste: '',
};
const me = () => PEOPLE[S.me];
const myFam = () => me().fam;
const isKid = () => me().access === 'kid';
// Kid, Teen or Adult (decision 90). A teen gets the regular app with My money; kids and teens both have a parent's switches.
const isMinor = (p) => p.access === 'kid' || p.access === 'teen';
const minor = () => isMinor(me());
const isTeen = () => me().access === 'teen';
const canMessage = () => !minor() || !!me().canMsg;
const isFull = () => me().access === 'full';
// Jen is the admin; a site coordinator sees the admin page for their sites only (decision 68).
const isAdmin = () => S.me === 'jen' || !!me().coordOf;
const cur = () => G(S.grp);
staySync(); stayCost('y2').back.tyler = true;
const isOrg = () => cur().organizers.includes(S.me);
const today = () => (S.when === 'before' ? '2026-12-04' : addDays(FEAST.start, 2));
// The prototype's clock: today (During the Feast) starts at 11:15 AM and runs with the real minutes, so the Now bar moves.
const NOW_START = 11 * 60 + 15, NOW_AT = Date.now();
const nowMin = () => Math.min(23 * 60 + 59, NOW_START + Math.floor((Date.now() - NOW_AT) / 60000));
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const nowHour = Math.floor(NOW_START / 60);
const dayDefault = () => (S.when === 'before' ? FEAST.start : today());
const myName = () => me().name;
const famName = (f) => FAMS[f]?.name || f;

const canSee = (p) => (p.vis === 'group' && myGroups().some((g) => g.id === (p.group || 'cm'))) || (p.vis === 'family' && p.fam === myFam()) || (p.vis === 'me' && p.by === S.me) || (p.vis === 'invited' && p.fam === myFam());
const plansOn = (d) => [
  ...SERVICES.filter((s) => s.date === d).map((s) => ({ ...s, slot: 'Services', svc: true })),
  ...CHURCH.filter((a) => a.date === d && [...GOING[a.id]].some((m) => PEOPLE[m].fam === myFam())).map((a) => ({ id: a.id, date: d, time: a.time, until: a.until, during: a.during, title: a.title, slot: 'Church activity', church: true })),
  ...OPEN.filter((o) => o.date === d && [...GOING[o.id]].some((m) => PEOPLE[m].fam === myFam())).map((o) => ({ id: o.id, date: d, time: o.time, title: o.title, slot: 'Other', open: true })),
  ...PLANS.filter((p) => p.date === d && canSee(p)),
].sort((a, b) => a.time.localeCompare(b.time));

// Who's going on a plan (Jen, Dec 4): everyone in the family unless someone changed it,
// so "Mike takes Emma to mini golf" shows on everyone's calendar with their names.
const whoOf = (p, fam) => {
  if (p.vis === 'me') return fam === famOfPlanBy(p) ? [p.by] : [];
  if (p.vis === 'family' || p.vis === 'invited') { if (fam !== p.fam) return []; }
  return p.who && p.who[fam] ? p.who[fam] : famMembers(fam).map((m) => m.id);
};
const famOfPlanBy = (p) => PEOPLE[p.by].fam;
const isEveryone = (p, fam) => whoOf(p, fam).length === famMembers(fam).length;
const names = (ids) => ids.map((i) => PEOPLE[i].name).join(', ');
const statusText = (st) => !st ? '' : st.kind === 'late' ? `Running ${st.mins} min late (${PEOPLE[st.by]?.name || st.by})` : st.kind === 'cancel' ? (st.hidden ? 'Hidden by app admin' : `Cancelled by ${PEOPLE[st.by]?.name || st.by}`) : `Change of plans: ${st.text}${PEOPLE[st.by] ? ` (${PEOPLE[st.by].name})` : ''}`;
const visText = (p) => (p.invitedFrom ? `Invited · ${p.invitedFrom}` : p.vis === 'me' ? 'Just me' : p.vis === 'family' ? (p.fam === myFam() ? 'My family' : famName(p.fam)) : p.vis === 'group' ? (myGroups().length > 1 ? G(p.group).name : 'Our group') : `Invited · ${p.invited.length + 1} families`);
const slotIcon = (p) => (p.svc ? ['service', 't-blue'] : p.church ? ['hall', 't-blue'] : p.open ? ['ticket', 't-gold'] : p.slot === 'Breakfast' || p.slot === 'Lunch' || p.slot === 'Dinner' ? ['fork', 't-orange'] : p.place && placeById(p.place)?.kind === 'do' ? ['mountain', 't-green'] : p.title.startsWith('Drive') ? ['car', 't-green'] : ['calendar', 't-gold']);
const speakerLine = (s) => (S.when === 'before' ? 'Speaker not posted' : `Speaker: ${s.speaker}`);
const planSub = (p) => {
  if (p.svc) return speakerLine(p);
  if (p.church) return `Church activity · ${countOf([...GOING[p.id]].filter((m) => PEOPLE[m].fam === myFam()).map((m) => PEOPLE[m]), p.date).adults + countOf([...GOING[p.id]].filter((m) => PEOPLE[m].fam === myFam()).map((m) => PEOPLE[m]), p.date).kids} of us going`;
  if (p.open) return ['Open activity', statusText(OPEN.find((o) => o.id === p.id)?.status)].filter(Boolean).join(' · ');
  const at = p.place ? placeById(p.place).name : p.words || '';
  if (p.vis === 'invited') return `Invited · ${p.invited.length + 1} families${p.invited.some((i) => i.ans === 'Maybe') ? ` · Maybe ${p.invited.filter((i) => i.ans === 'Maybe').length}` : ''}`;
  const who = p.vis === 'me' ? '' : !whoOf(p, myFam()).length ? 'Not us' : isEveryone(p, myFam()) ? '' : names(whoOf(p, myFam()));
  return [statusText(p.status), at, who, visText(p)].filter(Boolean).join(' · ');
};

// ---------- small builders ----------
const bar = (title, icon, { back = false, actions = '' } = {}) => `<header class="bar">${back ? `<button class="back" data-back aria-label="Back">${ic('back')}</button>` : ''}<h1>${icon && !back ? ic(icon) : ''}<span>${esc(title)}</span></h1>${actions}</header>`;
const act = (name, icon, label, dot = 0, data = '') => `<button class="act" data-act="${name}" ${data} aria-label="${esc(label)}">${ic(icon)}${dot ? `<span class="dot">${dot}</span>` : ''}</button>`;
const go = (route, icon, label, id = '', dot = 0) => `<button class="act" data-go="${route}" data-id="${id}" aria-label="${esc(label)}">${ic(icon)}${dot ? `<span class="dot">${dot}</span>` : ''}</button>`;
const info = (key) => `<button class="info" data-info="${key}" aria-label="More information">${ic('info')}</button>`;
const row = ({ icon, tint = 't-blue', name, sub = '', end = '', attrs = '', chev = false, avatar = '', time = '' }) => `<button class="row" ${attrs}>${time ? `<span class="time">${time}</span>` : ''}${avatar ? `<span class="avatar">${esc(avatar)}</span>` : icon ? `<span class="sq ${tint}">${ic(icon)}</span>` : ''}<span class="txt"><span class="name">${name}</span>${sub ? `<span class="sub">${sub}</span>` : ''}</span>${end ? `<span class="end">${end}</span>` : ''}${chev ? ic('chevR', 'chev') : ''}</button>`;
const fold = (key, title, count, body) => { const on = S.folds.has(key); return `<button class="fold ${on ? 'on' : ''}" data-act="fold" data-k="${key}" aria-expanded="${on}"><span>${title}</span><span class="end">${count}${ic('chevR', 'chev')}</span></button>${on ? body : ''}`; };
const sec = (title, more = '', moreAttrs = '') => `<div class="sec"><h2>${title}</h2>${more ? `<button class="more" ${moreAttrs}>${more} ›</button>` : ''}</div>`;
const sw = (on, label, sub, attrs) => `<button class="switch ${on ? 'on' : ''}" ${attrs}><span class="txt"><span class="name">${label}</span>${sub ? `<br><span class="sub">${sub}</span>` : ''}</span><span class="knob"></span></button>`;
// one = pick one (decision 105): a round marker with a dot, not a square tick box.
const tick = (on, label, sub, attrs, one = false) => `<button class="row ${on ? 'on' : ''}" ${attrs} ${one ? `role="radio" aria-checked="${on}"` : ''}><span class="tick ${one ? 'one' : ''}">${one ? '' : ic('check')}</span><span class="txt"><span class="name">${label}</span>${sub ? `<span class="sub">${sub}</span>` : ''}</span></button>`;
const initials = (n) => n.replace(/^The /, '').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
const starsRow = (p) => `${p.stars.toFixed(1)}★`;
const placeLine = (p) => `${p.cat} · ${p.mi} mi · ${starsRow(p)}`;
const qrSvg = () => { let r = ''; for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) { const f = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13); const on = f ? (x % 6 === 0 || y % 6 === 0 || (x % 6 > 1 && x % 6 < 5 && y % 6 > 1 && y % 6 < 5) || x === 20 || y === 20) : ((x * 7 + y * 13 + x * y) % 5 < 2); if (on) r += `<rect x="${x}" y="${y}" width="1" height="1"/>`; } return `<svg class="qr" viewBox="0 0 21 21" fill="#17213A">${r}</svg>`; };
const ageText = (p, d = today()) => { const a = ageOn(p.born || '', d); return a == null ? '' : String(a); };
const accessText = (p) => (isMinor(p) ? `${p.access === 'teen' ? 'Teen' : 'Kid'}${ageText(p) ? ` · ${ageText(p)}` : ''}` : p.access === 'full' ? 'Full access' : 'Limited access');

// ---------- the app's screens ----------
const SCREENS = {};

// Church activities tick list (decisions 106, 129, 130): a gold card on Home for the family's full-access adults,
// once the site's activities are posted, until the family saves the list or dismisses it.
const churchCard = () => (minor() || me().access !== 'full' || S.churchSet.has(myFam()) || !CHURCH.length ? '' : `<div class="card gold-card" style="flex-direction:row;align-items:center;gap:.6rem;padding:.6rem .7rem"><div style="flex:1;min-width:0"><b style="white-space:nowrap">Church activities</b><div class="sub">${CHURCH.length} posted</div></div><button class="btn main" style="width:auto;flex:none;min-height:2.6rem;padding:.2rem .9rem;font-size:var(--text)" data-act="churchSetup">Pick</button><button class="btn quiet" style="flex:none;width:2.6rem;min-height:2.6rem;padding:0" data-act="churchDismiss" aria-label="Dismiss">${ic('x')}</button></div>`);
SCREENS.home = () => {
  const st = feastStatus(today(), FEAST);
  const fam = famMembers(myFam());
  const d = S.when === 'before' ? FEAST.start : today();
  const list = plansOn(d);
  const notif = notifications().length;
  const friendsHere = FRIENDS[myFam()].filter((f) => GOING_HERE[f] === SITE.short);
  return bar('Feast Planner', 'wheat', { actions: go('notifs', 'bell', 'Notifications', '', notif) + go('settings', 'user', 'Settings') }) + `<main class="screen">
  <div class="hello">${greeting(nowHour)}, ${esc(myName())} ${ic('leaf')}</div>
  <div class="banner">
    <div class="pic"><svg viewBox="0 0 400 100" preserveAspectRatio="none"><path d="M0 70 L60 30 L110 60 L170 15 L240 55 L300 25 L360 50 L400 35 L400 100 L0 100Z" fill="#2B4C7E" opacity=".85"/><path d="M0 85 L80 55 L150 80 L220 50 L300 78 L400 60 L400 100 L0 100Z" fill="#1B3A6B"/></svg>
      <h2>Feast of Tabernacles</h2><p>${esc(SITE.name)} | ${rangeText(FEAST.start, FEAST.end)}</p></div>
    <div class="stats">
      <button class="stat" data-tab="cal">${ic('calendar')}<b>${st.big}</b><small>${st.small}</small></button>
      <button class="stat" data-go="${myGroups().length > 1 ? 'groups' : 'group'}">${ic('users')}<b>${famName(myFam()).startsWith('The ') ? `Family of ${fam.length}` : 'Family of 1'}</b><small>${myGroups().length > 1 ? `${myGroups().length} groups` : `${GROUP.fams.length} families in group`}</small></button>
      <button class="stat" data-tab="cal">${ic('calendar')}<b>${PLANS.filter(canSee).length} plans</b><small>this Feast</small></button>
    </div>
  </div>
  ${churchCard()}
  ${sec(`${S.when === 'before' ? 'First day' : 'Today'} · ${dayShort(d)}`, 'View calendar', 'data-tab="cal"')}
  <div class="card flush">${(() => { const { earlier, rest } = S.when === 'during' ? splitNow(list) : { earlier: [], rest: list }; const max = (S.when === 'during' ? HOME_MAX : 4) - (churchCard() ? 1 : 0); return `${earlier.length ? fold('homeEarlier', 'Earlier today', earlier.length, earlier.map(planRow).join('')) : ''}${rest.slice(0, max).map(planRow).join('')}${rest.length > max ? row({ icon: 'calendar', tint: 't-gold', name: `${rest.length - max} more ${S.when === 'before' ? 'that day' : 'today'}`, attrs: 'data-tab="cal"', chev: true }) : ''}`; })() || '<div class="empty">No plans</div>'}</div>
  <div class="tiles compact">${[['activities', 'church', 'hall', 't-blue', 'Church activities', `${CHURCH.length} activities`], ['activities', 'open', 'ticket', 't-gold', 'Open activities', `${shownOpen().length} activities`], ['friends', '', 'users', 't-green', 'Friends here', friendsHere.length === 1 ? '1 family' : `${friendsHere.length} families`], ['board', '', 'chat', 't-orange', 'Site board', `${POSTS.length} posts`]].map(([r, id, i, t, n, sub]) => `<button class="tile" ${r === 'friends' || r === 'board' ? `data-act="toSocial" data-r="${r}"` : `data-go="${r}" data-id="${id}"`}><span class="sq ${t}">${ic(i)}</span><span>${n}<br><small>${sub}</small></span></button>`).join('')}</div>
</main>`;
};
const cancelled = (p) => (p.open ? OPEN.find((o) => o.id === p.id)?.status : p.status)?.kind === 'cancel';
// Times on a plan (Jen, Dec 5; decision 113): an optional end time, and a start time marked approximate.
const startText = (p) => `${p.approx ? 'Approx. ' : ''}${time12(p.time)}`;
const planTime = (p) => `${startText(p)}${p.until ? ` – ${time12(p.until)}` : ''}`;
const planRow = (p) => {
  const [i, t] = slotIcon(p);
  const attrs = `data-t="${p.time}" ${p.until ? `data-u="${p.until}"` : ''} ${p.svc ? `data-go="service" data-id="${p.id}"` : p.church ? `data-go="activity" data-id="${p.id}"` : p.open ? `data-go="open" data-id="${p.id}"` : `data-go="plan" data-id="${p.id}"`}`;
  return row({ icon: i, tint: t, name: cancelled(p) ? `<s>${esc(p.title)}</s>` : esc(p.title), sub: esc(planSub(p)), end: p.during ? '<small>During<br>service</small>' : `${time12(p.time)}${p.approx ? '<small>approx.</small>' : ''}`, attrs });
};
const churchTotal = (a) => addCounts([a.others, countOf([...GOING[a.id]].map((m) => PEOPLE[m]), a.date)]);
const openTotal = (o) => addCounts([...o.joined.map((j) => j.c), countOf([...GOING[o.id]].map((m) => PEOPLE[m]), o.date)]);
// Friend families going (decision 95): family names only, to the families they're friends with; never people or kids.
const FRIEND_GOING = { a1: ['The Lees', 'The Parkers'], a2: ['The Lees'], a5: ['The Ortizes'] };
const friendsGoing = (x) => (minor() && isKid() ? [] : (x.joined ? x.joined.map((j) => j.fam) : FRIEND_GOING[x.id] || []).filter((f) => FRIENDS[myFam()].includes(f)));
const friendsLine = (x) => { const f = friendsGoing(x); return f.length ? ` · ${f.length === 1 ? '1 friend family' : `${f.length} friend families`}` : ''; };
const friendsCard = (x) => { const f = friendsGoing(x); return f.length ? `<div class="card flush">${row({ icon: 'users', tint: 't-green', name: esc(f.join(', ')), sub: 'Friends going' })}</div>` : ''; };
// Who's going as sliding rows of people, one row per family (decision 94).
const whoCard = (m, state, act = '') => { const on = state === 'Going' || state === 'Went'; return `<${act ? 'button' : 'div'} class="slide-card person who ${on ? 'on' : ''}" ${act}><span class="avatar">${initials(m.name)}</span><b>${esc(m.name)}${m.id === S.me ? ' (you)' : ''}</b><span class="tag ${on ? 'green' : 'muted'}">${state}</span></${act ? 'button' : 'div'}>`; };
const famWhoRow = (key, f, cards, sub) => { if (f === myFam()) return `<div class="famwho"><div class="famwho-head"><b>${esc(famName(f))} (you)</b><small>${esc(sub)}</small></div>${slider(key, cards, 'people')}</div>`;
  const on = S.folds.has(key); return `<div class="famwho"><button class="fold famwho-head ${on ? 'on' : ''}" data-act="fold" data-k="${key}" aria-expanded="${on}"><b>${esc(famName(f))}</b><span class="end"><small>${esc(sub)}</small>${ic('chevR', 'chev')}</span></button>${on ? slider(key, cards, 'people') : ''}</div>`; };
const churchRow = (a) => { const c = churchTotal(a); return row({ icon: 'hall', tint: 't-blue', name: esc(a.title), sub: `${dayShort(a.date)} · ${a.during ? 'During services' : time12(a.time)} · ${c.adults + c.kids} going${friendsLine(a)}`, attrs: `data-go="activity" data-id="${a.id}"`, chev: true }); };
const hostName = (o) => (o.host === myFam() ? `${famName(o.host)} (you)` : FAMS[o.host] ? famName(o.host) : o.host);
// A limit (decision 131): at it, Full · 20 of 20, and Join becomes a grey Full button; no waiting list.
const spotsLeft = (o) => { if (!o.limit) return Infinity; const c = openTotal(o); return Math.max(0, o.limit - c.adults - c.kids); };
const openFull = (o) => o.limit && spotsLeft(o) === 0;
const fullText = (o) => `Full · ${o.limit} of ${o.limit}`;
// Open activities an app admin hid are off the lists; joined families see them as hidden on their calendar (decision 148).
const shownOpen = () => OPEN.filter((o) => !o.status?.hidden);
const openRow = (o) => { const c = openTotal(o); return row({ icon: 'ticket', tint: 't-gold', name: esc(o.title), sub: `${esc(hostName(o))} · ${dayShort(o.date)} · ${openFull(o) ? fullText(o) : `${c.adults + c.kids} going`}${friendsLine(o)}`, attrs: `data-go="open" data-id="${o.id}"`, chev: true }); };

SCREENS.cal = () => {
  const d = S.day || dayDefault();
  const i = TRIP.indexOf(d);
  const fam = famMembers(myFam());
  const pick = S.calWho;
  const shown = plansOn(d).filter((p) => !S.calGroup || (p.vis === 'group' && (p.group || 'cm') === S.calGroup)).filter((p) => !pick || p.svc || (p.church || p.open ? GOING[p.id].has(pick) : whoOf(p, myFam()).includes(pick)));
  return bar('Group calendar', 'calendar', { actions: myGroups().length > 1 ? go('groups', 'users', 'Groups') : go('group', 'users', 'Our group') }) + `<main class="screen">
  <div class="card" style="padding:.5rem .6rem">
    <div style="display:flex;align-items:center;justify-content:space-between">
      <button class="act" style="color:var(--navy)" data-act="day" data-d="${TRIP[Math.max(0, i - 1)]}" aria-label="Previous day" ${i <= 0 ? 'disabled' : ''}>${ic('chevL')}</button>
      <b style="font-size:var(--text-lg)">${dayLong(d)}</b>
      <button class="act" style="color:var(--navy)" data-act="day" data-d="${TRIP[Math.min(TRIP.length - 1, i + 1)]}" aria-label="Next day" ${i >= TRIP.length - 1 ? 'disabled' : ''}>${ic('chevR')}</button>
    </div>
    <div class="days">${TRIP.map((x) => `<button class="day ${x === d ? 'on' : ''} ${x < FEAST.start || x > FEAST.end ? 'travel' : ''}" data-act="day" data-d="${x}"><span>${dowShort(x)}</span><b>${monthDay(x)}</b></button>`).join('')}</div>
  </div>
  ${myGroups().length > 1 ? `<div class="chips"><button class="chip ${!S.calGroup ? 'on' : ''}" data-act="calGroup" data-g="">All</button>${myGroups().map((g) => `<button class="chip ${S.calGroup === g.id ? 'on' : ''}" data-act="calGroup" data-g="${g.id}">${esc(g.short)}</button>`).join('')}</div>` : ''}
  ${fam.length > 1 ? `<div class="chips"><button class="chip ${!pick ? 'on' : ''}" data-act="calWho" data-m="">Everyone</button>${fam.map((m) => `<button class="chip ${pick === m.id ? 'on' : ''}" data-act="calWho" data-m="${m.id}">${esc(m.name)}</button>`).join('')}</div>` : ''}
  <div class="card flush cal-list" data-day="${d}">${shown.map((p) => { const [ico, t] = slotIcon(p); const attrs = `data-t="${p.time}" ${p.until ? `data-u="${p.until}"` : ''} ${p.svc ? `data-go="service" data-id="${p.id}"` : p.church ? `data-go="activity" data-id="${p.id}"` : p.open ? `data-go="open" data-id="${p.id}"` : `data-go="plan" data-id="${p.id}"`}`; return row({ time: p.during ? '<small>During<br>service</small>' : `${time12(p.time).replace(' ', '<br>')}${p.approx ? '<small>approx.</small>' : ''}${p.until && !p.svc ? `<small>to ${time12(p.until)}</small>` : ''}`, icon: ico, tint: t, name: cancelled(p) ? `<s>${esc(p.title)}</s>` : esc(p.title), sub: esc(planSub(p)), attrs, chev: true }); }).join('') || '<div class="empty">No plans</div>'}</div>
  <button class="btn main" data-act="addPlan" data-from="cal">${ic('plus')} ${minor() && !me().canEdit ? 'Ask to add' : 'Add plan'}</button>
  <div class="btns noprint"><button class="btn quiet" data-go="printout" data-id="${d}">${ic('print')} Print day</button><button class="btn quiet" data-go="printout" data-id="trip">${ic('print')} Print trip</button></div>
  <button class="btn quiet" data-go="past">${ic('book')} Past Feasts</button>
</main>`;
};

// Printouts (Jen, Dec 5; decision 110): a keepsake, not an itinerary. Print trip starts with a cover;
// each day is one page: the three meals across the top (no times), then Services, Church activity and
// Activities under headings. Only what the family planned and didn't mark Didn't go; nothing cancelled.
const PR_MEALS = [['Breakfast', 'fork'], ['Lunch', 'fork'], ['Dinner', 'fork']];
const prWho = (p) => { const fam = famMembers(myFam()); if (p.svc) return ''; const ids = p.church || p.open ? [...GOING[p.id]].filter((m) => PEOPLE[m].fam === myFam()) : whoOf(p, myFam()); if (!ids.length) return ''; if (ids.length === fam.length && fam.length > 1) return 'The whole family'; const n = ids.map((m) => PEOPLE[m].name); return n.length > 1 ? `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}` : n[0]; };
const prWhere = (p) => { if (p.church) { const a = CHURCH.find((x) => x.id === p.id); return a ? a.where : ''; } if (p.open) { const o = OPEN.find((x) => x.id === p.id); return o ? (o.place ? placeById(o.place).name : o.words || '') : ''; } return p.place ? placeById(p.place).name : p.words || ''; };
const prKept = (p) => !cancelled(p) && (p.went || {})[myFam()] !== 'no';
const prDayLabel = (d) => { if (d < FEAST.start || d > FEAST.end) return 'Travel day'; const n = daysBetween(FEAST.start, d) + 1; return n === 8 ? 'Day 8 · Last Great Day' : n === 1 ? 'Day 1 · First day of the Feast' : `Day ${n} of 8`; };
const prItem = (p, sub) => { const where = prWhere(p), who = prWho(p); return `<div class="pr-item"><div class="pr-name">${esc(p.svc ? p.title : p.title)}</div>${[sub, where && where !== p.title ? where : '', who].filter(Boolean).map((x) => `<div class="pr-line">${esc(x)}</div>`).join('')}${p.note ? `<div class="pr-note">${esc(p.note)}</div>` : ''}</div>`; };
const prMeal = (p) => { const where = prWhere(p), who = prWho(p); const name = where || p.title; return `<div class="pr-meal-item"><div class="pr-name">${esc(name)}</div>${where && p.title !== where && !['Breakfast', 'Lunch', 'Dinner'].includes(p.title) ? `<div class="pr-line">${esc(p.title)}</div>` : ''}${who ? `<div class="pr-line">${esc(who)}</div>` : ''}${p.note ? `<div class="pr-note">${esc(p.note)}</div>` : ''}</div>`; };
const prHead = () => `<div class="pr-kicker">${ic('wheat')}<span>Feast of Tabernacles ${FEAST.start.slice(0, 4)} · ${esc(SITE.name)}</span></div>`;
const prFoot = (right) => `<div class="pr-foot"><span>${esc(famName(myFam()))}</span><span>${esc(right)}</span></div>`;
function prDay(d) {
  const all = plansOn(d).filter(prKept);
  const meals = PR_MEALS.map(([m, i]) => `<div class="pr-meal"><div class="pr-meal-head">${ic(i)}<span>${m}</span></div>${all.filter((p) => p.slot === m).map(prMeal).join('') || '<div class="pr-none">—</div>'}</div>`).join('');
  const groups = [['Services', all.filter((p) => p.svc), (p) => (S.when === 'before' ? '' : `Speaker: ${p.speaker}`)], ['Church activity', all.filter((p) => p.church), () => ''], ['Activities', all.filter((p) => !p.svc && !p.church && !PR_MEALS.some(([m]) => m === p.slot)), () => '']];
  return `<section class="pr-page">${prHead()}<h1 class="pr-title">${esc(dayFull(d))}</h1><div class="pr-sub">${esc(prDayLabel(d))}</div><div class="pr-rule"></div>
  <div class="pr-meals">${meals}</div>
  ${groups.filter(([, l]) => l.length).map(([h, l, sub]) => `<div class="pr-sec"><h2>${h}</h2><div class="pr-items">${l.map((p) => prItem(p, sub(p))).join('')}</div></div>`).join('')}
  <div class="pr-sec pr-notes"><h2>Notes</h2><div class="pr-lines"></div></div>
  ${prFoot(prDayLabel(d))}</section>`;
}
function prCover() {
  const fam = famMembers(myFam());
  const kept = TRIP.flatMap((d) => plansOn(d).filter(prKept));
  const n = { days: daysBetween(FEAST.start, FEAST.end) + 1, svc: kept.filter((p) => p.svc).length, meals: kept.filter((p) => PR_MEALS.some(([m]) => m === p.slot)).length, acts: kept.filter((p) => !p.svc && !PR_MEALS.some(([m]) => m === p.slot)).length };
  return `<section class="pr-page pr-cover"><div class="pr-cover-in">
  <div class="pr-seal">${ic('wheat')}</div>
  <div class="pr-kicker pr-center"><span>${FEAST.start.slice(0, 4)}</span></div>
  <h1 class="pr-big">Feast of Tabernacles</h1>
  <div class="pr-rule pr-short"></div>
  <div class="pr-fam">${esc(famName(myFam()))}</div>
  <div class="pr-names">${fam.map((m) => esc(m.name)).join(' · ')}</div>
  <div class="pr-place">${esc(SITE.name)}<br>${esc(SITE.hall)}</div>
  <div class="pr-dates">${esc(rangeFull(FEAST.start, FEAST.end))}</div>
  <div class="pr-stats">${[[n.days, 'days'], [n.svc, 'services'], [n.meals, 'meals'], [n.acts, 'activities']].map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>
  </div></section>`;
}
// The preview screen: the pages as they print, on the phone, with Print below.
SCREENS.printout = (id) => bar(id === 'trip' ? 'Print trip' : 'Print day', '', { back: true }) + `<main class="screen">
  <div class="printout">${id === 'trip' ? prCover() + TRIP.map(prDay).join('') : prDay(id)}</div>
  <button class="btn main noprint" data-act="print">${ic('print')} Print</button>
</main>`;
SCREENS.past = () => bar('Past Feasts', 'book', { back: true }) + `<main class="screen">
  ${S.when === 'during' ? `<div class="card flush">${row({ icon: 'calendar', tint: 't-gold', name: `${FEAST.start.slice(0, 4)} · ${esc(SITE.name)}`, sub: 'This Feast', attrs: 'data-go="pastYear" data-id="now"', chev: true })}</div>` : ''}
  <div class="card flush">${PAST.map((y) => row({ icon: 'book', tint: 't-blue', name: `${y.year} · ${esc(y.site)}`, sub: rangeText(y.start, y.end), attrs: `data-go="pastYear" data-id="${y.year}"`, chev: true })).join('')}</div>
</main>`;
SCREENS.pastYear = (id) => {
  const fam = famMembers(myFam());
  const show = isFull() ? fam : fam.filter((m) => m.id === S.me);
  let y;
  if (id === 'now') {
    const marks = (pid) => SERVICES.filter((s) => s.date <= today()).map((s) => (SVC_MARKS[s.id] || {})[pid]);
    const past = PLANS.filter((p) => p.date < today() && canSee(p) && p.vis !== 'me');
    y = { year: Number(FEAST.start.slice(0, 4)), site: SITE.name, start: FEAST.start, end: FEAST.end, svcText: (pid) => svcCountText(svcCountOf(pid, marks(pid))),
      went: past.filter((p) => (p.went || {})[myFam()] === 'yes').map((p) => [p.title, dayShort(p.date), slotIcon(p)[0]]), unmarked: past.filter((p) => !(p.went || {})[myFam()]).map((p) => [p.title, dayShort(p.date), slotIcon(p)[0], p.id]), skipped: past.filter((p) => (p.went || {})[myFam()] === 'no').map((p) => [p.title, dayShort(p.date)]) };
  } else { const x = PAST.find((v) => String(v.year) === id); y = { ...x, svcText: (pid) => (x.svc[pid] ? svcCountText(x.svc[pid]) : 'Nothing marked') }; }
  return bar(`${y.year} Feast`, '', { back: true }) + `<main class="screen">
  <div class="card"><b style="font-size:var(--text-lg)">${esc(y.site)}</b><div class="sub" style="color:var(--muted)">${rangeText(y.start, y.end)}</div></div>
  ${sec('Services')}<div class="card flush">${show.map((m) => row({ avatar: initials(m.name), name: esc(m.name), sub: esc(y.svcText(m.id)) })).join('')}</div>
  ${sec('Went')}<div class="card flush">${y.went.map(([n, d, i]) => row({ icon: i, tint: i === 'fork' ? 't-orange' : i === 'hall' ? 't-blue' : 't-green', name: esc(n), sub: esc(d) })).join('') || '<div class="empty">Nothing yet</div>'}</div>
  <div class="card flush">${fold(`didnt-${y.year}`, "Didn't go", y.skipped.length, y.skipped.map(([n, d]) => row({ icon: 'x', tint: 't-blue', name: esc(n), sub: esc(d) })).join('') || '<div class="empty">Nothing</div>')}</div>
  ${(y.unmarked || []).length ? `${sec('Not marked')}<div class="card flush">${y.unmarked.map(([n, d, i, pid]) => row({ icon: i, tint: 't-blue', name: esc(n), sub: esc(d), attrs: `data-go="plan" data-id="${pid}"`, chev: true })).join('')}</div>` : ''}
  ${id === 'now' ? `<button class="btn quiet" data-go="printout" data-id="trip">${ic('print')} Print this Feast</button>` : `<button class="btn quiet" data-act="print">${ic('print')} Print this Feast</button>`}
</main>`;
};

SCREENS.plan = (id) => {
  const p = PLANS.find((x) => x.id === id);
  if (!p) return SCREENS.home();
  const pl = p.place && placeById(p.place);
  const mine = p.fam === myFam();
  const canChange = !p.fromInvite && (!minor() || me().canEdit || p.by === S.me);
  const heads = p.invited ? addCounts([famHeads(p.fam, p.date), ...p.invited.filter((i) => i.ans !== "Can't").map((i) => i.c)]) : null;
  const shared = p.vis === 'family' || p.vis === 'group';
  // After the plan's day (decision 109): Did you go? on top, Who went, no Invite or Cancel plan; Change, Log expense and Message stay.
  const past = p.date < today(); const wentMk = (p.went || {})[myFam()]; const wentYes = past && wentMk === 'yes'; const [gw, ng] = wentYes ? ['Went', "Didn't go"] : ['Going', 'Not going'];
  // Nothing is assumed: Who went shows once the family marks Went; before that it's still Who was going; after Didn't go it's gone.
  return bar(p.title, '', { back: true }) + `<main class="screen">
  ${p.status ? `<div class="card alert">${ic(p.status.kind === 'late' ? 'clock' : 'bell')}<b>${esc(statusText(p.status))}</b>${p.status.note ? `<div>${esc(p.status.note)}</div>` : ''}</div>` : ''}
  <div class="card">
    <div style="display:flex;gap:.7rem;align-items:center">${(() => { const [i, t] = slotIcon(p); return `<span class="sq ${t}">${ic(i)}</span>`; })()}<div><b style="font-size:var(--text-lg)">${esc(p.title)}</b><div class="sub" style="color:var(--muted)">${dayShort(p.date)} · ${planTime(p)}</div></div></div>
    <div><span class="tag">${esc(visText(p))}</span> ${p.slot !== 'Other' ? `<span class="tag muted">${esc(p.slot)}</span> ` : ''}${info('vis')}</div>
    ${p.note ? `<div>${esc(p.note)}</div>` : ''}
    <div class="sub" style="color:var(--muted);font-size:var(--text-sm)">Added by ${esc(PEOPLE[p.by].name)}${p.fam !== myFam() ? ` (${esc(famName(p.fam))})` : ''}</div>
  </div>
  ${p.date < today() && p.vis !== 'me' ? `${sec('Did you go?')}<div class="seg">${[['yes', 'Went'], ['no', "Didn't go"]].map(([k, l]) => `<button class="${(p.went || {})[myFam()] === k ? 'on' : ''}" data-act="planWent" data-id="${p.id}" data-v="${k}">${l}</button>`).join('')}</div>` : ''}
  ${pl ? `<div class="card flush">${row({ icon: pl.icon, tint: pl.tint, name: esc(pl.name), sub: placeLine(pl), attrs: `data-go="place" data-id="${pl.id}"`, chev: true })}</div>` : p.words ? `<div class="card"><div>${ic('pin')} ${esc(p.words)}</div></div>` : ''}
  ${shared && !(past && wentMk === 'no') ? `${sec(wentYes ? 'Who went' : past ? 'Who was going' : "Who's going")}${(p.vis === 'group' ? G(p.group).fams : [p.fam]).map((f) => { const ids = whoOf(p, f); const mineF = f === myFam() && canChange; return famWhoRow(`who-${p.id}-${f}`, f, famMembers(f).map((m) => whoCard(m, ids.includes(m.id) ? gw : ng, mineF ? `data-act="planWho" data-id="${p.id}" data-m="${m.id}" aria-pressed="${ids.includes(m.id)}"` : '')), ids.length ? (ids.length === famMembers(f).length ? 'Everyone' : `${ids.length} of ${famMembers(f).length}`) : ng); }).join('')}` : ''}
  ${p.invited ? `${sec("Who's coming")}<div class="card flush">${row({ avatar: initials(famName(p.fam)), name: esc(famName(p.fam)), sub: familyLine(famHeads(p.fam, p.date)), end: 'Host' })}${p.invited.map((i) => row({ avatar: initials(i.fam), name: esc(i.fam), sub: familyLine(i.c), end: i.ans || 'Waiting' })).join('')}</div>
    <div class="card"><b>${p.invited.filter((i) => i.ans !== "Can't").length + 1} families · ${familyLine(heads)}</b></div>${ownCost(pl, whoOf(p, myFam()), p.date)}` : ''}
  ${(() => { // Your own expenses on this plan, from your wallet or your Feast money; nobody else sees them (decision 146).
    const xs = (minor() ? (KIDMONEY[S.me] || []).filter((m) => m.kind === 'spent') : canLog() ? wallet().spent : []).filter((x) => x.plan === p.id);
    return xs.length ? `<div class="card flush">${row({ icon: 'wallet', tint: 't-gold', name: !minor() && shareOf(S.me) ? 'Shared wallet expenses' : 'Your expenses', sub: xs.map((x) => esc(minor() ? x.note : entryNote(x))).join(' · '), end: money(xs.reduce((t, x) => t + x.amount, 0)), attrs: `data-tab="${isKid() ? 'kmoney' : isTeen() ? 'tmoney' : 'wallet'}"`, chev: true })}</div>` : ''; })()}
  ${minor() ? KID_INV.filter((q) => q.plan === p.id && q.kid === S.me && q.answer !== 'sent').map((q) => `<div class="card flush">${row({ icon: 'userPlus', tint: 't-gold', name: `Invite ${esc(q.fams.join(', '))}`, sub: askState(q.answer) })}</div>`).join('') : ''}
  ${p.fromInvite ? (() => { const i = INVITES_IN.find((x) => x.id === p.fromInvite); return `<div class="card flush">${row({ avatar: initials(i.from), name: `Your answer: ${esc(i.ans)}`, sub: `Host: ${esc(i.from)}`, attrs: `data-go="invitation" data-id="${i.id}"`, chev: true })}</div>${ownCost(i.place && placeById(i.place), whoOf(p, myFam()), p.date)}`; })() : ''}
  ${(() => { const late = (p.vis === 'group' || p.vis === 'family') && !p.fromInvite && p.status?.kind !== 'cancel' && p.date >= today() ? `<button class="btn" data-act="late" data-id="${p.id}" data-fam="${p.vis === 'family' ? 1 : ''}">${ic('clock')} I'm running late</button>` : ''; const msg = canMessage() && canChatPlan(p) ? `<button class="btn" data-go="chat" data-id="p:${p.id}">${ic('chat')} Message</button>` : ''; return late || msg ? `<div class="btns">${late}${msg}</div>` : ''; })()}
  ${(() => { const b = [pl || p.words ? dirBtn(pl ? `${pl.name}, ${SITE.name}` : p.words) : '', mine && !past && !p.fromInvite && (!minor() || me().canEdit) ? `<button class="btn" data-act="invite" data-id="${p.id}">${ic('userPlus')} Invite</button>` : '', minor() ? `<button class="btn" data-act="kidSpend" data-plan="${p.id}" data-cat="${kidCat(expenseCat(p) === 'Entertainment' ? 'Fun' : expenseCat(p))[0]}">${ic('wallet')} I spent money</button>` : '', !minor() && elsewhere() ? (canSplit(p) ? `<button class="btn" data-act="addCost" data-plan="${p.id}">${ic('split')} Split a cost</button>` : '') : !minor() ? `<button class="btn" data-act="logExpense" data-plan="${p.id}" data-cat="${expenseCat(p)}">${ic(linked() ? 'external' : 'wallet')} Log expense</button>` : ''].filter(Boolean); return `<div class="btns ${b.length === 2 ? 'two' : ''}">${b.join('')}</div>`; })()}
  ${canChange && p.status?.kind !== 'cancel' ? `<div class="btns"><button class="btn quiet" data-act="addPlan" data-id="${p.id}">${ic('edit')} Change</button>${p.vis === 'me' ? `<button class="btn danger" data-act="deletePlan" data-id="${p.id}">${ic('trash')} Delete</button>` : past ? '' : `<button class="btn danger" data-act="cancelPlan" data-id="${p.id}">${ic('x')} Cancel plan</button>`}</div>` : ''}
</main>`;
};

SCREENS.service = (id) => {
  const s = SERVICES.find((x) => x.id === id);
  return bar(s.title, '', { back: true }) + `<main class="screen"><div class="card">
  <div style="display:flex;gap:.7rem;align-items:center"><span class="sq t-blue">${ic('service')}</span><div><b style="font-size:var(--text-lg)">${s.title}</b><div class="sub" style="color:var(--muted)">${dayShort(s.date)} · ${time12(s.time)}</div></div></div>
  <div><b>${S.when === 'before' ? 'Speaker not posted' : esc(s.speaker)}</b></div>
  <div class="sub" style="color:var(--muted)">${esc(SITE.hall)}</div>
  </div>
  <div class="btns two">${dirBtn(hallAddr())}${cogwaBtn()}</div>
  <div class="btns">${watchBtn()}</div>
  ${holyOf(s.date) && (isKid() || isTeen() || canLog()) ? `<button class="btn main" data-act="${minor() ? 'kidSpend' : 'logExpense'}" data-cat="Offering" data-hd="${holyOf(s.date)}">${ic('wheat')} Offering</button>` : ''}
  ${s.date <= today() ? `${sec(minor() || !isFull() ? 'Did you go?' : 'Who went')}<div class="card flush">${(isFull() ? famMembers(myFam()).filter((m) => m.id === S.me || isMinor(m)) : [{ id: S.me, ...me() }]).map((m) => { const mk = (SVC_MARKS[s.id] || {})[m.id]; return `<div class="row" style="cursor:default;flex-wrap:wrap"><span class="avatar">${initials(m.name)}</span><span class="txt"><span class="name">${esc(m.name)}${m.id === S.me ? ' (you)' : ''}</span><span class="sub">${esc(svcWord(mk)) || 'Not marked'}</span></span><span class="seg" style="flex-basis:100%">${Object.entries(P_SVC_STATUS).map(([k, l]) => `<button class="${mk?.status === k ? 'on' : ''}" data-act="svcMark" data-id="${s.id}" data-m="${m.id}" data-v="${k}">${l}</button>`).join('')}</span></div>`; }).join('')}</div>` : ''}
  <div class="card flush">${row({ icon: 'hall', name: 'Feast site', sub: `${esc(SITE.name)} · ${esc(SITE.hall)}`, attrs: 'data-go="site"', chev: true })}</div></main>`;
};

SCREENS.site = () => bar('Feast site', '', { back: true }) + `<main class="screen">
  <div class="card"><b style="font-size:var(--text-lg)">${esc(SITE.name)}</b><div>${esc(SITE.hall)}</div><div class="sub" style="color:var(--muted)">${esc(SITE.addr)}</div><div class="sub" style="color:var(--muted)">${rangeText(FEAST.start, FEAST.end)}</div><div class="note">${ic('link')} Source: feast.cogwa.org</div>
  ${isFull() ? `<button class="btn quiet" data-act="changeSite">${ic('edit')} Change site</button>` : ''}</div>
  <div class="card flush">${row({ icon: 'service', tint: 't-blue', name: 'Services', sub: `${SERVICES.length} services · ${S.when === 'before' ? 'Speakers not posted' : 'Speakers posted'}`, attrs: 'data-go="services"', chev: true })}</div>
  <div class="btns two">${dirBtn(hallAddr())}${watchBtn()}</div>
  ${sec('Church activities')}
  ${slider('siteChurch', CHURCH.map((a) => { const c = churchTotal(a); return `<button class="slide-card act" data-go="activity" data-id="${a.id}"><span class="sq t-blue">${ic('hall')}</span><b>${esc(a.title)}</b><small>${dayShort(a.date)} · ${a.during ? 'During services' : time12(a.time)}</small><small>${c.adults + c.kids} going</small></button>`; }), 'wide')}
  <div class="btns">${cogwaBtn()}${SITE.facebook ? `<button class="btn" data-act="toast" data-msg="Opens the Facebook group">${ic('users')} Facebook group</button>` : ''}</div>
  <div class="card">${fold('cogwa', 'From COGWA', `${SITE.cogwa.length} links`, `<div class="flush">${SITE.cogwa.map(([, n, url]) => row({ icon: 'external', tint: 't-blue', name: n, sub: 'feast.cogwa.org', attrs: `data-act="toast" data-msg="${esc(`Opens ${url}`)}"` })).join('')}</div>`)}</div>
</main>`;
SCREENS.services = () => {
  const days = [...new Set(SERVICES.map((s) => s.date))];
  const d = days.includes(S.svcDay) ? S.svcDay : days.includes(today()) ? today() : days[0];
  return bar('Services', '', { back: true }) + `<main class="screen">
  <div class="card" style="padding:.5rem .6rem"><div class="days">${days.map((x) => `<button class="day ${x === d ? 'on' : ''}" data-act="svcDay" data-d="${x}"><span>${dowShort(x)}</span><b>${monthDay(x)}</b></button>`).join('')}</div></div>
  ${sec(dayLong(d))}
  <div class="card flush">${SERVICES.filter((s) => s.date === d).map((s) => row({ icon: 'service', name: `${s.title} · ${time12(s.time)}`, sub: speakerLine(s), attrs: `data-go="service" data-id="${s.id}"`, chev: true })).join('')}</div>
  <div class="note">${ic('link')} Source: feast.cogwa.org</div>
</main>`;
};

SCREENS.activities = (id) => { const k = S.actKind || id || 'church'; return bar('Activities', '', { back: true }) + `<main class="screen">
  <div class="chips"><button class="chip ${k === 'church' ? 'on' : ''}" data-act="actKind" data-k="church">Church activities</button><button class="chip ${k === 'open' ? 'on' : ''}" data-act="actKind" data-k="open">Open activities</button></div>
  <div class="card flush">${(k === 'church' ? CHURCH.map(churchRow) : shownOpen().map(openRow)).join('')}</div>
  ${minor() ? '' : `<button class="btn main" data-act="newOpen">${ic('plus')} Post an open activity</button>`}
</main>`; };

const countCard = (c, key = 'count') => { const on = S.folds.has(key); return `<div class="card"><div style="display:flex;align-items:center;gap:.3rem"><button class="fold ${on ? 'on' : ''}" data-act="fold" data-k="${key}" aria-expanded="${on}"><b style="font-size:var(--text-lg);white-space:nowrap">${c.adults + c.kids} going</b><span class="end">${c.adults} adults · ${c.kids} kids${ic('chevR', 'chev')}</span></button>${info('going')}</div>
  ${on ? `<div class="bars">${[['Adults', c.adults], ...BANDS.map((b) => [b.label[0].toUpperCase() + b.label.slice(1), c[b.id]]), ...(c.na ? [['Age not given', c.na]] : [])].map(([l, n]) => `<div class="band"><span>${l}</span><div class="progress"><span style="width:${Math.min(100, (n / Math.max(1, c.adults + c.kids)) * 100)}%"></span></div><b>${n}</b></div>`).join('')}</div>` : ''}</div>`; };

const whoGoing = (aid, date) => {
  const fam = famMembers(myFam());
  if (minor()) {
    const on = GOING[aid].has(S.me);
    const may = aid.startsWith('o') ? me().canJoin : me().canEdit;
    return `${sec('You')}<div class="card"><div>${on ? `${ic('check')} You're going` : 'RSVP'}</div>${may ? `<button class="btn main" data-act="goSelf" data-id="${aid}">${on ? "I can't go" : "I'm going"}</button>` : `<button class="btn main" data-act="askGo" data-id="${aid}">I want to go</button>`}</div>`;
  }
  const all = fam.every((m) => GOING[aid].has(m.id));
  return `${FRIENDS[myFam()].length ? sec("Who's going", S.hideFriends.has(myFam()) ? 'Hidden from friends' : 'Shown to friends', 'data-go="friends"') : sec("Who's going")}<div class="card flush">${tick(all, 'Everyone', '', `data-act="goAll" data-id="${aid}"`)}</div>
  ${slider(`go-${aid}`, fam.map((m) => { const st = GOING[aid].has(m.id) ? 'Going' : NOT_GOING[aid].has(m.id) ? 'Not going' : 'RSVP'; return whoCard(m, st, `data-act="go1" data-id="${aid}" data-m="${m.id}" data-v="${st === 'Going' ? 0 : 1}" aria-pressed="${st === 'Going'}"`); }), 'people')}`;
};

SCREENS.activity = (id) => {
  const a = CHURCH.find((x) => x.id === id);
  return bar(a.title, '', { back: true }) + `<main class="screen">
  <div class="card"><div style="display:flex;gap:.7rem;align-items:center"><span class="sq t-blue">${ic('hall')}</span><div><b style="font-size:var(--text-lg)">${esc(a.title)}</b><div class="sub" style="color:var(--muted)">${dayShort(a.date)} · ${actTime(a)}</div></div></div>
  <div>${ic('pin')} ${esc(a.where)}</div><div><span class="tag">${esc(a.forWho)}</span> <span class="tag muted">Church activity</span></div></div>
  <div class="btns two">${dirBtn(a.addr || a.where)}${cogwaBtn()}</div>
  ${((b) => (b ? `<div class="btns">${b}</div>` : ''))(spendBtn('Entertainment', a.where, a.id))}
  ${countCard(churchTotal(a))}
  ${friendsCard(a)}
  ${whoGoing(a.id, a.date)}
</main>`;
};

// Jen, other app admins and the site's app site coordinators can hide any open activity at the site, reported or not (decision 148).
const canHideOpen = () => !minor() && (S.me === 'jen' || me().coordOf === SITE.name);
const fullBtn = (withInfo = true) => `${withInfo ? '<div style="display:flex;gap:.4rem;align-items:center">' : ''}<button class="btn wide" disabled>Full</button>${withInfo ? `${info('full')}</div>` : ''}`;
SCREENS.open = (id) => {
  const o = OPEN.find((x) => x.id === id);
  const pl = o.place && placeById(o.place);
  const mineHost = o.host === myFam();
  const joined = [...GOING[o.id]].some((m) => PEOPLE[m].fam === myFam());
  const chatOk = canMessage() && canChatOpen(o); // Message sits beside Directions (decision 148: keeps the page under 1150px)
  return bar(o.title, '', { back: true }) + `<main class="screen">
  <div class="card"><div style="display:flex;gap:.7rem;align-items:center"><span class="sq t-gold">${ic('ticket')}</span><div><b style="font-size:var(--text-lg)">${esc(o.title)}</b><div class="sub" style="color:var(--muted)">${dayShort(o.date)} · ${planTime(o)}</div></div></div>
  <div>${ic('pin')} ${esc(pl ? pl.name : o.words)}</div>
  <div><span class="tag gold">Host: ${esc(hostName(o))}</span> <span class="tag">${esc(o.forWho)}</span> ${o.limit ? (openFull(o) ? `<span class="tag gold">${fullText(o)}</span>` : `<span class="tag muted">Room for ${o.limit}</span>`) : ''}</div>
  <div>${costText(o)}</div>
  ${o.note ? `<div>${esc(o.note)}</div>` : ''}</div>
  <div class="btns ${chatOk && !(elsewhere() && !minor()) ? 'three' : 'two'}">${dirBtn(pl ? `${pl.name}, ${SITE.name}` : o.words)}${spendBtn('Entertainment', pl ? pl.name : o.words, o.id)}${chatOk ? `<button class="btn" data-go="chat" data-id="o:${o.id}">${ic('chat')} Message</button>` : ''}</div>
  ${o.status ? `<div class="card alert">${ic(o.status.kind === 'late' ? 'clock' : 'bell')}<b>${esc(statusText(o.status))}</b>${o.status.kind !== 'late' && !FAMS[o.status.by] && !PEOPLE[o.status.by] && o.status.by !== hostName(o) ? `<div>From ${esc(o.status.by)}</div>` : ''}</div>` : ''}
  ${countCard(openTotal(o))}
  ${friendsCard(o)}
  ${mineHost && !isKid() && o.status?.kind !== 'cancel' ? `<div class="btns"><button class="btn" data-act="late" data-id="${o.id}" data-open="1">${ic('clock')} I'm running late</button></div>` : ''}
  ${mineHost ? `${sec(`Families joined ${info('host')}`)}<div class="card flush">${o.joined.map((j) => isKid() || o.status?.kind === 'cancel' ? row({ avatar: initials(j.fam), name: esc(j.fam), sub: familyLine(j.c) }) : `<div class="row" style="cursor:default"><span class="avatar">${esc(initials(j.fam))}</span><span class="txt"><span class="name">${esc(j.fam)}</span><span class="sub">${familyLine(j.c)}</span></span><button class="btn quiet" style="flex:none;min-height:2.6rem;width:2.6rem;padding:0;margin-left:auto" data-act="joinedMenu" data-id="${o.id}" data-f="${esc(j.fam)}" aria-label="More for ${esc(j.fam)}">⋯</button></div>`).join('')}${row({ avatar: initials(famName(myFam())), name: `${esc(famName(myFam()))} (you)`, sub: familyLine(countOf([...GOING[o.id]].map((m) => PEOPLE[m]), o.date)) })}</div>
    ${o.status?.kind === 'cancel' ? '' : `<div class="btns"><button class="btn quiet" data-act="newOpen" data-id="${o.id}">${ic('edit')} Change</button><button class="btn danger" data-act="cancelOpen" data-id="${o.id}">Cancel activity</button></div>`}`
    : minor() ? (GOING[o.id].has(S.me) ? whoGoing(o.id, o.date) : openFull(o) ? fullBtn() : me().canJoin ? `<button class="btn main" data-act="goSelf" data-id="${o.id}">${ic('check')} Join</button>` : `<button class="btn main" data-act="askGo" data-id="${o.id}">Ask to join</button>`)
      : o.status?.hidden ? (joined ? whoGoing(o.id, o.date) : '') : `${joined ? whoGoing(o.id, o.date) : ''}<div style="display:flex;gap:.4rem;align-items:center">${joined ? `<button class="btn wide" data-act="leaveOpen" data-id="${o.id}">Can't go anymore</button>` : openFull(o) ? fullBtn(false) : `<button class="btn main" data-act="joinOpen" data-id="${o.id}">${ic('check')} Join</button>`}${openFull(o) && !joined ? info('full') : info('join')}</div>`}
  ${mineHost || o.status?.hidden ? '' : canHideOpen() ? `<div class="btns two">${reportBtn('open', o.id)}<button class="btn danger" data-act="hideOpen" data-id="${o.id}">Hide</button></div>` : reportBtn('open', o.id)}
</main>`;
};

const EX_KINDS = [['eat', 'Food', 'fork', 't-orange'], ['do', 'Activities', 'mountain', 't-green'], ['stay', 'Hotels', 'bed', 't-blue'], ['saved', 'Saved', 'heart', 't-gold'], ['planned', 'Planned', 'check', 't-green']];
const EX_SHOW = 6; // the closest 6 to the hall, then Show more (decision 69)
// A place on this Feast's plans (yours or your group's), or your stay: the day it's planned, or true for the stay (decision 121).
const plannedOn = (id) => { if (!minor() && curStayPlace() === id) return true; const d = PLANS.filter((p) => p.place === id && canSee(p) && p.date >= TRIP[0] && p.date <= TRIP[TRIP.length - 1]).map((p) => p.date).sort()[0] || OPEN.filter((o) => o.place === id && [...GOING[o.id]].some((m) => PEOPLE[m].fam === myFam())).map((o) => o.date).sort()[0]; return d || false; };
const priceOf = (p) => (p.kind === 'stay' ? Number((p.price.match(/\$(\d+)/) || [0, 0])[1]) : p.adult || 0);
const EX_SORTS = [['near', 'Closest', (a, b) => a.mi - b.mi], ['stars', 'Best rated', (a, b) => b.stars - a.stars], ['low', 'Price: low to high', (a, b) => priceOf(a) - priceOf(b)], ['high', 'Price: high to low', (a, b) => priceOf(b) - priceOf(a)], ['az', 'A to Z', (a, b) => a.name.localeCompare(b.name)], ['za', 'Z to A', (a, b) => b.name.localeCompare(a.name)]];
const exSorted = (list) => { const f = EX_SORTS.find((x) => x[0] === S.exSort)[2]; return [...list].sort((a, b) => f(a, b) || a.mi - b.mi); };
const exList = (k) => PLACES.filter((p) => (k === 'saved' ? S.saved.has(p.id) : k === 'planned' ? plannedOn(p.id) : p.kind === k)).sort((a, b) => a.mi - b.mi);
const exBack = (p) => (p.kind === 'stay' ? `<span class="sub">${esc(p.price)}</span>` : p.tip ? `<span class="tip">${ic('leaf')} ${esc(p.tip)}</span>` : `<span class="sub">${costText(p)}</span>`);
const exRow = (p) => { const on = S.flipped.has(p.id); return `<div class="flip mini ${on ? 'flipped' : ''}" tabindex="0" role="button" data-flip="${p.id}" aria-label="${esc(p.name)}, ${on ? 'show front' : 'show details'}"><div class="flip-in">
  <div class="face front" aria-hidden="${on}"><span class="pic-sq ${p.tint}">${ic(p.icon)}</span><span class="txt"><span class="name">${esc(p.name)}</span><span class="sub">${placeLine(p)}</span>${(() => { const on = plannedOn(p.id); return on === true ? `<span class="tag green" style="align-self:flex-start">${ic('check')} Our stay</span>` : on ? `<span class="tag green" style="align-self:flex-start">${ic('check')} Planned · ${dayShort(on)}</span>` : ''; })()}</span><button class="heart ${S.saved.has(p.id) ? 'on' : ''}" data-act="save" data-id="${p.id}" aria-label="Save">${ic(S.saved.has(p.id) ? 'heartFill' : 'heart')}</button><span class="turn" aria-hidden="true">${ic('turn')}</span></div>
  <div class="face back" aria-hidden="${!on}" aria-label="${esc(p.name)}">${exBack(p)}<div class="btns two">${dirBtn(`${p.name}, ${SITE.name}`)}<button class="btn" data-go="place" data-id="${p.id}">${ic('chevR')} Details</button></div><span class="turn" aria-hidden="true">${ic('turn')}</span></div>
</div></div>`; };
const exRows = (list, key) => { const more = S.exMore[key] ? list.length : EX_SHOW; return `<div class="flips">${list.slice(0, more).map(exRow).join('') || '<div class="card"><div class="empty">No places match</div></div>'}</div>${list.length > more ? `<button class="btn quiet" data-act="exMore" data-k="${esc(key)}">Show ${list.length - more} more</button>` : ''}`; };
SCREENS.explore = () => {
  const q = S.exploreQ.trim().toLowerCase();
  const found = q ? PLACES.filter((p) => `${p.name} ${p.cat}`.toLowerCase().includes(q)).sort((a, b) => a.mi - b.mi) : PLACES;
  return bar('Explore', 'compass') + `<main class="screen">
  <label class="search">${ic('search')}<input data-input="exploreQ" value="${esc(S.exploreQ)}" placeholder="Search places and activities"></label>
  ${q ? '' : `<div class="map"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 80 C30 70 40 90 70 75 S100 70 100 70 L100 100 L0 100Z" fill="#D3DDEC"/><path d="M0 40 L100 55" stroke="#fff" stroke-width="3"/><path d="M35 0 L55 100" stroke="#fff" stroke-width="2.5"/><path d="M70 0 C60 40 80 60 75 100" stroke="#fff" stroke-width="2"/>
    ${found.map((p) => `<g data-go="place" data-id="${p.id}" style="cursor:pointer"><circle cx="${p.x}" cy="${p.y}" r="4.2" fill="${p.kind === 'eat' ? '#C99A12' : p.kind === 'stay' ? '#1B3A6B' : '#5E6E8C'}"/></g>`).join('')}
    <rect x="44" y="44" width="16" height="8" rx="2" fill="#fff"/><text x="52" y="49.8" font-size="4" text-anchor="middle" fill="#17213A" font-weight="700">Feast Hall</text></svg></div>`}
  ${q ? `${sec(`${found.length === 1 ? '1 place' : `${found.length} places`}`)}${exRows(found, 'q')}`
    : `<div class="tiles compact">${EX_KINDS.map(([k, n, i, t]) => { const c = exList(k).length; return `<button class="tile" data-go="exCat" data-id="${k}"><span class="sq ${t}">${ic(i)}</span><span>${n}<br><small>${c === 1 ? '1 place' : `${c} places`}</small></span></button>`; }).join('')}</div>`}
  <button class="btn quiet" data-act="suggest">${ic('plus')} Suggest a place</button>
</main>`;
};
SCREENS.exCat = (k) => {
  const [, title] = EX_KINDS.find((x) => x[0] === k);
  const all = exList(k);
  const subs = k === 'saved' || k === 'planned' ? [] : [...new Set(all.map((p) => p.cat))];
  const sub = subs.includes(S.exSub) ? S.exSub : '';
  const list = exSorted(all.filter((p) => !sub || p.cat === sub));
  return bar(title, '', { back: true }) + `<main class="screen">
  ${all.length > 1 ? `<label class="field sort"><span>Sort</span><select class="input" data-exsort>${EX_SORTS.map(([v, n]) => `<option value="${v}" ${S.exSort === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>` : ''}
  ${subs.length > 1 ? `<div class="chips"><button class="chip ${!sub ? 'on' : ''}" data-act="exSub" data-c="">All</button>${subs.map((c) => `<button class="chip ${sub === c ? 'on' : ''}" data-act="exSub" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>` : ''}
  ${exRows(list, `${k}|${sub}`)}
</main>`;
};

SCREENS.place = (id) => {
  const p = placeById(id);
  const total = p.app + p.pub;
  return bar(p.name, '', { back: true }) + `<main class="screen">
  <div class="card"><div style="display:flex;gap:.7rem;align-items:center"><span class="pic-sq ${p.tint}">${ic(p.icon)}</span><div style="flex:1"><b style="font-size:var(--text-lg)">${esc(p.name)}</b><div class="sub" style="color:var(--muted)">${p.cat} · ${p.mi} mi from the hall</div></div><button class="heart ${S.saved.has(p.id) ? 'on' : ''}" data-act="save" data-id="${p.id}" aria-label="Save">${ic(S.saved.has(p.id) ? 'heartFill' : 'heart')}</button></div>
  <div style="display:flex;align-items:center;gap:.3rem"><button class="row" style="padding:0;flex:1" data-act="split" data-id="${p.id}"><span class="txt"><span class="name"><span class="stars">${'★'.repeat(Math.round(p.stars))}${'☆'.repeat(5 - Math.round(p.stars))}</span> ${p.stars.toFixed(1)}★ from ${total} people</span></span></button>${info('rating')}</div>
  ${p.tip ? `<span class="tip">${ic('leaf')} ${esc(p.tip)}</span>` : ''}
  ${p.kind === 'stay' ? `<div>${esc(p.price)}</div>` : `<div>${costText(p)} · Suitable ages: ${p.ages}</div>`}
  <div class="note">${ic('link')} ${p.kind === 'stay' ? esc(p.link) : 'Source: OpenStreetMap'}</div></div>
  ${PHOTOS[p.id] ? `${slider(`photos-${p.id}`, PHOTOS[p.id].map(([cap, t, i]) => `<div class="slide-photo ${t}">${ic(i)}<span class="cap">${esc(cap)}</span></div>`), 'photos')}<div class="note">${ic('link')} Photos: ${esc(p.link)}</div>` : ''}
  <div class="btns two">${dirBtn(`${p.name}, ${SITE.name}`)}${spendBtn(p.kind === 'eat' ? 'Food' : p.kind === 'stay' ? 'Lodging' : 'Entertainment', p.name)}</div>
  <div class="btns"><button class="btn" data-act="addPlan" data-place="${p.id}">${ic('calendar')} ${minor() && !me().canEdit ? 'Ask to add' : 'Add to plan'}</button>${!minor() ? `<button class="btn" data-act="ratePlace" data-id="${p.id}">${ic('star')} Rate</button>` : ''}</div>
  ${p.kind === 'stay' && !minor() ? (curStayPlace() === p.id ? `<div class="card flush">${row({ icon: 'check', tint: 't-gold', name: 'Our stay', sub: cur().housing === 'together' ? `${esc(STAY.name)} · ${nextPaymentText()}` : esc(OWN_STAYS[myFam()].name), attrs: 'data-go="stay"', chev: true })}</div>` : `<button class="btn main" data-act="makeStay" data-id="${p.id}">${ic('bed')} ${stayChanging() ? 'Change our stay to this' : 'Make this our stay'}</button>`) : ''}
</main>`;
};

const walletTitle = (w) => `${andNames(w.members.map((m) => PEOPLE[m].name))}'s shared wallet`;
const walletAskCard = (w) => `<div class="card"><b>${esc(andNames(w.members.map((m) => PEOPLE[m].name)))} asked you to share a wallet</b><div class="btns two"><button class="btn main" style="font-size:var(--text)" data-act="joinWallet" data-id="${w.id}">Join</button><button class="btn quiet" data-act="declineWallet" data-id="${w.id}">Keep my own</button></div></div>`;
const lifeBtn = () => `<button class="btn main" data-act="openLife">${ic('external')} Open Lifehack</button>`;
// Every expense and money in, newest first. The wallet shows 3; All activity shows them all (Jen, Dec 22; decision 158).
const entryId = (x) => (x.eid = x.eid || 'e' + nextId++);
const walletEntries = () => { const w = wallet(); return [...w.spent.map((x) => ({ x, cat: x.cat, amt: -x.amount })), ...w.moves.map((x) => ({ x, cat: 'In', amt: x.amount }))].sort((a, b) => b.x.date.localeCompare(a.x.date)); };
const findEntry = (id) => walletEntries().find((n) => n.x.eid === id);
const entryRow = (n) => { const c = n.cat === 'In' ? ['cash', 't-green'] : catOf(n.cat).slice(1); return row({ icon: c[0], tint: c[1], name: esc(entryNote(n.x)), sub: [dayShort(n.x.date), esc(byWho(n.x))].filter(Boolean).join(' · '), end: money(n.amt, true), attrs: `data-act="entry" data-id="${entryId(n.x)}"`, chev: true }); };
// Slider on top, boxes under it, always in step (Jen, Dec 22; decision 159). Moving or typing never redraws the page.
const BUD_MAX = 7000, KID_MAX = 200; // the slider's end; the box takes more (decisions 159, 160)
const slide = (v, max, step, attrs, label) => `<input type="range" class="range" min="0" max="${max}" step="${step}" value="${Math.min(v, max)}" style="--p:${max ? Math.min(100, (v / max) * 100) : 0}%" ${attrs} aria-label="${label}">`;
const pctOf = (w, v) => (w.budget ? Math.round((v / w.budget) * 1000) / 10 : 0);
const boxNum = (v) => (v ? Number(v).toLocaleString('en-US') : '');
const budList = (w) => { const left = cents2(w.budget - allocSum(w)); const all = cats(); const on = all.filter(([c]) => allocAmt(w, c)), off = all.filter(([c]) => !allocAmt(w, c));
  const r1 = ([c, i, t]) => { const to = w.app ? `data-go="allActivity" data-id="${esc(c)}"` : `data-act="catBudget" data-c="${esc(c)}"`; const a = (w.alloc || {})[c]; return row({ icon: i, tint: t, name: esc(c), sub: a && allocAmt(w, c) ? `${pctOf(w, allocAmt(w, c))}%` : 'No budget', end: catEnd(w, c), attrs: to, chev: true }); };
  return `${left < 0 ? `<div class="sub" style="color:var(--danger);font-weight:700;font-size:var(--text-sm)">Categories are ${money(-left)} over your Feast budget</div>` : ''}
  <div class="card flush">${on.map(r1).join('')}${row({ icon: 'wallet', tint: 't-blue', name: UNCAT, sub: `${pctOf(w, Math.max(0, left))}%`, end: catEnd(w, UNCAT), attrs: `data-go="allActivity" data-id="${UNCAT}"`, chev: true })}</div>
  ${off.length ? `<div class="card">${fold('noBudget', 'No budget', off.length, `<div class="flush">${off.map(r1).join('')}</div>`)}</div>` : ''}`; };
SCREENS.budget = () => { const w = wallet(); return bar('Feast budget', '', { back: true, actions: w.app ? '' : info('budget') }) + `<main class="screen">
  ${w.app ? `${lifeLine(w)}<div class="card"><div class="label">Feast budget</div><div class="big">${money(w.budget)}</div></div>` : `<div class="card">${slide(w.budget, BUD_MAX, 50, 'data-bud="total"', 'Feast budget')}<div class="ends"><span>$0</span><span>${money(BUD_MAX)}+</span></div>
  <label class="field"><span>Feast budget</span><span class="affix"><b>$</b><input class="input" inputmode="decimal" maxlength="9" data-budbox="total" value="${boxNum(w.budget)}" placeholder="0"></span></label></div>`}
  ${sec('Categories')}
  <div data-budlist style="display:grid;grid-template-columns:minmax(0,1fr);gap:.6rem">${budList(w)}</div>
  ${w.app ? lifeBtn() : `<button class="btn main" data-act="catBudget">${ic('plus')} Add category</button>`}
</main>`; };
// A category's sheet: percent or dollars, from the slider or either box. New: name it first.
const catVals = (o) => { const w = wallet(); const v = costNum(o.v); return o.by === 'pct' ? { pct: v, amt: cents2((w.budget * v) / 100) } : { pct: w.budget ? Math.round((v / w.budget) * 1000) / 10 : 0, amt: v }; };
const catLeft = (o) => { const w = wallet(); const l = cents2(w.budget - allocSum(w, o.c) - catVals(o).amt); return l < 0 ? `${money(-l)} over your Feast budget` : `${UNCAT}: ${money(l)}`; };
const setRange = (el, v) => { if (!el) return; el.value = Math.min(v, Number(el.max)); el.style.setProperty('--p', `${Math.min(100, (v / Number(el.max)) * 100)}%`); };
const budLive = (t) => {
  if (t.dataset.bud === 'total' || t.dataset.budbox === 'total') { const w = wallet(); const box = t.dataset.budbox; w.budget = cents2(Math.max(0, costNum(t.value))); if (box) setRange(root.querySelector('[data-bud="total"]'), w.budget); else { t.style.setProperty('--p', `${(w.budget / BUD_MAX) * 100}%`); root.querySelector('[data-budbox="total"]').value = boxNum(w.budget); } root.querySelector('[data-budlist]').innerHTML = budList(w); return; }
  const o = S.sheet?.o; if (!o) return;
  if (t.dataset.bud === 'give' || t.dataset.budbox === 'give') { const v = cents2(Math.max(0, costNum(t.value))); o.amt = String(v || ''); setRange(root.querySelector('[data-bud="give"]'), v); if (t.dataset.bud) root.querySelector('[data-budbox="give"]').value = boxNum(v); return; }
  const w = wallet(); const k = t.dataset.budbox;
  if (k && k !== o.by) { // typing in the other box switches Budget by to match
    o.by = k; const sl = root.querySelector('[data-bud="cat"]'); sl.max = k === 'pct' ? 100 : Math.max(w.budget, 100); sl.step = k === 'pct' ? 1 : 5; const e = sl.nextElementSibling.children; e[0].textContent = k === 'pct' ? '0%' : '$0'; e[1].textContent = k === 'pct' ? '100%' : money(Number(sl.max)); root.querySelectorAll('[data-budby] button').forEach((b) => b.classList.toggle('on', b.dataset.v === k)); }
  o.v = String(Math.max(0, costNum(t.value))); const x = catVals(o);
  ['pct', 'amt'].forEach((b) => { if (b !== k) root.querySelector(`[data-budbox="${b}"]`).value = b === 'amt' ? boxNum(x[b]) : x[b] || ''; });
  setRange(root.querySelector('[data-bud="cat"]'), x[o.by]); const l = root.querySelector('[data-budleft]'); l.textContent = catLeft(o); l.style.color = l.textContent.includes('over') ? 'var(--danger)' : 'var(--muted)'; };
const lifeLine = (w) => `<div class="lifeline"><span>${ic('link')} From ${w.app}</span><span>Updated ${w.updated}</span>${info('lifeWallet')}</div>`;
const ACT_SHOW = 10;
SCREENS.allActivity = (id) => {
  const w = wallet(), all = walletEntries(), top = S.stack[S.stack.length - 1] || {};
  const list = all.filter((n) => !id || (id === UNCAT ? n.cat !== 'In' && !allocAmt(w, n.cat) : n.cat === id)), shown = list.slice(0, top.show || ACT_SHOW);
  const total = (l) => Math.abs(Math.round(l.reduce((t, n) => t + n.amt * 100, 0)) / 100);
  const chip = (v, i, l) => `<button class="chip ${(id || '') === v ? 'on' : ''}" data-act="actCat" data-v="${v}">${i ? ic(i) : ''}${l}</button>`;
  const used = [...cats(), [UNCAT, 'wallet']].filter(([c]) => c === id || w.spent.some((x) => x.cat === c));
  return bar('All activity', '', { back: true }) + `<main class="screen">
  <div class="chips" data-keepx="act">${chip('', '', 'All')}${w.app ? '' : chip('In', 'cash', 'Money in')}${used.map(([c, i]) => chip(esc(c), i, esc(c))).join('')}</div>
  <div class="card">${id ? `<div class="label">${id === 'In' ? 'Money in' : esc(id)}</div><div class="big">${money(total(list))}</div>` : w.app ? `<div class="label">Spent</div><div class="big">${money(total(all))}</div>` : `<div class="split"><div><div class="label">Money in</div><div class="big" style="font-size:var(--text-xl)">${money(total(all.filter((n) => n.cat === 'In')))}</div></div><i></i><div><div class="label">Spent</div><div class="big" style="font-size:var(--text-xl)">${money(total(all.filter((n) => n.cat !== 'In')))}</div></div></div>`}</div>
  <div class="card flush">${shown.map(entryRow).join('') || '<div class="empty">Nothing logged</div>'}</div>
  ${list.length > shown.length ? `<button class="btn quiet" data-act="actMore">Show ${Math.min(ACT_SHOW, list.length - shown.length)} more</button>` : ''}
</main>`; };
SCREENS.wallet = () => {
  const w = wallet();
  if (elsewhere()) return SCREENS.costs();
  if (w.fresh && canShare()) { const asks = SHARED.filter((x) => x.asked.includes(S.me)); return bar('Feast wallet', 'wallet') + `<main class="screen">
  ${sec(`Choose a wallet ${info('walletType')}`)}
  ${asks.map(walletAskCard).join('')}
  <div class="card flush">${row({ icon: 'users', tint: 't-gold', name: 'Shared wallet', sub: 'One budget with other adults in your family', attrs: 'data-act="shareWallet"', chev: true })}${row({ icon: 'lock', tint: 't-blue', name: 'My own wallet', sub: 'Private to you', attrs: 'data-act="ownWallet"', chev: true })}${row({ icon: 'split', tint: 't-green', name: 'I track my tithes elsewhere', sub: 'Shared costs only', attrs: 'data-act="elsewhere"', chev: true })}</div>
</main>`; }
  const spent = w.spent.reduce((t, x) => t + x.amount, 0), put = w.app ? w.left + spent : w.moves.reduce((t, x) => t + x.amount, 0);
  const pct = w.budget ? Math.round((spent / w.budget) * 100) : 0; // past the budget the line reads Over budget by $X in red (decision 152)
  const kids = isFull() ? famMembers(myFam()).filter((m) => isMinor(m)) : [];
  const recent = walletEntries().slice(0, 3);
  return bar('Feast wallet', 'wallet', { actions: act('walletSettings', 'gear', 'Wallet settings') }) + `<main class="screen">
  ${w.app ? lifeLine(w) : shareOf(S.me) ? `<div class="lifeline"><span>${ic('users')} ${w.members.length > 1 ? `Shared with ${esc(otherNames(w))}` : `Shared wallet · Asked ${esc(andNames(w.asked.map((m) => PEOPLE[m].name))) || 'nobody'}`}</span>${info('sharedWallet')}</div>` : `<div style="text-align:center;font-weight:700;color:var(--muted);font-size:var(--text-sm)">${ic('lock')} Private ${info('wallet')}</div>`}
  <div class="card"><div class="split"><div><div class="label">Available</div><div class="big">${money(put - spent)}</div></div><i></i><button class="plain" data-go="budget"><span class="label">Feast budget ›</span><span class="big" style="font-size:var(--text-xl)">${money(w.budget)}</span></button></div>
  <div class="progress ${spent > w.budget ? 'over' : ''}"><span style="width:${Math.min(100, pct)}%"></span></div>${spent > w.budget ? `<div class="sub" style="color:var(--danger);font-weight:700;font-size:var(--text-sm)">Over budget by ${money(spent - w.budget)}</div>` : `<div class="sub" style="color:var(--muted);font-size:var(--text-sm)">${pct}% used · ${money(w.budget - spent)} remaining</div>`}</div>
  ${sec('Spending by category', 'View all', 'data-go="budget"')}
  <div class="card flush">${[...cats(), [UNCAT, 'wallet', 't-blue']].filter(([c]) => w.spent.some((x) => x.cat === c)).sort((a, b) => spentIn(w, b[0]) - spentIn(w, a[0])).slice(0, 4).map(([c, i, t]) => row({ icon: i, tint: t, name: esc(c), end: catEnd(w, c), chev: true, attrs: `data-go="allActivity" data-id="${esc(c)}"` })).join('') || '<div class="empty">Nothing logged</div>'}</div>
  ${sec('Recent activity', 'View all', 'data-go="allActivity"')}
  <div class="card flush">${recent.map(entryRow).join('') || '<div class="empty">Nothing logged</div>'}</div>
  ${(() => { // Shared costs and Kids' Feast money as tiles, so the wallet stays under 1150px (CLAUDE.md 4.7; review R06).
    const t = (attrs, icon, tint, name, sub) => `<button class="tile" ${attrs}><span class="sq ${tint}">${ic(icon)}</span><span>${name}<br><small>${sub}</small></span></button>`;
    return `<div class="tiles" ${kids.length ? '' : 'style="grid-template-columns:1fr"'}>${t('data-go="costs"', 'split', 't-gold', 'Shared costs', costSummary(true))}${kids.length ? t(kids.length === 1 ? `data-go="kidmoney" data-id="${kids[0].id}"` : 'data-go="kidsmoney"', 'wallet', 't-gold', "Kids' Feast money", kids.map((k) => `${esc(k.name)} ${money(kidLeft(k.id))}`).join(' · ')) : ''}</div>`; })()}
  ${w.app ? lifeBtn() : `<div class="btns two"><button class="btn" data-act="addMoney">${ic('cash')} Add money</button><button class="btn main" data-act="logExpense">${ic('plus')} Log expense</button></div>`}
</main>`;
};
// Your wallet's tile also counts what you'll pay back for Paid for you; the group's page doesn't (decision 156).
const costSummary = (all) => {
  let owe = 0, owed = 0;
  COSTS.filter((c) => all || !c.friend).forEach((c) => { Object.entries(c.back).forEach(([f, paid]) => { if (paid) return; if (f === myFam()) owe += costOwes(c, f); if (c.paidBy === myFam()) owed += costOwes(c, f); }); });
  if (all) paidForOf(myFam()).forEach((g) => { owe += giftOwes(g); });
  return [owed ? `Owed to you ${money(owed)}` : '', owe ? `You owe ${money(owe)}` : ''].filter(Boolean).join(' · ') || 'All settled';
};

const coverGo = (c, f, ids) => { const was = coveredBy(c, f); const amt = costParts(c, f).filter((m) => ids.includes(m.id)).reduce((t, m) => t + Math.round(m.amount * 100), 0) / 100; c.cover = { ...(c.cover || {}), [f]: [...was, ...ids] }; toast(`Covered ${money(amt)} for ${famName(f)}`, () => { c.cover[f] = was; }); };
// Each cost is a row that opens its own page, so the list stays under 1150px however many there are (CLAUDE.md 4.7; review R07).
const splitText = (c) => (c.byShares ? 'Split like the stay' : c.how === 'even' ? 'Split even' : c.how === 'amounts' ? 'Split by amounts' : `Split by people${c.kidShare === 0.5 ? ', kids at half' : c.kidShare === 0 ? ', kids free' : ''}`);
const costEnd = (c) => { if (c.paidBy === myFam()) { const o = Object.keys(c.back).reduce((t, f) => t + costOwes(c, f), 0); return o ? `Owed ${money(o)}` : 'Settled'; } if (allCovered(c, myFam())) return 'Covered'; if (c.back[myFam()] === false) return `You owe ${money(costOwes(c, myFam()))}`; return c.back[myFam()] ? 'Paid back' : money(c.amount); };
// Costs still owed first, then newest first; the first few, then View all (CLAUDE.md 4.7).
const COST_SHOW = 4;
const costOpen = (c) => (c.paidBy === myFam() ? Object.keys(c.back).some((f) => costOwes(c, f) > 0) : c.back[myFam()] === false && costOwes(c, myFam()) > 0);
const costsAll = () => COSTS.filter(costMine).sort((a, b) => costOpen(b) - costOpen(a) || b.date.localeCompare(a.date));
const costLine = (c) => row({ icon: 'split', tint: 't-gold', name: esc(c.what), sub: `${dayShort(c.date)} · ${c.paidBy === myFam() ? 'You paid' : esc(famName(c.paidBy))}`, end: `<span class="stack">${costEnd(c)}</span>`, attrs: `data-go="cost" data-id="${c.id}"`, chev: true });
SCREENS.allCosts = () => { const all = costsAll(), n = (S.costPages || 1) * 6; return bar('All shared costs', '', { back: true }) + `<main class="screen">
  <div class="card flush">${all.slice(0, n).map(costLine).join('')}</div>
  ${all.length > n ? `<button class="btn quiet" data-act="costMore">Show ${Math.min(6, all.length - n)} more</button>` : ''}
</main>`; };
SCREENS.costs = () => (elsewhere() ? bar('Shared costs', 'split', { back: S.stack.length > 0, actions: act('walletSettings', 'gear', 'Wallet settings') }) : bar('Shared costs', '', { back: true })) + `<main class="screen">
  ${cur().housing === 'together' ? `${sec('Our stay')}<div class="card flush">${row({ icon: 'bed', tint: 't-blue', name: esc(STAY.name), sub: nextPaymentText(), attrs: 'data-go="stay"', chev: true })}</div>` : ''}
  ${costsAll().length > COST_SHOW ? sec('Costs', 'View all', 'data-go="allCosts"') : sec('Costs')}
  <div class="card flush">${costsAll().slice(0, COST_SHOW).map(costLine).join('') || '<div class="empty">No shared costs</div>'}</div>
  ${(() => { const all = minor() ? [] : paidForOf(myFam()); const list = S.giftMore ? all : all.slice(0, 3);
    const body = all.length ? `<div class="X">${list.map((g) => row({ icon: 'gift', tint: 't-gold', name: esc(g.what), sub: `${dayShort(g.date)} · ${esc(g.who)}`, end: `<span class="stack">${giftOwes(g) ? `You owe ${money(g.amount)}` : g.repay ? 'Paid back' : g.amount ? `Gift ${money(g.amount)}` : 'Gift'}</span>`, attrs: `data-act="gift" data-id="${g.id}"`, chev: true })).join('')}</div>${all.length > list.length ? `<button class="btn quiet" data-act="giftMore">Show ${all.length - list.length} more</button>` : ''}` : ''; return !all.length ? '' : elsewhere() ? `<div class="card">${fold('paidFor', 'Paid for you', all.length, body.replace('class="X"', 'class="flush"'))}</div>` : sec('Paid for you') + body.replace('class="X"', 'class="card flush"'); })()}
  ${elsewhere() && isFull() ? ((ks) => (ks.length ? `<div class="card flush">${row({ icon: 'wallet', tint: 't-gold', name: "Kids' Feast money", sub: ks.map((k) => `${esc(k.name)} ${money(kidLeft(k.id))}`).join(' · '), attrs: ks.length === 1 ? `data-go="kidmoney" data-id="${ks[0].id}"` : 'data-go="kidsmoney"', chev: true })}</div>` : ''))(famMembers(myFam()).filter((m) => isMinor(m))) : ''}
  ${minor() ? '' : linked() ? lifeBtn() : `<div class="btns two"><button class="btn" data-act="addGift">${ic('gift')} Paid for you</button><button class="btn main" data-act="addCost">${ic('plus')} Add shared cost</button></div>`}
</main>`;
// The family that paid gets Paid back and I'll cover it under each family that owes. Only the two families see that a
// share was covered; everyone else in the group sees Settled (decision 155).
const costRow = (c, f, share) => { const payer = c.paidBy === myFam(), mine = f === myFam(), full = allCovered(c, f), some = !full && coveredBy(c, f).length > 0 && (payer || mine), owes = costOwes(c, f);
  const line = full && (payer || mine) ? (payer ? 'Covered by your family' : `Covered by ${famName(c.paidBy)}`) : some ? `${coverNames(c, f)} covered · share ${money(share)}` : (c.heads || {})[f] || FAMS[f] ? familyLine((c.heads || {})[f] || famHeads(f, c.date)) : '';
  const btns = c.back[f] || full || isKid() || isTeen() ? '' : payer ? `<div class="btns two" style="padding:0 .9rem .8rem"><button class="btn" data-act="paidBack" data-id="${c.id}" data-f="${f}">Paid back</button><button class="btn" data-act="cover" data-id="${c.id}" data-f="${f}">I'll cover it</button></div>` : mine ? `<div class="btns" style="padding:0 .9rem .8rem"><button class="btn" data-act="paidBack" data-id="${c.id}" data-f="${f}">Paid back</button></div>` : '';
  const end = c.back[f] ? '<span class="tag green">Paid back</span>' : full ? `<span class="tag green">${payer || mine ? 'Covered' : 'Settled'}</span>` : btns ? '' : '<span class="tag muted">Owes</span>';
  return `${btns ? '<div class="costrow">' : ''}<div class="row" style="cursor:default${btns ? ';border:0' : ''}"><span class="avatar">${initials(famName(f))}</span><span class="txt"><span class="name">${esc(famName(f))}</span><span class="sub">${esc(line)}</span></span><span class="end">${money(some ? owes : share)}</span>${end}</div>${btns ? `${btns}</div>` : ''}`; };
SCREENS.cost = (id) => { const c = COSTS.find((x) => x.id === id); if (!c) return SCREENS.costs(); const sh = costShares(c); return bar(c.what, '', { back: true }) + `<main class="screen">
  <div class="card"><div style="display:flex;justify-content:space-between;gap:.5rem"><b style="font-size:var(--text-lg)">${esc(c.what)}</b><b style="font-size:var(--text-lg)">${money(c.amount)}</b></div><div class="sub" style="color:var(--muted);font-size:var(--text-sm)">${c.where ? `${esc(c.where)} · ` : ''}${dayShort(c.date)} · Paid by ${esc(famName(c.paidBy))} · ${splitText(c)}</div></div>
  <div class="card flush">${(c.fams || GROUP.fams).filter((f) => f !== c.paidBy && (!c.stay || f in c.back) && (!c.friend || c.paidBy === myFam() || f === myFam())).map((f) => costRow(c, f, sh[f])).join('')}</div>
</main>`; };
// The place that is already the stay shows Our stay instead of Make this our stay (Jen, Dec 5).
// Changing a group stay that already has payments (Jen, Dec 5; decision 116).
const stayChanging = () => cur().housing === 'together' && !!STAY.place && STAY.payments.length > 0;
const STAY_FATE = [['refunded', 'Refunded'], ['moves', 'Moves to the new stay'], ['kept', 'Not refunded']];
const curStayPlace = () => (cur().housing === 'together' ? STAY.place : (OWN_STAYS[myFam()] || {}).place);
const nextPaymentText = () => { const n = STAY.payments.find((p) => !p.paidOn); return n ? `${n.what} ${money(n.amount)} due ${dayShort(n.due)}` : ((left) => (left > 0 ? `${money(left)} left to pay` : 'Paid in full'))(Math.round((stayBooked() - STAY.payments.reduce((t, p) => t + p.amount, 0)) * 100) / 100); };

// Each family's share has its own page, so Our stay stays under 1150px (CLAUDE.md 4.7).
const staySplitText = () => `${splitText({ ...STAY.split })} · ${cur().fams.length} families`;
SCREENS.stayShare = () => { const total = stayBooked(), sh = staySplit(STAY.split, total), own = COSTS.filter((c) => c.stay); return bar("Each family's share", '', { back: true }) + `<main class="screen">
  <div class="card"><div style="display:flex;justify-content:space-between;gap:.5rem"><b style="font-size:var(--text-lg)">${esc(STAY.name)}</b><b style="font-size:var(--text-lg)">${money(total)}</b></div><div class="sub" style="color:var(--muted);font-size:var(--text-sm)">${staySplitText()}</div></div>
  <div class="card flush">${cur().fams.map((f) => { const to = {}; let owed = 0; own.forEach((c) => { if (f in c.back) to[c.paidBy] = (to[c.paidBy] || 0) + costSeen(c, f); if (c.paidBy === f) Object.keys(c.back).forEach((g) => { owed += costSeen(c, g); }); });
    const lines = [...Object.entries(to).filter(([, n]) => n > 0).map(([g, n]) => `Owes ${famName(g)} ${money(n)}`), owed ? `Is owed ${money(owed)}` : ''].filter(Boolean); return row({ avatar: initials(famName(f)), name: esc(famName(f)), sub: lines.map(esc).join('<br>') || 'Nothing owed', end: money(sh[f] || 0) }); }).join('')}</div>${isFull() ? `<button class="btn" data-act="stayShares">Change split</button>` : ''}
</main>`; };
SCREENS.stay = () => {
  if (cur().housing !== 'together') {
    const s = OWN_STAYS[myFam()], pl = placeById(s.place);
    return bar('Our stay', '', { back: true }) + `<main class="screen"><div class="card"><b style="font-size:var(--text-lg)">${esc(s.name)}</b><div>${dayShort(TRIP[0])} – ${dayShort(TRIP[TRIP.length - 1])}</div><div>Confirmation ${esc(s.confirm)}</div><span class="tag">${esc(famName(myFam()))}</span></div>
    <div class="card flush">${row({ icon: pl.icon, tint: pl.tint, name: esc(pl.name), sub: placeLine(pl), attrs: `data-go="place" data-id="${pl.id}"`, chev: true })}</div>
    ${sec('Where the group is staying')}<div class="card flush">${cur().fams.filter((f) => f !== myFam()).map((f) => row({ avatar: initials(famName(f)), name: esc(famName(f)), sub: esc(OWN_STAYS[f].name) })).join('')}</div></main>`;
  }
  const paid = STAY.payments.filter((p) => p.paidOn).reduce((t, p) => t + p.amount, 0);
  const total = stayBooked();
  return bar('Our stay', '', { back: true }) + `<main class="screen">
  ${STAY.changed ? `<div class="card alert">${ic('bell')}<b>Changed by ${esc(PEOPLE[STAY.changed.by].name)} · was ${esc(STAY.changed.from)}</b></div>` : ''}
  <div class="card"><b style="font-size:var(--text-lg)">${esc(STAY.name)}</b><div>${dayShort(STAY.checkIn)} – ${dayShort(STAY.checkOut)}</div>${STAY.confirm ? `<div>Confirmation ${esc(STAY.confirm)}</div>` : ''}<div><span class="tag">Our group</span> ${info('housing')}</div>${STAY.setBy ? `<div class="sub" style="color:var(--muted);font-size:var(--text-sm)">Stay set by ${esc(PEOPLE[STAY.setBy].name)}</div>` : ''}
  <div class="split"><div><div class="label">Total</div><div class="big" style="font-size:var(--text-xl)">${money(total)}</div></div><i></i><div><div class="label">Paid</div><div class="big" style="font-size:var(--text-xl)">${money(paid)}</div></div></div>
  <div class="progress"><span style="width:${Math.round((paid / total) * 100)}%"></span></div></div>
  ${sec('Payments')}
  <div class="card flush">${STAY.payments.map((p) => row({ icon: p.paidOn ? 'check' : 'clock', tint: p.paidOn ? 't-green' : 't-gold', name: `${p.what} · ${money(p.amount)}`, sub: p.paidOn ? `Paid by ${esc(famName(p.paidBy))} · ${dayShort(p.paidOn)}` : `Due ${dayShort(p.due)}`, end: p.paidOn || minor() ? '' : '<span class="tag gold">Mark paid</span>', attrs: minor() ? '' : `data-act="payStay" data-id="${p.id}"`, chev: !!p.paidOn && !minor() })).join('')}</div>
  <div class="card flush">${row({ icon: 'split', tint: 't-gold', name: "Each family's share", sub: staySplitText(), attrs: 'data-go="stayShare"', chev: true })}</div>
  <div class="card flush">${(() => { const pl = placeById(STAY.place); return row({ icon: 'bed', tint: 't-blue', name: esc(pl.name), sub: placeLine(pl), attrs: `data-go="place" data-id="${pl.id}"`, chev: true }); })()}</div>
</main>`;
};

SCREENS.kidsmoney = () => { const kids = famMembers(myFam()).filter((m) => isMinor(m)); return bar("Kids' Feast money", '', { back: true, actions: info('kidwallet') }) + `<main class="screen"><div class="card flush">${kids.map((k) => row({ avatar: initials(k.name), name: esc(k.name), sub: `${money(kidLeft(k.id))} left of ${money(kidIn(k.id))}`, attrs: `data-go="kidmoney" data-id="${k.id}"`, chev: true })).join('')}</div></main>`; };
SCREENS.kidmoney = (id) => {
  const k = PEOPLE[id];
  return bar(`${k.name}'s Feast money`, '', { back: true }) + `<main class="screen">
  <div style="text-align:center;font-weight:700;color:var(--muted);font-size:var(--text-sm)">${ic('lock')} ${esc(k.name)} and full-access adults ${info('kidwallet')}</div>
  <div class="card" style="align-items:center">${jar(kidLeft(id), kidIn(id))}<div class="big">${money(kidLeft(id))}</div><div class="sub" style="color:var(--muted)">left of ${money(kidIn(id))}</div></div>
  <div class="card flush">${KIDMONEY[id].map((m, i) => [m, i]).sort((a, b) => b[0].date.localeCompare(a[0].date)).map(([m, i]) => row({ icon: m.kind === 'in' ? 'cash' : kidCat(m.cat)[1], tint: m.kind === 'in' ? 't-green' : kidCat(m.cat)[2], name: m.kind === 'in' ? inName(m) : esc(m.note || m.cat), sub: [m.where ? esc(m.where) : '', dayShort(m.date)].filter(Boolean).join(' · '), end: money(m.kind === 'in' ? m.amount : -m.amount, true), attrs: `data-act="kidEntry" data-id="${id}" data-i="${i}"`, chev: true })).join('')}</div>
  <button class="btn main" data-act="giveKid" data-id="${id}">${ic('plus')} Add Feast money</button>
</main>`;
};
const jar = (left, total) => { const f = total ? Math.max(0, Math.min(1, left / total)) : 0; const h = 70 * f; return `<svg class="jar" viewBox="0 0 70 90"><rect x="18" y="2" width="34" height="8" rx="2" fill="#C99A12"/><path d="M14 12 h42 a6 6 0 0 1 6 6 v62 a8 8 0 0 1 -8 8 h-38 a8 8 0 0 1 -8 -8 v-62 a6 6 0 0 1 6 -6z" fill="#FCF1CF" stroke="#1B3A6B" stroke-width="2.5"/><clipPath id="jc"><path d="M14 12 h42 a6 6 0 0 1 6 6 v62 a8 8 0 0 1 -8 8 h-38 a8 8 0 0 1 -8 -8 v-62 a6 6 0 0 1 6 -6z"/></clipPath><rect clip-path="url(#jc)" x="8" y="${88 - h}" width="54" height="${h}" fill="#F2C230"/></svg>`; };

SCREENS.group = (id) => {
  if (id) S.grp = id; else if (!myGroups().some((x) => x.id === S.grp)) S.grp = myGroups()[0].id;
  const g = cur();
  const org = isOrg();
  return bar(myGroups().length > 1 ? g.short : 'Our group', 'users', { back: true, actions: org ? act('groupSettings', 'gear', 'Group settings') : '' }) + `<main class="screen">
  <div class="card"><b style="font-size:var(--text-lg)">${esc(g.name)}</b><div>${ic('pin')} ${esc(SITE.name)} · ${FEAST.start.slice(0, 4)}</div><div class="sub" style="color:var(--muted)">${g.fams.length} families · Organizer: ${g.organizers.map((o) => esc(PEOPLE[o].name)).join(', ')}</div>
  <div><span class="tag">${g.housing === 'together' ? 'We stay together' : 'Each family books its own'}</span> ${info('housing')}</div></div>
  ${sec('Families')}
  <div class="card flush">${g.fams.map((f) => row({ avatar: initials(famName(f)), name: `${esc(famName(f))}${f === myFam() ? ' (you)' : ''}`, sub: famMembers(f).map((m) => m.name).join(', '), attrs: f === myFam() ? 'data-go="family"' : `data-go="otherFam" data-id="${f}"`, chev: true })).join('')}</div>
  <div class="card flush">${row({ icon: 'bed', tint: 't-blue', name: 'Our stay', sub: g.housing === 'together' ? nextPaymentText() : esc(OWN_STAYS[myFam()].name), attrs: 'data-go="stay"', chev: true })}${row({ icon: 'split', tint: 't-gold', name: 'Shared costs', sub: g.id === 'cm' ? costSummary() : 'None yet', attrs: 'data-go="costs"', chev: true })}</div>
  ${canMessage() ? `<button class="btn" data-go="chat" data-id="g:${g.id}">${ic('chat')} Message the group</button>` : ''}
  ${isFull() ? `<button class="btn main" data-act="inviteGroup">${ic('userPlus')} Invite to the group</button>` : ''}
  ${org || minor() ? '' : `<button class="btn quiet" data-act="confirm" data-msg="Leave ${esc(g.name)}?" data-sub="${g.id === 'cm' ? esc(costSummary()) : ''}" data-ok="Left the group">${ic('door')} Leave group</button>`}
</main>`;
};

SCREENS.groups = () => bar('Groups', 'users', { back: true }) + `<main class="screen">
  <div class="card flush">${myGroups().map((g) => row({ avatar: initials(g.short), name: esc(g.name), sub: `${esc(SITE.short)} · ${g.fams.length} families · Organizer: ${g.organizers.map((o) => esc(PEOPLE[o].name)).join(', ')}`, attrs: `data-go="group" data-id="${g.id}"`, chev: true })).join('')}</div>
  <div>${info('groups')}</div>
  ${isFull() ? `<button class="btn" data-act="toast" data-msg="Type the group's code to join">${ic('plus')} Join another group</button>` : ''}
</main>`;

SCREENS.family = () => {
  const full = isFull();
  const fam = famMembers(myFam());
  return bar(famName(myFam()), 'family', { back: true }) + `<main class="screen">
  <div class="card flush">${fam.map((m) => row({ avatar: initials(m.name), name: `${esc(m.name)}${m.id === S.me ? ' (you)' : ''}`, sub: `${accessText(m)}${GROUP.organizers.includes(m.id) ? ' · Group organizer' : ''}${isMinor(m) ? (m.phone ? ' · Has a phone' : '') : ''}`, attrs: full && m.id !== S.me ? `data-act="member" data-id="${m.id}"` : '', chev: full && m.id !== S.me })).join('')}</div>
  <div>${info('access')}</div>
  ${full ? `${sec('Family code')}<div class="card"><div class="code">${GROUP.familyCode[myFam()] || 'N4RT-6YQB'}</div><div class="sub" style="color:var(--muted);font-size:var(--text-sm)">Works until ${dayShort(addDays(today(), 7))} · 10 people</div><div class="btns"><button class="btn" data-act="sendTo" data-what="the family code">${ic('share')} Send to</button><button class="btn" data-act="toast" data-msg="Code copied">${ic('link')} Copy</button><button class="btn quiet" data-act="toast" data-msg="New code made. The old one no longer works.">New code</button></div></div>
    <button class="btn main" data-act="addMember">${ic('userPlus')} Add someone without an account</button>` : ''}
  <button class="btn quiet" data-act="confirm" data-msg="Leave ${esc(famName(myFam()))}?" data-ok="Left the family">${ic('door')} Leave family</button>
</main>`;
};

SCREENS.otherFam = (f) => {
  const fam = famMembers(f);
  const reach = fam.filter((m) => !isMinor(m) && (typeof m.phone === 'string' || m.email));
  return bar(famName(f), 'family', { back: true }) + `<main class="screen">
  <div class="card flush">${fam.map((m) => row({ avatar: initials(m.name), name: esc(m.name), sub: m.access === 'kid' ? 'Kid' : m.access === 'teen' ? 'Teen' : 'Adult' })).join('')}</div>
  ${reach.map((m) => `${sec(esc(m.name))}<div class="card flush">${typeof m.phone === 'string' ? contactRow('phone', m.phone, [['Call', 'Calls'], ['Text', 'Opens your messages to']]) : ''}${m.email ? contactRow('mail', m.email, [['Email', 'Opens your email to']]) : ''}</div>`).join('')}
  ${minor() ? '' : `<button class="btn main" data-go="chat" data-id="${esc(famChatId(famName(f)))}">${ic('chat')} Message</button>`}
  ${cur().fams.includes(f) && isOrg() ? `<button class="btn quiet" data-act="confirm" data-msg="Remove ${esc(famName(f))} from ${esc(cur().name)}? The group's key changes." data-ok="${esc(famName(f))} removed">${ic('trash')} Remove from the group</button>` : ''}
</main>`;
};

SCREENS.friends = () => {
  const f = myFam();
  return bar('Friends', 'users', { back: true }) + `<main class="screen">
  ${FRIEND_ASKS[f].length && !minor() ? `${sec('Requests')}<div class="card flush">${FRIEND_ASKS[f].map((x) => `<div class="row ask" style="cursor:default"><span class="avatar">${initials(x)}</span><span class="txt"><span class="name">${esc(x)}</span><span class="sub">Want to be friends</span></span><button class="btn" style="min-height:2.4rem;padding:.2rem .8rem" data-act="acceptFriend" data-f="${esc(x)}">Accept</button><button class="btn quiet" style="min-height:2.4rem;padding:.2rem .8rem" data-act="notNow" data-f="${esc(x)}">Not now</button></div>`).join('')}</div>` : ''}
  ${sec('Friends')}
  <div class="card flush">${minor() ? '' : sw(!S.hideFriends.has(f), 'Show friends our activities', '', `data-act="friendsShare" ${isFull() ? '' : 'disabled'} aria-pressed="${!S.hideFriends.has(f)}"`)}${FRIENDS[f].map((x) => row({ avatar: initials(x), name: esc(x), sub: `Going to ${esc(GOING_HERE[x] || SITE.short)}`, attrs: minor() ? '' : `data-go="friendFam" data-id="${esc(x)}"`, chev: !minor() })).join('') || '<div class="empty">No friends yet</div>'}</div>
  ${minor() ? '' : `<div class="btns"><button class="btn" data-act="addFriend">${ic('userPlus')} Add friend</button><button class="btn" data-go="directory">${ic('book')} Directory</button></div>`}
</main>`;
};

SCREENS.directory = () => bar('Directory', 'book', { back: true, actions: info('directory') }) + `<main class="screen">
  <label class="search">${ic('search')}<input placeholder="Search name, congregation, town or site"></label>
  <div class="card flush">${DIRECTORY.map((d, i) => row({ avatar: initials(d.fam), name: esc(d.fam), sub: [d.adults, d.from, d.site].filter(Boolean).map(esc).join(' · '), attrs: `data-go="dir" data-id="${i}"`, chev: true })).join('')}</div>
  ${isFull() ? `<button class="btn main" data-go="listing">${ic('edit')} Our listing</button>` : `<button class="btn main" data-go="listing">${ic('edit')} My listing</button>`}
</main>`;
const contactRow = (icon, v, acts) => `<div class="row" style="cursor:default;flex-wrap:wrap"><span class="sq t-blue">${ic(icon)}</span><span class="txt" style="flex:1 1 7.5rem"><span class="name" style="white-space:nowrap">${esc(v)}</span></span><span style="display:flex;gap:.5rem;margin-left:auto">${acts.map(([l, m]) => `<button class="btn" style="min-height:2.4rem;padding:.2rem .8rem" data-act="toast" data-msg="${esc(m)} ${esc(v)}">${l}</button>`).join('')}</span></div>`;
SCREENS.dir = (i) => {
  const d = DIRECTORY[i];
  const friend = FRIENDS[myFam()].includes(d.fam);
  return bar(d.fam, '', { back: true }) + `<main class="screen"><div class="card" style="align-items:center;text-align:center"><span class="avatar" style="width:4rem;height:4rem;font-size:1.4rem">${initials(d.fam)}</span><b style="font-size:var(--text-lg)">${esc(d.fam)}</b><div>${esc(d.adults)}</div>${d.kids ? `<div class="sub" style="color:var(--muted)">${esc(d.kids)}</div>` : ''}</div>
  <div class="card flush">${[['hall', d.from], ['pin', `Feast: ${d.site}`], ['link', d.link]].filter(([, v]) => v).map(([i2, v]) => row({ icon: i2, name: esc(v) })).join('')}${d.phone ? contactRow('phone', d.phone, [['Call', 'Calls'], ['Text', 'Opens your messages to']]) : ''}${d.email ? contactRow('mail', d.email, [['Email', 'Opens your email to']]) : ''}</div>
  ${friend ? '<span class="tag green" style="align-self:center">Friends</span>' : `<button class="btn main" data-act="askFriend" data-f="${esc(d.fam)}">${ic('userPlus')} Add friend</button>`}</main>`;
};
// A friend family's page (decision 96): who they are, what they listed, Message, Invite to something, Remove friend.
SCREENS.friendFam = (name) => { const d = DIRECTORY.find((x) => x.fam === name) || { fam: name };
  return bar(name, '', { back: true }) + `<main class="screen"><div class="card" style="align-items:center;text-align:center"><span class="avatar" style="width:4rem;height:4rem;font-size:1.4rem">${initials(name)}</span><b style="font-size:var(--text-lg)">${esc(name)}</b>${d.adults ? `<div>${esc(d.adults)}</div>` : ''}${d.kids ? `<div class="sub" style="color:var(--muted)">${esc(d.kids)}</div>` : ''}<span class="tag green">Friends</span></div>
  <div class="card flush">${[['hall', d.from], ['pin', `Going to ${GOING_HERE[name] || d.site || SITE.short}`], ['link', d.link]].filter(([, v]) => v).map(([i2, v]) => row({ icon: i2, name: esc(v) })).join('')}${d.phone ? contactRow('phone', d.phone, [['Call', 'Calls'], ['Text', 'Opens your messages to']]) : ''}${d.email ? contactRow('mail', d.email, [['Email', 'Opens your email to']]) : ''}</div>
  <div class="btns"><button class="btn" data-act="invitePick" data-f="${esc(name)}">${ic('userPlus')} Invite to something</button></div>
  <button class="btn main" data-go="chat" data-id="${esc(famChatId(name))}">${ic('chat')} Message</button>
  <button class="btn quiet" data-act="unfriendAsk" data-f="${esc(name)}">${ic('trash')} Remove friend</button>
</main>`; };
SCREENS.listing = () => {
  const L = MY_LISTING[myFam()] || { on: false };
  const full = isFull();
  const keys = full ? [['names', 'Adults\' names'], ['from', 'Home congregation or town'], ['site', 'This year\'s Feast site'], ['phone', 'My phone number'], ['email', 'My email'], ['link', 'A link'], ['photo', 'Picture'], ['kids', 'Kids\' first names']] : [['names', 'My name'], ['phone', 'My phone number'], ['email', 'My email']];
  return bar(full ? 'Our listing' : 'My listing', '', { back: true, actions: info('directory') }) + `<main class="screen">
  <div class="card flush">${full ? sw(L.on, 'List our family in the directory', '', 'data-act="listing" data-k="on"') : `<div class="row" style="cursor:default"><span class="txt"><span class="name">${L.on ? 'Family is listed' : 'Family is not listed'}</span><span class="sub">Set by a full-access adult</span></span></div>`}</div>
  ${L.on || !full ? `<div class="card flush">${keys.map(([k, l]) => sw(L[k], l, '', `data-act="listing" data-k="${k}"`)).join('')}</div>` : ''}
</main>`;
};

// ---------- Social (decision 86): messages, friends, directory, board, invitations ----------
const chatOther = (id) => id.split(':').slice(2).join(':');
const famKeyByName = (n) => Object.keys(FAMS).find((k) => FAMS[k].name === n);
const chatInfo = (id) => {
  const [k, a] = id.split(':');
  if (k === 'g') { const g = G(a); return { name: g.name, icon: 'users', tint: 't-blue' }; }
  if (k === 'f') return { name: `${famName(a)} (family)`, icon: 'family', tint: 't-green' };
  if (k === 'x') { const n = chatOther(id); return { name: famKeyByName(n) ? famName(famKeyByName(n)) : n, avatar: initials(famKeyByName(n) ? famName(famKeyByName(n)) : n) }; }
  if (k === 'p') { const pl = PLANS.find((x) => x.id === a); return { name: pl.title, icon: slotIcon(pl)[0], tint: slotIcon(pl)[1], sub: `${dayShort(pl.date)} · ${time12(pl.time)}`, over: pl.date < today() }; }
  const o = OPEN.find((x) => x.id === a); return { name: o.title, icon: 'ticket', tint: 't-gold', sub: `${dayShort(o.date)} · ${time12(o.time)}`, over: o.date < today() };
};
// How long a chat is kept (decision 91); its ⓘ says so.
const chatEnds = (id) => { const [k, a] = id.split(':'); const on = (d) => `${dayShort(d)}, ${d.slice(0, 4)}`;
  if (k === 'p' || k === 'o') { const x = k === 'p' ? PLANS.find((y) => y.id === a) : OPEN.find((y) => y.id === a); return `Read only once it's over. Removed from every phone on ${on(addDays(x.date, 30))}.`; }
  if (k === 'g') return `Removed from every phone on ${on(addDays(FEAST.end, 30))}, 30 days after the Feast.`;
  return 'Messages older than 12 months are removed from every phone.'; };
const famChatId = (other) => `x:${myFam()}:${other}`;
const canChatPlan = (p) => (p.vis === 'group' && myGroups().some((g) => g.id === (p.group || 'cm'))) || (p.vis === 'invited' && (p.fam === myFam() || INVITES_IN.some((i) => i.fam === myFam() && i.title === p.title)));
const canChatOpen = (o) => (minor() ? GOING[o.id].has(S.me) : o.host === myFam() || [...GOING[o.id]].some((m) => PEOPLE[m].fam === myFam()));
const myChats = () => {
  if (!canMessage()) return [];
  if (minor()) { // family, group, and plans or open activities they're going to; never other families' chats (decision 90)
    const ids = [...myGroups().map((g) => `g:${g.id}`), `f:${myFam()}`];
    Object.keys(CHATS).forEach((id) => { const [k, a] = id.split(':'); if (k === 'p') { const pl = PLANS.find((x) => x.id === a); if (pl && canChatPlan(pl) && whoOf(pl, myFam()).includes(S.me)) ids.push(id); } if (k === 'o' && GOING[a]?.has(S.me)) ids.push(id); });
    const last = (id) => (CHATS[id] || []).slice(-1)[0];
    return ids.sort((x, y) => ((last(y) || {}).t || 0) - ((last(x) || {}).t || 0));
  }
  const ids = [...myGroups().map((g) => `g:${g.id}`)];
  if (famMembers(myFam()).filter((m) => !isMinor(m)).length > 1) ids.push(`f:${myFam()}`);
  Object.keys(CHATS).forEach((id) => { if (!CHATS[id].length || ids.includes(id)) return; const [k, a] = id.split(':');
    if (k === 'x' && a === myFam()) ids.push(id);
    if (k === 'p') { const pl = PLANS.find((x) => x.id === a); if (pl && canChatPlan(pl)) ids.push(id); }
    if (k === 'o') { const o = OPEN.find((x) => x.id === a); if (o && canChatOpen(o)) ids.push(id); } });
  const last = (id) => (CHATS[id] || []).slice(-1)[0];
  return ids.sort((x, y) => ((last(y) || {}).t || 0) - ((last(x) || {}).t || 0));
};
const msgName = (m) => (m.by ? `${PEOPLE[m.by].name}${PEOPLE[m.by].fam === myFam() ? '' : ` (${famName(PEOPLE[m.by].fam)})`}` : `${m.name} (${m.fam})`);
const unreadCount = () => myChats().filter((id) => UNREAD.has(`${S.me}|${id}`)).length;
const chatRow = (id) => { const c = chatInfo(id); const m = (CHATS[id] || []).slice(-1)[0]; const un = UNREAD.has(`${S.me}|${id}`);
  return row({ icon: c.icon, tint: c.tint, avatar: c.avatar, name: `${un ? '<b>' : ''}${esc(c.name)}${un ? '</b>' : ''}`, sub: m ? `${m.by === S.me ? 'You' : esc(msgName(m).split(' (')[0])}: ${esc(m.words)}` : 'No messages yet', end: un ? '<span class="tag gold">New</span>' : m ? `<small>${esc(m.when)}</small>` : '', attrs: `data-go="chat" data-id="${esc(id)}"`, chev: !un }); };
const savePost = (o) => { close(); const who = `${myName()} ${famName(myFam()).replace(/^The /, '').replace(/s$/, '')}`;
  if (o.id) { Object.assign(POSTS.find((x) => x.id === o.id), { topic: o.topic, title: o.title, words: o.words || '' }); toast('Post saved'); return; }
  POSTS.unshift({ id: 'b' + nextId++, topic: o.topic || 'general', title: o.title, by: who, fam: famName(myFam()), when: 'Just now', words: o.words || '', replies: [], mine: S.me, fresh: true }); if (S.boardTopic && S.boardTopic !== o.topic) S.boardTopic = ''; toast('Posted'); };
SCREENS.social = () => { const list = myChats(); const waiting = INVITES_IN.filter((i) => i.fam === myFam() && !i.ans).length;
  // Social (Jen, Dec 5; decision 117): the site's Facebook group comes first, since that's where people talk; then new messages and new
  // board posts, if any; then tiles, Messages first.
  const un = canMessage() ? unreadCount() : 0, np = newPostCount();
  return bar('Social', 'chat') + `<main class="screen">
  ${SITE.facebook ? `<div class="card flush">${row({ icon: 'users', tint: 't-blue', name: 'Feast Facebook group', sub: esc(SITE.name), attrs: 'data-act="toast" data-msg="Opens the Facebook group"', end: ic('external') })}${row({ icon: 'hall', tint: 't-blue', name: 'Announcements', sub: 'COGWA Events app', attrs: 'data-act="toast" data-msg="Opens COGWA Events, or its store page if not installed"', end: ic('external') })}</div>` : ''}
  ${un || np ? `<div class="card flush">${un ? row({ icon: 'chat', tint: 't-gold', name: un === 1 ? '1 new message' : `${un} new messages`, attrs: 'data-go="messages"', chev: true }) : ''}${np ? row({ icon: 'chat', tint: 't-gold', name: np === 1 ? '1 new site board post' : `${np} new site board posts`, attrs: 'data-go="board"', chev: true }) : ''}</div>` : ''}
  <div class="tiles compact">${[...(canMessage() ? [['messages', 'chat', 't-gold', 'Messages', un ? `${un} new` : `${list.length} chats`]] : []), ['friends', 'users', 't-green', 'Friends', FRIENDS[myFam()].length === 1 ? '1 family' : FRIENDS[myFam()].length ? `${FRIENDS[myFam()].length} families` : 'None yet'], ...(minor() ? [] : [['directory', 'book', 't-blue', 'Directory', `${DIRECTORY.length} families`]]), ['board', 'chat', 't-orange', 'Site board', np ? `${np} new` : `${POSTS.length} posts`], ['invites', 'ticket', 't-gold', 'Invitations', waiting ? `${waiting} waiting` : 'None waiting']].map(([r, i, t, n, sub]) => `<button class="tile" data-go="${r}"><span class="sq ${t}">${ic(i)}</span><span>${n}<br><small>${sub}</small></span></button>`).join('')}</div>
</main>`; };
SCREENS.messages = () => bar('Messages', '', { back: true, actions: info('chat') }) + `<main class="screen"><div class="card flush">${myChats().map(chatRow).join('')}</div></main>`;
SCREENS.chat = (id) => { UNREAD.delete(`${S.me}|${id}`); const c = chatInfo(id); const msgs = CHATS[id] || (CHATS[id] = []);
  const mute = S.muted.has(id);
  return bar(c.name, '', { back: true, actions: (c.over ? '' : act('muteChat', mute ? 'bellOff' : 'bell', mute ? 'Unmute' : 'Mute', 0, `data-id="${esc(id)}"`)) + info(`chat:${esc(id)}`) }) + `<main class="screen">
  ${c.sub ? `<div class="sub" style="color:var(--muted);text-align:center">${esc(c.sub)}</div>` : ''}
  <div class="msgs">${msgs.map((m, i) => m.hidden ? '<div class="msg hidden"><span>Hidden by app admin</span></div>' : `<div class="msg ${m.by === S.me ? 'mine' : ''}">${m.by === S.me ? '' : `<span class="by"><span>${esc(msgName(m))}</span><button class="msgmore" data-act="msgMenu" data-id="${esc(id)}" data-i="${i}" aria-label="More">${ic('more')}</button></span>`}<span>${esc(m.words)}</span><small>${esc(m.when)}</small></div>`).join('') || '<div class="empty">No messages yet</div>'}</div>
  ${c.over ? '<div class="note" style="text-align:center">Read only · the activity is over</div>' : `<label class="field"><span>Message</span><textarea class="input" data-input="chat" data-chat="${esc(id)}" maxlength="1000">${esc(S.drafts[id] || '')}</textarea></label><button class="btn main" data-act="sendMsg" data-id="${esc(id)}">${ic('send')} Send</button>`}
</main>`; };
SCREENS.invites = () => { const list = INVITES_IN.filter((i) => i.fam === myFam());
  return bar('Invitations', '', { back: true }) + `<main class="screen"><div class="card flush">${list.map((i) => row({ avatar: initials(i.from), name: `${esc(i.title)}`, sub: `${esc(i.from)} · ${dayShort(i.date)} · ${time12(i.time)}`, end: `<span class="tag ${i.ans ? (i.ans === "Can't" ? 'muted' : 'green') : 'gold'}">${i.ans ? esc(i.ans) : minor() ? 'Waiting for a parent' : 'Answer'}</span>`, attrs: `data-go="invitation" data-id="${i.id}"` })).join('') || '<div class="empty">No invitations</div>'}</div></main>`; };
// An invitation from another family (decision 92): what, who, when, where, your family's own estimate, then the answer.
SCREENS.invitation = (id) => { const i = INVITES_IN.find((x) => x.id === id); const pl = i.place && placeById(i.place); const who = i.who || famMembers(myFam()).map((m) => m.id);
  return bar(i.title, '', { back: true }) + `<main class="screen">
  <div class="card"><div style="display:flex;gap:.7rem;align-items:center"><span class="avatar">${esc(initials(i.from))}</span><div><b style="font-size:var(--text-lg)">${esc(i.title)}</b><div class="sub" style="color:var(--muted)">${dayShort(i.date)} · ${time12(i.time)}</div></div></div>
  <div><span class="tag gold">Host: ${esc(i.from)}</span></div>
  ${pl ? '' : `<div>${ic('pin')} ${esc(i.words)}</div>`}
  ${i.note ? `<div>${esc(i.note)}</div>` : ''}</div>
  ${pl ? `<div class="card flush">${row({ icon: pl.icon, tint: pl.tint, name: esc(pl.name), sub: placeLine(pl), attrs: `data-go="place" data-id="${pl.id}"`, chev: true })}</div>` : ''}
  <div class="btns">${dirBtn(pl ? `${pl.name}, ${SITE.name}` : i.words)}</div>
  ${pl ? ownCost(pl, i.ans === "Can't" ? [] : who, i.date) : '<div class="card"><b>Estimated cost: Free</b></div>'}
  ${sec(`${minor() ? 'Answer' : 'Your answer'}`)}
  ${minor() ? `<div class="card"><span class="tag ${i.ans ? '' : 'muted'}">${i.ans ? esc(i.ans) : 'Waiting for a parent'}</span></div>` : `<div class="seg">${['Going', 'Maybe', "Can't"].map((v) => `<button class="${i.ans === v ? 'on' : ''}" data-act="answerInvite" data-id="${i.id}" data-v="${esc(v)}">${esc(v)}</button>`).join('')}</div>
  ${i.ans && i.ans !== "Can't" ? `<div class="card flush">${row({ icon: 'users', name: `Who's coming from ${esc(famName(myFam()))}`, sub: who.length === famMembers(myFam()).length ? 'Everyone' : names(who), attrs: `data-act="answerInvite" data-id="${i.id}" data-v="${esc(i.ans)}"`, chev: true })}</div>` : ''}`}
</main>`; };

SCREENS.board = () => { POSTS.forEach((p) => NEW_POSTS.delete(`${S.me}|${p.id}`));
  const t = S.boardTopic;
  const list = POSTS.filter((p) => !p.hidden && (!t || p.topic === t));
  return bar(`${SITE.short} board`, 'chat', { back: true, actions: info('board') }) + `<main class="screen">
  <div class="chips"><button class="chip ${!t ? 'on' : ''}" data-act="topic" data-t="">All</button>${TOPICS.map(([id, n, i]) => `<button class="chip ${t === id ? 'on' : ''}" data-act="topic" data-t="${id}">${ic(i)}${n}</button>`).join('')}</div>
  <div class="card flush">${list.map((p) => `<button class="post" data-go="post" data-id="${p.id}"><b>${esc(p.title)}</b><span class="by">${esc(p.by)} · ${esc(p.fam)} · ${p.when} · ${p.replies.length} ${p.replies.length === 1 ? 'reply' : 'replies'}</span></button>`).join('') || '<div class="empty">No posts</div>'}</div>
  ${minor() ? '' : `<button class="btn main" data-act="newPost">${ic('plus')} New post</button>`}
</main>`;
};
SCREENS.post = (id) => {
  const p = POSTS.find((x) => x.id === id);
  return bar(TOPICS.find((t) => t[0] === p.topic)[1], '', { back: true }) + `<main class="screen">
  <div class="card"><b style="font-size:var(--text-lg)">${esc(p.title)}</b><div class="by" style="color:var(--muted);font-size:var(--text-xs)">${esc(p.by)} · ${esc(p.fam)} · ${p.when}</div><p style="margin:0">${esc(p.words)}</p>
  <div class="postacts">${p.mine === S.me ? `${p.fresh ? `<button class="btn quiet" data-act="editPost" data-id="${p.id}">${ic('edit')} Change</button>` : ''}<button class="btn quiet" data-act="deletePost" data-id="${p.id}">${ic('trash')} Delete</button>` : reportBtn('post', p.id)}${isAdmin() && p.mine !== S.me ? `<button class="btn danger" data-act="hidePost" data-id="${p.id}">Hide</button>` : ''}</div></div>
  ${p.replies.length ? sec('Replies') : ''}
  <div class="card flush">${p.replies.map((r, i) => r.hidden ? '<div class="post" style="cursor:default"><p style="color:var(--muted);font-style:italic">Hidden by app admin</p></div>' : `<div class="post" style="cursor:default"><span class="by">${esc(r.by)} · ${esc(r.fam)}</span><p>${esc(r.words)}</p><div class="postacts">${r.mine === S.me ? `<button class="btn quiet" data-act="deleteReply" data-id="${p.id}" data-i="${i}">${ic('trash')} Delete</button>` : reportBtn('post', p.id, i)}${isAdmin() && r.mine !== S.me ? `<button class="btn danger" data-act="hideReply" data-id="${p.id}" data-i="${i}">Hide</button>` : ''}</div></div>`).join('')}</div>
  ${minor() ? '' : `<label class="field"><span>Reply</span><textarea class="input" data-input="reply" maxlength="500">${esc(S.replyText || '')}</textarea></label><button class="btn main" data-act="reply" data-id="${p.id}">Post reply</button>`}
</main>`;
};

// Joins and leaves on your open activity go to the host family's Notifications list only, never the lock screen (decision 136).
const HOST_NEWS = [{ o: 'o2', fam: 'The Ortizes', c: { adults: 2, kids: 2 }, kind: 'join' }, { o: 'o2', fam: 'The Kims', kind: 'leave' }, { o: 'o2', fam: 'The Lees', c: { adults: 2, kids: 3 }, kind: 'join' }];
const notifications = () => {
  const out = [];
  if (isFull()) ASKS.filter((a) => a.fam === myFam() && a.answer === 'waiting').forEach((a) => out.push({ kind: 'ask', a }));
  if (isFull()) KID_INV.filter((q) => q.fam === myFam() && q.answer === 'waiting').forEach((q) => out.push({ kind: 'kidInv', q }));
  if (!minor()) SHARED.filter((w) => w.asked.includes(S.me)).forEach((w) => out.push({ kind: 'walletAsk', w }));
  if (!minor()) SHARED.filter((w) => w.members.includes(S.me)).forEach((w) => w.wants.forEach((id) => out.push({ kind: 'walletWant', w, id })));
  WALLET_NEWS.filter((n) => n.to === S.me).forEach((n) => out.push({ kind: 'walletNews', words: n.words }));
  if (isFull()) FRIEND_ASKS[myFam()].forEach((f) => out.push({ kind: 'friend', f }));
  if (!minor()) INVITES_IN.filter((i) => i.fam === myFam() && !i.ans).forEach((i) => out.push({ kind: 'invite', i }));
  PLANS.filter((p) => p.status && (p.vis === 'group' || (p.vis === 'family' && p.fam === myFam())) && p.status.by !== S.me).forEach((p) => out.push({ kind: 'status', p, go: 'plan' }));
  OPEN.filter((o) => o.status && o.host !== myFam() && [...GOING[o.id]].some((m) => PEOPLE[m].fam === myFam())).forEach((o) => out.push({ kind: 'status', p: o, go: 'open' }));
  if (!minor()) OPEN.filter((o) => o.host === myFam() && HOST_NEWS.some((n) => n.o === o.id)).forEach((o) => out.push({ kind: 'host', o, news: HOST_NEWS.filter((n) => n.o === o.id) }));
  if (!minor()) COSTS.filter((c) => c.paidBy !== myFam() && c.back[myFam()] === false && coveredBy(c, myFam()).length).forEach((c) => out.push({ kind: 'cover', c }));
  if (!minor()) COSTS.filter((c) => c.friend && !cur().fams.includes(c.paidBy) && c.back[myFam()] === false && !coveredBy(c, myFam()).length).forEach((c) => out.push({ kind: 'cost', c }));
  if (STAY.changed && STAY.changed.by !== S.me && cur().housing === 'together' && !minor()) out.push({ kind: 'stay' });
  if (S.me === 'jen' || S.me === 'amy') out.push({ kind: 'letin', who: S.me === 'jen' ? 'Mike' : 'Dan' });
  return out;
};
// The first 6, then Show more, so the page stays under 1150px (CLAUDE.md 4.7).
const NOTIF_SHOW = 6;
SCREENS.notifs = () => { const all = notifications(); const list = S.notifMore ? all : all.slice(0, NOTIF_SHOW); return bar('Notifications', '', { back: true }) + `<main class="screen">
  ${list.map((n) => n.kind === 'ask' ? `<div class="card"><b>${esc(PEOPLE[n.a.kid].name)} asks</b><div>${esc(n.a.words)}</div><div class="sub" style="color:var(--muted)">${[dayShort(n.a.date), time12(n.a.time), n.a.place ? placeById(n.a.place).name : n.a.where].filter(Boolean).map(esc).join(' · ')}</div><div class="btns"><button class="btn main" style="font-size:var(--text)" data-act="answerAsk" data-id="${n.a.id}" data-v="added">Add it</button><button class="btn quiet" data-act="answerAsk" data-id="${n.a.id}" data-v="no">Not this time</button></div></div>`
    : n.kind === 'kidInv' ? (() => { const p = PLANS.find((x) => x.id === n.q.plan); return `<div class="card"><b>${esc(PEOPLE[n.q.kid].name)} wants to invite ${esc(n.q.fams.join(', '))}</b><div>${esc(p.title)}</div><div class="sub" style="color:var(--muted)">${[dayShort(p.date), time12(p.time), p.place ? placeById(p.place).name : p.words].filter(Boolean).map(esc).join(' · ')}</div><div class="btns"><button class="btn main" style="font-size:var(--text)" data-act="answerKidInv" data-id="${n.q.id}" data-v="sent">Send it</button><button class="btn quiet" data-act="answerKidInv" data-id="${n.q.id}" data-v="no">Not this time</button></div></div>`; })()
    : n.kind === 'walletAsk' ? walletAskCard(n.w)
    : n.kind === 'walletWant' ? `<div class="card"><b>${esc(PEOPLE[n.id].name)} asked to join your shared wallet</b><div class="btns two"><button class="btn main" style="font-size:var(--text)" data-act="letWallet" data-id="${n.w.id}" data-m="${n.id}">Let them in</button><button class="btn quiet" data-act="noWalletWant" data-id="${n.w.id}" data-m="${n.id}">Not now</button></div></div>`
    : n.kind === 'walletNews' ? `<div class="card flush">${row({ icon: 'wallet', tint: 't-gold', name: esc(n.words), attrs: 'data-tab="wallet"', chev: true })}</div>`
    : n.kind === 'friend' ? `<div class="card"><b>${esc(n.f)} want to be friends</b><div class="btns"><button class="btn" data-act="acceptFriend" data-f="${esc(n.f)}">Accept</button><button class="btn quiet" data-act="notNow" data-f="${esc(n.f)}">Not now</button></div></div>`
      : n.kind === 'invite' ? `<div class="card flush">${row({ avatar: initials(n.i.from), name: `${esc(n.i.from)} invited you`, sub: `${esc(n.i.title)} · ${dayShort(n.i.date)} · ${time12(n.i.time)}`, attrs: `data-go="invitation" data-id="${n.i.id}"`, chev: true })}</div>`
        : n.kind === 'stay' ? `<div class="card flush">${row({ icon: 'bed', tint: 't-gold', name: `${esc(PEOPLE[STAY.changed.by].name)} changed the stay to ${esc(placeById(STAY.place).name)}`, sub: `Was ${esc(STAY.changed.from)}`, attrs: 'data-go="stay"', chev: true })}</div>`
        : n.kind === 'cost' ? `<div class="card flush">${row({ icon: 'split', tint: 't-gold', name: `${esc(famName(n.c.paidBy))} added a shared cost`, sub: `${esc(n.c.what)} · Your share ${money(costShares(n.c)[myFam()])}`, attrs: `data-go="cost" data-id="${n.c.id}"`, chev: true })}</div>`
        : n.kind === 'cover' ? `<div class="card flush">${row({ icon: 'split', tint: 't-gold', name: `${esc(famName(n.c.paidBy))} covered ${allCovered(n.c, myFam()) ? 'your share' : esc(coverNames(n.c, myFam()))}`, sub: esc(n.c.what), attrs: `data-go="cost" data-id="${n.c.id}"`, chev: true })}</div>`
        : n.kind === 'host' ? (() => { const j = n.news.filter((x) => x.kind === 'join').map((x) => x.fam); const l = n.news.filter((x) => x.kind === 'leave').map((x) => x.fam); const and = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0]); return `<div class="card flush">${row({ icon: 'ticket', tint: 't-gold', name: esc(n.o.title), sub: [j.length ? `${and(j)} joined` : '', l.length ? `${and(l)} can't go anymore` : ''].filter(Boolean).map(esc).join(' · '), attrs: `data-go="open" data-id="${n.o.id}"`, chev: true })}</div>`; })()
        : n.kind === 'status' ? `<div class="card flush">${row({ icon: n.p.status.kind === 'late' ? 'clock' : 'bell', tint: 't-gold', name: esc(statusText(n.p.status)), sub: `${esc(n.p.title)} · ${dayShort(n.p.date)} · ${time12(n.p.time)}${n.go === 'open' ? ` · ${esc(hostName(n.p))}` : ''}`, attrs: `data-go="${n.go}" data-id="${n.p.id}"`, chev: true })}</div>`
        : `<div class="card"><b>${esc(n.who)}'s new phone wants back in</b><button class="btn main" data-act="letIn" data-who="${esc(n.who)}">Review</button></div>`).join('') || '<div class="empty">Nothing new</div>'}
  ${all.length > list.length ? `<button class="btn quiet" data-act="notifMore">Show ${all.length - list.length} more</button>` : ''}
</main>`; };

SCREENS.settings = () => {
  const tiles = isTeen() ? [['profile', 'user', 'My profile', esc(myName())], ['phones', 'key', 'My PIN', 'Change PIN'], ['family', 'family', 'My family', esc(famName(myFam()))], ['group', 'users', 'Our group', `${GROUP.fams.length} families`], ['site', 'hall', 'Feast site', SITE.short], ['past', 'book', 'Past Feasts', `${PAST.length} Feasts`], ['friends', 'userPlus', 'Friends', FRIENDS[myFam()].length === 1 ? '1 family' : `${FRIENDS[myFam()].length} families`], ['alerts', 'bell', 'Alerts', 'On'], ['signout', 'door', 'Sign out', '']]
    : isKid() ? [['phones', 'key', 'My PIN', 'Change PIN'], ['alerts', 'bell', 'Alerts', 'On'], ['signout', 'door', 'Sign out', '']]
    : [['profile', 'user', 'My profile', esc(myName())], ['phones', 'phone', 'Phones', '2 phones'], ['recovery', 'print', 'Recovery sheet', 'Printed'], ['family', 'family', 'My family', esc(famName(myFam()))], [myGroups().length > 1 ? 'groups' : 'group', 'users', myGroups().length > 1 ? 'Groups' : 'Our group', `${myGroups().length > 1 ? `${myGroups().length} groups` : `${GROUP.fams.length} families`}`], ['site', 'hall', 'Feast site', SITE.short], ['past', 'book', 'Past Feasts', `${PAST.length} Feasts`], ['walletSet', 'wallet', 'Wallet', linked() ? 'From Lifehack' : elsewhere() ? 'Shared costs only' : 'Budget, categories'], ['friends', 'userPlus', 'Friends', `${FRIENDS[myFam()].length === 1 ? '1 family' : `${FRIENDS[myFam()].length} families`}`], ['listing', 'book', 'Directory', MY_LISTING[myFam()]?.on ? 'Listed' : 'Not listed'], ['alerts', 'bell', 'Alerts', 'On'], ['linked', 'link', 'Linked apps', linked() ? 'Lifehack' : 'None'], ...(isAdmin() ? [['admin', 'shield', 'App admin', S.me === 'jen' ? 'All sites' : esc(PEOPLE[S.me].coordOf)]] : []), ['signout', 'door', 'Sign out', '']];
  return bar('Settings', 'gear', { back: true }) + `<main class="screen"><div class="tiles">${tiles.map(([k, i, n, s]) => `<button class="tile" data-act="settingsTile" data-k="${k}"><span class="sq t-blue">${ic(i)}</span><span>${n}<br><small>${s}</small></span></button>`).join('')}</div></main>`;
};

// ---------- the kids' version ----------
const KSCREENS = {};
KSCREENS.ktoday = () => {
  const d = S.when === 'before' ? FEAST.start : today();
  const st = feastStatus(today(), FEAST);
  return bar('Today', 'sun', { actions: go('settings', 'gear', 'Settings') }) + `<main class="screen">
  <div class="card" style="text-align:center"><div class="big">${st.big}</div><div class="sub" style="color:var(--muted)">${st.small}</div><div><b>${dayLong(d)}</b></div></div>
  <div class="card flush cal-list" data-day="${d}">${plansOn(d).map(planRow).join('') || '<div class="empty">No plans</div>'}</div>
  ${(() => { // Waiting and answered since yesterday on Today; older answers fold into My asks (Jen, Dec 15; decision 141).
    const all = [...ASKS.filter((a) => a.kid === S.me).map((a) => row({ icon: 'hand', tint: 't-gold', name: esc(a.words), sub: askState(a.answer) })), ...KID_INV.filter((q) => q.kid === S.me).map((q) => row({ icon: 'userPlus', tint: 't-gold', name: esc(kidInvText(q)), sub: askState(q.answer), attrs: `data-go="plan" data-id="${q.plan}"`, chev: true }))];
    const items = [...ASKS.filter((a) => a.kid === S.me), ...KID_INV.filter((q) => q.kid === S.me)];
    const recent = (x) => x.answer === 'waiting' || !x.on || x.on >= addDays(today(), -1);
    const now = all.filter((_, i) => recent(items[i])); const old = all.filter((_, i) => !recent(items[i]));
    return `${now.length ? `<div class="card flush">${now.join('')}</div>` : ''}${old.length ? `<div class="card flush">${fold('kasks', 'My asks', old.length, old.join(''))}</div>` : ''}`; })()}
  ${holyOf(d) && S.when === 'during' ? `<button class="btn" data-act="kidSpend" data-cat="Offering" data-hd="${holyOf(d)}">${ic('wheat')} Offering</button>` : ''}
  <button class="btn main" data-act="addPlan">${me().canEdit ? `${ic('plus')} Add plan` : `${ic('hand')} Ask to add`}</button>
</main>`;
};
KSCREENS.kmoney = () => {
  const k = S.me;
  return bar('My Feast money', 'wallet') + `<main class="screen">
  <div style="text-align:center;font-weight:700;color:var(--muted);font-size:var(--text-sm)">${ic('lock')} Private ${info('kidwallet')}</div>
  <div class="card" style="align-items:center">${jar(kidLeft(k), kidIn(k))}<div class="big">${money(kidLeft(k))}</div><div class="sub" style="color:var(--muted)">left of ${money(kidIn(k))}</div></div>
  <div class="card flush">${[...KIDMONEY[k]].sort((a, b) => b.date.localeCompare(a.date)).map((m) => row({ icon: m.kind === 'in' ? 'cash' : kidCat(m.cat)[1], tint: m.kind === 'in' ? 't-green' : kidCat(m.cat)[2], name: m.kind === 'in' ? inName(m) : esc(m.note || m.cat), sub: [m.where ? esc(m.where) : '', dayShort(m.date)].filter(Boolean).join(' · '), end: money(m.kind === 'in' ? m.amount : -m.amount, true), attrs: `data-act="kidEntry" data-id="${k}" data-i="${KIDMONEY[k].indexOf(m)}"`, chev: true })).join('')}</div>
  <div class="cols"><button class="btn main" data-act="kidSpend">${ic('bag')} I spent money</button><button class="btn" data-act="kidGot">${ic('cash')} I got money</button></div>
</main>`;
};
KSCREENS.kmsg = () => bar('Messages', 'chat', { actions: info('chat') }) + `<main class="screen"><div class="card flush">${myChats().map(chatRow).join('') || '<div class="empty">No messages</div>'}</div></main>`;
KSCREENS.kfeast = () => SCREENS.cal().replace('Group calendar', 'The whole Feast');

// ---------- sheets (pop-up forms) ----------
const SHEETS = {};
const sheetHead = (t) => `<div class="grab"></div><div class="head"><h2>${t}</h2><button class="act" style="color:var(--navy)" data-act="close" aria-label="Close">${ic('x')}</button></div>`;
// A shared form fills in what the page it came from showed (decision 85).
const slotFor = (id) => { const pl = id && placeById(id); return !pl ? 'Other' : pl.kind !== 'eat' ? 'Other' : pl.cat === 'Breakfast' ? 'Breakfast' : 'Lunch'; };
// The place the form opened with is listed first; the order then stays put while picking, so a tap never moves the list (CLAUDE.md 4.6).
const whereList = (id, slot, picked) => { const pl = id && placeById(id); const pool = PLACES.filter((p) => (slot === 'Other' ? p.kind === 'do' : p.kind === 'eat') && p.id !== id); const list = (pl ? [pl, ...pool] : pool).slice(0, 4); const pk = picked && placeById(picked); return pk && !list.includes(pk) ? [...list.slice(0, 3), pk] : list; };
const expenseCat = (p) => { const pl = p.place && placeById(p.place); return ['Breakfast', 'Lunch', 'Dinner'].includes(p.slot) || pl?.kind === 'eat' ? 'Food' : pl?.kind === 'stay' ? 'Lodging' : pl?.kind === 'do' ? 'Entertainment' : p.title.startsWith('Drive') ? 'Travel' : 'Other'; };
SHEETS.addPlan = (o) => {
  // Editing off: a family plan goes to a parent as an ask; Just me saves straight away (the kid always keeps their own plans).
  const slot = o.slot || slotFor(o.place);
  const vis = o.vis || 'family';
  const ask = minor() && !me().canEdit && vis !== 'me';
  const visOpts = minor() ? [['me', 'Just me'], ['family', 'My family']] : [['me', 'Just me'], ['family', 'My family'], ...(myGroups().length > 1 ? myGroups().map((g) => [`group:${g.id}`, g.short]) : [['group', 'Our group']]), ['invited', 'Invited']];
  const visOn = (v) => v === vis || (vis === 'group' && v === `group:${o.group || 'cm'}`) || (v === 'group' && vis.startsWith('group:'));
  return sheetHead(ask ? 'Ask to add' : o.id ? 'Change plan' : 'Add plan') + `
  <div class="field"><span>Day</span><div class="days">${TRIP.map((x) => `<button class="day ${x === (o.date || S.day || dayDefault()) ? 'on' : ''}" data-act="sheetSet" data-k="date" data-v="${x}"><span>${dowShort(x)}</span><b>${monthDay(x)}</b></button>`).join('')}</div></div>
  <div class="field"><span>What</span><div class="chips" style="flex-wrap:wrap">${ADD_WHAT.map((s) => `<button class="chip ${slot === s ? 'on' : ''}" data-act="pickSlot" data-v="${s}">${s}</button>`).join('')}</div></div>
  ${slot === 'Church activity' && !o.id ? churchPick(o) : `<div class="cols"><label class="field sub"><span>Start</span><input class="input" type="time" data-sheet="time" ${o.timeSet ? '' : 'data-fresh'} value="${esc(o.time || SLOT_TIME[slot] || '12:30')}"></label><label class="field sub"><span>End (optional)</span><input class="input" type="time" data-sheet="until" value="${esc(o.until || '')}"></label></div>
  <div class="card flush">${tick(!!o.approx, 'Start time is approximate', '', 'data-act="approx"')}</div>
  <div class="field"><span>Where</span><div class="card flush">${whereList((o.placeFirst === undefined ? (o.placeFirst = o.place || '') : o.placeFirst), slot, o.place).map((p) => tick(o.place === p.id, esc(p.name), placeLine(p), `data-act="pickPlace" data-v="${p.id}"`, true)).join('')}</div><input class="input" placeholder="Or type a place" data-sheet="words" value="${esc(o.words || '')}"></div>`}
  ${slot === 'Church activity' ? '' : `<div class="field"><span>Who sees it ${info('vis')}</span>${visOpts.length > 4 ? `<div class="chips" style="flex-wrap:wrap">${visOpts.map(([v, l]) => `<button class="chip ${visOn(v) ? 'on' : ''}" data-act="sheetSet" data-k="vis" data-v="${v}">${esc(l)}</button>`).join('')}</div>` : `<div class="seg">${visOpts.map(([v, l]) => `<button class="${visOn(v) ? 'on' : ''}" data-act="sheetSet" data-k="vis" data-v="${v}">${l}</button>`).join('')}</div>`}</div>`}
  ${vis === 'me' ? '' : `<div class="field"><span>Who's going</span><div class="chips" style="flex-wrap:wrap">${whoChips(o)}</div></div>`}
  ${slot === 'Church activity' && !o.id ? '' : `<label class="field"><span>Note</span><input class="input" maxlength="200" placeholder="Optional" data-sheet="note" value="${esc(o.note || '')}"></label>`}
  ${o.id && o.vis !== 'me' && !ask ? `<label class="field"><span>Note to everyone ${info('notice')}</span><input class="input" maxlength="100" placeholder="Optional" data-sheet="notice" value="${esc(o.notice || '')}"></label>` : ''}
  <button class="btn main" data-act="savePlan">${ask ? 'Send to a parent' : 'Save'}</button>`;
};
// Add plan (decisions 106, 107): no Services (they're on every calendar from the site's schedule). Meals start at a usual time until you set one;
// Church activity lists that day's church activities, and picking one marks Who's going as going on it, at the schedule's time and place.
const ADD_WHAT = ['Breakfast', 'Lunch', 'Dinner', 'Church activity', 'Other'];
const SLOT_TIME = { Breakfast: '08:00', Lunch: '12:00', Dinner: '18:00', Other: '12:30' };
const churchPick = (o) => { const d = o.date || S.day || dayDefault(); const list = CHURCH.filter((a) => a.date === d); if (!list.some((a) => a.id === o.church)) o.church = list.length === 1 ? list[0].id : ''; return `<div class="field"><span>Church activity</span><div class="card flush">${list.map((a) => tick(o.church === a.id, esc(a.title), `${a.during ? 'During services' : time12(a.time)} · ${esc(a.where)} · ${esc(a.forWho)}`, `data-act="sheetSet" data-k="church" data-v="${a.id}"`, true)).join('') || '<div class="empty">No church activity this day</div>'}</div></div>`; };
const whoChips = (o) => { const fam = famMembers(myFam()); const picked = o.whoPick || fam.map((m) => m.id); return `<button class="chip ${picked.length === fam.length ? 'on' : ''}" data-act="whoAll">Everyone</button>${fam.map((m) => `<button class="chip ${picked.includes(m.id) ? 'on' : ''}" data-act="whoOne" data-m="${m.id}">${esc(m.name)}</button>`).join('')}`; };
SHEETS.cancelPlan = (o) => sheetHead(o.open ? 'Cancel activity' : 'Cancel plan') + `<label class="field"><span>Note to everyone</span><input class="input" maxlength="100" placeholder="Optional" data-sheet="notice"></label><button class="btn danger" data-act="cancelPlanGo">${o.open ? 'Cancel activity' : 'Cancel plan'}</button>`;
SHEETS.inviteWho = (o) => sheetHead(`Who's coming from ${esc(famName(myFam()))}`) + `<div class="chips" style="flex-wrap:wrap">${whoChips(o)}</div><button class="btn main" data-act="saveInviteWho">Send ${esc(o.v)}</button>`;
SHEETS.pickWho = (o) => sheetHead(`Who's going from ${famName(myFam())}`) + `<div class="chips" style="flex-wrap:wrap">${whoChips(o)}</div><button class="btn main" data-act="saveWho">Save</button>`;
SHEETS.late = (o) => sheetHead("I'm running late") + `<div class="field"><span>How late</span><div class="seg">${[5, 10, 15, 30].map((m) => `<button class="${Number(o.mins) === m ? 'on' : ''}" data-act="sheetSet" data-k="mins" data-v="${m}">${m} min</button>`).join('')}</div></div>
  <label class="field"><span>Note</span><input class="input" maxlength="100" placeholder="Optional" data-sheet="note"></label>
  <div class="note">To: ${o.open ? `${o.count} families who joined` : `everyone in ${esc(o.fam ? famName(myFam()) : G(PLANS.find((y) => y.id === o.id)?.group).name)}`}</div>
  <button class="btn main" data-act="sendLate">Send</button>`;
SHEETS.change = (o) => sheetHead('Change of plans') + `<div class="field"><span>What changed</span><div class="seg">${[['time', 'New time'], ['place', 'New place'], ['cancel', 'Cancelled']].map(([k, l]) => `<button class="${o.what === k ? 'on' : ''}" data-act="sheetSet" data-k="what" data-v="${k}">${l}</button>`).join('')}</div></div>
  ${o.what === 'time' ? `<label class="field"><span>New time</span><input class="input" type="time" value="${o.time}" data-sheet="time"></label>` : o.what === 'place' ? `<label class="field"><span>New place</span><input class="input" placeholder="A place or meeting spot" data-sheet="place"></label>` : ''}
  <label class="field"><span>Note</span><input class="input" maxlength="100" placeholder="Optional" data-sheet="note"></label>
  <div class="note">To: ${o.open ? `${o.count} families who joined` : `everyone in ${esc(o.fam ? famName(myFam()) : G(PLANS.find((y) => y.id === o.id)?.group).name)}`}</div>
  <button class="btn main" data-act="sendChange">Send</button>`;
// Each family picks its Feast site; a full-access adult changes it for everyone in the family (decision 72).
SHEETS.changeSite = () => sheetHead('Feast site') + `<div class="card flush">${COORD_SITES.map((x) => row({ icon: 'hall', tint: 't-blue', name: esc(x.site), sub: x.site === SITE.name ? `${esc(famName(myFam()))} · current` : '', end: x.site === SITE.name ? ic('check') : '', attrs: x.site === SITE.name ? '' : `data-act="confirm" data-msg="${esc(`Change ${famName(myFam())}'s Feast site to ${x.site}?`)}" data-ok="${esc(`Feast site: ${x.site}`)}"` })).join('')}</div>`;
// Make this our stay (decision 77): the hotel filled in, dates default to the trip, one Save opens Our stay.
const splitFields = (o) => { const sh = costSplit(costAmt(o), o.fams, o.how, o.kidShare, o.amts, o.date), left = costLeft(o);
  return `<div class="field"><span>Split</span><div class="seg">${[['people', 'By people'], ['even', 'Even'], ['amounts', 'By amounts']].map(([v, l]) => `<button class="${o.how === v ? 'on' : ''}" data-act="sheetSet" data-k="how" data-v="${v}">${l}</button>`).join('')}</div></div>
  ${o.how === 'people' ? `<div class="field"><span>Kids count as</span><div class="seg">${[[1, 'Full'], [0.5, 'Half'], [0, 'Free']].map(([v, l]) => `<button class="${o.kidShare === v ? 'on' : ''}" data-act="costKids" data-v="${v}">${l}</button>`).join('')}</div></div>` : ''}
  <div class="field"><span>Each family's share</span><div class="card flush">${o.fams.map((f) => `<div class="row" style="cursor:default"><span class="txt"><span class="name">${esc(famName(f))}</span><span class="sub">${familyLine(famHeads(f, o.date))}</span></span>${o.how === 'amounts' ? `<input class="input" style="width:6.5rem;flex:none" inputmode="decimal" placeholder="$0" data-camt="${esc(f)}" value="${esc(String((o.amts || {})[f] || ''))}" aria-label="${esc(famName(f))} share">` : `<span class="end" data-share="${f}">${money(sh[f] || 0)}</span>`}</div>`).join('')}</div></div>
  ${o.how === 'amounts' ? `<div class="sub" data-costleft style="font-weight:700;color:${left ? 'var(--danger)' : 'var(--muted)'}">${left || 'Adds up'}</div>` : ''}`; };
SHEETS.stayShares = (o) => { const kept = STAY.payments.filter((p) => p.paidOn && stayCost(p.id) && stayLocked(stayCost(p.id)));
  return sheetHead('Split the stay') + `<div class="card"><div style="display:flex;justify-content:space-between;gap:.5rem"><b>${esc(STAY.name)}</b><b>${money(costAmt(o))}</b></div></div>
  ${splitFields(o)}
  ${kept.length ? `<div class="note">Split not changed: ${esc(andNames(kept.map((p) => p.what)))} ${info('stayKept')}</div>` : ''}
  <button class="btn main" data-act="saveShares" data-savesplit ${o.how === 'amounts' && costLeft(o) ? 'disabled' : ''}>Save</button>`; };
SHEETS.payStay = (o) => { const p = STAY.payments.find((x) => x.id === o.id), c = p.paidOn && stayCost(p.id);
  return sheetHead(p.paidOn ? `Change ${esc(p.what)}` : `Mark ${esc(p.what)} paid`) + `<div class="field"><span>Paid by</span><div class="chips" style="flex-wrap:wrap">${cur().fams.map((f) => `<button class="chip ${o.paidBy === f ? 'on' : ''}" data-act="sheetSet" data-k="paidBy" data-v="${f}">${esc(famName(f))}</button>`).join('')}</div></div>
  <div class="cols"><label class="field"><span>Amount</span><input class="input" inputmode="decimal" placeholder="$0" data-sheet="amount" value="${esc(o.amount)}"></label><label class="field"><span>Date</span><input class="input" type="date" data-sheet="date" value="${esc(o.date)}"></label></div>
  ${c ? `<div class="card flush">${row({ icon: 'split', tint: 't-gold', name: "Each family's share", sub: esc(costEnd(c)), attrs: `data-go="cost" data-id="${c.id}"`, chev: true })}</div>` : ''}
  <button class="btn main" data-act="savePayStay">Save</button>${p.paidOn ? '<button class="btn danger" data-act="unpayStay">Mark not paid</button>' : ''}`; };
SHEETS.stayLog = (o) => sheetHead(shareOf(S.me) && !linked() ? 'Log it in the shared wallet?' : 'Log it in your wallet?') + `<div class="card"><b>Marked paid</b><div>${money(o.amt)} · ${esc(o.what)}</div></div>
  <div class="btns two"><button class="btn quiet" data-act="close">Not now</button><button class="btn main" data-act="logExpense" data-cat="Lodging" data-amt="${o.amt}" data-what="${esc(o.what)}" data-where="${esc(o.where)}" data-date="${o.date}">Log expense</button></div>`;
SHEETS.makeStay = (o) => { const pl = placeById(o.id); const together = cur().housing === 'together'; const v = (k, d) => esc(o[k] ?? d);
  const changing = together && stayChanging() && STAY.place !== o.id; const paidPays = changing ? STAY.payments.filter((x) => x.paidOn) : []; const paidSum = paidPays.reduce((t, x) => t + x.amount, 0); const due = changing ? STAY.payments.filter((x) => !x.paidOn).length : 0;
  return sheetHead(changing ? 'Change our stay' : 'Make this our stay') + `${changing ? `<div class="card alert">${ic('bell')}<b>Your group already has a stay: ${esc(STAY.name)} · ${money(paidSum)} paid of ${money(STAY.total)}${due ? ` · ${due} ${due === 1 ? 'payment' : 'payments'} still due` : ''}</b> ${info('stayChange')}</div>
  ${paidPays.map((x) => `<div class="field"><span>${esc(x.what)} · ${money(x.amount)} · paid by ${esc(famName(x.paidBy))}</span><div class="card flush">${STAY_FATE.map(([k, l]) => tick((o.fate || {})[x.id] === k, l, '', `data-act="stayFate" data-id="${x.id}" data-v="${k}"`, true)).join('')}</div></div>`).join('')}` : ''}<label class="field"><span>Hotel</span><input class="input" data-sheet="name" value="${v('name', pl.name)}"></label>
  <div class="cols"><label class="field sub"><span>Check-in</span><input class="input" type="date" data-sheet="checkIn" value="${v('checkIn', TRIP[0])}"></label><label class="field sub"><span>Check-out</span><input class="input" type="date" data-sheet="checkOut" value="${v('checkOut', TRIP[TRIP.length - 1])}"></label></div>
  <label class="field"><span>Confirmation number</span><input class="input" data-sheet="confirm" value="${v('confirm', '')}"></label>
  <label class="field"><span>Total cost</span><input class="input" inputmode="decimal" placeholder="$0" data-sheet="total" data-costlive value="${v('total', '')}"></label>
  ${together ? `<div class="field"><span>Payments</span>${Array.from({ length: o.pays }, (_, i) => `<div class="paybox"><label class="field sub"><span>What</span><input class="input" data-sheet="pay${i}what" placeholder="Deposit" value="${v(`pay${i}what`, '')}"></label><div class="cols rate pay"><label class="field sub"><span>Amount</span><input class="input" inputmode="decimal" placeholder="$0" data-sheet="pay${i}amount" data-costlive value="${v(`pay${i}amount`, '')}"></label><label class="field sub"><span>Due</span><input class="input" type="date" data-sheet="pay${i}due" value="${v(`pay${i}due`, '')}"></label><button class="btn quiet x" data-act="delPay" data-i="${i}" aria-label="Remove payment">${ic('trash')}</button></div></div>`).join('')}<button class="btn quiet" data-act="addPay">${ic('plus')} New payment</button></div>${splitFields(o)}` : ''}
  <button class="btn main" data-act="saveStay" data-savesplit ${together && o.how === 'amounts' && costLeft(o) ? 'disabled' : ''}>Save</button>`; };
// Alerts on the lock screen (decision 89): messages show "New message · <chat>", never the words; each chat can be muted.
SHEETS.alerts = () => sheetHead('Alerts') + `<div class="card flush">${sw(S.alerts.status, "I'm running late and Change of plans", 'On the lock screen', 'data-act="alertSw" data-k="status"')}${isKid() ? '' : sw(S.alerts.msgs, 'Messages', S.muted.size ? `On the lock screen · ${S.muted.size} muted ${S.muted.size === 1 ? 'chat' : 'chats'}` : 'On the lock screen', 'data-act="alertSw" data-k="msgs"')}</div>`;
SHEETS.svcWhy = (o) => sheetHead(`Why ${PEOPLE[o.m].name} missed it`) + `<div class="chips" style="flex-wrap:wrap">${P_SVC_WHY.map(([k, l]) => `<button class="chip" data-act="svcWhy" data-v="${k}">${l}</button>`).join('')}</div>`;
SHEETS.siteCoords = (o) => { const x = COORD_SITES.find((y) => y.site === o.site); return sheetHead(esc(o.site)) + `${sec('App site coordinators')}<div class="card flush">${x.who.map((w) => `<div class="row" style="cursor:default"><span class="avatar">${initials(w)}</span><span class="txt"><span class="name">${esc(w)}</span></span><button class="btn danger" style="min-height:2.4rem;padding:.2rem .8rem" data-act="removeCoord" data-site="${esc(o.site)}" data-who="${esc(w)}">Remove</button></div>`).join('') || '<div class="empty">No coordinator</div>'}</div><button class="btn main" data-act="nameCoordFor" data-v="${esc(o.site)}">${ic('userPlus')} Name an app site coordinator</button>`; };
SHEETS.nameCoord = (o) => sheetHead('Name an app site coordinator') + `<div class="field"><span>Feast site</span><div class="chips" style="flex-wrap:wrap">${COORD_SITES.map((x) => `<button class="chip ${o.site === x.site ? 'on' : ''}" data-act="sheetSet" data-k="site" data-v="${esc(x.site)}">${esc(x.site)}</button>`).join('')}</div></div>
  <div class="card" style="align-items:center"><b>Coordinator code</b><div class="code" style="width:100%">SC7M-4QXT</div><div class="sub" style="color:var(--muted);font-size:var(--text-sm)">Works once, for 7 days · ${esc(o.site)}</div></div>
  <div class="btns"><button class="btn" data-act="sendTo" data-what="the coordinator code">${ic('share')} Send to</button><button class="btn" data-act="toast" data-msg="Link copied">${ic('link')} Copy link</button></div> ${info('coord')}`;
SHEETS.sendTo = (o) => { const q = (o.q || '').toLowerCase(); const list = contacts().filter((c) => !q || `${c.name} ${c.from}`.toLowerCase().includes(q)); const grp = (w, t) => { const l = list.filter((c) => c.where === w); return l.length ? `${sec(t)}<div class="card flush">${l.map((c) => `<div class="row" style="cursor:default"><span class="avatar">${initials(c.name)}</span><span class="txt"><span class="name">${esc(c.name)}</span><span class="sub">${esc(c.from)}</span></span>${c.phone ? `<button class="btn" style="min-height:2.4rem;padding:.2rem .7rem" data-act="sendVia" data-how="text" data-to="${esc(c.name)}">Text</button>` : ''}${c.email ? `<button class="btn" style="min-height:2.4rem;padding:.2rem .7rem" data-act="sendVia" data-how="email" data-to="${esc(c.name)}">Email</button>` : ''}</div>`).join('')}</div>` : ''; };
  return sheetHead(`Send ${o.what}`) + `<div style="display:flex;gap:.4rem;align-items:center"><label class="search" style="flex:1">${ic('search')}<input data-sheet="q" placeholder="Search names"></label>${info('sendto')}</div>${grp('family', 'My family')}${grp('group', 'Our group')}${grp('directory', 'Directory')}<label class="field"><span>Or type a phone or email</span><input class="input" inputmode="email"></label><button class="btn main" data-act="sendVia" data-how="typed" data-to="">Send</button>`; };
SHEETS.profile = () => sheetHead('My profile') + `<label class="field"><span>Name</span><input class="input" value="${esc(myName())}"></label>
  <label class="field"><span>Phone ${info('contact')}</span><input class="input" inputmode="tel" value="${esc(me().phone || '')}" placeholder="Optional"></label>
  <label class="field"><span>Email for contact</span><input class="input" inputmode="email" value="${esc(me().email || '')}" placeholder="Optional"></label>
  <button class="btn main" data-act="toastClose" data-msg="Profile saved">Save</button>`;
SHEETS.logExpense = (o) => sheetHead(o.eid ? 'Change expense' : 'Log expense') + `
  <div class="amount">${money(Number(o.amt || 0))}</div>
  <div class="numpad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'].map((k) => `<button data-act="pad" data-k="${k}">${k}</button>`).join('')}</div>
  <div class="field"><span>Category</span><div class="chips" style="flex-wrap:wrap">${[...cats(), [UNCAT, 'wallet']].map(([c, i]) => `<button class="chip ${o.cat === c ? 'on' : ''}" data-act="sheetSet" data-k="cat" data-v="${esc(c)}">${ic(i)}${esc(c)}</button>`).join('')}</div></div>
  ${holyPick(o)}
  ${whatWhere(o)}
  ${(o.eid || o.showDate) && !(o.plan && o.cat !== 'Offering') ? `<label class="field"><span>Date</span><input class="input" type="date" data-sheet="date" value="${esc(o.date)}"></label>` : ''}
  ${receiptBox(o)}
  <button class="btn main" data-act="saveExpense">Save</button>
  ${(() => { const p = o.plan && PLANS.find((x) => x.id === o.plan); return p && !o.eid && canSplit(p) ? `<button class="btn wide" data-act="splitExpense">${ic('split')} Split with other families</button>` : ''; })()}`;
SHEETS.kidSpend = (o) => sheetHead('I spent money') + `
  <div class="amount">${money(Number(o.amt || 0))}</div>
  <div class="numpad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'].map((k) => `<button data-act="pad" data-k="${k}">${k}</button>`).join('')}</div>
  <div class="kidcats-box"><div class="tiles kidcats">${KID_CATS.map(([c, i, t]) => `<button class="tile ${o.cat === c ? 'on' : ''}" data-act="sheetSet" data-k="cat" data-v="${c}"><span class="sq ${t}">${ic(i)}</span>${c}</button>`).join('')}</div></div>
  ${holyPick(o)}
  ${whatWhere(o)}
  ${receiptBox(o)}
  <button class="btn main" data-act="saveKidSpend">Save</button>`;
// The kid logs a gift or their own money (Jen, Dec 15; decision 140). Money from a parent is the parent's to add.
SHEETS.kidGot = (o) => sheetHead('I got money') + `
  <div class="amount">${money(Number(o.amt || 0))}</div>
  <div class="numpad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'].map((k) => `<button data-act="pad" data-k="${k}">${k}</button>`).join('')}</div>
  <div class="field"><span>From</span><div class="seg">${[['gift', 'A gift'], ['own', 'My own']].map(([v, l]) => `<button class="${(o.src || 'gift') === v ? 'on' : ''}" data-act="sheetSet" data-k="src" data-v="${v}">${l}</button>`).join('')}</div></div>
  ${(o.src || 'gift') === 'gift' ? `<label class="field"><span>Gift from</span><input class="input" maxlength="40" placeholder="Name" data-sheet="from" value="${esc(o.from || '')}"></label>` : ''}
  <button class="btn main" data-act="saveKidGot">Save</button>`;
SHEETS.giveKid = (o) => sheetHead(`Add to ${PEOPLE[o.id].name}'s Feast money`) + `
  <div>${slide(costNum(o.amt), KID_MAX, 5, 'data-bud="give"', 'Amount')}<div class="ends"><span>$0</span><span>${money(KID_MAX)}+</span></div></div>
  <label class="field"><span>Amount</span><span class="affix"><b>$</b><input class="input" inputmode="decimal" maxlength="9" data-budbox="give" value="${boxNum(costNum(o.amt))}" placeholder="0"></span></label>
  <div class="field"><span>From</span><div class="seg">${[['me', 'Me'], ['gift', 'A gift'], ['own', 'Their own']].map(([v, l]) => `<button class="${(o.src || 'me') === v ? 'on' : ''}" data-act="sheetSet" data-k="src" data-v="${v}">${l}</button>`).join('')}</div></div>
  ${o.src === 'gift' ? `<label class="field"><span>Gift from</span><input class="input" maxlength="40" placeholder="Name" data-sheet="from" value="${esc(o.from || '')}"></label>` : ''}
  <button class="btn main" data-act="saveGive" data-id="${o.id}">Save</button>`;
SHEETS.invite = (o) => sheetHead('Invite') + `
  <div class="card flush">${FRIENDS[myFam()].map((f) => tick((o.picked || []).includes(f), esc(f), `Going to ${esc(GOING_HERE[f])}`, `data-act="pickFriend" data-f="${esc(f)}"`)).join('')}</div>
  ${minor() ? '' : `<div class="btns"><button class="btn" data-act="toast" data-msg="Link copied">${ic('link')} Copy link</button><button class="btn" data-act="toast" data-msg="Code: R2QM-7HVK">${ic('qr')} Show code</button></div>
  <button class="btn" data-act="sendTo" data-what="the invitation link">${ic('share')} Send to someone outside the app</button>`}
  <button class="btn main" data-act="sendInvite">${minor() ? 'Send to a parent' : 'Send'}</button>`;
SHEETS.newOpen = (o) => sheetHead(o.id ? 'Change open activity' : 'Post an open activity') + `
  <label class="field"><span>What</span><input class="input" placeholder="Beach volleyball" data-sheet="title" value="${esc(o.title || '')}"></label>
  <div class="field"><span>Day</span><div class="days">${TRIP.slice(1, -1).map((x) => `<button class="day ${x === (o.date || addDays(FEAST.start, 3)) ? 'on' : ''}" data-act="sheetSet" data-k="date" data-v="${x}"><span>${dowShort(x)}</span><b>${monthDay(x)}</b></button>`).join('')}</div></div>
  <div class="cols"><label class="field sub"><span>Start</span><input class="input" type="time" data-sheet="time" value="${esc(o.time || '15:00')}"></label><label class="field sub"><span>End (optional)</span><input class="input" type="time" data-sheet="until" value="${esc(o.until || '')}"></label></div>
  <div class="field"><span>Where</span><div class="card flush">${whereList((o.placeFirst === undefined ? (o.placeFirst = o.place || '') : o.placeFirst), 'Other', o.place).map((p) => tick(o.place === p.id, esc(p.name), placeLine(p), `data-act="pickPlace" data-v="${p.id}"`, true)).join('')}</div><input class="input" placeholder="Or type a place" data-sheet="words" value="${esc(o.words || '')}"></div>
  ${ageField(o, 'For:', 'sheetSet')}
  ${costFields(o, o.ages === 'Adults')}
  <label class="field"><span>Limit</span><input class="input" inputmode="numeric" placeholder="No limit" data-sheet="limit" value="${esc(o.limit || '')}"></label>
  <label class="field"><span>Note</span><input class="input" maxlength="200" data-sheet="note" value="${esc(o.note || '')}"></label>
  ${o.id ? `<label class="field"><span>Note to everyone ${info('notice')}</span><input class="input" maxlength="100" placeholder="Optional" data-sheet="notice" value="${esc(o.notice || '')}"></label>` : ''}
  <button class="btn main" data-act="postOpen">${o.id ? 'Save' : 'Post'}</button>`;
// Who an activity is for, in the family (decision 129); ticked ahead when anyone in the family fits.
const actFor = (a) => famMembers(myFam()).filter((m) => fitsAct(m, a));
SHEETS.churchSetup = (o) => { if (!o.picked) o.picked = CHURCH.filter((a) => actFor(a).length).map((a) => a.id); return sheetHead(`Church activities ${info('churchSetup')}`) + `<div class="card flush">${[...CHURCH].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).map((a) => { const f = actFor(a); return tick(o.picked.includes(a.id), esc(a.title), `${dayShort(a.date)} · ${f.length ? esc(f.length === famMembers(myFam()).length ? 'Everyone' : f.map((m) => m.name).join(', ')) : 'No one in your family'}`, `data-act="csTick" data-id="${a.id}" ${f.length ? '' : 'disabled'}`); }).join('')}</div>
  <button class="btn main" data-act="csSave">Save</button>`; };
// Report asks why (decision 132); the same sheet for open activities, board posts and messages.
const reportKey = (kind, id, i) => `${myFam()}|${kind}|${id}|${i ?? ''}`;
const reportBtn = (kind, id, i) => (S.reported.has(reportKey(kind, id, i)) ? `<button class="btn quiet" disabled>${ic('flag')} Reported</button>` : `<button class="btn quiet" data-act="reportAsk" data-kind="${kind}" data-id="${esc(id)}" ${i != null ? `data-i="${i}"` : ''}>${ic('flag')} Report</button>`);
const REPORT_WHY = ['Not appropriate for the Feast', 'Unsafe', 'Spam or selling', 'Other'];
SHEETS.reportWhy = (o) => sheetHead(`Report ${o.what}`) + `<div class="field"><span>Reason ${info('report')}</span><div class="card flush">${REPORT_WHY.map((w) => tick(o.why === w, w, '', `data-act="sheetSet" data-k="why" data-v="${w}"`, true)).join('')}</div></div>
  <label class="field"><span>Note</span><input class="input" maxlength="200" placeholder="Optional" data-sheet="note" value="${esc(o.note || '')}"></label>
  <button class="btn main" data-act="reportSend" ${o.why ? '' : 'disabled'}>Send</button>`;
// The host can remove a family that joined (decision 134); no note goes to them.
SHEETS.joinedMenu = (o) => sheetHead(esc(o.f)) + `<div class="card flush">${row({ icon: 'trash', name: '<span style="color:var(--danger)">Remove</span>', attrs: `data-act="removeJoined" data-id="${o.id}" data-f="${esc(o.f)}"` })}</div>`;
SHEETS.newPost = (o) => sheetHead(o.id ? 'Change post' : 'New post') + `
  <div class="field"><span>Topic</span><div class="chips" style="flex-wrap:wrap">${TOPICS.map(([id, n]) => `<button class="chip ${o.topic === id ? 'on' : ''}" data-act="sheetSet" data-k="topic" data-v="${id}">${n}</button>`).join('')}</div></div>
  <label class="field"><span>Title</span><input class="input" maxlength="80" data-sheet="title" value="${esc(o.title || '')}"></label>
  <label class="field"><span>Post ${info('board')}</span><textarea class="input" maxlength="1000" data-sheet="words">${esc(o.words || '')}</textarea></label>
  <button class="btn main" data-act="postPost">${o.id ? 'Save' : 'Post'}</button>`;
// The first post asks for a one-tap I agree to Jen's house rules (file 07).
SHEETS.houseRules = () => sheetHead('House rules') + `<div class="card"><div>${esc(INFO.board[1])}</div></div><button class="btn main" data-act="agreeRules">I agree</button>`;
// A phone number or street address in a post is held for the poster to confirm (file 07).
SHEETS.holdContact = (o) => sheetHead('Check your post') + `<div class="card"><b>This shows your ${o.what} to everyone at ${esc(SITE.short)}. Post it?</b></div><div class="btns two"><button class="btn quiet" data-act="holdEdit">Change it</button><button class="btn main" style="font-size:var(--text)" data-act="holdPost">Post it</button></div>`;
SHEETS.addFriend = () => sheetHead('Add friend') + `
  <div class="card" style="align-items:center"><b>Your friend code</b>${qrSvg()}<div class="code" style="width:100%">FR8K-27QD</div></div>
  <label class="field"><span>Their friend code</span><input class="input" placeholder="XXXX-XXXX" style="text-transform:uppercase"></label>
  <div class="btns"><button class="btn" data-act="toast" data-msg="Camera opens to scan">${ic('qr')} Scan</button><button class="btn" data-act="sendTo" data-what="your friend link">${ic('link')} Send a link</button></div>
  <button class="btn main" data-act="sendFriend">Send request</button>`;
SHEETS.member = (o) => {
  const m = PEOPLE[o.id];
  return sheetHead(m.name) + `<div class="sub" style="color:var(--muted)">${accessText(m)}</div>
  <div class="field"><span>Birth date (optional) ${info('born')}</span><input class="input" type="date" data-sheet="born" value="${esc(o.born ?? m.born ?? '')}"></div><div class="card flush">
  ${isMinor(m) ? `<div class="row" style="cursor:default"><span class="txt"><span class="name">Kid or teen ${info('teen')}</span></span><span class="seg" style="width:10rem;margin-left:auto"><button class="${m.access === 'kid' ? 'on' : ''}" data-act="setTeen" data-id="${o.id}" data-v="kid">Kid</button><button class="${m.access === 'teen' ? 'on' : ''}" data-act="setTeen" data-id="${o.id}" data-v="teen">Teen</button></span></div>
    ${sw(m.canEdit, "Can change the family's plans", '', `data-act="canEdit" data-id="${o.id}"`)}<div style="padding:0 .85rem">${info('canEdit')}</div>
    ${sw(m.canMsg, 'Can message', '', `data-act="kidSw" data-k="canMsg" data-id="${o.id}"`)}${sw(m.canJoin, 'Can join open activities', '', `data-act="kidSw" data-k="canJoin" data-id="${o.id}"`)}
    ${row({ icon: 'phone', name: m.phone ? `Remove ${esc(m.name)}'s phone` : `Set up ${esc(m.name)}'s phone`, attrs: `data-act="${m.phone ? 'confirm' : 'kidPhone'}" data-id="${o.id}" data-msg="Remove ${esc(m.name)}'s phone?" data-ok="Phone removed"`, chev: true })}
    ${row({ icon: 'wallet', name: 'Feast money', sub: `${money(kidLeft(o.id))} left`, attrs: `data-go="kidmoney" data-id="${o.id}"`, chev: true })}
    ${row({ icon: 'user', name: `Make ${esc(m.name)} an adult`, attrs: `data-act="confirm" data-msg="Make ${esc(m.name)} an adult?" data-sub="${esc(m.name)}'s phone: Start your own family" data-i="growUp" data-ok="${esc(m.name)} is now an adult"` })}`
    : `${sw(m.access === 'full', 'Full access', '', `data-act="toggleAccess" data-id="${o.id}"`)}<div style="padding:0 .85rem">${info('access')}</div>
    ${isOrg() ? sw(cur().organizers.includes(o.id), 'Group organizer', '', `data-act="toggleOrg" data-id="${o.id}"`) : ''}`}
  ${row({ icon: 'trash', name: `Remove ${esc(m.name)} from the family`, attrs: `data-act="confirm" data-msg="Remove ${esc(m.name)}? The family's key changes." data-ok="${esc(m.name)} removed"` })}</div>`;
};
SHEETS.groupSettings = () => sheetHead('Group settings') + `
  <label class="field"><span>Group name</span><input class="input" value="${esc(cur().name)}"></label>
  <div class="field"><span>Housing ${info('housing')}</span><div class="seg"><button class="${cur().housing === 'together' ? 'on' : ''}" data-act="housing" data-v="together">We stay together</button><button class="${cur().housing === 'own' ? 'on' : ''}" data-act="housing" data-v="own">Each family books its own</button></div></div>
  <div class="field"><span>Group code</span><div class="code">${cur().code}</div><div class="btns"><button class="btn" data-act="sendTo" data-what="the group code">${ic('share')} Send to</button><button class="btn" data-act="toast" data-msg="Code copied">${ic('link')} Copy</button><button class="btn quiet" data-act="toast" data-msg="New code made. The old one no longer works.">New code</button></div></div>
  <div class="field"><span>Organizers</span><div class="card flush">${Object.entries(PEOPLE).filter(([, p]) => p.access === 'full' && cur().fams.includes(p.fam)).map(([id, p]) => tick(cur().organizers.includes(id), esc(p.name), esc(famName(p.fam)), `data-act="toggleOrg" data-id="${id}"`)).join('')}</div></div>
  <div class="field"><span>Families</span><div class="card flush">${cur().fams.filter((f) => f !== myFam()).map((f) => row({ avatar: initials(famName(f)), name: esc(famName(f)), end: '<span class="tag muted">Remove</span>', attrs: `data-act="confirm" data-msg="Remove ${esc(famName(f))} from the group? The group's key changes." data-ok="${esc(famName(f))} removed"` })).join('')}</div></div>`;
SHEETS.inviteGroup = () => sheetHead('Invite to the group') + `<div class="card" style="align-items:center">${qrSvg()}<div class="code" style="width:100%">${cur().code}</div></div>
  <div class="btns"><button class="btn" data-act="toast" data-msg="Link copied">${ic('link')} Copy link</button><button class="btn" data-act="sendTo" data-what="the group code">${ic('share')} Send to</button></div>`;
SHEETS.letIn = (o) => sheetHead(`${o.who}'s new phone`) + (o.step === 'call' ? `<div class="card"><b>Call or text ${esc(o.who)} first</b><div>Ask them to read you the 6 digits on their new phone.</div><div class="digits">482 913</div></div>
  ${(() => { const w = Object.values(PEOPLE).find((x) => x.name === o.who) || {}; return w.phone ? `<div class="btns"><button class="btn" data-act="toast" data-msg="Calls ${esc(w.phone)}">${ic('phone')} Call</button><button class="btn" data-act="toast" data-msg="Opens your messages to ${esc(w.phone)}">${ic('chat')} Text</button></div>` : ''; })()}
  <button class="btn main" data-act="letInDone">They match: Let them in</button><button class="btn quiet" data-act="close">They don't match</button>`
  : `<div class="card"><b>Is ${esc(o.who)} with you?</b> ${info('letin')}</div><div class="btns"><button class="btn main" style="font-size:var(--text)" data-act="letInYes">Yes</button><button class="btn quiet" data-act="letInNo">No</button></div>` + (o.step === 'yes' ? `<div class="card"><div>Check that ${esc(o.who)}'s new phone shows:</div><div class="digits">482 913</div></div><button class="btn main" data-act="letInDone">They match: Let them in</button>` : ''));
SHEETS.ratePlace = (o) => sheetHead(`Rate ${placeById(o.id).name}`) + rateForm(o);
// Money into your own wallet: amount, date, optional note (Jen, Dec 19; decision 149).
// One wallet entry. Feast money given to a kid is changed on that kid's page, so both sides stay the same.
SHEETS.entry = (o) => { const n = findEntry(o.id); if (!n) return ''; const x = n.x; return sheetHead(esc(entryNote(x))) + `<div class="card"><div style="display:flex;justify-content:space-between;gap:.5rem"><b>${n.cat === 'In' ? 'Money in' : esc(n.cat)}</b><b>${money(n.amt, true)}</b></div><div class="sub" style="color:var(--muted);font-size:var(--text-sm)">${[dayShort(x.date), x.where, x.plan ? planTitle(x.plan) : '', byWho(x) && `Logged by ${byWho(x) === 'You' ? 'you' : byWho(x)}`].filter(Boolean).map(esc).join(' · ')}</div></div>${receiptView(o, x)}
  ${x.kid && !isFull() ? '' : x.kid ? `<div class="card flush">${row({ icon: 'wallet', tint: 't-gold', name: `${esc(PEOPLE[x.kid].name)}'s Feast money`, attrs: `data-go="kidmoney" data-id="${x.kid}"`, chev: true })}</div>` : linked() ? lifeBtn() : `<div class="btns two"><button class="btn" data-act="changeEntry" data-id="${x.eid}">${ic('edit')} Change</button><button class="btn quiet" data-act="deleteEntry" data-id="${x.eid}">${ic('trash')} Delete</button></div>`}`; };
// One of a kid's entries: the kid and the family's full-access adults see it; a full-access adult can delete it.
SHEETS.kidEntry = (o) => { const m = KIDMONEY[o.k].find((x) => x === o.m); if (!m) return ''; const spent = m.kind !== 'in'; return sheetHead(spent ? esc(m.note || m.cat) : inName(m)) + `<div class="card"><div style="display:flex;justify-content:space-between;gap:.5rem"><b>${spent ? esc(m.cat) : 'Money in'}</b><b>${money(spent ? -m.amount : m.amount, true)}</b></div><div class="sub" style="color:var(--muted);font-size:var(--text-sm)">${[dayShort(m.date), m.where, m.plan ? planTitle(m.plan) : ''].filter(Boolean).map(esc).join(' · ')}</div></div>${receiptView(o, m)}
  ${minor() ? '' : `<button class="btn quiet" data-act="fixKid" data-id="${o.k}" data-i="${KIDMONEY[o.k].indexOf(m)}">${ic('trash')} Delete</button>`}`; };
SHEETS.addMoney = (o) => sheetHead(o.eid ? 'Change money in' : 'Add money') + `
  <div class="amount">${money(Number(o.amt || 0))}</div>
  <div class="numpad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'].map((k) => `<button data-act="pad" data-k="${k}">${k}</button>`).join('')}</div>
  <div class="cols"><label class="field"><span>Date</span><input class="input" type="date" data-sheet="date" value="${esc(o.date || today())}"></label><label class="field"><span>Note (optional)</span><input class="input" maxlength="40" placeholder="From paycheck" data-sheet="note" value="${esc(o.note || '')}"></label></div>
  <button class="btn main" data-act="saveMoney">Save</button>`;
// Spending past the money logged: offer to log funds not yet recorded, prefilled (Jen, Dec 19; decision 151). Never blocks.
SHEETS.moreFunds = (o) => sheetHead(o.kid ? 'Log money you got?' : 'Log more tithe funds?') + `<div class="card"><b>${o.kid ? 'Saved' : 'Expense saved'}</b><div>${money(o.amt)} past the money logged ${o.kid ? 'in your Feast money' : shareOf(S.me) ? 'in the shared wallet' : 'in your wallet'}</div></div>
  <button class="btn main" data-act="${o.kid ? 'kidGot' : 'addMoney'}" data-amt="${o.amt}">${ic('cash')} ${o.kid ? 'I got money' : 'Add money'}</button><button class="btn quiet wide" data-act="close">Not now</button>`;
SHEETS.catBudget = (o) => { const w = wallet(), x = catVals(o), own = !o.c || (w.own || []).includes(o.c); const pct = o.by === 'pct';
  return sheetHead(o.c ? esc(o.c) : 'Add category') + `${own ? `<label class="field"><span>Name</span><input class="input" maxlength="24" data-sheet="name" value="${esc(o.name || '')}"></label>` : ''}
  <div class="field"><span>Budget by</span><div class="seg" data-budby>${[['pct', 'Percentage'], ['amt', 'Dollar amount']].map(([v, l]) => `<button class="${o.by === v ? 'on' : ''}" data-act="budBy" data-v="${v}">${l}</button>`).join('')}</div></div>
  <div>${slide(pct ? x.pct : x.amt, pct ? 100 : Math.max(w.budget, 100), pct ? 1 : 5, 'data-bud="cat"', 'Category budget')}<div class="ends"><span>${pct ? '0%' : '$0'}</span><span>${pct ? '100%' : money(Math.max(w.budget, 100))}</span></div></div>
  <div class="cols"><label class="field"><span>Percent</span><span class="affix end"><input class="input" inputmode="decimal" maxlength="5" data-budbox="pct" value="${x.pct || ''}" placeholder="0"><b>%</b></span></label><label class="field"><span>Amount</span><span class="affix"><b>$</b><input class="input" inputmode="decimal" maxlength="9" data-budbox="amt" value="${boxNum(x.amt)}" placeholder="0"></span></label></div>
  <div class="sub" data-budleft style="font-weight:700;color:${catLeft(o).includes('over') ? 'var(--danger)' : 'var(--muted)'}">${catLeft(o)}</div>
  <button class="btn main" data-act="saveCat">Save</button>
  ${o.c && own ? `<button class="btn quiet" data-act="removeCat" data-c="${esc(o.c)}">${ic('trash')} Remove category</button>` : ''}`; };
// Wallet type: each adult's own choice (decision 165). Shared lists who is in it and who was asked.
const walletTypeBox = () => { if (!canShare()) return ''; const w = shareOf(S.me), own = !w && !WALLETS[S.me].fresh;
  return `<div class="field"><span>Wallet type ${info('walletType')}</span><div class="seg"><button class="${own ? 'on' : ''}" data-act="ownWallet">My own wallet</button><button class="${w ? 'on' : ''}" data-act="shareWallet">Shared wallet</button></div></div>
  ${w ? `<div class="card flush">${w.members.map((m) => row({ avatar: initials(PEOPLE[m].name), name: `${esc(PEOPLE[m].name)}${m === S.me ? ' (you)' : ''}`, sub: 'In this wallet' })).join('')}${w.asked.map((m) => `<div class="row" style="cursor:default"><span class="avatar">${initials(PEOPLE[m].name)}</span><span class="txt"><span class="name">${esc(PEOPLE[m].name)}</span><span class="sub">Asked</span></span><button class="btn quiet" style="flex:none;margin-left:auto" data-act="cancelWalletAsk" data-m="${m}">Cancel</button></div>`).join('')}</div>${askable().length ? `<button class="btn" data-act="askWallet">${ic('userPlus')} Ask another adult</button>` : ''}` : ''}`; };
SHEETS.shareWallet = (o) => { const mine = shareOf(S.me), list = askable(), others = mine ? [] : SHARED.filter((w) => w.fam === myFam()); const names = o.pick.map((m) => PEOPLE[m].name);
  return sheetHead(mine ? 'Ask another adult' : 'Shared wallet') + `${others.map((w) => `<div class="card"><b>${esc(walletTitle(w))}</b>${w.asked.includes(S.me) ? `<button class="btn" data-act="joinWallet" data-id="${w.id}">Join</button>` : w.wants.includes(S.me) ? '<span class="tag">Asked to join</span>' : `<button class="btn" data-act="wantWallet" data-id="${w.id}">Ask to join</button>`}</div>`).join('')}
  ${list.length ? `<div class="field"><span>${mine ? 'Who to ask' : others.length ? 'Start another with' : 'Share with'}</span><div class="card flush">${list.map((m) => tick(o.pick.includes(m.id), esc(m.name), accessText(m), `data-act="pickWallet" data-m="${m.id}"`)).join('')}</div></div>
  <button class="btn main" data-act="sendWallet" ${o.pick.length ? '' : 'disabled'}>${names.length ? `Ask ${esc(andNames(names))}` : 'Ask'}</button>` : others.length ? '' : '<div class="empty">No other adults to ask</div>'}`; };
SHEETS.joinWallet = (o) => { const w = SHARED.find((x) => x.id === o.id), m = WALLETS[S.me]; const put = m.moves.reduce((t, x) => t + x.amount, 0), n = m.spent.length;
  return sheetHead(`Join ${esc(walletTitle(w))}?`) + `<div class="card"><b>Everyone in it will see</b><div>Money in: ${money(put)}</div><div>${n === 1 ? '1 expense' : `${n} expenses`}: ${money(m.spent.reduce((t, x) => t + x.amount, 0))}</div>${m.budget ? `<div>Feast budget: ${money(w.budget)} (yours is ${money(m.budget)})</div>` : `<div>Feast budget: ${money(w.budget)}</div>`}</div>
  <button class="btn main" data-act="joinGo" data-id="${w.id}">Join</button><button class="btn quiet" data-act="close">Cancel</button>`; };
SHEETS.leaveWallet = () => sheetHead('Leave the shared wallet?') + `<div class="card"><b>Money and expenses already in it stay with ${esc(otherNames(shareOf(S.me)))}</b><div>Your own wallet starts empty.</div></div>
  <button class="btn danger" data-act="leaveGo">Leave</button><button class="btn quiet" data-act="close">Cancel</button>`;
SHEETS.walletSettings = () => sheetHead('Wallet settings') + (linked() ? `<div class="card flush">${row({ icon: 'link', tint: 't-gold', name: 'Linked apps', sub: 'Lifehack', attrs: 'data-act="linkedApps"', chev: true })}</div>` : `${elsewhere() ? '' : walletTypeBox()}${canLog() ? `<div class="card flush">${row({ icon: 'wallet', tint: 't-gold', name: 'Feast budget and categories', sub: money(wallet().budget), attrs: 'data-go="budget"', chev: true })}</div>` : ''}
  ${shareOf(S.me) ? '' : `<div class="card flush">${sw(elsewhere(), 'I track my tithes elsewhere', 'Shared costs only', 'data-act="elsewhere"')}</div>`}`);
SHEETS.addGift = (o) => { const known = [...new Set([...cur().fams.filter((f) => f !== myFam()).map(famName), ...FRIENDS[myFam()]])];
  return sheetHead('Paid for you') + `<div class="field"><span>Paid by</span><div class="chips" style="flex-wrap:wrap">${known.map((n) => `<button class="chip ${o.who === n ? 'on' : ''}" data-act="sheetSet" data-k="who" data-v="${esc(n)}">${esc(n)}</button>`).join('')}<button class="chip ${o.who === '*' ? 'on' : ''}" data-act="sheetSet" data-k="who" data-v="*">Someone else</button></div></div>
  ${o.who === '*' ? `<label class="field"><span>Name</span><input class="input" maxlength="80" data-sheet="name" value="${esc(o.name || '')}"></label>` : ''}
  <label class="field"><span>What</span><input class="input" maxlength="80" placeholder="Dinner" data-sheet="what" value="${esc(o.what || '')}"></label>
  <div class="field"><span>Type</span><div class="seg">${[['', 'Gift'], ['1', "I'll pay them back"]].map(([v, l]) => `<button class="${(o.repay || '') === v ? 'on' : ''}" data-act="sheetSet" data-k="repay" data-v="${v}">${l}</button>`).join('')}</div></div>
  <div class="cols"><label class="field"><span>${o.repay ? 'Amount' : 'Amount (optional)'}</span><input class="input" inputmode="decimal" placeholder="$0" data-sheet="amount" value="${esc(o.amount || '')}"></label><label class="field"><span>Date</span><input class="input" type="date" max="${today()}" data-sheet="date" value="${esc(o.date)}"></label></div>
  <button class="btn main" data-act="saveGift">Save</button>`; };
SHEETS.gift = (o) => { const g = PAID_FOR.find((x) => x.id === o.id); return sheetHead(esc(g.what)) + `<div class="card"><div style="display:flex;justify-content:space-between;gap:.5rem"><b>${esc(g.who)}</b>${g.amount ? `<b>${money(g.amount)}</b>` : ''}</div><div class="sub" style="color:var(--muted);font-size:var(--text-sm)">${dayShort(g.date)} · ${giftOwes(g) ? 'You owe' : g.repay ? `Paid back ${dayShort(g.paid)}` : 'Gift'}</div></div>
  ${linked() ? lifeBtn() : `${giftOwes(g) ? `<button class="btn main" data-act="giftPaid" data-id="${g.id}">Paid back</button>` : ''}
  <div class="btns two"><button class="btn" data-act="addGift" data-id="${g.id}">${ic('edit')} Change</button><button class="btn quiet" data-act="deleteGift" data-id="${g.id}">${ic('trash')} Delete</button></div>`}`; };
SHEETS.lifeGive = (o) => sheetHead('Log it in Lifehack?') + `<div class="card"><b>Saved</b><div>${money(o.amt)} to ${esc(o.who)} · Feast money</div></div>
  <div class="btns two"><button class="btn quiet" data-act="close">Not now</button><button class="btn main" data-act="openLife" data-amt="${o.amt}">Open Lifehack</button></div>`;
SHEETS.linked = () => sheetHead('Linked apps') + (linked() ? `<div class="card flush">${row({ icon: 'link', tint: 't-gold', name: 'Lifehack', sub: `Linked · Updated ${LIFE.updated}`, attrs: 'data-act="openLife"', chev: true })}</div>
  <button class="btn quiet" data-act="unlink">Unlink</button>` : `<div class="card"><b>No linked apps</b> ${info('linked')}</div>
  <button class="btn main" data-act="linkLife">${ic('link')} Link Lifehack</button>`);
SHEETS.linkLife = () => sheetHead('Let Lifehack in?') + `<div class="card"><div>Check that Lifehack shows:</div><div class="digits">739 204</div></div>
  <button class="btn main" data-act="linkDone">They match: Link Lifehack</button><button class="btn quiet" data-act="close">They don't match</button>`;
SHEETS.giftLog = (o) => { const g = PAID_FOR.find((x) => x.id === o.id); return sheetHead('Log it in your wallet?') + `<div class="card"><b>Marked paid back</b><div>${money(g.amount)} to ${esc(g.who)} · ${esc(g.what)}</div></div>
  <div class="btns two"><button class="btn quiet" data-act="close">Not now</button><button class="btn main" data-act="logExpense" data-amt="${g.amount}" data-what="${esc(g.what)}">Log expense</button></div>`; };
SHEETS.cover = (o) => { const c = COSTS.find((x) => x.id === o.id); const ps = costParts(c, o.f).filter((m) => !coveredBy(c, o.f).includes(m.id)); const t = ps.filter((m) => o.pick.includes(m.id)).reduce((n, m) => n + Math.round(m.amount * 100), 0) / 100;
  return sheetHead("I'll cover it") + `<div class="field"><span>${esc(famName(o.f))} · ${esc(c.what)}</span><div class="card flush">${ps.map((m) => { const on = o.pick.includes(m.id); return `<button class="row ${on ? 'on' : ''}" data-act="coverPick" data-m="${m.id}" aria-pressed="${on}"><span class="tick">${ic('check')}</span><span class="txt"><span class="name">${esc(m.name)}</span></span><span class="end">${money(m.amount)}</span></button>`; }).join('')}</div></div>
  <button class="btn main" data-act="saveCover" ${o.pick.length ? '' : 'disabled'}>Cover ${money(t)}</button>`; };
SHEETS.addCost = (o) => { const fams = [...cur().fams, ...o.extra]; const withFriend = o.extra.some((f) => o.fams.includes(f)); const more = FRIENDS[myFam()].filter((f) => !o.extra.includes(f)); const amt = costNum(o.amount); const sh = costSplit(amt, o.fams, o.how, o.kidShare, o.amts, o.date, o.heads); const left = costLeft(o);
  return sheetHead('Add shared cost') + `<label class="field"><span>What</span><input class="input" maxlength="80" placeholder="Water park tickets" data-sheet="what" value="${esc(o.what || '')}"></label>
  <div class="cols"><label class="field"><span>Amount</span><input class="input" inputmode="decimal" placeholder="$0" data-sheet="amount" data-costlive value="${esc(o.amount || '')}"></label><label class="field"><span>Date</span><input class="input" type="date" data-sheet="date" data-costlive value="${esc(o.date)}"></label></div>
  <div class="field"><span>Paid by</span><div class="chips" style="flex-wrap:wrap">${(withFriend ? [myFam()] : cur().fams).map((f) => `<button class="chip ${o.paidBy === f ? 'on' : ''}" data-act="sheetSet" data-k="paidBy" data-v="${f}">${esc(famName(f))}</button>`).join('')}</div></div>
  <div class="field"><span>Split</span><div class="seg">${[['people', 'By people'], ['even', 'Even'], ['amounts', 'By amounts']].map(([v, l]) => `<button class="${o.how === v ? 'on' : ''}" data-act="sheetSet" data-k="how" data-v="${v}">${l}</button>`).join('')}</div></div>
  ${o.how === 'people' ? `<div class="field"><span>Kids count as</span><div class="seg">${[[1, 'Full'], [0.5, 'Half'], [0, 'Free']].map(([v, l]) => `<button class="${o.kidShare === v ? 'on' : ''}" data-act="costKids" data-v="${v}">${l}</button>`).join('')}</div></div>` : ''}
  <div class="field"><span>Families</span><div class="card flush">${fams.map((f) => { const on = o.fams.includes(f); return `<div class="row" style="cursor:default"><button class="row ${on ? 'on' : ''}" style="padding:0;flex:1;min-width:0" data-act="costFam" data-f="${esc(f)}" aria-pressed="${on}"><span class="tick">${ic('check')}</span><span class="txt"><span class="name">${esc(famName(f))}</span>${o.extra.includes(f) ? '' : `<span class="sub">${familyLine(famHeads(f, o.date))}</span>`}</span></button>${!on ? '' : o.how === 'amounts' ? `<input class="input" style="width:6.5rem;flex:none" inputmode="decimal" placeholder="$0" data-camt="${esc(f)}" value="${esc((o.amts || {})[f] || '')}" aria-label="${esc(famName(f))} share">` : `<span class="end" data-share="${f}">${money(sh[f] || 0)}</span>`}</div>${on && o.extra.includes(f) && o.how === 'people' ? `<div class="cols" style="padding:0 .9rem .8rem">${[['adults', 'Adults'], ['kids', 'Kids']].map(([k, l]) => `<label class="field"><span>${l}</span><input class="input" inputmode="numeric" maxlength="2" placeholder="0" data-chead="${esc(f)}" data-k="${k}" value="${esc(String((o.heads[f] || {})[k] ?? ''))}"></label>`).join('')}</div>` : ''}`; }).join('')}</div>
    ${o.paidBy !== myFam() || !more.length ? '' : o.showFr ? `<div class="chips" style="flex-wrap:wrap">${more.map((f) => `<button class="chip" data-act="costFriend" data-f="${esc(f)}">${ic('plus')}${esc(f)}</button>`).join('')}</div>` : `<button class="btn quiet" data-act="sheetSet" data-k="showFr" data-v="1">${ic('userPlus')} Add a friend family</button>`}</div>
  ${o.how === 'amounts' ? `<div class="sub" data-costleft style="font-weight:700;color:${left ? 'var(--danger)' : 'var(--muted)'}">${left || 'Adds up'}</div>` : ''}
  <button class="btn main" data-act="saveCost" ${o.how === 'amounts' && left ? 'disabled' : ''}>Save</button>`; };
// Typed shares against the total: '' when they add up.
// The stay form splits the total cost, or the payments typed so far (what moves over included) when it's blank.
const costAmt = (o) => (o.pays === undefined ? costNum(o.amount) : costNum(o.total) || Array.from({ length: o.pays }, (_, i) => costNum(o[`pay${i}amount`])).reduce((t, n) => t + n, 0) + STAY.payments.filter((x) => x.paidOn && (o.fate || {})[x.id] === 'moves').reduce((t, x) => t + x.amount, 0));
const costLeft = (o) => { const d = Math.round(costAmt(o) * 100) - o.fams.reduce((t, f) => t + Math.round(costNum((o.amts || {})[f]) * 100), 0); return d === 0 ? '' : d > 0 ? `${money(d / 100)} left to assign` : `${money(-d / 100)} over the total`; };
// Shares update in place as you type: no redraw, so the box keeps its place (CLAUDE.md 4.6).
const costLive = () => { const o = S.sheet.o; const sh = costSplit(costAmt(o), o.fams, o.how, o.kidShare, o.amts, o.date, o.heads); root.querySelectorAll('[data-share]').forEach((el) => { el.textContent = money(sh[el.dataset.share] || 0); }); const l = root.querySelector('[data-costleft]'); const left = costLeft(o); if (l) { l.textContent = left || 'Adds up'; l.style.color = left ? 'var(--danger)' : 'var(--muted)'; } const b = root.querySelector('[data-act="saveCost"],[data-savesplit]'); if (b) b.disabled = o.how === 'amounts' && !!left; };
SHEETS.addMember = () => sheetHead('Add someone without an account') + `<label class="field"><span>Name</span><input class="input"></label><div class="field"><span>Kid or adult</span><div class="seg"><button class="on">Kid</button><button>Adult</button></div></div><label class="field"><span>Birth date (optional)</span><input class="input" type="date"></label><button class="btn main" data-act="saveMember">Add</button>`;
SHEETS.kidPhone = (o) => sheetHead(`Set up ${PEOPLE[o.id].name}'s phone`) + `<div class="field"><span>Code on ${esc(PEOPLE[o.id].name)}'s phone ${info('kidPhone')}</span><input class="input" placeholder="XXXX-XXXX" style="text-transform:uppercase" data-sheet="code" value="${esc(o.code || '')}"></div><div class="field"><span>Both phones show</span><div class="card"><div class="digits">605 271</div></div></div><button class="btn main" data-act="kidPhoneDone" data-id="${o.id}">Yes, set it up</button>`;
SHEETS.confirm = (o) => sheetHead(o.msg) + `${o.sub ? `<div class="card" style="flex-direction:row;align-items:center;justify-content:space-between;gap:.5rem"><span>${esc(o.sub)}</span>${info(o.i || 'leaveGroup')}</div>` : ''}<div class="btns"><button class="btn danger" data-act="confirmed" data-ok="${esc(o.ok)}">Yes</button><button class="btn quiet" data-act="close">Cancel</button></div>`;
SHEETS.split = (o) => { const p = placeById(o.id); return sheetHead(`${p.stars.toFixed(1)}★ from ${p.app + p.pub} people`) + `<div class="card flush">${row({ icon: 'users', name: `${p.app} Feast Planner families` })}${row({ icon: 'star', name: `${p.pub} others` })}</div><div>${info('rating')}</div>`; };
// Invite to something from a friend: your upcoming plans; picking one opens Invite with that friend ticked (decision 85).
SHEETS.invitePick = (o) => { const mine = PLANS.filter((p) => p.fam === myFam() && p.vis !== 'me' && p.date >= today()).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  return sheetHead(`Invite ${esc(o.f)} to`) + `<div class="card flush">${mine.map((p) => row({ icon: slotIcon(p)[0], tint: slotIcon(p)[1], name: esc(p.title), sub: `${dayShort(p.date)} · ${planTime(p)}`, attrs: `data-act="invite" data-id="${p.id}" data-f="${esc(o.f)}"`, chev: true })).join('') || '<div class="empty">Nothing coming up</div>'}</div>`; };
// A report opens in full: what was said, who, where, who reported it, with Hide and Keep (decision 88).
SHEETS.report = (o) => { const r = REPORTS.find((x) => x.id === o.id); return sheetHead(esc(r.head)) + `<div class="card">${r.title ? `<b style="font-size:var(--text-lg)">${esc(r.title)}</b>` : ''}${r.lines.map((l) => `<div class="sub" style="color:var(--muted)">${esc(l)}</div>`).join('')}<p style="margin:0">${esc(r.words)}</p></div>
  <div class="note">${ic('flag')} ${esc(r.by)}${r.why ? `<br><b>Reason:</b> ${esc(r.why)}` : ''}</div>
  <div class="btns two"><button class="btn danger" data-act="hideReport" data-id="${r.id}">Hide</button><button class="btn quiet" data-act="keepReport" data-id="${r.id}">Keep</button></div>`; };
// Hide on an open activity: confirm, then off the lists for everyone (decision 148).
SHEETS.hideOpen = (o) => { const x = OPEN.find((y) => y.id === o.id); return sheetHead('Hide this activity?') + `<div class="card"><b>${esc(x.title)}</b><div class="sub" style="color:var(--muted)">${esc(hostName(x))} · ${dayShort(x.date)} · ${planTime(x)}</div></div><div class="btns two"><button class="btn danger" data-act="hideOpenGo" data-id="${x.id}">Hide</button><button class="btn quiet" data-act="close">Keep</button></div>`; };
SHEETS.msgMenu = (o) => { const m = CHATS[o.id][o.i]; return sheetHead(esc(msgName(m))) + `<div class="card"><div>${esc(m.words)}</div></div><div class="card flush">${(S.reported.has(reportKey('msg', o.id, o.i)) ? row({ icon: 'flag', name: 'Reported' }) : row({ icon: 'flag', name: 'Report', attrs: `data-act="reportAsk" data-kind="msg" data-id="${esc(o.id)}" data-i="${o.i}"` }))}</div>`; };
SHEETS.unfriend = (o) => sheetHead(`Remove ${esc(o.f)}?`) + `<div class="card" style="flex-direction:row;align-items:center;justify-content:space-between;gap:.5rem"><span>They aren't told.</span>${info('unfriend')}</div><div class="btns"><button class="btn danger" data-act="unfriendGo" data-f="${esc(o.f)}">Remove friend</button><button class="btn quiet" data-act="close">Cancel</button></div>`;
SHEETS.friendMenu = (o) => sheetHead(o.f) + `<div class="card flush">${row({ icon: 'chat', name: 'Message', attrs: `data-go="chat" data-id="${esc(famChatId(o.f))}"`, chev: true })}${row({ icon: 'userPlus', name: 'Invite to something', attrs: `data-act="invitePick" data-f="${esc(o.f)}"`, chev: true })}${row({ icon: 'trash', name: 'Remove friend', attrs: `data-act="removeFriend" data-f="${esc(o.f)}"` })}</div>`;
SHEETS.suggest = () => sheetHead('Suggest a place') + `<label class="field"><span>Name</span><input class="input"></label><label class="field"><span>Town</span><input class="input" value="${SITE.short}"></label><div class="field"><span>Kind</span><div class="seg"><button class="on">Food</button><button>Hotel</button><button>Activity</button></div></div><button class="btn main" data-act="toastClose" data-msg="Sent for review">Send</button>`;

// Estimated cost: Per adult and Per kid, plus any kid rates by age range (Jen, Dec 4). Adults only drops the kid boxes.
// Ages (decision 133): All ages, Between or Adults, the same on the open-activity form and the rating sheet.
// Between has Ages from and To; leave one empty for "and up" or "and under".
const rangeAgeText = (o) => { const a = String(o.ageFrom || '').trim(); const b = String(o.ageTo || '').trim(); return a && b ? `Ages ${a} to ${b}` : a ? `Ages ${a} and up` : b ? `Ages ${b} and under` : ''; };
const ageField = (o, label, act) => `<div class="field"><span>${label}</span><div class="seg">${['All ages', 'Between', 'Adults'].map((v) => `<button class="${(o.ages || 'All ages') === v ? 'on' : ''}" data-act="${act}" data-k="ages" data-v="${v}">${v}</button>`).join('')}</div>${o.ages === 'Between' ? `<div class="cols"><label class="field sub"><span>Ages from</span><input class="input" inputmode="numeric" maxlength="2" placeholder="6" data-age="ageFrom" value="${esc(o.ageFrom || '')}"></label><label class="field sub"><span>To</span><input class="input" inputmode="numeric" maxlength="2" placeholder="12" data-age="ageTo" value="${esc(o.ageTo || '')}"></label></div>` : ''}</div>`;
const agesOf = (o) => (o.ages === 'Between' ? rangeAgeText(o) : o.ages || 'All ages');
const costFields = (o, adultsOnly) => {
  const rates = o.rates || [];
  const box = (k, lab, ph, v) => `<label class="field sub"><span>${lab}</span><input class="input" inputmode="${k === 'c' || k === 'adult' || k === 'kid' ? 'decimal' : 'numeric'}" placeholder="${ph}" data-cost="${k}" value="${esc(v ?? '')}"></label>`;
  return `<div class="field"><span>Estimated cost:</span>
    <div class="cols">${box('adult', 'Per adult', '$0', o.adultCost)}${adultsOnly ? '' : box('kid', rates.length ? 'Other kids' : 'Per kid', '$0', o.kidCost)}</div>
    ${adultsOnly ? '' : rates.map((r, i) => `<div class="cols rate">${box(i + ':a', 'Ages from', '3', r.a)}${box(i + ':b', 'To', '12', r.b)}${box(i + ':c', 'Cost', '$0', r.c)}<button class="btn quiet x" data-act="delRate" data-i="${i}" aria-label="Remove rate">${ic('trash')}</button></div>`).join('')}
    ${adultsOnly ? '' : `<button class="btn quiet" data-act="addRate">${ic('plus')} New rate</button>`}</div>`;
};
// Each family sees only its own estimate, from the place's prices and who's going (decision 92).
const ownCost = (pl, ids, date) => { if (!pl || (!pl.adult && !pl.kid)) return ''; const c = countOf(ids.map((m) => PEOPLE[m]), date); return `<div class="card"><b>Estimated cost for ${esc(famName(myFam()))}: ${money(pl.adult * c.adults + pl.kid * c.kids)}</b><div class="sub" style="color:var(--muted)">${familyLine(c)}</div></div>`; };
const costText = (x) => {
  if (!x.adult && !x.kid && !(x.rates || []).length) return 'Free';
  const m = (n) => (n ? money(n) : 'free');
  return `Estimated cost: ${m(x.adult)} per adult${x.adultsOnly || x.ages === 'Adults' ? '' : `, ${m(x.kid)} per kid${(x.rates || []).map((r) => `, ${m(r.c)} for ages ${r.a} to ${r.b}`).join('')}`}`;
};
const ratesOk = (o) => (o.rates || []).every((r) => String(r.a ?? '').trim() !== '' && String(r.b ?? '').trim() !== '');
const rateForm = (o) => `<div class="starpick">${[1, 2, 3, 4, 5].map((n) => `<button class="${(o.stars || 0) >= n ? 'on' : ''}" data-act="rateStars" data-n="${n}" aria-label="${n} stars">★</button>`).join('')}</div>
  <div class="field"><span>Clean food tips</span><div class="chips" style="flex-wrap:wrap">${['Turkey or beef bacon', 'Most dishes have shellfish', 'Pork in a lot of dishes', "Substitutes on request"].map((t) => `<button class="chip ${(o.tips || []).includes(t) ? 'on' : ''}" data-act="rateTip" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div><input class="input" maxlength="120" placeholder="Your own tip"></div>
  ${ageField(o, 'Suitable ages:', 'rateSet')}
  ${costFields(o, o.ages === 'Adults')}
  <div class="field"><span>Would return:</span><div class="seg">${['Yes', 'No'].map((v) => `<button class="${o.again === v ? 'on' : ''}" data-act="rateSet" data-k="again" data-v="${v}">${v}</button>`).join('')}</div></div>
  <label class="field"><span>Note</span><textarea class="input" maxlength="200"></textarea></label>
  <button class="btn main" data-act="sendRating" ${o.stars ? '' : 'disabled'}>Send</button>`;

// ---------- other pages: sign up, the public rating page, the admin page ----------
const PAGES = {};
const SU_STEP = { email: 1, check: 2, unlock: 3, recovery: 4, family: 5, famStart: 5, famPeople: 5, famCode: 5, famJoin: 5, group: 6, grpStart: 6, grpInvite: 6, grpJoin: 6 };
// Sliding row (KennelPort's approach, decision 82): the row scrolls sideways and snaps, with Previous / Next and "2 / 5".
const slider = (key, cards, cls = '') => `<div class="slider ${cls}" data-slider="${key}"><div class="track">${cards.join('')}</div><div class="slider-ctl"><span class="count" aria-live="polite"></span><span class="arrows"><button class="arrow prev" data-slide="-1" aria-label="Previous">${ic('chevL')}</button><button class="arrow next" data-slide="1" aria-label="Next">${ic('chevR')}</button></span></div></div>`;
const personCard = (m, you = false) => `<div class="slide-card person"><span class="avatar">${initials(m.name)}</span><b>${esc(m.name)}${you ? ' (you)' : ''}</b><small>${esc(accessText(m))}</small></div>`;
const sitePicker = (picked, from = '') => `<div class="field"><span>Feast site</span>${slider('sites', COORD_SITES.map((x) => `<button class="slide-card site ${x.site === picked ? 'on' : ''}" data-act="pickSite" data-v="${esc(x.site)}" aria-pressed="${x.site === picked}"><span class="sq t-blue">${ic('hall')}</span><b>${esc(x.site)}</b><small>${esc(x.hall)}</small><small>${rangeText(FEAST.start, FEAST.end)}</small>${x.site === picked ? `<span class="picked">${ic('check')}</span>` : ''}</button>`), 'wide')}</div>${from && picked ? `<div class="note">${ic('users')} From ${esc(from)}</div>` : ''}`;
const suHead = (t, i = '') => `<div style="display:flex;align-items:center;justify-content:space-between;gap:.5rem"><h2 style="font-size:var(--text-xl)">${t}</h2>${i ? info(i) : ''}</div>`;
const suCode = (code, what, until) => `<div class="card" style="align-items:center">${qrSvg()}<div class="code" style="width:100%">${code}</div><div class="sub" style="color:var(--muted);font-size:var(--text-sm)">${until}</div></div><div class="btns"><button class="btn" data-act="sendTo" data-what="${what}">${ic('share')} Send to</button><button class="btn" data-act="toast" data-msg="Link copied">${ic('link')} Copy link</button></div>`;
PAGES.signup = () => {
  const st = S.signup;
  const carsons = famMembers('carsons');
  const mine = carsons.filter((m) => m.id === 'jen' || m.access === 'kid');
  const steps = {
    email: () => `<h2 style="font-size:var(--text-xl)">Sign in</h2><label class="field"><span>Email</span><input class="input" type="email" placeholder="you@example.com"></label><button class="btn main" data-act="su" data-n="check">Email me a link</button><button class="btn quiet" data-act="su" data-n="check">I have a code</button>`,
    check: () => `<h2 style="font-size:var(--text-xl)">Check your email</h2><div>Tap the link, or type the 6-digit code from the same email.</div><input class="input digits" inputmode="numeric" maxlength="6" placeholder="000000"><button class="btn main" data-act="su" data-n="unlock">Continue</button>`,
    unlock: () => `<h2 style="font-size:var(--text-xl)">Unlock on this phone</h2><button class="btn main" data-act="su" data-n="recovery">${ic('key')} Use fingerprint</button><button class="btn quiet" data-act="su" data-n="recovery">Use a 6-digit PIN</button>`,
    recovery: () => `<h2 style="font-size:var(--text-xl)">Recovery sheet</h2><div class="card">${qrSvg()}<div class="code">TQ4M-8XKD-2PWE-HN7R</div></div><div style="display:flex;align-items:center;gap:.4rem"><button class="btn main" data-act="su" data-n="family">${ic('print')} Print my recovery sheet</button>${info('recovery')}</div><button class="btn quiet" data-act="su" data-n="family">Later</button>`,
    family: () => `${suHead('Your family')}<button class="btn main" data-act="su" data-n="famStart">${ic('plus')} Start a family</button><label class="field"><span>Or join with a code</span><input class="input" placeholder="XXXX-XXXX" style="text-transform:uppercase"></label><button class="btn" data-act="su" data-n="famJoin">Join a family</button>`,
    famStart: () => `${suHead('Start a family')}<label class="field"><span>Family name</span><input class="input" value="${esc(famName('carsons'))}"></label>${S.suInvite ? sitePicker(S.suSite || SITE.name, S.suSite && S.suSite !== SITE.name ? '' : GROUP.name) : sitePicker(S.suSite)}<button class="btn main" data-act="su" data-n="famPeople">Next</button>`,
    famPeople: () => `${suHead("Family members", 'access')}${slider('famPeople', mine.map((m) => personCard(m, m.id === 'jen')))}<button class="btn" data-act="addMember">${ic('userPlus')} Add someone without an account</button><button class="btn main" data-act="su" data-n="famCode">Next</button>`,
    famCode: () => `${suHead('Invite your family', 'famCode')}${suCode(GROUP.familyCode.carsons, 'the family code', `Works until ${dayShort(addDays(today(), 7))} · 10 people`)}<button class="btn main" data-act="su" data-n="group">Next</button>`,
    famJoin: () => `${suHead(`Join ${esc(famName('carsons'))}?`)}${slider('famJoin', carsons.map((m) => personCard(m)))}<button class="btn main" data-act="su" data-n="ready">Join</button><button class="btn quiet" data-back>Not this family</button>`,
    group: () => `${suHead('Your group', 'group')}${S.suInvite ? `<button class="btn main" data-act="su" data-n="grpJoin">${ic('users')} Join ${esc(GROUP.name)}</button><button class="btn" data-act="su" data-n="grpStart">${ic('plus')} Start a group</button>` : `<button class="btn main" data-act="su" data-n="grpStart">${ic('plus')} Start a group</button>`}<label class="field"><span>Or join with a code</span><input class="input" placeholder="XXXX-XXXX" style="text-transform:uppercase"></label><button class="btn" data-act="su" data-n="grpJoin">Join a group</button><button class="btn quiet" data-act="su" data-n="ready" data-alone="1">No group</button>`,
    grpStart: () => `${suHead('Start a group')}<label class="field"><span>Group name</span><input class="input" value="${esc(GROUP.name)}"></label>${sitePicker(S.suSite || SITE.name)}<div class="field"><span>Housing ${info('housing')}</span><div class="seg"><button class="${GROUP.housing === 'together' ? 'on' : ''}" data-act="housing" data-v="together">We stay together</button><button class="${GROUP.housing === 'own' ? 'on' : ''}" data-act="housing" data-v="own">Each family books its own</button></div></div><button class="btn main" data-act="su" data-n="grpInvite">Next</button>`,
    grpInvite: () => `${suHead('Invite families', 'grpCode')}${suCode(GROUP.code, 'the group code', `Works until ${dayShort(addDays(today(), 7))}`)}<button class="btn main" data-act="su" data-n="ready">Next</button>`,
    grpJoin: () => `${suHead(`Join ${esc(GROUP.name)}?`)}<div class="sub" style="color:var(--muted)">${esc(SITE.name)} · ${FEAST.start.slice(0, 4)} · Organizer: ${GROUP.organizers.map((o) => esc(PEOPLE[o].name)).join(', ')}</div><div class="card flush">${GROUP.fams.filter((f) => f !== 'carsons').map((f) => row({ avatar: initials(famName(f)), name: esc(famName(f)), sub: famMembers(f).map((m) => esc(m.name)).join(', ') })).join('')}</div><button class="btn main" data-act="su" data-n="ready">Join</button><button class="btn quiet" data-back>Not this group</button>`,
    ready: () => `${suHead(`${ic('check')} Ready`)}<div>${esc(famName('carsons'))}${S.suAlone ? '' : ` · ${esc(GROUP.name)}`}</div><button class="btn main" data-act="suDone">Open Feast Planner</button>`,
  };
  const n = SU_STEP[st];
  return bar('Feast Planner', 'wheat', { back: S.suHist.length > 0 }) + `<main class="screen">${n ? `<div class="step" style="color:var(--muted);font-weight:700;font-size:var(--text-sm)">Step ${n} of 6</div>` : ''}<div class="card">${steps[st]()}</div></main>`;
};
PAGES.rate = () => {
  const R = S.rate;
  const head = `<header class="bar"><h1>${ic('star')}<span>Rate these places</span></h1>${info('rate')}</header>`;
  if (R.step === 'thanks') { const p = placeById(R.place); return head + `<main class="screen"><div class="card" style="text-align:center;align-items:center">${ic('check')}<b style="font-size:var(--text-lg)">Thank you</b><div>Your rating counts toward ${p.stars.toFixed(1)}★ from ${p.app + p.pub + 1} people.</div></div><button class="btn main" data-act="rateAnother">Rate another</button></main>`; }
  if (R.step === 'place') { const p = placeById(R.place); return head.replace('<h1>', `<button class="back" data-act="rateBack" aria-label="Back">${ic('back')}</button><h1>`) + `<main class="screen"><div class="card"><b style="font-size:var(--text-lg)">${esc(p.name)}</b><div class="sub" style="color:var(--muted)">${placeLine(p)}</div></div><h2>How was it?</h2>${rateForm(R)}</main>`; }
  if (R.step === 'suggest') return head.replace('<h1>', `<button class="back" data-act="rateBack" aria-label="Back">${ic('back')}</button><h1>`) + `<main class="screen"><div class="card"><label class="field"><span>Place name</span><input class="input"></label><label class="field"><span>Town</span><input class="input" value="${SITE.short}"></label><button class="btn main" data-act="rateSuggestSent">Send</button></div></main>`;
  const list = PLACES.filter((p) => p.kind === R.tab);
  return head + `<main class="screen">
  <label class="field"><span>Feast site</span><select class="input"><option>${esc(SITE.name)}</option><option>Panama City Beach, FL</option><option>Hot Springs, AR</option></select></label>
  <div class="seg"><button class="${R.tab === 'eat' ? 'on' : ''}" data-act="rateTab" data-t="eat">Places to eat</button><button class="${R.tab === 'do' ? 'on' : ''}" data-act="rateTab" data-t="do">Things to do</button></div>
  <label class="search">${ic('search')}<input placeholder="Search"></label>
  <div class="chips">${[...new Set(list.map((p) => p.cat))].map((c) => `<span class="chip">${c}</span>`).join('')}</div>
  <div class="card flush">${list.map((p) => row({ icon: p.icon, tint: p.tint, name: esc(p.name), sub: `${p.cat} · ${p.mi} mi from the hall · ${p.stars.toFixed(1)}★`, attrs: `data-act="ratePick" data-id="${p.id}"`, chev: true })).join('')}</div>
  <button class="btn quiet" data-act="rateSuggest">Not on the list?</button>
  <div class="note" style="text-align:center"><b>Feast Planner</b> · feast.immotus.app</div>
</main>`;
};
const PUBLISHED = [
  { id: 'u1', site: 'Gatlinburg, TN', what: "Kids' choir", kind: 'Church activity', by: 'Kate Lee', when: '2 days ago' },
  { id: 'u2', site: 'Gatlinburg, TN', what: 'Service times, Oct 16 to 23', kind: 'Services', by: 'Amy Miller', when: '5 days ago' },
  { id: 'u3', site: 'Panama City Beach, FL', what: 'Edgewater Beach Resort', kind: 'Hotel', by: 'Greg Hale', when: 'Today' },
];
const COORD_SITES = [
  { site: 'Gatlinburg, TN', hall: 'Gatlinburg Convention Center', who: ['Kate Lee', 'Amy Miller'], updated: '2 days ago' },
  { site: 'Panama City Beach, FL', hall: 'Edgewater Beach Resort', who: ['Greg Hale'], updated: 'Today' },
  { site: 'Hot Springs, AR', hall: 'Hot Springs Convention Center', who: [], updated: '3 weeks ago' },
  { site: 'Kerrville, TX', hall: 'Inn of the Hills', who: [], updated: 'Not yet' },
];
PAGES.coord = () => PAGES.admin(true);
PAGES.admin = (coord = false) => {
  if (coord && S.admin === 'sites') S.admin = 'queue';
  const t = S.admin;
  const site = coord ? (S.fromApp && me().coordOf ? me().coordOf : 'Panama City Beach, FL') : (S.coordSite || SITE.name);
  const tabs = coord ? [['queue', 'Catalog'], ['published', 'Published'], ['counts', 'Counts'], ['links', 'Site links'], ['held', 'Held'], ['reports', 'Reports'], ['qr', 'QR cards']] : [['sites', 'Sites'], ['queue', 'Catalog'], ['published', 'Published'], ['counts', 'Counts'], ['links', 'Site links'], ['held', 'Held'], ['reports', 'Reports'], ['qr', 'QR cards']];
  const body = {
    sites: () => `<div class="card flush">${COORD_SITES.map((x) => row({ icon: 'hall', tint: x.who.length ? 't-blue' : 't-gold', name: esc(x.site), sub: `${x.who.length ? `Coordinator: ${esc(x.who.join(', '))}` : 'No coordinator'} · Updated ${esc(x.updated)}`, end: x.who.length ? '' : '<span class="tag gold">Name one</span>', attrs: `data-act="sheetSite" data-v="${esc(x.site)}"` })).join('')}</div><button class="btn main" data-act="nameCoord">${ic('userPlus')} Name an app site coordinator</button>`,
    queue: () => `${coord ? `<div class="card"><b>${esc(site)}</b></div>` : `<label class="field"><span>Feast site</span><select class="input" data-coordsite>${COORD_SITES.map((x) => `<option ${x.site === site ? 'selected' : ''}>${esc(x.site)}</option>`).join('')}</select></label>`}<label class="field"><span>Paste a page or list</span><textarea class="input" data-input="adminPaste" placeholder="Paste the Feast site page, speaker schedule or housing list">${esc(S.adminPaste || '')}</textarea></label><button class="btn navy" data-act="toast" data-msg="Read 6 rows. Check each one below.">Read it</button>
      ${sec('Waiting for your OK')}<div class="card flush">${[[`Speaker schedule, ${site.split(',')[0]}`, '10 services · from cogwa.org'], ['Teen dance', 'Church activity · Tue, Oct 19 · from the site page'], ['Sabbath School', 'Church activity · Sat, Oct 16 · During the morning service · from the site page'], [site.startsWith('Gatlinburg') ? 'Gatlinburg Inn' : 'Edgewater Beach Resort', 'Hotel · group rate $149 · from the housing list']].map(([n, s]) => `<div class="row" style="cursor:default"><span class="txt"><span class="name">${n}</span><span class="sub">${s}</span></span><button class="btn" style="min-height:2.4rem;padding:.2rem .8rem" data-act="toast" data-msg="Published">Publish</button></div>`).join('')}</div>`,
    published: () => `${coord ? '' : `<label class="field"><span>Feast site</span><select class="input" data-coordsite>${COORD_SITES.map((x) => `<option ${x.site === site ? 'selected' : ''}>${esc(x.site)}</option>`).join('')}</select></label>`}<div class="card flush">${PUBLISHED.filter((x) => x.site === site).map((x) => `<div class="row" style="cursor:default"><span class="txt"><span class="name">${esc(x.what)}</span><span class="sub">${esc(x.kind)} · ${x.hid ? (x.undone ? 'Shown again' : `Hidden by ${esc(x.by)} · ${esc(x.when)}`) : x.undone ? 'Taken down' : `Published by ${esc(x.by)} · ${esc(x.when)}`}</span></span>${coord || x.undone ? '' : `<button class="btn quiet" style="min-height:2.4rem;padding:.2rem .8rem" data-act="unpublish" data-id="${x.id}">Undo</button>`}</div>`).join('') || '<div class="empty">Nothing published yet</div>'}</div>`,
    counts: () => `${coord ? `<div class="card"><b>${esc(site)}</b></div>` : `<label class="field"><span>Feast site</span><select class="input" data-coordsite>${COORD_SITES.map((x) => `<option ${x.site === site ? 'selected' : ''}>${esc(x.site)}</option>`).join('')}</select></label>`}<div class="card flush">${site.startsWith('Gatlinburg') ? CHURCH.map((a) => { const c = churchTotal(a); return row({ icon: 'hall', tint: 't-blue', name: esc(a.title), sub: `${dayShort(a.date)} · ${c.adults} adults · ${c.kids} kids`, end: `<b>${c.adults + c.kids}</b>` }); }).join('') : '<div class="empty">No church activities yet</div>'}</div>`,
    links: () => `${coord ? `<div class="card"><b>${esc(site)}</b></div>` : `<label class="field"><span>Feast site</span><select class="input" data-coordsite>${COORD_SITES.map((x) => `<option ${x.site === site ? 'selected' : ''}>${esc(x.site)}</option>`).join('')}</select></label>`}<div class="card">${[['COGWA Events', 'events', site.startsWith('Gatlinburg') ? 'cogwa.org/events/feast' : ''], ['Facebook group', 'facebook', site.startsWith('Gatlinburg') ? SITE.facebook : ''], ['Webcast', 'webcast', site.startsWith('Gatlinburg') ? SITE.webcast : ''], ...SITE.cogwa.map(([k, n, url]) => [n, k, site.startsWith('Gatlinburg') ? url : ''])].map(([n, k, v]) => { const key = `${site}|${k}`; return `<label class="field"><span>${n}</span><input class="input" data-link="${esc(key)}" value="${esc(key in S.links ? S.links[key] : v)}" placeholder="Paste the link"></label>${coord ? '' : `<button class="btn quiet" style="min-height:2.4rem;align-self:flex-start" data-act="copyLink" data-site="${esc(site)}" data-k="${k}" data-v="${esc(v)}" data-n="${esc(n)}">${ic('arrows')} Copy to all sites</button>`}`; }).join('')}<button class="btn navy" data-act="toast" data-msg="Saved. Shows on the Feast site page.">Save links</button></div>`,
    held: () => `<div class="card flush">${[['Riverside Café', '“Ask for the turkey sausage, it is great.”'], ['Seafood Shack', 'Tip: “Grilled chicken is the safe pick.”']].map(([n, s]) => `<div class="row" style="cursor:default"><span class="txt"><span class="name">${n}</span><span class="sub">${s}</span></span><button class="btn" style="min-height:2.4rem;padding:.2rem .8rem" data-act="toast" data-msg="Shown on the place">OK</button><button class="btn quiet" style="min-height:2.4rem;padding:.2rem .8rem" data-act="toast" data-msg="Hidden">Hide</button></div>`).join('')}</div>`,
    reports: () => `<div class="card flush">${REPORTS.filter((r) => !r.done).map((r) => `<div class="row" style="cursor:default;flex-wrap:wrap"><button class="row" style="padding:0;flex:1 1 12rem;min-width:12rem" data-act="viewReport" data-id="${r.id}"><span class="txt"><span class="name">${esc(r.label)}</span><span class="sub">${esc(r.sub)}</span></span>${ic('chevR', 'chev')}</button><span style="display:flex;gap:.4rem;margin-left:auto"><button class="btn danger" style="min-height:2.4rem;padding:.2rem .8rem" data-act="hideReport" data-id="${r.id}">Hide</button><button class="btn quiet" style="min-height:2.4rem;padding:.2rem .8rem" data-act="keepReport" data-id="${r.id}">Keep</button></span></div>`).join('') || '<div class="empty">No reports</div>'}</div>`,
    qr: () => `<div class="card" style="align-items:center;text-align:center"><b style="font-size:var(--text-lg)">Rate the places you've been. Scan me.</b>${qrSvg()}<div class="wrap-any">feast.immotus.app/rate/gatlinburg</div></div><button class="btn main" data-act="print">${ic('print')} Print card</button>`,
  };
  return `<header class="bar">${S.fromApp ? `<button class="back" data-back aria-label="Back">${ic('back')}</button>` : ''}<h1>${S.fromApp ? '' : ic('shield')}<span>${coord ? 'App site coordinator' : 'App admin'}</span></h1>${info(coord ? 'coord' : 'admin')}</header><main class="screen"><div class="chips" style="flex-wrap:wrap">${tabs.map(([k, l]) => `<button class="chip ${t === k ? 'on' : ''}" data-act="adminTab" data-t="${k}">${l}</button>`).join('')}</div>${body[t]()}</main>`;
};

// ---------- the frame ----------
const TABS = [['home', 'home', 'Home'], ['cal', 'calendar', 'Calendar'], ['explore', 'compass', 'Explore'], ['social', 'chat', 'Social'], ['wallet', 'wallet', 'Wallet']];
const KTABS = [['ktoday', 'sun', 'Today'], ['kmoney', 'wallet', 'My money'], ['kfeast', 'calendar', 'Whole Feast']];
// A teen's bar swaps Wallet for My money; a kid whose parent turned on Can message gets Messages (decision 90).
// Home's Today (Jen, Dec 5): plans already over fold into **Earlier today**; the one on now (started in the last 2 hours) and the rest show, up to HOME_MAX, then "N more today".
const HOME_MAX = 5;
const splitNow = (list) => { const n = nowMin(); const started = list.filter((p) => toMin(p.time) <= n); const last = started[started.length - 1]; const cur = last && (last.until ? n <= toMin(last.until) : n - toMin(last.time) <= 120) ? last : null; const earlier = started.filter((p) => p !== cur); return { earlier, rest: list.filter((p) => !earlier.includes(p)) }; };
// Now bar (Jen, Dec 5): on today's calendar, a gold line at the current time, between the plan that started and the next one. It moves as the clock runs.
const NOWBAR = () => `<div class="nowbar noprint" role="note"><span>Now · ${time12(hhmm(nowMin()))}</span></div>`;
function placeNow() {
  const list = document.querySelector('.cal-list'); if (!list) return;
  const isToday = S.when === 'during' && list.dataset.day === today();
  let bar = list.querySelector('.nowbar');
  if (!isToday || list.querySelector('.empty')) { if (bar) bar.remove(); return; }
  if (!bar) { list.insertAdjacentHTML('afterbegin', NOWBAR()); bar = list.querySelector('.nowbar'); }
  bar.querySelector('span').textContent = `Now · ${time12(hhmm(nowMin()))}`;
  const next = [...list.querySelectorAll('[data-t]')].find((r) => toMin(r.dataset.t) > nowMin());
  if (next) { if (bar.nextElementSibling !== next) list.insertBefore(bar, next); } else if (list.lastElementChild !== bar) list.appendChild(bar);
}
// Opening the calendar on today jumps to what's on now: the plan that started within the last 2 hours, or else the next one (Jen, Dec 5).
function jumpNow() {
  const list = document.querySelector('.cal-list'), bar = list && list.querySelector('.nowbar'); if (!bar) { window.scrollTo(0, 0); return; }
  const prev = bar.previousElementSibling, cur = prev && prev.dataset.t && (prev.dataset.u ? nowMin() <= toMin(prev.dataset.u) : nowMin() - toMin(prev.dataset.t) <= 120) ? prev : null;
  const target = cur || bar.nextElementSibling || bar;
  const head = document.querySelector('header.bar'), top = target.getBoundingClientRect().top + window.scrollY - (head ? head.getBoundingClientRect().bottom : 0) - 12;
  window.scrollTo(0, Math.max(0, top - (target === bar.nextElementSibling ? bar.offsetHeight + 4 : 0)));
}
setInterval(placeNow, 30000);
const tabsFor = () => (isKid() ? (me().canMsg ? [...KTABS, ['kmsg', 'chat', 'Messages']] : KTABS) : isTeen() ? TABS.map((t) => (t[0] === 'wallet' ? ['tmoney', 'wallet', 'My money'] : t)) : elsewhere() ? TABS.map((t) => (t[0] === 'wallet' ? ['wallet', 'split', 'Shared costs'] : t)) : TABS);
SCREENS.tmoney = () => KSCREENS.kmoney();
const demoBar = () => `<div class="demo noprint"><b>Prototype</b> · sample data
  <select data-demo="page" aria-label="Page"><option value="app" ${S.page === 'app' ? 'selected' : ''}>The app</option><option value="signup" ${S.page === 'signup' && !S.suInvite ? 'selected' : ''}>Sign up</option><option value="signupInvite" ${S.page === 'signup' && S.suInvite ? 'selected' : ''}>Sign up (from a group invite)</option><option value="rate" ${S.page === 'rate' ? 'selected' : ''}>Public rating page</option><option value="admin" ${S.page === 'admin' ? 'selected' : ''}>Admin page (Jen)</option><option value="coord" ${S.page === 'coord' ? 'selected' : ''}>Admin page (app site coordinator)</option></select>
  <span class="seg demo-seg"><button class="${S.when === 'before' ? 'on' : ''}" data-demo-when="before">Before the Feast</button><button class="${S.when === 'during' ? 'on' : ''}" data-demo-when="during">During the Feast</button></span>
  <select data-demo="me" aria-label="Whose phone">${VIEWS.map((v) => `<option value="${v.id}" ${S.me === v.id ? 'selected' : ''}>${v.label}</option>`).join('')}</select></div>`;

function render() {
  let html;
  if (S.page !== 'app') html = PAGES[S.page]();
  else {
    const top = S.stack[S.stack.length - 1];
    const kid = isKid();
    const tab = kid && !S.tab.startsWith('k') ? 'ktoday' : !kid && S.tab.startsWith('k') ? 'home' : S.tab;
    S.tab = tab;
    const screen = top ? (SCREENS[top.r] || KSCREENS[top.r])(top.id) : (kid ? KSCREENS : SCREENS)[tab]();
    const un = unreadCount();
    const tabs = tabsFor().map(([k, i, l]) => `<button class="tab ${tab === k && !top ? 'on' : ''}" data-tab="${k}">${ic(i)}${l}${(k === 'social' || k === 'kmsg') && un ? `<span class="dot">${un}</span>` : ''}</button>`).join('');
    html = screen + `<nav class="tabs">${tabs}</nav>`;
  }
  const sheet = S.sheet ? `<div class="veil" data-act="close"><div class="sheet" data-stop>${SHEETS[S.sheet.k](S.sheet.o)}</div></div>` : '';
  const popText = S.pop ? (S.pop.startsWith('chat:') ? ['Messages', `${INFO.chat[1]} ${chatEnds(S.pop.slice(5))}`] : S.pop.startsWith('tip:') ? (() => { const pl = placeById(S.pop.slice(4)); return ['Clean-food tip', `${pl.name}: ${pl.tip}`]; })() : INFO[S.pop]) : null;
  const pop = S.pop ? `<div class="veil" data-pop-close style="align-items:center"><div class="pop" data-stop><b>${esc(popText[0])}</b><p>${esc(popText[1])}</p><button class="btn navy" data-pop-close>OK</button></div></div>` : '';
  const toast = S.toast ? `<div class="toast">${esc(S.toast.msg)}${S.toast.undo ? '<button data-act="undo">Undo</button>' : ''}</div>` : '';
  root.className = `app ${isKid() && S.page === 'app' ? 'kid' : ''}`;
  // Keep what's typed and where the sheet is scrolled when the same sheet redraws.
  const oldSheet = root.querySelector('.sheet');
  const keys = (box) => { const seen = {}; return [...box.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([data-fresh]),textarea')].map((el) => { const b = el.dataset.cost || el.dataset.age || el.dataset.sheet || el.dataset.input || `${el.closest('label,.field')?.querySelector('span')?.textContent || ''}|${el.placeholder}`; seen[b] = (seen[b] || 0) + 1; return [el, `${b}#${seen[b]}`]; }); };
  const kept = {}; let scroll = 0, sameSheet = false;
  if (oldSheet && S.sheet && oldSheet.dataset.k === S.sheet.k) { sameSheet = true; scroll = oldSheet.scrollTop; keys(oldSheet).forEach(([el, k]) => { kept[k] = el.value; }); }
  root.innerHTML = demoBar() + html + sheet.replace('class="sheet" data-stop', `class="sheet" data-stop data-k="${S.sheet ? S.sheet.k : ''}"`) + pop + toast;
  const newSheet = root.querySelector('.sheet');
  if (sameSheet && newSheet) { keys(newSheet).forEach(([el, k]) => { if (kept[k] !== undefined) el.value = kept[k]; }); newSheet.scrollTop = scroll; }
  slidersReady(); chipsReady();
  placeNow();
}

let toastTimer;
let taps = 0; // counts taps, so a message knows which tap it came from
const toast = (msg, undo = null) => { S.toast = { msg, undo, tap: taps }; clearTimeout(toastTimer); toastTimer = setTimeout(() => { S.toast = null; render(); }, 3500); };
// An earlier message goes away when a sheet opens, so it never covers the sheet's buttons; one from the same tap stays.
const open = (k, o = {}) => { if (S.toast && S.toast.tap !== taps) S.toast = null; S.sheet = { k, o }; };
const close = () => { S.sheet = null; };
const setGoing = (aid, m, v) => { if (v) { GOING[aid].add(m); NOT_GOING[aid].delete(m); } else { GOING[aid].delete(m); NOT_GOING[aid].add(m); } };

const ACT = {
  close, day: (d) => { S.day = d.d; S.jump = d.d === today(); }, print: () => window.print(),
  toast: (d) => toast(d.msg), toastClose: (d) => { close(); toast(d.msg); },
  addPlan: (d) => { if (d.id) { const p = PLANS.find((x) => x.id === d.id); open('addPlan', { ...p, vis: p.vis === 'group' && myGroups().length > 1 ? `group:${p.group || 'cm'}` : p.vis, whoPick: [...whoOf(p, myFam())] }); return; }
    const o = { place: d.place || '', date: S.day || dayDefault() };
    if (d.from === 'cal') { if (S.calWho) o.whoPick = [S.calWho]; if (S.calGroup && myGroups().length > 1) o.vis = `group:${S.calGroup}`; }
    open('addPlan', o); },
  sheetSet: (d) => { S.sheet.o[d.k] = d.v; },
  approx: () => { S.sheet.o.approx = !S.sheet.o.approx; },
  pickSlot: (d) => { const o = S.sheet.o; o.slot = d.v; if (!o.timeSet) o.time = SLOT_TIME[d.v] || o.time; },
  pickPlace: (d) => { S.sheet.o.place = S.sheet.o.place === d.v ? '' : d.v; },
  calWho: (d) => { S.calWho = d.m; },
  calGroup: (d) => { S.calGroup = d.g; },
  svcMark: (d) => { const m = (SVC_MARKS[d.id] = SVC_MARKS[d.id] || {}); if (d.v === 'missed') { open('svcWhy', { id: d.id, m: d.m }); return; } m[d.m] = { status: d.v }; toast(`${PEOPLE[d.m].name}: ${P_SVC_STATUS[d.v]}`); },
  svcWhy: (d) => { const o = S.sheet.o; SVC_MARKS[o.id][o.m] = { status: 'missed', why: d.v }; close(); toast(`${PEOPLE[o.m].name}: ${svcWord(SVC_MARKS[o.id][o.m])}`); },
  planWent: (d) => { const p = PLANS.find((x) => x.id === d.id); p.went = { ...(p.went || {}), [myFam()]: d.v }; toast(d.v === 'yes' ? 'Marked went' : "Marked didn't go"); },
  coordSite: (d) => { S.coordSite = d.v; },
  nameCoord: () => open('nameCoord', { site: S.coordSite || 'Panama City Beach, FL' }),
  sheetSite: (d) => open('siteCoords', { site: d.v }),
  nameCoordFor: (d) => open('nameCoord', { site: d.v }),
  removeCoord: (d) => { const x = COORD_SITES.find((y) => y.site === d.site); const i = x.who.indexOf(d.who); x.who.splice(i, 1); toast(`Removed ${d.who}`, () => x.who.splice(i, 0, d.who)); },
  hideOpen: (d) => open('hideOpen', { id: d.id }),
  hideOpenGo: (d, also) => { if (S.sheet) close(); const x = OPEN.find((y) => y.id === d.id); const was = x.status; const who = S.page === 'admin' ? 'jen' : S.page === 'coord' && !S.fromApp ? 'amy' : S.me; x.status = { kind: 'cancel', hidden: true, by: who };
    const pub = { id: 'u' + nextId++, site: SITE.name, what: x.title, kind: 'Open activity', hid: x.id, by: `${PEOPLE[who].name} ${famName(PEOPLE[who].fam).replace(/^The /, '').replace(/s$/, '')}`, when: 'Just now' }; PUBLISHED.unshift(pub);
    toast('Hidden', () => { x.status = was; PUBLISHED.splice(PUBLISHED.indexOf(pub), 1); if (also) also(); }); },
  unpublish: (d) => { const x = PUBLISHED.find((y) => y.id === d.id); if (x.hid) { const o = OPEN.find((y) => y.id === x.hid); const was = o.status; o.status = null; x.undone = true; toast(`${x.what} shown again`, () => { o.status = was; x.undone = false; }); return; } x.undone = true; toast(`${x.what} taken down`, () => { x.undone = false; }); },
  sendTo: (d) => open('sendTo', { what: d.what, q: '' }),
  sendVia: (d) => { const w = S.sheet.o.what; close(); toast(d.how === 'email' ? `Opens your email to ${d.to} with ${w}` : d.how === 'text' ? `Opens your messages to ${d.to} with ${w}` : `Opens your messages with ${w}`); },
  whoAll: () => { const o = S.sheet.o; const fam = famMembers(myFam()).map((m) => m.id); o.whoPick = (o.whoPick || fam).length === fam.length ? [] : fam; },
  whoOne: (d) => { const o = S.sheet.o; const l = [...(o.whoPick || famMembers(myFam()).map((m) => m.id))]; const i = l.indexOf(d.m); if (i >= 0) l.splice(i, 1); else l.push(d.m); o.whoPick = l; },
  planWho: (d) => { const p = PLANS.find((x) => x.id === d.id); const l = [...whoOf(p, myFam())]; const i = l.indexOf(d.m); if (i >= 0) l.splice(i, 1); else l.push(d.m); p.who = { ...(p.who || {}), [myFam()]: l }; },
  pickWho: (d) => { const p = PLANS.find((x) => x.id === d.id); open('pickWho', { id: d.id, whoPick: [...whoOf(p, myFam())] }); },
  saveWho: () => { const o = S.sheet.o; const p = PLANS.find((x) => x.id === o.id); p.who = { ...(p.who || {}), [myFam()]: o.whoPick }; close(); toast(o.whoPick.length ? `Going: ${names(o.whoPick)}` : 'Marked not going'); },
  late: (d) => { const x = d.open ? OPEN.find((o) => o.id === d.id) : PLANS.find((p) => p.id === d.id); open('late', { id: d.id, open: d.open, fam: d.fam, mins: 10, count: d.open ? x.joined.length : 0 }); },
  change: (d) => { const x = d.open ? OPEN.find((o) => o.id === d.id) : PLANS.find((p) => p.id === d.id); open('change', { id: d.id, open: d.open, fam: d.fam, what: 'time', time: x.time, count: d.open ? x.joined.length : 0 }); },
  sendLate: () => { const o = S.sheet.o; const x = o.open ? OPEN.find((y) => y.id === o.id) : PLANS.find((y) => y.id === o.id); x.status = { kind: 'late', mins: Number(o.mins), by: S.me, note: o.note || '' }; close(); toast(o.open ? `Sent to ${o.count} families` : o.fam ? `Sent to ${famName(myFam())}` : `Sent to ${G(x.group).fams.length} families`); },
  sendChange: () => {
    const o = S.sheet.o; const x = o.open ? OPEN.find((y) => y.id === o.id) : PLANS.find((y) => y.id === o.id); close();
    if (o.what === 'time') { x.time = o.time; x.status = { kind: 'change', text: `Moved to ${time12(o.time)}`, by: S.me, note: o.note || '' }; }
    else if (o.what === 'place') { x.place = ''; x.words = o.place || 'New place'; x.status = { kind: 'change', text: `Now at ${o.place || 'a new place'}`, by: S.me, note: o.note || '' }; }
    else x.status = { kind: 'cancel', by: S.me, note: o.note || '' };
    toast(o.open ? `Sent to ${o.count} families` : o.fam ? `Sent to ${famName(myFam())}` : `Sent to ${G(x.group).fams.length} families`);
  },
  savePlan: () => {
    const o = S.sheet.o; close();
    if (minor() && !me().canEdit && o.vis !== 'me') { const slot = o.slot || slotFor(o.place); const at = o.place ? placeById(o.place).name : o.words || ''; ASKS.push({ id: 'k' + nextId++, kid: S.me, fam: myFam(), date: o.date || S.day || dayDefault(), time: o.time || SLOT_TIME[slot] || '12:30', slot, place: o.place || '', where: o.words || '', words: at ? `Can we go to ${at}?` : `Can we add ${slot.toLowerCase()}?`, answer: 'waiting' }); toast('Sent to a parent'); return; }
    if (o.vis && o.vis.startsWith('group:')) { o.group = o.vis.slice(6); o.vis = 'group'; }
    if ((o.slot || slotFor(o.place)) === 'Church activity' && !o.id) { const a = CHURCH.find((x) => x.id === o.church); if (!a) { toast('Pick a church activity'); open('addPlan', o); return; } const who = o.whoPick || famMembers(myFam()).map((m) => m.id); who.forEach((m) => { GOING[a.id].add(m); NOT_GOING[a.id].delete(m); }); S.day = a.date; toast(`Going: ${a.title}`); return; }
    if (o.id) { const p = PLANS.find((x) => x.id === o.id); const PLAN_WAS = { time: p.time, place: p.place }; const moved = (o.time && o.time !== p.time) || (o.place || '') !== (p.place || '');
      Object.assign(p, { date: o.date, slot: o.slot, place: o.place, vis: o.vis, group: o.group, time: o.time || p.time, until: o.until || '', approx: !!o.approx, note: o.note ?? p.note }); if (o.whoPick) p.who = { ...(p.who || {}), [myFam()]: o.whoPick };
      if (moved && p.vis !== 'me') { p.status = { kind: 'change', text: [o.time && o.time !== PLAN_WAS.time ? `now ${time12(p.time)}` : '', (o.place || '') !== (PLAN_WAS.place || '') ? `now at ${p.place ? placeById(p.place).name : 'a new place'}` : ''].filter(Boolean).join(', ').replace(/^n/, 'N'), by: S.me, note: o.notice || '' }; toast('Plan changed. Everyone on it was told.'); return; }
      toast('Plan changed'); return; }
    if (o.fromAsk) { const a = ASKS.find((x) => x.id === o.fromAsk); if (a) { a.answer = 'added'; a.on = today(); } }
    const p = { id: 'p' + nextId++, date: o.date || S.day || dayDefault(), slot: o.slot || slotFor(o.place), time: o.time || SLOT_TIME[o.slot || slotFor(o.place)] || '12:30', title: o.place ? placeById(o.place).name : o.words || o.slot || 'Plan', until: o.until || '', approx: !!o.approx, place: o.place || '', words: o.place ? '' : o.words || '', note: o.note || '', vis: o.vis || 'family', group: o.group, fam: myFam(), by: S.me };
    if (o.whoPick) p.who = { [myFam()]: o.whoPick };
    if (p.vis === 'invited') p.invited = [];
    PLANS.push(p); S.day = p.date; toast('Plan added', () => PLANS.splice(PLANS.indexOf(p), 1));
  },
  deletePlan: (d) => { const i = PLANS.findIndex((p) => p.id === d.id); const [p] = PLANS.splice(i, 1); S.stack.pop(); toast('Plan deleted', () => PLANS.splice(i, 0, p)); },
  // Linked: Lifehack's own form opens with the plan, day, category and amount filled in (CLAUDE.md 4.9).
  openLife: (d = {}) => { close(); toast(`Opens Lifehack${d.plan || d.where || d.amt || d.hd ? ': Log Feast expense, filled in' : ''}`); },
  linkedApps: () => open('linked'), linkLife: () => open('linkLife'),
  linkDone: () => { LINKED[S.me] = true; delete ELSEWHERE[S.me]; close(); toast('Lifehack linked'); },
  unlink: () => { LINKED[S.me] = false; close(); toast('Lifehack unlinked', () => { LINKED[S.me] = true; }); },
  logExpense: (d) => linked() ? ACT.openLife(d) : open('logExpense', { amt: d.amt ? String(d.amt) : '', what: d.what || '', cat: d.cat || 'Food', hd: d.hd || '', plan: d.plan || '', where: d.where || '', ...(d.date ? { date: d.date, showDate: true } : {}) }),
  pad: (d) => { const o = S.sheet.o; let a = String(o.amt || ''); if (d.k === '⌫') a = a.slice(0, -1); else if (!(d.k === '.' && a.includes('.')) && !(a.includes('.') && a.split('.')[1].length >= 2)) a += d.k; o.amt = a; },
  addMoney: (d = {}) => open('addMoney', { amt: d.amt ? String(d.amt) : '', date: today(), note: '' }),
  saveMoney: () => { const o = S.sheet.o; const w = wallet(); const amt = Number(o.amt || 0); if (!w) return; if (!amt) { toast('Enter an amount'); return; } close(); const x = { date: o.date || today(), amount: amt, note: (o.note || '').trim() || 'Money in', by: o.eid ? findEntry(o.eid).x.by : S.me }; if (o.eid) { const old = findEntry(o.eid).x; const was = { ...old }; Object.assign(old, x); toast('Saved', () => Object.assign(old, was)); return; } w.moves.unshift(x); toast(`${money(amt)} added`, () => w.moves.splice(w.moves.indexOf(x), 1)); },
  saveExpense: () => {
    const o = S.sheet.o; const w = wallet(); if (!w) return; if (!Number(o.amt || 0)) { toast('Enter an amount'); return; } if (o.cat === 'Offering' && !o.hd) { toast('Pick First holy day or Last Great Day'); return; } close();
    const off = o.cat === 'Offering'; const old = o.eid && findEntry(o.eid).x; const was = old && { ...old };
    const x = { date: (!off && o.plan && planDate(o.plan)) || o.date || today(), cat: o.cat || 'Food', hd: o.hd, amount: Number(o.amt || 0), note: off ? holyNote(o) : (o.what || '').trim() || o.cat || 'Expense', where: off ? '' : o.plan ? planWhere(o.plan) : (o.where || '').trim(), plan: off ? '' : o.plan || '', photo: o.photo || '', by: old ? old.by : S.me };
    if (old) Object.assign(old, x); else w.spent.unshift(x);
    const left = w.moves.reduce((t, m) => t + m.amount, 0) - w.spent.reduce((t, m) => t + m.amount, 0);
    if (left < 0 && (!old || x.amount > was.amount)) open('moreFunds', { amt: -left }); else toast('Expense saved', () => { if (old) Object.assign(old, was); else w.spent.splice(w.spent.indexOf(x), 1); });
  },
  entry: (d) => open('entry', { id: d.id }),
  actCat: (d) => { S.stack[S.stack.length - 1] = { r: 'allActivity', id: d.v }; },
  actMore: () => { const t = S.stack[S.stack.length - 1]; t.show = (t.show || ACT_SHOW) + ACT_SHOW; },
  changeEntry: (d) => { const { x, cat } = findEntry(d.id); if (cat === 'In') open('addMoney', { eid: d.id, amt: String(x.amount), date: x.date, note: x.note }); else open('logExpense', { eid: d.id, amt: String(x.amount), cat, hd: x.hd || '', plan: x.plan || '', what: cat === 'Offering' || x.note === cat ? '' : x.note, where: x.where || '', date: x.date, photo: x.photo || '' }); },
  deleteEntry: (d) => { const n = findEntry(d.id); const l = n.cat === 'In' ? wallet().moves : wallet().spent; const i = l.indexOf(n.x); l.splice(i, 1); close(); toast('Deleted', () => l.splice(i, 0, n.x)); },
  kidSpend: (d = {}) => open('kidSpend', { amt: '', cat: d.cat || 'Fun', hd: d.hd || '', plan: d.plan || '', where: d.where || '' }),
  saveKidSpend: () => { const o = S.sheet.o; if (!Number(o.amt || 0)) { toast('Enter an amount'); return; } if (o.cat === 'Offering' && !o.hd) { toast('Pick First holy day or Last Great Day'); return; } close(); const x = { date: (o.cat !== 'Offering' && o.plan && planDate(o.plan)) || today(), kind: 'spent', cat: o.cat, hd: o.hd, amount: Number(o.amt || 0), note: o.cat === 'Offering' ? holyNote(o) : (o.what || '').trim() || o.cat, where: o.cat === 'Offering' ? '' : o.plan ? planWhere(o.plan) : (o.where || '').trim(), plan: o.cat === 'Offering' ? '' : o.plan || '', photo: o.photo || '' }; KIDMONEY[S.me].unshift(x); if (kidLeft(S.me) < 0) open('moreFunds', { amt: -kidLeft(S.me), kid: true }); else toast('Saved', () => KIDMONEY[S.me].splice(KIDMONEY[S.me].indexOf(x), 1)); },
  kidGot: (d = {}) => open('kidGot', { amt: d.amt ? String(d.amt) : '', src: 'gift' }),
  saveKidGot: () => { const o = S.sheet.o; const amt = Number(o.amt || 0); if (!amt) { toast('Enter an amount'); return; } if (o.src === 'gift' && !(o.from || '').trim()) { toast('Enter who the gift is from'); return; } close(); const x = { date: today(), kind: 'in', src: o.src, from: (o.from || '').trim(), amount: amt }; KIDMONEY[S.me].unshift(x); toast('Saved', () => KIDMONEY[S.me].splice(KIDMONEY[S.me].indexOf(x), 1)); },
  giveKid: (d) => open('giveKid', { id: d.id, amt: '' }),
  saveGive: (d) => { const o = S.sheet.o; const amt = Number(o.amt || 0); const src = o.src || 'me'; if (!amt) { toast('Enter an amount'); return; } if (src === 'gift' && !(o.from || '').trim()) { toast('Enter who the gift is from'); return; } close(); KIDMONEY[d.id].unshift({ date: today(), kind: 'in', src, from: src === 'me' ? myName() : (o.from || '').trim(), amount: amt }); if (src === 'me' && linked()) { open('lifeGive', { amt, who: PEOPLE[d.id].name }); return; } if (src === 'me' && canLog()) wallet().spent.unshift({ date: today(), cat: 'Gifts', amount: amt, note: `Gave ${PEOPLE[d.id].name} Feast money`, kid: d.id, by: S.me }); toast(`${money(amt)} added to ${PEOPLE[d.id].name}'s Feast money`); },
  kidEntry: (d) => open('kidEntry', { k: d.id, m: KIDMONEY[d.id][Number(d.i)] }),
  bigPhoto: () => { S.sheet.o.big = !S.sheet.o.big; }, dropPhoto: () => { S.sheet.o.photo = ''; },
  fixKid: (d) => { if (S.sheet) close(); const [x] = KIDMONEY[d.id].splice(Number(d.i), 1); toast('Entry removed', () => KIDMONEY[d.id].splice(Number(d.i), 0, x)); },
  sendMsg: (d) => { const w = (S.drafts[d.id] || '').trim(); if (!w) { toast('Type a message'); return; } (CHATS[d.id] = CHATS[d.id] || []).push({ by: S.me, words: w, when: 'Just now', t: msgT++ }); S.drafts[d.id] = ''; },
  muteChat: (d) => { if (S.muted.has(d.id)) { S.muted.delete(d.id); toast('Alerts on for this chat'); } else { S.muted.add(d.id); toast('Chat muted. New messages still show in Social.'); } },
  alertSw: (d) => { S.alerts[d.k] = !S.alerts[d.k]; },
  msgMenu: (d) => open('msgMenu', { id: d.id, i: Number(d.i) }),
  friendsShare: () => { const f = myFam(); if (S.hideFriends.has(f)) S.hideFriends.delete(f); else S.hideFriends.add(f); toast(S.hideFriends.has(f) ? 'Hidden from friends' : 'Shown to friends'); },
  notifMore: () => { S.notifMore = true; },
  joinedMenu: (d) => open('joinedMenu', { id: d.id, f: d.f }),
  removeJoined: (d) => { close(); const o = OPEN.find((x) => x.id === d.id); const i = o.joined.findIndex((j) => j.fam === d.f); if (i < 0) return; const [j] = o.joined.splice(i, 1); toast(`Removed ${d.f}`, () => o.joined.splice(i, 0, j)); },
  churchSetup: () => open('churchSetup', {}),
  churchDismiss: () => { const f = myFam(); S.churchSet.add(f); toast('Dismissed', () => S.churchSet.delete(f)); },
  csTick: (d) => { const o = S.sheet.o; o.picked = o.picked.includes(d.id) ? o.picked.filter((x) => x !== d.id) : [...o.picked, d.id]; },
  csSave: () => { const o = S.sheet.o; close(); o.picked.forEach((id) => { const a = CHURCH.find((x) => x.id === id); actFor(a).forEach((m) => setGoing(a.id, m.id, true)); }); S.churchSet.add(myFam()); toast(`Saved · ${o.picked.length} on your calendar`); },
  reportAsk: (d) => { if (S.sheet) close(); open('reportWhy', { kind: d.kind, id: d.id, i: d.i, what: d.kind === 'open' ? 'activity' : d.kind === 'post' ? (d.i != null ? 'reply' : 'post') : 'message' }); },
  reportSend: () => { const o = S.sheet.o; if (!o.why) return; S.reported.add(reportKey(o.kind, o.id, o.i)); const why = `${o.why}${o.note ? `: ${o.note}` : ''}`;
    if (o.kind === 'msg') { ACT.reportMsg({ id: o.id, i: o.i, why }); return; }
    if (o.kind === 'open') { const x = OPEN.find((y) => y.id === o.id); REPORTS.push({ id: 'r' + nextId++, kind: 'open', oid: x.id, label: `Open activity: “${x.title}”`, sub: 'Reported by 1 person', head: 'Open activity', title: x.title, lines: [`${dayShort(x.date)} · ${time12(x.time)}`, x.place ? placeById(x.place).name : x.words, `Host: ${hostName(x)} · For: ${x.forWho}`], words: x.note, by: `Reported by ${myName()} (${famName(myFam())})`, why }); }
    if (o.kind === 'post') { const x = POSTS.find((y) => y.id === o.id); const r = o.i != null ? x.replies[Number(o.i)] : null; REPORTS.push({ id: 'r' + nextId++, kind: 'post', label: `Board ${r ? 'reply' : 'post'}: “${r ? r.words.slice(0, 40) : x.title}”`, sub: 'Reported by 1 person', head: r ? 'Board reply' : 'Board post', title: r ? '' : x.title, lines: [r ? `${r.by} · ${r.fam}` : `${x.by || ''}`].filter(Boolean), words: r ? r.words : x.words, by: `Reported by ${myName()} (${famName(myFam())})`, why }); }
    close(); toast('Reported. An app admin will review it.'); },
  reportMsg: (d) => { const m = CHATS[d.id][Number(d.i)]; const where = d.id.startsWith('x:') ? `Chat with ${chatInfo(d.id).name}` : `${chatInfo(d.id).name} chat`; if (!REPORTS.some((r) => r.chat === d.id && r.i === Number(d.i))) REPORTS.push({ id: 'r' + nextId++, kind: 'msg', chat: d.id, i: Number(d.i), label: `Message: “${m.words}”`, sub: `${msgName(m)} · ${where} · Reported by 1 person`, head: 'Message', lines: [`${msgName(m)} · ${m.when}`, where], words: m.words, by: `Reported by ${myName()} (${famName(myFam())})`, why: d.why }); close(); toast('Reported. An app admin will review it.'); },
  viewReport: (d) => open('report', { id: d.id }),
  hideReport: (d) => { if (S.sheet) close(); const r = REPORTS.find((x) => x.id === d.id); if (r.oid) { r.done = true; ACT.hideOpenGo({ id: r.oid }, () => { r.done = false; }); return; } r.done = true; if (r.kind === 'msg') CHATS[r.chat][r.i].hidden = true; toast('Hidden', () => { r.done = false; if (r.kind === 'msg') CHATS[r.chat][r.i].hidden = false; }); },
  keepReport: (d) => { if (S.sheet) close(); const r = REPORTS.find((x) => x.id === d.id); r.done = true; toast('Kept', () => { r.done = false; }); },
  toSocial: (d) => { S.tab = 'social'; S.stack = [{ r: d.r }]; window.scrollTo(0, 0); },
  invite: (d) => open('invite', { id: d.id, picked: d.f ? [d.f] : [] }), invitePick: (d) => open('invitePick', { f: d.f }),
  pickFriend: (d) => { const p = S.sheet.o.picked; const i = p.indexOf(d.f); if (i >= 0) p.splice(i, 1); else p.push(d.f); },
  sendInvite: () => { const o = S.sheet.o; if (minor()) { if (!(o.picked || []).length) { toast('Nobody picked'); return; } close(); const q = { id: 'q' + nextId++, kid: S.me, fam: myFam(), plan: o.id, fams: [...o.picked], answer: 'waiting' }; KID_INV.push(q); toast('Sent to a parent', () => KID_INV.splice(KID_INV.indexOf(q), 1)); return; } close(); const p = PLANS.find((x) => x.id === o.id); if (p && o.picked.length) { p.vis = 'invited'; p.invited = [...(p.invited || []), ...o.picked.filter((f) => !(p.invited || []).some((i) => i.fam === f)).map((f) => ({ fam: f, ans: '', c: { adults: 2, kids: 2 } }))]; } toast(o.picked.length ? `Invited ${o.picked.join(', ')}` : 'Nobody picked'); },
  exSub: (d) => { S.exSub = d.c; }, exMore: (d) => { S.exMore[d.k] = true; },
  save: (d) => { if (S.saved.has(d.id)) S.saved.delete(d.id); else S.saved.add(d.id); toast(S.saved.has(d.id) ? 'Saved to your family list' : 'Removed from your list'); },
  split: (d) => open('split', { id: d.id }),
  ratePlace: (d) => open('ratePlace', { id: d.id, stars: 0, tips: [] }),
  rateStars: (d) => { const o = S.sheet ? S.sheet.o : S.rate; o.stars = Number(d.n); },
  rateTip: (d) => { const o = S.sheet ? S.sheet.o : S.rate; o.tips = o.tips instanceof Set ? [...o.tips] : (o.tips || []); const i = o.tips.indexOf(d.t); if (i >= 0) o.tips.splice(i, 1); else o.tips.push(d.t); },
  rateSet: (d) => { const o = S.sheet ? S.sheet.o : S.rate; o[d.k] = d.v; },
  addRate: () => { const o = S.sheet ? S.sheet.o : S.rate; o.rates = [...(o.rates || []), {}]; },
  delRate: (d) => { const o = S.sheet ? S.sheet.o : S.rate; o.rates = o.rates.filter((_, i) => i !== Number(d.i)); },
  sendRating: () => { const o = S.sheet ? S.sheet.o : S.rate; if (!ratesOk(o)) { toast('Each new rate needs an age range'); return; } if (S.sheet) { close(); toast('Rating saved'); } else { S.rate.step = 'thanks'; } },
  makeStay: (d) => open('makeStay', { id: d.id, pays: 1, fams: [...cur().fams], how: STAY.split.how === 'amounts' ? 'people' : STAY.split.how, kidShare: STAY.split.kidShare, amts: {}, date: TRIP[0] }),
  stayFate: (d) => { const o = S.sheet.o; o.fate = { ...(o.fate || {}), [d.id]: d.v }; },
  addPay: () => { S.sheet.o.pays++; },
  delPay: (d) => { const o = S.sheet.o; const i = Number(d.i); for (let j = i; j < o.pays - 1; j++) ['what', 'amount', 'due'].forEach((k) => { o[`pay${j}${k}`] = o[`pay${j + 1}${k}`]; }); ['what', 'amount', 'due'].forEach((k) => delete o[`pay${o.pays - 1}${k}`]); o.pays--; },
  saveStay: () => { const o = S.sheet.o; const pl = placeById(o.id); const name = o.name || pl.name; const num = (x) => Number(String(x || '').replace(/[^0-9.]/g, '')) || 0;
    const changing = cur().housing === 'together' && stayChanging() && STAY.place !== o.id; let carried = [];
    if (changing) { const paidPays = STAY.payments.filter((x) => x.paidOn); if (paidPays.some((x) => !(o.fate || {})[x.id])) { toast('Pick what happened to each payment'); return; }
      const oldName = placeById(STAY.place).name;
      // Moves: the payment and its paybacks carry over. Not refunded: it stays a shared cost. Refunded: whoever already paid their share back is owed it.
      paidPays.forEach((x) => { const f = o.fate[x.id], c = stayCost(x.id); if (f === 'moves') { const id = 'y' + nextId++; carried.push({ ...x, id, what: `${x.what} (from ${oldName})` }); if (c) c.stay = id; }
        if (f === 'kept' && c) { delete c.stay; c.what = `${x.what}, not refunded`; c.where = oldName; }
        if (f === 'refunded' && c) { const sh = costShares(c); Object.keys(c.back).filter((g) => c.back[g]).forEach((g) => COSTS.push({ id: 'c' + nextId++, what: `${x.what} refund`, where: oldName, date: today(), amount: sh[g], paidBy: g, how: 'amounts', kidShare: 1, fams: [g, x.paidBy], amts: { [g]: 0, [x.paidBy]: sh[g] }, back: { [x.paidBy]: false }, group: cur().id })); } });
      STAY.changed = { by: S.me, from: oldName }; }
    if (cur().housing === 'together') { const pays = Array.from({ length: o.pays }, (_, i) => ({ id: 'y' + nextId++, what: o[`pay${i}what`] || 'Payment', amount: num(o[`pay${i}amount`]), due: o[`pay${i}due`] || TRIP[0], paidBy: '', paidOn: '' })).filter((x) => x.amount); Object.assign(STAY, { name, place: o.id, checkIn: o.checkIn || TRIP[0], checkOut: o.checkOut || TRIP[TRIP.length - 1], confirm: o.confirm || '', total: num(o.total) || [...carried, ...pays].reduce((t, x) => t + x.amount, 0), setBy: S.me, split: { how: o.how, kidShare: o.kidShare, amts: { ...o.amts } }, ...(pays.length || changing ? { payments: [...carried, ...pays] } : {}) }); staySync(); }
    else Object.assign(OWN_STAYS[myFam()], { name, place: o.id, confirm: o.confirm || '' });
    close(); S.stack.push({ r: 'stay' }); toast('Stay saved'); },
  suggest: () => open('suggest'),
  walletSettings: () => open('walletSettings'),
  // Off brings the wallet back with everything in it.
  elsewhere: () => { if (ELSEWHERE[S.me]) delete ELSEWHERE[S.me]; else ELSEWHERE[S.me] = true; },
  ownWallet: () => { const w = shareOf(S.me); if (!w) { const f = WALLETS[S.me]; if (!f.fresh) return; f.fresh = false; close(); toast('My own wallet picked', () => { f.fresh = true; }); return; }
    if (w.members.length > 1) { open('leaveWallet'); return; }
    const back = walletSnap(); WALLETS[S.me] = { budget: w.budget, alloc: w.alloc, own: w.own, moves: w.moves, spent: w.spent }; SHARED.splice(SHARED.indexOf(w), 1); close(); toast('This is your own wallet again', back); },
  shareWallet: () => { if (!shareOf(S.me)) open('shareWallet', { pick: [] }); }, askWallet: () => open('shareWallet', { pick: [] }),
  pickWallet: (d) => { const o = S.sheet.o; o.pick = o.pick.includes(d.m) ? o.pick.filter((m) => m !== d.m) : [...o.pick, d.m]; },
  sendWallet: () => { const { pick } = S.sheet.o; const back = walletSnap(); let w = shareOf(S.me); if (!w) { const m = WALLETS[S.me]; [...m.spent, ...m.moves].forEach((x) => { x.by = S.me; }); w = { id: 'w' + nextId++, fam: myFam(), members: [S.me], asked: [], wants: [], budget: m.budget, alloc: m.alloc, own: m.own, moves: m.moves, spent: m.spent }; SHARED.push(w); WALLETS[S.me] = noWallet(); SHARED.forEach((x) => { x.asked = x.asked.filter((k) => k !== S.me); x.wants = x.wants.filter((k) => k !== S.me); }); }
    w.asked = [...w.asked, ...pick]; close(); toast(`Asked ${andNames(pick.map((m) => PEOPLE[m].name))}`, back); },
  cancelWalletAsk: (d) => { const w = shareOf(S.me); w.asked = w.asked.filter((m) => m !== d.m); },
  joinWallet: (d) => open('joinWallet', { id: d.id }),
  joinGo: (d) => { const w = SHARED.find((x) => x.id === d.id); const back = walletSnap(); walletTell(w, `${myName()} joined the shared wallet`, S.me); walletMerge(w, S.me); close(); S.tab = 'wallet'; S.stack = []; toast('Joined the shared wallet', back); },
  declineWallet: (d) => { const w = SHARED.find((x) => x.id === d.id); const back = walletSnap(), f = WALLETS[S.me], was = f.fresh; w.asked = w.asked.filter((m) => m !== S.me); f.fresh = false; walletTell(w, `${myName()} declined the shared wallet`); toast('Your own wallet is kept', () => { back(); f.fresh = was; }); },
  wantWallet: (d) => { const w = SHARED.find((x) => x.id === d.id); w.wants = [...w.wants, S.me]; close(); toast('Asked to join', () => { w.wants = w.wants.filter((m) => m !== S.me); }); },
  letWallet: (d) => { const w = SHARED.find((x) => x.id === d.id); const back = walletSnap(), n = PEOPLE[d.m].name; walletTell(w, `${n} joined the shared wallet`, S.me); walletMerge(w, d.m); WALLET_NEWS.push({ to: d.m, words: 'You joined the shared wallet' }); toast(`${n} joined`, back); },
  noWalletWant: (d) => { const w = SHARED.find((x) => x.id === d.id); w.wants = w.wants.filter((m) => m !== d.m); toast('Not now', () => { w.wants = [...w.wants, d.m]; }); },
  leaveGo: () => { const w = shareOf(S.me); const back = walletSnap(); w.members = w.members.filter((m) => m !== S.me); WALLETS[S.me] = noWallet(); walletTell(w, `${myName()} left the shared wallet`); close(); toast('Left the shared wallet', back); },
  catBudget: (d = {}) => { const a = d.c && (wallet().alloc || {})[d.c]; open('catBudget', { c: d.c || '', name: d.c || '', by: a ? a.by : 'pct', v: a ? String(a.v) : '' }); },
  // Switching keeps the same dollars, shown the other way.
  budBy: (d) => { const o = S.sheet.o; if (o.by === d.v) return; const x = catVals(o); o.by = d.v; o.v = String(x[d.v] || ''); },
  saveCat: () => { const o = S.sheet.o; const w = wallet(); const n = (o.name || '').trim(); const own = !o.c || (w.own || []).includes(o.c);
    if (own && !n) { toast('Enter a name'); return; } if (own && n.toLowerCase() !== o.c.toLowerCase() && [...cats().map((c) => c[0]), UNCAT, 'In'].some((c) => c.toLowerCase() === n.toLowerCase())) { toast(`${n} is already a category`); return; }
    const was = { own: [...(w.own || [])], alloc: { ...(w.alloc || {}) }, sp: w.spent.map((x) => [x, x.cat]) }; const name = own ? n : o.c; w.own = [...was.own]; w.alloc = { ...was.alloc };
    if (!o.c) w.own.push(name); else if (name !== o.c) { w.own[w.own.indexOf(o.c)] = name; w.spent.forEach((x) => { if (x.cat === o.c) x.cat = name; }); delete w.alloc[o.c]; }
    const v = costNum(o.v); if (v > 0) w.alloc[name] = { by: o.by, v }; else delete w.alloc[name];
    close(); toast('Saved', () => { w.own = was.own; w.alloc = was.alloc; was.sp.forEach(([x, c]) => { x.cat = c; }); }); },
  // Its expenses move to Uncategorized, and so does its budget.
  removeCat: (d) => { const w = wallet(); const own = w.own, alloc = w.alloc; const xs = w.spent.filter((x) => x.cat === d.c); w.own = own.filter((c) => c !== d.c); w.alloc = { ...alloc }; delete w.alloc[d.c]; xs.forEach((x) => { x.cat = UNCAT; }); close(); toast(`${d.c} removed`, () => { w.own = own; w.alloc = alloc; xs.forEach((x) => { x.cat = d.c; }); }); },
  // From Log expense on a group plan: the amount, the plan's name and day, and the families going (Jen, Dec 19; decision 154).
  splitExpense: () => { const o = S.sheet.o; ACT.addCost({ plan: o.plan, amt: o.amt }); },
  addCost: (d = {}) => { const p = d.plan && PLANS.find((x) => x.id === d.plan); const going = p && GOING[p.id] ? cur().fams.filter((f) => [...GOING[p.id]].some((m) => PEOPLE[m].fam === f)) : []; const inv = p ? (p.invitedFrom ? [{ fam: p.invitedFrom, ans: 'Going' }] : (p.invited || []).filter((i) => i.ans !== "Can't")) : [];
    const heads = Object.fromEntries(inv.map((i) => [i.fam, i.c ? { ...i.c } : { adults: '', kids: '' }]));
    open('addCost', { extra: inv.map((i) => i.fam), heads, what: p ? p.title : '', amount: d.amt && Number(d.amt) ? String(d.amt) : '', date: p ? p.date : today(), paidBy: myFam(), how: 'people', kidShare: 0.5, fams: inv.length ? [myFam(), ...inv.filter((i) => i.ans === 'Going').map((i) => i.fam)] : going.length > 1 ? going : [...cur().fams], amts: {}, plan: p ? p.id : '' }); },
  costKids: (d) => { S.sheet.o.kidShare = Number(d.v); },
  costFam: (d) => { const o = S.sheet.o; o.fams = o.fams.includes(d.f) ? o.fams.filter((f) => f !== d.f) : [...cur().fams, ...o.extra].filter((f) => f === d.f || o.fams.includes(f)); if (o.extra.includes(d.f) && o.fams.includes(d.f) && o.paidBy !== myFam()) { o.paidBy = myFam(); toast(`Paid by ${famName(myFam())}`); } },
  costFriend: (d) => { const o = S.sheet.o; o.extra = [...o.extra, d.f]; o.heads[d.f] = { adults: '', kids: '' }; o.fams = [...o.fams, d.f]; o.showFr = ''; },
  saveCost: () => { const o = S.sheet.o; const amt = costNum(o.amount); if (!(o.what || '').trim()) { toast('Enter what it was'); return; } if (!(amt > 0)) { toast('Enter the amount'); return; } if (!o.fams.some((f) => f !== o.paidBy)) { toast('Pick at least one other family'); return; } if (o.how === 'amounts' && costLeft(o)) return;
    const outside = o.extra.filter((f) => o.fams.includes(f)); const blank = o.how === 'people' && outside.find((f) => !(Number(o.heads[f].adults) + Number(o.heads[f].kids) > 0)); if (blank) { toast(`Enter how many people for ${blank}`); return; }
    close(); const c = { id: 'c' + nextId++, what: o.what.trim(), date: o.date, amount: amt, paidBy: o.paidBy, how: o.how, kidShare: o.kidShare, fams: [...o.fams], amts: { ...o.amts }, back: Object.fromEntries(o.fams.filter((f) => f !== o.paidBy).map((f) => [f, false])), plan: o.plan, group: cur().id, friend: outside.length > 0, heads: o.how === 'people' ? Object.fromEntries(outside.map((f) => [f, { adults: Number(o.heads[f].adults) || 0, kids: Number(o.heads[f].kids) || 0 }])) : {} }; COSTS.unshift(c); toast('Shared cost added', () => COSTS.splice(COSTS.indexOf(c), 1)); },
  paidBack: (d) => { const c = COSTS.find((x) => x.id === d.id); c.back[d.f] = true; toast('Marked paid back', () => { c.back[d.f] = false; }); },
  costMore: () => { S.costPages = (S.costPages || 1) + 1; },
  giftMore: () => { S.giftMore = true; },
  gift: (d) => open('gift', { id: d.id }),
  addGift: (d) => { const g = d.id && PAID_FOR.find((x) => x.id === d.id); if (!g) { open('addGift', { date: today(), repay: '' }); return; } const known = [...cur().fams.filter((f) => f !== myFam()).map(famName), ...FRIENDS[myFam()]].includes(g.who); open('addGift', { id: g.id, who: known ? g.who : '*', name: known ? '' : g.who, what: g.what, amount: g.amount ? String(g.amount) : '', date: g.date, repay: g.repay ? '1' : '' }); },
  saveGift: () => { const o = S.sheet.o; const who = o.who === '*' ? (o.name || '').trim() : o.who; const amt = costNum(o.amount);
    if (!who) { toast(o.who === '*' ? 'Enter the name' : 'Pick who paid'); return; } if (!(o.what || '').trim()) { toast('Enter what it was'); return; } if (o.repay && !(amt > 0)) { toast('Enter the amount'); return; } if (!o.date || o.date > today()) { toast('Pick a date up to today'); return; }
    close(); const vals = { who, what: o.what.trim(), amount: amt, date: o.date, repay: !!o.repay };
    if (o.id) { const g = PAID_FOR.find((x) => x.id === o.id); const was = { ...g }; Object.assign(g, vals, { paid: o.repay ? g.paid : '' }); toast('Saved', () => Object.assign(g, was)); return; }
    const g = { id: 'g' + nextId++, fam: myFam(), ...vals, paid: '' }; PAID_FOR.push(g); toast('Saved', () => PAID_FOR.splice(PAID_FOR.indexOf(g), 1)); },
  deleteGift: (d) => { const i = PAID_FOR.findIndex((x) => x.id === d.id); const [g] = PAID_FOR.splice(i, 1); close(); toast('Deleted', () => PAID_FOR.splice(i, 0, g)); },
  giftPaid: (d) => { const g = PAID_FOR.find((x) => x.id === d.id); g.paid = today(); close(); if (canLog()) open('giftLog', { id: g.id }); else toast('Marked paid back', () => { g.paid = ''; }); },
  cover: (d) => { const c = COSTS.find((x) => x.id === d.id); const left = costParts(c, d.f).filter((m) => !coveredBy(c, d.f).includes(m.id)).map((m) => m.id); if (left.length === 1) { coverGo(c, d.f, left); return; } open('cover', { id: d.id, f: d.f, pick: left }); },
  coverPick: (d) => { const o = S.sheet.o; o.pick = o.pick.includes(d.m) ? o.pick.filter((m) => m !== d.m) : [...o.pick, d.m]; },
  saveCover: () => { const o = S.sheet.o; close(); coverGo(COSTS.find((x) => x.id === o.id), o.f, o.pick); },
  payStay: (d) => { const p = STAY.payments.find((x) => x.id === d.id); open('payStay', { id: p.id, paidBy: p.paidBy || myFam(), amount: String(p.amount), date: p.paidOn || today() }); },
  // A smaller amount leaves the rest due; correcting it takes the rest away again.
  savePayStay: () => { const o = S.sheet.o, p = STAY.payments.find((x) => x.id === o.id), amt = costNum(o.amount); if (!(amt > 0)) { toast('Enter the amount'); return; } if (!o.date) { toast('Enter the date'); return; } const back = staySnap(), fresh = !p.paidOn; p.plan = p.plan || p.amount;
    STAY.payments = STAY.payments.filter((x) => x.restOf !== p.id || x.paidOn); const rest = Math.round((p.plan - amt - STAY.payments.filter((x) => x.restOf === p.id).reduce((t, x) => t + x.amount, 0)) * 100) / 100;
    Object.assign(p, { paidBy: o.paidBy, paidOn: o.date, amount: amt }); if (rest > 0) STAY.payments.splice(STAY.payments.indexOf(p) + 1, 0, { id: 'y' + nextId++, restOf: p.id, what: `Rest of ${p.what.toLowerCase()}`, due: p.due, amount: rest, paidBy: '', paidOn: '' });
    staySync(); close(); if (fresh && p.paidBy === myFam() && canLog()) open('stayLog', { amt, what: p.what, where: STAY.name, date: o.date }); toast(fresh ? `${p.what} marked paid` : 'Payment changed', () => { back(); if (S.sheet?.k === 'stayLog') close(); }); },
  unpayStay: () => { const p = STAY.payments.find((x) => x.id === S.sheet.o.id), back = staySnap(); STAY.payments = STAY.payments.filter((x) => x.restOf !== p.id || x.paidOn); Object.assign(p, { paidBy: '', paidOn: '', amount: Math.round(((p.plan || p.amount) - STAY.payments.filter((x) => x.restOf === p.id).reduce((t, x) => t + x.amount, 0)) * 100) / 100 }); staySync(); close(); toast(`${p.what} marked not paid`, back); },
  stayShares: () => open('stayShares', { amount: String(stayBooked()), fams: [...cur().fams], how: STAY.split.how, kidShare: STAY.split.kidShare, amts: { ...(STAY.split.how === 'amounts' ? STAY.split.amts : staySplit(STAY.split, stayBooked())) }, date: STAY.checkIn }),
  saveShares: () => { const o = S.sheet.o, back = staySnap(); STAY.split = { how: o.how, kidShare: o.kidShare, amts: { ...o.amts } }; staySync(); close(); toast('Split saved', back); },
  groupSettings: () => open('groupSettings'),
  housing: (d) => { (S.page === 'signup' ? GROUP : cur()).housing = d.v; },
  toggleOrg: (d) => { const o = cur().organizers; const i = o.indexOf(d.id); if (i >= 0) { if (o.length === 1) { toast('A group needs at least one organizer'); return; } o.splice(i, 1); } else o.push(d.id); },
  toggleAccess: (d) => { const p = PEOPLE[d.id]; if (p.access === 'full' && Object.values(PEOPLE).filter((x) => x.fam === p.fam && x.access === 'full').length === 1) { toast('A family needs at least one adult with full access'); return; } p.access = p.access === 'full' ? 'limited' : 'full'; },
  inviteGroup: () => open('inviteGroup'),
  member: (d) => open('member', { id: d.id }),
  canEdit: (d) => { PEOPLE[d.id].canEdit = !PEOPLE[d.id].canEdit; },
  kidSw: (d) => { PEOPLE[d.id][d.k] = !PEOPLE[d.id][d.k]; },
  setTeen: (d) => { const m = PEOPLE[d.id]; if (m.access === d.v) return; m.access = d.v; m.canMsg = d.v === 'teen'; m.canJoin = d.v === 'teen'; toast(`${m.name} is now a ${d.v}`); },
  kidPhone: (d) => open('kidPhone', { id: d.id }), kidPhoneDone: (d) => { PEOPLE[d.id].phone = true; close(); toast(`${PEOPLE[d.id].name}'s phone is set up`); },
  addMember: () => open('addMember'), saveMember: () => { close(); toast('Added to the family'); },
  confirm: (d) => open('confirm', { msg: d.msg, ok: d.ok, sub: d.sub || '', i: d.i || '' }), confirmed: (d) => { close(); toast(d.ok); },
  acceptFriend: (d) => { const a = FRIEND_ASKS[myFam()]; a.splice(a.indexOf(d.f), 1); FRIENDS[myFam()].push(d.f); toast(`Friends with ${d.f}`); },
  notNow: (d) => { const a = FRIEND_ASKS[myFam()]; a.splice(a.indexOf(d.f), 1); toast('Request set aside'); },
  addFriend: () => open('addFriend'), sendFriend: () => { close(); toast('Request sent'); },
  askFriend: (d) => toast(`Request sent to ${d.f}`),
  friendMenu: (d) => open('friendMenu', { f: d.f }),
  unfriendAsk: (d) => open('unfriend', { f: d.f }),
  unfriendGo: (d) => { const l = FRIENDS[myFam()]; const i = l.indexOf(d.f); l.splice(i, 1); close(); S.stack.pop(); toast(`Removed ${d.f}`, () => l.splice(i, 0, d.f)); },
  removeFriend: (d) => { const l = FRIENDS[myFam()]; l.splice(l.indexOf(d.f), 1); close(); toast(`Removed ${d.f}`); },
  listing: (d) => { const L = MY_LISTING[myFam()] || (MY_LISTING[myFam()] = { on: false }); L[d.k] = !L[d.k]; },
  topic: (d) => { S.boardTopic = d.t; },
  newPost: () => (S.agreed.has(S.me) ? open('newPost', { topic: S.boardTopic || 'general' }) : open('houseRules')),
  agreeRules: () => { S.agreed.add(S.me); open('newPost', { topic: S.boardTopic || 'general' }); },
  postPost: () => { const o = S.sheet.o; if (!(o.title || '').trim()) { toast('Add a title'); return; }
    const what = /\(?\d{3}\)?[\s.-]?\d{3}[\s.-]\d{4}/.test(`${o.title} ${o.words}`) ? 'phone number' : /\d+\s+\w+\s+(st|street|rd|road|ave|avenue|dr|drive|ln|lane|way|trail|blvd)\b/i.test(`${o.title} ${o.words}`) ? 'address' : '';
    if (what && !o.ok) { open('holdContact', { ...o, what }); return; } savePost(o); },
  holdEdit: () => { const o = { ...S.sheet.o }; delete o.what; open('newPost', o); },
  holdPost: () => savePost({ ...S.sheet.o, ok: true }),
  editPost: (d) => { const p = POSTS.find((x) => x.id === d.id); open('newPost', { id: p.id, topic: p.topic, title: p.title, words: p.words }); },
  deletePost: (d) => { const i = POSTS.findIndex((x) => x.id === d.id); const [p] = POSTS.splice(i, 1); S.stack.pop(); toast('Post deleted', () => POSTS.splice(i, 0, p)); },
  deleteReply: (d) => { const p = POSTS.find((x) => x.id === d.id); const i = Number(d.i); const [r] = p.replies.splice(i, 1); toast('Reply deleted', () => p.replies.splice(i, 0, r)); },
  hidePost: (d) => { const p = POSTS.find((x) => x.id === d.id); p.hidden = true; S.stack.pop(); toast('Post hidden', () => { p.hidden = false; }); },
  hideReply: (d) => { const r = POSTS.find((x) => x.id === d.id).replies[Number(d.i)]; r.hidden = true; toast('Reply hidden', () => { r.hidden = false; }); },
  reply: (d) => { const w = (S.replyText || '').trim(); if (!w) { toast('Type a reply'); return; } const p = POSTS.find((x) => x.id === d.id); p.replies.push({ by: myName(), fam: famName(myFam()), words: w, mine: S.me }); S.replyText = ''; toast('Reply posted'); },
  newOpen: (d) => { if (!d.id) { open('newOpen', {}); return; } const x = OPEN.find((o) => o.id === d.id); const m = x.forWho.match(/^Ages (\d+)(?: to (\d+)| and (up|under))$/); open('newOpen', { ...x, words: x.place ? '' : x.words, ages: m ? 'Between' : x.forWho, ageFrom: m && m[3] !== 'under' ? m[1] : '', ageTo: m ? (m[2] || (m[3] === 'under' ? m[1] : '')) : '', adultCost: x.adult || '', kidCost: x.kid || '' }); },
  postOpen: () => { const o = S.sheet.o; const ages = o.ages || 'All ages'; if (ages === 'Between' && !rangeAgeText(o)) { toast('Enter an age'); return; } if (ages !== 'Adults' && !ratesOk(o)) { toast('Each new rate needs an age range'); return; } close(); const vals = { title: o.title || 'Beach volleyball', date: o.date || addDays(FEAST.start, 3), time: o.time || '15:00', until: o.until || '', forWho: agesOf(o), place: o.place || '', adult: Number(o.adultCost) || 0, kid: Number(o.kidCost) || 0, limit: Number(o.limit) || 0, note: o.note || '' };
    if (o.id) { const x = OPEN.find((y) => y.id === o.id); const pl = x.place && placeById(x.place); const wasWhere = pl ? pl.name : x.words; const wasTime = x.time; Object.assign(x, vals); x.words = vals.place ? '' : o.words || ''; const nowWhere = vals.place ? placeById(vals.place).name : x.words;
      const parts = [vals.time !== wasTime ? `now ${time12(vals.time)}` : '', (nowWhere || '') !== (wasWhere || '') ? `now at ${nowWhere}` : ''].filter(Boolean);
      if (parts.length) { x.status = { kind: 'change', text: parts.join(', ').replace(/^n/, 'N'), by: S.me, note: o.notice || '' }; toast('Saved. Everyone who joined was told.'); return; } }
    else { OPEN.push({ id: 'o' + nextId++, host: myFam(), ...vals, words: vals.place ? '' : o.words || 'Riverside court', joined: [] }); GOING['o' + (nextId - 1)] = new Set(); NOT_GOING['o' + (nextId - 1)] = new Set(); } toast(o.id ? 'Saved' : 'Posted to the site'); },
  cancelOpen: (d) => open('cancelPlan', { id: d.id, open: 1 }),
  cancelPlan: (d) => open('cancelPlan', { id: d.id }),
  cancelPlanGo: () => { const o = S.sheet.o; const x = o.open ? OPEN.find((y) => y.id === o.id) : PLANS.find((y) => y.id === o.id); const was = x.status; close(); x.status = { kind: 'cancel', by: S.me, note: o.notice || '' }; toast(o.open ? 'Activity cancelled. Everyone who joined was told.' : 'Plan cancelled. Everyone on it was told.', () => { x.status = was; }); },
  joinOpen: (d) => { const o = OPEN.find((x) => x.id === d.id); const fam = famMembers(myFam()); const add = fam.slice(0, spotsLeft(o)); add.forEach((m) => setGoing(o.id, m.id, true)); if (FAMS[o.host]) HOST_NEWS.push({ o: o.id, fam: famName(myFam()), c: countOf(add, o.date), kind: 'join' }); toast(add.length < fam.length ? `Joined · ${add.length} of ${fam.length}, no more spots` : `Joined ${o.title}`, () => add.forEach((m) => GOING[o.id].delete(m.id))); },
  leaveOpen: (d) => { famMembers(myFam()).forEach((m) => { GOING[d.id].delete(m.id); NOT_GOING[d.id].delete(m.id); }); const o = OPEN.find((x) => x.id === d.id); if (FAMS[o.host]) HOST_NEWS.push({ o: o.id, fam: famName(myFam()), kind: 'leave' }); toast("Marked can't go"); },
  goAll: (d) => { const fam = famMembers(myFam()); const all = fam.every((m) => GOING[d.id].has(m.id)); const o = OPEN.find((x) => x.id === d.id); if (!all && o && fam.filter((m) => !GOING[d.id].has(m.id)).length > spotsLeft(o)) { toast('No more spots'); return; } fam.forEach((m) => setGoing(d.id, m.id, !all)); },
  go1: (d) => { const o = OPEN.find((x) => x.id === d.id); if (d.v === '1' && o && !spotsLeft(o)) { toast('No more spots'); return; } setGoing(d.id, d.m, d.v === '1'); },
  goSelf: (d) => { const o = OPEN.find((x) => x.id === d.id); if (!GOING[d.id].has(S.me) && o && !spotsLeft(o)) { toast('No more spots'); return; } setGoing(d.id, S.me, !GOING[d.id].has(S.me)); },
  askGo: (d) => { const a = CHURCH.find((x) => x.id === d.id) || OPEN.find((x) => x.id === d.id); ASKS.push({ id: 'k' + nextId++, kid: S.me, fam: myFam(), date: a.date, time: a.time, place: a.place || 'golf', words: `Can I go to ${a.title}?`, answer: 'waiting' }); toast('Sent to a parent'); },
  // Add it opens Add plan filled in from the kid's request, with the kid ticked; the parent ticks who takes them (decision 111).
  answerKidInv: (d) => { const q = KID_INV.find((x) => x.id === d.id); if (d.v === 'sent') { const p = PLANS.find((x) => x.id === q.plan); p.vis = 'invited'; p.invited = [...(p.invited || []), ...q.fams.filter((f) => !(p.invited || []).some((i) => i.fam === f)).map((f) => ({ fam: f, ans: '', c: { adults: 2, kids: 2 } }))]; q.answer = 'sent'; q.on = today(); toast(`Invited ${q.fams.join(', ')}`); } else { q.answer = 'no'; q.on = today(); toast(`${PEOPLE[q.kid].name} will see Not this time`); } },
  answerAsk: (d) => { const a = ASKS.find((x) => x.id === d.id); if (d.v === 'added') { open('addPlan', { date: a.date, time: a.time, timeSet: true, slot: a.slot || slotFor(a.place), place: a.place || '', words: a.where || '', vis: 'family', whoPick: [a.kid], fromAsk: a.id }); return; } a.answer = d.v; a.on = today(); toast('Answered: Not this time'); },
  answerInvite: (d) => { const i = INVITES_IN.find((x) => x.id === d.id);
    if (d.v === "Can't") { const was = i.ans; i.ans = "Can't"; const k = PLANS.findIndex((p) => p.fromInvite === i.id); const [gone] = k >= 0 ? PLANS.splice(k, 1) : []; toast("Answered: Can't", () => { i.ans = was; if (gone) PLANS.push(gone); }); return; }
    open('inviteWho', { id: i.id, v: d.v, whoPick: [...(i.who || famMembers(myFam()).map((m) => m.id))] }); },
  saveInviteWho: () => { const o = S.sheet.o; const i = INVITES_IN.find((x) => x.id === o.id); close(); i.ans = o.v; i.who = o.whoPick;
    let p = PLANS.find((x) => x.fromInvite === i.id);
    if (!p) { p = { id: 'p' + nextId++, fromInvite: i.id, invitedFrom: i.from, date: i.date, slot: i.place && placeById(i.place).cat === 'Breakfast' ? 'Breakfast' : 'Other', time: i.time, title: i.title, place: i.place || '', words: i.words || '', vis: 'family', fam: myFam(), by: S.me }; PLANS.push(p); }
    p.who = { [myFam()]: o.whoPick }; toast(`Answered: ${o.v}`); },
  letIn: (d) => open('letIn', { who: d.who, step: '' }), letInYes: () => { S.sheet.o.step = 'yes'; }, letInNo: () => { S.sheet.o.step = 'call'; }, letInDone: () => { close(); toast('Let back in'); },
  settingsTile: (d) => { const m = { profile: () => open('profile'), phones: () => toast(minor() ? 'Change your PIN' : 'This phone and Mike’s tablet. Add a phone shows a code.'), recovery: () => toast('Print a new recovery sheet'), family: () => S.stack.push({ r: 'family' }), group: () => S.stack.push({ r: 'group' }), groups: () => S.stack.push({ r: 'groups' }), site: () => S.stack.push({ r: 'site' }), past: () => S.stack.push({ r: 'past' }), walletSet: () => open('walletSettings'), friends: () => S.stack.push({ r: 'friends' }), listing: () => S.stack.push({ r: 'listing' }), linked: () => open('linked'), alerts: () => open('alerts'), admin: () => { S.fromApp = true; S.page = S.me === 'jen' ? 'admin' : 'coord'; S.admin = S.me === 'jen' ? 'sites' : 'queue'; }, signout: () => toast('Signed out') }; m[d.k](); },
  su: (d) => { S.suHist.push(S.signup); if (d.alone) S.suAlone = true; S.signup = d.n; }, suDone: () => { S.page = 'app'; S.signup = 'email'; S.suHist = []; S.suAlone = false; S.tab = 'home'; S.stack = []; },
  rateTab: (d) => { S.rate.tab = d.t; }, ratePick: (d) => { Object.assign(S.rate, { step: 'place', place: d.id, stars: 0, tips: [], kids: '', again: '' }); },
  rateBack: () => { S.rate.step = 'list'; }, rateAnother: () => { S.rate.step = 'list'; }, rateSuggest: () => { S.rate.step = 'suggest'; }, rateSuggestSent: () => { S.rate.step = 'list'; toast('Sent for review'); },
  adminTab: (d) => { S.admin = d.t; },
  svcDay: (d) => { S.svcDay = d.d; },
  pickSite: (d) => { S.suSite = d.v; },
  // Jen only: most site links are the same everywhere (Jen, Dec 4, decision 76).
  copyLink: (d) => { const own = `${d.site}|${d.k}`; const v = own in S.links ? S.links[own] : d.v; const before = {}; COORD_SITES.forEach((x) => { const key = `${x.site}|${d.k}`; before[key] = S.links[key]; S.links[key] = v; }); toast(`${d.n} copied to ${COORD_SITES.length} sites`, () => Object.entries(before).forEach(([key, old]) => { if (old === undefined) delete S.links[key]; else S.links[key] = old; })); },
  changeSite: () => open('changeSite'),
  actKind: (d) => { S.actKind = d.k; },
  fold: (d) => { if (S.folds.has(d.k)) S.folds.delete(d.k); else S.folds.add(d.k); },
  undo: () => { const u = S.toast?.undo; S.toast = null; if (u) u(); },
};

const slideStep = (track) => { const c = track.children[0]; return c ? c.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 12) : 300; };
const slideUpdate = (sl) => { const track = sl.querySelector('.track'); const n = track.children.length; if (!n) return; const w = slideStep(track); const visible = Math.max(1, Math.floor((track.clientWidth + (parseFloat(getComputedStyle(track).columnGap) || 0) + 2) / w)); const first = Math.round(track.scrollLeft / w) + 1; const max = track.scrollWidth - track.clientWidth - 2;
  sl.querySelector('.count').textContent = n > visible ? `${Math.min(first, n)} / ${n}` : ''; sl.querySelector('.prev').disabled = track.scrollLeft <= 2; sl.querySelector('.next').disabled = track.scrollLeft >= max; sl.querySelector('.arrows').style.visibility = n > visible ? 'visible' : 'hidden'; if (sl.classList.contains('people')) sl.querySelector('.slider-ctl').style.display = n > visible ? '' : 'none'; };
// A chip row that slides keeps its place through a redraw, and the picked chip is always in view.
const chipX = {};
const chipsReady = () => root.querySelectorAll('[data-keepx]').forEach((c) => { c.scrollLeft = chipX[c.dataset.keepx] || 0; const on = c.querySelector('.on'); if (!on) return; const a = on.getBoundingClientRect(), b = c.getBoundingClientRect(); if (a.left < b.left) c.scrollLeft -= b.left - a.left + 8; else if (a.right > b.right) c.scrollLeft += a.right - b.right + 8; });
root.addEventListener('scroll', (e) => { if (e.target.dataset?.keepx) chipX[e.target.dataset.keepx] = e.target.scrollLeft; }, true);
const slidersReady = () => root.querySelectorAll('[data-slider]').forEach((sl) => { const track = sl.querySelector('.track'); const k = sl.dataset.slider; if (S.slides[k]) track.scrollLeft = S.slides[k]; slideUpdate(sl); });
root.addEventListener('scroll', (e) => { const tr = e.target; if (!tr.classList || !tr.classList.contains('track')) return; const sl = tr.closest('[data-slider]'); S.slides[sl.dataset.slider] = tr.scrollLeft; requestAnimationFrame(() => slideUpdate(sl)); }, true);
addEventListener('resize', () => root.querySelectorAll('[data-slider]').forEach(slideUpdate));
const turnCard = (f) => { const on = f.classList.toggle('flipped'); if (on) S.flipped.add(f.dataset.flip); else S.flipped.delete(f.dataset.flip); f.querySelector('.front').setAttribute('aria-hidden', on); f.querySelector('.back').setAttribute('aria-hidden', !on); };
root.addEventListener('keydown', (e) => { const f = e.target.closest?.('.flip'); if (f && e.target === f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); turnCard(f); } });
// Press and drag a sliding row with a finger or a mouse; on release it settles on the nearest card (Jen, Dec 5).
// A drag never counts as a tap on the card under it. The arrows still work.
let drag = null;
root.addEventListener('pointerdown', (e) => { const track = e.target.closest?.('.slider .track'); if (!track || e.button > 0) return; drag = { track, x: e.clientX, y: e.clientY, left: track.scrollLeft, moved: false, id: e.pointerId }; });
root.addEventListener('pointermove', (e) => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x; const dy = e.clientY - drag.y;
  if (!drag.moved) { if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) { if (Math.abs(dy) > 10) drag = null; return; } drag.moved = true; drag.track.classList.add('dragging'); try { drag.track.setPointerCapture(e.pointerId); } catch (err) { /* not capturable */ } }
  drag.track.scrollLeft = drag.left - dx; e.preventDefault(); });
const dragEnd = () => { if (!drag) return; const d = drag; drag = null; if (!d.moved) return; const w = slideStep(d.track); const target = Math.round(d.track.scrollLeft / w) * w;
  d.track.classList.remove('dragging'); d.track.scrollTo({ left: target, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); d.track.dataset.dragged = '1'; setTimeout(() => { delete d.track.dataset.dragged; }, 50); };
root.addEventListener('pointerup', dragEnd); root.addEventListener('pointercancel', dragEnd);
root.addEventListener('click', (e) => { const t = e.target.closest?.('.slider .track'); if (t && t.dataset.dragged) { e.stopPropagation(); e.preventDefault(); } }, true);
root.addEventListener('click', (e) => {
  taps++;
  const t = e.target;
  const arrow = t.closest('[data-slide]'); if (arrow) { const track = arrow.closest('[data-slider]').querySelector('.track'); track.scrollBy({ left: Number(arrow.dataset.slide) * slideStep(track), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return; }
  if (!t.closest('a, button, input, select, label, textarea')) { const f = t.closest('.flip'); if (f) { turnCard(f); return; } }
  if (t.closest('[data-pop-close]') && (t.closest('[data-pop-close]') === t || !t.closest('[data-stop]') || t.closest('button[data-pop-close]'))) { S.pop = null; render(); return; }
  const el = t.closest('[data-info],[data-tip],[data-act],[data-go],[data-tab],[data-back],[data-demo-when]');
  if (!el) return;
  if (el.dataset.act === 'close' && el.classList.contains('veil') && t.closest('[data-stop]')) return;
  if (el.dataset.info) { S.pop = el.dataset.info; render(); return; }
  if (el.dataset.tip) { S.pop = `tip:${el.dataset.tip}`; render(); return; }
  if (el.dataset.demoWhen) { S.when = el.dataset.demoWhen; S.day = ''; render(); return; }
  if (el.hasAttribute('data-back')) { if ((S.page === 'admin' || S.page === 'coord') && S.fromApp) { S.page = 'app'; S.fromApp = false; render(); return; } if (S.page === 'signup') { S.signup = S.suHist.pop() || 'email'; if (S.signup === 'group') S.suAlone = false; } else S.stack.pop(); render(); return; }
  if (el.dataset.tab) { S.tab = el.dataset.tab; S.stack = []; S.day = ''; render(); if (S.tab === 'cal' || S.tab === 'kfeast' || S.tab === 'ktoday') jumpNow(); else window.scrollTo(0, 0); return; }
  if (el.dataset.go) { if (el.dataset.go === 'activities') S.actKind = ''; if (el.dataset.go !== 'cal') S.stack.push({ r: el.dataset.go, id: el.dataset.id }); close(); render(); window.scrollTo(0, 0); return; }
  const fn = ACT[el.dataset.act];
  if (fn) { fn(el.dataset); render(); if (S.jump) { S.jump = false; jumpNow(); } }
});
root.addEventListener('change', (e) => {
  if (e.target.hasAttribute('data-receipt')) { // the phone's camera or photos; shrunk before it's kept
    const f = e.target.files[0], o = S.sheet?.o; if (!f || !o) return; const url = URL.createObjectURL(f), img = new Image();
    img.onload = () => { const k = Math.min(1, 1200 / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); o.photo = c.toDataURL('image/jpeg', 0.8); URL.revokeObjectURL(url); render(); };
    img.onerror = () => { URL.revokeObjectURL(url); toast("That photo couldn't be opened"); render(); }; img.src = url; return; }
  if (e.target.hasAttribute('data-exsort')) { S.exSort = e.target.value; S.exMore = {}; render(); return; }
  if (e.target.hasAttribute('data-coordsite')) { S.coordSite = e.target.value; render(); return; }
  const k = e.target.dataset.demo;
  if (k === 'page') { S.fromApp = false; S.suInvite = e.target.value === 'signupInvite'; S.suSite = ''; S.signup = 'email'; S.suHist = []; S.page = S.suInvite ? 'signup' : e.target.value; S.sheet = null; S.admin = S.page === 'admin' ? 'sites' : 'queue'; }
  if (k === 'me') { S.me = e.target.value; S.stack = []; S.sheet = null; S.tab = isKid() ? 'ktoday' : 'home'; }
  if (k) render(); // typing in a box never redraws the page (Jen, Dec 4: boxes jumped to the top)
});
// Commas go in once you leave the box; only that box changes.
root.addEventListener('focusout', (e) => { const k = e.target.dataset?.budbox; if (k && k !== 'pct') e.target.value = boxNum(cents2(costNum(e.target.value))); });
root.addEventListener('input', (e) => {
  if (e.target.dataset.bud || e.target.dataset.budbox) { budLive(e.target); return; }
  if (e.target.dataset.input === 'exploreQ') { S.exploreQ = e.target.value; const pos = e.target.selectionStart; render(); const i = root.querySelector('[data-input="exploreQ"]'); i.focus(); i.setSelectionRange(pos, pos); }
  if (e.target.dataset.input === 'reply') S.replyText = e.target.value;
  if (e.target.dataset.input === 'chat') S.drafts[e.target.dataset.chat] = e.target.value;
  if (e.target.dataset.input === 'suSite') S.suSite = e.target.value;
  if (e.target.dataset.input === 'adminPaste') S.adminPaste = e.target.value;
  if (e.target.dataset.link) S.links[e.target.dataset.link] = e.target.value;
  if (e.target.dataset.cost) { const o = S.sheet ? S.sheet.o : S.rate; const [i, k] = e.target.dataset.cost.split(':'); if (k) o.rates[Number(i)][k] = e.target.value; else o[i + 'Cost'] = e.target.value; }
  if (e.target.dataset.age) { (S.sheet ? S.sheet.o : S.rate)[e.target.dataset.age] = e.target.value; }
  if (e.target.dataset.sheet && S.sheet) { S.sheet.o[e.target.dataset.sheet] = e.target.value; if (e.target.dataset.sheet === 'time') S.sheet.o.timeSet = true; }
  if (e.target.dataset.sheet === 'plan' && S.sheet) render();
  if (e.target.dataset.chead && S.sheet) { S.sheet.o.heads[e.target.dataset.chead][e.target.dataset.k] = e.target.value.replace(/\D/g, ''); costLive(); }
  if (e.target.dataset.camt && S.sheet) { S.sheet.o.amts[e.target.dataset.camt] = e.target.value; costLive(); }
  if (e.target.dataset.costlive !== undefined && ['addCost', 'makeStay'].includes(S.sheet?.k)) costLive();
  if (e.target.dataset.sheet === 'q' && S.sheet) { const pos = e.target.selectionStart; render(); const i = root.querySelector('[data-sheet="q"]'); i.value = S.sheet.o.q; i.focus(); i.setSelectionRange(pos, pos); }
});
render();
