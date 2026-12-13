import { useEffect, useRef, useState } from 'react';
import { ConfirmDialog } from '../../components/confirm-dialog';
import { useToast } from '../../components/toast';
import { Button } from '../../components/ui/button';
import { products as initialProducts, type Product } from '../../data/products';
import { cn } from '../../lib/cn';

const LOW_STOCK_THRESHOLD = 5;
const priceFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
// Lets an undone delete slot back into its original position.
const originalOrder = new Map(initialProducts.map((product, index) => [product.id, index]));

export function ProductList() {
  const [items, setItems] = useState(initialProducts);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const showToast = useToast();

  const headingRef = useRef<HTMLHeadingElement>(null);
  const deleteButtons = useRef(new Map<string, HTMLButtonElement>());
  // Where focus should land once the list re-renders; without this, removing the
  // focused row (or the toast) would drop keyboard users back at <body>.
  const focusRequest = useRef<{ productId?: string } | null>(null);

  useEffect(() => {
    const request = focusRequest.current;
    if (!request) return;
    focusRequest.current = null;
    const button = request.productId ? deleteButtons.current.get(request.productId) : undefined;
    (button ?? headingRef.current)?.focus();
  }, [items]);

  function restore(product: Product) {
    focusRequest.current = { productId: product.id };
    setItems((prev) =>
      prev.some((p) => p.id === product.id)
        ? prev
        : [...prev, product].sort((a, b) => (originalOrder.get(a.id) ?? 0) - (originalOrder.get(b.id) ?? 0)),
    );
  }

  function confirmDelete() {
    const product = deleteTarget;
    if (!product) return;

    const index = items.findIndex((p) => p.id === product.id);
    const neighbor = items[index + 1] ?? items[index - 1];
    focusRequest.current = { productId: neighbor?.id };

    setItems((prev) => prev.filter((p) => p.id !== product.id));
    setDeleteTarget(null);
    showToast({
      message: (
        <>
          Deleted <strong className="font-semibold">{product.name}</strong>
        </>
      ),
      actionLabel: 'Undo',
      onClose: (reason) => {
        if (reason === 'action') restore(product);
        // Any other reason makes the delete final — persist it here once products come from an API.
      },
    });
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      <header className="mb-6">
        <h1 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold tracking-tight text-gray-900 focus:outline-none">
          Products
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          {items.length} {items.length === 1 ? 'product' : 'products'}
        </p>
      </header>

      {items.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
          <p className="text-sm font-medium text-gray-900">No products</p>
          <p className="mt-1 text-sm text-gray-500">The catalog is empty.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Product catalog</caption>
            <thead className="border-b border-gray-200 bg-gray-50 text-xs font-medium tracking-wide text-gray-500 uppercase">
              <tr>
                <th scope="col" className="px-4 py-3">ID</th>
                <th scope="col" className="px-4 py-3">Name</th>
                <th scope="col" className="px-4 py-3 text-right">Price</th>
                <th scope="col" className="px-4 py-3 text-right">Stock</th>
                <th scope="col" className="px-4 py-3">Status</th>
                <th scope="col" className="px-4 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {items.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-xs whitespace-nowrap text-gray-500">{product.id}</td>
                  <th scope="row" className="px-4 py-3 font-medium text-gray-900">
                    {product.name}
                  </th>
                  <td className="px-4 py-3 text-right whitespace-nowrap text-gray-900 tabular-nums">
                    {priceFormat.format(product.price)}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-900 tabular-nums">{product.stock}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <StockStatus stock={product.stock} />
                  </td>
                  <td className="px-4 py-2 text-right">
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
                      aria-label={`Delete ${product.name}`}
                      onClick={() => setDeleteTarget(product)}
                    >
                      Delete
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
        title="Delete product?"
        description={
          deleteTarget && (
            <>
              <strong className="font-medium text-gray-900">{deleteTarget.name}</strong> ({deleteTarget.id}) will be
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

function StockStatus({ stock }: { stock: number }) {
  const [label, tone] =
    stock === 0
      ? ['Out of stock', 'bg-red-50 text-red-700 ring-red-600/20']
      : stock <= LOW_STOCK_THRESHOLD
        ? ['Low stock', 'bg-amber-50 text-amber-800 ring-amber-600/20']
        : ['In stock', 'bg-green-50 text-green-700 ring-green-600/20'];
  return (
    <span className={cn('inline-flex rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset', tone)}>{label}</span>
  );
}
