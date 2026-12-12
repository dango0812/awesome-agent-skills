import { useLayoutEffect, useRef } from 'react';
import type { Product } from '../../data/products';

type DeleteProductDialogProps = {
  product: Product | null;
  onConfirm: (product: Product) => void;
  onCancel: () => void;
};

export function DeleteProductDialog({ product, onConfirm, onCancel }: DeleteProductDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  // Layout effect so the dialog closes in the same frame its text is cleared.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (product && !dialog.open) {
      dialog.showModal();
      cancelRef.current?.focus();
    } else if (!product && dialog.open) {
      dialog.close();
    }
  }, [product]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-product-title"
      aria-describedby="delete-product-description"
      // Escape and the backdrop both cancel. The dialog holds no input, so a stray click loses nothing.
      onClose={onCancel}
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white p-0 text-zinc-900 shadow-xl backdrop:bg-zinc-950/50"
    >
      {product && (
        <div className="p-6">
          <h2 id="delete-product-title" className="text-lg font-semibold">
            상품을 삭제할까요?
          </h2>
          <p id="delete-product-description" className="mt-2 text-sm text-zinc-600">
            <strong className="font-semibold break-words text-zinc-900">{product.name}</strong>
            <span className="text-zinc-500"> ({product.id})</span> 상품이 목록에서 삭제됩니다. 삭제 직후 잠시 동안은
            알림에서 되돌릴 수 있어요.
          </p>
          <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              ref={cancelRef}
              type="button"
              onClick={onCancel}
              className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              취소
            </button>
            <button
              type="button"
              onClick={() => onConfirm(product)}
              className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              삭제
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
