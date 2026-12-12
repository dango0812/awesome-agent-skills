import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { products as initialProducts, type Product } from '../data/products';
import { ConfirmDeleteDialog } from './ConfirmDeleteDialog';
import { UndoToasts, type UndoToast } from './UndoToasts';
import { formatCount, formatPrice, formatProductCount, stockLevel } from './format';

const MAX_TOASTS = 3;

/** Where keyboard focus goes once the list has re-rendered. */
type FocusTarget = { kind: 'row'; id: string } | { kind: 'heading' };

export function ProductListPage() {
  const [removedIds, setRemovedIds] = useState<ReadonlySet<string>>(() => new Set());
  const [confirming, setConfirming] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<UndoToast[]>([]);
  const [announcement, setAnnouncement] = useState('');

  const headingId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const deleteButtons = useRef(new Map<string, HTMLButtonElement>());
  const pendingFocus = useRef<FocusTarget | null>(null);
  const nextToastId = useRef(1);

  // Filtering the original list keeps each product in its original place when
  // a delete is undone, whatever order deletes and undos happen in.
  const visibleProducts = useMemo(
    () => initialProducts.filter((product) => !removedIds.has(product.id)),
    [removedIds],
  );

  useEffect(() => {
    const target = pendingFocus.current;
    if (!target) return;
    pendingFocus.current = null;
    if (target.kind === 'row') {
      deleteButtons.current.get(target.id)?.focus();
    } else {
      headingRef.current?.focus();
    }
  }, [visibleProducts]);

  function setRemoved(id: string, removed: boolean) {
    setRemovedIds((current) => {
      if (current.has(id) === removed) return current;
      const next = new Set(current);
      if (removed) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  function handleConfirmDelete(product: Product) {
    setConfirming(null);

    // The row is about to disappear, so move focus to its neighbour.
    const index = visibleProducts.findIndex((p) => p.id === product.id);
    if (index === -1) return;
    const neighbour = visibleProducts[index + 1] ?? visibleProducts[index - 1];
    pendingFocus.current = neighbour ? { kind: 'row', id: neighbour.id } : { kind: 'heading' };

    setRemoved(product.id, true);
    const toast: UndoToast = { id: nextToastId.current++, product };
    // Older toasts beyond the limit drop off; their deletes stay in effect.
    setToasts((current) => [...current, toast].slice(-MAX_TOASTS));
    setAnnouncement(`Deleted ${product.name}. Undo is available in notifications.`);
  }

  function handleUndo(toast: UndoToast) {
    pendingFocus.current = { kind: 'row', id: toast.product.id };
    setRemoved(toast.product.id, false);
    setToasts((current) => current.filter((t) => t.id !== toast.id));
    setAnnouncement(`Restored ${toast.product.name}.`);
  }

  function handleExpire(toast: UndoToast) {
    // The delete becomes final here. With a backend, this is where the
    // delete request is sent.
    setToasts((current) => current.filter((t) => t.id !== toast.id));
  }

  // The bottom padding keeps the last rows clear of a full toast stack.
  return (
    <main className="mx-auto max-w-5xl px-4 pt-8 pb-56 sm:px-6 sm:pt-10">
      <header className="mb-6">
        <h1
          ref={headingRef}
          id={headingId}
          tabIndex={-1}
          className="text-2xl font-semibold tracking-tight text-zinc-900 focus:outline-none"
        >
          Products
        </h1>
        <p className="mt-1 text-sm text-zinc-600">{formatProductCount(visibleProducts.length)}</p>
      </header>

      {visibleProducts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 bg-white px-6 py-12 text-center">
          <p className="font-medium text-zinc-900">No products</p>
          <p className="mt-1 text-sm text-zinc-600">
            There are no products in the catalogue right now.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
          <table aria-labelledby={headingId} className="w-full table-fixed text-sm">
            <thead className="bg-zinc-50 text-xs text-zinc-600">
              <tr>
                <th scope="col" className="hidden w-24 px-4 py-3 text-start font-medium sm:table-cell">
                  ID
                </th>
                <th scope="col" className="px-4 py-3 text-start font-medium">
                  Name
                </th>
                <th scope="col" className="hidden w-28 px-4 py-3 text-end font-medium sm:table-cell">
                  Price
                </th>
                <th scope="col" className="hidden w-36 px-4 py-3 text-end font-medium sm:table-cell">
                  Stock
                </th>
                <th scope="col" className="w-24 px-4 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {visibleProducts.map((product) => (
                <tr key={product.id} className="align-middle hover:bg-zinc-50/60">
                  <td className="hidden px-4 py-3 font-mono text-xs text-zinc-500 sm:table-cell">
                    {product.id}
                  </td>
                  <td className="px-4 py-3">
                    <span className="block font-medium text-zinc-900 [overflow-wrap:anywhere]">
                      {product.name}
                    </span>
                    {/* Below sm the ID, price and stock columns are hidden, so they show here. */}
                    <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-600 sm:hidden">
                      <span className="font-mono">{product.id}</span>
                      <span className="text-zinc-900 tabular-nums">{formatPrice(product.price)}</span>
                      <StockSummary stock={product.stock} />
                    </span>
                  </td>
                  <td className="hidden px-4 py-3 text-end text-zinc-900 tabular-nums sm:table-cell">
                    {formatPrice(product.price)}
                  </td>
                  <td className="hidden px-4 py-3 sm:table-cell">
                    <div className="flex items-center justify-end gap-2">
                      <StockBadge stock={product.stock} />
                      <span className="text-zinc-900 tabular-nums">{formatCount(product.stock)}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-end">
                    <button
                      type="button"
                      ref={(node) => {
                        if (node) deleteButtons.current.set(product.id, node);
                        else deleteButtons.current.delete(product.id);
                      }}
                      onClick={() => setConfirming(product)}
                      aria-label={`Delete ${product.name}`}
                      className="inline-flex min-h-10 items-center rounded-md px-2.5 text-sm font-medium text-red-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDeleteDialog
        product={confirming}
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirming(null)}
      />

      <div role="status" aria-live="polite" className="sr-only">
        {announcement}
      </div>

      <UndoToasts
        toasts={toasts}
        // The modal dialog makes the toasts unreachable, so hold their timers.
        paused={confirming !== null}
        onUndo={handleUndo}
        onExpire={handleExpire}
      />
    </main>
  );
}

function StockBadge({ stock }: { stock: number }) {
  const level = stockLevel(stock);
  if (level === 'ok') return null;
  return level === 'out' ? (
    <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium whitespace-nowrap text-red-800 ring-1 ring-red-200 ring-inset">
      Out of stock
    </span>
  ) : (
    <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium whitespace-nowrap text-amber-800 ring-1 ring-amber-200 ring-inset">
      Low stock
    </span>
  );
}

function StockSummary({ stock }: { stock: number }) {
  if (stockLevel(stock) === 'out') return <StockBadge stock={stock} />;
  return (
    <>
      <StockBadge stock={stock} />
      <span className="whitespace-nowrap tabular-nums">{formatCount(stock)} in stock</span>
    </>
  );
}
