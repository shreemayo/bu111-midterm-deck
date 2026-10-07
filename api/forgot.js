import { route, db, body, cleanEmail, limit, clientIp, newToken, tokenHash, sendMail, mailReady, siteUrl, HttpError } from './_lib.js';

// Emails a one-time reset link. Always answers the same way so it can't be used to check who has an account.
export default route(['POST'], async req => {
  const email = cleanEmail(body(req).email);
  if (!mailReady()) throw new HttpError(503, 'Password reset emails aren\'t set up on this site yet. Ask the site owner to reset your account.');
  const sql = await db();
  await limit(sql, 'forgot-ip:' + clientIp(req), 10, 15 * 60e3);
  await limit(sql, 'forgot:' + email, 3, 15 * 60e3);
  const rows = await sql('SELECT id, name FROM bu_users WHERE email = $1', [email]);
  if (rows.length) {
    const token = newToken();
    await sql('INSERT INTO bu_tokens (token_hash, user_id, expires_at) VALUES ($1, $2, $3)', [tokenHash(token), rows[0].id, Date.now() + 60 * 60e3]);
    const link = `${siteUrl(req)}/login?reset=${token}`;
    const name = rows[0].name.split(' ')[0];
    await sendMail({
      to: email,
      subject: 'Reset your BU111 Midterm Deck password',
      text: `Hi ${name},\n\nUse this link to choose a new password. It works once and expires in an hour:\n${link}\n\nIf you didn't ask for this, you can ignore this email.`,
      html: `<p>Hi ${name.replace(/[<>&]/g, '')},</p><p>Use this link to choose a new password. It works once and expires in an hour:</p><p><a href="${link}">Reset my password</a></p><p>If you didn't ask for this, you can ignore this email.</p>`
    });
  }
  return { ok: true };
});
