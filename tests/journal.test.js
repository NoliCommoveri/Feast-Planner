// The Feast journal and the print (version 0.62.0, docs/FEAST-PLANNER-PLAN.md, session P3): the rules
// in core/feast.js, and the screens with the real section file and store.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FakeDexie } from './fake-dexie.js';
import * as fc from '../public/js/core/feast.js';
import { filesOf } from '../public/js/core/photos.js';

const r = (id, data) => ({ id, data });
// The 2027 Feast: Sat 10/16 through the Last Great Day, Sat 10/23.


test('an entry: a day she was there and not after today, words or a photo, up to 6 photos', () => {
  const days = fc.tripDays(2027, null, []).days;
  assert.match(fc.cleanJournal({ date: '2027-10-30', text: 'x' }, 2027, days, '2027-12-01').error, /day you were there/);
  assert.match(fc.cleanJournal({ date: '2027-10-20', text: 'x' }, 2027, days, '2027-10-18').error, /day you were there/);
  assert.match(fc.cleanJournal({ date: '2027-10-18', text: '  ' }, 2027, days, '2027-10-18').error, /few words or add a photo/);
  const photos = Array.from({ length: 8 }, (_, i) => ({ id: 'p' + i, kind: 'photo', extra: 1 }));
  const e = fc.cleanJournal({ date: '2027-10-18', at: '20:40', text: ' After services \r\nthe beach ', photos }, 2027, days, '2027-10-18').data;
  assert.deepEqual([e.year, e.date, e.at, e.text, e.photos.length, e.photos[0]], [2027, '2027-10-18', '20:40', 'After services \nthe beach', 6, { id: 'p0', kind: 'photo' }]);
  assert.equal(fc.cleanJournal({ date: '2027-10-18', photos: [{ id: 'a' }] }, 2027, days, '2027-10-18').data.at, '12:00');
  assert.deepEqual(filesOf('feast_journal', e), ['p0', 'p1', 'p2', 'p3', 'p4', 'p5']);
});

test('several entries a day in the order written; the tile line; the days she can write about, newest first', () => {
  const list = [r('a', { year: 2027, date: '2027-10-18', at: '21:00' }), r('b', { year: 2027, date: '2027-10-18', at: '08:40' }), r('c', { year: 2027, date: '2027-10-16', at: '20:00' }), r('d', { year: 2026, date: '2026-09-28', at: '20:00' })];
  assert.deepEqual(fc.journalOn(list, '2027-10-18').map((x) => x.id), ['b', 'a']);
  assert.equal(fc.journalLine(list, 2027), '3 entries · 2 days');
  assert.equal(fc.journalLine(list, 2026), '1 entry · 1 day');
  assert.equal(fc.journalLine(list, 2025), 'Write about your Feast');
  const t = fc.tripDays(2027, null, []);
  assert.deepEqual(fc.journalDays(t, '2027-10-18'), ['2027-10-18', '2027-10-17', '2027-10-16']);
  assert.deepEqual(fc.journalDays(t, '2027-09-01'), []);
  assert.equal(fc.journalStart(t, '2027-12-01'), '2027-10-23');
  assert.deepEqual([fc.printKindFor(t, '2027-10-18'), fc.printKindFor(t, '2027-10-24')], ['carry', 'feast']);
});

