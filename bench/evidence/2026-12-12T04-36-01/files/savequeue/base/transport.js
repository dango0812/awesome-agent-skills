import { handleAttempts } from './server.js';

// Stands in for fetch('/api/attempts'). The net object plays the network:
// net.down drops every request, net.busy is how many requests get a 503 next,
// and net.lost is how many requests reach the server but lose their response on the way back.
// Resolves to null when the request should be retried, or to { rejected } (ids the server refused for good).
export const makeSend = (store, net) => async (answers) => {
  if (net.down) return null;
  if (net.busy > 0) { net.busy--; return null; }
  const res = handleAttempts(store, { answers });
  if (net.lost > 0) { net.lost--; return null; }
  return res.status === 200 ? { rejected: res.body.rejected } : null;
};
