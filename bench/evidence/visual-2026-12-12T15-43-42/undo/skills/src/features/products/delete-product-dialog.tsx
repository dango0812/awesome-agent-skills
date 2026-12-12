import { useEffect, useRef } from 'react';
import type { Product } from '../../data/products';

type DeleteProductDialogProps = {
  // The product to confirm, or null when the dialog is closed.
  product: Product | null;
  onConfirm: (product: Product) => void;
  onClose: () => void;
};

export function DeleteProductDialog({ product, onConfirm, onClose }: DeleteProductDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  // Keep the last product on screen while the dialog closes, so its text does not blank out first.
  const shownRef = useRef<Product | null>(null);
  if (product) shownRef.current = product;
  const shown = shownRef.current;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (product && !dialog.open) {
      dialog.showModal();
      // The safe choice takes focus first.
      cancelRef.current?.focus();
    }
    if (!product && dialog.open) dialog.close();
  }, [product]);

  // The native close event arrives a task later, so our own closes report back at once.
  // Otherwise a quick reopen would be shut again by the late event.
  const dismiss = () => {
    dialogRef.current?.close();
    onClose();
  };

  const confirm = () => {
    if (!product) return;
    dialogRef.current?.close();
    onConfirm(product);
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-product-title"
      aria-describedby="delete-product-description"
      // Escape closes natively. Ignore a late event when the dialog has already been opened again.
      onClose={() => {
        if (!dialogRef.current?.open) onClose();
      }}
      // A click on the dialog element itself can only be on the backdrop, since the padding sits on the inner box.
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white p-0 text-slate-900 shadow-xl backdrop:bg-slate-900/50"
    >
      <div className="p-6">
        <h2 id="delete-product-title" className="text-lg font-semibold [overflow-wrap:anywhere]">
          ‘{shown?.name}’ 상품을 삭제할까요?
        </h2>
        <p id="delete-product-description" className="mt-2 text-sm leading-6 text-slate-600">
          삭제하면 목록에서 사라져요. 삭제 알림이 떠 있는 동안에는 되돌릴 수 있어요.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <button
            ref={cancelRef}
            type="button"
            onClick={dismiss}
            className="min-h-10 rounded-md border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            취소
          </button>
          <button
            type="button"
            onClick={confirm}
            className="min-h-10 rounded-md bg-red-700 px-4 text-sm font-semibold text-white hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            삭제
          </button>
        </div>
      </div>
    </dialog>
  );
}
