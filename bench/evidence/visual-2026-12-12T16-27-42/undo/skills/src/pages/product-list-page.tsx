import { useEffect, useRef, useState } from 'react';
import { ConfirmDialog } from '../components/confirm-dialog';
import { ToastRegion, UndoToast } from '../components/undo-toast';
import { products as initialProducts, type Product } from '../data/products';
import { useUndoableDelete } from '../hooks/use-undoable-delete';
import { formatCount, formatWon } from '../lib/format';

const UNDO_MS = 5000;
const MAX_TOASTS = 3;

// Either a product id whose delete button should get focus, or the page heading.
type FocusTarget = { kind: 'row'; id: string } | { kind: 'heading' };

export function ProductListPage() {
  const { visible, pending, remove, undo, commit } = useUndoableDelete(initialProducts, MAX_TOASTS);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [focusTarget, setFocusTarget] = useState<FocusTarget | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const tableRef = useRef<HTMLTableElement>(null);

  // Runs after the dialog has closed, so it wins over the dialog's own focus return.
  useEffect(() => {
    if (!focusTarget) return;
    const button =
      focusTarget.kind === 'row'
        ? tableRef.current?.querySelector<HTMLButtonElement>(`[data-delete-id="${CSS.escape(focusTarget.id)}"]`)
        : null;
    (button ?? headingRef.current)?.focus();
    setFocusTarget(null);
  }, [focusTarget]);

  function confirmDelete() {
    if (!deleteTarget) return;
    const index = visible.findIndex((product) => product.id === deleteTarget.id);
    // Keep the keyboard user in the list: the next row, else the previous one.
    const neighbor = visible[index + 1] ?? visible[index - 1];
    remove(deleteTarget.id);
    setDeleteTarget(null);
    setFocusTarget(neighbor ? { kind: 'row', id: neighbor.id } : { kind: 'heading' });
  }

  function undoDelete(id: string) {
    undo(id);
    setFocusTarget({ kind: 'row', id });
  }

  function dismissToast(id: string, toastHadFocus: boolean) {
    commit(id);
    if (toastHadFocus) setFocusTarget({ kind: 'heading' });
  }

  return (
    <main className="mx-auto max-w-5xl px-4 pt-8 pb-28 sm:px-6 sm:pt-10">
      <header className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h1 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold focus:outline-none">
          상품 관리
        </h1>
        <p className="text-sm text-ink-muted">
          전체 <span className="font-medium text-ink tabular-nums">{formatCount(visible.length)}</span>개
        </p>
      </header>

      {visible.length > 0 ? (
        <div
          role="region"
          aria-labelledby="product-table-caption"
          tabIndex={0}
          className="relative overflow-x-auto rounded-lg border border-line bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <table ref={tableRef} className="w-full border-collapse text-sm">
            <caption id="product-table-caption" className="sr-only">
              상품 목록
            </caption>
            <thead className="bg-canvas text-ink-muted">
              <tr className="border-b border-line">
                <th scope="col" className="hidden px-4 py-3 text-start font-medium whitespace-nowrap sm:table-cell">
                  상품 코드
                </th>
                <th scope="col" className="px-3 py-3 sm:px-4 text-start font-medium">
                  상품명
                </th>
                <th scope="col" className="px-3 py-3 sm:px-4 text-end font-medium whitespace-nowrap">
                  판매가
                </th>
                <th scope="col" className="px-3 py-3 sm:px-4 text-end font-medium whitespace-nowrap">
                  재고
                </th>
                <th scope="col" className="px-3 py-3 sm:px-4 text-end font-medium">
                  <span className="sr-only">작업</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {visible.map((product) => (
                <tr key={product.id} className="border-b border-line last:border-b-0">
                  <td className="hidden px-4 py-3 whitespace-nowrap text-ink-muted tabular-nums sm:table-cell">{product.id}</td>
                  <th scope="row" className="px-3 py-3 text-start font-medium break-keep [overflow-wrap:anywhere] sm:px-4">
                    {product.name}
                  </th>
                  <td className="px-3 py-3 sm:px-4 text-end whitespace-nowrap tabular-nums">{formatWon(product.price)}</td>
                  <td className="px-3 py-3 sm:px-4 text-end whitespace-nowrap tabular-nums">
                    {product.stock === 0 ? (
                      <span className="rounded bg-danger-soft px-1.5 py-0.5 text-xs font-medium text-danger">품절</span>
                    ) : (
                      formatCount(product.stock)
                    )}
                  </td>
                  <td className="px-2 py-1.5 text-end">
                    <button
                      type="button"
                      data-delete-id={product.id}
                      onClick={() => setDeleteTarget(product)}
                      aria-label={`${product.name} 삭제`}
                      className="min-h-10 rounded-md px-3 text-sm font-medium whitespace-nowrap text-danger hover:bg-danger-soft focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      삭제
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-line bg-surface px-6 py-16 text-center">
          <p className="font-medium">등록된 상품이 없어요.</p>
          <p className="mt-1 text-sm text-ink-muted">
            {pending.length > 0 ? '방금 삭제한 상품은 아래 알림에서 되돌릴 수 있어요.' : '상품을 등록하면 여기에 표시돼요.'}
          </p>
        </div>
      )}

      <ConfirmDialog
        open={deleteTarget !== null}
        title={deleteTarget ? `‘${deleteTarget.name}’ 상품을 삭제할까요?` : ''}
        description={`삭제한 뒤 ${UNDO_MS / 1000}초 안에는 되돌릴 수 있어요.`}
        confirmLabel="삭제"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <ToastRegion label="알림">
        {pending.map((product) => (
          <UndoToast
            key={product.id}
            message={`‘${product.name}’ 상품을 삭제했어요.`}
            durationMs={UNDO_MS}
            onUndo={() => undoDelete(product.id)}
            onDismiss={(hadFocus) => dismissToast(product.id, hadFocus)}
          />
        ))}
      </ToastRegion>
    </main>
  );
}
