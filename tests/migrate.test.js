// Migrations apply by themselves, all or nothing (copied from Lifehack's tests, adapted).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fakeD1 } from './fake-d1.js';
import { applyPending, migrationStatus, schemaIsCurrent } from '../worker/src/migrate.js';
import { splitStatements } from '../worker/src/lib/sql.js';
import worker from '../worker/src/index.js';

const tables = async (db) => (await db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all()).results.map((r) => r.name);

test('every migration applies to an empty database and makes every table', async () => {
  const db = fakeD1();
  const { log, halted } = await applyPending(db);
  assert.equal(halted, false);
  assert.ok(log.every((l) => l.ok));
  for (const t of ['settings', 'usage_daily', '_migrations']) assert.ok((await tables(db)).includes(t), t);
  assert.equal((await db.prepare("SELECT v FROM settings WHERE k = 'signup_open'").first()).v, '0', 'sign-up starts closed');
  assert.equal(await schemaIsCurrent(db), true);
  assert.deepEqual((await applyPending(db)).log, [], 'applying twice runs nothing');
});

test('an edited migration reads as drifted and is never applied over', async () => {
  const db = fakeD1();
  await applyPending(db, [{ id: '0001', name: 'one', sql: 'CREATE TABLE a (x TEXT);' }]);
  const edited = [{ id: '0001', name: 'one', sql: 'CREATE TABLE a (x TEXT, y TEXT);' }];
  assert.equal((await migrationStatus(db, edited))[0].state, 'drifted');
  assert.equal(await schemaIsCurrent(db, edited), false);
  assert.deepEqual((await applyPending(db, edited)).log, []);
});

test('a failing migration lands nothing and stops the ones after it', async () => {
  const db = fakeD1();
  const list = [
    { id: '0001', name: 'good', sql: 'CREATE TABLE a (x TEXT);' },
    { id: '0002', name: 'bad', sql: 'CREATE TABLE b (x TEXT); INSERT INTO nowhere VALUES (1);' },
    { id: '0003', name: 'later', sql: 'CREATE TABLE c (x TEXT);' },
  ];
  const { log, halted } = await applyPending(db, list);
  assert.equal(halted, true);
  assert.deepEqual(log.map((l) => [l.id, l.ok]), [['0001', true], ['0002', false]]);
  const t = await tables(db);
  assert.ok(t.includes('a') && !t.includes('b') && !t.includes('c'));
});

test('an orphaned migration (rolled back past it) does not pause the API', async () => {
  const db = fakeD1();
  await applyPending(db, [{ id: '0001', name: 'one', sql: 'CREATE TABLE a (x TEXT);' }, { id: '0002', name: 'two', sql: 'CREATE TABLE b (x TEXT);' }]);
  const older = [{ id: '0001', name: 'one', sql: 'CREATE TABLE a (x TEXT);' }];
  assert.equal((await migrationStatus(db, older)).find((m) => m.id === '0002').state, 'orphaned');
  assert.equal(await schemaIsCurrent(db, older), true);
});

test('statements split on semicolons, but not inside strings or comments', () => {
  assert.deepEqual(splitStatements("CREATE TABLE a (x TEXT DEFAULT 'a;b'); -- c;d\nCREATE TABLE b (y TEXT);"),
    ["CREATE TABLE a (x TEXT DEFAULT 'a;b')", 'CREATE TABLE b (y TEXT)']);
});

test('a new deploy applies its pending migrations by itself on the first request, and counts it', async () => {
  const env = { DB: fakeD1() };
  assert.equal(await schemaIsCurrent(env.DB), false);
  const health = await (await worker.fetch(new Request('https://x.example/api/health'), env)).json();
  assert.deepEqual(health, { ok: true, sync: true, maintenance: false });
  assert.equal(await schemaIsCurrent(env.DB), true);
  assert.equal((await env.DB.prepare("SELECT n FROM usage_daily WHERE what = 'api_requests'").first()).n, 1);
});

test('without a database the app still answers: health says sync is off', async () => {
  const res = await worker.fetch(new Request('https://x.example/api/health'), {});
  assert.deepEqual(await res.json(), { ok: true, sync: false, maintenance: false });
  assert.equal((await worker.fetch(new Request('https://x.example/api/anything'), {})).status, 503);
});

test('a drifted migration is never re-run by itself: the API waits for Jen', async () => {
  const env = { DB: fakeD1() };
  await applyPending(env.DB);
  await env.DB.prepare("UPDATE _migrations SET checksum = 'edited' WHERE id = '0001'").run();
  const res = await worker.fetch(new Request('https://x.example/api/anything'), env);
  assert.equal(res.status, 503);
  assert.equal((await res.json()).error, 'maintenance');
});

test('a migration that fails by itself pauses the API, and is not retried on every request', async (t) => {
  const env = { DB: fakeD1() };
  // A leftover settings table without the updated_at column makes 0001's insert fail.
  await env.DB.prepare('CREATE TABLE settings (k TEXT PRIMARY KEY, v TEXT)').run();
  t.mock.method(console, 'error', () => {});
  const health = async () => (await worker.fetch(new Request('https://x.example/api/health'), env)).json();
  assert.equal((await health()).maintenance, true);
  assert.equal((await env.DB.prepare("SELECT COUNT(*) AS n FROM sqlite_master WHERE name = 'usage_daily'").first()).n, 0, 'nothing from the failed migration landed');
  assert.equal((await health()).maintenance, true);
  assert.equal(console.error.mock.callCount(), 1, 'the second request waited instead of retrying');
});
