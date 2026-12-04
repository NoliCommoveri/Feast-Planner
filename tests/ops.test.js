// /ops: closed without the secret, signed in with it, no script, counts only (adapted from Lifehack).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fakeD1 } from './fake-d1.js';
import worker from '../worker/src/index.js';
import { countUsage } from '../worker/src/usage.js';

const go = (env, path, { method = 'GET', form, cookie } = {}) => {
  const headers = {};
  if (cookie) headers.Cookie = cookie;
  const body = form ? new URLSearchParams(form) : undefined;
  return worker.fetch(new Request('https://feast.example' + path, { method, headers, body, redirect: 'manual' }), env);
};
async function signIn(env) {
  const res = await go(env, '/ops/login', { method: 'POST', form: { token: env.OPS_TOKEN } });
  assert.equal(res.status, 303);
  return res.headers.get('set-cookie').split(';')[0];
}

test('/ops stays closed until OPS_TOKEN is set, and says where to set it', async () => {
  const res = await go({ DB: fakeD1() }, '/ops');
  assert.equal(res.status, 503);
  assert.match(await res.text(), /Workers &amp; Pages → feast-planner → Settings → Variables and Secrets/);
});

test('/ops needs the password; a wrong one is refused', async () => {
  const env = { DB: fakeD1(), OPS_TOKEN: 'opstoken' };
  assert.match(await (await go(env, '/ops')).text(), /Ops password/);
  assert.match(await (await go(env, '/ops/login', { method: 'POST', form: { token: 'nope' } })).text(), /did not match/);
  assert.match(await (await go(env, '/ops', { cookie: 'ops_session=123.abc' })).text(), /Ops password/);
  assert.match(await signIn(env), /^ops_session=\d+\.[0-9a-f]{64}$/);
});

test('/ops allows no script', async () => {
  const res = await go({ OPS_TOKEN: 't' }, '/ops');
  assert.match(res.headers.get('content-security-policy'), /default-src 'none'/);
  assert.doesNotMatch(res.headers.get('content-security-policy'), /script-src/);
});

test('without a database, /ops says so and points to the setup step', async () => {
  const env = { OPS_TOKEN: 'opstoken' };
  const html = await (await go(env, '/ops', { cookie: await signIn(env) })).text();
  assert.match(html, /No database yet/);
  assert.match(html, /Database connected \/ reachable<\/td><td><span class="bad">no/);
});

test('opening /ops applies new migrations by itself, then shows health and counts', async () => {
  const env = { DB: fakeD1(), OPS_TOKEN: 'opstoken' };
  const cookie = await signIn(env);
  const html = await (await go(env, '/ops', { cookie })).text();
  assert.match(html, /Database is up to date/);
  assert.match(html, /0001<\/code><\/td><td>settings<\/td>\s*<td class="ok">applied/);
  assert.match(html, /Apply pending \(0\)/);
  assert.match(html, /Secret <code>OPS_TOKEN<\/code> set<\/td><td><span class="ok">yes/);
  assert.match(html, /Secret <code>RESEND_API_KEY<\/code> set<\/td><td><span class="bad">no/);
  assert.match(html, /Photo storage \(<code>feast-planner-files<\/code>\) connected<\/td><td><span class="bad">no/);
});

test('/ops shows each free allowance against its limit, amber at 70%', async () => {
  const env = { DB: fakeD1(), OPS_TOKEN: 'opstoken' };
  const cookie = await signIn(env);
  await go(env, '/ops', { cookie });
  await countUsage(env.DB, 'api_requests', 500);
  let html = await (await go(env, '/ops', { cookie })).text();
  assert.match(html, /API requests today \(Workers: 100,000 a day\)<\/td><td><span class="ok">500 \(1%\)/);
  await countUsage(env.DB, 'api_requests', 69500);
  html = await (await go(env, '/ops', { cookie })).text();
  assert.match(html, /<span class="amber">70,000 \(70%\)/);
});

test('the sign-up switch opens and closes sign-up', async () => {
  const env = { DB: fakeD1(), OPS_TOKEN: 'opstoken' };
  const cookie = await signIn(env);
  let html = await (await go(env, '/ops', { cookie })).text();
  assert.match(html, /Only with a family or group code/);
  html = await (await go(env, '/ops/signup', { method: 'POST', cookie, form: { open: '1' } })).text();
  assert.match(html, /Sign-up is open to everyone/);
  assert.equal((await env.DB.prepare("SELECT v FROM settings WHERE k = 'signup_open'").first()).v, '1');
  html = await (await go(env, '/ops/signup', { method: 'POST', cookie, form: { open: '0' } })).text();
  assert.match(html, /Sign-up is back to codes only/);
  assert.equal((await go(env, '/ops/signup', { method: 'POST', form: { open: '1' } })).status, 200, 'without the cookie: the sign-in page');
  assert.equal((await env.DB.prepare("SELECT v FROM settings WHERE k = 'signup_open'").first()).v, '0', 'and nothing changed');
});

test('when a migration failed by itself, /ops says so and Apply pending shows the error', async (t) => {
  const env = { DB: fakeD1(), OPS_TOKEN: 'opstoken' };
  await env.DB.prepare('CREATE TABLE settings (k TEXT PRIMARY KEY, v TEXT)').run();
  t.mock.method(console, 'error', () => {});
  const cookie = await signIn(env);
  let html = await (await go(env, '/ops', { cookie })).text();
  assert.match(html, /one still pending here failed/);
  assert.match(html, /Apply pending \(1\)/);
  html = await (await go(env, '/ops/migrate', { method: 'POST', cookie })).text();
  assert.match(html, /Failed on <code>0001<\/code>/);
  assert.match(html, /updated_at/);
});
