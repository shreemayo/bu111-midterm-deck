import { route, db, body, requireUser, HttpError } from './_lib.js';

// AI marking for short answers. Works when ANTHROPIC_API_KEY is set in Vercel; otherwise the page uses its keyword check.
const KEY = process.env.ANTHROPIC_API_KEY || '';
const MODEL = process.env.MARK_MODEL || 'claude-haiku-4-5-20251001';
const DAILY = Number(process.env.MARK_DAILY_LIMIT || 25);
const PREFIX = 'You are a strict teaching assistant (IA) marking a short-answer question for BU111';

export default route(['GET', 'POST'], async req => {
  const uid = await requireUser(req);
  const sql = await db();
  const day = new Date().toISOString().slice(0, 10);
  const used = Number((await sql('SELECT n FROM bu_usage WHERE user_id = $1 AND day = $2', [uid, day]))[0]?.n || 0);
  if (req.method === 'GET') return { ai: !!KEY, remaining: Math.max(0, DAILY - used), limit: DAILY };
  if (!KEY) throw Object.assign(new HttpError(503, 'AI marking is not set up on this site.'), {});
  if (used >= DAILY) throw new HttpError(429, `You've used today's ${DAILY} AI markings. The keyword check still works, and the limit resets tomorrow.`);
  const prompt = String(body(req).prompt || '');
  if (!prompt.startsWith(PREFIX) || prompt.length > 30000) throw new HttpError(400, 'Only BU111 short answers can be marked here.');
  await sql(`INSERT INTO bu_usage (user_id, day, n) VALUES ($1, $2, 1)
             ON CONFLICT (user_id, day) DO UPDATE SET n = bu_usage.n + 1`, [uid, day]);
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({
      model: MODEL, max_tokens: 1500,
      system: 'You mark BU111 short-answer practice. Follow the marking rules in the message and reply with only the JSON object it asks for, with no other text.',
      messages: [{ role: 'user', content: prompt }]
    })
  });
  if (r.status === 429 || r.status === 529) throw new HttpError(429, 'The marking service is busy. Wait a minute and try again.');
  if (!r.ok) { console.error('anthropic', r.status, await r.text()); throw new HttpError(502, 'Marking failed. Try again in a moment.'); }
  const j = await r.json();
  const text = (j.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
  const m = text.match(/\{[\s\S]*\}/);
  try { return { result: JSON.parse(m ? m[0] : text), remaining: Math.max(0, DAILY - used - 1) }; }
  catch { throw new HttpError(502, 'The marking came back garbled. Try again.'); }
});
