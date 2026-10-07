import { route, endSession } from './_lib.js';

export default route(['POST'], async (req, res) => {
  endSession(req, res);
  return { ok: true };
});
