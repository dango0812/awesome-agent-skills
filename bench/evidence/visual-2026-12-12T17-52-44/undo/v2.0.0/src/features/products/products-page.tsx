import { useCallback, useEffect, useRef, useState } from 'react';
import { products as initialProducts, type Product } from '../../data/products';
import { ConfirmDialog } from '../../components/ui/confirm-dialog';
import { LiveRegion, Toaster, type DismissReason, type ToastData } from '../../components/ui/toaster';
import { formatQuantity } from '../../lib/format';
import { cn } from '../../lib/utils';
import { ProductTable } from './product-table';

const UNDO_WINDOW_MS = 6000;
const MAX_TOASTS = 3;

/** Where focus should go after the next render: a product's delete button, or the page heading. */
type FocusTarget = { productId: string } | 'heading';

export function ProductsPage() {
  const [deletedIds, setDeletedIds] = useState<ReadonlySet<string>>(() => new Set());
  const [confirming, setConfirming] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const [announcement, setAnnouncement] = useState<{ id: number; text: string } | null>(null);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const deleteButtons = useRef(new Map<string, HTMLButtonElement>());
  const focusTarget = useRef<FocusTarget | null>(null);
  const announcementId = useRef(0);

  // Products keep their source order, so an undone delete reappears in its old place.
  const visibleProducts = initialProducts.filter((product) => !deletedIds.has(product.id));

  // Runs after child effects, so it wins over the dialog's own focus restoration on close.
  useEffect(() => {
    const target = focusTarget.current;
    if (!target) return;
    focusTarget.current = null;
    const element = target === 'heading' ? headingRef.current : deleteButtons.current.get(target.productId);
    (element ?? headingRef.current)?.focus();
  });

  const announce = useCallback((text: string) => {
    announcementId.current += 1;
    setAnnouncement({ id: announcementId.current, text });
  }, []);

  const registerDeleteButton = useCallback((id: string, element: HTMLButtonElement | null) => {
    if (element) deleteButtons.current.set(id, element);
    else deleteButtons.current.delete(id);
  }, []);

  function cancelDelete() {
    if (confirming) focusTarget.current = { productId: confirming.id };
    setConfirming(null);
  }

  const restore = useCallback(
    (product: Product) => {
      setDeletedIds((ids) => {
        const next = new Set(ids);
        next.delete(product.id);
        return next;
      });
      focusTarget.current = { productId: product.id };
      announce(`Restored ${product.name}.`);
    },
    [announce],
  );

  function confirmDelete() {
    const product = confirming;
    if (!product) return;

    // Keep keyboard users in the list: the next row, else the previous one, else the heading.
    const index = visibleProducts.findIndex((p) => p.id === product.id);
    const neighbour = visibleProducts[index + 1] ?? visibleProducts[index - 1];
    focusTarget.current = neighbour ? { productId: neighbour.id } : 'heading';

    setConfirming(null);
    setDeletedIds((ids) => new Set(ids).add(product.id));

    const message = `Deleted ${product.name}.`;
    const toast: ToastData = {
      id: `delete-${product.id}-${Date.now()}`,
      message,
      action: { label: 'Undo', onAction: () => restore(product) },
    };
    // Past the cap the oldest toast closes early; its delete simply stays done.
    setToasts((current) => [...current, toast].slice(-MAX_TOASTS));
    announce(`${message} Undo is available for a few seconds in the notifications.`);
  }

  const dismissToast = useCallback((id: string, reason: DismissReason) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
    // The close button had focus and is about to disappear; give focus a stable home.
    if (reason === 'close') focusTarget.current = 'heading';
  }, []);

  const total = visibleProducts.length;

  return (
    <>
      {/* Extra bottom room while toasts are up, so they never cover the last rows. */}
      <main className={cn('mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12', toasts.length > 0 && 'pb-56 sm:pb-56')}>
        <header className="mb-6">
          <h1 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold tracking-tight focus:outline-none">
            Products
          </h1>
          <p className="mt-1 text-base text-ink-muted">{formatQuantity(total, { one: 'product', other: 'products' })}</p>
        </header>

        {total > 0 ? (
          <ProductTable
            products={visibleProducts}
            onDelete={setConfirming}
            registerDeleteButton={registerDeleteButton}
          />
        ) : (
          <div className="rounded-lg border border-dashed border-line bg-surface px-6 py-12 text-center">
            <p className="font-medium">No products</p>
            <p className="mt-1 text-base text-ink-muted">Every product has been deleted from this list.</p>
          </div>
        )}
      </main>

      <ConfirmDialog
        open={confirming !== null}
        title="Delete product?"
        description={
          confirming ? (
            <p>
              <strong className="font-semibold text-ink">{confirming.name}</strong>{' '}
              <span className="font-mono text-sm">({confirming.id})</span> will be removed from the product list.
              You can undo this for a few seconds afterwards.
            </p>
          ) : null
        }
        confirmLabel="Delete product"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />

      <Toaster toasts={toasts} duration={UNDO_WINDOW_MS} onDismiss={dismissToast} />
      <LiveRegion message={announcement} />
    </>
  );
}
