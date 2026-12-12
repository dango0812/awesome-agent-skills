import { useCallback, useEffect, useRef, useState } from 'react';
import { products as allProducts, type Product } from '../data/products';
import { ConfirmDeleteDialog } from './confirm-delete-dialog';
import { ProductTable } from './product-table';
import { UndoToasts } from './undo-toasts';
import { useProductDeletion, type DeletionToast } from './use-product-deletion';

/** A product id, or the page heading when no row is left to take focus. */
type FocusTarget = { id: string } | 'heading';

export function ProductsPage() {
  const { visible, toasts, remove, undo, dismiss } = useProductDeletion(allProducts);
  const [pendingDelete, setPendingDelete] = useState<Product | null>(null);
  const [focusTarget, setFocusTarget] = useState<FocusTarget | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const deleteButtons = useRef(new Map<string, HTMLButtonElement>());

  const deleteButtonRef = useCallback((id: string, el: HTMLButtonElement | null) => {
    if (el) deleteButtons.current.set(id, el);
    else deleteButtons.current.delete(id);
  }, []);

  // Runs after the list re-renders, so the row being focused already exists.
  useEffect(() => {
    if (!focusTarget) return;
    const el = focusTarget === 'heading' ? headingRef.current : deleteButtons.current.get(focusTarget.id);
    (el ?? headingRef.current)?.focus();
    setFocusTarget(null);
  }, [focusTarget]);

  const confirmDelete = (product: Product) => {
    // Hand focus to the row that slides into place, or the one above when the last row goes.
    const index = visible.findIndex((p) => p.id === product.id);
    const neighbour = visible[index + 1] ?? visible[index - 1];
    remove(product);
    setPendingDelete(null);
    setFocusTarget(neighbour ? { id: neighbour.id } : 'heading');
  };

  const cancelDelete = () => {
    if (pendingDelete) setFocusTarget({ id: pendingDelete.id });
    setPendingDelete(null);
  };

  const handleUndo = useCallback(
    (toast: DeletionToast) => {
      undo(toast);
      setFocusTarget({ id: toast.product.id });
    },
    [undo],
  );

  const focusHeading = useCallback(() => setFocusTarget('heading'), []);

  return (
    // Bottom padding lets the last rows scroll clear of the toast stack.
    <main className="mx-auto max-w-5xl px-4 pt-8 pb-40 sm:px-6 sm:pt-12">
      <header className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h1 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold text-zinc-900 focus:outline-none">
          Products
        </h1>
        <p className="text-sm text-zinc-500 tabular-nums">
          {visible.length === 1 ? '1 product' : `${visible.length.toLocaleString('en-US')} products`}
        </p>
      </header>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
        {visible.length > 0 ? (
          <ProductTable products={visible} onDelete={setPendingDelete} deleteButtonRef={deleteButtonRef} />
        ) : (
          <div className="px-6 py-16 text-center">
            <p className="font-medium text-zinc-900">No products in the catalog</p>
            <p className="mt-1 text-sm text-zinc-500">
              {toasts.length > 0 ? 'Undo a recent delete to bring a product back.' : 'Every product has been deleted.'}
            </p>
          </div>
        )}
      </div>

      <ConfirmDeleteDialog product={pendingDelete} onConfirm={confirmDelete} onCancel={cancelDelete} />
      <UndoToasts toasts={toasts} onUndo={handleUndo} onDismiss={dismiss} onFocusLost={focusHeading} />
    </main>
  );
}
