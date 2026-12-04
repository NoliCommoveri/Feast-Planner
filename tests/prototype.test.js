// The prototype builds from the app's own core files with no name clashes, and the built page
// in the repo is the current one (rebuild it after changing proto.js, theme.css or a core file).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

test('the built prototype is up to date', () => {
  const before = readFileSync('public/prototype/index.html', 'utf8');
  execFileSync(process.execPath, ['public/prototype/build.mjs']);
  const after = readFileSync('public/prototype/index.html', 'utf8');
  assert.equal(after, before, 'public/prototype/index.html was stale: rebuilt it, commit the new one');
  assert.equal(readFileSync('public/prototype/artifact.html', 'utf8'), after);
});

test('no explanatory sentences in the prototype outside the ⓘ help (CLAUDE.md section 4)', () => {
  const src = readFileSync('public/prototype/proto.js', 'utf8');
  for (const bad of ['Yay', 'Oops', 'every day with your stuff', 'Woohoo']) assert.ok(!src.includes(bad), bad);
});

test('the drift check lists every rule file copied from Lifehack, and they exist here', async () => {
  const { COPIED } = await import('../tools/lifehack-drift.mjs');
  const { existsSync } = await import('node:fs');
  assert.equal(COPIED.length, 17);
  for (const f of COPIED) assert.ok(existsSync(f), f);
});

test("the prototype's Went / Watched online / Missed words are Lifehack's (feast.js)", async () => {
  const { SVC_STATUS, SVC_WHY } = await import('../public/js/core/feast.js');
  const src = readFileSync('public/prototype/proto.js', 'utf8');
  const grab = (name) => Function(`return ${src.match(new RegExp(`const ${name} = (.*);`))[1]}`)();
  assert.deepEqual(grab('P_SVC_STATUS'), SVC_STATUS);
  assert.deepEqual(grab('P_SVC_WHY'), SVC_WHY);
});
