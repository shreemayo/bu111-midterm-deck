import { route, db, body, cleanEmail, checkNewPassword, checkPassword, hashPassword, startSession, publicUser, limit, clientIp, newRecoveryCode, normCode, HttpError } from './_lib.js';

// Reset a forgotten password with the recovery code shown at sign-up. Issues a fresh recovery code.
export default route(['POST'], async (req, res) => {
  const b = body(req);
  const email = cleanEmail(b.email);
  const pw = checkNewPassword(b.password);
  const sql = await db();
  await limit(sql, 'reset-ip:' + clientIp(req), 20, 15 * 60e3);
  await limit(sql, 'reset:' + email, 5, 15 * 60e3);
  const rows = await sql('SELECT id, email, name, recovery_hash FROM bu_users WHERE email = $1', [email]);
  const ok = rows.length && rows[0].recovery_hash && await checkPassword(normCode(b.code), rows[0].recovery_hash);
  if (!ok) throw new HttpError(401, 'That email and recovery code don\'t match. Check the code you saved when you signed up.');
  const code = newRecoveryCode();
  await sql('UPDATE bu_users SET pass_hash = $1, recovery_hash = $2 WHERE id = $3', [await hashPassword(pw), await hashPassword(code), rows[0].id]);
  await startSession(req, res, rows[0]);
  return { user: publicUser(rows[0]), recoveryCode: code };
});
