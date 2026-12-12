import type { Product } from '../../data/products';

export const UNDO_WINDOW_MS = 6000;
export const MAX_PENDING_DELETIONS = 3;

export type PendingDeletion = {
  toastId: string;
  product: Product;
};

export type DeletionState = {
  deletedIds: ReadonlySet<string>;
  pending: readonly PendingDeletion[];
};

export type DeletionAction =
  | { type: 'delete'; product: Product; toastId: string }
  | { type: 'undo'; toastId: string }
  | { type: 'finalize'; toastId: string };

export const initialDeletionState: DeletionState = {
  deletedIds: new Set(),
  pending: [],
};

export function deletionReducer(state: DeletionState, action: DeletionAction): DeletionState {
  switch (action.type) {
    case 'delete': {
      if (state.deletedIds.has(action.product.id)) return state;
      const deletedIds = new Set(state.deletedIds).add(action.product.id);
      // Past the cap the oldest undo window closes and that deletion becomes final.
      const pending = [...state.pending, { toastId: action.toastId, product: action.product }].slice(
        -MAX_PENDING_DELETIONS,
      );
      return { deletedIds, pending };
    }
    case 'undo': {
      const entry = state.pending.find((p) => p.toastId === action.toastId);
      // The window may already have closed, for example when the timer and the click land together.
      if (!entry) return state;
      const deletedIds = new Set(state.deletedIds);
      deletedIds.delete(entry.product.id);
      return { deletedIds, pending: state.pending.filter((p) => p !== entry) };
    }
    case 'finalize': {
      if (!state.pending.some((p) => p.toastId === action.toastId)) return state;
      return { ...state, pending: state.pending.filter((p) => p.toastId !== action.toastId) };
    }
  }
}
