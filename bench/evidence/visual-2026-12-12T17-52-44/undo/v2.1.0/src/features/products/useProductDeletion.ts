import { useCallback, useMemo, useReducer } from 'react';
import type { Product } from '../../data/products';

/** How many undo toasts may be open at once. Older deletions are finalized early. */
export const MAX_PENDING_DELETIONS = 3;

export type PendingDeletion = {
  product: Product;
};

type State = {
  products: Product[];
  pending: PendingDeletion[];
};

type Action =
  | { type: 'delete'; id: string }
  | { type: 'undo'; id: string }
  | { type: 'commit'; id: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'delete': {
      const product = state.products.find((p) => p.id === action.id);
      if (!product || state.pending.some((d) => d.product.id === action.id)) return state;
      let pending = [...state.pending, { product }];
      let products = state.products;
      // Keep the toast stack bounded: the oldest deletion becomes final.
      while (pending.length > MAX_PENDING_DELETIONS) {
        const [oldest, ...rest] = pending;
        products = products.filter((p) => p.id !== oldest.product.id);
        pending = rest;
      }
      return { products, pending };
    }
    case 'undo':
      return { ...state, pending: state.pending.filter((d) => d.product.id !== action.id) };
    case 'commit':
      if (!state.pending.some((d) => d.product.id === action.id)) return state;
      return {
        products: state.products.filter((p) => p.id !== action.id),
        pending: state.pending.filter((d) => d.product.id !== action.id),
      };
  }
}

/**
 * Deletions are soft until their undo window closes. A pending product is hidden
 * from the list but keeps its place, so undo restores it exactly where it was.
 */
export function useProductDeletion(initial: Product[]) {
  const [state, dispatch] = useReducer(reducer, { products: initial, pending: [] });

  const visibleProducts = useMemo(() => {
    const hidden = new Set(state.pending.map((d) => d.product.id));
    return state.products.filter((p) => !hidden.has(p.id));
  }, [state]);

  const remove = useCallback((id: string) => dispatch({ type: 'delete', id }), []);
  const undo = useCallback((id: string) => dispatch({ type: 'undo', id }), []);
  const commit = useCallback((id: string) => dispatch({ type: 'commit', id }), []);

  return { visibleProducts, pending: state.pending, remove, undo, commit };
}
