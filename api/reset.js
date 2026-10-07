import { route, db, body, checkNewPassword, hashPassword, startSession, publicUser, limit, clientIp, tokenHash, HttpError } from './_lib.js';

// Sets a new password from an emailed reset link.
export default route(['POST'], async (req, res) => {
  const b = body(req);
  const pw = checkNewPassword(b.password);
  const sql = await db();
  await limit(sql, 'reset-ip:' + clientIp(req), 20, 15 * 60e3);
  const rows = await sql('SELECT user_id, expires_at, used FROM bu_tokens WHERE token_hash = $1', [tokenHash(b.token)]);
  const t = rows[0];
  if (!t || t.used || Number(t.expires_at) < Date.now()) throw new HttpError(400, 'This reset link has expired or was already used. Request a new one from "Forgot password?".');
  await sql('UPDATE bu_tokens SET used = true WHERE user_id = $1', [t.user_id]);
  const users = await sql('UPDATE bu_users SET pass_hash = $1 WHERE id = $2 RETURNING id, email, name', [await hashPassword(pw), t.user_id]);
  await startSession(req, res, users[0]);
  return { user: publicUser(users[0]) };
});
