// The Worker's own daily counts, for the free allowances on /ops (docs/plan/11-architecture.md).
// Counts only. A failed count never fails the request it came with.
export const ALLOWANCES = [
  // what, label, daily limit (Cloudflare's free plan)
  { what: 'api_requests', label: 'API requests today (Workers: 100,000 a day)', limit: 100000 },
];
export const AMBER = 0.7;

export const utcDay = (now = Date.now()) => new Date(now).toISOString().slice(0, 10);

export async function countUsage(db, what, n = 1, now = Date.now()) {
  try {
    await db.prepare('INSERT INTO usage_daily (day, what, n) VALUES (?1, ?2, ?3) ON CONFLICT (day, what) DO UPDATE SET n = n + ?3')
      .bind(utcDay(now), what, n).run();
  } catch (err) {
    console.error(`usage count ${what}: ${err?.message ?? err}`);
  }
}

export async function usageToday(db, now = Date.now()) {
  const { results } = await db.prepare('SELECT what, n FROM usage_daily WHERE day = ?1').bind(utcDay(now)).all();
  const got = Object.fromEntries(results.map((r) => [r.what, r.n]));
  return ALLOWANCES.map((a) => ({ ...a, n: got[a.what] ?? 0, amber: (got[a.what] ?? 0) >= a.limit * AMBER }));
}
