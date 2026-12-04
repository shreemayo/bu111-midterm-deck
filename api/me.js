import { route, db, requireUser, endSession, publicUser, courseOf, ADMINS, DOMAINS, HttpError } from './_lib.js';

// GET /api/me                  current user + saved BU111 progress (unchanged for the BU111 deck)
// GET /api/me?course=math135   current user + saved progress for that course
// GET /api/me?config=1         sign-up email domains (public)
// GET /api/me?summary=1        current user + when each course was last studied and its readiness (for the course picker)
export default route(['GET'], async (req, res) => {
  // GET /api/me?config=1: which email domains can sign up (no login needed; used by the login page).
  if (/[?&]config=1\b/.test(String(req.url || ''))) return { domains: DOMAINS };
  const uid = await requireUser(req);
  const sql = await db();
  const users = await sql('SELECT id, email, name FROM bu_users WHERE id = $1', [uid]);
  if (!users.length) { endSession(req, res); throw new HttpError(401, 'Please log in.'); }
  const user = publicUser(users[0]);

  if (/[?&]summary=1\b/.test(String(req.url || ''))) {
    const courses = {};
    const bu = await sql(`SELECT updated_at, data->'__summary' AS sum, data->'__summary_m' AS summ FROM bu_progress WHERE user_id = $1`, [uid]);
    // BU111 has two decks sharing this progress: the final deck saves __summary, the midterm deck __summary_m.
    if (bu.length) courses.bu111 = { updated_at: bu[0].updated_at, sum: bu[0].sum || null, sums: { Final: bu[0].sum || null, Midterm: bu[0].summ || null } };
    const rest = await sql(`SELECT course, updated_at, data->'sum' AS sum FROM sd_progress WHERE user_id = $1`, [uid]);
    for (const r of rest) courses[r.course] = { updated_at: r.updated_at, sum: r.sum || null };
    return { user, courses, admin: ADMINS.includes(users[0].email) };
  }

  const course = courseOf(req);
  const prog = course === 'bu111'
    ? await sql('SELECT data, updated_at FROM bu_progress WHERE user_id = $1', [uid])
    : await sql('SELECT data, updated_at FROM sd_progress WHERE user_id = $1 AND course = $2', [uid, course]);
  return { user, data: prog[0]?.data || {}, updated_at: prog[0]?.updated_at || null };
});
