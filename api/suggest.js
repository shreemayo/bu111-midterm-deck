import { route, db, requireUser, body, limit, ADMINS, HttpError } from './_lib.js';

// Course suggestions for the course picker. Signed-in people only, so each person counts once per course.
// GET  /api/suggest            the most requested courses, with whether you've asked for each
// GET  /api/suggest?all=1      site owners only: every suggestion with its notes
// POST {code, school, note}    suggest a course (or add your vote and note to an existing suggestion)
// POST {id}                    "Me too" on an existing suggestion

const SCHOOLS = ['Laurier', 'Waterloo', 'Other'];
// Courses already on Study Deck, so people aren't asked to vote for them.
const LIVE = new Set(['BU111|Laurier', 'MATH 135|Waterloo', 'MATH 137|Waterloo', 'CS 135|Waterloo']);

function cleanCode(raw) {
  let c = String(raw || '').toUpperCase().replace(/[^A-Z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  c = c.replace(/^([A-Z]+)\s?(\d)/, '$1 $2'); // "econ120" -> "ECON 120"
  if (!/^[A-Z]{2,6} \d{2,4}[A-Z]?$/.test(c)) throw new HttpError(400, 'Enter a course code like ECON 120 or CS 135.');
  return c;
}
const display = (code, school) => (school === 'Laurier' ? code.replace(' ', '') : code); // Laurier writes codes without a space (BU111, EC140)

async function top(sql, uid) {
  const rows = await sql(
    `SELECT s.id, s.code, s.school, COUNT(v.user_id) AS votes, MAX(CASE WHEN v.user_id = $1 THEN 1 ELSE 0 END) AS mine
     FROM sd_suggest s JOIN sd_suggest_votes v ON v.suggest_id = s.id
     GROUP BY s.id, s.code, s.school ORDER BY votes DESC, s.id ASC LIMIT 6`, [uid]);
  return rows.map(r => ({ id: String(r.id), code: display(r.code, r.school), school: r.school, votes: Number(r.votes), mine: Number(r.mine) === 1 }));
}

export default route(['GET', 'POST'], async req => {
  const uid = await requireUser(req);
  const sql = await db();

  if (req.method === 'GET') {
    if (/[?&]all=1\b/.test(String(req.url || ''))) {
      const me = await sql('SELECT email FROM bu_users WHERE id = $1', [uid]);
      if (!me.length || !ADMINS.includes(me[0].email)) throw new HttpError(403, 'Only the site owner can see this.');
      const list = await sql(
        `SELECT s.id, s.code, s.school, COUNT(v.user_id) AS votes, MIN(v.created_at) AS first
         FROM sd_suggest s JOIN sd_suggest_votes v ON v.suggest_id = s.id
         GROUP BY s.id, s.code, s.school ORDER BY votes DESC, s.id ASC`);
      const notes = await sql(
        `SELECT v.suggest_id, v.note, v.created_at, u.name FROM sd_suggest_votes v JOIN bu_users u ON u.id = v.user_id
         WHERE v.note IS NOT NULL AND v.note <> '' ORDER BY v.created_at DESC LIMIT 500`);
      return {
        suggestions: list.map(r => ({
          id: String(r.id), code: display(r.code, r.school), school: r.school, votes: Number(r.votes), first: r.first,
          notes: notes.filter(n => String(n.suggest_id) === String(r.id)).map(n => ({ note: n.note, name: n.name, at: n.created_at }))
        }))
      };
    }
    return { top: await top(sql, uid) };
  }

  const b = body(req);
  await limit(sql, 'suggest:' + uid, 30, 60 * 60e3);
  let id;
  if (b.id) {
    const rows = await sql('SELECT id FROM sd_suggest WHERE id = $1', [Number(b.id) || 0]);
    if (!rows.length) throw new HttpError(404, 'That suggestion no longer exists.');
    id = rows[0].id;
    await sql('INSERT INTO sd_suggest_votes (suggest_id, user_id) VALUES ($1, $2) ON CONFLICT (suggest_id, user_id) DO NOTHING', [id, uid]);
  } else {
    const code = cleanCode(b.code);
    const school = SCHOOLS.includes(b.school) ? b.school : null;
    if (!school) throw new HttpError(400, 'Pick a school.');
    if (LIVE.has(display(code, school) + '|' + school)) throw new HttpError(409, `${display(code, school)} is already on Study Deck. Find it in your course list.`);
    const note = String(b.note || '').trim().slice(0, 300) || null;
    const key = code + '|' + school;
    await sql('INSERT INTO sd_suggest (key, code, school, created_by) VALUES ($1, $2, $3, $4) ON CONFLICT (key) DO NOTHING', [key, code, school, uid]);
    id = (await sql('SELECT id FROM sd_suggest WHERE key = $1', [key]))[0].id;
    await sql(
      `INSERT INTO sd_suggest_votes (suggest_id, user_id, note) VALUES ($1, $2, $3)
       ON CONFLICT (suggest_id, user_id) DO UPDATE SET note = COALESCE(EXCLUDED.note, sd_suggest_votes.note)`, [id, uid, note]);
  }
  return { ok: true, id: String(id), top: await top(sql, uid) };
});
