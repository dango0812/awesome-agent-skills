import { useEffect, useRef, useState } from 'react';
import type { PendingDeletion } from './useProductDeletion';

type Props = {
  pending: PendingDeletion[];
  durationMs: number;
  undoShortcut: string;
  onUndo: (id: string) => void;
  onExpire: (id: string) => void;
  onDismiss: (id: string) => void;
};

export function UndoToasts({ pending, durationMs, undoShortcut, onUndo, onExpire, onDismiss }: Props) {
  // Announcements go through a separate status region in App, so this list is
  // a plain landmark and screen readers do not read the buttons on every change.
  return (
    <section
      aria-label="Notifications"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-10 flex flex-col items-center gap-2 sm:inset-x-auto sm:end-6 sm:bottom-6 sm:items-end"
    >
      {pending.map((deletion) => (
        <UndoToast
          key={deletion.product.id}
          deletion={deletion}
          durationMs={durationMs}
          undoShortcut={undoShortcut}
          onUndo={onUndo}
          onExpire={onExpire}
          onDismiss={onDismiss}
        />
      ))}
    </section>
  );
}

type ToastProps = Omit<Props, 'pending'> & { deletion: PendingDeletion };

function UndoToast({ deletion, durationMs, undoShortcut, onUndo, onExpire, onDismiss }: ToastProps) {
  const { product } = deletion;
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const pageHidden = usePageHidden();
  const paused = hovered || focused || pageHidden;

  const remainingRef = useRef(durationMs);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    if (paused) return;
    const startedAt = performance.now();
    const timer = window.setTimeout(() => onExpireRef.current(product.id), remainingRef.current);
    return () => {
      window.clearTimeout(timer);
      remainingRef.current = Math.max(0, remainingRef.current - (performance.now() - startedAt));
    };
  }, [paused, product.id]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      className="pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-lg bg-slate-900 text-white shadow-lg ring-1 ring-white/10 motion-safe:animate-[toast-in_150ms_ease-out] dark:bg-slate-800"
    >
      <div className="flex items-center gap-3 py-3 ps-4 pe-2">
        <p className="min-w-0 flex-1 text-sm">
          <span className="block [overflow-wrap:anywhere]">Deleted “{product.name}”</span>
          <span className="hidden text-xs text-slate-400 pointer-fine:block">
            Press <kbd className="font-sans">{undoShortcut}</kbd> to undo
          </span>
        </p>
        <button
          type="button"
          onClick={() => onUndo(product.id)}
          className="min-h-9 shrink-0 rounded-md px-3 text-sm font-semibold text-sky-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-sky-300"
        >
          Undo<span className="sr-only"> delete of {product.name}</span>
        </button>
        <button
          type="button"
          onClick={() => onDismiss(product.id)}
          className="grid size-9 shrink-0 place-items-center rounded-md text-slate-400 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-sky-300"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="currentColor">
            <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
          </svg>
          <span className="sr-only">Dismiss notification for {product.name}</span>
        </button>
      </div>
      {/* Visual countdown; it pauses together with the timer. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-sky-400 motion-reduce:hidden rtl:origin-right"
        style={{
          animation: `toast-countdown ${durationMs}ms linear forwards`,
          animationPlayState: paused ? 'paused' : 'running',
        }}
      />
    </div>
  );
}

function usePageHidden() {
  const [hidden, setHidden] = useState(() => document.visibilityState === 'hidden');
  useEffect(() => {
    const update = () => setHidden(document.visibilityState === 'hidden');
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);
  return hidden;
}
