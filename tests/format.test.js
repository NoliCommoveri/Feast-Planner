// How dates, times and money are written, the same in the app and the prototype.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dayShort, dayLong, rangeText, time12, money, feastStatus, greeting } from '../public/js/core/format.js';

const feast = { start: '2027-10-16', end: '2027-10-23' };

test('dates and times', () => {
  assert.equal(dayShort('2027-10-16'), 'Sat, Oct 16');
  assert.equal(dayLong('2027-10-18'), 'Monday, Oct 18');
  assert.equal(rangeText(feast.start, feast.end), 'Oct 16 – Oct 23, 2027');
  assert.equal(time12('09:30'), '9:30 AM');
  assert.equal(time12('00:05'), '12:05 AM');
  assert.equal(time12('12:00'), '12:00 PM');
  assert.equal(time12('13:05'), '1:05 PM');
  assert.equal(time12('nope'), '');
});

test('money: whole dollars unless there are cents, a true minus sign', () => {
  assert.equal(money(1240), '$1,240');
  assert.equal(money(12.5), '$12.50');
  assert.equal(money(-48), '−$48');
  assert.equal(money(200, true), '+$200');
  assert.equal(money(-48, true), '−$48');
  assert.equal(money(0, true), '$0');
});

test('the Home count: days to go, then the day of the Feast', () => {
  assert.deepEqual(feastStatus('2026-12-04', feast), { big: '316 days', small: 'until the Feast' });
  assert.deepEqual(feastStatus('2027-10-15', feast), { big: '1 day', small: 'until the Feast' });
  assert.deepEqual(feastStatus('2027-10-16', feast), { big: 'Day 1', small: 'of 8' });
  assert.deepEqual(feastStatus('2027-10-23', feast), { big: 'Day 8', small: 'of 8' });
  assert.deepEqual(feastStatus('2027-10-24', feast), { big: 'Ended', small: 'Oct 23' });
  assert.equal(greeting(9), 'Good morning');
  assert.equal(greeting(13), 'Good afternoon');
  assert.equal(greeting(19), 'Good evening');
});
