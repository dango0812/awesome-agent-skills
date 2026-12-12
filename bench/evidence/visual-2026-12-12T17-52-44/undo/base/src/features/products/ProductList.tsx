import { useEffect, useMemo, useRef, useState } from 'react';
import type { Product } from '../../data/products';
import { Button } from '../../components/ui/button';
import { ConfirmDialog } from '../../components/ui/confirm-dialog';
import { useToast } from '../../components/ui/toast';
import { formatCount, formatPrice } from '../../lib/format';
import { cn } from '../../lib/cn';

const UNDO_WINDOW_MS = 6000;
const LOW_STOCK_THRESHOLD = 10;
const FOCUS_HEADING = Symbol('heading');

type FocusTarget = string | typeof FOCUS_HEADING;

export function ProductList({ initialProducts }: { initialProducts: Product[] }) {
  const [products, setProducts] = useState(initialProducts);
  // Deleted products stay in `products` (hidden) until their undo window
  // closes, so undo puts them back in their original position.
  const [pendingDeleteIds, setPendingDeleteIds] = useState<ReadonlySet<string>>(() => new Set());
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const { toast } = useToast();

  const visibleProducts = useMemo(
    () => products.filter((p) => !pendingDeleteIds.has(p.id)),
    [products, pendingDeleteIds],
  );

  // Keyboard and screen-reader users lose their place when the focused row
  // disappears, so we choose where focus goes after a delete or an undo.
  const headingRef = useRef<HTMLHeadingElement>(null);
  const deleteButtons = useRef(new Map<string, HTMLButtonElement>());
  const focusAfterRender = useRef<FocusTarget | null>(null);

  useEffect(() => {
    const target = focusAfterRender.current;
    if (target === null) return;
    focusAfterRender.current = null;
    const element = target === FOCUS_HEADING ? headingRef.current : deleteButtons.current.get(target);
    element?.focus();
  });

  function finalizeDelete(id: string) {
    // Persist the deletion here (e.g. `await api.deleteProduct(id)`) and
    // restore the row with an error toast if the request fails.
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setPendingDeleteIds((prev) => withoutId(prev, id));
  }

  function undoDelete(id: string) {
    focusAfterRender.current = id;
    setPendingDeleteIds((prev) => withoutId(prev, id));
  }

  function confirmDelete() {
    if (!deleteTarget) return;
    const product = deleteTarget;

    const index = visibleProducts.findIndex((p) => p.id === product.id);
    const neighbor = visibleProducts[index + 1] ?? visibleProducts[index - 1];
    focusAfterRender.current = neighbor?.id ?? FOCUS_HEADING;

    setPendingDeleteIds((prev) => new Set(prev).add(product.id));
    setDeleteTarget(null);

    toast({
      title: 'Product deleted',
      description: product.name,
      duration: UNDO_WINDOW_MS,
      action: { label: 'Undo', onClick: () => undoDelete(product.id) },
      onClose: (reason) => {
        if (reason !== 'action') finalizeDelete(product.id);
      },
    });
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <header className="mb-6">
        <h1 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold text-zinc-900 outline-none">
          Products
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          {visibleProducts.length === 1
            ? '1 product'
            : `${formatCount(visibleProducts.length)} products`}
        </p>
      </header>

      {visibleProducts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center">
          <p className="text-sm font-medium text-zinc-900">No products</p>
          <p className="mt-1 text-sm text-zinc-600">Products you add will show up here.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Products</caption>
            <thead className="border-b border-zinc-200 bg-zinc-50 text-xs font-medium tracking-wide text-zinc-600 uppercase">
              <tr>
                <th scope="col" className="hidden px-3 py-3 sm:px-4 sm:table-cell">
                  ID
                </th>
                <th scope="col" className="px-3 py-3 sm:px-4">
                  Name
                </th>
                <th scope="col" className="px-3 py-3 sm:px-4 text-right">
                  Price
                </th>
                <th scope="col" className="px-3 py-3 sm:px-4 text-right">
                  Stock
                </th>
                <th scope="col" className="px-3 py-3 sm:px-4 text-right">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {visibleProducts.map((product) => (
                <tr key={product.id} className="hover:bg-zinc-50">
                  <td className="hidden px-3 py-3 sm:px-4 font-mono text-xs whitespace-nowrap text-zinc-500 sm:table-cell">
                    {product.id}
                  </td>
                  <th scope="row" className="px-3 py-3 sm:px-4 font-medium text-zinc-900">
                    {product.name}
                    <span className="mt-0.5 block font-mono text-xs font-normal text-zinc-500 sm:hidden">
                      {product.id}
                    </span>
                  </th>
                  <td className="px-3 py-3 sm:px-4 text-right whitespace-nowrap text-zinc-900 tabular-nums">
                    {formatPrice(product.price)}
                  </td>
                  <td className="px-3 py-3 sm:px-4 text-right">
                    <StockCell stock={product.stock} />
                  </td>
                  <td className="py-2 pr-2 pl-1 text-right sm:px-2">
                    <Button
                      ref={(el) => {
                        if (!el) return;
                        deleteButtons.current.set(product.id, el);
                        return () => {
                          deleteButtons.current.delete(product.id);
                        };
                      }}
                      variant="danger-ghost"
                      size="sm"
                      onClick={() => setDeleteTarget(product)}
                    >
                      Delete<span className="sr-only"> {product.name}</span>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        open={deleteTarget !== null}
        destructive
        title="Delete product?"
        description={
          deleteTarget && (
            <>
              <span className="font-medium text-zinc-900">{deleteTarget.name}</span> ({deleteTarget.id}) will be
              removed from the catalog. You can undo this for a few seconds afterwards.
            </>
          )
        }
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

function StockCell({ stock }: { stock: number }) {
  const status =
    stock === 0 ? 'Out of stock' : stock < LOW_STOCK_THRESHOLD ? 'Low stock' : null;

  return (
    <span className="inline-flex flex-col-reverse items-end gap-1 sm:flex-row sm:items-center sm:gap-2">
      {status && (
        <span
          className={cn(
            'rounded-full px-2 py-0.5 text-xs whitespace-nowrap font-medium ring-1 ring-inset',
            stock === 0 ? 'bg-red-50 text-red-700 ring-red-600/20' : 'bg-amber-50 text-amber-800 ring-amber-600/25',
          )}
        >
          {status}
        </span>
      )}
      <span className={cn('tabular-nums', stock === 0 ? 'text-zinc-400' : 'text-zinc-900')}>
        {formatCount(stock)}
      </span>
    </span>
  );
}

function withoutId(ids: ReadonlySet<string>, id: string) {
  const next = new Set(ids);
  next.delete(id);
  return next;
}
