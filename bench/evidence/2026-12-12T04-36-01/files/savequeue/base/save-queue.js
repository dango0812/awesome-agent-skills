// Keeps answers that could not be saved and sends them again with the next one, so a learner who goes offline loses nothing.
// Answers the server refuses for good (e.g. their question was removed) are dropped rather than retried.
export function createSaver(send) {
  let pending = [];
  return {
    async save(answer) {
      pending = [...pending, answer];
      const sent = pending;
      const result = await send(sent);
      if (!result) return false;
      // Remove only what this request carried; answers queued while it was in flight stay pending.
      pending = pending.filter((a) => !sent.includes(a));
      return !result.rejected.includes(answer.id);
    },
    pendingCount: () => pending.length,
  };
}
