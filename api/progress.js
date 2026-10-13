import { route, db, requireUser, body, courseOf, HttpError } from './_lib.js';

const QID = /^m[0-9a-f]{10}$/;

// PUT /api/progress              saves BU111 progress (unchanged)
// PUT /api/progress?course=...   saves progress for another course
export default route(['PUT'], async req => {
  const uid = await requireUser(req);
  const course = courseOf(req);
  const b = body(req);
  if (!b.data || typeof b.data !== 'object' || Array.isArray(b.data)) throw new HttpError(400, 'No progress data was sent.');
  const json = JSON.stringify(b.data);
  if (json.length > 400_000) throw new HttpError(413, 'Progress data is too large to save.');
  const sql = await db();

  if (course !== 'bu111') {
    const rows = await sql(
      `INSERT INTO sd_progress (user_id, course, data, updated_at) VALUES ($1, $2, $3::jsonb, now())
       ON CONFLICT (user_id, course) DO UPDATE SET data = EXCLUDED.data, updated_at = now() RETURNING updated_at`,
      [uid, course, json]);
    return { updated_at: rows[0].updated_at };
  }

  const rows = await sql(
    `INSERT INTO bu_progress (user_id, data, updated_at) VALUES ($1, $2::jsonb, now())
     ON CONFLICT (user_id) DO UPDATE SET data = EXCLUDED.data, updated_at = now() RETURNING updated_at`,
    [uid, json]);
  // Pool answer outcomes anonymously so everyone can see which questions are commonly missed.
  const tally = new Map();
  for (const a of Array.isArray(b.answers) ? b.answers.slice(0, 300) : []) {
    if (!Array.isArray(a) || !QID.test(String(a[0]))) continue;
    const t = tally.get(a[0]) || [0, 0];
    t[0] += 1; t[1] += a[1] ? 0 : 1;
    tally.set(a[0], t);
  }
  for (const [qid, [n, wrong]] of tally) {
    await sql(
      `INSERT INTO bu_qstats (qid, attempts, wrong) VALUES ($1, $2, $3)
       ON CONFLICT (qid) DO UPDATE SET attempts = bu_qstats.attempts + EXCLUDED.attempts, wrong = bu_qstats.wrong + EXCLUDED.wrong`,
      [qid, n, wrong]);
  }
  return { updated_at: rows[0].updated_at };
});
