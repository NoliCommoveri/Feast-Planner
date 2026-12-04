// Who's going: counts by adults and kids' age bands on the activity's day (docs/plan/06-activities.md).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupOn, countOf, addCounts, countText, familyLine } from '../public/js/core/going.js';

const day = '2027-10-18';

test('age bands follow the age on the activity day', () => {
  assert.equal(groupOn({ born: '2025-11-01' }, day), 'u3');
  assert.equal(groupOn({ born: '2024-10-18' }, day), 'a3', '3 on the day itself');
  assert.equal(groupOn({ born: '2021-10-19' }, day), 'a3', 'still 5 the day before turning 6');
  assert.equal(groupOn({ born: '2017-03-14' }, day), 'a6');
  assert.equal(groupOn({ born: '2012-01-20' }, day), 'teen');
  assert.equal(groupOn({ born: '2009-10-18' }, day), 'adult', '18 on the day');
});

test('with no birth date, the kid/adult choice decides; never a guess', () => {
  assert.equal(groupOn({ kidAdult: 'kid' }, day), 'na');
  assert.equal(groupOn({ kidAdult: 'adult' }, day), 'adult');
  assert.equal(groupOn({}, day), 'adult');
});

test('a family count adds up, and counts from many families add together', () => {
  const c = countOf([{ born: '1990-06-02' }, { born: '1988-09-21' }, { born: '2017-03-14' }, { born: '2025-11-01' }, { kidAdult: 'kid' }], day);
  assert.deepEqual([c.adults, c.kids, c.u3, c.a6, c.na], [2, 3, 1, 1, 1]);
  const all = addCounts([c, { adults: 2, kids: 1, teen: 1 }]);
  assert.deepEqual([all.adults, all.kids, all.teen, all.u3], [4, 4, 1, 1]);
});

test('the words families see', () => {
  assert.equal(countText(addCounts([])), 'No one going yet');
  assert.match(countText({ adults: 30, kids: 12, u3: 3, a3: 4, a6: 5, teen: 0, na: 0 }), /^42 going: 30 adults, 12 kids \(3 under 3/);
  assert.equal(familyLine({ adults: 1, kids: 0 }), '1 adult');
  assert.equal(familyLine({ adults: 2, kids: 3 }), '2 adults, 3 kids');
});
