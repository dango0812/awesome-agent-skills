import { useCallback, useMemo, useRef, useState } from 'react';
import type { Product } from '../data/products';

export type DeletionToast = { key: number; product: Product };

/** Oldest toasts beyond this are dropped, which makes their deletion final. */
const MAX_TOASTS = 3;

/**
 * Deletes are tracked as hidden ids rather than by splicing the list, so an undo
 * puts the product back in its original position no matter what was deleted since.
 *
 * When this is backed by an API, send the DELETE from `dismiss` (the undo window
 * has closed) instead of from `remove`, so an undo never needs a second request.
 */
export function useProductDeletion(all: readonly Product[]) {
  const [deletedIds, setDeletedIds] = useState<ReadonlySet<string>>(() => new Set());
  const [toasts, setToasts] = useState<DeletionToast[]>([]);
  const nextKey = useRef(0);

  const visible = useMemo(() => all.filter((p) => !deletedIds.has(p.id)), [all, deletedIds]);

  const remove = useCallback((product: Product) => {
    const key = nextKey.current++;
    setDeletedIds((prev) => new Set(prev).add(product.id));
    setToasts((prev) => [...prev, { key, product }].slice(-MAX_TOASTS));
  }, []);

  const undo = useCallback((toast: DeletionToast) => {
    setToasts((prev) => prev.filter((t) => t.key !== toast.key));
    setDeletedIds((prev) => {
      const next = new Set(prev);
      next.delete(toast.product.id);
      return next;
    });
  }, []);

  const dismiss = useCallback((key: number) => {
    setToasts((prev) => prev.filter((t) => t.key !== key));
  }, []);

  return { visible, toasts, remove, undo, dismiss };
}
