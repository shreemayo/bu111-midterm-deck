Over 400 of you used it over the past 3 days.Over 400 of you used it over the past 3 days.<p>Thanks,<br>Shreemayi Kurup</p>Shreemayi Kurup// Post-midterm survey.
// GET  /api/survey                 -> { done, user, owner }
// GET  /api/survey?summary=1       -> owner only: response counts per question + text answers
// GET  /api/survey?optout=EMAIL&t= -> unsubscribes that email from survey emails, then redirects
// POST { action: 'submit', answers, early, email? }  -> saves one response (signed-in user or guest)
// POST { action: 'send', limit? }                    -> owner only: emails the next batch of signed-up users
import crypto from 'node:crypto';
import { route, db, requireUser, body, cleanEmail, checkDomain, limit, clientIp, sendMail, mailReady, siteUrl, HttpError } from './_lib.js';

const OWNERS = (process.env.ADMIN_EMAILS || 'kuru3516@mylaurier.ca').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
const KEY = process.env.AUTH_SECRET || process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.BU_TEST_SECRET || 'bu111';
const TEXT_KEYS = ['missing', 'ideas', 'other'];
const sign = email => crypto.createHmac('sha256', 'survey-optout:' + KEY).update(email).digest('base64url').slice(0, 24);

let tables = null;
async function sqlReady() {
  const sql = await db();
  if (!tables) tables = (async () => {
    await sql(`CREATE TABLE IF NOT EXISTS bu_survey (
      id BIGSERIAL PRIMARY KEY, user_id BIGINT, email TEXT, answers JSONB NOT NULL,
      early BOOLEAN NOT NULL DEFAULT false, created_at TIMESTAMPTZ NOT NULL DEFAULT now())`);
    await sql(`CREATE TABLE IF NOT EXISTS bu_survey_mail (
      email TEXT PRIMARY KEY, sent_at TIMESTAMPTZ, opted_out BOOLEAN NOT NULL DEFAULT false)`);
  })().catch(e => { tables = null; throw e; });
  await tables;
  return sql;
}

async function whoAmI(req, sql) {
  let uid = null;
  try { uid = await requireUser(req); } catch { return null; }
  const rows = await sql('SELECT id, name, email FROM bu_users WHERE id = $1', [uid]);
  return rows[0] || null;
}
const isOwner = u => !!u && OWNERS.includes(String(u.email).toLowerCase());

// Keep stored answers small and plain: strings, numbers, booleans or short lists of strings.
function cleanAnswers(a) {
  if (!a || typeof a !== 'object' || Array.isArray(a)) throw new HttpError(400, 'The survey answers could not be read.');
  const out = {};
  for (const [k, v] of Object.entries(a).slice(0, 40)) {
    if (!/^[a-z_]{1,24}$/.test(k)) continue;
    if (typeof v === 'string') out[k] = v.slice(0, 1500);
    else if (typeof v === 'number' && Number.isFinite(v)) out[k] = v;
    else if (typeof v === 'boolean') out[k] = v;
    else if (Array.isArray(v)) out[k] = v.filter(x => typeof x === 'string').slice(0, 12).map(x => x.slice(0, 80));
  }
  if (!out.used || !out.helpful || !out.role) throw new HttpError(400, 'Answer the first three questions, then submit.');
  return out;
}

function surveyEmail(base, email, name) {
  const link = `${base}/survey`;
  const optout = `${base}/api/survey?optout=${encodeURIComponent(email)}&t=${sign(email)}`;
  const hi = name ? `Hi ${String(name).split(' ')[0]},` : 'Hi,';
  const text = `${hi}

Thanks for studying with the BU111 Midterm Deck. Over 400 of you used it, which I did not expect.

I'm building a version for the BU111 final exam, and I want it to be better. Could you take 2 minutes to tell me what worked and what didn't?

Take the survey: ${link}

Everyone who finishes it gets early access to the final exam deck before it opens to everyone else.

Thanks,
Shreemayi

You're getting this because you signed up for the BU111 Midterm Deck. Don't want these emails? ${optout}`;
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.55;color:#1f1a2b;max-width:520px">
<p>${hi}</p>
<p>Thanks for studying with the BU111 Midterm Deck. Over 400 of you used it, which I did not expect.</p>
<p>I'm building a version for the <b>BU111 final exam</b>, and I want it to be better. Could you take 2 minutes to tell me what worked and what didn't?</p>
<p style="margin:24px 0"><a href="${link}" style="background:#4f2683;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 20px;border-radius:8px;display:inline-block">Take the 2-minute survey</a></p>
<p>Everyone who finishes it gets <b>early access to the final exam deck</b> before it opens to everyone else.</p>
<p>Thanks,<br>Shreemayi</p>
<p style="font-size:12px;color:#6b6478;margin-top:28px">You're getting this because you signed up for the BU111 Midterm Deck. <a href="${optout}" style="color:#6b6478">Don't want these emails?</a></p>
</div>`;
  return { subject: '2 minutes for early access to the BU111 final exam deck', text, html };
}

export default route(['GET', 'POST'], async (req, res) => {
  const sql = await sqlReady();
  const url = new URL(req.url || '/', 'http://x');

  if (req.method === 'GET') {
    const optEmail = url.searchParams.get('optout');
    if (optEmail) {
      const email = String(optEmail).trim().toLowerCase();
      if (url.searchParams.get('t') !== sign(email)) throw new HttpError(400, 'That unsubscribe link is not valid.');
      const ex = await sql('SELECT email FROM bu_survey_mail WHERE email = $1', [email]);
      if (ex.length) await sql('UPDATE bu_survey_mail SET opted_out = true WHERE email = $1', [email]);
      else await sql('INSERT INTO bu_survey_mail (email, opted_out) VALUES ($1, true)', [email]);
      res.statusCode = 302; res.setHeader('Location', '/survey?unsubscribed=1');
      return { ok: true };
    }
    const me = await whoAmI(req, sql);
    if (url.searchParams.get('summary') === '1') {
      if (!isOwner(me)) throw new HttpError(403, 'Only the site owner can see survey results.');
      const rows = await sql('SELECT answers, early FROM bu_survey ORDER BY id');
      const users = await sql('SELECT count(*) AS n FROM bu_users');
      const sentN = await sql('SELECT count(*) AS n FROM bu_survey_mail WHERE sent_at IS NOT NULL');
      const optN = await sql('SELECT count(*) AS n FROM bu_survey_mail WHERE opted_out = true');
      const pending = await sql(`SELECT count(DISTINCT u.id) AS n FROM bu_users u
      LEFT JOIN bu_survey_mail m ON m.email = u.email
      LEFT JOIN bu_survey s ON s.user_id = u.id
      LEFT JOIN bu_survey s2 ON s2.email = u.email
      WHERE m.email IS NULL AND s.id IS NULL AND s2.id IS NULL`);
      const counts = {}, texts = {};
      for (const r of rows) {
        const a = typeof r.answers === 'string' ? JSON.parse(r.answers) : r.answers;
        for (const [k, v] of Object.entries(a || {})) {
          const vals = Array.isArray(v) ? v : [v];
          for (const x of vals) {
            if (TEXT_KEYS.includes(k)) { if (String(x).trim()) (texts[k] ||= []).push(String(x)); }
            else if (x !== '' && x != null) { (counts[k] ||= {}); counts[k][x] = (counts[k][x] || 0) + 1; }
          }
        }
      }
      return { responses: rows.length, early: rows.filter(r => r.early).length, users: Number(users[0].n),
        emailed: Number(sentN[0].n), optedOut: Number(optN[0].n), toEmail: Number(pending[0].n), counts, texts };
    }
    let done = false;
    if (me) done = (await sql('SELECT 1 FROM bu_survey WHERE user_id = $1 OR email = $2 LIMIT 1', [me.id, me.email])).length > 0;
    return { done, user: me ? { name: me.name, email: me.email } : null, owner: isOwner(me) };
  }

  const b = body(req);
  const me = await whoAmI(req, sql);

  if (b.action === 'send') {
    if (!isOwner(me)) throw new HttpError(403, 'Only the site owner can send survey emails.');
    if (!mailReady()) throw new HttpError(503, 'Email sending is not set up on this site.');
    const max = Math.min(Math.max(Number(b.limit) || 25, 1), 40);
    const batch = await sql(`SELECT DISTINCT u.id, u.email, u.name FROM bu_users u
      LEFT JOIN bu_survey_mail m ON m.email = u.email
      LEFT JOIN bu_survey s ON s.user_id = u.id
      LEFT JOIN bu_survey s2 ON s2.email = u.email
      WHERE m.email IS NULL AND s.id IS NULL AND s2.id IS NULL
      ORDER BY u.id LIMIT ${max}`);
    const base = siteUrl(req);
    let sent = 0; const failed = [];
    for (const u of batch) {
      try {
        await sendMail({ to: u.email, ...surveyEmail(base, u.email, u.name) });
        await sql('INSERT INTO bu_survey_mail (email, sent_at) VALUES ($1, now())', [u.email]);
        sent++;
      } catch (e) { console.error('survey mail', u.email, e && e.message); failed.push(u.email); }
    }
    const left = await sql(`SELECT count(DISTINCT u.id) AS n FROM bu_users u
      LEFT JOIN bu_survey_mail m ON m.email = u.email
      LEFT JOIN bu_survey s ON s.user_id = u.id
      LEFT JOIN bu_survey s2 ON s2.email = u.email
      WHERE m.email IS NULL AND s.id IS NULL AND s2.id IS NULL`);
    return { sent, failed, remaining: Number(left[0].n) };
  }

  if (b.action !== 'submit') throw new HttpError(400, 'Unknown action.');
  await limit(sql, 'survey-ip:' + clientIp(req), 20, 60 * 60e3);
  const answers = cleanAnswers(b.answers);
  const early = !!b.early;
  let email = me ? me.email : null;
  if (!me && b.email) { email = cleanEmail(b.email); checkDomain(email); }
  if (!me && early && !email) throw new HttpError(400, 'Add your Laurier email so we can send you early access.');
  const prev = me
    ? await sql('SELECT id FROM bu_survey WHERE user_id = $1 OR email = $2 LIMIT 1', [me.id, me.email])
    : email ? await sql('SELECT id FROM bu_survey WHERE email = $1 LIMIT 1', [email]) : [];
  if (prev.length) await sql('UPDATE bu_survey SET answers = $1, early = $2, created_at = now() WHERE id = $3', [JSON.stringify(answers), early, prev[0].id]);
  else await sql('INSERT INTO bu_survey (user_id, email, answers, early) VALUES ($1, $2, $3, $4)', [me ? me.id : null, email, JSON.stringify(answers), early]);
  return { ok: true };
});
