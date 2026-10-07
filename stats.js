import { route, db, requireUser } from './_lib.js';

// Per-question totals across all users (signed-in users only). Only questions with 5+ attempts.
export default route(['GET'], async req => {
  await requireUser(req);
  const sql = await db();
  const rows = await sql('SELECT qid, attempts, wrong FROM bu_qstats WHERE attempts >= 5');
  const out = {};
  for (const r of rows) out[r.qid] = [Number(r.attempts), Number(r.wrong)];
  return out;
});
