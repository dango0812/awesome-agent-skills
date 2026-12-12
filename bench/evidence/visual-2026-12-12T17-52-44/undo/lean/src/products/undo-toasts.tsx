import { useEffect, useRef, useState } from 'react';
import type { DeletionToast } from './use-product-deletion';

const UNDO_WINDOW_MS = 6000;

type UndoToastsProps = {
  toasts: DeletionToast[];
  onUndo: (toast: DeletionToast) => void;
  onDismiss: (key: number) => void;
  /** Called after a toast that held focus goes away, so focus is not dropped on <body>. */
  onFocusLost: () => void;
};

/**
 * The live region is always mounted so screen readers announce toasts added later.
 * Ctrl/Cmd+Z undoes the newest delete, since keyboard users may be far from the toast.
 */
export function UndoToasts({ toasts, onUndo, onDismiss, onFocusLost }: UndoToastsProps) {
  const newest = toasts.at(-1);

  useEffect(() => {
    if (!newest) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'z' || !(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable="true"], dialog[open]')) return;
      e.preventDefault();
      onUndo(newest);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [newest, onUndo]);

  return (
    <div
      role="status"
      aria-label="Notifications"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-10 flex flex-col items-center gap-2 sm:inset-x-auto sm:end-6 sm:bottom-6 sm:items-end"
    >
      {toasts.map((toast) => (
        <UndoToast
          key={toast.key}
          toast={toast}
          onUndo={onUndo}
          onDismiss={onDismiss}
          onFocusLost={onFocusLost}
        />
      ))}
    </div>
  );
}

type UndoToastProps = Omit<UndoToastsProps, 'toasts'> & { toast: DeletionToast };

function UndoToast({ toast, onUndo, onDismiss, onFocusLost }: UndoToastProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageHidden, setPageHidden] = useState(() => document.hidden);
  const remainingRef = useRef(UNDO_WINDOW_MS);
  const paused = hovered || focused || pageHidden;

  useEffect(() => {
    const onVisibility = () => setPageHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // The window counts down only while nobody is looking at or using the toast.
  useEffect(() => {
    if (paused) return;
    const startedAt = performance.now();
    const timer = setTimeout(() => onDismiss(toast.key), remainingRef.current);
    return () => {
      clearTimeout(timer);
      remainingRef.current -= performance.now() - startedAt;
    };
  }, [paused, toast.key, onDismiss]);

  const leave = (action: () => void) => {
    const hadFocus = focused;
    action();
    if (hadFocus) onFocusLost();
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      className="pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-lg bg-zinc-900 text-sm text-white shadow-lg motion-safe:animate-[toast-in_150ms_ease-out]"
    >
      <div className="flex items-center gap-3 py-3 ps-4 pe-2">
        <p className="min-w-0 flex-1">
          Deleted <span className="font-medium wrap-anywhere">{toast.product.name}</span>
        </p>
        <button
          type="button"
          onClick={() => onUndo(toast)}
          aria-keyshortcuts="Control+Z Meta+Z"
          className="shrink-0 rounded-md px-3 py-1.5 font-semibold text-sky-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-sky-300"
        >
          Undo
        </button>
        <button
          type="button"
          onClick={() => leave(() => onDismiss(toast.key))}
          aria-label="Dismiss"
          className="shrink-0 rounded-md p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-300"
        >
          <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="size-4">
            <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
          </svg>
        </button>
      </div>
      {/* Time left in the undo window; freezes with the timer. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-sky-300/70 motion-reduce:hidden rtl:origin-right"
        style={{
          animation: `toast-countdown ${UNDO_WINDOW_MS}ms linear forwards`,
          animationPlayState: paused ? 'paused' : 'running',
        }}
      />
    </div>
  );
}
