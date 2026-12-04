// /ops: Jen's page for running Feast Planner (the KennelOS pattern, copied from Lifehack).
// Everything done to the Worker's data happens here, in a browser, never in a terminal
// (CLAUDE.md rule 1).
//
// Access is the OPS_TOKEN Worker secret, typed in once and held in a signed, same-origin,
// HttpOnly cookie. Until the secret is set the page refuses everything and says how to set
// it: it never falls open. No script runs on it.
//
// It shows counts, times and each free allowance against its limit (amber at 70%), never
// anyone's records, names, emails, device names or keys. New migrations apply by themselves
// on the first request after a deploy (gate.js); one still pending here means that failed,
// and Apply pending runs it again and shows the error. The sign-up switch lives here too.
import { applyPending, migrationStatus } from './migrate.js';
import { schemaReady } from './gate.js';
import { usageToday } from './usage.js';
import { HOUR, timingSafeEqual } from './lib/util.js';

const COOKIE = 'ops_session';
const SESSION_SECONDS = 12 * HOUR / 1000;
const SECRETS = ['OPS_TOKEN', 'RESEND_API_KEY', 'TURNSTILE_SECRET', 'ANTHROPIC_API_KEY'];
const TABLES = ['settings', 'usage_daily'];
const D1_LIMIT_BYTES = 5 * 1024 ** 3;
const enc = new TextEncoder();

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const yesNo = (v) => (v ? '<span class="ok">yes</span>' : '<span class="bad">no</span>');
export const size = (n) => (n < 1024 ? `${n} bytes` : n < 1024 ** 2 ? `${(n / 1024).toFixed(1)} KB` : n < 1024 ** 3 ? `${(n / 1024 ** 2).toFixed(2)} MB` : `${(n / 1024 ** 3).toFixed(2)} GB`);
const pct = (n, limit) => `${Math.round((n / limit) * 100)}%`;
const meter = (n, limit, text) => `<span class="${n >= limit * 0.7 ? 'amber' : 'ok'}">${text} (${pct(n, limit)})</span>`;

async function hmacHex(secret, message) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(message))), (b) => b.toString(16).padStart(2, '0')).join('');
}
function readCookie(request, name) {
  for (const part of (request.headers.get('Cookie') ?? '').split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) return rest.join('=');
  }
  return null;
}
async function mintCookie(secret) {
  const expires = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  return `${expires}.${await hmacHex(secret, `ops:${expires}`)}`;
}
async function cookieValid(secret, value) {
  if (!value) return false;
  const [expiresRaw, sig] = value.split('.');
  const expires = Number(expiresRaw);
  if (!Number.isFinite(expires) || expires * 1000 < Date.now()) return false;
  return timingSafeEqual(sig ?? '', await hmacHex(secret, `ops:${expires}`));
}

// ---------- health: what's set up, and counts only ----------
export async function healthCheck(env) {
  const out = {
    d1: { bound: Boolean(env.DB), reachable: false, error: null, bytes: null },
    filesBound: Boolean(env.FILES),
    secrets: Object.fromEntries(SECRETS.map((s) => [s, Boolean(env[s])])),
    schemaVersion: null, counts: {}, usage: [], signupOpen: false,
  };
  if (!env.DB) return out;
  try {
    const probe = await env.DB.prepare('SELECT 1').run();
    out.d1.reachable = true;
    out.d1.bytes = Number.isFinite(probe?.meta?.size_after) ? probe.meta.size_after : null;
    const applied = (await migrationStatus(env.DB)).filter((m) => m.state === 'applied');
    out.schemaVersion = applied.length ? applied[applied.length - 1].id : null;
    const { results } = await env.DB.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all();
    const present = new Set(results.map((r) => r.name));
    for (const t of TABLES) out.counts[t] = present.has(t) ? (await env.DB.prepare(`SELECT COUNT(*) AS n FROM ${t}`).first())?.n ?? 0 : null;
    if (present.has('usage_daily')) out.usage = await usageToday(env.DB);
    if (present.has('settings')) out.signupOpen = (await env.DB.prepare("SELECT v FROM settings WHERE k = 'signup_open'").first())?.v === '1';
  } catch (err) {
    out.d1.error = String(err?.message ?? err);
  }
  return out;
}

// ---------- pages ----------
function page(title, body, status = 200) {
  return new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${esc(title)} — Feast Planner ops</title>
<style>
  :root { color-scheme: light dark; }
  body { font: 16px/1.5 ui-sans-serif, system-ui, sans-serif; margin: 0 auto; padding: 1.25rem 1rem; max-width: 46rem; }
  h1 { font-size: 1.3rem; margin: 0 0 .25rem; }
  h2 { font-size: 1.05rem; margin: 2rem 0 .5rem; border-bottom: 1px solid #8884; padding-bottom: .25rem; }
  table { border-collapse: collapse; width: 100%; font-size: .95rem; }
  td, th { text-align: left; padding: .35rem .5rem .35rem 0; vertical-align: top; }
  code, pre { font-family: ui-monospace, monospace; font-size: .85em; }
  pre { overflow-x: auto; background: #8881; padding: .6rem; border-radius: 4px; }
  button { font: inherit; min-height: 48px; padding: .5rem 1rem; border-radius: 8px; border: 1px solid #8886; background: #8881; color: inherit; cursor: pointer; }
  button:disabled { opacity: .5; cursor: default; }
  input { font: inherit; padding: .6rem; width: 100%; box-sizing: border-box; border-radius: 8px; border: 1px solid #8886; background: transparent; color: inherit; }
  form { margin: .5rem 0; }
  .muted { opacity: .65; } .bad { color: #d93025; font-weight: 600; } .ok { color: #1e8e3e; } .amber { color: #b26a00; font-weight: 600; } .pending { font-weight: 600; }
  .note { background: #8881; padding: .6rem .8rem; border-radius: 6px; margin: .75rem 0; }
</style></head><body>${body}</body></html>`, {
    status,
    headers: {
      'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store',
      'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
      'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer',
    },
  });
}
function loginPage(message) {
  return page('Sign in', `<h1>Feast Planner ops</h1>
${message ? `<p class="bad">${esc(message)}</p>` : ''}
<form method="post" action="/ops/login">
  <p><label>Ops password<br><input type="password" name="token" autocomplete="current-password" autofocus></label></p>
  <button type="submit">Sign in</button>
</form>`);
}

async function dashboard(env, flash) {
  // Opening /ops counts as the first request after a deploy: pending updates apply now.
  if (env.DB) await schemaReady(env.DB);
  const h = await healthCheck(env);
  const migrations = h.d1.reachable ? await migrationStatus(env.DB) : [];
  const pending = migrations.filter((m) => m.state === 'pending').length;
  const drifted = migrations.some((m) => m.state === 'drifted');
  const apiState = !h.d1.bound
    ? '<p class="bad">No database yet, so sign-in and sync are off. See step 5 in docs/setup.md.</p>'
    : !h.d1.reachable ? '<p class="bad">The database is not reachable, so the API is answering 503.</p>'
      : drifted ? '<p class="bad">The API is paused: a migration has drifted (see below). Tell Claude.</p>'
        : pending ? '<p class="bad">The API is paused. Database updates apply by themselves on the first request after a deploy, so one still pending here failed. Tap Apply pending to run it again and see the error, then tell Claude.</p>'
          : '<p class="ok">Database is up to date.</p>';
  const migrationRows = migrations.map((m) => `<tr><td><code>${esc(m.id)}</code></td><td>${esc(m.name)}</td>
    <td class="${m.state === 'applied' ? 'ok' : m.state === 'pending' ? 'pending' : 'bad'}">${esc(m.state)}</td>
    <td class="muted">${esc(m.applied_at ?? '—')}</td></tr>`).join('');
  const allowanceRows = [
    ...h.usage.map((u) => `<tr><td>${esc(u.label)}</td><td>${meter(u.n, u.limit, esc(u.n.toLocaleString('en-US')))}</td></tr>`),
    h.d1.bytes != null ? `<tr><td>Database size (D1: 5 GB)</td><td>${meter(h.d1.bytes, D1_LIMIT_BYTES, esc(size(h.d1.bytes)))}</td></tr>` : '',
  ].join('');
  const countRows = Object.entries(h.counts).map(([t, n]) => `<tr><td><code>${esc(t)}</code></td><td>${n === null ? '<span class="muted">no table</span>' : esc(n)}</td></tr>`).join('');
  const signup = h.d1.reachable && h.counts.settings != null ? `<h2>Sign-up</h2>
<p>${h.signupOpen ? '<span class="ok">Open to everyone.</span>' : 'Only with a family or group code.'}</p>
<form method="post" action="/ops/signup"><input type="hidden" name="open" value="${h.signupOpen ? '0' : '1'}"><button type="submit">${h.signupOpen ? 'Close sign-up to codes only' : 'Open sign-up to everyone'}</button></form>` : '';
  return page('Ops', `<h1>Feast Planner ops</h1>
<form method="post" action="/ops/logout"><button type="submit">Sign out</button></form>
${flash ?? ''}
${apiState}
<h2>Database updates (migrations)</h2>
${h.d1.reachable
    ? `<table><tr><th>id</th><th>name</th><th>state</th><th>applied</th></tr>${migrationRows}</table>
<form method="post" action="/ops/migrate"><button type="submit"${pending ? '' : ' disabled'}>Apply pending (${pending})</button></form>
${drifted ? '<p class="bad">A migration has drifted: its file no longer matches what was applied. The API stays paused until the file is put back. Tell Claude.</p>' : ''}
${migrations.some((m) => m.state === 'orphaned') ? '<p class="bad">A migration is orphaned: it was applied, but this version doesn\'t include it (the Worker was rolled back). The API still works. Deploy a version that includes it again.</p>' : ''}`
    : `<pre>${esc(h.d1.error ?? 'No database connected yet.')}</pre>`}
${signup}
<h2>Health</h2>
<table>
  <tr><td>Database connected / reachable</td><td>${yesNo(h.d1.bound)} / ${yesNo(h.d1.reachable)}</td></tr>
  <tr><td>Photo storage (<code>feast-planner-files</code>) connected</td><td>${yesNo(h.filesBound)}</td></tr>
  ${SECRETS.map((k) => `<tr><td>Secret <code>${k}</code> set</td><td>${yesNo(h.secrets[k])}</td></tr>`).join('')}
  <tr><td>Database version</td><td>${esc(h.schemaVersion ?? 'none')}</td></tr>
</table>
<p class="muted">Only <code>OPS_TOKEN</code> is needed now. The others are added in later sessions (docs/setup.md).</p>
${allowanceRows ? `<h2>Free allowances</h2><table>${allowanceRows}</table><p class="muted">Amber at 70% of the free limit. Days are UTC, as Cloudflare counts them.</p>` : ''}
${countRows ? `<h2>Rows</h2><table>${countRows}</table><p class="muted">Counts only. Family records are encrypted on their phones; this page can't read them.</p>` : ''}`);
}

// ---------- routing ----------
export async function handleOps(request, env) {
  try {
    return await route(request, env);
  } catch (err) {
    return page('Something went wrong', `<h1>Something went wrong</h1><div class="note">The action did not complete. This is what the database reported:</div>
<pre>${esc(String(err?.message ?? err))}</pre><p><a href="/ops">Back to ops</a></p>`, 500);
  }
}
async function route(request, env) {
  const url = new URL(request.url);
  if (!env.OPS_TOKEN) {
    return page('Not set up', `<h1>Feast Planner ops</h1><div class="note"><strong>OPS_TOKEN is not set.</strong>
      In the Cloudflare dashboard open <strong>Workers &amp; Pages → feast-planner → Settings → Variables and Secrets</strong>,
      tap <strong>Add</strong>, and add <code>OPS_TOKEN</code> as a <em>Secret</em>. This page stays closed until it is set.</div>`, 503);
  }
  if (url.pathname === '/ops/login' && request.method === 'POST') {
    const form = await request.formData();
    if (!timingSafeEqual(String(form.get('token') ?? ''), env.OPS_TOKEN)) return loginPage('That password did not match.');
    return new Response(null, { status: 303, headers: {
      location: '/ops',
      'set-cookie': `${COOKIE}=${await mintCookie(env.OPS_TOKEN)}; Path=/ops; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_SECONDS}`,
    } });
  }
  if (!(await cookieValid(env.OPS_TOKEN, readCookie(request, COOKIE)))) return loginPage(null);
  if (url.pathname === '/ops/logout' && request.method === 'POST') {
    return new Response(null, { status: 303, headers: { location: '/ops', 'set-cookie': `${COOKIE}=; Path=/ops; HttpOnly; Secure; SameSite=Strict; Max-Age=0` } });
  }
  if (url.pathname === '/ops' && request.method === 'GET') return dashboard(env, null);
  if (url.pathname === '/ops/signup' && request.method === 'POST') {
    if (!env.DB || !(await schemaReady(env.DB))) return dashboard(env, '<p class="bad">The database isn\'t ready, so the switch can\'t be saved.</p>');
    const open = String((await request.formData()).get('open')) === '1';
    await env.DB.prepare("INSERT INTO settings (k, v, updated_at) VALUES ('signup_open', ?1, ?2) ON CONFLICT (k) DO UPDATE SET v = ?1, updated_at = ?2")
      .bind(open ? '1' : '0', Date.now()).run();
    return dashboard(env, `<p class="ok">${open ? 'Sign-up is open to everyone.' : 'Sign-up is back to codes only.'}</p>`);
  }
  if (url.pathname === '/ops/migrate' && request.method === 'POST') {
    if (!env.DB) return dashboard(env, '<p class="bad">No database yet.</p>');
    const { log, halted } = await applyPending(env.DB);
    if (!log.length) return dashboard(env, '<p>Nothing pending.</p>');
    const flash = log.map((e) => e.ok
      ? `<p class="ok">Applied <code>${esc(e.id)}</code> ${esc(e.name)}: ${esc(e.statements)} statements.</p>`
      : `<p class="bad">Failed on <code>${esc(e.id)}</code> ${esc(e.name)}. Nothing from this migration was applied. Tell Claude what it says below.</p>
         <pre>${esc(e.error)}</pre>
         <details><summary>${esc(e.statements)} statements in this migration</summary><pre>${esc(e.statementList.map((s, i) => `${String(i + 1).padStart(3)}  ${s};`).join('\n\n'))}</pre></details>`).join('');
    return dashboard(env, flash + (halted ? '<p class="bad">Stopped. Later migrations were not tried.</p>' : ''));
  }
  return page('Not found', '<h1>Not found</h1><p><a href="/ops">Back to ops</a></p>', 404);
}
