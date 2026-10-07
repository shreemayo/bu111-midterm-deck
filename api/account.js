import { route, db, body, requireUser, checkNewPassword, checkPassword, hashPassword, limit, newRecoveryCode, HttpError } from './_lib.js';

// Signed-in account changes. Both need the current password.
export default route(['POST'], async req => {
  const uid = await requireUser(req);
  const b = body(req);
  const sql = await db();
  await limit(sql, 'account:' + uid, 10, 15 * 60e3);
  const rows = await sql('SELECT pass_hash FROM bu_users WHERE id = $1', [uid]);
  if (!rows.length || !(await checkPassword(String(b.current || ''), rows[0].pass_hash))) throw new HttpError(401, 'Your current password is incorrect.');
  if (b.action === 'password') {
    const pw = checkNewPassword(b.next);
    await sql('UPDATE bu_users SET pass_hash = $1 WHERE id = $2', [await hashPassword(pw), uid]);
    return { ok: true };
  }
  if (b.action === 'recovery') {
    const code = newRecoveryCode();
    await sql('UPDATE bu_users SET recovery_hash = $1 WHERE id = $2', [await hashPassword(code), uid]);
    return { recoveryCode: code };
  }
  throw new HttpError(400, 'Unknown account action.');
});
