// Who's going (docs/PLAN.md part 1, "Church activities" and "Open activities"; session 4b).
// A family marks each member Going or Not going. Every family sees only the count:
// adults, and kids by age band on the activity's day. Names never leave the family.
// Feast Planner's own file (not copied from Lifehack); kid or adult follows Lifehack's rule
// in families.js: 18 and over is an adult; with no birth date, the kid/adult choice decides.
import { ageOn, KID_AGE } from './families.js';

export const BANDS = [
  { id: 'u3', label: 'under 3', max: 2 },
  { id: 'a3', label: 'ages 3 to 5', max: 5 },
  { id: 'a6', label: 'ages 6 to 12', max: 12 },
  { id: 'teen', label: 'teens 13 to 17', max: KID_AGE - 1 },
];
export const NO_AGE = { id: 'na', label: 'age not given' };

// 'adult', or the kid's band id on that day.
export function groupOn(member, day) {
  const age = ageOn(member?.born || '', day);
  if (age != null) {
    if (age >= KID_AGE) return 'adult';
    return (BANDS.find((b) => age <= b.max) || BANDS[BANDS.length - 1]).id;
  }
  return member?.kidAdult === 'kid' ? NO_AGE.id : 'adult';
}

export const emptyCount = () => ({ adults: 0, kids: 0, u3: 0, a3: 0, a6: 0, teen: 0, na: 0 });

// The plain count a family sends for one activity: members are the ones ticked Going.
export function countOf(members, day) {
  const c = emptyCount();
  for (const m of members || []) {
    const g = groupOn(m, day);
    if (g === 'adult') c.adults++;
    else { c.kids++; c[g]++; }
  }
  return c;
}

// All families' counts together.
export function addCounts(list) {
  const t = emptyCount();
  for (const c of list || []) for (const k of Object.keys(t)) t[k] += Number(c?.[k]) || 0;
  return t;
}

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

// "42 going: 30 adults, 12 kids (3 under 3, 4 ages 3 to 5, 3 ages 6 to 12, 2 teens 13 to 17)"
export function countText(c) {
  const total = c.adults + c.kids;
  if (!total) return 'No one going yet';
  const parts = [c.adults ? plural(c.adults, 'adult', 'adults') : '', c.kids ? plural(c.kids, 'kid', 'kids') : ''].filter(Boolean).join(', ');
  const bands = [...BANDS, NO_AGE].filter((b) => c[b.id]).map((b) => `${c[b.id]} ${b.label}`);
  return `${total} going: ${parts}${c.kids && bands.length ? ` (${bands.join(', ')})` : ''}`;
}

// "2 adults, 3 kids", for one family's line on the organizer's list.
export const familyLine = (c) => [c.adults ? plural(c.adults, 'adult', 'adults') : '', c.kids ? plural(c.kids, 'kid', 'kids') : ''].filter(Boolean).join(', ') || 'No one';
