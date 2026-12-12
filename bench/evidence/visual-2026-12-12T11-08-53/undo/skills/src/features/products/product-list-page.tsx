import { useEffect, useReducer, useRef, useState } from 'react';
import { products as allProducts, type Product } from '../../data/products';
import { DeleteProductDialog } from './delete-product-dialog';
import { formatNumber } from './format-number';
import { initialProductDeletionState, productDeletionReducer, selectVisibleProducts } from './product-deletion';
import { ProductTable } from './product-table';
import { UndoToast } from './undo-toast';

type FocusTarget = { kind: 'delete-button'; productId: string } | { kind: 'heading' };

export function ProductListPage() {
  const [deletion, dispatch] = useReducer(productDeletionReducer, initialProductDeletionState);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const deleteTriggerRef = useRef<HTMLButtonElement | null>(null);
  const [focusTarget, setFocusTarget] = useState<FocusTarget | null>(null);

  const visibleProducts = selectVisibleProducts(allProducts, deletion);

  // 행이 사라지거나 돌아온 뒤, 렌더가 끝난 DOM에 포커스를 옮긴다
  useEffect(() => {
    if (!focusTarget) return;
    const button =
      focusTarget.kind === 'delete-button'
        ? document.querySelector<HTMLButtonElement>(`[data-product-delete="${CSS.escape(focusTarget.productId)}"]`)
        : null;
    (button ?? headingRef.current)?.focus();
    setFocusTarget(null);
  }, [focusTarget]);

  function handleDeleteRequest(product: Product, trigger: HTMLButtonElement) {
    deleteTriggerRef.current = trigger;
    setProductToDelete(product);
  }

  function handleDeleteConfirm(product: Product) {
    const index = visibleProducts.findIndex((p) => p.id === product.id);
    const neighbor = visibleProducts[index + 1] ?? visibleProducts[index - 1];
    setProductToDelete(null);
    dispatch({ type: 'delete', product });
    setFocusTarget(neighbor ? { kind: 'delete-button', productId: neighbor.id } : { kind: 'heading' });
  }

  function handleDeleteCancel() {
    setProductToDelete(null);
    deleteTriggerRef.current?.focus();
  }

  function handleUndo(productId: string) {
    dispatch({ type: 'undo', productId });
    setFocusTarget({ kind: 'delete-button', productId });
  }

  function handleToastDismiss(productId: string, reason: 'timeout' | 'closed') {
    dispatch({ type: 'dismiss', productId });
    // 닫기 버튼이 사라지면 포커스가 body로 떨어지므로 제목으로 옮긴다
    if (reason === 'closed') setFocusTarget({ kind: 'heading' });
  }

  return (
    <main
      className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12"
      // 알림이 마지막 행을 가리지 않도록 알림 높이만큼 아래 여백을 둔다
      style={deletion.toasts.length > 0 ? { paddingBottom: `${deletion.toasts.length * 4.25 + 2}rem` } : undefined}
    >
      <header className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h1 ref={headingRef} tabIndex={-1} className="text-2xl font-bold tracking-tight focus:outline-none">
          상품 관리
        </h1>
        <p className="text-sm text-muted">
          총 <span className="tabular-nums">{formatNumber(visibleProducts.length)}</span>개
        </p>
      </header>

      {visibleProducts.length > 0 ? (
        <ProductTable products={visibleProducts} onDeleteRequest={handleDeleteRequest} />
      ) : (
        <div className="rounded-lg border border-dashed border-line bg-surface px-6 py-16 text-center">
          <p className="font-medium">등록된 상품이 없어요.</p>
          {deletion.toasts.length > 0 ? (
            <p className="mt-1 text-sm text-muted">방금 삭제한 상품은 화면 아래 알림에서 되돌릴 수 있어요.</p>
          ) : null}
        </div>
      )}

      <DeleteProductDialog product={productToDelete} onConfirm={handleDeleteConfirm} onCancel={handleDeleteCancel} />

      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-4 z-10 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-96">
        <ul className="flex flex-col gap-2">
          {deletion.toasts.map((toast) => (
            <UndoToast key={toast.product.id} product={toast.product} onUndo={handleUndo} onDismiss={handleToastDismiss} />
          ))}
        </ul>
      </div>
    </main>
  );
}
