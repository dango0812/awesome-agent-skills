// POST /api/attempts. Stores a learner's answers. store.items holds the ids of the questions that exist.
// Answers to questions that no longer exist are skipped and reported back in `rejected`, so the
// client can drop them instead of resending them forever and blocking every answer after them.
export function handleAttempts(store, body) {
  if (!Array.isArray(body.answers)) return { status: 400, body: { error: 'answers required' } };
  const rejected = [];
  for (const a of body.answers) {
    if (store.items.has(a.itemId)) store.attempts.push(a);
    else rejected.push(a.id);
  }
  return { status: 200, body: { saved: body.answers.length - rejected.length, rejected } };
}
