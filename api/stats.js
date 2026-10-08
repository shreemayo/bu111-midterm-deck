import { route, db, requireUser, HttpError } from './_lib.js';

// Site owners who can see the user count at /admin (comma-separated emails).
const ADMINS = (process.env.ADMIN_EMAILS || 'kuru3516@mylaurier.ca').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);

// GET /api/stats: per-question totals across all users (signed-in users only, questions with 5+ attempts).
// GET /api/stats?count=1: user totals, for site owners only.
export default route(['GET'], async req => {
  const uid = await requireUser(req);
  const sql = await db();
  if (/[?&]count=1\b/.test(String(req.url || ''))) {
    const me = await sql('SELECT email FROM bu_users WHERE id = $1', [uid]);
    if (!me.length || !ADMINS.includes(me[0].email)) throw new HttpError(403, 'Only the site owner can see this page.');
    const r = await sql(`SELECT count(*) AS users,
      count(*) FILTER (WHERE created_at > now() - interval '24 hours') AS day,
      count(*) FILTER (WHERE created_at > now() - interval '1 hour') AS hour,
      min(created_at) AS first, max(created_at) AS latest FROM bu_users`);
    return { users: Number(r[0].users), day: Number(r[0].day), hour: Number(r[0].hour), first: r[0].first, latest: r[0].latest };
  }
  const rows = await sql('SELECT qid, attempts, wrong FROM bu_qstats WHERE attempts >= 5');
  const out = {};
  for (const r of rows) out[r.qid] = [Number(r.attempts), Number(r.wrong)];
  return out;
});
