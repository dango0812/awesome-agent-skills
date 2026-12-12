import { useEffect, useId, useRef, type MouseEvent } from 'react';
import type { Product } from '../data/products';

type Props = {
  /** The product to confirm deletion for, or null when the dialog is closed. */
  product: Product | null;
  onConfirm: (product: Product) => void;
  onCancel: () => void;
};

const CONFIRM = 'delete';

export function ConfirmDeleteDialog({ product, onConfirm, onCancel }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (product && !dialog.open) {
      dialog.returnValue = '';
      dialog.showModal();
      // Destructive confirm: start on the safe choice.
      cancelRef.current?.focus();
    } else if (!product && dialog.open) {
      dialog.close();
    }
  }, [product]);

  function handleClose() {
    if (dialogRef.current?.returnValue === CONFIRM && product) {
      onConfirm(product);
    } else {
      onCancel();
    }
  }

  // A click whose target is the dialog element itself can only land on the
  // backdrop, because the visible panel is an inner wrapper.
  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      event.currentTarget.close('cancel');
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={handleClose}
      onClick={handleBackdropClick}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl bg-white p-0 text-zinc-900 shadow-xl backdrop:bg-zinc-950/50"
    >
      <form method="dialog" className="p-6">
        <h2 id={titleId} className="text-lg font-semibold [overflow-wrap:anywhere]">
          Delete “{product?.name}”?
        </h2>
        <p id={descriptionId} className="mt-2 text-sm text-zinc-600">
          It will be removed from the product list. You can undo this for a few
          seconds afterwards.
        </p>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            ref={cancelRef}
            value="cancel"
            className="inline-flex min-h-10 items-center justify-center rounded-md border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-800 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            Cancel
          </button>
          <button
            value={CONFIRM}
            className="inline-flex min-h-10 items-center justify-center rounded-md bg-red-700 px-4 text-sm font-medium text-white hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            Delete product
          </button>
        </div>
      </form>
    </dialog>
  );
}
