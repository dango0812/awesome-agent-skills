import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from 'react';

type ToastRegionProps = {
  label: string;
  children: ReactNode;
};

/** Stays mounted even when empty, so screen readers pick up toasts inserted later. */
export function ToastRegion({ label, children }: ToastRegionProps) {
  return (
    <section
      aria-label={label}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-10 flex justify-center px-4 pb-4 sm:pb-6"
    >
      <ol aria-live="polite" className="flex w-full max-w-md flex-col gap-2">
        {children}
      </ol>
    </section>
  );
}

type UndoToastProps = {
  message: ReactNode;
  durationMs: number;
  onUndo: () => void;
  /** `hadFocus` is true when the toast held focus, so the caller can move it somewhere that stays. */
  onDismiss: (hadFocus: boolean) => void;
};

/** Dismisses itself after `durationMs`, paused while hovered, focused or the tab is hidden. */
export function UndoToast({ message, durationMs, onUndo, onDismiss }: UndoToastProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(() => document.visibilityState === 'hidden');
  const paused = hovered || focused || hidden;
  const remainingMs = useRef(durationMs);
  const expire = useEffectEvent(() => onDismiss(false));

  useEffect(() => {
    const onVisibilityChange = () => setHidden(document.visibilityState === 'hidden');
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  useEffect(() => {
    if (paused) return;
    const startedAt = performance.now();
    const timer = window.setTimeout(() => expire(), remainingMs.current);
    return () => {
      window.clearTimeout(timer);
      remainingMs.current = Math.max(0, remainingMs.current - (performance.now() - startedAt));
    };
  }, [paused]);

  return (
    <li
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      className="pointer-events-auto relative overflow-hidden rounded-lg bg-toast text-toast-ink shadow-lg"
    >
      <div className="flex items-center gap-2 py-2 ps-4 pe-2">
        <p className="min-w-0 flex-1 py-1.5 text-sm break-keep [overflow-wrap:anywhere]">{message}</p>
        <button
          type="button"
          onClick={onUndo}
          className="min-h-10 shrink-0 rounded-md px-3 text-sm font-semibold text-toast-action hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-toast-action"
        >
          되돌리기
        </button>
        <button
          type="button"
          onClick={() => onDismiss(true)}
          aria-label="알림 닫기"
          className="grid size-10 shrink-0 place-items-center rounded-md text-toast-ink/80 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-toast-action"
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-toast-action/70 motion-reduce:hidden"
        style={{
          animation: `toast-countdown ${durationMs}ms linear forwards`,
          animationPlayState: paused ? 'paused' : 'running',
        }}
      />
    </li>
  );
}
