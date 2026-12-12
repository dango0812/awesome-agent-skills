import { useEffect, useRef } from 'react';
import type { Product } from '../../data/products';
import { UNDO_WINDOW_SECONDS } from './undo-window';

type DeleteProductDialogProps = {
  /** 삭제를 확인할 상품. null이면 닫힌다. */
  product: Product | null;
  onConfirm: (product: Product) => void;
  onCancel: () => void;
};

const CONFIRM_VALUE = 'delete';

export function DeleteProductDialog({ product, onConfirm, onCancel }: DeleteProductDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // 닫힌 뒤에도 마지막 상품명을 유지해 닫히는 동안 내용이 비지 않게 한다
  const lastProductRef = useRef<Product | null>(null);
  if (product) lastProductRef.current = product;
  const shownProduct = product ?? lastProductRef.current;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (product && !dialog.open) {
      dialog.returnValue = '';
      dialog.showModal();
    } else if (!product && dialog.open) {
      dialog.close();
    }
  }, [product]);

  function handleClose() {
    if (!product) return;
    if (dialogRef.current?.returnValue === CONFIRM_VALUE) onConfirm(product);
    else onCancel();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-product-title"
      aria-describedby="delete-product-description"
      onClose={handleClose}
      onClick={(event) => {
        // 패딩이 안쪽 래퍼에 있으므로 dialog 자체가 대상이면 배경을 누른 것이다
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto w-[min(28rem,calc(100vw-2rem))] rounded-xl bg-surface p-0 text-ink shadow-xl backdrop:bg-ink/40"
    >
      <form method="dialog" className="p-6">
        <h2 id="delete-product-title" className="text-lg font-semibold [overflow-wrap:anywhere]">
          ‘{shownProduct?.name}’ 상품을 삭제할까요?
        </h2>
        <p id="delete-product-description" className="mt-2 text-sm text-muted">
          목록에서 바로 사라지고, {UNDO_WINDOW_SECONDS}초 동안은 알림에서 되돌릴 수 있어요.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <button
            type="submit"
            value="cancel"
            autoFocus
            className="min-h-10 rounded-md border border-line px-4 text-sm font-medium transition-colors hover:bg-subtle"
          >
            취소
          </button>
          <button
            type="submit"
            value={CONFIRM_VALUE}
            className="min-h-10 rounded-md bg-danger px-4 text-sm font-medium text-white transition-colors hover:bg-danger-hover"
          >
            삭제
          </button>
        </div>
      </form>
    </dialog>
  );
}
