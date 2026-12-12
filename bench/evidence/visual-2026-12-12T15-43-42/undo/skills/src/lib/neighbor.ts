// Which id should take focus after `removedId` disappears: the next item, else the previous, else none.
export function neighborAfterRemoval(ids: readonly string[], removedId: string): string | null {
  const index = ids.indexOf(removedId);
  if (index === -1) return null;
  return ids[index + 1] ?? ids[index - 1] ?? null;
}
