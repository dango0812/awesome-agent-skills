import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { Button } from './button';

/**
 * Why a toast closed:
 * - `action`: the user clicked the toast's action button (e.g. Undo)
 * - `dismiss`: the user closed it with the × button
 * - `expire`: it timed out, was pushed out by newer toasts, or the provider unmounted
 */
export type ToastCloseReason = 'action' | 'dismiss' | 'expire';

export type ToastOptions = {
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
  /** Milliseconds before the toast closes itself. Paused on hover/focus and while the tab is hidden. */
  duration?: number;
  /** Called exactly once, whatever closes the toast. */
  onClose?: (reason: ToastCloseReason) => void;
};

type ToastRecord = ToastOptions & { id: string; duration: number };

type ToastContextValue = {
  toast: (options: ToastOptions) => string;
  dismiss: (id: string) => void;
};

const DEFAULT_DURATION_MS = 5000;

const ToastContext = createContext<ToastContextValue | null>(null);

let nextToastId = 0;

export function ToastProvider({
  children,
  maxVisible = 3,
}: {
  children: ReactNode;
  maxVisible?: number;
}) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  // Source of truth for which toasts are still open. Kept outside React state
  // so `onClose` runs outside of state updaters and can never fire twice.
  const openToasts = useRef<ToastRecord[]>([]);

  const close = useCallback((id: string, reason: ToastCloseReason) => {
    const record = openToasts.current.find((t) => t.id === id);
    if (!record) return;
    openToasts.current = openToasts.current.filter((t) => t.id !== id);
    setToasts(openToasts.current);
    record.onClose?.(reason);
  }, []);

  const toast = useCallback(
    (options: ToastOptions) => {
      const record: ToastRecord = {
        ...options,
        id: `toast-${++nextToastId}`,
        duration: options.duration ?? DEFAULT_DURATION_MS,
      };
      const all = [...openToasts.current, record];
      const evicted = all.slice(0, Math.max(0, all.length - maxVisible));
      openToasts.current = all.slice(-maxVisible);
      setToasts(openToasts.current);
      for (const t of evicted) t.onClose?.('expire');
      return record.id;
    },
    [maxVisible],
  );

  const dismiss = useCallback((id: string) => close(id, 'dismiss'), [close]);

  // Settle anything still open if the provider goes away (e.g. route change).
  useEffect(
    () => () => {
      const remaining = openToasts.current;
      openToasts.current = [];
      for (const t of remaining) t.onClose?.('expire');
    },
    [],
  );

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext value={value}>
      {children}
      <section
        aria-label="Notifications"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center p-4 sm:justify-end"
      >
        {/* Always mounted so screen readers pick up toasts added to it. */}
        <ol aria-live="polite" className="flex w-full flex-col gap-2 sm:w-96">
          {toasts.map((t) => (
            <ToastItem key={t.id} toast={t} onClose={close} />
          ))}
        </ol>
      </section>
    </ToastContext>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used inside <ToastProvider>');
  return context;
}

function ToastItem({
  toast,
  onClose,
}: {
  toast: ToastRecord;
  onClose: (id: string, reason: ToastCloseReason) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const documentHidden = useDocumentHidden();
  // Give people time to read and reach the action (WCAG 2.2.1).
  const paused = hovered || focused || documentHidden;
  const remaining = useRef(toast.duration);

  useEffect(() => {
    if (paused) return;
    const startedAt = performance.now();
    const timer = window.setTimeout(() => onClose(toast.id, 'expire'), remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current -= performance.now() - startedAt;
    };
  }, [paused, toast.id, onClose]);

  return (
    <li
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      className="pointer-events-auto relative overflow-hidden rounded-lg bg-zinc-900 text-white shadow-lg"
    >
      <div className="flex items-start gap-3 py-3 pr-2 pl-4">
        <div className="min-w-0 flex-1 py-1.5">
          <p className="text-sm font-medium">{toast.title}</p>
          {toast.description && (
            <p className="mt-0.5 truncate text-sm text-zinc-300" title={toast.description}>
              {toast.description}
            </p>
          )}
        </div>
        {toast.action && (
          <Button
            variant="inverse"
            size="sm"
            className="mt-0.5 font-semibold underline-offset-2 hover:underline"
            onClick={() => {
              toast.action!.onClick();
              onClose(toast.id, 'action');
            }}
          >
            {toast.action.label}
          </Button>
        )}
        <Button
          variant="inverse"
          size="icon"
          aria-label="Dismiss notification"
          className="mt-0.5 text-zinc-400 hover:text-white"
          onClick={() => onClose(toast.id, 'dismiss')}
        >
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </Button>
      </div>
      <div
        aria-hidden="true"
        className="animate-toast-countdown absolute inset-x-0 bottom-0 h-0.5 origin-left bg-white/40"
        style={{
          animationDuration: `${toast.duration}ms`,
          animationPlayState: paused ? 'paused' : 'running',
        }}
      />
    </li>
  );
}

function subscribeToVisibility(callback: () => void) {
  document.addEventListener('visibilitychange', callback);
  return () => document.removeEventListener('visibilitychange', callback);
}

function useDocumentHidden() {
  return useSyncExternalStore(
    subscribeToVisibility,
    () => document.hidden,
    () => false,
  );
}
