import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent,
  type ReactNode,
} from 'react';
import { cn } from '../../lib/cn';

/** 토스트가 닫힌 이유. 'action'만 사용자가 액션 버튼(예: 되돌리기)을 누른 경우다. */
export type ToastCloseReason = 'timeout' | 'action' | 'close' | 'overflow';

export type ToastOptions = {
  message: ReactNode;
  tone?: 'default' | 'error';
  /** ms. 마우스 오버·포커스·탭 비활성 중에는 멈춘다. */
  duration?: number;
  action?: { label: string };
  /** 어떤 경로로 닫히든 정확히 한 번 호출된다. */
  onClose?: (reason: ToastCloseReason) => void;
};

type ToastRecord = ToastOptions & { id: number; duration: number };

type ToastApi = {
  show: (options: ToastOptions) => number;
  dismiss: (id: number, reason?: ToastCloseReason) => void;
};

const DEFAULT_DURATION = 5000;
const MAX_VISIBLE = 3;

const ToastContext = createContext<ToastApi | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast는 <ToastProvider> 안에서만 사용할 수 있습니다.');
  return ctx;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  // onClose 같은 부수효과를 setState updater 밖에서 한 번만 실행하려고 ref에 최신 목록을 미러링한다.
  const toastsRef = useRef<ToastRecord[]>([]);
  const nextId = useRef(0);

  const commit = useCallback((next: ToastRecord[]) => {
    toastsRef.current = next;
    setToasts(next);
  }, []);

  const dismiss = useCallback(
    (id: number, reason: ToastCloseReason = 'close') => {
      const target = toastsRef.current.find((t) => t.id === id);
      if (!target) return;
      commit(toastsRef.current.filter((t) => t.id !== id));
      target.onClose?.(reason);
    },
    [commit],
  );

  const show = useCallback(
    (options: ToastOptions) => {
      const id = ++nextId.current;
      const all = [...toastsRef.current, { ...options, id, duration: options.duration ?? DEFAULT_DURATION }];
      const overflow = all.slice(0, Math.max(0, all.length - MAX_VISIBLE));
      commit(all.slice(-MAX_VISIBLE));
      overflow.forEach((t) => t.onClose?.('overflow'));
      return id;
    },
    [commit],
  );

  const api = useMemo(() => ({ show, dismiss }), [show, dismiss]);

  return (
    <ToastContext value={api}>
      {children}
      <section aria-label="알림" className="pointer-events-none fixed inset-x-4 bottom-4 z-50 sm:left-auto sm:w-96">
        <ol className="flex flex-col gap-2">
          {toasts.map((t) => (
            <ToastItem key={t.id} toast={t} onDismiss={dismiss} />
          ))}
        </ol>
      </section>
    </ToastContext>
  );
}

function subscribeVisibility(cb: () => void) {
  document.addEventListener('visibilitychange', cb);
  return () => document.removeEventListener('visibilitychange', cb);
}
const useDocumentHidden = () => useSyncExternalStore(subscribeVisibility, () => document.hidden);

function ToastItem({
  toast,
  onDismiss,
}: {
  toast: ToastRecord;
  onDismiss: (id: number, reason: ToastCloseReason) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const hidden = useDocumentHidden();
  const paused = hovered || focused || hidden;
  const remaining = useRef(toast.duration);

  useEffect(() => {
    if (paused) return;
    const startedAt = performance.now();
    const timer = window.setTimeout(() => onDismiss(toast.id, 'timeout'), remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current -= performance.now() - startedAt;
    };
  }, [paused, toast.id, onDismiss]);

  const isError = toast.tone === 'error';

  return (
    <li
      role={isError ? 'alert' : 'status'}
      aria-atomic="true"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e: FocusEvent<HTMLLIElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      className={cn(
        'pointer-events-auto relative overflow-hidden rounded-lg text-sm shadow-lg motion-safe:animate-[toast-in_180ms_ease-out]',
        isError ? 'bg-red-700 text-white' : 'bg-slate-900 text-white',
      )}
    >
      <div className="flex items-center gap-3 py-3 pr-2 pl-4">
        <p className="min-w-0 flex-1 leading-5 break-words">{toast.message}</p>
        {toast.action && (
          <button
            type="button"
            onClick={() => onDismiss(toast.id, 'action')}
            className="shrink-0 rounded-md px-2.5 py-1.5 font-semibold text-sky-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
          >
            {toast.action.label}
          </button>
        )}
        <button
          type="button"
          aria-label="알림 닫기"
          onClick={() => onDismiss(toast.id, 'close')}
          className="grid size-8 shrink-0 place-items-center rounded-md text-white/70 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
        >
          <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      {/* 남은 시간 표시. 타이머와 같이 멈춘다. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-white/40"
        style={{
          animation: `toast-progress ${toast.duration}ms linear forwards`,
          animationPlayState: paused ? 'paused' : 'running',
        }}
      />
    </li>
  );
}
