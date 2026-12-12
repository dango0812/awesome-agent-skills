import { useEffect, useRef } from 'react';
import type { Product } from '../data/products';

type ConfirmDeleteDialogProps = {
  /** The product to confirm; `null` keeps the dialog closed. */
  product: Product | null;
  onConfirm: (product: Product) => void;
  onCancel: () => void;
};

/**
 * Built on the native modal <dialog>: it traps focus, makes the page inert and
 * closes on Escape without extra code.
 */
export function ConfirmDeleteDialog({ product, onConfirm, onCancel }: ConfirmDeleteDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  // Guards against a double click confirming twice before the dialog has closed.
  const settledRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (product && !dialog.open) {
      settledRef.current = false;
      dialog.showModal();
      // Start on the safe choice.
      cancelRef.current?.focus();
    } else if (!product && dialog.open) {
      dialog.close();
    }
  }, [product]);

  const settle = (confirmed: boolean) => {
    if (settledRef.current || !product) return;
    settledRef.current = true;
    if (confirmed) onConfirm(product);
    else onCancel();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="confirm-delete-title"
      aria-describedby="confirm-delete-desc"
      // Escape fires `cancel`; let it close and report it through `close`.
      onClose={() => settle(false)}
      // A click on the backdrop lands on the <dialog> itself, never on its padded content.
      onClick={(e) => {
        if (e.target === e.currentTarget) settle(false);
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white p-0 text-zinc-900 shadow-xl backdrop:bg-zinc-950/50"
    >
      <div className="p-6">
        <h2 id="confirm-delete-title" className="text-lg font-semibold">
          Delete product?
        </h2>
        <p id="confirm-delete-desc" className="mt-2 text-sm text-zinc-600">
          <span className="font-medium text-zinc-900 wrap-anywhere">{product?.name}</span>{' '}
          <span className="font-mono text-xs whitespace-nowrap">({product?.id})</span> will be removed from the
          catalog. You can undo this for a few seconds afterwards.
        </p>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            ref={cancelRef}
            type="button"
            onClick={() => settle(false)}
            className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => settle(true)}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 active:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          >
            Delete product
          </button>
        </div>
      </div>
    </dialog>
  );
}
