import { useEffect, useId, useRef } from 'react';
import type { Product } from '../../data/products';

type Props = {
  /** The product awaiting confirmation, or null when the dialog is closed. */
  product: Product | null;
  undoSeconds: number;
  onCancel: () => void;
  onConfirm: (product: Product) => void;
};

export function DeleteProductDialog({ product, undoSeconds, onCancel, onConfirm }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (product && !dialog.open) {
      dialog.showModal();
      // Start on the safe choice so a stray Enter never deletes.
      cancelRef.current?.focus();
    } else if (!product && dialog.open) {
      dialog.close();
    }
  }, [product]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      // Fires for Escape as well as for programmatic close; onCancel is idempotent.
      onClose={onCancel}
      onClick={(event) => {
        // A click on the backdrop lands on the <dialog> itself.
        if (event.target === event.currentTarget) onCancel();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white p-0 text-slate-900 shadow-2xl ring-1 ring-slate-900/10 backdrop:bg-slate-950/50 dark:bg-slate-900 dark:text-slate-100 dark:ring-white/10"
    >
      {product && (
        <div className="p-6">
          <h2 id={titleId} className="text-lg font-semibold [overflow-wrap:anywhere]">
            Delete “{product.name}”?
          </h2>
          <p id={descriptionId} className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {product.id} will be removed from the product list. You can undo this for {undoSeconds}{' '}
            seconds after deleting.
          </p>
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              ref={cancelRef}
              type="button"
              onClick={onCancel}
              className="inline-flex min-h-10 items-center justify-center rounded-lg px-4 text-sm font-medium text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-slate-200 dark:ring-slate-600 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => onConfirm(product)}
              className="inline-flex min-h-10 items-center justify-center rounded-lg bg-red-600 px-4 text-sm font-medium text-white hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              Delete product
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
