import { route, DOMAINS } from './_lib.js';

export default route(['GET'], async () => ({ domains: DOMAINS }));
