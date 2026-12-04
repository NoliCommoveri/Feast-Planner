// Feast Planner: one Cloudflare Worker serves the app (public/), the API (/api/) and Jen's
// ops page (/ops). Cloudflare builds and deploys it by itself on every merge to main.
//
// Session 0 has no family data yet: the API answers /api/health only. The database (D1) is
// optional until Jen creates it (docs/setup.md step 5): without it the app and the prototype
// still load, and /api/health says sync is off.
import { schemaReady } from './gate.js';
import { handleOps } from './ops.js';
import { countUsage } from './usage.js';

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' },
});

async function api(request, env, ctx) {
  const url = new URL(request.url);
  if (!env.DB) return url.pathname === '/api/health' ? json({ ok: true, sync: false, maintenance: false }) : json({ error: 'offline' }, 503);
  const ready = await schemaReady(env.DB);
  if (!ready) return json(url.pathname === '/api/health' ? { ok: true, sync: true, maintenance: true } : { error: 'maintenance' }, 503);
  const counted = countUsage(env.DB, 'api_requests');
  if (ctx?.waitUntil) ctx.waitUntil(counted); else await counted;
  if (url.pathname === '/api/health') return json({ ok: true, sync: true, maintenance: false });
  return json({ error: 'not_found' }, 404);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/ops' || url.pathname.startsWith('/ops/')) return handleOps(request, env);
    if (url.pathname.startsWith('/api/')) return api(request, env, ctx);
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response('Not found', { status: 404 });
  },
};
