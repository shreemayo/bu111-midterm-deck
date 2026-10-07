import { route, db, body, cleanEmail, checkDomain, checkNewPassword, hashPassword, startSession, publicUser, limit, clientIp, newRecoveryCode, HttpError } from './_lib.js';

export default route(['POST'], async (req, res) => {
  const b = body(req);
  const email = cleanEmail(b.email);
  checkDomain(email);
  const name = String(b.name || '').trim().slice(0, 60);
  if (!name) throw new HttpError(400, 'Enter your name.');
  const pw = checkNewPassword(b.password);
  const sql = await db();
  await limit(sql, 'signup:' + clientIp(req), 10, 60 * 60e3);
  const existing = await sql('SELECT id FROM bu_users WHERE email = $1', [email]);
  if (existing.length) throw new HttpError(409, 'An account with this email already exists. Log in instead.');
  const code = newRecoveryCode();
  const rows = await sql('INSERT INTO bu_users (email, name, pass_hash, recovery_hash) VALUES ($1, $2, $3, $4) RETURNING id, email, name',
    [email, name, await hashPassword(pw), await hashPassword(code)]);
  await startSession(req, res, rows[0]);
  res.statusCode = 201;
  return { user: publicUser(rows[0]), recoveryCode: code };
});
