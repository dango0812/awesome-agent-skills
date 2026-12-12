import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Product } from '../../data/products';
import { usePauseToasts, useToast } from '../../components/toast/toast-provider';
import { formatNumber } from '../../lib/format';
import { neighborAfterRemoval } from '../../lib/neighbor';
import { deleteProduct } from './api';
import { DeleteProductDialog } from './delete-product-dialog';
import { ProductTable, ProductTableSkeleton } from './product-table';
import { useProductList } from './use-product-list';

const HEADING = Symbol('heading');
type FocusTarget = string | typeof HEADING;

const isTextField = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName));

export function ProductListPage() {
  const { status, products, reload, hide, unhide, remove } = useProductList();
  const toast = useToast();
  const [confirming, setConfirming] = useState<Product | null>(null);
  // Undo toasts still on screen, newest last, for the keyboard shortcut.
  const undoToastIds = useRef<number[]>([]);

  // Rows appear and disappear under the user's focus, so focus is placed after each render that asks for it.
  const headingRef = useRef<HTMLHeadingElement>(null);
  const deleteButtons = useRef(new Map<string, HTMLButtonElement>());
  const focusNext = useRef<FocusTarget | null>(null);
  useLayoutEffect(() => {
    const target = focusNext.current;
    if (target === null) return;
    focusNext.current = null;
    (target === HEADING ? headingRef.current : deleteButtons.current.get(target) ?? headingRef.current)?.focus();
  });
  const deleteButtonRef = useCallback((id: string, el: HTMLButtonElement | null) => {
    if (el) deleteButtons.current.set(id, el);
    else deleteButtons.current.delete(id);
  }, []);

  // The undo window should not run out while the dialog covers the toasts.
  usePauseToasts('delete-dialog', confirming !== null);

  const commitDelete = (product: Product) => {
    deleteProduct(product.id).then(
      () => remove(product.id),
      () => {
        unhide(product.id);
        toast.show({
          tone: 'error',
          message: `‘${product.name}’ 상품을 삭제하지 못했어요. 잠시 후 다시 삭제해 주세요.`,
          durationMs: 8000,
        });
      },
    );
  };

  const deleteWithUndo = (product: Product) => {
    focusNext.current = neighborAfterRemoval(products.map((p) => p.id), product.id) ?? HEADING;
    hide(product.id);
    const toastId = toast.show({
      message: `‘${product.name}’ 상품을 삭제했어요.`,
      actionLabel: '되돌리기',
      onClose: (reason) => {
        undoToastIds.current = undoToastIds.current.filter((id) => id !== toastId);
        if (reason === 'action') {
          unhide(product.id);
          focusNext.current = product.id;
          toast.show({ message: `‘${product.name}’ 상품을 되돌렸어요.`, durationMs: 3000 });
        } else {
          // Timed out, dismissed, pushed out by newer toasts or the page is closing: the delete goes through.
          commitDelete(product);
        }
      },
    });
    undoToastIds.current.push(toastId);
  };

  // Ctrl+Z (Cmd+Z on a Mac) undoes the latest delete, so keyboard users need not tab down to the toast.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'z' || !(event.ctrlKey || event.metaKey) || event.shiftKey || event.altKey) return;
      if (isTextField(event.target) || document.querySelector('dialog:modal')) return;
      const latest = undoToastIds.current.at(-1);
      if (latest === undefined) return;
      event.preventDefault();
      toast.close(latest, 'action');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toast]);

  // Leaving the page ends every undo window, so pending deletes are sent instead of silently dropped.
  useEffect(() => {
    const flush = () => toast.closeAll('flush');
    window.addEventListener('pagehide', flush);
    return () => {
      window.removeEventListener('pagehide', flush);
      flush();
    };
  }, [toast]);

  return (
    // Bottom padding lets the last rows scroll clear of the toasts.
    <main className="mx-auto max-w-5xl px-4 pt-8 pb-28 sm:px-6 sm:pt-10">
      <header className="mb-6 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h1 ref={headingRef} tabIndex={-1} className="text-2xl font-bold text-slate-900 focus:outline-none">
          상품 관리
        </h1>
        {status === 'ready' ? <p className="text-sm text-slate-600">전체 {formatNumber(products.length)}개</p> : null}
      </header>

      <section aria-labelledby="product-list-title" className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <h2 id="product-list-title" className="sr-only">
          상품 목록
        </h2>
        {status === 'loading' ? (
          <div role="status" aria-busy="true">
            <span className="sr-only">상품 목록을 불러오는 중이에요.</span>
            <ProductTableSkeleton />
          </div>
        ) : status === 'error' ? (
          <div className="flex flex-col items-center gap-4 px-4 py-16 text-center">
            <p className="text-slate-700">상품 목록을 불러오지 못했어요. 잠시 후 다시 불러와 주세요.</p>
            <button
              type="button"
              onClick={reload}
              className="min-h-10 rounded-md border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              다시 불러오기
            </button>
          </div>
        ) : products.length > 0 ? (
          <ProductTable products={products} onDelete={setConfirming} deleteButtonRef={deleteButtonRef} />
        ) : (
          <p className="px-4 py-16 text-center text-slate-600">등록된 상품이 없어요.</p>
        )}
      </section>

      <DeleteProductDialog product={confirming} onConfirm={deleteWithUndo} onClose={() => setConfirming(null)} />
    </main>
  );
}
