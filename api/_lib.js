// Shared helpers for the API routes. Files starting with "_" are not deployed as routes.
import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';
import crypto from 'node:crypto';
import nodemailer from 'nodemailer';

const DB_URL = process.env.DATABASE_URL || process.env.POSTGRES_URL || '';
const COOKIE = 'bu111_session';
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

// Sign-ups are limited to Laurier and Waterloo emails unless ALLOWED_EMAIL_DOMAINS says otherwise ("*" = anyone).
const RAW_DOMAINS = (process.env.ALLOWED_EMAIL_DOMAINS ?? 'mylaurier.ca,wlu.ca,uwaterloo.ca').trim();
export const DOMAINS = RAW_DOMAINS === '*' || RAW_DOMAINS === '' ? [] : RAW_DOMAINS.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);

// Courses on Study Deck. BU111 keeps its original bu_progress table so existing accounts carry over untouched;
// every other course stores one progress document per person per course in sd_progress.
export const COURSES = ['bu111', 'bu111m', 'math135', 'math137', 'cs135', 'ec120'];

// Site owners: can see user counts and everyone's course suggestions (comma-separated emails).
export const ADMINS = (process.env.ADMIN_EMAILS || 'kuru3516@mylaurier.ca').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
export function courseOf(req) {
  const raw = (req.query && req.query.course) || new URL(String(req.url || '/'), 'http://x').searchParams.get('course') || 'bu111';
  const c = String(raw).toLowerCase();
  if (!COURSES.includes(c)) throw new HttpError(400, 'Unknown course.');
  return c;
}

export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

// ---- database ----
let query = null; // (text, params) => rows
export function setQuery(fn) { query = fn; ready = null; } // used by local tests
function q() {
  if (query) return query;
  if (!DB_URL) throw new HttpError(503, 'The database is not connected yet. In Vercel, open Storage, connect a Neon Postgres database to this project, then redeploy.');
  const sql = neon(DB_URL);
  query = (text, params = []) => sql.query(text, params);
  return query;
}
let ready = null;
export function db() {
  const run = q();
  if (!ready) {
    ready = (async () => {
      await run(`CREATE TABLE IF NOT EXISTS bu_users (
        id BIGSERIAL PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
        pass_hash TEXT NOT NULL, recovery_hash TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT now())`);
      await run(`CREATE TABLE IF NOT EXISTS bu_progress (
        user_id BIGINT PRIMARY KEY REFERENCES bu_users(id) ON DELETE CASCADE,
        data JSONB NOT NULL DEFAULT '{}'::jsonb, updated_at TIMESTAMPTZ NOT NULL DEFAULT now())`);
      await run(`CREATE TABLE IF NOT EXISTS sd_progress (
        user_id BIGINT NOT NULL REFERENCES bu_users(id) ON DELETE CASCADE, course TEXT NOT NULL,
        data JSONB NOT NULL DEFAULT '{}'::jsonb, updated_at TIMESTAMPTZ NOT NULL DEFAULT now(), PRIMARY KEY (user_id, course))`);
      await run(`CREATE TABLE IF NOT EXISTS sd_suggest (
        id BIGSERIAL PRIMARY KEY, key TEXT UNIQUE NOT NULL, code TEXT NOT NULL, school TEXT NOT NULL,
        created_by BIGINT, created_at TIMESTAMPTZ NOT NULL DEFAULT now())`);
      await run(`CREATE TABLE IF NOT EXISTS sd_suggest_votes (
        suggest_id BIGINT NOT NULL REFERENCES sd_suggest(id) ON DELETE CASCADE, user_id BIGINT NOT NULL REFERENCES bu_users(id) ON DELETE CASCADE,
        note TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), PRIMARY KEY (suggest_id, user_id))`);
      await run(`CREATE TABLE IF NOT EXISTS bu_qstats (
        qid TEXT PRIMARY KEY, attempts INTEGER NOT NULL DEFAULT 0, wrong INTEGER NOT NULL DEFAULT 0)`);
      await run(`CREATE TABLE IF NOT EXISTS bu_limits (k TEXT NOT NULL, at BIGINT NOT NULL)`);
      await run(`CREATE TABLE IF NOT EXISTS bu_tokens (
        token_hash TEXT PRIMARY KEY, user_id BIGINT NOT NULL, expires_at BIGINT NOT NULL, used BOOLEAN NOT NULL DEFAULT false)`);
      await run(`CREATE TABLE IF NOT EXISTS bu_usage (
        user_id BIGINT NOT NULL, day TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (user_id, day))`);
    })().catch(e => { ready = null; throw e; });
  }
  return ready.then(() => run);
}

// ---- sessions ----
function secret() {
  const s = process.env.AUTH_SECRET || (DB_URL ? crypto.createHash('sha256').update('bu111-session:' + DB_URL).digest('hex') : process.env.BU_TEST_SECRET);
  if (!s) throw new HttpError(503, 'Sign-in is not configured yet. Connect the database in Vercel (or set AUTH_SECRET) and redeploy.');
  return new TextEncoder().encode(s);
}
function isSecure(req) {
  const proto = req.headers['x-forwarded-proto'];
  const host = String(req.headers.host || '');
  return proto === 'https' || !/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
}
export async function startSession(req, res, user) {
  const token = await new SignJWT({ uid: String(user.id) }).setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt().setExpirationTime(`${MAX_AGE}s`).sign(secret());
  res.setHeader('Set-Cookie', `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${MAX_AGE}${isSecure(req) ? '; Secure' : ''}`);
}
export function endSession(req, res) {
  res.setHeader('Set-Cookie', `${COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${isSecure(req) ? '; Secure' : ''}`);
}
export async function requireUser(req) {
  const m = String(req.headers.cookie || '').match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`));
  if (!m) throw new HttpError(401, 'Please log in.');
  try {
    const { payload } = await jwtVerify(m[1], secret());
    return Number(payload.uid);
  } catch {
    throw new HttpError(401, 'Your session has expired. Please log in again.');
  }
}

// ---- passwords and input ----
export const hashPassword = pw => bcrypt.hash(pw, 10);
export const checkPassword = (pw, hash) => bcrypt.compare(pw, hash);
export function cleanEmail(e) {
  const email = String(e || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) throw new HttpError(400, 'Enter a valid email address.');
  return email;
}
export function checkDomain(email) {
  if (!DOMAINS.length) return;
  const dom = email.split('@')[1];
  if (!DOMAINS.includes(dom)) {
    const ds = DOMAINS.map(d => '@' + d);
    throw new HttpError(403, `Sign-up is limited to ${ds.length > 1 ? ds.slice(0, -1).join(', ') + ' or ' + ds[ds.length - 1] : ds[0]} emails.`);
  }
}
export function body(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  try { return JSON.parse(req.body || '{}'); } catch { throw new HttpError(400, 'The request could not be read.'); }
}
export const publicUser = u => ({ id: String(u.id), email: u.email, name: u.name });

// Rate limits stored in the database, so they hold across every server instance.
export async function limit(sql, key, max, windowMs) {
  const now = Date.now();
  const rows = await sql('SELECT COUNT(*) AS n FROM bu_limits WHERE k = $1 AND at > $2', [key, now - windowMs]);
  if (Number(rows[0].n) >= max) throw new HttpError(429, 'Too many attempts. Wait a few minutes and try again.');
  await sql('INSERT INTO bu_limits (k, at) VALUES ($1, $2)', [key, now]);
  if (Math.random() < 0.02) await sql('DELETE FROM bu_limits WHERE at < $1', [now - 864e5]);
}

// ---- email (password reset links) ----
// Works with any SMTP account (e.g. Gmail with an app password) or Resend. Tests can swap in their own sender.
let mailer = null;
let transport = null;
export function setMailer(fn) { mailer = fn; }
export const mailReady = () => !!(mailer || process.env.RESEND_API_KEY || (process.env.SMTP_USER && process.env.SMTP_PASS));
export async function sendMail({ to, subject, text, html }) {
  if (mailer) return mailer({ to, subject, text, html });
  const from = process.env.MAIL_FROM || (process.env.SMTP_USER ? `Study Deck <${process.env.SMTP_USER}>` : '');
  if (process.env.RESEND_API_KEY) {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${process.env.RESEND_API_KEY}` },
      body: JSON.stringify({ from: from || 'Study Deck <onboarding@resend.dev>', to: [to], subject, text, html })
    });
    if (!r.ok) throw new Error('resend ' + r.status + ' ' + await r.text());
    return;
  }
  if (!(process.env.SMTP_USER && process.env.SMTP_PASS)) throw new HttpError(503, 'Password reset emails aren\'t set up on this site yet.');
  // One pooled connection per server instance, so a batch signs in to Gmail once instead of once per email.
  if (!transport) transport = nodemailer.createTransport({
    pool: true, maxConnections: 1, maxMessages: 100,
    host: process.env.SMTP_HOST || 'smtp.gmail.com', port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });
  try { await transport.sendMail({ from, to, subject, text, html }); }
  catch (e) { try { transport.close(); } catch {} transport = null; throw e; }
}
export const newToken = () => crypto.randomBytes(32).toString('base64url');
export const tokenHash = t => crypto.createHash('sha256').update(String(t || '')).digest('hex');
export function siteUrl(req) {
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const proto = req.headers['x-forwarded-proto'] || (/^(localhost|127\.0\.0\.1)/.test(String(host)) ? 'http' : 'https');
  return process.env.SITE_URL || `${proto}://${host}`;
}

export function checkNewPassword(pw) {
  pw = String(pw || '');
  if (pw.length < 8) throw new HttpError(400, 'Use a password with at least 8 characters.');
  if (pw.length > 200) throw new HttpError(400, 'That password is too long.');
  return pw;
}
export const clientIp = req => String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();

// Wraps a handler: method check, JSON errors, no caching.
export function route(methods, fn) {
  return async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    try {
      if (!methods.includes(req.method)) throw new HttpError(405, 'Method not allowed.');
      const out = await fn(req, res);
      res.statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 200;
      res.end(JSON.stringify(out ?? { ok: true }));
    } catch (e) {
      const status = e instanceof HttpError ? e.status : 500;
      if (status === 500) console.error(e);
      res.statusCode = status;
      res.end(JSON.stringify({ error: status === 500 ? 'Something went wrong on the server. Try again in a moment.' : e.message }));
    }
  };
}
