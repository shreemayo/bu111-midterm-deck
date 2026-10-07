import { route, db, requireUser, endSession, publicUser, HttpError } from './_lib.js';

export default route(['GET'], async (req, res) => {
  const uid = await requireUser(req);
  const sql = await db();
  const users = await sql('SELECT id, email, name FROM bu_users WHERE id = $1', [uid]);
  if (!users.length) { endSession(req, res); throw new HttpError(401, 'Please log in.'); }
  const prog = await sql('SELECT data, updated_at FROM bu_progress WHERE user_id = $1', [uid]);
  return { user: publicUser(users[0]), data: prog[0]?.data || {}, updated_at: prog[0]?.updated_at || null };
});
