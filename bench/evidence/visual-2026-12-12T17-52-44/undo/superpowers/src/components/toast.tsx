import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type ReactNode,
} from 'react';

export type ToastCloseReason = 'action' | 'dismiss' | 'timeout' | 'overflow' | 'unmount';

type ToastOptions = {
  message: ReactNode;
  actionLabel?: string;
  duration?: number;
  /** Called exactly once, however the toast goes away. */
  onClose?: (reason: ToastCloseReason) => void;
};

type ToastRecord = ToastOptions & { id: number; duration: number };

const DEFAULT_DURATION_MS = 5000;
const MAX_VISIBLE_TOASTS = 3;

const ToastContext = createContext<((options: ToastOptions) => void) | null>(null);

export function useToast() {
  const show = useContext(ToastContext);
  if (!show) throw new Error('useToast must be used within <ToastProvider>');
  return show;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  // Mirror of `toasts` so callbacks can run outside state updaters (which StrictMode double-invokes).
  const toastsRef = useRef<ToastRecord[]>([]);
  const nextId = useRef(0);

  const commit = useCallback((next: ToastRecord[]) => {
    toastsRef.current = next;
    setToasts(next);
  }, []);

  const close = useCallback(
    (id: number, reason: ToastCloseReason) => {
      const toast = toastsRef.current.find((t) => t.id === id);
      if (!toast) return;
      commit(toastsRef.current.filter((t) => t.id !== id));
      toast.onClose?.(reason);
    },
    [commit],
  );

  const show = useCallback(
    (options: ToastOptions) => {
      const all = [
        ...toastsRef.current,
        { ...options, id: ++nextId.current, duration: options.duration ?? DEFAULT_DURATION_MS },
      ];
      const evicted = all.slice(0, -MAX_VISIBLE_TOASTS);
      commit(all.slice(-MAX_VISIBLE_TOASTS));
      evicted.forEach((t) => t.onClose?.('overflow'));
    },
    [commit],
  );

  useEffect(
    () => () => {
      toastsRef.current.forEach((t) => t.onClose?.('unmount'));
      toastsRef.current = [];
    },
    [],
  );

  return (
    <ToastContext value={show}>
      {children}
      <section
        aria-label="Notifications"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center p-4 sm:justify-end"
      >
        {/* Always mounted so screen readers pick up toasts as they're added. */}
        <ol aria-live="polite" className="flex w-full max-w-sm flex-col gap-2">
          {toasts.map((toast) => (
            <ToastItem key={toast.id} toast={toast} onClose={(reason) => close(toast.id, reason)} />
          ))}
        </ol>
      </section>
    </ToastContext>
  );
}

function ToastItem({ toast, onClose }: { toast: ToastRecord; onClose: (reason: ToastCloseReason) => void }) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  // Pause while the user is pointing at or tabbed into the toast so they have time to act (WCAG 2.2.1).
  const paused = hovered || focused;
  const remainingMs = useRef(toast.duration);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (paused) return;
    const startedAt = Date.now();
    const timer = setTimeout(() => onCloseRef.current('timeout'), remainingMs.current);
    return () => {
      clearTimeout(timer);
      remainingMs.current -= Date.now() - startedAt;
    };
  }, [paused]);

  function handleBlur(event: FocusEvent<HTMLLIElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
  }

  return (
    <li
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={handleBlur}
      className="pointer-events-auto relative animate-toast-in overflow-hidden rounded-lg bg-gray-900 text-white shadow-lg motion-reduce:animate-none"
    >
      <div className="flex items-center gap-2 py-2 pr-2 pl-4">
        <p className="min-w-0 flex-1 py-1 text-sm">{toast.message}</p>
        {toast.actionLabel && (
          <button
            type="button"
            onClick={() => onClose('action')}
            className="shrink-0 rounded-md px-3 py-1.5 text-sm font-semibold text-sky-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-sky-300"
          >
            {toast.actionLabel}
          </button>
        )}
        <button
          type="button"
          aria-label="Dismiss notification"
          onClick={() => onClose('dismiss')}
          className="shrink-0 rounded-md p-1.5 text-gray-400 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="size-4">
            <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
          </svg>
        </button>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-sky-300/70"
        style={{
          animation: `toast-progress ${toast.duration}ms linear forwards`,
          animationPlayState: paused ? 'paused' : 'running',
        }}
      />
    </li>
  );
}
