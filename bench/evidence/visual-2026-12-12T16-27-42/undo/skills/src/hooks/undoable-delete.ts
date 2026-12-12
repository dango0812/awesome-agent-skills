export type UndoableDeleteState<T extends { id: string }> = {
  items: T[];
  // Hidden but not yet committed, oldest first.
  pendingIds: string[];
};

export type UndoableDeleteAction =
  | { type: 'remove'; id: string; maxPending: number }
  | { type: 'undo'; id: string }
  | { type: 'commit'; id: string };

export function undoableDeleteReducer<T extends { id: string }>(
  state: UndoableDeleteState<T>,
  action: UndoableDeleteAction,
): UndoableDeleteState<T> {
  switch (action.type) {
    case 'remove': {
      if (state.pendingIds.includes(action.id)) return state;
      if (!state.items.some((item) => item.id === action.id)) return state;
      const pendingIds = [...state.pendingIds, action.id];
      // Past the cap, the oldest pending delete is committed so its toast can leave.
      const overflow = pendingIds.slice(0, Math.max(0, pendingIds.length - action.maxPending));
      return {
        items: state.items.filter((item) => !overflow.includes(item.id)),
        pendingIds: pendingIds.slice(overflow.length),
      };
    }
    case 'undo': {
      if (!state.pendingIds.includes(action.id)) return state;
      return { ...state, pendingIds: state.pendingIds.filter((id) => id !== action.id) };
    }
    case 'commit': {
      if (!state.pendingIds.includes(action.id)) return state;
      return {
        items: state.items.filter((item) => item.id !== action.id),
        pendingIds: state.pendingIds.filter((id) => id !== action.id),
      };
    }
  }
}
