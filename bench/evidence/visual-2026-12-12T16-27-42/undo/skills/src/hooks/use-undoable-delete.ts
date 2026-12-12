import { useCallback, useMemo, useReducer } from 'react';
import { undoableDeleteReducer, type UndoableDeleteState } from './undoable-delete';

/**
 * Deletes in two steps: an item is hidden at once and only dropped for good on `commit`,
 * so `undo` puts it back in its original position.
 */
export function useUndoableDelete<T extends { id: string }>(initialItems: T[], maxPending: number) {
  const [state, dispatch] = useReducer(
    undoableDeleteReducer<T>,
    { items: initialItems, pendingIds: [] } satisfies UndoableDeleteState<T>,
  );

  const visible = useMemo(
    () => state.items.filter((item) => !state.pendingIds.includes(item.id)),
    [state],
  );
  const pending = useMemo(
    () => state.pendingIds.map((id) => state.items.find((item) => item.id === id)!),
    [state],
  );

  const remove = useCallback((id: string) => dispatch({ type: 'remove', id, maxPending }), [maxPending]);
  const undo = useCallback((id: string) => dispatch({ type: 'undo', id }), []);
  const commit = useCallback((id: string) => dispatch({ type: 'commit', id }), []);

  return { visible, pending, remove, undo, commit };
}
