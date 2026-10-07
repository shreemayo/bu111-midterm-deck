import { route, db, body, cleanEmail, checkPassword, startSession, publicUser, limit, clientIp, HttpError } from './_lib.js';

export default route(['POST'], async (req, res) => {
  const b = body(req);
  const email = cleanEmail(b.email);
  const sql = await db();
  await limit(sql, 'login-ip:' + clientIp(req), 40, 15 * 60e3);
  await limit(sql, 'login:' + email, 10, 15 * 60e3);
  const rows = await sql('SELECT id, email, name, pass_hash FROM bu_users WHERE email = $1', [email]);
  const ok = rows.length && await checkPassword(String(b.password || ''), rows[0].pass_hash);
  if (!ok) throw new HttpError(401, 'That email and password don\'t match an account. Forgot it? Use "Forgot password" with your recovery code.');
  await startSession(req, res, rows[0]);
  return { user: publicUser(rows[0]) };
});
