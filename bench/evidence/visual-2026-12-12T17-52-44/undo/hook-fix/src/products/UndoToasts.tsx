import { useEffect, useRef, useState } from 'react';
import type { Product } from '../data/products';

export type UndoToast = {
  id: number;
  product: Product;
};

type Props = {
  toasts: UndoToast[];
  /** Holds every countdown, for example while a modal dialog covers the page. */
  paused?: boolean;
  onUndo: (toast: UndoToast) => void;
  /** Called when the undo window ends, by timeout or by the close button. */
  onExpire: (toast: UndoToast) => void;
};

const UNDO_WINDOW_MS = 6000;

export function UndoToasts({ toasts, paused = false, onUndo, onExpire }: Props) {
  return (
    <section
      aria-label="Notifications"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-10 flex flex-col items-stretch gap-2 sm:inset-x-auto sm:end-6 sm:bottom-6 sm:w-96"
    >
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          held={paused}
          onUndo={onUndo}
          onExpire={onExpire}
        />
      ))}
    </section>
  );
}

type ItemProps = {
  toast: UndoToast;
  held: boolean;
  onUndo: (toast: UndoToast) => void;
  onExpire: (toast: UndoToast) => void;
};

function ToastItem({ toast, held, onUndo, onExpire }: ItemProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageHidden, setPageHidden] = useState(() => document.hidden);
  const paused = held || hovered || focused || pageHidden;

  const remainingRef = useRef(UNDO_WINDOW_MS);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    const update = () => setPageHidden(document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  // Runs the countdown only while nobody is reading or using the toast, so a
  // slow reader or a keyboard user never loses the undo mid-way.
  useEffect(() => {
    if (paused) return;
    const startedAt = performance.now();
    const timer = window.setTimeout(() => onExpireRef.current(toast), remainingRef.current);
    return () => {
      window.clearTimeout(timer);
      remainingRef.current = Math.max(0, remainingRef.current - (performance.now() - startedAt));
    };
  }, [paused, toast]);

  return (
    <div
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      className="pointer-events-auto flex items-center gap-3 rounded-lg bg-zinc-900 py-2 ps-4 pe-2 text-sm text-white shadow-lg motion-safe:animate-[toast-in_160ms_ease-out]"
    >
      <p className="min-w-0 flex-1 [overflow-wrap:anywhere]">
        Deleted “{toast.product.name}”
      </p>
      <button
        type="button"
        onClick={() => onUndo(toast)}
        className="inline-flex min-h-10 shrink-0 items-center rounded-md px-3 font-semibold text-sky-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-sky-300"
      >
        Undo
      </button>
      <button
        type="button"
        onClick={() => onExpire(toast)}
        aria-label={`Dismiss notification about ${toast.product.name}`}
        className="inline-flex size-10 shrink-0 items-center justify-center rounded-md text-zinc-400 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-sky-300"
      >
        <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="currentColor">
          <path d="M5.28 4.22a.75.75 0 0 0-1.06 1.06L8.94 10l-4.72 4.72a.75.75 0 1 0 1.06 1.06L10 11.06l4.72 4.72a.75.75 0 1 0 1.06-1.06L11.06 10l4.72-4.72a.75.75 0 0 0-1.06-1.06L10 8.94 5.28 4.22Z" />
        </svg>
      </button>
    </div>
  );
}
