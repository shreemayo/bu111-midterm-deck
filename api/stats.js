import { route, db, requireUser, ADMINS, HttpError } from './_lib.js';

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
    const out = { users: Number(r[0].users), day: Number(r[0].day), hour: Number(r[0].hour), first: r[0].first, latest: r[0].latest };
    if (/[?&]detail=1\b/.test(String(req.url || ''))) {
      // Sign-ups by school (email domain) and how many accounts have saved progress in each course.
      const schools = await sql(`SELECT school, count(*) AS n FROM (SELECT CASE WHEN email LIKE '%@uwaterloo.ca' THEN 'Waterloo'
          WHEN email LIKE '%@mylaurier.ca' OR email LIKE '%@wlu.ca' THEN 'Laurier' ELSE 'Other' END AS school FROM bu_users) t
        GROUP BY school`);
      const bu = await sql('SELECT count(*) AS n FROM bu_progress');
      const rest = await sql('SELECT course, count(*) AS n FROM sd_progress GROUP BY course');
      out.schools = Object.fromEntries(schools.map(s => [s.school, Number(s.n)]));
      out.courses = { bu111: Number(bu[0].n), ...Object.fromEntries(rest.map(c => [c.course, Number(c.n)])) };
    }
    return out;
  }
  const rows = await sql('SELECT qid, attempts, wrong FROM bu_qstats WHERE attempts >= 5');
  const out = {};
  for (const r of rows) out[r.qid] = [Number(r.attempts), Number(r.wrong)];
  return out;
});
