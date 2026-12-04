// The Feast daily planner (version 0.60.0, docs/FEAST-PLANNER-PLAN.md, session P1): the rules in
// core/feast.js, and the screens with the real section file and store.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FakeDexie } from './fake-dexie.js';
import * as fc from '../public/js/core/feast.js';

const r = (id, data) => ({ id, data });
// The 2027 Feast: Sat 10/16 through the Last Great Day, Sat 10/23.


test('the days she’s there: her own days, else her hotel, else her time off, else the Feast; the hotel’s dates as a hint', () => {
  const stays = [r('s1', { year: 2027, checkIn: '2027-10-15', checkOut: '2027-10-20' }), r('s2', { year: 2027, checkIn: '2027-10-20', checkOut: '2027-10-24' }), r('s0', { year: 2026, checkIn: '2026-09-20', checkOut: '2026-10-05' })];
  let t = fc.tripDays(2027, null, stays);
  assert.deepEqual([t.leave, t.home, t.days.length, t.hint], ['2027-10-15', '2027-10-24', 10, {}]);
  t = fc.tripDays(2027, null, [], ['2027-10-14', '2027-10-15', '2027-10-25']);
  assert.deepEqual([t.leave, t.home], ['2027-10-14', '2027-10-25']);
  t = fc.tripDays(2027, null, []);
  assert.deepEqual([t.leave, t.home, t.days.length], ['2027-10-16', '2027-10-23', 8]);
  t = fc.tripDays(2027, r('feasttrip-2027', { year: 2027, leave: '2027-10-14', home: '' }), stays);
  assert.deepEqual([t.leave, t.home, t.hint], ['2027-10-14', '2027-10-24', { leave: '2027-10-15' }]);
  assert.deepEqual([fc.dayKind(t.feast, '2027-10-14'), fc.dayKind(t.feast, '2027-10-16'), fc.dayKind(t.feast, '2027-10-18'), fc.dayKind(t.feast, '2027-10-23')], ['Travel day', 'First holy day', 'Day 3 of 8', 'Last Great Day']);
  assert.equal(fc.leaveText(t), 'Leaving Thu 10/14 · Back Sun 10/24');
  assert.match(fc.cleanTripDays({ leave: '2027-10-20', home: '2027-10-18' }, 2027).error, /before you leave/);
  assert.match(fc.cleanTripDays({ leave: '2027-09-01', home: '2027-10-18' }, 2027).error, /two weeks/);
  assert.deepEqual(fc.cleanTripDays({ leave: '2027-10-14', home: '2027-10-24' }, 2027), { leave: '2027-10-14', home: '2027-10-24' });
});

test('a plan: a place, the hotel, eat in, friends or her words; a time or a block; nothing on the calendar', () => {
  const days = fc.tripDays(2027, null, []).days;
  assert.match(fc.cleanPlan({ date: '2027-10-30', slot: 'dinner', at: 'words', words: 'x' }, 2027, days).error, /day you’re there/);
  assert.match(fc.cleanPlan({ date: '2027-10-18', slot: 'dinner', at: 'place' }, 2027, days).error, /place to eat/);
  assert.match(fc.cleanPlan({ date: '2027-10-18', slot: 'church', at: 'words', words: '' }, 2027, days).error, /Family dance/);
  assert.match(fc.cleanPlan({ date: '2027-10-18', slot: 'other', at: 'words', words: 'Beach', time: '16:00', until: '13:00' }, 2027, days).error, /after its start/);
  const p = fc.cleanPlan({ date: '2027-10-18', slot: 'other', at: 'words', words: ' Beach ', time: '13:00', until: '16:00', who: ['me', 'me', 'f:a'], cost: '20' }, 2027, days).data;
  assert.deepEqual([p.words, p.who, p.cost, p.place], ['Beach', ['me', 'f:a'], 20, '']);
  assert.equal(fc.timeText(p), '1:00 pm to 4:00 pm · 3 hrs');
  assert.equal(fc.timeText({ time: '18:30', until: '' }), '6:30 pm');
  assert.equal(fc.timeText({ time: '', until: '19:00' }), '');
  assert.equal(fc.cleanPlan({ date: '2027-10-18', slot: 'dinner', at: 'place', place: 'p1', until: '20:00' }, 2027, days).data.until, ''); // no block without a start
  const look = { place: (id) => (id === 'p1' ? 'The Crab Shack' : ''), stay: () => 'Hampton Inn', friend: () => 'Cousin Beth', recipe: () => 'Chili' };
  assert.deepEqual([fc.planLabel({ at: 'place', place: 'p1' }, look), fc.planLabel({ at: 'stay', stay: 's' }, look), fc.planLabel({ at: 'in', recipe: 'x', words: '' }, look), fc.planLabel({ at: 'friend', friend: 'f', words: 'Their condo' }, look), fc.planLabel({ at: 'place', place: 'gone' }, look)],
    ['The Crab Shack', 'At Hampton Inn', 'Eat in · Chili', 'With Cousin Beth · Their condo', 'A place (removed)']);
});

test('which places fit a meal: planned that day, then a wanted thing served that weekday, then the cuisine named for the meal', () => {
  const places = [r('a', { year: 2027, kind: 'eat', name: 'Applebee’s', cat: '', items: [] }), r('b', { year: 2027, kind: 'eat', name: 'Sunrise Café', cat: 'Breakfast', items: [] }),
    r('c', { year: 2027, kind: 'eat', name: 'The Crab Shack', cat: 'Seafood', items: [{ name: 'Prime rib', days: [5, 6] }] }), r('d', { year: 2027, kind: 'eat', name: 'Diner', cat: '', items: [], day: '2027-10-22' }), r('x', { year: 2026, kind: 'eat', name: 'Old', items: [] })];
  // Fri 10/22: the diner was picked for that day, prime rib is served Fridays, and the café is for breakfast.
  assert.deepEqual(fc.placesFor(places, [], 2027, 'eat', 'breakfast', '2027-10-22').map((x) => [x.r.id, x.why]), [['d', 'Planned for this day'], ['c', 'Prime rib today'], ['b', ''], ['a', '']]);
  assert.deepEqual(fc.placesFor(places, [], 2027, 'eat', 'dinner', '2027-10-18').map((x) => x.r.id), ['a', 'd', 'b', 'c']);
  const plans = [r('n1', { year: 2027, date: '2027-10-18', slot: 'dinner', at: 'place', place: 'c' }), r('n2', { year: 2027, date: '2027-10-21', slot: 'breakfast', at: 'place', place: 'c' })];
  assert.equal(fc.plannedText(plans, 'c'), 'Mon dinner, Thu breakfast');
  assert.equal(fc.placeLine(places[2].data, fc.plannedText(plans, 'c')), 'Seafood · Planned Mon dinner, Thu breakfast');
  assert.equal(fc.firstPlanned(plans, places[2]), '2027-10-18');
  assert.equal(fc.firstPlanned(plans, places[3]), '2027-10-22');
  assert.deepEqual(fc.waitingOn(places, plans, 2027, '2027-10-22').map((x) => x.id), ['d']);
  assert.deepEqual(fc.waitingOn(places, [...plans, r('n3', { year: 2027, date: '2027-10-22', slot: 'lunch', at: 'place', place: 'd' })], 2027, '2027-10-22'), []);
});

