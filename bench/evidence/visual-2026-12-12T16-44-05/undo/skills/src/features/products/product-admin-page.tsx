import { useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { products as allProducts, type Product } from '../../data/products';
import { UndoToast } from '../../components/undo-toast';
import { formatNumber } from '../../lib/format';
import { DeleteProductDialog } from './delete-product-dialog';
import { deletionReducer, initialDeletionState, UNDO_WINDOW_MS } from './deletion';
import { ProductTable } from './product-table';

let toastSeq = 0;

// Where focus goes after a row appears or disappears: a row's delete button, or the page heading.
type FocusTarget = { productId: string } | 'heading' | null;

export function ProductAdminPage() {
  const [{ deletedIds, pending }, dispatch] = useReducer(deletionReducer, initialDeletionState);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [focusTarget, setFocusTarget] = useState<FocusTarget>(null);
  const [announcement, setAnnouncement] = useState({ text: '', key: 0 });
  const headingRef = useRef<HTMLHeadingElement>(null);
  const tableAreaRef = useRef<HTMLDivElement>(null);

  const visibleProducts = useMemo(() => allProducts.filter((p) => !deletedIds.has(p.id)), [deletedIds]);

  useEffect(() => {
    if (!focusTarget) return;
    if (focusTarget === 'heading') {
      headingRef.current?.focus();
    } else {
      tableAreaRef.current
        ?.querySelector<HTMLButtonElement>(`[data-delete-for="${CSS.escape(focusTarget.productId)}"]`)
        ?.focus();
    }
    setFocusTarget(null);
  }, [focusTarget]);

  const announce = (text: string) => setAnnouncement((prev) => ({ text, key: prev.key + 1 }));

  const confirmDelete = (product: Product) => {
    // The confirm button can fire again before the dialog closes; the reducer ignores a second delete of the same id.
    const index = visibleProducts.findIndex((p) => p.id === product.id);
    const neighbour = visibleProducts[index + 1] ?? visibleProducts[index - 1];
    dispatch({ type: 'delete', product, toastId: `deletion-${++toastSeq}` });
    setDeleteTarget(null);
    setFocusTarget(neighbour ? { productId: neighbour.id } : 'heading');
    announce(`${product.name} 상품을 삭제했습니다. 알림에서 되돌릴 수 있습니다.`);
  };

  const undoDelete = (toastId: string, product: Product) => {
    dispatch({ type: 'undo', toastId });
    setFocusTarget({ productId: product.id });
    announce(`${product.name} 상품을 되돌렸습니다.`);
  };

  return (
    // Bottom padding keeps the last rows scrollable above the toast stack.
    <main className="mx-auto max-w-5xl px-4 pt-8 pb-40 sm:px-6">
      <header className="mb-6">
        <h1 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold text-zinc-900 focus:outline-none">
          상품 관리
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          전체 <span className="font-medium text-zinc-900 tabular-nums">{formatNumber(visibleProducts.length)}</span>개
        </p>
      </header>

      <div ref={tableAreaRef}>
        {visibleProducts.length > 0 ? (
          <ProductTable products={visibleProducts} onDeleteRequest={setDeleteTarget} />
        ) : (
          <div className="rounded-lg border border-dashed border-zinc-300 bg-white px-6 py-16 text-center">
            <p className="font-medium text-zinc-900">등록된 상품이 없어요</p>
            <p className="mt-1 text-sm text-zinc-600">
              {pending.length > 0 ? '방금 삭제한 상품은 아래 알림에서 되돌릴 수 있어요.' : '상품을 등록하면 여기에 표시됩니다.'}
            </p>
          </div>
        )}
      </div>

      <DeleteProductDialog product={deleteTarget} onConfirm={confirmDelete} onCancel={() => setDeleteTarget(null)} />

      <div role="status" className="sr-only">
        {announcement.text && <p key={announcement.key}>{announcement.text}</p>}
      </div>

      <section
        aria-label="알림"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-10 flex justify-center p-4 sm:justify-end"
      >
        <ol className="flex w-full flex-col gap-2 sm:w-auto">
          {pending.map(({ toastId, product }) => (
            <UndoToast
              key={toastId}
              message={`‘${product.name}’ 상품을 삭제했습니다.`}
              durationMs={UNDO_WINDOW_MS}
              onUndo={() => undoDelete(toastId, product)}
              onExpire={() => dispatch({ type: 'finalize', toastId })}
            />
          ))}
        </ol>
      </section>
    </main>
  );
}
