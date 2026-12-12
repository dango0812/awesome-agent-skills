import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { pushToast } from './toast-queue';
import { Toaster } from './toaster';

// Why a toast left the screen. Callers decide what each reason means (an undo toast commits on everything but 'action').
export type ToastCloseReason = 'action' | 'timeout' | 'dismiss' | 'evicted' | 'flush';

export type ToastOptions = {
  message: string;
  tone?: 'neutral' | 'error';
  actionLabel?: string;
  durationMs?: number;
  onClose?: (reason: ToastCloseReason) => void;
};

export type ToastItem = ToastOptions & { id: number; durationMs: number };

type ToastApi = {
  show: (options: ToastOptions) => number;
  close: (id: number, reason: ToastCloseReason) => void;
  closeAll: (reason: ToastCloseReason) => void;
  setPaused: (key: string, paused: boolean) => void;
};

const ToastContext = createContext<ToastApi | null>(null);

export const DEFAULT_TOAST_DURATION_MS = 5000;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  // Mirror of `toasts` so side effects (onClose) run once, outside the state updater.
  const toastsRef = useRef<ToastItem[]>([]);
  const nextId = useRef(1);
  const [pausedBy, setPausedBy] = useState<ReadonlySet<string>>(new Set());

  const replace = (next: ToastItem[]) => {
    toastsRef.current = next;
    setToasts(next);
  };

  const close = useCallback((id: number, reason: ToastCloseReason) => {
    const toast = toastsRef.current.find((t) => t.id === id);
    // Already gone, e.g. a timeout and a click landing together: settle it only once.
    if (!toast) return;
    replace(toastsRef.current.filter((t) => t.id !== id));
    toast.onClose?.(reason);
  }, []);

  const closeAll = useCallback((reason: ToastCloseReason) => {
    const all = toastsRef.current;
    replace([]);
    all.forEach((t) => t.onClose?.(reason));
  }, []);

  const show = useCallback((options: ToastOptions) => {
    const toast: ToastItem = { ...options, id: nextId.current++, durationMs: options.durationMs ?? DEFAULT_TOAST_DURATION_MS };
    const { list, evicted } = pushToast(toastsRef.current, toast);
    replace(list);
    evicted.forEach((t) => t.onClose?.('evicted'));
    return toast.id;
  }, []);

  const setPaused = useCallback((key: string, paused: boolean) => {
    setPausedBy((prev) => {
      if (prev.has(key) === paused) return prev;
      const next = new Set(prev);
      if (paused) next.add(key);
      else next.delete(key);
      return next;
    });
  }, []);

  const api = useMemo(() => ({ show, close, closeAll, setPaused }), [show, close, closeAll, setPaused]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <Toaster toasts={toasts} paused={pausedBy.size > 0} onClose={close} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const api = useContext(ToastContext);
  if (!api) throw new Error('useToast must be used inside <ToastProvider>');
  return api;
}

// Holds every toast timer while `active` is true, e.g. while a modal covers the toasts.
export function usePauseToasts(key: string, active: boolean) {
  const { setPaused } = useToast();
  useEffect(() => {
    setPaused(key, active);
    return () => setPaused(key, false);
  }, [key, active, setPaused]);
}
