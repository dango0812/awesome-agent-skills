import { useEffect, useRef, useState, useSyncExternalStore, type FocusEvent } from 'react';
import type { ToastCloseReason, ToastItem } from './toast-provider';

type ToasterProps = {
  toasts: ToastItem[];
  paused: boolean;
  onClose: (id: number, reason: ToastCloseReason) => void;
};

const subscribeVisibility = (callback: () => void) => {
  document.addEventListener('visibilitychange', callback);
  return () => document.removeEventListener('visibilitychange', callback);
};
const isDocumentHidden = () => document.visibilityState === 'hidden';

export function Toaster({ toasts, paused, onClose }: ToasterProps) {
  const hidden = useSyncExternalStore(subscribeVisibility, isDocumentHidden, () => false);
  const regionRef = useRef<HTMLDivElement>(null);
  // Where focus came from before entering the toasts, to return it when a focused toast goes away.
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const rememberOrigin = (event: FocusEvent<HTMLDivElement>) => {
    const from = event.relatedTarget;
    if (from instanceof HTMLElement && !regionRef.current?.contains(from)) returnFocusRef.current = from;
  };

  // Called before a toast is removed by its own button, while the other toasts are still in the DOM.
  const moveFocusAway = (id: number) => {
    const others = Array.from(regionRef.current?.querySelectorAll<HTMLElement>('[data-toast-id]') ?? []);
    const index = others.findIndex((el) => el.dataset.toastId === String(id));
    const neighbor = others[index + 1] ?? others[index - 1];
    const target = neighbor?.querySelector<HTMLElement>('button') ?? returnFocusRef.current;
    if (target?.isConnected) target.focus();
  };

  return (
    // The live region is always mounted, so screen readers announce toasts added to it later.
    <div
      ref={regionRef}
      role="status"
      aria-live="polite"
      aria-atomic="false"
      onFocus={rememberOrigin}
      className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col items-stretch gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-96"
    >
      {toasts.map((toast) => (
        <ToastCard
          key={toast.id}
          toast={toast}
          paused={paused || hidden}
          onClose={(reason) => {
            if (reason !== 'timeout' && regionRef.current?.contains(document.activeElement)) moveFocusAway(toast.id);
            onClose(toast.id, reason);
          }}
        />
      ))}
    </div>
  );
}

function ToastCard({ toast, paused, onClose }: { toast: ToastItem; paused: boolean; onClose: (reason: ToastCloseReason) => void }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const remainingRef = useRef(toast.durationMs);
  const running = !paused && !hovered && !focused;

  // Count down only while running, keeping what is left across pauses.
  useEffect(() => {
    if (!running) return;
    const startedAt = performance.now();
    const timer = window.setTimeout(() => onClose('timeout'), remainingRef.current);
    return () => {
      window.clearTimeout(timer);
      remainingRef.current = Math.max(0, remainingRef.current - (performance.now() - startedAt));
    };
    // onClose is a fresh closure each render; the timer only needs restarting when `running` changes.
  }, [running]);

  const isError = toast.tone === 'error';

  return (
    <div
      data-toast-id={toast.id}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      className={`toast-enter pointer-events-auto relative overflow-hidden rounded-lg border bg-slate-900 text-white shadow-lg ${
        isError ? 'border-red-400' : 'border-slate-700'
      }`}
    >
      <div className="flex items-center gap-3 py-3 ps-4 pe-2">
        {isError ? <ErrorIcon /> : <CheckIcon />}
        <p className="min-w-0 flex-1 text-sm leading-5 [overflow-wrap:anywhere]">{toast.message}</p>
        {toast.actionLabel ? (
          <button
            type="button"
            onClick={() => onClose('action')}
            className="shrink-0 rounded-md px-3 py-1.5 text-sm font-semibold text-sky-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
          >
            {toast.actionLabel}
          </button>
        ) : null}
        <button
          type="button"
          aria-label="알림 닫기"
          onClick={() => onClose('dismiss')}
          className="grid size-8 shrink-0 place-items-center rounded-md text-slate-300 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      </div>
      {/* Shows the time left; it stops with the timer. */}
      <div
        aria-hidden="true"
        className="toast-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-sky-300/70"
        style={{ animationDuration: `${toast.durationMs}ms`, animationPlayState: running ? 'running' : 'paused' }}
      />
    </div>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0 text-emerald-300" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 10.5l3.5 3.5L15 6.5" />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0 text-red-300" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="10" cy="10" r="7.25" />
      <path d="M10 6.5v4M10 13.5v.01" />
    </svg>
  );
}
