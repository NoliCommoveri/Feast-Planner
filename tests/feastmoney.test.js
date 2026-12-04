// Feast money and Log Feast expense (version 0.59.0, docs/TITHES-OVERVIEW-PLAN.md): the rules in
// core/feast.js, and the screens with the real section file and store.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FakeDexie } from './fake-dexie.js';
import * as fc from '../public/js/core/feast.js';
import * as tithes from '../public/js/core/tithes.js';

const plan = { mode: 'dollars', total: 0, cats: [['lodging', 'Lodging', 1400], ['food', 'Food', 800], ['fun', 'Entertainment', 200], ['other', 'Other', 0]].map(([id, name, amount]) => ({ id, name, amount, percent: 0 })) };
const exp = (date, catId, amount, more = {}) => ({ date, holyDayId: '2027-tabernacles', catId, amount, over: 0, ...more });


test('the Feast plan bars: spent of planned per category, over in amber, own money and other holy days left out', () => {
  const b = fc.feastBars(plan, [exp('2026-11-20', 'lodging', 1240), exp('2027-10-17', 'fun', 240), exp('2027-10-17', 'food', 30, { over: 30, paid: 'own' }), { date: '2027-04-21', holyDayId: '2027-passover', catId: '', amount: 50, over: 0 }, exp('2027-10-18', 'gone', 20)], 2027);
  assert.deepEqual([b.planned, b.spent, b.left], [2400, 1500, 900]);
  assert.deepEqual(b.cats.map((c) => [c.id, c.spent, c.planned, c.over]), [['lodging', 1240, 1400, 0], ['food', 0, 800, 0], ['fun', 240, 200, 40], ['other', 20, 0, 20]]);
  assert.equal(b.cats.find((c) => c.id === 'fun').pct, 100);
});

test('a day’s budget at the Feast: Food and Entertainment left when today began, over the days left', () => {
  const list = [exp('2027-10-16', 'food', 100), exp('2027-10-17', 'food', 100), exp('2027-10-18', 'fun', 90), exp('2027-10-18', 'lodging', 500)];
  const d = fc.dayBudget(plan, list, 2027, '2027-10-18');
  assert.deepEqual([d.day, d.of, d.perDay, d.spent, d.left, d.over], [3, 8, 133.33, 90, 43.33, false]);
  assert.equal(fc.dayBudget(plan, list, 2027, '2027-10-15'), null);
  assert.equal(fc.dayBudget({ ...plan, cats: plan.cats.filter((c) => !['food', 'fun'].includes(c.id)) }, list, 2027, '2027-10-18'), null);
  assert.equal(fc.dayBudget(plan, [...list, exp('2027-10-18', 'food', 60)], 2027, '2027-10-18').over, true);
});

test('Paid with: her accounts and envelopes by name, then card and her own money; own money is over for all of it', () => {
  const c = fc.paidChoices([{ id: 'tr', name: 'Truist savings' }, { id: 'x', name: '' }], [{ id: 'c1', name: 'Feast cash', amount: 200 }]);
  assert.deepEqual(c.map((x) => [x.key, x.label]), [['acct:tr', 'Truist savings'], ['acct:x', 'Your second tithe account'], ['env:c1', 'Feast cash'], ['card', 'Card or another account'], ['own', 'My own money']]);
  assert.equal(c[2].sub, 'Second tithe cash · $200 in it');
  assert.deepEqual(fc.paidFields('acct:tr'), { paid: 'acct', acct: 'tr' });
  assert.deepEqual(fc.paidFields('env:c1'), { paid: 'env', env: 'c1' });
  assert.deepEqual(fc.paidFields('own'), { paid: 'own' });
  assert.equal(fc.paidText({ paid: 'acct', acct: 'tr' }, [{ id: 'tr', name: 'Truist savings' }]), 'Truist savings');
  assert.equal(fc.paidText({ env: 'c1' }, [], [{ id: 'c1', name: 'Feast cash' }]), 'Feast cash');
  assert.equal(fc.paidText({}), '');
  assert.deepEqual(tithes.feastExtras({ place: 'p1', paid: 'own' }, { amount: 64 }), { place: 'p1', paid: 'own', over: 64 });
  assert.deepEqual(tithes.feastExtras({ stay: 's1', paid: 'acct', acct: 'tr' }, { amount: 400 }), { stay: 's1', paid: 'acct', acct: 'tr' });
});

