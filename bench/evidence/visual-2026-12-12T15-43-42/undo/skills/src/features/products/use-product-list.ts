import { useCallback, useEffect, useState } from 'react';
import type { Product } from '../../data/products';
import { fetchProducts } from './api';

type LoadState = { status: 'loading' } | { status: 'error' } | { status: 'ready'; items: Product[] };

const editIds = (ids: ReadonlySet<string>, id: string, present: boolean) => {
  if (ids.has(id) === present) return ids;
  const next = new Set(ids);
  if (present) next.add(id);
  else next.delete(id);
  return next;
};

// Loads the product list and tracks rows hidden while their delete is pending,
// so undo puts a row back in its original place without another request.
export function useProductList() {
  const [load, setLoad] = useState<LoadState>({ status: 'loading' });
  const [hiddenIds, setHiddenIds] = useState<ReadonlySet<string>>(new Set());
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetchProducts(controller.signal).then(
      (items) => setLoad({ status: 'ready', items }),
      () => {
        if (!controller.signal.aborted) setLoad({ status: 'error' });
      },
    );
    return () => controller.abort();
  }, [attempt]);

  const reload = useCallback(() => {
    setLoad({ status: 'loading' });
    setAttempt((n) => n + 1);
  }, []);

  const hide = useCallback((id: string) => setHiddenIds((ids) => editIds(ids, id, true)), []);
  const unhide = useCallback((id: string) => setHiddenIds((ids) => editIds(ids, id, false)), []);

  // Drops a row for good once the server confirmed the delete.
  const remove = useCallback((id: string) => {
    setLoad((prev) => (prev.status === 'ready' ? { status: 'ready', items: prev.items.filter((p) => p.id !== id) } : prev));
    setHiddenIds((ids) => editIds(ids, id, false));
  }, []);

  const visible = load.status === 'ready' ? load.items.filter((p) => !hiddenIds.has(p.id)) : [];

  return { status: load.status, products: visible, reload, hide, unhide, remove };
}
