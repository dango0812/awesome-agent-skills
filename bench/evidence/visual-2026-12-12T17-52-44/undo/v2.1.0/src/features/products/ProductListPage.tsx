import { useCallback, useEffect, useRef, useState } from 'react';
import type { Product } from '../../data/products';
import { DeleteProductDialog } from './DeleteProductDialog';
import { LOW_STOCK_THRESHOLD, formatCount, formatPrice, formatStock } from './format';
import { UndoToasts } from './UndoToasts';
import { useProductDeletion } from './useProductDeletion';

const UNDO_MS = 6000;
const UNDO_SHORTCUT = /Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘Z' : 'Ctrl+Z';

/** Where focus should go after the list changes: a row's delete button, or the heading. */
type FocusTarget = { kind: 'row'; id: string } | { kind: 'heading' };

export function ProductListPage({ initialProducts }: { initialProducts: Product[] }) {
  const { visibleProducts, pending, remove, undo, commit } = useProductDeletion(initialProducts);
  const [confirming, setConfirming] = useState<Product | null>(null);
  const [announcement, setAnnouncement] = useState({ text: '', key: 0 });
  const [focusTarget, setFocusTarget] = useState<FocusTarget | null>(null);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const deleteButtons = useRef(new Map<string, HTMLButtonElement>());

  const announce = useCallback((text: string) => {
    setAnnouncement((prev) => ({ text, key: prev.key + 1 }));
  }, []);

  useEffect(() => {
    if (!focusTarget) return;
    const element =
      focusTarget.kind === 'row' ? deleteButtons.current.get(focusTarget.id) : headingRef.current;
    (element ?? headingRef.current)?.focus();
    setFocusTarget(null);
  }, [focusTarget]);

  const cancelDelete = useCallback(() => setConfirming(null), []);

  const confirmDelete = (product: Product) => {
    if (confirming?.id !== product.id) return; // already handled (double click)
    const index = visibleProducts.findIndex((p) => p.id === product.id);
    const neighbour = visibleProducts[index + 1] ?? visibleProducts[index - 1];
    setConfirming(null);
    remove(product.id);
    setFocusTarget(neighbour ? { kind: 'row', id: neighbour.id } : { kind: 'heading' });
    announce(`Deleted “${product.name}”. Press ${UNDO_SHORTCUT} or use Undo in notifications to restore it.`);
  };

  const undoDelete = useCallback(
    (id: string) => {
      const deletion = pending.find((d) => d.product.id === id);
      if (!deletion) return;
      undo(id);
      setFocusTarget({ kind: 'row', id });
      announce(`Restored “${deletion.product.name}”.`);
    },
    [pending, undo, announce],
  );

  const dismissToast = (id: string) => {
    commit(id);
    setFocusTarget({ kind: 'heading' });
  };

  // Keyboard users cannot reach a toast before it expires, so the most recent
  // deletion can also be undone with the platform undo shortcut.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'z' || event.shiftKey || event.altKey) return;
      if (!(event.metaKey || event.ctrlKey)) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable], dialog')) return;
      const latest = pending.at(-1);
      if (!latest) return;
      event.preventDefault();
      undoDelete(latest.product.id);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pending, undoDelete]);

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <main
        className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12"
        // Keep the last rows reachable above the toast stack.
        style={{ paddingBottom: pending.length > 0 ? `${pending.length * 4.5 + 2}rem` : undefined }}
      >
        <header className="mb-6">
          <h1 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold tracking-tight outline-none">
            Products
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {formatCount(visibleProducts.length, 'product', 'products')}
          </p>
        </header>

        {visibleProducts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
            <h2 className="text-base font-semibold">No products</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {pending.length > 0
                ? 'Every product has been deleted. Use Undo in the notifications to bring one back.'
                : 'Every product has been deleted.'}
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
            <table className="w-full text-sm">
              <caption className="sr-only">Product catalog</caption>
              <thead className="bg-slate-50 text-start text-xs font-medium tracking-wide text-slate-500 uppercase dark:bg-slate-800/50 dark:text-slate-400">
                <tr>
                  <th scope="col" className="px-3 py-3 sm:px-4 text-start">Product</th>
                  <th scope="col" className="hidden w-px px-3 py-3 sm:px-4 text-start sm:table-cell">ID</th>
                  <th scope="col" className="w-px px-3 py-3 sm:px-4 text-end">Price</th>
                  <th scope="col" className="hidden w-px px-3 py-3 sm:px-4 text-end sm:table-cell">Stock</th>
                  <th scope="col" className="w-px px-1 py-3 sm:px-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {visibleProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <th scope="row" className="px-3 py-3 sm:px-4 text-start font-medium">
                      <span className="[overflow-wrap:anywhere]">{product.name}</span>
                      <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-normal text-slate-500 sm:hidden dark:text-slate-400">
                        <span className="font-mono">{product.id}</span>
                        <StockLabel stock={product.stock} />
                      </span>
                    </th>
                    <td className="hidden whitespace-nowrap px-3 py-3 sm:px-4 font-mono text-xs text-slate-500 sm:table-cell dark:text-slate-400">
                      {product.id}
                    </td>
                    <td className="px-3 py-3 sm:px-4 text-end whitespace-nowrap tabular-nums">
                      {formatPrice(product.price)}
                    </td>
                    <td className="hidden px-3 py-3 sm:px-4 text-end whitespace-nowrap sm:table-cell">
                      <StockLabel stock={product.stock} />
                    </td>
                    <td className="px-1 py-2 text-end sm:px-3">
                      <button
                        ref={(element) => {
                          if (element) deleteButtons.current.set(product.id, element);
                          else deleteButtons.current.delete(product.id);
                        }}
                        type="button"
                        onClick={() => setConfirming(product)}
                        className="inline-flex min-h-9 items-center rounded-md px-3 text-sm font-medium text-red-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-red-600 dark:text-red-400 dark:hover:bg-red-950/40"
                      >
                        Delete<span className="sr-only"> {product.name}</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      <DeleteProductDialog
        product={confirming}
        undoSeconds={UNDO_MS / 1000}
        onCancel={cancelDelete}
        onConfirm={confirmDelete}
      />

      <UndoToasts
        pending={pending}
        durationMs={UNDO_MS}
        undoShortcut={UNDO_SHORTCUT}
        onUndo={undoDelete}
        onExpire={commit}
        onDismiss={dismissToast}
      />

      {/* Present from first render so screen readers pick up every change. */}
      <div role="status" className="sr-only">
        <span key={announcement.key}>{announcement.text}</span>
      </div>
    </div>
  );
}

function StockLabel({ stock }: { stock: number }) {
  if (stock <= 0) {
    return (
      <span className="inline-flex items-center rounded-full whitespace-nowrap bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700 ring-1 ring-red-600/20 ring-inset dark:bg-red-950/50 dark:text-red-300 dark:ring-red-400/30">
        Out of stock
      </span>
    );
  }
  if (stock <= LOW_STOCK_THRESHOLD) {
    return (
      <span className="inline-flex items-center rounded-full whitespace-nowrap bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-amber-600/20 ring-inset tabular-nums dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-400/30">
        Low · {formatStock(stock)}
      </span>
    );
  }
  return <span className="tabular-nums">{formatStock(stock)} in stock</span>;
}
